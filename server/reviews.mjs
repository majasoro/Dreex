import { readFileSync, renameSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { runInNewContext } from 'node:vm';
import { dataDirectory, token } from './accounts.mjs';

const catalog = runInNewContext(
  ['alpha-content', 'content'].map(name => readFileSync(new URL('../academy/pedagogy/' + name + '.js', import.meta.url), 'utf8')).join('\n') + '\npedagogyLibrary'
);
const ratingValues = ['logrado', 'parcial', 'por-revisar'];
const error = (status, message) => Object.assign(new Error(message), { status });
export const maxAudioBytes = 1024 * 1024;
const isText = (text, limit) => typeof text === 'string' && text.trim().length > 0 && text.length <= limit;

export function audioValue(audio) {
  if (typeof audio?.data !== 'string' || audio.data.length > Math.ceil(maxAudioBytes / 3) * 4 ||
      !/^[A-Za-z0-9+/]+={0,2}$/.test(audio.data)) return null;
  const buffer = Buffer.from(audio.data, 'base64');
  if (!buffer.length || buffer.length > maxAudioBytes || buffer.toString('base64') !== audio.data) return null;
  const header = buffer.subarray(0, 16);
  const detected = [
    ['audio/webm', header.subarray(0, 4).equals(Buffer.from([0x1a, 0x45, 0xdf, 0xa3]))],
    ['audio/ogg', header.toString('ascii', 0, 4) === 'OggS'],
    ['audio/mp4', header.toString('ascii', 4, 8) === 'ftyp'],
    ['audio/wav', header.toString('ascii', 0, 4) === 'RIFF' && header.toString('ascii', 8, 12) === 'WAVE']
  ].find(([, matches]) => matches)?.[0];
  return detected && detected === audio.type ? { type: detected, data: audio.data } : null;
}

// mantiene las entregas en el directorio privado y serializa cada cambio dentro del proceso.
export function reviewStore(directory = dataDirectory, published = () => []) {
  const path = join(directory, 'reviews.json');

  function list() {
    try {
      const records = JSON.parse(readFileSync(path, 'utf8'));
      if (!Array.isArray(records)) throw new Error('Registro de revisiones inválido.');
      return records;
    } catch (caught) {
      if (caught.code === 'ENOENT') return [];
      throw caught;
    }
  }

  function persist(records) {
    const pending = path + '.' + token(8);
    writeFileSync(pending, JSON.stringify(records), { mode: 0o600, flag: 'wx' });
    renameSync(pending, path);
  }

  function submit(user, payload) {
    const unit = [...catalog.units, ...published()].find(entry => entry.id === payload.unit && entry.revision === payload.revision &&
      ['Review', 'Validated', 'Published'].includes(entry.editorial));
    const item = unit && [...unit.banks.production, ...(unit.banks.productionWriting ?? [])].find(entry => entry.id === payload.item);
    if (!item) throw error(400, 'La tarea o revisión no está disponible.');
    const audio = item.type === 'speaking' ? audioValue(payload.audio) : null;
    if (item.type === 'speaking' ? !audio : !isText(payload.answer, 5000)) {
      throw error(400, item.type === 'speaking' ? 'Adjunta una grabación WAV, WebM, M4A u Ogg de máximo 1 MB.' : 'Escribe una respuesta de hasta 5000 caracteres.');
    }
    const records = list();
    if (records.some(record => record.owner === user.email && record.item === item.id &&
        record.revision === unit.revision && !record.review)) throw error(409, 'Esta tarea ya está pendiente de revisión.');
    const previous = records.findLast(record => record.owner === user.email && record.item === item.id &&
      record.revision === unit.revision && record.review);
    const unchanged = previous && (audio ? previous.audio?.data === audio.data : previous.answer === payload.answer.trim());
    if (unchanged) throw error(422, 'Corrige la entrega con la retroalimentación antes de enviarla de nuevo.');
    const id = token(16);
    records.push({ id, owner: user.email, unit: unit.id, title: unit.title, revision: unit.revision,
      item: item.id, prompt: item.prompt, dimension: item.dimension ?? (item.type === 'conversation' ? 'Interaction' : 'Writing'),
      rubric: item.rubric, submittedAt: new Date().toISOString(), answer: audio ? null : payload.answer.trim(),
      audio, review: null, supersedes: previous?.id ?? null });
    persist(records);
    return { id };
  }

  function review(user, payload) {
    const records = list();
    const entry = records.find(record => record.id === payload.id);
    if (!entry || entry.owner === user.email) throw error(404, 'Entrega no disponible para revisión.');
    if (entry.review) throw error(409, 'La entrega ya fue evaluada.');
    if (!Array.isArray(payload.ratings) || payload.ratings.length !== entry.rubric.length ||
        !payload.ratings.every(value => ratingValues.includes(value)) || !isText(payload.feedback, 2000)) {
      throw error(400, 'Selecciona una valoración por criterio y escribe retroalimentación.');
    }
    entry.review = {
      reviewer: user.name, reviewerId: user.email, date: new Date().toISOString(),
      criteria: entry.rubric.map((criterion, index) => ({ criterion, rating: payload.ratings[index] })),
      feedback: payload.feedback.trim()
    };
    persist(records);
    return publicReview(entry);
  }

  function publicReview(record) {
    const review = record.review && { reviewer: record.review.reviewer, date: record.review.date,
      criteria: record.review.criteria, feedback: record.review.feedback };
    return { id: record.id, unit: record.unit, revision: record.revision, item: record.item, dimension: record.dimension,
      submittedAt: record.submittedAt, supersedes: record.supersedes ?? null, review };
  }

  const own = email => list().filter(record => record.owner === email).map(publicReview);
  function queue(reviewer) {
    const records = list();
    const byId = new Map(records.map(record => [record.id, record]));
    return records.filter(record => !record.review && record.owner !== reviewer)
      .map(({ audio, ...record }) => ({ ...record, hasAudio: Boolean(audio),
        previousReview: byId.get(record.supersedes)?.review ?? null }));
  }
  const audio = (id, user) => list().find(record => record.id === id && (record.owner === user.email || user.role === 'admin'))?.audio;
  return { submit, review, own, queue, audio };
}
