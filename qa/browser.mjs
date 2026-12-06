import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { setTimeout as delay } from 'node:timers/promises';
import { studioStore } from '../server/studio.mjs';
import { createDreexServer } from '../server/http.mjs';
import { accountStore, passwordFields, token } from '../server/accounts.mjs';

const executable = process.env.DREEX_BROWSER ??
  '/Applications/Brave Browser.app/Contents/MacOS/Brave Browser';
const root = await mkdtemp(join(tmpdir(), 'dreex-browser-'));
let browser;
let server;
let socket;

async function until(operation) {
  const expires = Date.now() + 15_000;
  while (Date.now() < expires) {
    const value = await operation().catch(() => null);
    if (value) return value;
    await delay(100);
  }
  throw Error('No se cumplió la condición de navegador antes del límite.');
}

try {
  const directory = join(root, 'server');
  server = createDreexServer({ directory });
  const adminPassword = token(16);
  accountStore(directory).create({ email: 'reviewer@example.test', name: 'Revisor de prueba', role: 'admin',
    disabled: false, version: 0, ...await passwordFields(adminPassword) });
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  const origin = 'http://127.0.0.1:' + server.address().port;
  const profile = join(root, 'browser');
  browser = spawn(executable, [
    '--headless', '--disable-gpu', '--disable-background-networking', '--no-first-run',
    '--remote-debugging-port=0', '--user-data-dir=' + profile, 'about:blank'
  ], { stdio: 'ignore' });
  let browserError;
  browser.once('error', error => { browserError = error; });
  const debuggerPort = await until(async () => {
    if (browserError) return { error: browserError };
    const [port] = (await readFile(join(profile, 'DevToolsActivePort'), 'utf8')).split('\n');
    return { port };
  });
  if (debuggerPort.error) throw debuggerPort.error;
  const target = await until(async () => (await (await fetch('http://127.0.0.1:' + debuggerPort.port + '/json/list')).json())
    .find(item => item.type === 'page'));
  socket = new WebSocket(target.webSocketDebuggerUrl);
  await once(socket, 'open');
  let sequence = 0;
  function cdp(method, params = {}) {
    const id = ++sequence;
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        socket.removeEventListener('message', receive);
        reject(Error('CDP agotó el tiempo en ' + method));
      }, 5000);
      function receive(event) {
        const message = JSON.parse(event.data);
        if (message.id !== id) return;
        clearTimeout(timer);
        socket.removeEventListener('message', receive);
        if (message.error) reject(Error(message.error.message));
        else resolve(message.result);
      }
      socket.addEventListener('message', receive);
      socket.send(JSON.stringify({ id, method, params }));
    });
  }
  async function evaluate(expression) {
    const result = await cdp('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
    if (result.exceptionDetails) throw Error(result.exceptionDetails.exception?.description ?? 'Error de JavaScript en la página.');
    return result.result.value;
  }
  const exists = selector => until(() => evaluate('Boolean(document.querySelector(' + JSON.stringify(selector) + '))'));
  const click = selector => evaluate('document.querySelector(' + JSON.stringify(selector) + ').click()');
  const key = async (name, code) => {
    for (const type of ['keyDown', 'keyUp']) await cdp('Input.dispatchKeyEvent', {
      type, key: name, code: name, windowsVirtualKeyCode: code, nativeVirtualKeyCode: code,
      ...(type === 'keyDown' && name === 'Enter' ? { text: '\r', unmodifiedText: '\r' } : {})
    });
  };
  await cdp('Page.navigate', { url: origin });
  await exists('[data-auth="register"]');
  await click('[data-auth="register"]');
  const password = token(16);
  await evaluate(`(() => {
    const form = document.querySelector('#accountForm');
    form.elements.name.value = 'Prueba de navegador';
    form.elements.email.value = 'browser@example.test';
    form.elements.password.value = ${JSON.stringify(password)};
    form.requestSubmit();
  })()`);
  await exists('#planForm');
  await click('#nav [data-go="learning"]');
  await exists('#learningGoal');
  await click('[data-learning-unit="en-a11-town-services"][data-learning-phase="diagnostic"]');
  await exists('[name="present-count"]');
  await evaluate('document.querySelector("[name=present-count]").focus()');
  await key('Tab', 9);
  assert.equal(await evaluate('document.activeElement.textContent.trim()'), 'Comprobar respuestas');
  await evaluate('document.querySelector(' + JSON.stringify('[name="present-count"][value="1"]') + ').checked = true');
  await key('Enter', 13);
  try {
    await exists('#learningEvidence');
  } catch (error) {
    const info = await evaluate('({focus:document.activeElement?.tagName, status:document.querySelector(".academy-form .form-status")?.textContent, value:document.querySelector(".academy-form input:checked")?.value})');
    throw new Error('El envío por teclado no mostró el historial. ' + JSON.stringify(info), { cause: error });
  }
  assert.equal(await evaluate('document.activeElement.id'), 'learningEvidence');

  await cdp('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 1, mobile: true });
  await cdp('Runtime.evaluate', { expression: 'window.scrollTo(0, 0)' });
  await click('#menu');
  await exists('#sidebar.open');
  assert.equal(await evaluate('document.querySelector("#menu").getAttribute("aria-expanded")'), 'true');
  await key('Escape', 27);
  assert.equal(await evaluate('document.activeElement.id'), 'menu');
  assert.equal(await evaluate('document.querySelector("#menu").getAttribute("aria-expanded")'), 'false');
  await click('#menu');
  await click('#nav [data-go="calendar"]');
  assert.equal(await evaluate('Boolean(document.querySelector("#sidebar.open"))'), false);
  assert.equal(await evaluate('document.documentElement.scrollWidth <= window.innerWidth'), true);
  console.log('Navegador real: registro, navegación de academia, teclado y foco, menú y ancho a 390 px.');

  await cdp('Emulation.clearDeviceMetricsOverride');
  async function openUnit(id = 'en-a11-town-services') {
    await exists('#accountLink[data-go="account"]');
    await click('#nav [data-go="learning"]');
    const unit = `[data-learning-unit="${id}"]:not([data-learning-phase])`;
    await exists(unit);
    await click(unit);
  }
  async function leaveSession() {
    await click('#accountLink');
    await exists('#signOut');
    await click('#signOut');
    await exists('#accountLink[data-go="access"]');
  }
  async function login(email, passphrase) {
    await click('#accountLink[data-go="access"]');
    await exists('#accountForm');
    await evaluate(`(() => {
      const form = document.querySelector('#accountForm');
      form.elements.email.value = ${JSON.stringify(email)};
      form.elements.password.value = ${JSON.stringify(passphrase)};
      form.requestSubmit();
    })()`);
    await exists('#accountLink[data-go="account"]');
  }
  await openUnit();
  await click('[data-learning-phase="intro"]');
  await evaluate('document.querySelector("[data-pedagogy-phase=intro]").requestSubmit()');
  await exists('[data-learning-phase="production"]');
  await click('[data-learning-phase="production"]');
  await evaluate(`(() => {
    const form = document.querySelector('[data-pedagogy-phase="production"]');
    form.querySelector('textarea').value = 'There is a pharmacy by the market. There are two cafés next to it.';
    form.requestSubmit();
  })()`);
  await until(() => evaluate('document.body.innerText.includes("Entrega enviada al servidor.")'));
  assert.equal(await evaluate('document.querySelector("#app").textContent.includes("Writing · Sin evaluar · 1 pendiente(s)")'), true);
  await leaveSession();
  await login('reviewer@example.test', adminPassword);
  await click('#adminLink:not([hidden])');
  await exists('#reviewQueue form');
  await evaluate(`(() => {
    const form = document.querySelector('#reviewQueue form');
    for (const rating of form.querySelectorAll('select')) rating.value = 'logrado';
    form.querySelector('textarea').value = 'La respuesta describe dos lugares y usa las formas singular y plural.';
    form.requestSubmit();
  })()`);
  await until(() => evaluate('document.querySelector("#reviewStatus").textContent === "Revisión guardada."'));
  await click('a[href="./studio.html"]');
  await exists('#studioSource');
  await until(() => evaluate('document.querySelector("#studioUnit").options.length >= 13'));
  await evaluate(`(() => {
    const picker = document.querySelector('#studioUnit');
    picker.value = 'en-alpha-present-simple';
    picker.dispatchEvent(new Event('change'));
  })()`);
  await until(() => evaluate('document.querySelector("#studioSource").value.includes("en-alpha-present-simple")'));
  await until(() => evaluate('document.querySelector("#studioRender details")?.textContent.includes("¿Quién") || document.querySelector("#studioRender").textContent.includes("productionWriting")'));
  await evaluate('document.querySelector("#studioForm").requestSubmit(document.querySelector("#studioForm button[type=submit]"))');
  await until(() => evaluate('document.querySelector("#studioStatus").textContent.includes("Versión 1 guardada.")'));
  console.log('Navegador real: Academic Studio abre capítulos y guarda una revisión versionada.');
  await cdp('Page.navigate', { url: origin });
  await exists('#adminLink:not([hidden])');
  await leaveSession();
  await login('browser@example.test', password);
  await openUnit();
  await until(() => evaluate('document.body.innerText.includes("Revisión de Revisor de prueba")'));
  assert.equal(await evaluate('document.querySelector("#app").textContent.includes("Writing · Practicado")'), true);
  console.log('Navegador real: envío del estudiante, revisión en Administración y rúbrica visible en su cuenta.');

  await openUnit('en-alpha-present-simple');
  await click('[data-learning-phase="diagnostic"]');
  await evaluate(`(() => {
    const form = document.querySelector('[data-pedagogy-phase="diagnostic"]');
    const [first, second] = form.querySelectorAll('input[type=text]');
    first.value = 'works';
    second.value = 'do';
    form.requestSubmit();
  })()`);
  await exists('[data-learning-phase="intro"]');
  await click('[data-learning-phase="intro"]');
  await exists('.table-wrap table');
  await evaluate('document.querySelector("[data-pedagogy-phase=intro]").requestSubmit()');
  await exists('[data-learning-phase="productionWriting"]');
  await click('[data-learning-phase="productionWriting"]');
  await evaluate(`(() => {
    const form = document.querySelector('[data-pedagogy-phase="productionWriting"]');
    form.querySelector('textarea').value = 'Lina volunteers on Tuesdays. Amir does not work on Friday. Does he work on Saturday?';
    form.requestSubmit();
  })()`);
  await until(() => evaluate('document.body.innerText.includes("Entrega enviada al servidor.")'));
  console.log('Navegador real: la unidad de referencia abre capítulos y envía productionWriting.');

  await openUnit('en-a11-welcome-group');
  await click('[data-learning-phase="diagnostic"]');
  await evaluate(`(() => {
    const form = document.querySelector('[data-pedagogy-phase="diagnostic"]');
    const [first, second] = form.querySelectorAll('input[type=text]');
    first.value = 'I';
    second.value = 'We';
    form.requestSubmit();
  })()`);
  await click('[data-learning-phase="intro"]');
  await evaluate('document.querySelector("[data-pedagogy-phase=intro]").requestSubmit()');
  await click('[data-learning-phase="practice"]');
  assert.equal(await evaluate('document.querySelector("[data-pedagogy-phase=practice]").dataset.pedagogyForm.split(",").length'), 20);
  assert.equal(await evaluate('document.querySelector("[data-learning-audio]").textContent'), 'Escuchar audio sintético');
  await exists('#pilotAudioRate');
  assert.equal(await evaluate('document.querySelector("#pilotAudioRate").value'), '0.9');
  await evaluate(`(() => {
    const select = document.querySelector('#pilotAudioRate');
    select.value = '0.75';
    select.dispatchEvent(new Event('change', { bubbles: true }));
  })()`);
  assert.equal(await evaluate('document.querySelector("#pilotAudioRate").value'), '0.75');
  await openUnit('en-a11-family-possessive-adjectives');
  assert.equal(await evaluate('document.querySelector("#app").textContent.includes("Mi familia")'), true);
  console.log('Navegador real: práctica ampliada de pronombres y acceso a la unidad de posesivos.');


  const studio = studioStore(directory);
  const original = studio.read('en-alpha-present-simple').original;
  const clip = Buffer.alloc(46);
  clip.write('RIFF',0);
  clip.writeUInt32LE(38,4);
  clip.write('WAVEfmt ',8);
  clip.writeUInt32LE(16,16);
  clip.writeUInt16LE(1,20);
  clip.writeUInt16LE(1,22);
  clip.writeUInt32LE(8000,24);
  clip.writeUInt32LE(16000,28);
  clip.writeUInt16LE(2,32);
  clip.writeUInt16LE(16,34);
  clip.write('data',36);
  clip.writeUInt32LE(2,40);
  const audioAsset = studio.upload({type:'audio/wav',data:clip.toString('base64')}).id;
  clip[44] = 10;
  const assessmentAsset = studio.upload({type:'audio/wav',data:clip.toString('base64')}).id;
  const manuscript = {...original,revision:2,title:'Present Simple · Edición de prueba',audioAsset,audioKind:'recorded',
    stimuli:{assessment:{...original.stimuli.assessment,audioAsset:assessmentAsset,audioKind:'recorded'}}};
  const author = {role:'admin',email:'reviewer@example.test',name:'Editor de prueba'};
  const validator = {role:'reviewer',email:'independent@example.test',name:'Validadora de prueba'};
  studio.save(author,{unit:manuscript,expectedVersion:1});
  studio.save(validator,{unit:{...manuscript,editorial:'Validated'},expectedVersion:2,
    notes:Object.fromEntries(['linguistic','pedagogical','technical','editorial'].map(area => [area,'Dato de prueba.']))});
  studio.save(author,{unit:{...manuscript,editorial:'Published'},expectedVersion:3});
  await click('#nav [data-go="learning"]');
  await until(() => evaluate('document.querySelector("#app").innerText.includes("Edición de prueba")'));
  await click('[data-learning-unit="en-alpha-present-simple"]:not([data-learning-phase])');
  await until(() => evaluate('document.querySelector("#app").innerText.includes("Evidencias de la revisión 1")'));
  console.log('Navegador real: el catálogo activa la publicación y conserva la evidencia de la revisión anterior.');



} finally {
  socket?.close();
  if (browser?.pid && browser.exitCode === null) {
    browser.kill('SIGTERM');
    await Promise.race([once(browser, 'exit'), delay(2000)]);
    if (browser.exitCode === null && browser.signalCode === null) browser.kill('SIGKILL');
  }
  if (server?.listening) {
    server.closeAllConnections();
    await new Promise(resolve => server.close(resolve));
  }
  await rm(root, { recursive: true, force: true, maxRetries: 3 });
}
