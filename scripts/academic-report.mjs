import catalogSources from '../academy/catalog-sources.cjs';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { runInNewContext } from 'node:vm';
import { coverage, readPlan } from './curriculum-plan.mjs';

const source = name => readFileSync(new URL('../' + name, import.meta.url), 'utf8');
const { library, errors, graphErrors } = runInNewContext(catalogSources.catalogSource() + '\n({library: pedagogyLibrary, errors: pedagogyValidation.validate(pedagogyLibrary), graphErrors: pedagogyEngine.curriculumIssues})');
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
  contentIssues: [...errors, ...graphErrors(graph)],
  pendingAcademicReview: library.units.filter(unit => ['Draft', 'Review'].includes(unit.editorial)).map(unit => unit.id),
  tests: {}
};
for (const [id, link] of links) {
  if (link.primary.length) report.coverage.primary++;
  if (link.secondary.length) report.coverage.secondary++;
  if (!link.primary.length && !link.secondary.length) report.coverage.unlinked.push(id);
}

const counts = {};
const percent = (part, total) => total ? Math.round(part * 1000 / total) / 10 : 0;
function increment(record, key) { record[key] = (record[key] ?? 0) + 1; }

for (const row of plan) increment(counts, row.level);
for (const [level, planned] of Object.entries(counts)) {
  const units = library.units.filter(unit => unit.level === level);
  const summary = { planned, developed: units.length, editorial: Object.fromEntries(states.map(state => [state, 0])),
    banks: {}, activities: {}, audio: {}, lexicon: {}, mapped: 0, units: [] };
  for (const unit of units) {
    increment(summary.editorial, unit.editorial);
    for (const [bank, items] of Object.entries(unit.banks)) {
      summary.banks[bank] = (summary.banks[bank] ?? 0) + items.length;
      for (const item of items) increment(summary.activities,
        item.dimension ?? ({ reading: 'Reading', listening: 'Listening', conversation: 'Interaction',
          speaking: 'Speaking', writing: 'Writing', communicative: 'Open' })[item.type] ?? 'Unclassified');
    }
    for (const sample of Object.values(unit.stimuli ?? {})) increment(summary.audio, sample.audioKind);
    for (const entry of unit.lexicon ?? []) increment(summary.lexicon, entry.kind);
    const examples = new Set(unit.chapters?.flatMap(chapter => chapter.sections.flatMap(section => section.examples)));
    const assessment = ['assessment', 'assessmentAlternate']
      .reduce((sum, bank) => sum + (unit.banks[bank]?.length ?? 0), 0);
    const match = plan.find(row => row.level === level && row.primary === unit.curriculumId);
    const role = unit.id.startsWith('en-alpha-') ? 'reference' : unit.chapters ? 'curriculum' : 'pilot';
    summary.units.push({ id: unit.id, role, plan: match?.title ?? null, examples: examples.size,
      practice: unit.banks.practice?.length ?? 0, assessment,
      targets: { structuredTheory: (unit.chapters?.length ?? 0) >= 2, contextualExamples: examples.size >= 15,
        practice: (unit.banks.practice?.length ?? 0) >= 20, independentAssessment: assessment >= 10 },
      hasReading: !!unit.reading, hasListening: !!unit.listening,
      hasSpeaking: [...(unit.banks.production ?? []), ...(unit.banks.productionSpeaking ?? [])].some(item => item.type === 'speaking'),
      hasWriting: !!unit.banks.productionWriting?.some(item => item.type === 'writing'),
      hasPronunciation: !!unit.pronunciation, hasRecovery: !!unit.banks.repair?.length,
      hasRetention: !!unit.banks.review?.length && !!unit.banks.reviewAlternate?.length });
  }
  const linked = new Set(summary.units.flatMap(unit => unit.plan ? [unit.plan] : []));
  summary.mapped = linked.size;
  summary.coveragePercent = percent(summary.mapped, summary.planned);
  report.byLevel[level] = summary;
}

report.mapped = Object.values(report.byLevel).reduce((sum, level) => sum + level.mapped, 0);
report.coveragePercent = percent(report.mapped, report.planned);
report.coverage.plannedPercent = percent(links.size - report.coverage.unlinked.length, links.size);

for (const kind of ['node', 'browser']) {
  const directory = process.argv.slice(2).find(value => !value.startsWith('--'));
  const path = directory && join(directory, kind === 'node' ? 'node.tap' : 'browser.log');
  report.tests[kind] = { runnerOutcome: process.env['DREEX_' + kind.toUpperCase() + '_OUTCOME'] ?? 'not-recorded',
    log: path && existsSync(path) ? readFileSync(path, 'utf8') : null };
}
if (process.argv.includes('--markdown')) {
  const rows = Object.entries(report.byLevel).map(([level, data]) => [
    level, data.planned, data.developed, data.mapped,
    ...states.map(state => data.editorial[state]),
    data.banks.practice ?? 0, data.units.reduce((sum, unit) => sum + unit.assessment, 0)
  ].join(' | '));
  console.log(['# Informe de producción académica', '', report.scope, '',
    '| Subnivel | Plan | Catálogo | Vinculadas | Draft | Review | Validated | Published | Práctica | Evaluación independiente |',
    '| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |',
    ...rows.map(row => '| ' + row + ' |'), '',
    '## Cobertura y controles', '',
    '- Nodos del grafo: ' + report.coverage.nodes,
    '- Sin unidad: ' + report.coverage.withoutContent.length,
    '- Sin vínculo curricular: ' + report.coverage.unlinked.length,
    '- Unidades pendientes de validación académica: ' + report.pendingAcademicReview.length,
    '- Incidencias técnicas: ' + report.contentIssues.length,
    ...Object.entries(report.tests).map(([name, result]) => '- ' + name + ': ' + result.runnerOutcome),
    '', 'El JSON adjunto desglosa bancos, actividades, léxico, audios y los identificadores pendientes.'
  ].join('\n'));
} else {
  console.log(JSON.stringify(report, null, 2));
}
if (report.contentIssues.length) process.exitCode = 1;
