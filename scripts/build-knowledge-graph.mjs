import { readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';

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
  inventory[key].forEach((entry, index) => add(Array.isArray(entry) ? entry[0] : entry, competence, null, key + '-' + index));
}

for (const row of avi.units) {
  const targets = row.references.map(ref => inventoryRefs.get(ref.legacyId));
  if (targets.includes(undefined)) throw Error('Referencia AVI sin tema: ' + row.title);
  const entry = { url: row.url, level: row.level, relationship: row.status };
  if (targets.length) for (const node of new Set(targets)) node.avi.push(entry);
  else add(row.title, 'Grammar', row.level.slice(0, 2), null, 'avi-' +
    createHash('sha256').update(row.url).digest('hex').slice(0, 12)).avi.push(entry);
}

function link(id, prerequisites) {
  if (!nodes.has(id) || prerequisites.some(key => !nodes.has(key))) throw Error('Prerrequisito no trazable: ' + id);
  nodes.get(id).prerequisites.push(...prerequisites);
}
link('grammar.present-simple', ['grammar.subject-pronouns']);
link('grammar.present-perfect-vs-past-simple', ['grammar.past-simple', 'grammar.present-perfect-simple']);
link('grammar.present-perfect-simple', ['grammar.regular-and-irregular-verbs']);
link('grammar.third-conditional', ['grammar.past-perfect-simple', 'grammar.second-conditional']);
link('grammar.mixed-conditionals', ['grammar.third-conditional']);
const bridge = add('Argumentación, concesión y cautela epistémica', 'Mediation', 'B2+', null, 'qualified-argument');
bridge.prerequisites.push('grammar.although-despite-in-spite-of', 'grammar.modal-verbs-of-possibility');
bridge.descriptor = 'Expone una recomendación, reconoce una objeción y explicita las limitaciones de la evidencia para otro lector.';

const output = {
  schemaVersion: 1, program: 'english-lab', profiles, nodes: [...nodes.values()],
  sources: {
    inventory: 'curriculum-v1.json', avi: 'avi-crosswalk.json',
    cefr: 'https://www.coe.int/en/web/common-european-framework-reference-languages'
  }
};
writeFileSync(file('knowledge-graph-alpha.json'), JSON.stringify(output) + '\n');
console.log(output.nodes.length + ' nodos; ' + inventoryRefs.size + ' entradas V1; ' + avi.units.length + ' fichas AVI.');
