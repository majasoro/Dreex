import { mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { runInNewContext } from 'node:vm';
import { dataDirectory, token } from './accounts.mjs';
import { audioValue } from './reviews.mjs';

const names = ['exercises', 'engine', 'alpha-content', 'content', 'validation'];
const { library, validation } = runInNewContext(
  names.map(name => readFileSync(new URL('../academy/pedagogy/' + name + '.js', import.meta.url), 'utf8')).join('\n') +
  '\n({library: pedagogyLibrary, validation: pedagogyValidation})'
);
const fail = (status, message) => Object.assign(new Error(message), { status });
const validId = id => typeof id === 'string' && /^[a-z][a-z0-9-]{2,95}$/.test(id);
const cleanText = (value, max) => typeof value === 'string' && value.trim() && value.length <= max;

export function studioStore(directory = dataDirectory) {
  const file = join(directory, 'studio.json');
  const assets = join(directory, 'studio-audio');
  function versions() {
    try {
      const rows = JSON.parse(readFileSync(file, 'utf8'));
      if (!Array.isArray(rows)) throw Error('Versiones de Studio inválidas.');
      return rows;
    } catch (error) {
      if (error.code === 'ENOENT') return [];
      throw error;
    }
  }
  function persist(rows) {
    const pending = file + '.' + token(8);
    writeFileSync(pending, JSON.stringify(rows), { mode: 0o600, flag: 'wx' });
    renameSync(pending, file);
  }
  function audio(id) {
    if (typeof id !== 'string' || !/^[a-f0-9]{32}$/.test(id)) return null;
    try {
      return JSON.parse(readFileSync(join(assets, id + '.json'), 'utf8'));
    } catch (error) {
      if (error.code === 'ENOENT') return null;
      throw error;
    }
  }
  function upload(value) {
    const content = audioValue(value);
    if (!content) throw fail(400, 'Adjunta un archivo WAV, WebM, M4A u Ogg de hasta 1 MB.');
    mkdirSync(assets, { recursive: true, mode: 0o700 });
    const id = token(16);
    writeFileSync(join(assets, id + '.json'), JSON.stringify(content), { mode: 0o600, flag: 'wx' });
    return { id, type: content.type };
  }
  function read(id) {
    if (!validId(id)) throw fail(400, 'Identificador de unidad inválido.');
    const original = library.units.find(unit => unit.id === id);
    const history = versions().filter(entry => entry.unit.id === id);
    if (!original && !history.length) throw fail(404, 'Unidad no disponible.');
    return { original, history };
  }
  function list() {
    const byId = new Map(library.units.map(unit => [unit.id, { id:unit.id, title:unit.title, editorial:unit.editorial, version:0 }]));
    for (const entry of versions()) byId.set(entry.unit.id, {
      id:entry.unit.id, title:entry.unit.title, editorial:entry.unit.editorial, version:entry.version
    });
    return { units: [...byId.values()], sources: library.sources };
  }
  function save(user, payload) {
    const { unit, expectedVersion } = payload;
    if (!unit || !validId(unit.id) || !cleanText(unit.title, 200) || !Number.isInteger(expectedVersion) ||
        !['Draft','Review'].includes(unit.editorial) || !Number.isInteger(unit.revision) || unit.revision < 1) {
      throw fail(400, 'Completa el identificador, título, revisión y estado Draft o Review.');
    }
    if (unit.audioAsset && !audio(unit.audioAsset)) throw fail(400, 'El recurso de audio no existe en Studio.');
    if (unit.sourceLinks !== undefined && (!Array.isArray(unit.sourceLinks) ||
        !unit.sourceLinks.every(entry => cleanText(entry?.label, 140) &&
          typeof entry.url === 'string' && /^https:\/\/[^\s]+$/.test(entry.url)))) {
      throw fail(400, 'Las referencias adicionales necesitan un nombre y un enlace HTTPS.');
    }
    if (unit.editorial === 'Review') {
      const original = library.graph.find(node => node.id === unit.knowledgeId);
      const node = { ...original, id: unit.knowledgeId, language: library.language, level: unit.level,
        descriptor: unit.objective, difficulty: unit.difficulty, competence: original?.competence ?? 'linguistic',
        prerequisites: [], misconceptions: [{ id: unit.knowledgeId + '.usage', description: unit.commonError }],
        mastery: { independent:'assessment', applied:'transfer', retained:['review', 'reviewAlternate'] } };
      let errors;
      try {
        errors = validation.validate({ ...library, units:[unit], graph:[node] });
      } catch {
        throw fail(400, 'La estructura de la unidad no es válida.');
      }
      if (errors.length) throw fail(422, errors.join(' · '));
    }
    const rows = versions();
    const previous = rows.findLast(entry => entry.unit.id === unit.id);
    if ((previous?.version ?? 0) !== expectedVersion) throw fail(409, 'Existe otra versión. Recarga la unidad antes de guardar.');
    const entry = { unit, version: expectedVersion + 1, editor: user.name, date: new Date().toISOString() };
    rows.push(entry);
    persist(rows);
    return entry;
  }
  return { list, read, save, audio, upload };
}
