import catalogSources from '../academy/catalog-sources.cjs';
import { readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { runInNewContext } from 'node:vm';
import { bands } from './knowledge-levels.mjs';

const file = name => new URL('../docs/' + name, import.meta.url);
const read = name => JSON.parse(readFileSync(file(name), 'utf8'));
const inventory = read('curriculum-v1.json');
const avi = read('avi-crosswalk.json');
const slug = value => value.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase()
  .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const profiles = {
  A1: 'Intercambia información inmediata con expresiones breves y apoyo.',
  A2: 'Resuelve intercambios habituales y describe situaciones cercanas con lenguaje sencillo.',
  B1: 'Comprende puntos principales, enlaza experiencias y explica decisiones en temas conocidos.',
  B2: 'Sostiene y matiza argumentos, interpreta perspectivas y adapta explicaciones al interlocutor.',
  'B2+': 'Consolida B2 mediante tareas con información conflictiva, mediación y cambios de registro.'
};
const areas = {
  vocab:'Vocabulary', phrasal:'Vocabulary', collocations:'Vocabulary', idioms:'Vocabulary', functions:'Interaction',
  pronunciation:'Pronunciation', listening:'Listening', speaking:'Speaking', reading:'Reading', writing:'Writing',
  connectors:'Writing', wordform:'Vocabulary'
};
const nodes = new Map();
const inventoryRefs = new Map();

function add(topic, competence, level, legacyId, key = slug(topic)) {
  const id = [competence.toLowerCase(), key].join('.');
  if (!nodes.has(id)) nodes.set(id, { id, topic, competence, level, descriptor: profiles[level] ?? null,
    inventory: [], avi: [], prerequisites: [], editorial: 'Review' });
  const node = nodes.get(id);
  if (legacyId) {
    node.inventory.push(legacyId);
    inventoryRefs.set(legacyId, node);
  }
  return node;
}

for (const [level, rows] of Object.entries(inventory.grammar)) {
  rows.forEach(([topic], index) => add(topic, 'Grammar', level, 'grammar-' + level + '-' + index));
}
for (const [key, competence] of Object.entries(areas)) {
  const levels = bands[key].split(' ');
  if (levels.length !== inventory[key].length) throw Error('Nivelación desactualizada: ' + key);
  inventory[key].forEach((entry, index) => {
    const level = levels[index];
    if (!profiles[level]) throw Error('Nivel interno desconocido: ' + level);
    const node = add(Array.isArray(entry) ? entry[0] : entry, competence, level, key + '-' + index);
    node.levelBasis = 'Dreex: punto de entrada editorial por tarea, sentido frecuente o contexto; pendiente de contraste docente.';
  });
}

for (const row of avi.units) {
  const targets = row.references.map(ref => inventoryRefs.get(ref.legacyId));
  if (targets.includes(undefined)) throw Error('Referencia AVI sin tema: ' + row.title);
  const entry = { url: row.url, level: row.level, relationship: row.status };
  if (targets.length) for (const node of new Set(targets)) node.avi.push(entry);
  else add(row.title, 'Grammar', row.level.slice(0, 2), null, 'avi-' +
    createHash('sha256').update(row.url).digest('hex').slice(0, 12)).avi.push(entry);
}

function link(id, prerequisites, rationale = 'Esta estructura usa las formas del prerrequisito.') {
  if (!nodes.has(id) || prerequisites.some(key => !nodes.has(key))) throw Error('Prerrequisito no trazable: ' + id);
  const node = nodes.get(id);
  node.prerequisites.push(...prerequisites);
  node.relations = [...(node.relations ?? []), ...prerequisites.map(target => ({kind:'requires',target,rationale}))];
}
link('grammar.present-simple', ['grammar.subject-pronouns']);
link('grammar.present-perfect-vs-past-simple', ['grammar.past-simple', 'grammar.present-perfect-simple']);
link('grammar.present-perfect-simple', ['grammar.regular-and-irregular-verbs']);
link('grammar.third-conditional', ['grammar.past-perfect-simple', 'grammar.second-conditional']);
link('grammar.mixed-conditionals', ['grammar.third-conditional']);
const bridge = add('Argumentación, concesión y cautela epistémica', 'Mediation', 'B2+', null, 'qualified-argument');
link(bridge.id, ['grammar.although-despite-in-spite-of', 'grammar.modal-verbs-of-possibility'],
  'La tarea combina una concesión con una estimación explícita de certeza.');
link('grammar.defining-relative-clauses', ['grammar.basic-relative-clauses'], 'La forma básica precede al contraste entre información necesaria y adicional.');
link('grammar.non-defining-relative-clauses', ['grammar.basic-relative-clauses'], 'El relativo básico permite distinguir la cláusula adicional y su puntuación.');
link('grammar.reduced-relative-clauses', ['grammar.defining-relative-clauses'], 'Se reduce una relativa reconocible sin cambiar su función básica.');
link('grammar.reporting-passive', ['grammar.passive-voice'], 'La construcción de atribución usa morfología pasiva.');
link('grammar.advanced-passive-structures', ['grammar.passive-voice'], 'Las estructuras avanzadas mantienen auxiliar y participio de la pasiva.');
link('grammar.advanced-quantifiers', ['grammar.quantifiers'], 'La cuantificación base establece el contraste contable/no contable.');
link('grammar.avi-739f0400c3f2', ['grammar.there-is-there-are'],
  'La construcción de existencia se conserva y cambia la flexión al pasado.');
link('grammar.past-perfect-continuous', ['grammar.past-perfect-simple'], 'El punto de referencia pasado precede al contraste simple/continuo.');

link('pronunciation.terminaciones-ed-t-d-d', ['grammar.regular-and-irregular-verbs'],
  'Distinguir las bases y los pasados regulares permite concentrarse en el sonido final de la base.');
link('grammar.demonstratives', ['grammar.singular-and-plural-nouns'],
  'This y that contrastan con these y those según el número del referente.');
link('grammar.yes-no-questions', ['grammar.verb-to-be'],
  'La primera forma practicada confirma datos personales mediante la inversión de be.');
link('grammar.possessive-adjectives', ['grammar.subject-pronouns'],
  'Identificar quién habla y a quién se refiere permite elegir my, your, his, her, our o their.');
link('grammar.possessive-s', ['grammar.singular-and-plural-nouns'],
  'El número y la forma del poseedor determinan la posición del apóstrofo.');
link('grammar.adverbs-of-frequency', ['grammar.present-simple'],
  'La comparación de hábitos requiere reconocer el verbo léxico en presente y su posición.');
link('grammar.verb-to-be', ['grammar.subject-pronouns'],
  'Identificar persona y número permite elegir am, is o are al completar una ficha.');
const pastEndings = nodes.get('pronunciation.terminaciones-ed-t-d-d');
pastEndings.descriptor = 'Distingue y produce tres terminaciones -ed en verbos regulares conocidos.';
pastEndings.levelBasis = 'Introducción guiada en A1.2. Discriminación y producción independiente consolidadas en A2.';

bridge.descriptor = 'Expone una recomendación, reconoce una objeción y explicita las limitaciones de la evidencia para otro lector.';

const topicGroups = new Map();
for (const node of nodes.values()) {
  const key = slug(node.topic);
  if (!topicGroups.has(key)) topicGroups.set(key, []);
  topicGroups.get(key).push(node.id);
}
const library = runInNewContext(catalogSources.catalogSource() + '\npedagogyLibrary');
for (const unit of library.units) {
  if (!unit.curriculumId) continue;
  const node = nodes.get(unit.curriculumId);
  if (!node) throw Error('Unidad sin nodo válido: ' + unit.id);
  node.units = [...(node.units ?? []), unit.id];
}
const relatedCandidates = [
  ['grammar.concession-clauses', 'writing.concesion', 'mediation.qualified-argument'],
  ['grammar.basic-relative-clauses', 'grammar.defining-relative-clauses', 'grammar.non-defining-relative-clauses'],
  ['grammar.passive-voice', 'grammar.advanced-passive-structures', 'grammar.reporting-passive']
];
if (relatedCandidates.flat().some(id => !nodes.has(id))) throw Error('Candidato de auditoría no trazable.');
const audit = {
  relatedCandidates,
  withoutUnits:[...nodes.values()].filter(node => !node.units?.length).map(node => node.id),
  crossSkillCandidates:[...topicGroups.values()].filter(group => group.length > 1),
  compoundOrBroad:[...nodes.values()].filter(node => /advanced|contrasts|conjunciones|register|presentations|pronunciation|argumentación/i.test(node.topic)).map(node => node.id),
  unlevelled:[...nodes.values()].filter(node => !node.level).map(node => node.id)
};
const output = {
  schemaVersion: 1, program: 'english-lab', profiles, audit, nodes: [...nodes.values()],
  sources: {
    inventory: 'curriculum-v1.json', avi: 'avi-crosswalk.json',
    cefr: 'https://www.coe.int/en/web/common-european-framework-reference-languages'
  }
};
writeFileSync(file('knowledge-graph-alpha.json'), JSON.stringify(output) + '\n');
console.log(output.nodes.length + ' nodos; ' + inventoryRefs.size + ' entradas V1; ' + avi.units.length + ' fichas AVI.');
