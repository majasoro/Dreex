import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { setTimeout as delay } from 'node:timers/promises';
import { createDreexServer } from '../server/http.mjs';
import { token } from '../server/accounts.mjs';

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
  server = createDreexServer({ directory: join(root, 'server') });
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
