import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { runInNewContext } from 'node:vm';
import { coverage, readPlan } from './curriculum-plan.mjs';

const source = name => readFileSync(new URL('../' + name, import.meta.url), 'utf8');
const context = ['exercises', 'engine', 'alpha-content', 'content', 'validation']
  .map(name => source('academy/pedagogy/' + name + '.js')).join('\n');
const { library, errors } = runInNewContext(context + '\n({library: pedagogyLibrary, errors: pedagogyValidation.validate(pedagogyLibrary)})');
const graph = JSON.parse(source('docs/knowledge-graph-alpha.json'));
const plan = readPlan();
const links = coverage(plan, graph);
const states = ['Draft', 'Review', 'Validated', 'Published'];
const report = {
  scope: 'Catálogo versionado en Git. Las revisiones locales de Academic Studio quedan fuera de CI.',
  planned: plan.length,
  developed: library.units.length,
  byLevel: {},
  coverage: { nodes: links.size, primary: 0, secondary: 0, unlinked: [], withoutContent: graph.audit.withoutUnits },
  contentIssues: errors,
  tests: {}
};
for (const [id, link] of links) {
  if (link.primary.length) report.coverage.primary++;
  if (link.secondary.length) report.coverage.secondary++;
  if (!link.primary.length && !link.secondary.length) report.coverage.unlinked.push(id);
}

const counts = {};
function increment(record, key) { record[key] = (record[key] ?? 0) + 1; }

for (const row of plan) increment(counts, row.level);
for (const [level, planned] of Object.entries(counts)) {
  const units = library.units.filter(unit => unit.level === level);
  const summary = { planned, developed: units.length, editorial: Object.fromEntries(states.map(state => [state, 0])),
    banks: {}, activities: {}, units: [] };
  for (const unit of units) {
    increment(summary.editorial, unit.editorial);
    for (const [bank, items] of Object.entries(unit.banks)) {
      summary.banks[bank] = (summary.banks[bank] ?? 0) + items.length;
      for (const item of items) increment(summary.activities,
        item.dimension ?? ({ reading: 'Reading', listening: 'Listening', conversation: 'Interaction',
          speaking: 'Speaking', writing: 'Writing', communicative: 'Open' })[item.type] ?? 'Unclassified');
    }
    const examples = new Set(unit.chapters?.flatMap(chapter => chapter.sections.flatMap(section => section.examples)));
    const assessment = ['assessment', 'assessmentAlternate']
      .reduce((sum, bank) => sum + (unit.banks[bank]?.length ?? 0), 0);
    const match = plan.find(row => row.level === level && row.primary === unit.curriculumId);
    summary.units.push({ id: unit.id, plan: match?.title ?? null, examples: examples.size,
      practice: unit.banks.practice?.length ?? 0, assessment,
      targets: { structuredTheory: (unit.chapters?.length ?? 0) >= 2, contextualExamples: examples.size >= 15,
        practice: (unit.banks.practice?.length ?? 0) >= 20, independentAssessment: assessment >= 10 },
      hasReading: !!unit.reading, hasListening: !!unit.listening,
      hasSpeaking: !!unit.banks.production?.some(item => item.type === 'speaking'),
      hasWriting: !!unit.banks.productionWriting?.some(item => item.type === 'writing'),
      hasPronunciation: !!unit.pronunciation, hasRecovery: !!unit.banks.repair?.length,
      hasRetention: !!unit.banks.review?.length && !!unit.banks.reviewAlternate?.length });
  }
  report.byLevel[level] = summary;
}

for (const kind of ['node', 'browser']) {
  const directory = process.argv[2];
  const path = directory && join(directory, kind === 'node' ? 'node.tap' : 'browser.log');
  report.tests[kind] = { runnerOutcome: process.env['DREEX_' + kind.toUpperCase() + '_OUTCOME'] ?? 'not-recorded',
    log: path && existsSync(path) ? readFileSync(path, 'utf8') : null };
}
console.log(JSON.stringify(report, null, 2));
if (errors.length) process.exitCode = 1;
