const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const {test} = require('node:test');
const { webcrypto } = require('node:crypto');
const events = {};
const elements = new Map();
const legacy = 'english-lab-b2-2026-v1';
const storage = initial => {
  const data = new Map(initial);
  return {
    getItem: key => data.get(key) ?? null,
    setItem: (key, value) => data.set(key, value),
    removeItem: key => data.delete(key)
  };
};
const localStorage = storage([[legacy, '{"done":{"grammar-A1-0":true}}']]);
const sessionStorage = storage();
const element = id => {
  if (!elements.has(id)) elements.set(id, { innerHTML: '', dataset: {}, setAttribute(key, value) { this[key] = value; }, classList: { toggle() {}, remove() {} }, scrollIntoView() {} });
  return elements.get(id);
};
let today = '2026-12-05';
class FixtureDate extends Date {
  constructor(...args) { super(...(args.length ? args : [today + 'T12:00:00'])); }
}
const sandbox = vm.createContext({
  Date: FixtureDate,
  crypto: webcrypto, TextEncoder, localStorage, sessionStorage,
  FormData: class { constructor(form) { return form.fields; } },
  document: { getElementById: element, body: element('body'), addEventListener: (name, callback) => events[name] = callback },
  window: { scrollTo() {}, scrollY: 0 }
});
const scripts = ['course-data.js', 'lessons.js', 'local-accounts.js', 'study-plan.js', 'academy/catalog.js', 'academy/assessment.js', ...['exercises', 'engine', 'alpha-content', 'content', 'validation', 'storage', 'view'].map(name => 'academy/pedagogy/' + name + '.js'), 'app.js'];
assert.deepEqual([...fs.readFileSync('index.html','utf8').matchAll(/<script src="\.\/(.*?)" defer>/g)].map(m => m[1]), scripts);
for (const file of scripts) vm.runInContext(fs.readFileSync(file, 'utf8'), sandbox);
const html = () => element('app').innerHTML;
const click = (dataset = {}, id) => events.click({target: {closest: () => ({dataset, id})}});
const change = target => events.change({target});
const submit = (id, data, mode) => {
  const status = {};
  const button = {};
  const result = {};
  events.submit({preventDefault() {}, target: {
    id, dataset:{mode, unit: data.unit, pedagogyPhase:data.phase, pedagogyUnit:data.pilot}, fields: {get: key => data[key], getAll: key => data[key] ?? []},
    querySelector: selector => selector === '.academy-result' ? result : selector === '.form-status' ? status : button
  }});
  return {status, button, result};
};
const waitFor = async button => {
  for (let i = 0; button.disabled && i < 1000; i++) await new Promise(resolve => setTimeout(resolve, 5));
  assert.equal(button.disabled, false);
};
test('flujos locales, cuenta, plan, temario y piloto', async () => {
  assert.match(html(), /Qué vas a practicar/);
  assert.equal(element('theme')['aria-pressed'], 'false');
  click({}, 'theme');
  assert.equal(element('theme')['aria-pressed'], 'true');
  click({}, 'theme');
  assert.equal(element('theme')['aria-pressed'], 'false');
  const privateRoutes = ['dashboard', 'account', 'calendar', 'evaluation', 'learning'];
  const assertGuest = () => {
    assert.equal(element('accountLink').dataset.go, 'access');
    for (const route of privateRoutes) {
      assert.ok(!element('nav').innerHTML.includes('data-go="' + route + '"'));
      const before = html();
      click({go:route});
      assert.equal(html(), before);
    }
  };
  const assertLocked = () => {
    for (const key of ['grammar', 'vocab', 'phrasal', 'collocations', 'idioms', 'pronunciation', 'listening', 'speaking', 'reading', 'writing']) {
      click({go:key});
      assert.match(html(), /Inicia sesión para acceder a la teoría y las actividades/);
      assert.match(html(), /<ul class="items">/);
      assert.doesNotMatch(html(), /class="example"|class="detail"|data-check|id="lesson-|data-unit=|Práctica activa|id="playLesson"|Contrastes fonéticos|Prefijos:/);
    }
    click({go:'grammar'});
    click({level:'A1'});
    assert.match(html(), /Subject pronouns/);
    assert.doesNotMatch(html(), /I, you, he, she, it, we, they/);
    click({go:'resources'});
    assert.match(html(), /Biblioteca recomendada/);
    assert.doesNotMatch(html(), /Prompt para tutor/);
  };
  assertLocked();
  click({go:'home'});
  assertGuest();
  click({go:'access'});
  assert.match(html(), /Inicia sesión/);

  click({go:'resources'});
  assert.equal((html().match(/class="library-art /g) || []).length, 24);
  const css = fs.readFileSync('styles.css', 'utf8');
  for (const [, cls] of html().matchAll(/class="library-art (art-[a-z]+)"/g)) assert.ok(css.includes('.'+cls));
  assert.ok(fs.statSync('assets/library.jpg').size > 10000);

  click({auth:'register'});
  const first = submit('accountForm',{name:'Ana', email:'ANA@example.com', password:'clave-larga'},'register');
  await waitFor(first.button);
  assert.match(html(), /Fecha de inicio/);
  assert.equal(element('accountLink').dataset.go, 'account');
  for (const route of privateRoutes) assert.ok(element('nav').innerHTML.includes('data-go="' + route + '"'));
  const lessons = ['vocab', 'phrasal', 'collocations', 'idioms', 'pronunciation', 'listening', 'speaking', 'reading', 'writing'];
  for (const key of lessons) {
    click({go:key});
    assert.ok(html().includes('id="lesson-' + key + '"'));
    assert.match(html(), /<h3>Teoría<\/h3>/);
    assert.match(html(), /<h3>Actividades<\/h3>/);
    const extra = {vocab:'wordform', idioms:'functions', writing:'connectors'}[key];
    assert.equal((html().match(/Ver respuesta orientativa/g) || []).length, extra ? 4 : 2);
    if (extra) assert.ok(html().includes('id="lesson-' + extra + '"'));
  }
  click({go:'grammar'});
  for (const level of ['A1', 'A2', 'B1', 'B2']) {
    click({level});
    assert.ok(html().includes('id="lesson-' + level + '"'));
    assert.equal((html().match(/Ver respuesta orientativa/g) || []).length, 2);
  }
  click({go:'reading'});
  assert.match(html(), /<blockquote lang="en">/);
  click({go:'listening'});
  click({}, 'playLesson');
  assert.match(element('lessonAudioStatus').textContent, /No hay una voz local/);
  const spoken = [];
  sandbox.window.speechSynthesis = {
    getVoices: () => [{localService:true, lang:'en-GB'}],
    cancel() {}, speak(utterance) { spoken.push(utterance); utterance.onstart(); utterance.onend(); }
  };
  sandbox.window.SpeechSynthesisUtterance = class { constructor(text) { this.text = text; } };
  click({}, 'playLesson');
  assert.match(spoken[0].text, /Saturday’s workshop/);
  assert.match(element('lessonAudioStatus').textContent, /Terminó/);
  click({go:'evaluation'});
  assert.match(html(), /Evaluación y diagnóstico/);
  click({go:'account'});
  assert.ok(!localStorage.getItem('dreex-account:ana@example.com').includes('clave-larga'));
  const invalid = submit('planForm',{start:'2026-12-07', minutes:'45', day:[]});
  assert.match(invalid.status.textContent, /al menos un día/);
  const saved = submit('planForm',{start:'2026-12-07', minutes:'45', day:['1','3']});
  assert.match(saved.status.textContent, /Plan guardado/);
  click({go:'calendar'});
  assert.match(html(), /59 sesiones de 45 minutos/);
  assert.match(html(), /lun[^<]*7[^<]*dic/i);
  assert.match(html(), /mié[^<]*9[^<]*dic/i);
  assert.doesNotMatch(html(), /mar[^<]*8[^<]*dic/i);
  click({go:'grammar'});
  click({level:'A1'});
  change({dataset:{check:'grammar-A1-1'},checked:true});
  const unit = 'a1-impersonal-it-and-invitations';
  assert.match(html(), /Hablar del tiempo y proponer un plan/);
  assert.equal((html().match(/type="radio" name="(?:weather|time-question|distance|invitation|negative-invitation|reading)"/g) || []).length, 18);
  const incomplete = submit('', {unit, weather:'1'});
  assert.match(incomplete.result.textContent, /todas las preguntas/);
  assert.ok(!JSON.parse(localStorage.getItem(legacy + ':account:ana@example.com')).academyAttempts[unit]);
  const finished = submit('', {
    unit, weather:'1', 'time-question':'2', distance:'0', invitation:'1', 'negative-invitation':'0', reading:'1'
  });
  assert.match(finished.result.innerHTML, /5 de 6/);
  assert.match(finished.result.innerHTML, /Para revisar/);
  click({go:'home'});
  click({go:'grammar'});
  assert.match(html(), /5 de 6/);

  const ana = JSON.parse(localStorage.getItem(legacy + ':account:ana@example.com'));
  assert.equal(ana.done['grammar-A1-1'], true);
  assert.equal(ana.plan.minutes, 45);
  assert.deepEqual(JSON.parse(localStorage.getItem(legacy)).done, {'grammar-A1-0':true});

  click({go:'learning'});
  assert.match(html(), /Recomendaciones de hoy/);
  assert.equal((html().match(/Piloto en revisión/g) ?? []).length, 21);
  const pilot = 'en-a11-town-services';
  const step = (phase, answers) => {
    click({learningUnit:pilot, learningPhase:phase});
    assert.ok(html().includes('data-pedagogy-phase="' + phase + '"'));
    return submit('', {pilot, phase, ...answers});
  };
  const rejectedDiagnostic = step('diagnostic', {});
  assert.match(rejectedDiagnostic.status.textContent, /Completa todas/);
  step('diagnostic', {'present-count':'0'});
  step('intro', {});
  step('practice', {'present-location':'there is', 'present-map':'1', 'hint-present-location':'yes'});
  assert.match(html(), /Con ayuda/);
  step('assessment', {'present-question':'is there a station nearby', 'present-two':'there are'});
  step('transfer', {'present-message':'0'});
  assert.match(html(), /Aplicado/);
  step('production', {'present-guide':'There is a shop near the station.'});
  assert.match(html(), /Pendiente de revisión/);
  click({go:'calendar'});
  assert.match(html(), /<time datetime="2026-12-07">/);
  assert.doesNotMatch(html(), /Hacer repaso/);
  today = '2026-12-07';
  click({go:'calendar'});
  assert.match(html(), /Hacer repaso/);
  step('review', {'present-review-singular':'there is'});
  today = '2026-12-14';
  step('reviewAlternate', {'present-review-plural':'1'});
  assert.match(html(), /Retenido/);
  assert.deepEqual(JSON.parse(localStorage.getItem(legacy + ':account:ana@example.com')), ana);
  assert.equal(JSON.parse(localStorage.getItem('dreex:learning:v1:ana@example.com')).events.length, 8);

  click({}, 'signOut');
  assertGuest();
  assertLocked();
  click({auth:'register'});
  const second = submit('accountForm',{name:'Luis', email:'luis@example.com', password:'otra-clave'},'register');
  await waitFor(second.button);
  assert.match(html(), /Luis/);
  click({go:'learning'});
  assert.doesNotMatch(html(), /Retenido/);
  assert.equal(localStorage.getItem('dreex:learning:v1:luis@example.com'), null);
  click({go:'calendar'});
  assert.match(html(), /59 sesiones de 240 minutos/);
  click({go:'grammar'});
  assert.doesNotMatch(html(), /5 de 6/);
  assert.doesNotMatch(html(), /data-check="grammar-A1-1" checked/);
  click({}, 'signOut');
  assertGuest();
  click({auth:'login'});
  const wrong = submit('accountForm',{email:'ana@example.com',password:'incorrecta'},'login');
  await waitFor(wrong.button);
  assert.match(wrong.status.textContent, /no coinciden/);
  const login = submit('accountForm',{email:'ana@example.com',password:'clave-larga'},'login');
  await waitFor(login.button);
  assert.match(html(), /Ana, tu ruta/);
  assert.match(html(), /45 min por sesión/);
  vm.runInContext(fs.readFileSync('app.js','utf8'), sandbox);
  click({go:'learning'});
  assert.match(html(), /Retenido/);
  click({go:'account'});
  assert.match(html(), /value="45"/);
  click({go:'grammar'});
  assert.match(html(), /5 de 6/);
  click({go:'account'});
  assert.match(html(), /Ana/);
  const generateCode = async () => {
    const button = { id: 'createRecoveryCode', dataset: {} };
    events.click({ target: { closest: () => button } });
    await waitFor(button);
    return element('recoveryStatus').textContent;
  };
  assert.match(html(), /Generar código de recuperación/);
  const oldCode = await generateCode();
  const recoveryCode = await generateCode();
  assert.match(recoveryCode, /^(?:[a-f0-9]{4}-){7}[a-f0-9]{4}$/);
  assert.notEqual(oldCode, recoveryCode);
  assert.ok(!localStorage.getItem('dreex-account:ana@example.com').includes(recoveryCode.replaceAll('-', '')));
  click({}, 'signOut');
  click({auth:'login'});
  assert.match(html(), /Olvidé mi contraseña/);
  click({auth:'reset'});
  assert.match(html(), /id="resetPasswordForm"/);
  const reset = {email:'ana@example.com', code:recoveryCode, password:'clave-nueva', confirmation:'clave-nueva'};
  const mismatch = submit('resetPasswordForm', {...reset, confirmation:'distinta'});
  assert.match(mismatch.status.textContent, /contraseñas no coinciden/);
  const rejected = submit('resetPasswordForm', {...reset, code:oldCode});
  await waitFor(rejected.button);
  assert.match(rejected.status.textContent, /correo o el código/);
  const changed = submit('resetPasswordForm', reset);
  await waitFor(changed.button);
  assert.match(html(), /Contraseña actualizada/);
  click({auth:'reset'});
  const reused = submit('resetPasswordForm', reset);
  await waitFor(reused.button);
  assert.match(reused.status.textContent, /correo o el código/);
  click({auth:'login'});
  const oldPassword = submit('accountForm',{email:'ana@example.com',password:'clave-larga'},'login');
  await waitFor(oldPassword.button);
  assert.match(oldPassword.status.textContent, /no coinciden/);
  const newPassword = submit('accountForm',{email:'ana@example.com',password:'clave-nueva'},'login');
  await waitFor(newPassword.button);
  assert.match(html(), /Ana, tu ruta/);
  assert.match(html(), /45 min por sesión/);
  click({go:'grammar'});
  assert.match(html(), /5 de 6/);

});
