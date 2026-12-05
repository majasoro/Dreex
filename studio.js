'use strict';
// edita documentos versionados; la validación y los permisos se aplican en el servidor.
const studioElements = Object.fromEntries(['Unit', 'Version', 'New', 'Form', 'Source', 'Preview', 'Render', 'Audio',
  'Upload', 'Playback', 'Status', 'State', 'Notes', 'Approval', 'AudioPurpose'].map(name => [name.toLowerCase(), document.getElementById('studio' + name)]));
let studioHistory = [];
let baseUnit;
let editorId;
let expectedVersion = 0;
let catalogue = [];
let role;

function studioNode(tag, text) {
  const node = document.createElement(tag);
  if (text !== undefined) node.textContent = text;
  return node;
}

async function studioCall(tail = '', payload) {
  const response = await fetch('/api/admin/studio' + tail, payload === undefined ? {} : {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload)
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.error);
  return data;
}

function options(select, pairs) {
  select.replaceChildren(...pairs.map(([value, label]) => {
    const option = studioNode('option', label);
    option.value = value;
    return option;
  }));
}

function preview(unit) {
  const area = studioElements.render;
  area.replaceChildren(studioNode('h3', unit.title), studioNode('p', unit.objective), studioNode('p', unit.theory));
  for (const chapter of Array.isArray(unit.chapters) ? unit.chapters : []) {
    area.append(studioNode('h4', chapter.title));
    for (const section of Array.isArray(chapter.sections) ? chapter.sections : []) {
      area.append(studioNode('h5', section.title), studioNode('p', section.text));
      const example = studioNode('ul');
      for (const text of Array.isArray(section.examples) ? section.examples : []) example.append(studioNode('li', text));
      area.append(example);
      if (!Array.isArray(section.table)) continue;
      const table = studioNode('table');
      for (const [index, row] of section.table.entries()) {
        const tr = studioNode('tr');
        for (const cell of Array.isArray(row) ? row : []) tr.append(studioNode(index ? 'td' : 'th', cell));
        table.append(tr);
      }
      area.append(table);
    }
  }
  for (const [bank, rows] of Object.entries(unit.banks ?? {})) {
    if (!Array.isArray(rows) || !rows.length) continue;
    const details = studioNode('details');
    details.append(studioNode('summary', bank + ' · ' + rows.length));
    const list = studioNode('ol');
    for (const row of rows) {
      const entry = studioNode('li', row.prompt);
      if (Array.isArray(row.options)) {
        const choices = studioNode('ul');
        for (const option of row.options) choices.append(studioNode('li', option.label));
        entry.append(choices);
      }
      if (Array.isArray(row.rubric)) {
        const rubric = studioNode('ul');
        for (const criterion of row.rubric) rubric.append(studioNode('li', criterion));
        entry.append(rubric);
      }
      list.append(entry);
    }
    details.append(list);
    area.append(details);
  }
  if (unit.listening) area.append(studioNode('h4', 'Transcripción base'), studioNode('p', unit.listening));
  if (unit.stimuli?.assessment?.listening) area.append(studioNode('h4', 'Transcripción de evaluación'),
    studioNode('p', unit.stimuli.assessment.listening));
  if (unit.sourceLinks?.length) {
    const sources = studioNode('ul');
    for (const link of unit.sourceLinks) sources.append(studioNode('li', link.label + ' · ' + link.url));
    area.append(studioNode('h4', 'Referencias adicionales'), sources);
  }
  studioElements.playback.replaceChildren();
  for (const [label, asset] of [['Lección', unit.audioAsset], ['Evaluación', unit.stimuli?.assessment?.audioAsset]]) {
    if (!/^[a-f0-9]{32}$/.test(asset ?? '')) continue;
    const audio = studioNode('audio');
    audio.src = '/api/admin/studio/audio/' + asset;
    audio.controls = true;
    audio.preload = 'none';
    studioElements.playback.append(studioNode('p', label), audio);
  }
}

function output(unit) {
  studioElements.source.value = JSON.stringify(unit, null, 2);
  studioElements.state.value = unit.editorial;
  studioElements.notes.hidden = studioElements.state.value !== 'Validated';
  preview(unit);
}

async function selectUnit(id) {
  const data = await studioCall('?unit=' + encodeURIComponent(id));
  role = data.role;
  studioElements.new.hidden = role !== 'admin';
  studioElements.upload.hidden = role !== 'admin';
  studioElements.source.readOnly = role === 'reviewer';
  baseUnit = data.original;
  studioHistory = data.history;
  editorId = id;
  expectedVersion = studioHistory.at(-1)?.version ?? 0;
  options(studioElements.version, [
    ...(baseUnit ? [[0, 'Catálogo actual · solo lectura']] : []),
    ...studioHistory.map(item => [item.version, item.version + ' · ' + item.unit.editorial + ' · ' + item.date.slice(0, 10)])
  ]);
  studioElements.version.value = String(expectedVersion);
  showVersion(studioHistory.at(-1), baseUnit);
  if (role === 'reviewer' && studioHistory.at(-1)?.unit.editorial === 'Review') {
    studioElements.state.value = 'Validated';
    studioElements.notes.hidden = false;
  }
}

function showVersion(entry, baseline) {
  const unit = entry?.unit ?? baseline;
  if (unit) output(unit);
  studioElements.approval.textContent = entry?.approval
    ? 'Revisión independiente de ' + entry.approval.reviewer + ' · ' + entry.approval.date.slice(0, 10) : '';
  const controls = studioElements.notes.querySelectorAll('input');
  for (const control of controls) control.value = entry?.approval?.notes[control.name] ?? '';
}

studioElements.state.addEventListener('change', () => {
  studioElements.notes.hidden = studioElements.state.value !== 'Validated';
});

async function library(id) {
  const result = await studioCall();
  catalogue = result.units;
  options(studioElements.unit, catalogue.map(item => [item.id, item.title]));
  const selected = id ?? catalogue[0]?.id;
  if (selected) {
    studioElements.unit.value = selected;
    await selectUnit(selected);
  }
}

function report(error) {
  studioElements.status.textContent = error.message;
}

studioElements.unit.addEventListener('change', () => void selectUnit(studioElements.unit.value).catch(report));
studioElements.version.addEventListener('change', () => {
  const selected = Number(studioElements.version.value);
  showVersion(studioHistory.find(item => item.version === selected), selected === 0 ? baseUnit : undefined);
  studioElements.status.textContent = selected === expectedVersion ? '' : 'Estás viendo una versión anterior. Guardar creará otra versión.';
});
studioElements.new.addEventListener('click', () => {
  editorId = undefined;
  expectedVersion = 0;
  options(studioElements.version, [[0, 'Unidad nueva']]);
  output({ id:'', title:'', objective:'', level:'A1.1', revision:1, editorial:'Draft', chapters:[],
    references:[], sourceLinks:[], banks:{}, listening:'' });
});
studioElements.preview.addEventListener('click', () => {
  try { preview(JSON.parse(studioElements.source.value)); }
  catch (error) { report(error); }
});
studioElements.form.addEventListener('submit', async event => {
  event.preventDefault();
  const button = event.submitter;
  button.disabled = true;
  try {
    const unit = { ...JSON.parse(studioElements.source.value), editorial:studioElements.state.value };
    const notes = Object.fromEntries([...studioElements.notes.querySelectorAll('input')].map(input => [input.name, input.value]));
    if (editorId && unit.id !== editorId) throw new Error('Usa Nueva unidad para crear otro identificador.');
    const data = await studioCall('', { unit, expectedVersion, notes });
    await library(unit.id);
    studioElements.status.textContent = 'Versión ' + data.version.version + ' guardada.';
  } catch (error) {
    report(error);
  } finally {
    button.disabled = false;
  }
});
studioElements.upload.addEventListener('click', async () => {
  const button = studioElements.upload;
  button.disabled = true;
  try {
    const file = studioElements.audio.files[0];
    const types = { wav:'audio/wav', webm:'audio/webm', m4a:'audio/mp4', mp4:'audio/mp4', ogg:'audio/ogg' };
    const type = types[file?.name.split('.').at(-1)?.toLowerCase()];
    if (!type || file.size > 1024 * 1024) throw new Error('Selecciona un audio aceptado de máximo 1 MB.');
    const unit = JSON.parse(studioElements.source.value);
    const encoded = await new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result.split(',')[1]);
      reader.onerror = () => reject(new Error('No se pudo leer el audio.'));
      reader.readAsDataURL(file);
    });
    const audio = await studioCall('/audio', { type, data: encoded });
    if (studioElements.audiopurpose.value === 'assessment') {
      unit.stimuli ??= {};
      unit.stimuli.assessment = { ...unit.stimuli.assessment, audioAsset:audio.id, audioKind:'recorded' };
    } else {
      unit.audioAsset = audio.id;
      unit.audioKind = 'recorded';
    }
    output(unit);
    studioElements.status.textContent = 'Audio cargado. Guarda una versión para vincularlo con la unidad.';
  } catch (error) {
    report(error);
  } finally {
    button.disabled = false;
  }
});

void library().catch(report);
