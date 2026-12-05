import { once } from 'node:events';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { accountStore, passwordFields, token } from '../server/accounts.mjs';
import { createDreexServer } from '../server/http.mjs';

test('administra usuarios por correo y aplica autorización, suspensión, reactivación y recuperación', async t => {
  const directory = await mkdtemp(join(tmpdir(), 'dreex-admin-test-'));
  t.after(() => rm(directory, { force: true, recursive: true }));
  const store = accountStore(directory);
  const adminPassword = token(18);
  const studentPassword = token(18);
  store.create({ email: 'admin@example.test', name: 'Admin', role: 'admin', disabled: false,
    version: 0, ...await passwordFields(adminPassword) });

  const server = createDreexServer({ directory });
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  t.after(() => new Promise(resolve => server.close(resolve)));
  const base = 'http://127.0.0.1:' + server.address().port;
  const call = (path, { method = 'GET', body, session, origin = base } = {}) => fetch(base + path, {
    method, redirect: 'manual', headers: {
      ...(session ? { Cookie: session } : {}),
      ...(method === 'GET' ? {} : { Origin: origin, 'Content-Type': 'application/json' })
    }, body: body ? JSON.stringify(body) : undefined
  });
  const sessionOf = response => response.headers.get('set-cookie').split(';')[0];

  assert.equal((await call('/admin.html')).status, 303);
  assert.equal((await call('/api/admin/users')).status, 401);
  assert.equal((await call('/server/create-admin.mjs')).status, 404);
  const page = await call('/');
  assert.match(await page.text(), /meta name="dreex-auth" content="server"/);
  const registered = await call('/api/register', { method: 'POST', body: {
    name: 'Prueba', email: ' Student@example.test ', password: studentPassword, role: 'admin'
  } });
  assert.equal(registered.status, 200);
  assert.equal((await registered.json()).user.role, 'student');
  const student = sessionOf(registered);
  assert.equal((await call('/api/admin/users', { session: student })).status, 403);
  const authenticated = await call('/api/login', { method: 'POST', body: { email: 'ADMIN@example.test', password: adminPassword } });
  assert.equal(authenticated.status, 200);
  assert.match(authenticated.headers.get('set-cookie'), /HttpOnly; SameSite=Strict/);
  const admin = sessionOf(authenticated);
  assert.match(await (await call('/admin.html', { session: admin })).text(), /Administración de usuarios/);
  const users = await (await call('/api/admin/users', { session: admin })).json();
  assert.equal(users.users.length, 2);
  assert.deepEqual(Object.keys(users.users[0]).sort(), ['disabled', 'email', 'name', 'role']);
  const set = (email, disabled, origin) => call('/api/admin/users', {
    method: 'PATCH', session: admin, origin, body: { email, disabled }
  });
  assert.equal((await set('student@example.test', true, 'http://example.test')).status, 403);
  assert.equal((await set('admin@example.test', true)).status, 403);
  assert.equal((await set('student@example.test', true)).status, 200);
  assert.equal((await (await call('/api/session', { session: student })).json()).user, null);
  assert.equal((await call('/api/login', { method: 'POST', body: { email: 'student@example.test', password: studentPassword } })).status, 401);
  assert.equal((await set('student@example.test', false)).status, 200);
  const active = await call('/api/login', { method: 'POST', body: { email: 'student@example.test', password: studentPassword } });
  assert.equal(active.status, 200);

  const recovery = await call('/api/recovery', { session: sessionOf(active), method: 'POST' });
  const { code } = await recovery.json();
  assert.match(code, /^(?:[a-f0-9]{4}-){7}[a-f0-9]{4}$/);
  const reset = () => call('/api/reset', { method: 'POST', body: { email: 'student@example.test', code, password: token(18) } });
  assert.equal((await reset()).status, 200);
  assert.equal((await reset()).status, 400);
  assert.equal((await (await call('/api/session', { session: sessionOf(active) })).json()).user, null);
});
