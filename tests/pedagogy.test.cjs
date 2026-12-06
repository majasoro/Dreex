const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

function setup() {
  const context = vm.createContext({});
  const { sourcePaths } = require('../academy/catalog-sources.cjs');
  for (const path of [...sourcePaths, 'academy/pedagogy/storage.js']) {
    vm.runInContext(fs.readFileSync(path, 'utf8'), context, { filename: path });
  }
  return vm.runInContext('({engine: pedagogyEngine, catalog: pedagogyLibrary, validation: pedagogyValidation, exercises: pedagogyExercises, storage: pedagogyStorage})', context);
}

test('el catálogo exige bancos distintos, un grafo válido y controles de publicación', () => {
  const { catalog, validation } = setup();
  assert.equal(catalog.units.length, 21);
  assert.equal(new Set(catalog.units.map(unit => unit.level)).size, 8);
  assert.equal(validation.validate(catalog).length, 0);
  const edited = structuredClone(catalog);
  edited.graph[0].prerequisites = ['en.existence.past', 'en.missing'];
  edited.units[0].banks.review[0].prompt = edited.units[0].banks.diagnostic[0].prompt;
  edited.units[0].editorial = 'Published';
  edited.units[0].references.push('unknown');
  const errors = validation.validate(edited).join('\n');
  for (const check of [/ciclo/, /inexistente/, /ejercicio repetido/, /publicación sin audio/, /metadatos incompletos/]) {
    assert.match(errors, check);
  }
  const duplicated = structuredClone(catalog);
  duplicated.graph.push(duplicated.graph[0]);
  assert.match(validation.validate(duplicated).join('\n'), /ids duplicados/);
  assert.match(validation.validate(duplicated).join('\n'), /descriptores duplicados/);
});

test('los formatos cerrados corrigen respuestas válidas y el formato abierto queda pendiente', () => {
  const { exercises, validation } = setup();
  const base = { id: 'example', prompt: 'Consigna de prueba', error: 'en.example.usage', feedback: { correct: 'Correcta por la regla.', incorrect: 'Revisa la regla.' } };
  const options = [{ id: 'a', label: 'First' }, { id: 'b', label: 'Second' }, { id: 'c', label: 'Third' }];
  for (const type of ['gap', 'word-formation', 'transformation', 'correction', 'translation', 'dictation']) {
    const item = { ...base, type, variants: ["It isn't far", 'It is not far'] };
    assert.equal(validation.exerciseValid(item), true);
    assert.equal(exercises.grade(item, '  It isn’t FAR!  ').status, 'correct');
    assert.equal(exercises.grade(item, 'It is far.').status, 'incorrect');
    assert.equal(exercises.grade(item, ''), null);
  }
  for (const type of ['choice', 'listening', 'reading']) {
    const item = { ...base, type, options, key: 'b' };
    assert.equal(validation.exerciseValid(item), true);
    assert.equal(exercises.grade(item, 'b').status, 'correct');
    assert.equal(exercises.grade(item, 'c').status, 'incorrect');
    assert.equal(exercises.grade(item, 'unknown'), null);
  }
  const multiple = { ...base, type: 'multiple', options, key: ['a', 'c'] };
  const order = { ...base, type: 'order', options, key: ['b', 'a', 'c'] };
  const match = { ...base, type: 'match', options, pairs: ['Primero', 'Tercero'], key: ['a', 'c'] };
  for (const item of [multiple, order, match]) {
    assert.equal(validation.exerciseValid(item), true);
    assert.equal(exercises.grade(item, item.key).status, 'correct');
  }
  assert.equal(exercises.grade(multiple, ['c','a']).status, 'correct');
  assert.equal(exercises.grade(multiple, ['a','a']), null);
  assert.equal(exercises.grade(order, ['a','b','c']).status, 'incorrect');
  assert.equal(exercises.grade(order, ['b','a','a']), null);
  assert.equal(exercises.grade(match, ['c','a']).status, 'incorrect');
  for (const type of ['writing', 'conversation', 'communicative']) {
    const item = { ...base, type, rubric: ['Expresa la idea central.', 'Relaciona el ejemplo con el objetivo.'] };
    assert.equal(validation.exerciseValid(item), true);
    assert.equal(exercises.score([item], { example: 'This is a submitted response.' }).fraction, null);
    assert.equal(exercises.grade(item, 'This is a submitted response.').status, 'pending');
    assert.equal(exercises.grade(item, '  '), null);
  }
});

test('un ciclo completo conserva ayudas, independencia, aplicación y dos repasos en fechas distintas', () => {
  const { engine, catalog } = setup();
  const [unit] = catalog.units;
  const result = profile => engine.evidence(profile, unit);
  const day = '2026-12-05';
  let profile = engine.migrate({ academyAttempts: { old: { score: 1 } }, done: { old: true } });
  const put = (phase, date, answers = {}, help = false) => {
    const next = engine.record(catalog, profile, unit, { phase, day: date, answers, hints: help ? ['present-location'] : [] });
    assert.ok(next, phase);
    profile = next;
  };
  assert.equal(result(profile).state, 'Not assessed');
  assert.equal(engine.record(catalog, profile, unit, { phase:'assessment', day, answers:{} }), null);
  put('diagnostic', day, {'present-count': '0'});
  put('intro', day);
  assert.equal(result(profile).state, 'Introduced');
  put('practice', day, {'present-location': 'there is', 'present-map': '1'}, true);
  assert.equal(profile.events.at(-1).assisted, true);
  assert.equal(result(profile).state, 'Practised');
  put('assessment', day, {'present-question': 'Is there a station nearby?', 'present-two': 'there are'});
  assert.equal(result(profile).state, 'Independent');
  assert.equal(result(profile).due, '2026-12-07');
  put('production', day, {'present-guide': 'There is a store. There are two benches near it.'});
  assert.equal(result(profile).pending, 1);
  assert.equal(result(profile).state, 'Independent');
  put('transfer', day, {'present-message':'0'});
  assert.equal(result(profile).state, 'Applied');
  assert.equal(engine.eligibility(catalog, profile, unit, 'review', '2026-12-06'), false);
  assert.equal(engine.recommend(catalog, profile, '2026-12-07', 3)[0].phase, 'review');
  put('review', '2026-12-07', {'present-review-singular':'there is'});
  assert.equal(result(profile).due, '2026-12-14');
  assert.equal(result(profile).state, 'Applied');
  put('reviewAlternate', '2026-12-14', {'present-review-plural':'1'});
  assert.equal(result(profile).state, 'Retained');
  put('review', '2027-01-04', {'present-review-singular':'there are'});
  assert.equal(result(profile).state, 'Applied');
  assert.equal(result(profile).due, '2027-01-05');
  assert.equal(result(profile).errors['en.existence.present.usage'], 2);
  assert.equal(engine.recommend(catalog, profile, '2027-01-05', 2).length, 0);
});

test('los prerrequisitos admiten una prueba específica de suficiencia y la reevaluación usa otro banco', () => {
  const { engine, catalog } = setup();
  const [, unit] = catalog.units;
  const day = '2026-12-05';
  const record = (profile, phase, answers) => engine.record(catalog, profile, unit, { phase, answers, day });
  const empty = engine.migrate(null);
  let weak = record(empty, 'diagnostic', {'past-count':'1'});
  weak = record(weak, 'intro', {});
  weak = record(weak, 'practice', {'past-report':'0', 'past-negative':'were not'});
  assert.equal(engine.eligibility(catalog, weak, unit, 'assessment', day), false);
  let strong = record(empty, 'diagnostic', {'past-count':'2'});
  assert.equal(engine.evidence(strong, unit).state, 'Recognised');
  assert.equal(engine.eligibility(catalog, strong, unit, 'assessment', day), false);
  const [previous] = catalog.units;
  strong = engine.record(catalog, strong, previous, { phase:'diagnostic', day, answers:{'present-count':'1'} });
  strong = engine.record(catalog, strong, previous, { phase:'sufficiency', day, answers:{'en-a11-town-services-placement':'Are there any printers available','present-placement-fountain':'There is'} });
  assert.equal(engine.eligibility(catalog, strong, unit, 'assessment', day), true);
  strong = record(strong, 'assessment', {'past-question':'were there a market yesterday', 'past-tables':'1'});
  assert.equal(engine.eligibility(catalog, strong, unit, 'assessment', day), false);
  strong = record(strong, 'intro', {});
  strong = record(strong, 'practice', {'past-report':'0', 'past-negative':'weren’t'});
  strong = record(strong, 'assessmentAlternate', {'past-new-sign':'1'});
  assert.equal(engine.evidence(strong, unit).state, 'Independent');
  assert.equal(engine.recommend(catalog, { ...empty, goal:'B2' }, day, 3)[0].unit.level, 'B2.2');
});

test('el repositorio no transforma ni sobrescribe datos históricos de otros perfiles', () => {
  const { storage, engine } = setup();
  const persisted = new Map([['english-lab-b2-2026-v1:account:ana', '{"days":{"2026-12-05":true}}']]);
  const backend = { getItem: key => persisted.get(key), setItem: (key, value) => persisted.set(key, value) };
  assert.equal(storage.load(backend, 'ana').events.length, 0);
  storage.save(backend, 'ana', { ...engine.migrate(null), goal: 'A2' });
  assert.equal(storage.load(backend, 'ana').goal, 'A2');
  assert.equal(storage.load(backend, 'luis').goal, '');
  assert.equal(persisted.get('english-lab-b2-2026-v1:account:ana'), '{"days":{"2026-12-05":true}}');
  persisted.set('dreex:learning:v1:ana', '{"version":2,"events":[]}');
  assert.throws(() => storage.load(backend, 'ana'), /incompatible/);
});

test('varios fallos de evaluación y transferencia abren nuevas formas tras práctica correctiva', () => {
  const { engine, catalog } = setup();
  const [unit] = catalog.units;
  let profile = engine.migrate(null);
  let day = '2026-12-05';
  const put = (phase, answers = {}) => {
    const next = engine.record(catalog, profile, unit, { phase, day, answers });
    assert.ok(next, phase);
    profile = next;
  };
  put('diagnostic', { 'present-count': '0' });
  put('intro');
  put('practice', { 'present-location':'there is', 'present-map':'1' });
  put('assessment', { 'present-question':'Is it far?', 'present-two':'There is' });
  put('assessmentAlternate', { 'present-new-shop':'There is' });
  assert.equal(engine.eligibility(catalog, profile, unit, 'retryAssessment', day), false);
  const repair = unit.banks.repair[0];
  put('repair', { [repair.id]:repair.variants[0] });
  const first = engine.itemsFor(profile, unit, 'retryAssessment', day)[0];
  put('retryAssessment', { [first.id]:'There is' });
  put('repair', { [repair.id]:repair.variants[0] });
  const second = engine.itemsFor(profile, unit, 'retryAssessment', day)[0];
  assert.notEqual(first.id, second.id);
  put('retryAssessment', { [second.id]:'incorrect' });
  put('repair', { [repair.id]:repair.variants[0] });
  assert.equal(engine.eligibility(catalog, profile, unit, 'retryAssessment', day), false);
  day = '2026-12-07';
  const renewed = engine.itemsFor(profile, unit, 'retryAssessment', day)[0];
  put('retryAssessment', { [renewed.id]: renewed.variants[0] });
  assert.equal(engine.evidence(profile, unit).state, 'Independent');
  put('transfer', { 'present-message':'1' });
  put('transferAlternate', { 'present-transfer-desk':'1' });
  put('repair', { [repair.id]:repair.variants[0] });
  const transfer = engine.itemsFor(profile, unit, 'retryTransfer', day)[0];
  put('retryTransfer', { [transfer.id]:'incorrect' });
  put('repair', { [repair.id]:repair.variants[0] });
  assert.equal(engine.eligibility(catalog, profile, unit, 'retryTransfer', day), false);
  day = '2026-12-09';
  put('retryTransfer', { [transfer.id]:transfer.variants[0] });
  assert.equal(engine.evidence(profile, unit).state, 'Applied');
  assert.equal(profile.events.filter(event => event.phase === 'retryAssessment').length, 3);
  assert.equal(profile.events.filter(event => event.phase === 'retryTransfer').length, 2);
  assert.equal(engine.recommend(catalog, profile, '2026-12-10', 20).find(item => item.unit.id === unit.id)?.phase, 'review');
});

test('la suficiencia falta cuando no existe una unidad y la producción abierta no califica habilidades', () => {
  const { engine, catalog } = setup();
  const [unit, dependant] = catalog.units;
  const missing = { ...catalog, units: catalog.units.slice(1) };
  const day = '2026-12-05';
  const start = engine.migrate(null);
  assert.equal(engine.prerequisites(missing, start, dependant)[0].status, 'unavailable');
  let profile = engine.record(catalog, start, unit, {phase:'diagnostic',day,answers:{'present-count':'1'}});
  profile = engine.record(catalog, profile, unit, {phase:'intro',day});
  profile = engine.record(catalog, profile, unit, {phase:'assessment',day,
    answers:{'present-question':'Is there a station nearby','present-two':'There are'}});
  unit.banks.transfer[0].dimension = 'Listening';
  profile = engine.record(catalog, profile, unit, {phase:'transfer',day,audio:'transcript',answers:{'present-message':'0'}});
  assert.equal(engine.competencies(profile,unit,day).Listening.attempts,0);
  assert.equal(engine.competencies(profile,unit,day).Reading.attempts,1);
  assert.equal(engine.recommend(catalog, profile, '2026-12-06', 30).find(row => row.unit.id === unit.id)?.phase, 'production');
  profile = engine.record(catalog, profile, unit, {phase:'production',day,answers:{'present-guide':'There is a library.'}});
  assert.equal(engine.competencies(profile,unit,day).Writing.state,'Not assessed');
  assert.equal(engine.competencies(profile,unit,day).Writing.pending,1);
  assert.equal(engine.record(catalog,profile,unit,{phase:'review',day:'2026-12-04'}),null);
  assert.equal(engine.record(catalog,profile,unit,{phase:'practice',day:'2026-02-30'}),null);
  assert.equal(engine.record(catalog,profile,unit,{phase:'production',day,answers:{'present-guide':'There is a library.'}}),null);
});

test('una valoración humana de escritura cambia la evidencia y conserva los criterios', () => {
  const { engine, catalog } = setup();
  const [unit] = catalog.units;
  const day = '2026-12-05';
  let profile = engine.migrate(null);
  const put = (phase, answers) => {
    profile = engine.record(catalog, profile, unit, { phase, day, answers });
  };
  put('diagnostic', { 'present-count':'1' });
  put('intro');
  put('production', { 'present-guide':'There is a pharmacy. There are two benches.' });
  profile.events.at(-1).reviewId = 'review-test';
  assert.equal(engine.competencies(profile, unit, day).Writing.pending, 1);
  profile.reviews = [{ id:'review-test', review:{ reviewer:'Docente', date:day, criteria:[
    { criterion:'Usa la forma plural.', rating:'logrado' },
    { criterion:'Indica una ubicación.', rating:'parcial' }
  ] } }];
  const rated = engine.competencies(profile, unit, day);
  assert.equal(rated.Writing.pending, 0);
  assert.equal(rated.Writing.state, 'Practised');
  assert.equal(rated.Speaking.state, 'Not assessed');
  assert.equal(engine.evidence(profile, unit).state, 'Recognised');
});

test('recomienda producción oral y escrita dentro del tiempo restante y rechaza historias duplicadas', () => {
  const { engine, catalog, storage } = setup();
  const oral = catalog.units.find(unit => unit.id === 'en-weekend-plans');
  const [writing] = catalog.units;
  const day = '2026-12-05';
  const applied = (unit, profile) => {
    for (const phase of ['diagnostic', 'intro', 'assessment', 'transfer']) {
      const answers = Object.fromEntries((unit.banks[phase] ?? []).map(item => [item.id, item.variants?.[0] ?? item.key]));
      profile = engine.record(catalog, profile, unit, { phase, day, answers });
      assert.ok(profile);
    }
    return profile;
  };
  const profile = applied(oral, applied(writing, engine.migrate(null)));
  const tomorrow = '2026-12-06';
  const focused = { ...catalog, units:[writing, oral] };
  assert.deepEqual(Array.from(engine.recommend(focused, profile, tomorrow, 24), item => item.phase), ['production', 'production']);
  assert.equal(engine.recommend(focused, profile, tomorrow, 12).length, 1);
  assert.equal(engine.recommend(focused, profile, day, 12).length, 0);

  const duplicate = { ...profile, events:[...profile.events, profile.events.at(-1)] };
  const backend = { getItem: () => JSON.stringify(duplicate) };
  assert.throws(() => storage.load(backend, 'student@example.test'), /inválido/);
});

test('el grafo curricular orienta sin bloquear si falta una unidad y detecta ciclos', () => {
  const { engine, catalog } = setup();
  const curricular = JSON.parse(fs.readFileSync('docs/knowledge-graph-alpha.json','utf8'));
  assert.equal(engine.curriculumIssues(curricular).length,0);
  const copy = structuredClone(curricular);
  copy.nodes.find(node => node.id === 'grammar.subject-pronouns').prerequisites.push('grammar.present-simple');
  assert.match(engine.curriculumIssues(copy).join(' '),/Ciclo/);
  const library = { ...catalog, units: catalog.units.filter(item => item.curriculumId !== 'grammar.subject-pronouns'), curriculum:curricular };
  const unit = library.units.find(item => item.id === 'en-alpha-present-simple');
  const today = '2026-12-05';
  let profile = engine.migrate(null);
  assert.equal(engine.prerequisites(library,profile,unit)[0].status,'unavailable');
  for (const phase of ['diagnostic','intro','practice']) {
    const answers = Object.fromEntries((unit.banks[phase] ?? []).map(item => [item.id,item.variants?.[0] ?? item.key]));
    profile = engine.record(library,profile,unit,{phase,day:today,answers});
  }
  assert.equal(engine.eligibility(library,profile,unit,'assessment',today),true);
});

test('la política configurable distingue habilidades y prioriza corregir productionWriting', () => {
  const { engine, catalog } = setup();
  const unit = catalog.units.find(item => item.id === 'en-alpha-present-simple');
  const today = '2026-12-05';
  let profile = engine.migrate(null);
  for (const phase of ['diagnostic','intro','assessment']) {
    const answers = Object.fromEntries((unit.banks[phase] ?? []).map(item => [item.id,item.variants?.[0] ?? item.key]));
    profile = engine.record(catalog,profile,unit,{phase,day:today,answers,audio:'heard'});
    assert.ok(profile);
  }
  assert.equal(engine.competencies(profile,unit,today).Reading.state,'Independent');
  assert.equal(engine.competencies(profile,unit,today).Listening.state,'Independent');
  assert.equal(engine.competencies(profile,unit,today).Speaking.state,'Not assessed');
  const strict = {...engine.policy,skills:{...engine.policy.skills,Listening:{...engine.policy.skills.Listening,independent:3}}};
  assert.equal(engine.competencies(profile,unit,today,strict).Listening.state,'Practised');
  const later = '2027-01-05';
  const expired = engine.competencies(profile,unit,later).Grammar;
  assert.equal(expired.risk,'overdue');
  assert.equal(expired.historical,'Independent');
  assert.equal(engine.eligibility(catalog,profile,unit,'reassessment',later),true);
  const item = unit.banks.productionWriting[0];
  profile.reviews = [{id:'fixture-review',unit:unit.id,revision:unit.revision,item:item.id,dimension:'Writing',
    review:{criteria:[{rating:'parcial'}],date:'2026-12-06'}}];
  const focus = {...catalog,units:[unit]};
  const nextDay = '2026-12-06';
  const correction = engine.recommend(focus,profile,nextDay,50)[0];
  assert.equal(correction.phase,'productionWriting');
  assert.match(correction.reason,/Corrige/);
});

test('las primeras cinco unidades A1.1 enlazan el plan y separan los bancos por fase', async () => {
  const { readPlan } = await import('../scripts/curriculum-plan.mjs');
  const { catalog } = setup();
  for (const row of readPlan().slice(0, 5)) {
    const unit = catalog.units.find(item => item.title === row.title);
    assert.ok(unit, row.title);
    assert.equal(unit.curriculumId, row.primary);
    assert.equal(unit.editorial, 'Review');
    assert.equal(unit.stimuli.practice.audioKind, 'synthetic');
    assert.ok(unit.banks.practice.some(item => item.type === 'listening'));
    assert.ok(unit.banks.practice.some(item => item.type === 'reading'));
    assert.equal(unit.banks.practice.length, 20);
    assert.equal(unit.banks.assessment.length + unit.banks.assessmentAlternate.length, 12);
    for (const skill of ['reading', 'listening']) {
      assert.notEqual(unit.stimuli.assessment[skill], unit.stimuli.practice[skill]);
      assert.ok(unit.banks.assessment.some(item => item.type === skill));
    }
    assert.equal(new Set(unit.chapters.flatMap(chapter => chapter.sections.flatMap(section => section.examples))).size, 15);
    assert.ok(unit.banks.repair.length >= 2);
    assert.ok(unit.banks.reviewAlternate.length >= 3);
    assert.equal(unit.banks.production[0].type, 'speaking');
    assert.equal(unit.banks.productionWriting[0].type, 'writing');
  }
});

test('el segundo lote tiene un solo representante por plaza y conserva las revisiones existentes', async () => {
  const { readPlan } = await import('../scripts/curriculum-plan.mjs');
  const { catalog } = setup();
  for (const row of readPlan().slice(5, 10)) {
    const matches = catalog.units.filter(unit => unit.level === row.level && unit.curriculumId === row.primary);
    assert.equal(matches.length, 1, row.title);
    assert.equal(matches[0].editorial, 'Review');
    if (row.primary !== 'grammar.there-is-there-are') {
      const unit = matches[0];
      assert.equal(unit.banks.practice.length, 20);
      assert.equal(unit.banks.assessment.length + unit.banks.assessmentAlternate.length, 10);
      assert.notEqual(unit.stimuli.assessment.listening, unit.stimuli.practice?.listening ?? unit.listening);
    }
  }
  const present = catalog.units.find(unit => unit.id === 'en-alpha-present-simple');
  const services = catalog.units.find(unit => unit.id === 'en-a11-town-services');
  assert.equal(present.revision, 1);
  assert.equal(services.revision, 1);
  assert.equal(services.banks.production[0].id, 'present-guide');
  assert.equal(services.banks.productionWriting[0].type, 'writing');
  assert.equal(services.banks.productionSpeaking[0].type, 'speaking');
});

test('la separación de estímulos y las referencias de léxico se validan', () => {
  const { catalog, validation } = setup();
  const copy = structuredClone(catalog);
  const unit = copy.units.find(item => item.id === 'en-a11-classroom-objects');
  unit.stimuli.assessment.reading = unit.stimuli.practice.reading;
  unit.lexicon[0].references = ['desconocida'];
  assert.match(validation.validate(copy).join('\n'), /estímulo compartido/);
  assert.match(validation.validate(copy).join('\n'), /léxico inválido/);
  assert.ok(unit.banks.diagnostic.some(item => item.dimension === 'Vocabulary' && item.type === 'choice'));
  assert.ok(unit.banks.review.some(item => item.dimension === 'Vocabulary' && item.type === 'translation'));
});
