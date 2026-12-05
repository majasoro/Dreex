import assert from 'node:assert/strict';
import { once } from 'node:events';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { request } from 'node:http';
import { test } from 'node:test';
import { codespaceOrigin, requestOrigin } from '../server/origin.mjs';
import { createDreexServer } from '../server/http.mjs';

const origin = 'https://example-dreex-8000.app.github.dev';
test('el origen se fija al puerto y al Codespace, no se toma de un encabezado arbitrario', () => {
  assert.equal(codespaceOrigin({}),null);
  assert.equal(codespaceOrigin({CODESPACE_NAME:'example-dreex',GITHUB_CODESPACES_PORT_FORWARDING_DOMAIN:'app.github.dev'}),origin);
  assert.throws(() => codespaceOrigin({CODESPACE_NAME:'bad/name',GITHUB_CODESPACES_PORT_FORWARDING_DOMAIN:'app.github.dev'}));
  assert.throws(() => codespaceOrigin({CODESPACE_NAME:'example-dreex',GITHUB_CODESPACES_PORT_FORWARDING_DOMAIN:'example.net'}));
  assert.equal(requestOrigin({host:'127.0.0.1:8000'},origin),'http://127.0.0.1:8000');
  assert.equal(requestOrigin({host:'127.0.0.1:8000','x-forwarded-host':'wrong.app.github.dev','x-forwarded-proto':'https'},origin),'http://127.0.0.1:8000');
  assert.equal(requestOrigin({host:'example.net'},origin),null);
});

test('el reenvío HTTPS simulado emite cookie segura y mantiene el control de origen', async t => {
  const directory = await mkdtemp(join(tmpdir(),'dreex-proxy-test-'));
  const server = createDreexServer({directory,publicOrigin:origin});
  server.listen(0,'127.0.0.1');
  await once(server,'listening');
  t.after(async () => {
    await new Promise(resolve => server.close(resolve));
    await rm(directory,{force:true,recursive:true});
  });
  const forwardedHost = new URL(origin).host;
  const body = JSON.stringify({email:'codespace-student@example.test',name:'Estudiante de prueba',password:'test-only-credentials'});
  const call = (headers = {}) => new Promise((resolve,reject) => {
    const client = request({host:'127.0.0.1',port:server.address().port,path:'/api/register',method:'POST',
      headers:{host:'localhost:8000','x-forwarded-host':forwardedHost,'x-forwarded-proto':'https',
        origin,'content-type':'application/json','content-length':Buffer.byteLength(body),...headers}},
    res => {res.resume();res.on('end',() => resolve(res));});
    client.on('error',reject);
    client.end(body);
  });
  assert.equal((await call({origin:'https://wrong-8000.app.github.dev'})).statusCode,403);
  assert.equal((await call({'x-forwarded-host':'wrong-8000.app.github.dev'})).statusCode,403);
  const valid = await call();
  assert.equal(valid.statusCode,200);
  assert.match(valid.headers['set-cookie'][0],/HttpOnly; SameSite=Strict.*; Secure$/);
});
