import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { setTimeout as delay } from 'node:timers/promises';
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
  async function openUnit() {
    await exists('#accountLink[data-go="account"]');
    await click('#nav [data-go="learning"]');
    const unit = '[data-learning-unit="en-a11-town-services"]:not([data-learning-phase])';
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
  await cdp('Page.navigate', { url: origin });
  await exists('#adminLink:not([hidden])');
  await leaveSession();
  await login('browser@example.test', password);
  await openUnit();
  await until(() => evaluate('document.body.innerText.includes("Revisión de Revisor de prueba")'));
  assert.equal(await evaluate('document.querySelector("#app").textContent.includes("Writing · Independiente")'), true);
  console.log('Navegador real: envío del estudiante, revisión en Administración y rúbrica visible en su cuenta.');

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
