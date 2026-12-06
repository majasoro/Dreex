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
  assert.equal((await call('/api/admin/reviews', { session: student })).status, 403);
  assert.equal((await call('/api/learning/reviews')).status, 401);
  const submission = { unit:'en-a11-town-services', revision:1, item:'present-guide',
    answer:'There is a library next to the station.', owner:'admin@example.test' };
  const send = (body, origin) => call('/api/learning/reviews', { method:'POST', body, session:student, origin });
  assert.equal((await send(submission, 'http://example.test')).status, 403);
  assert.equal((await send({ ...submission, revision:99 })).status, 400);
  const delivered = await send(submission);
  assert.equal(delivered.status, 200);
  const { id } = await delivered.json();
  assert.equal((await send(submission)).status, 409);
  const taken = await (await call('/api/admin/reviews', { session:admin })).json();
  assert.equal(taken.reviews.length, 1);
  assert.equal(taken.reviews[0].owner, 'student@example.test');
  const review = (session, ratings) => call('/api/admin/reviews', {
    method:'PATCH', session, body:{ id, ratings, feedback:'Agrega una ubicación concreta.', reviewer:'Suplantación' }
  });
  assert.equal((await review(student, ['logrado','logrado','parcial'])).status, 403);
  assert.equal((await review(admin, ['logrado'])).status, 400);
  assert.equal((await review(admin, ['logrado','logrado','parcial'])).status, 200);
  assert.equal((await review(admin, ['logrado','logrado','parcial'])).status, 409);
  const own = (await (await call('/api/learning/reviews', { session:student })).json()).reviews;
  assert.equal(own[0].review.reviewer, 'Admin');
  assert.equal(own[0].review.criteria[2].rating, 'parcial');
  assert.ok(Date.parse(own[0].review.date));
  assert.equal((await (await call('/api/learning/reviews', { session:admin })).json()).reviews.length, 0);

  assert.equal((await send(submission)).status, 422);
  const revised = await send({ ...submission, answer:'There is a pharmacy next to the market. There are two bus stops across the street.' });
  assert.equal(revised.status, 200);
  const correctedId = (await revised.json()).id;
  const revisions = (await (await call('/api/learning/reviews', { session:student })).json()).reviews;
  assert.equal(revisions.find(entry => entry.id === correctedId).supersedes, id);
  const corrected = await call('/api/admin/reviews', { method:'PATCH', session:admin,
    body:{ id:correctedId, ratings:['logrado','logrado','logrado'], feedback:'Las dos ubicaciones están claras.' } });
  assert.equal(corrected.status, 200);

  assert.equal((await call('/studio.html', { session:student })).status, 303);
  assert.equal((await call('/api/admin/studio', { session:student })).status, 403);
  const studioPage = await call('/studio.html', { session:admin });
  assert.equal(studioPage.status, 200);
  assert.match(await studioPage.text(), /Dreex Academic Studio/);
  const studio = (await (await call('/api/admin/studio?unit=en-alpha-present-simple', { session:admin })).json()).original;
  const saveStudio = (unit, expectedVersion, origin) => call('/api/admin/studio',
    {method:'POST', session:admin, origin, body:{unit,expectedVersion}});
  assert.equal((await saveStudio({...studio,editorial:'Published'},0)).status,422);
  assert.equal((await saveStudio({...studio,chapters:[]},0)).status,422);
  assert.equal((await saveStudio(studio,0,'http://example.test')).status,403);
  assert.equal((await saveStudio(studio,0)).status,200);
  assert.equal((await saveStudio(studio,0)).status,409);
  const versioned = await saveStudio({...studio, title:studio.title + ' · revisión'},1);
  assert.equal((await versioned.json()).version.version,2);
  const studioHistory = await (await call('/api/admin/studio?unit=en-alpha-present-simple', {session:admin})).json();
  assert.equal(studioHistory.history.length,2);
  assert.equal(studioHistory.original.title,studio.title);
  const graph = await call('/docs/knowledge-graph-alpha.json');
  assert.equal((await graph.json()).nodes.length,344);

  const speaking = { unit:'en-weekend-plans', revision:1, item:'weekend-plans-task' };
  assert.equal((await send({ ...speaking, answer:'Guion sin grabación' })).status, 400);
  const wav = Buffer.alloc(46);
  wav.write('RIFF', 0);
  wav.writeUInt32LE(38, 4);
  wav.write('WAVEfmt ', 8);
  wav.writeUInt32LE(16, 16);
  wav.writeUInt16LE(1, 20);
  wav.writeUInt16LE(1, 22);
  wav.writeUInt32LE(8000, 24);
  wav.writeUInt32LE(16000, 28);
  wav.writeUInt16LE(2, 32);
  wav.writeUInt16LE(16, 34);
  wav.write('data', 36);
  wav.writeUInt32LE(2, 40);
  assert.equal((await send({ ...speaking, audio:{type:'audio/ogg',data:wav.toString('base64')} })).status, 400);
  const oral = await send({ ...speaking, audio:{type:'audio/wav',data:wav.toString('base64')} });
  assert.equal(oral.status, 200);
  const oralId = (await oral.json()).id;
  assert.equal((await call('/api/learning/audio/' + oralId)).status, 401);
  const downloaded = await call('/api/learning/audio/' + oralId, { session:admin });
  assert.equal(downloaded.headers.get('content-type'), 'audio/wav');
  assert.deepEqual(Buffer.from(await downloaded.arrayBuffer()), wav);
  const servicesOral = await send({ unit:'en-a11-town-services', revision:1, item:'present-service-voice',
    audio:{type:'audio/wav',data:wav.toString('base64')} });
  assert.equal(servicesOral.status, 200);
  assert.equal((await call('/api/learning/audio/' + (await servicesOral.json()).id)).status, 401);

  const studioUpload = await call('/api/admin/studio/audio', { method:'POST', session:admin,
    body:{type:'audio/wav',data:wav.toString('base64')} });
  assert.equal(studioUpload.status,200);
  const studioAudio = (await studioUpload.json()).id;
  assert.equal((await call('/api/admin/studio/audio/' + studioAudio, {session:student})).status,403);
  const privateAudio = await call('/api/admin/studio/audio/' + studioAudio, {session:admin});
  assert.deepEqual(Buffer.from(await privateAudio.arrayBuffer()), wav);
  assert.equal((await saveStudio({...studio, audioAsset:studioAudio},2)).status,200);

  const reviewerPassword = token(18);
  store.create({ email:'reviewer@example.test', name:'Validadora independiente', role:'reviewer', disabled:false,
    version:0, ...await passwordFields(reviewerPassword) });
  const reviewerLogin = await call('/api/login', { method:'POST', body:{ email:'reviewer@example.test', password:reviewerPassword } });
  const reviewer = sessionOf(reviewerLogin);
  assert.equal((await call('/studio.html', {session:reviewer})).status,200);
  assert.equal((await call('/api/admin/users', {session:reviewer})).status,403);
  assert.equal((await call('/api/learning/catalog')).status,401);
  const fromCatalog = () => call('/api/learning/catalog', {session:student}).then(response => response.json());
  assert.equal((await fromCatalog()).active.length,0);
  const differentAudio = Buffer.from(wav);
  differentAudio[44] = 20;
  const secondUpload = await call('/api/admin/studio/audio', { method:'POST', session:admin,
    body:{type:'audio/wav',data:differentAudio.toString('base64')} });
  const assessmentAsset = (await secondUpload.json()).id;
  const manuscript = {...studio, revision:2, audioAsset:studioAudio, audioKind:'recorded',
    stimuli:{assessment:{...studio.stimuli.assessment, audioAsset:assessmentAsset, audioKind:'recorded'}}};
  assert.equal((await saveStudio(manuscript,3)).status,200);
  const notes = Object.fromEntries(['linguistic','pedagogical','technical','editorial']
    .map(area => [area,'Verificación de transición editorial (datos de prueba).']));
  const validate = (unit, expectedVersion, evidence = notes) => call('/api/admin/studio', {method:'POST',
    session:reviewer, body:{unit:{...unit, editorial:'Validated'},expectedVersion,notes:evidence}});
  assert.equal((await saveStudio({...manuscript,editorial:'Validated'},4)).status,403);
  assert.equal((await validate({...manuscript,title:'Cambio sin revisar'},4)).status,422);
  assert.equal((await validate(manuscript,4,{})).status,422);
  assert.equal((await validate(manuscript,4)).status,200);
  assert.equal((await fromCatalog()).active.length,0);
  assert.equal((await saveStudio({...manuscript,editorial:'Published',title:'Edición no aprobada'},5)).status,422);
  assert.equal((await saveStudio({...manuscript,editorial:'Published'},5)).status,200);
  let visible = await fromCatalog();
  assert.equal(visible.active[0].revision,2);
  assert.equal(visible.archive.length,1);
  assert.equal(visible.active[0].reviews.pedagogical,notes.pedagogical);
  assert.equal((await call(visible.active[0].audio,{session:student})).status,200);
  assert.equal((await call(visible.active[0].audio)).status,401);
  const alphaSubmission = await send({ unit:manuscript.id, revision:2, item:manuscript.banks.productionWriting[0].id,
    answer:'The centre opens on weekdays. Lina works on Tuesdays. Does Amir work on Fridays?' });
  assert.equal(alphaSubmission.status,200);
  assert.equal((await saveStudio({...manuscript,revision:3,editorial:'Draft'},6)).status,200);
  assert.equal((await fromCatalog()).active[0].revision,2);
  const secondReview = {...manuscript, revision:3, title:'Segunda edición'};
  assert.equal((await saveStudio(secondReview,7)).status,200);
  assert.equal((await validate(secondReview,8)).status,200);
  assert.equal((await saveStudio({...secondReview, editorial:'Published'},9)).status,200);
  visible = await fromCatalog();
  assert.equal(visible.active[0].revision,3);
  assert.deepEqual(visible.archive.map(unit => unit.revision),[2,3]);
  assert.equal((await (await call('/api/learning/reviews',{session:student})).json()).reviews
    .some(entry => entry.unit === manuscript.id && entry.revision === 2),true);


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
  const registrationCodes = [];
  for (let index = 0; index < 16; index++) {
    registrationCodes.push((await call('/api/register', { method:'POST', body:{} })).status);
  }
  assert.ok(registrationCodes.includes(400));
  assert.equal(registrationCodes.at(-1), 429);
  const resetCodes = [];
  for (let index = 0; index < 16; index++) {
    resetCodes.push((await call('/api/reset', { method:'POST', body:{ email:'student@example.test', code:'invalid' } })).status);
  }
  assert.ok(resetCodes.includes(400));
  assert.equal(resetCodes.at(-1), 429);
});
