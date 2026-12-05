const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const { createHash } = require('node:crypto');

const read = file => fs.readFileSync(file, 'utf8');
const json = file => JSON.parse(read(file));
const load = (files, expression) => {
  const context = vm.createContext({});
  for (const file of files) vm.runInContext(read(file), context);
  return JSON.parse(vm.runInContext('JSON.stringify(' + expression + ')', context));
};
const { schemaVersion, source, ...snapshot } = json('docs/curriculum-v1.json');

test('el currículo histórico conserva el inventario y coincide con la app', () => {
  const runtime = load(['course-data.js'], 'courseData');
  assert.equal(schemaVersion, 1);
  assert.equal(source, 'course-data.js');
  assert.deepEqual(snapshot, runtime);
  const legacy = read('legacy/index.html');
  assert.equal(createHash('sha256').update(legacy).digest('hex'), '55360c3b85a206c1c715f08fe468bb89dcbb5596753ed5121dca455b97341984');
  const original = JSON.parse(legacy.match(/<script id="data" type="application\/json">(.*?)<\/script>/s)[1]);
  assert.deepEqual(original, snapshot);
  new vm.Script(legacy.match(/<script>(.*?)<\/script>/s)[1]);
  assert.equal(runtime.weeks.flatMap(week => week[3]).length, 59);
  assert.equal(runtime.quiz.length, 12);
});

test('la matriz registra 194 fichas distintas y referencias válidas al inventario', () => {
  const matrix = json('docs/avi-crosswalk.json');
  const totals = {'A1-': 34, 'A1+': 28, 'A2-': 24, 'A2+': 19, 'B1-': 21, 'B1+': 23, 'B2-': 26, 'B2+': 19};
  const coverage = { topic: 0, partial: 0, gap: 0 };
  assert.equal(matrix.units.length, 194);
  assert.equal(new Set(matrix.units.map(unit => unit.url)).size, 194);
  const document = read('docs/AVI_CROSSWALK.md');
  for (const unit of matrix.units) {
    assert.ok(unit.level in totals && unit.status in coverage);
    const url = new URL(unit.url);
    assert.equal(url.protocol, 'https:');
    assert.equal(url.hostname, 'avi.cuaed.unam.mx');
    assert.ok(document.includes('](' + unit.url + ') |'));
    assert.equal(unit.references.length === 0, unit.status === 'gap');
    coverage[unit.status]++;
    for (const ref of unit.references) {
      const grammar = /^grammar-([AB][12])-(\d+)$/.exec(ref.legacyId);
      const [, module, position] = grammar ?? /^([a-z]+)-(\d+)$/.exec(ref.legacyId);
      const entry = (grammar ? snapshot.grammar[module] : snapshot[module])[Number(position)];
      assert.equal(Array.isArray(entry) ? entry[0] : entry, ref.title);
    }
  }
  for (const [level, total] of Object.entries(totals)) {
    assert.equal(matrix.units.filter(unit => unit.level === level).length, total);
  }
  assert.deepEqual(coverage, { topic: 130, partial: 55, gap: 9 });
});

test('el catálogo tiene claves válidas y el corrector rechaza intentos incompletos', () => {
  const files = ['academy/catalog.js', 'academy/assessment.js'];
  const units = load(files, 'academyCatalog');
  assert.equal(new Set(units.map(unit => unit.id)).size, units.length);
  for (const unit of units) {
    assert.ok(unit.objective && unit.context && unit.transfer && unit.model);
    assert.ok(Number.isInteger(unit.revision) && unit.revision >= 1);
    assert.ok(unit.explanations.every(item => item.title && item.text && item.example));
    assert.equal(new Set(unit.questions.map(question => question.id)).size, unit.questions.length);
    for (const question of unit.questions) {
      assert.ok(question.prompt && question.feedback && question.choices[question.answer]);
      assert.equal(new Set(question.choices).size, question.choices.length);
    }
  }
  const evaluate = choices => load(files, 'academyAssessment.grade(academyCatalog[0], ' + JSON.stringify(choices) + ')');
  assert.equal(evaluate(['1']), null);
  assert.equal(evaluate(['1', '2', '0', '2', '0', 'J']), null);
  assert.equal(evaluate(['1', '2', '0', '2', '0', '4']), null);
  assert.equal(evaluate(['1', '2', '0', '2', '0', '1']).score, 6);
  assert.equal(evaluate(['0', '0', '1', '1', '1', '0']).score, 0);
});

test('el grafo Alpha traza las 334 entradas V1 y las 194 fichas AVI y no tiene ciclos', () => {
  const graph = json('docs/knowledge-graph-alpha.json');
  const matrix = json('docs/avi-crosswalk.json');
  assert.equal(new Set(graph.nodes.map(node => node.id)).size, graph.nodes.length);
  const ids = new Set(graph.nodes.flatMap(node => node.inventory));
  assert.equal(ids.size, 334);
  const urls = new Set(graph.nodes.flatMap(node => node.avi.map(ref => ref.url)));
  assert.deepEqual(urls, new Set(matrix.units.map(unit => unit.url)));
  const map = new Map(graph.nodes.map(node => [node.id, node]));
  const active = new Set();
  const visited = new Set();
  function check(id) {
    assert.ok(map.has(id), id);
    assert.ok(!active.has(id), 'ciclo en ' + id);
    if (visited.has(id)) return;
    active.add(id);
    for (const next of map.get(id).prerequisites) check(next);
    active.delete(id);
    visited.add(id);
  }
  for (const node of graph.nodes) check(node.id);
  assert.ok(map.has('mediation.qualified-argument'));
  assert.ok(graph.profiles['B2+']);
});

test('el plan de 200 unidades traza conocimientos principales y secundarios sin referencias rotas', async () => {
  const { readPlan, coverage } = await import('../scripts/curriculum-plan.mjs');
  const graph = json('docs/knowledge-graph-alpha.json');
  const plan = readPlan();
  assert.equal(plan.length, 200);
  const report = coverage(plan, graph);
  assert.equal(report.size, 344);
  assert.equal([...report.values()].reduce((sum, row) => sum + row.primary.length, 0), 200);
  const ending = plan.find(unit => unit.title === 'Pronunciar el pasado');
  assert.equal(ending.level, 'A1.2');
  assert.equal(graph.nodes.find(node => node.id === ending.primary).level, 'A2');
  assert.throws(() => coverage([{ ...ending, secondary: ['pronunciation.inexistente'] }], graph), /inexistente/);
  assert.throws(() => coverage([{ ...ending, secondary: [ending.primary] }], graph), /repetido/);
  for (const node of graph.nodes) {
    assert.ok(node.level && node.descriptor, node.id);
    assert.deepEqual((node.relations ?? []).map(link => link.target), node.prerequisites);
    assert.ok((node.relations ?? []).every(link => link.rationale?.trim()));
  }
});
