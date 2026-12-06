// presenta los resultados del motor con los componentes visuales de la aplicación.
const pedagogyView = (() => {
  const labels = {
    diagnostic: 'Diagnóstico', intro: 'Teoría', practice: 'Práctica guiada',
    assessment: 'Evaluación independiente', assessmentAlternate: 'Evaluación alternativa',
    transfer: 'Aplicación en contexto', transferAlternate: 'Aplicación en otro contexto', review: 'Repaso de retención', reviewAlternate: 'Repaso de retención · variante',
    production: 'Tarea comunicativa', productionWriting: 'Tarea escrita', productionSpeaking: 'Tarea oral', repair: 'Práctica correctiva', retryAssessment: 'Nueva evaluación', reassessment: 'Reevaluar evidencia',
    retryTransfer: 'Nueva aplicación', sufficiency: 'Prueba de suficiencia'
  };
  const states = ['Sin evaluar', 'Introducido', 'Reconocido', 'Practicado', 'Independiente', 'Aplicado', 'Retenido'];
  const stateLabel = state => states[pedagogyEngine.states.indexOf(state)];
  const button = (unit, phase, label, css = 'btn secondary') =>
    `<button class="${css}" type="button" data-learning-unit="${unit.id}"${phase ? ` data-learning-phase="${phase}"` : ''}>${label}</button>`;

  function overview(library, profile, day, minutes, escape) {
    const suggestions = pedagogyEngine.recommend(library, profile, day, minutes);
    const covered = new Set(library.units.flatMap(unit => unit.curriculumId ? [unit.curriculumId] : []));
    const total = library.curriculum?.nodes.length;
    const blocked = library.units.filter(unit => pedagogyEngine.prerequisites(library, profile, unit)
      .some(item => item.status === 'unavailable'));
    return `<section class="card section">
      <h2>Recomendaciones de hoy</h2>
      <p>Hasta ${minutes} minutos del plan. Cada sugerencia indica por qué aparece.</p>
      <form id="pedagogyGoal" class="row wrap">
        <label for="learningGoal">Nivel prioritario</label>
        <select id="learningGoal" name="goal">${[['', 'Cualquier nivel'], ...['A1', 'A2', 'B1', 'B2'].map(level => [level, level])]
          .map(([value, label]) => `<option value="${value}" ${profile.goal === value ? 'selected' : ''}>${label}</option>`).join('')}</select>
        <button class="btn secondary" type="submit">Guardar objetivo</button><p class="form-status" role="status"></p>
      </form>
      ${suggestions.length ? `<ul class="learning-list">${suggestions.map(item => `<li><b>${escape(item.unit.title)}</b>
        <p>${item.reason} · ${item.minutes} min</p>${button(item.unit, item.phase, labels[item.phase])}</li>`).join('')}</ul>` :
        '<p class="muted">No hay pasos recomendados para hoy. Puedes consultar tus unidades y próximas fechas de repaso.</p>'}
      ${blocked.length ? `<p class="notice">Ruta sin prerrequisitos disponibles: ${blocked.map(unit => escape(unit.title)).join(', ')}.</p>` : ''}
      </section>
      <section class="section">
        <h2>Unidades de la academia</h2>
        ${total ? `<p>${covered.size} de ${total} nodos tienen unidad vinculada.
          <a href="./docs/knowledge-graph-alpha.json">Consultar el grafo y sus brechas</a></p>` : ''}
        <div class="grid scope-grid">${library.units.map(unit => {
          const state = pedagogyEngine.evidence(profile, unit);
          return `<article class="card"><small>${unit.level} · ${unit.editorial === 'Published' ? 'Publicada' : 'Piloto en revisión'}</small><h3>${escape(unit.title)}</h3>
            <p>${escape(unit.objective)}</p><p>Ruta de práctica: <b>${stateLabel(state.state)}</b>${state.due ? ` · Repaso: ${state.due}` : ''}</p>
            ${button(unit, '', 'Abrir unidad')}</article>`;
        }).join('')}</div>
      </section>`;
  }

  function calendar(library, profile, day, escape) {
    const schedule = library.units.flatMap(unit => {
      const state = pedagogyEngine.evidence(profile, unit);
      return state.due ? [{ unit, ...state }] : [];
    }).sort((a, b) => a.due.localeCompare(b.due));
    return `<section class="section card"><h2>Repasos de la academia</h2>
      ${schedule.length ? `<ul class="learning-list">${schedule.map(item => `<li><strong>${escape(item.unit.title)}</strong>
        · ${item.needsReinforcement ? 'Requiere refuerzo · ' : ''}${item.due < day ? 'Vencido' : item.due === day ? 'Hoy' : 'Programado'}
        · <time datetime="${item.due}">${item.due}</time>
        ${item.due <= day ? button(item.unit, item.reviewPhase, 'Hacer repaso') : ''}</li>`).join('')}</ul>` :
        '<p>Las evaluaciones superadas programan el primer repaso.</p>'}</section>`;
  }

  function exercise(item, escape) {
    let control;
    if (item.type === 'order' || item.type === 'match') {
      const prompts = item.type === 'match' ? item.pairs : item.options.map((_, index) => 'Posición ' + (index + 1));
      control = prompts.map((prompt, index) => `<label>${escape(prompt)}
        <select required name="${item.id}-${index}"><option value="">Elige una opción</option>
          ${item.options.map(option => `<option value="${option.id}">${escape(option.label)}</option>`).join('')}
        </select></label>`).join('');
    } else if (item.options) {
      const multiple = item.type === 'multiple';
      control = item.options.map(option => `<label><input type="${multiple ? 'checkbox' : 'radio'}"
        name="${item.id}" value="${option.id}" ${multiple ? '' : 'required'}> <span>${escape(option.label)}</span></label>`).join('');
    } else if (pedagogyExercises.openTypes.has(item.type)) {
      control = item.type === 'speaking' ? `<label>Grabación en WAV, WebM, M4A u Ogg, hasta 1 MB
        <input type="file" name="${item.id}" accept="audio/wav,audio/webm,audio/mp4,audio/ogg,.m4a" required></label>` :
        `<label>Tu entrega<textarea name="${item.id}" rows="4" maxlength="5000" required></textarea></label>`;
      control += `<p><b>Criterios de revisión</b></p><ul>${item.rubric.map(criterion => `<li>${escape(criterion)}</li>`).join('')}</ul>`;
    } else {
      control = `<label>Tu respuesta<input type="text" name="${item.id}" autocomplete="off" maxlength="500" required></label>`;
    }
    return `<fieldset><legend>${escape(item.prompt)}</legend>${control}
      ${item.hint ? `<input type="hidden" name="hint-${item.id}" value=""><button class="btn secondary" type="button" data-learning-hint="${item.id}">Ver pista</button>
        <p class="learning-hint" hidden>${escape(item.hint)}</p>` : ''}</fieldset>`;
  }

  function form(unit, phase, items, escape, reviewAvailable) {
    if (pedagogyEngine.productionPhases.includes(phase) && !reviewAvailable && items.some(item => item.type === 'speaking')) {
      return '<p class="notice">Abre Dreex desde el servidor local e inicia sesión para enviar una grabación a revisión.</p>';
    }
    const stimulus = unit.stimuli?.[phase] ?? unit;
    const reading = items.some(item => item.type === 'reading');
    const listening = items.some(item => ['listening', 'dictation'].includes(item.type));
    return `<section class="card section" aria-labelledby="learning-phase">
      <h3 id="learning-phase">${labels[phase]}</h3>
      ${reading ? `<blockquote lang="en">${escape(stimulus.reading)}</blockquote>` : ''}
      ${listening ? `<div class="lesson">${stimulus.audio && /^\/api\/learning\/catalog\/audio\/[0-9a-f]{32}$/.test(stimulus.audio) && stimulus.audioKind === 'recorded'
        ? `<audio id="pilotRecording" controls preload="none" src="${escape(stimulus.audio)}" aria-label="Grabación de la actividad"></audio>`
        : `<button class="btn secondary" type="button" data-learning-audio="${unit.id}">Escuchar audio sintético</button>`}
        <label for="pilotAudioRate">Velocidad de reproducción</label>
        <select id="pilotAudioRate"><option value="0.75">Lenta</option><option value="0.9" ${stimulus.audioKind !== 'recorded' ? 'selected' : ''}>Moderada</option><option value="1" ${stimulus.audioKind === 'recorded' ? 'selected' : ''}>Normal</option></select>
        <p id="pilotAudioStatus" role="status"></p><details id="pilotTranscript"><summary>Consultar transcripción</summary><p lang="en">${escape(stimulus.listening)}</p></details></div>` : ''}
      <form class="academy-form" data-pedagogy-phase="${phase}" data-pedagogy-unit="${unit.id}" data-pedagogy-form="${items.map(item => item.id).join(',')}">
        ${items.map(item => exercise(item, escape)).join('')}
        <button class="btn" type="submit">${pedagogyEngine.productionPhases.includes(phase) ? (reviewAvailable ? 'Enviar para revisión' : 'Guardar entrega local') : 'Comprobar respuestas'}</button>
        <p class="form-status" role="status"></p>
      </form>
    </section>`;
  }

  function history(unit, profile, escape, active = true) {
    const events = profile.events.filter(event => event.unitId === unit.id && event.revision === unit.revision && event.results);
    if (!events.length) return '';
    return `<section class="section card"><h3${active ? ' id="learningEvidence" tabindex="-1"' : ''}>Historial de evidencias</h3>${events.toReversed().map((event, index) => {
      const items = unit.banks[pedagogyEngine.bankFor(event.phase)] ?? [];
      const submission = profile.reviews?.find(entry => entry.id === event.reviewId);
      const review = submission?.review;
      return `<details ${index === 0 ? 'open' : ''}><summary>${labels[event.phase]} · ${event.day}${submission?.supersedes ? ' · Reentrega corregida' : ''}
        · ${event.fraction === null ? (review ? 'Revisada' : 'Pendiente de revisión') : Math.round(event.fraction * 100) + '% interno'}
        ${event.assisted ? ' · Con ayuda' : ''}</summary><ol>${event.results.map(result => {
        const item = items.find(candidate => candidate.id === result.itemId);
        if (!item) return '';
        const response = (Array.isArray(result.answer) ? result.answer : [result.answer])
          .map(value => item.options?.find(option => option.id === value)?.label ?? value).join(' · ');
        const grade = pedagogyExercises.grade(item, result.answer);
        return `<li><b>${escape(item.prompt)}</b><p>${escape(response)}</p><p>${
          grade?.status === 'pending' ? (event.reviewId ? 'Entrega enviada al servidor.' : 'Entrega guardada en este navegador.') : escape(grade?.feedback ?? '')}</p></li>`;
      }).join('')}</ol>
      ${review ? `<p><b>Revisión de ${escape(review.reviewer)}</b> · <time datetime="${escape(review.date)}">${escape(review.date.slice(0, 10))}</time></p>
        <ul>${review.criteria.map(item => `<li>${escape(item.criterion)} · ${escape(item.rating)}</li>`).join('')}</ul>
        <p>${escape(review.feedback)}</p>` : ''}
      ${profile.reviewAvailable && !event.reviewId && pedagogyEngine.productionPhases.includes(event.phase) ? `<button class="btn secondary" type="button"
        data-send-review="${profile.events.indexOf(event)}">Enviar entrega local a revisión</button>` : ''}
      </details>`;
    }).join('')}</section>`;
  }

  function chapters(unit, escape) {
    if (!unit.chapters) return '';
    return unit.chapters.map(chapter => `<section class="section"><h4>${escape(chapter.title)}</h4>
      ${chapter.sections.map(section => `<h5>${escape(section.title)}</h5><p>${escape(section.text)}</p>
        <ul lang="en">${section.examples.map(example => `<li>${escape(example)}</li>`).join('')}</ul>
        ${section.table ? `<div class="table-wrap"><table><thead><tr>${section.table[0].map(cell =>
          `<th scope="col">${escape(cell)}</th>`).join('')}</tr></thead><tbody>
          ${section.table.slice(1).map(row => `<tr>${row.map(cell => `<td>${escape(cell)}</td>`).join('')}</tr>`).join('')}
        </tbody></table></div>` : ''}`).join('')}
    </section>`).join('');
  }

  function unit(library, profile, current, phase, day, escape) {
    const info = pedagogyEngine.evidence(profile, current);
    const node = library.graph.find(entry => entry.id === current.knowledgeId);
    const allowed = phase && pedagogyEngine.eligibility(library, profile, current, phase, day);
    const available = (key, label = labels[key]) => pedagogyEngine.eligibility(library, profile, current, key, day) ?
      button(current, key, label, key === phase ? 'btn' : 'btn secondary') : '';
    const prerequisites = pedagogyEngine.prerequisites(library, profile, current);
    const skills = pedagogyEngine.competencies(profile, current, day);
    const offers = ['diagnostic', 'intro', 'practice', 'assessment', 'assessmentAlternate', 'transfer', 'transferAlternate',
      'review', 'reviewAlternate', 'repair', 'retryAssessment', 'retryTransfer', 'reassessment', 'sufficiency', ...pedagogyEngine.productionPhases];
    const ready = offers.some(key => pedagogyEngine.eligibility(library, profile, current, key, day));
    return `<section class="card">
      <button class="btn secondary" type="button" data-learning-unit="">Volver a unidades</button>
      <h2>${escape(current.title)}</h2><p>${escape(current.objective)}</p>
      <p>${current.level} · Ruta de práctica: <b>${stateLabel(info.state)}</b>${info.due ? ` · Repaso: ${info.due}` : ''}</p>
      ${info.historical !== info.state ? `<p>Mayor evidencia histórica: ${stateLabel(info.historical)}.</p>` : ''}
      ${info.needsReinforcement ? '<p class="notice">El repaso más reciente indica que necesitas refuerzo.</p>' : ''}
      ${info.due && info.due < day ? '<p>Hay un repaso vencido.</p>' : ''}
      ${prerequisites.length ? `<h3>Prerrequisitos</h3><ul>${prerequisites.map(item =>
        `<li>${escape(item.topic ?? item.id)} · ${{ready:'Suficiente', unmet:'Por comprobar', unavailable:'Sin unidad disponible · orientación'}[item.status]}
        ${item.candidates.map(candidate => button(candidate, '', escape(candidate.title))).join('')}</li>`).join('')}</ul>` : ''}
      ${!ready ? '<p class="notice">No hay un paso disponible; revisa los prerrequisitos o la fecha del próximo repaso.</p>' : ''}
      ${info.latest('repair') && !['retryAssessment', 'retryTransfer'].some(key =>
        pedagogyEngine.eligibility(library, profile, current, key, day)) && info.state !== 'Applied' && info.state !== 'Retained'
        ? '<p>Si agotaste las variantes nuevas, podrás volver a intentarlo después del intervalo de recuperación.</p>' : ''}
      <details><summary>Evidencias por competencia</summary><ul>${Object.entries(skills).map(([skill, entry]) =>
        `<li>${skill} · ${stateLabel(entry.state)}${entry.historical !== entry.state ? ' · Máximo histórico: ' + stateLabel(entry.historical) : ''}${entry.risk === 'overdue' ? ' · Riesgo de olvido' : ''}${entry.pending ? ` · ${entry.pending} pendiente(s)` : ''}</li>`).join('')}</ul></details>
      <div class="actions">
        ${available('diagnostic', 'Empezar diagnóstico')}
        ${info.latest('intro') ? button(current, 'intro', 'Volver a la teoría') : available('intro', 'Abrir teoría')}
        ${available('practice')}${available('assessment')}${available('assessmentAlternate')}
        ${available('transfer')}${available('transferAlternate')}${available('review')}${available('reviewAlternate')}${available('production')}${available('productionWriting')}${available('productionSpeaking')}
        ${available('repair')}${available('retryAssessment')}${available('retryTransfer')}${available('reassessment')}${available('sufficiency')}
      </div>
    </section>
    ${phase === 'intro' && (allowed || info.latest('intro')) ? `<section class="card lesson section">
      <h3>Teoría</h3><p>${escape(current.theory)}</p><p>${escape(current.structure)}</p>${chapters(current, escape)}
      <p class="lesson-example" lang="en">${escape(current.example)}</p>
      <p><b>Error frecuente</b> ${escape(current.commonError)}</p>
      <p><b>Vocabulario</b> <span lang="en">${escape(current.vocabulary)}</span></p>
      ${current.lexicon?.length ? `<details><summary>Tarjetas de vocabulario</summary>
        <ul>${current.lexicon.map(entry => `<li>
          <details><summary lang="en">${escape(entry.expression)}</summary><p>${escape(entry.meaning)}</p></details>
          <details><summary>${escape(entry.meaning)}</summary><p lang="en">${escape(entry.expression)} · ${escape(entry.ipa)}</p>
          <p lang="en">${escape(entry.example)}</p></details>
        </li>`).join('')}</ul></details>` : ''}
      <p><b>Pronunciación</b> ${escape(current.pronunciation)}</p>
      ${current.mediation ? `<p><b>Mediación</b> ${escape(current.mediation)}</p>` : ''}
      ${current.chapters ? `<details><summary>Lectura original</summary><blockquote lang="en">${escape(current.reading)}</blockquote></details>
        <details><summary>Referencias académicas</summary><ul>${current.references.map(ref =>
          `<li><a href="${escape(library.sources[ref])}" target="_blank" rel="noopener noreferrer">${escape(new URL(library.sources[ref]).hostname)}</a></li>`).join('')}</ul></details>` : ''}
      ${allowed ? `<form data-pedagogy-phase="intro" data-pedagogy-unit="${current.id}">
        <button class="btn" type="submit">Ya revisé la teoría</button><p class="form-status" role="status"></p></form>` : ''}
      </section>` : allowed ? form(current, phase, pedagogyEngine.itemsFor(profile, current, phase, day), escape, profile.reviewAvailable) : ''}
    ${history(current, profile, escape)}
    ${(library.archive ?? []).filter(unit => unit.id === current.id && unit.revision !== current.revision &&
      (profile.events.some(event => event.unitId === unit.id && event.revision === unit.revision) ||
       profile.reviews?.some(entry => entry.unit === unit.id && entry.revision === unit.revision)))
      .map(unit => `<details class="section card"><summary>Evidencias de la revisión ${unit.revision}</summary>
        ${history(unit, profile, escape, false)}</details>`).join('')}`;
  }

  return { overview, calendar, unit, stateLabel };
})();
