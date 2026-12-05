import { readFileSync } from 'node:fs';

export const quotas = { 'A1.1': 20, 'A1.2': 20, 'A2.1': 25, 'A2.2': 25,
  'B1.1': 25, 'B1.2': 25, 'B2.1': 30, 'B2.2': 30 };

const docs = name => new URL('../docs/' + name, import.meta.url);
export function readPlan(source = readFileSync(docs('curriculum-plan.tsv'), 'utf8')) {
  const units = [];
  const levels = new Map();
  let level;
  for (const [index, row] of source.trim().split(/\r?\n/).entries()) {
    if (Object.hasOwn(quotas, row)) {
      if (levels.has(row)) throw Error('Subnivel repetido: ' + row);
      level = row;
      levels.set(level, 0);
      continue;
    }
    const [title, primary, objective, extra, ...unexpected] = row.split('|');
    if (!level || !title?.trim() || !primary?.trim() || !objective?.trim() || unexpected.length) {
      throw Error('Fila curricular inválida: ' + (index + 1));
    }
    levels.set(level, levels.get(level) + 1);
    units.push({ level, title, primary, objective, secondary: extra === undefined ? [] : extra.split(',') });
  }
  for (const [name, count] of Object.entries(quotas)) {
    if (levels.get(name) !== count) throw Error('Cupo curricular incorrecto: ' + name);
  }
  return units;
}

export function coverage(units, graph) {
  const nodes = new Map(graph.nodes.map(node => [node.id, node]));
  if (nodes.size !== graph.nodes.length) throw Error('Identificadores repetidos en el grafo');
  const byNode = new Map([...nodes.keys()].map(id => [id, { primary: [], secondary: [] }]));
  const titles = new Set();
  const objectives = new Set();
  for (const unit of units) {
    if (titles.has(unit.title) || objectives.has(unit.objective)) throw Error('Unidad repetida: ' + unit.title);
    titles.add(unit.title);
    objectives.add(unit.objective);
    const references = [unit.primary, ...unit.secondary];
    if (new Set(references).size !== references.length) throw Error('Conocimiento repetido: ' + unit.title);
    for (const [index, id] of references.entries()) {
      if (!nodes.has(id)) throw Error('Conocimiento inexistente: ' + id);
      byNode.get(id)[index ? 'secondary' : 'primary'].push(unit.title);
    }
  }
  return byNode;
}
