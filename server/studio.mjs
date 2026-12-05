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
const curriculumIds = new Set(JSON.parse(
  readFileSync(new URL('../docs/knowledge-graph-alpha.json', import.meta.url), 'utf8')
).nodes.map(node => node.id));
const fail = (status, message) => Object.assign(new Error(message), { status });
const validId = id => typeof id === 'string' && /^[a-z][a-z0-9-]{2,95}$/.test(id);
const reviewAreas = ['linguistic', 'pedagogical', 'technical', 'editorial'];
const canonical = value => {
  if (Array.isArray(value)) return value.map(canonical);
  if (value && typeof value === 'object') return Object.fromEntries(
    Object.keys(value).sort().map(key => [key, canonical(value[key])]));
  return value;
};
const unchanged = (first, second) => {
  const { editorial: firstState, ...a } = first;
  const { editorial: secondState, ...b } = second;
  return JSON.stringify(canonical(a)) === JSON.stringify(canonical(b));
};
const publishBanks = ['assessment', 'assessmentAlternate', 'transfer', 'transferAlternate', 'review', 'reviewAlternate'];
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
  function publicationGraph(unit) {
    const baseline = library.graph.find(node => node.id === unit.knowledgeId);
    return {
      ...baseline, id: unit.knowledgeId, language: library.language, level: unit.level,
      descriptor: unit.objective, difficulty: unit.difficulty,
      competence: baseline?.competence ?? (unit.mediation ? 'mediation' : 'linguistic'),
      prerequisites: baseline?.prerequisites ?? [],
      misconceptions: baseline?.misconceptions ?? [{ id: unit.knowledgeId + '.usage', description: unit.commonError }],
      mastery: { independent: 'assessment', applied: 'transfer', retained: ['review', 'reviewAlternate'] }
    };
  }

  function catalog(rows = versions()) {
    const archive = rows.filter(entry => entry.unit.editorial === 'Published').map(({ unit, approval }) => ({
      ...unit, reviews:approval?.notes ?? {}, audio: '/api/learning/catalog/audio/' + unit.audioAsset, audioKind: 'recorded',
      stimuli: Object.fromEntries(Object.entries(unit.stimuli ?? {}).map(([phase, sample]) => [phase, {
        ...sample, ...(sample.audioAsset ? {audio:'/api/learning/catalog/audio/' + sample.audioAsset} : {})
      }]))
    }));
    const active = [...new Map(archive.map(unit => [unit.id, unit])).values()];
    return { active, archive, graph: active.map(publicationGraph) };
  }

  function checkAcademic(unit, rows, strict) {
    const active = catalog(rows).active.filter(item => item.id !== unit.id);
    const baseline = library.units.filter(item => item.id !== unit.id && !active.some(entry => entry.id === item.id));
    const units = [...baseline, ...active, unit];
    const graph = [...new Map([...library.graph, ...active.map(publicationGraph), publicationGraph(unit)]
      .map(node => [node.id, node])).values()];
    let problems;
    try {
      problems = validation.validate({ ...library, units, graph });
    } catch {
      throw fail(400, 'La estructura de la unidad no es válida.');
    }
    if (unit.curriculumId && !curriculumIds.has(unit.curriculumId)) problems.push('Referencia curricular inexistente.');
    if (strict) {
      if (!curriculumIds.has(unit.curriculumId)) problems.push('Una unidad publicable necesita un vínculo curricular válido.');
      if ([...baseline, ...active].some(other => other.knowledgeId === unit.knowledgeId)) {
        problems.push('El identificador interno de conocimiento corresponde a otra unidad.');
      }
      if (!unit.chapters?.length || !publishBanks.every(bank => unit.banks?.[bank]?.length >= 2) ||
          !unit.banks?.production?.some(item => item.type === 'speaking') ||
          !unit.banks?.productionWriting?.some(item => item.type === 'writing') ||
          !unit.audioAsset || !audio(unit.audioAsset) || unit.audioKind !== 'recorded') {
        problems.push('La publicación requiere capítulos, dos reactivos por banco, rúbricas oral y escrita y un audio grabado de Studio.');
      }
      if (unit.stimuli?.assessment?.listening &&
          (!unit.stimuli.assessment.audioAsset || !audio(unit.stimuli.assessment.audioAsset) ||
           unit.stimuli.assessment.audioKind !== 'recorded' ||
           audio(unit.stimuli.assessment.audioAsset)?.data === audio(unit.audioAsset)?.data)) {
        problems.push('La evaluación auditiva independiente requiere su propia grabación identificada.');
      }
    }
    if (problems.length) throw fail(422, problems.join(' · '));
  }

  function save(user, payload) {
    const { unit, expectedVersion, notes } = payload;
    if (!unit || !validId(unit.id) || !cleanText(unit.title, 200) || !Number.isInteger(expectedVersion) ||
        !['Draft','Review','Validated','Published'].includes(unit.editorial) || !Number.isInteger(unit.revision) || unit.revision < 1) {
      throw fail(400, 'Completa el identificador, título, revisión y estado editorial.');
    }
    if (unit.audioAsset && !audio(unit.audioAsset)) throw fail(400, 'El recurso de audio no existe en Studio.');
    if (unit.sourceLinks !== undefined && (!Array.isArray(unit.sourceLinks) ||
        !unit.sourceLinks.every(entry => cleanText(entry?.label, 140) &&
          typeof entry.url === 'string' && /^https:\/\/[^\s]+$/.test(entry.url)))) {
      throw fail(400, 'Las referencias adicionales necesitan nombre y enlace HTTPS.');
    }
    const rows = versions();
    const previous = rows.findLast(entry => entry.unit.id === unit.id);
    if ((previous?.version ?? 0) !== expectedVersion) throw fail(409, 'Existe otra versión. Recarga la unidad antes de guardar.');
    const earlierPublication = rows.findLast(entry => entry.unit.id === unit.id && entry.unit.editorial === 'Published');
    const baselineRevision = library.units.find(candidate => candidate.id === unit.id)?.revision ?? 0;
    if (unit.revision <= Math.max(baselineRevision, earlierPublication?.unit.revision ?? 0) &&
        (earlierPublication || ['Validated','Published'].includes(unit.editorial))) {
      throw fail(422, 'Usa una revisión académica nueva para conservar las evidencias existentes.');
    }
    let approval;
    let authorId = user.email;
    if (unit.editorial === 'Validated') {
      if (user.role !== 'reviewer') throw fail(403, 'La validación requiere una cuenta revisora.');
      if (previous?.unit.editorial !== 'Review' || !previous.authorId || previous.authorId === user.email ||
          !unchanged(unit, previous.unit)) throw fail(422, 'Valida una versión Review inalterada de otro autor.');
      if (!reviewAreas.every(area => cleanText(notes?.[area], 1500))) throw fail(422, 'Registra evidencia para los cuatro controles académicos.');
      checkAcademic({ ...unit, editorial:'Review' }, rows, true);
      authorId = previous.authorId;
      approval = { reviewer: user.name, reviewerId: user.email, date: new Date().toISOString(),
        notes: Object.fromEntries(reviewAreas.map(area => [area, notes[area].trim()])) };
    } else {
      if (user.role !== 'admin') throw fail(403, 'Se requiere una cuenta administradora.');
      if (unit.editorial === 'Published') {
        if (previous?.unit.editorial !== 'Validated' || !previous.approval ||
            !unchanged(unit, previous.unit)) throw fail(422, 'Publica una versión Validated sin editar su contenido.');
        checkAcademic({ ...unit, editorial:'Review' }, rows, true);
        authorId = previous.authorId;
        approval = previous.approval;
      } else if (unit.editorial === 'Review') checkAcademic(unit, rows, false);
    }
    const entry = { unit, version: expectedVersion + 1, editor: user.name, authorId,
      date: new Date().toISOString(), ...(approval ? { approval } : {}) };
    rows.push(entry);
    persist(rows);
    return entry;
  }
  function publishedAudio(id) {
    const { archive } = catalog();
    return archive.some(unit => unit.audioAsset === id || unit.stimuli?.assessment?.audioAsset === id) ? audio(id) : null;
  }
  return { list, read, save, audio, upload, catalog, publishedAudio };
}
