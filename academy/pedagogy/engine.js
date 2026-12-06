// deriva el estado a partir de evidencias y usa fechas civiles para programar el repaso.
const pedagogyEngine = (() => {
  const skillPolicy = Object.freeze(Object.fromEntries([
    ['Grammar', 2, 2, 21], ['Vocabulary', 2, 2, 14], ['Reading', 2, 2, 21], ['Listening', 2, 2, 14],
    ['Speaking', 2, 2, 14], ['Writing', 2, 2, 21], ['Pronunciation', 2, 2, 14],
    ['Interaction', 2, 2, 14], ['Mediation', 2, 2, 21]
  ].map(([skill, independent, applied, riskDays]) => [skill, Object.freeze({ independent, applied, reviewed:2, retention:2, riskDays })])));
  const policy = Object.freeze({ recognition:0.75, mastery:0.8, intervals:Object.freeze([2, 7, 21, 45]),
    retryDays:1, reuseDays:2, legacyPathMinimum:1, difficultyCompression:0.15, skills:skillPolicy,
    minima:Object.freeze({ assessment:2, transfer:2, review:2, sufficiency:2, reassessment:2 }) });
  const productionPhases = ['production', 'productionWriting', 'productionSpeaking'];
  const banks = ['diagnostic', 'practice', 'assessment', 'assessmentAlternate', 'transfer', 'transferAlternate', 'review', 'reviewAlternate', ...productionPhases, 'repair', 'retryAssessment', 'retryTransfer', 'sufficiency'];
  const states = ['Not assessed', 'Introduced', 'Recognised', 'Practised', 'Independent', 'Applied', 'Retained'];
  const assessments = ['assessment', 'assessmentAlternate', 'retryAssessment', 'reassessment'];
  const transfers = ['transfer', 'transferAlternate', 'retryTransfer'];
  const dimensions = [...Object.keys(skillPolicy), 'Retention'];
  const productive = new Set(['Speaking', 'Writing', 'Pronunciation', 'Interaction', 'Mediation']);
  const bankFor = phase => phase === 'reassessment' ? 'retryAssessment' : phase;
  const phaseFamily = phase => phase === 'reassessment' || phase === 'sufficiency' ? phase
    : assessments.includes(phase) ? 'assessment' : transfers.includes(phase) ? 'transfer' : 'review';
  const minimum = (unit, settings, phase) => {
    const required = settings.minima?.[phaseFamily(phase)] ?? policy.minima[phaseFamily(phase)];
    // una ruta histórica puede seguir avanzando; el dominio por competencia nunca reutiliza ese umbral.
    if (!unit.evidenceMinimum && !['reassessment', 'sufficiency'].includes(phase)) return settings.legacyPathMinimum ?? 1;
    return Math.max(2, unit.evidenceMinimum ?? 2, required);
  };
  function skillMinimum(skill, settings, field) {
    return Math.max(2, settings.skills?.[skill]?.[field] ?? skillPolicy[skill]?.[field] ?? 2);
  }
  const rank = state => states.indexOf(state);
  const pass = (event, threshold, minimum = 1) => event?.fraction >= threshold && event.fraction !== null &&
    !event.assisted && event.results?.filter(result => result.status !== 'pending').length >= minimum;
  const isDay = day => typeof day === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(day) &&
    Number.isFinite(Date.parse(day)) && new Date(day).toISOString().slice(0, 10) === day;
  const eventIsValid = event => event && typeof event.unitId === 'string' && Number.isInteger(event.revision) &&
    isDay(event.day) && (event.phase === 'intro' || (banks.includes(bankFor(event.phase)) &&
      Array.isArray(event.results) && (event.fraction === null || (event.fraction >= 0 && event.fraction <= 1)) &&
      event.results.every(result => result && typeof result.itemId === 'string' && ['pending', 'correct', 'incorrect'].includes(result.status))));

  // conserva la v1 como fuente histórica y nunca la convierte en dominio.
  function migrate(record) {
    if (record?.version !== 1 || !Array.isArray(record.events)) return { version: 1, goal: '', events: [] };
    return { version: 1, goal: typeof record.goal === 'string' ? record.goal : '', events: record.events.filter(eventIsValid) };
  }

  function addDays(day, days) {
    const date = new Date(day + 'T00:00:00Z');
    date.setUTCDate(date.getUTCDate() + days);
    return date.toISOString().slice(0, 10);
  }

  function reviewDelay(unit, index, settings) {
    const interval = settings.intervals[Math.min(index, settings.intervals.length - 1)];
    const adjustment = Math.max(0, unit.difficulty - 2) * settings.difficultyCompression;
    return Math.max(1, Math.round(interval * (1 - adjustment)));
  }

  const reviewedSubmission = (profile, event) => profile.reviews?.find(entry => entry.id === event.reviewId)?.review;
  function evidence(profile, unit, settings = policy) {
    const events = profile.events.filter(event => event.unitId === unit.id && event.revision === unit.revision);
    const latest = phase => events.findLast(event => event.phase === phase);
    const diagnostic = latest('diagnostic');
    const assessment = events.findLast(event => assessments.includes(event.phase));
    const transfer = events.findLast(event => transfers.includes(event.phase));
    const reviewed = events.filter(event => ['review', 'reviewAlternate'].includes(event.phase) &&
      (!assessment || events.indexOf(event) > events.indexOf(assessment)));
    let state = 'Not assessed';
    if (latest('intro')) state = 'Introduced';
    if (pass(diagnostic, settings.recognition)) state = 'Recognised';
    if (latest('practice')?.fraction > 0) state = 'Practised';
    let due = null;
    let needsReinforcement = false;
    let historical = state;
    let repetitions = 0;
    const retentionForms = new Set();
    if (pass(assessment, settings.mastery, minimum(unit, settings, assessment?.phase))) {
      state = 'Independent';
      if (pass(transfer, settings.mastery, minimum(unit, settings, transfer?.phase)) && events.indexOf(transfer) > events.indexOf(assessment)) state = 'Applied';
      historical = state;
      due = addDays(assessment.day, reviewDelay(unit, 0, settings));
      for (const review of reviewed) {
        if (review.day < due) continue;
        if (pass(review, settings.mastery, minimum(unit, settings, review.phase))) {
          repetitions += 1;
          needsReinforcement = false;
          retentionForms.add(review.phase);
          due = addDays(review.day, reviewDelay(unit, repetitions, settings));
        } else {
          repetitions = 0;
          needsReinforcement = true;
          retentionForms.clear();
          due = addDays(review.day, settings.retryDays);
        }
        if (retentionForms.size >= 2 && state === 'Applied') historical = 'Retained';
      }
      if (retentionForms.size >= 2 && state === 'Applied') state = 'Retained';
    }
    const errors = Object.create(null);
    for (const event of events.slice(-12)) {
      for (const result of event.results ?? []) {
        if (result.status === 'incorrect' && result.error) errors[result.error] = (errors[result.error] ?? 0) + 1;
      }
    }
    return { state, historical, needsReinforcement, due, repetitions, reviewPhase: reviewed.length % 2 ? 'reviewAlternate' : 'review', errors, diagnostic, latest, pending: events.flatMap(event =>
      (event.results ?? []).filter(result => result.status === 'pending' && !reviewedSubmission(profile, event))).length };
  }

  // el índice curricular enlaza unidades disponibles y marca brechas como rutas orientativas.
  function curriculumIssues(curriculum) {
    if (!Array.isArray(curriculum?.nodes)) return ['Índice curricular inválido'];
    const nodes = new Map(curriculum.nodes.map(node => [node?.id, node]));
    const issues = [];
    if (nodes.size !== curriculum.nodes.length) issues.push('Etiquetas curriculares duplicadas');
    const active = new Set();
    const visited = new Set();
    function visit(id) {
      if (visited.has(id)) return;
      if (active.has(id)) {
        issues.push('Ciclo: ' + id);
        return;
      }
      const node = nodes.get(id);
      if (!node || typeof node.topic !== 'string' || !Array.isArray(node.prerequisites) ||
          (node.level !== null && (!Object.hasOwn(curriculum.profiles ?? {}, node.level) || !node.descriptor))) {
        issues.push('Nodo curricular inválido: ' + id);
        return;
      }
      active.add(id);
      for (const dep of node.prerequisites) visit(dep);
      active.delete(id);
      visited.add(id);
    }
    for (const id of nodes.keys()) visit(id);
    return issues;
  }

  function prerequisites(library, profile, unit, settings = policy) {
    const node = library.graph.find(item => item.id === unit.knowledgeId);
    const curricular = library.curriculum?.nodes.find(item => item.id === unit.curriculumId);
    const ids = new Set([...(node?.prerequisites ?? []), ...(curricular?.prerequisites ?? [])]);
    return [...ids].map(id => {
      const topic = library.curriculum?.nodes.find(item => item.id === id);
      const candidates = library.units.filter(candidate => candidate.id !== unit.id &&
        (candidate.knowledgeId === id || candidate.curriculumId === id) && candidate.editorial !== 'Draft');
      const ready = candidates.some(candidate => {
        const info = evidence(profile, candidate, settings);
        const skill = topic?.competence ?? 'Grammar';
        return rank(competencies(profile, candidate, info.due ?? '2000-01-01', settings)[skill]?.state) >= rank('Independent') ||
          pass(info.latest('sufficiency'), settings.mastery, minimum(candidate, settings, 'sufficiency'));
      });
      return { id, topic:topic?.topic, status: ready ? 'ready' : candidates.length ? 'unmet' : 'unavailable', candidates };
    });
  }

  // usa primero material inédito y reserva la reutilización para días posteriores.
  function itemsFor(profile, unit, phase, day, settings = policy) {
    const items = unit.banks[bankFor(phase)] ?? [];
    if (!['retryAssessment', 'retryTransfer', 'reassessment'].includes(phase)) return items;
    const seen = new Map();
    for (const event of profile.events) {
      if (event.unitId !== unit.id || event.revision !== unit.revision || bankFor(event.phase) !== bankFor(phase)) continue;
      for (const result of event.results) seen.set(result.itemId, event.day);
    }
    return items.filter(item => !seen.has(item.id) || addDays(seen.get(item.id), settings.reuseDays) <= day)
      .sort((a, b) => (seen.get(a.id) ?? '').localeCompare(seen.get(b.id) ?? ''))
      .slice(0, minimum(unit, settings, phase));
  }

  function eligibility(library, profile, unit, phase, day, settings = policy) {
    if (!isDay(day)) return false;
    const progress = evidence(profile, unit, settings);
    const history = profile.events.filter(event => event.unitId === unit.id && event.revision === unit.revision);
    const last = group => history.findLast(event => group.includes(event.phase));
    const after = (a, b) => Boolean(a && history.indexOf(a) > history.indexOf(b));
    const routed = prerequisites(library, profile, unit, settings).every(item => item.status !== 'unmet');
    const assessment = last(assessments);
    const transfer = last(transfers);
    const failure = last(assessments.concat(transfers).filter(key => progress.latest(key) && !pass(progress.latest(key), settings.mastery, minimum(unit, settings, key))));
    const correction = progress.latest('repair');
    const repaired = after(correction, failure) && pass(correction, settings.mastery);
    if (phase === 'diagnostic') return !progress.diagnostic;
    if (!progress.diagnostic) return false;
    if (phase === 'intro') return !progress.latest('intro');
    if (phase === 'practice') return Boolean(progress.latest('intro'));
    if (productionPhases.includes(phase)) {
      const item = unit.banks[phase]?.[0];
      if (!item || !progress.latest('intro')) return false;
      const localPending = history.some(event => event.phase === phase &&
        event.results?.some(result => result.status === 'pending') && !reviewedSubmission(profile, event));
      const remotePending = (profile.reviews ?? []).some(entry =>
        entry.item === item.id && entry.revision === unit.revision && !entry.review);
      return !localPending && !remotePending;
    }
    if (phase === 'sufficiency') return Boolean(unit.banks.sufficiency?.length) &&
      (library.graph.some(node => node.prerequisites.includes(unit.knowledgeId)) ||
       library.curriculum?.nodes.some(node => node.prerequisites.includes(unit.curriculumId))) &&
      rank(progress.state) < rank('Independent') &&
      (!progress.latest(phase) || (!pass(progress.latest(phase), settings.mastery, minimum(unit, settings, phase)) &&
       after(progress.latest('practice'), progress.latest(phase)) && progress.latest(phase).day < day));
    if (phase === 'repair') return Boolean(progress.latest('intro') && failure && !repaired &&
      ((assessment && !pass(assessment, settings.mastery, minimum(unit, settings, assessment?.phase)) && progress.latest('assessmentAlternate')) ||
       (transfer && !pass(transfer, settings.mastery, minimum(unit, settings, transfer?.phase)) && progress.latest('transferAlternate'))));
    if (phase === 'reassessment') return Boolean(routed && assessment && progress.due && day >= progress.due &&
      addDays(assessment.day, settings.reuseDays) <= day &&
      itemsFor(profile, unit, phase, day, settings).length >= minimum(unit, settings, phase));
    if (assessments.includes(phase)) {
      if (!routed || rank(progress.state) >= rank('Independent') || itemsFor(profile, unit, phase, day, settings).length < minimum(unit, settings, phase)) return false;
      if (phase === 'retryAssessment') return Boolean(progress.latest('assessmentAlternate') && repaired &&
        itemsFor(profile, unit, phase, day, settings).length >= minimum(unit, settings, phase));
      if (progress.latest(phase) ||
          (phase === 'assessmentAlternate' && (!progress.latest('assessment') || !progress.latest('practice')))) return false;
      return Boolean(progress.latest('practice')) || pass(progress.diagnostic, settings.recognition);
    }
    if (transfers.includes(phase)) {
      if (progress.state !== 'Independent' || itemsFor(profile, unit, phase, day, settings).length < minimum(unit, settings, phase)) return false;
      if (phase === 'retryTransfer') return Boolean(progress.latest('transferAlternate') && repaired &&
        itemsFor(profile, unit, phase, day, settings).length >= minimum(unit, settings, phase));
      return !progress.latest(phase) && (phase === 'transfer' || Boolean(progress.latest('transfer')));
    }
    return ['review', 'reviewAlternate'].includes(phase) && Boolean(progress.due && progress.due <= day && phase === progress.reviewPhase);
  }

  function dimensionFor(item, audio) {
    if (['listening', 'dictation'].includes(item.type)) {
      return audio === 'heard' ? 'Listening' : audio === 'transcript' ? 'Reading' : null;
    }
    if (item.dimension) return item.dimension;
    if (item.type === 'reading') return 'Reading';
    if (item.type === 'word-formation') return 'Vocabulary';
    if (item.type === 'speaking') return 'Speaking';
    if (item.type === 'writing') return 'Writing';
    if (item.type === 'conversation') return 'Interaction';
    if (item.type === 'communicative') return 'Writing';
    return 'Grammar';
  }

  // vuelve a reunir evidencia reciente por habilidad después de un error evaluado.
  function competencies(profile, unit, day, settings = policy) {
    const result = Object.fromEntries(dimensions.map(key => [key, {
      state: 'Not assessed', historical: 'Not assessed', attempts: 0, pending: 0, retained: false, lastProof:null, risk:null
    }]));
    const samples = Object.fromEntries(dimensions.map(key => [key, {
      independent: new Set(), applied: new Set(), reviews: new Map(), production: new Set()
    }]));
    const events = profile.events.filter(event => event.unitId === unit.id && event.revision === unit.revision);
    const due = evidence(profile, unit, settings).due;
    function raise(entry, state) {
      if (rank(state) > rank(entry.state)) entry.state = state;
      if (rank(state) > rank(entry.historical)) entry.historical = state;
    }
    function oralOrWritten(entry, proof, itemId, review, dimension) {
      if (!review) entry.pending++;
      else if (review.criteria.length && review.criteria.every(item => item.rating === 'logrado')) {
        proof.production.add(itemId);
        if (typeof review.date === 'string' && isDay(review.date.slice(0, 10))) entry.lastProof = review.date.slice(0, 10);
        raise(entry, proof.production.size >= skillMinimum(dimension, settings, 'reviewed') ? 'Independent' : 'Practised');
      } else {
        proof.production.delete(itemId);
        entry.state = 'Practised';
      }
    }
    for (const event of events) {
      if (event.phase === 'intro') {
        raise(result.Grammar, 'Introduced');
        continue;
      }
      const dimensionsInError = new Set();
      const assessed = assessments.includes(event.phase) || transfers.includes(event.phase);
      const spaced = ['review', 'reviewAlternate'].includes(event.phase);
      const rows = event.results.flatMap(row => {
        const item = unit.banks[bankFor(event.phase)]?.find(candidate => candidate.id === row.itemId);
        const dimension = item && (row.dimension ?? dimensionFor(item));
        return result[dimension] ? [{ row, dimension, item }] : [];
      });
      for (const { row, dimension } of rows) {
        const entry = result[dimension];
        const proof = samples[dimension];
        entry.attempts++;
        if (row.status === 'pending') {
          oralOrWritten(entry, proof, row.itemId, reviewedSubmission(profile, event), dimension);
        } else if (row.status === 'incorrect' && (assessed || spaced)) {
          dimensionsInError.add(dimension);
          if (assessed) proof.independent.clear();
          proof.applied.clear();
          proof.reviews.clear();
          entry.state = spaced && proof.independent.size >= skillMinimum(dimension, settings, 'independent') ? 'Independent' : 'Practised';
        }
      }
      for (const { row, dimension, item } of rows) {
        if (row.status !== 'correct' || productive.has(dimension) || dimensionsInError.has(dimension)) continue;
        const entry = result[dimension];
        const proof = samples[dimension];
        if (event.phase === 'diagnostic') raise(entry, 'Recognised');
        if (['practice', 'repair'].includes(event.phase)) raise(entry, 'Practised');
        if (dimension === 'Vocabulary' && !pedagogyExercises.textTypes.has(item.type)) {
          raise(entry, 'Recognised');
          continue;
        }
        if (!pass(event, settings.mastery)) continue;
        if (assessments.includes(event.phase)) {
          if (!pass(event, settings.mastery, minimum(unit, settings, event.phase))) continue;
          entry.lastProof = event.day;
          proof.independent.add(row.itemId);
          raise(entry, proof.independent.size >= skillMinimum(dimension, settings, 'independent') ? 'Independent' : 'Practised');
        } else if (transfers.includes(event.phase) && proof.independent.size >= skillMinimum(dimension, settings, 'independent')) {
          entry.lastProof = event.day;
          proof.applied.add(row.itemId);
          if (proof.applied.size >= skillMinimum(dimension, settings, 'applied')) raise(entry, 'Applied');
        } else if (spaced && proof.independent.size >= skillMinimum(dimension, settings, 'independent')) {
          entry.lastProof = event.day;
          proof.reviews.set(event.phase, event.day);
        }
      }
    }
    for (const submission of profile.reviews ?? []) {
      if (submission.unit !== unit.id || submission.revision !== unit.revision ||
          events.some(event => event.reviewId === submission.id) || !result[submission.dimension]) continue;
      const entry = result[submission.dimension];
      entry.attempts++;
      oralOrWritten(entry, samples[submission.dimension], submission.item, submission.review, submission.dimension);
    }
    for (const [dimension, proof] of Object.entries(samples)) {
      const entry = result[dimension];
      const limit = settings.skills?.[dimension]?.riskDays ?? skillPolicy[dimension]?.riskDays ?? 21;
      if (entry.lastProof && day > addDays(entry.lastProof, limit) && rank(entry.historical) >= rank('Independent')) {
        entry.risk = 'overdue';
        if (rank(entry.state) >= rank('Independent')) entry.state = 'Practised';
      }
      if (new Set(proof.reviews.values()).size < skillMinimum(dimension, settings, 'retention')) continue;
      result[dimension].retained = Boolean(due && due >= day && entry.risk !== 'overdue');
      result.Retention.attempts += proof.reviews.size;
      raise(result.Retention, result[dimension].retained ? 'Retained' : 'Practised');
      if (result[dimension].retained && proof.applied.size >= skillMinimum(dimension, settings, 'applied')) raise(result[dimension], 'Retained');
    }
    return result;
  }

  function record(library, profile, unit, { phase, day, answers = {}, hints = [], audio, form }, settings = policy) {
    if (!isDay(day) || profile.events.at(-1)?.day > day || !eligibility(library, profile, unit, phase, day, settings)) return null;
    const items = itemsFor(profile, unit, phase, day, settings);
    if (form && form !== items.map(item => item.id).join(',')) return null;
    const usedHints = ['practice', 'repair'].includes(phase) ? items
      .filter(item => item.hint && hints.includes(item.id)).map(item => item.id) : [];
    const event = { id: unit.id + ':' + profile.events.length, unitId: unit.id, revision: unit.revision, phase, day, hints: usedHints, assisted: usedHints.length > 0 };
    if (phase !== 'intro') {
      const scored = pedagogyExercises.score(items, answers);
      if (!scored) return null;
      event.fraction = scored.fraction;
      event.results = scored.results.map(({ itemId, answer, status }) => ({
        itemId, answer, status, dimension: dimensionFor(items.find(item => item.id === itemId), audio),
        error: status === 'incorrect' ? items.find(item => item.id === itemId).error : undefined
      }));
    }
    const previous = profile.events.findLast(entry => entry.unitId === unit.id);
    const signature = entry => JSON.stringify(entry?.results?.map(({ itemId, answer }) => [itemId, answer]));
    if (previous?.phase === phase && previous.day === day && signature(previous) === signature(event)) return null;
    return { ...profile, events: [...profile.events, event] };
  }

  function recommend(library, profile, day, minutes, settings = policy) {
    const crossErrors = new Map();
    for (const event of profile.events.slice(-30)) {
      for (const row of event.results ?? []) {
        if (row.status === 'incorrect' && row.dimension) crossErrors.set(row.dimension, (crossErrors.get(row.dimension) ?? 0) + 1);
      }
    }
    const uncovered = new Set(library.units.filter(unit => !profile.goal || unit.level.startsWith(profile.goal))
      .flatMap(unit => prerequisites(library, profile, unit, settings)
      .filter(item => item.status === 'unmet').flatMap(item => item.candidates.map(candidate => candidate.id))));
    const queue = library.units.flatMap(unit => {
      const progress = evidence(profile, unit, settings);
      const order = ['review', 'reviewAlternate', 'reassessment', 'repair', 'transfer', 'transferAlternate', 'retryTransfer', 'diagnostic', 'intro', 'practice', 'assessment', 'assessmentAlternate', 'retryAssessment', 'sufficiency', ...productionPhases];
      const phases = order.filter(phase => eligibility(library, profile, unit, phase, day, settings));
      const correction = productionPhases.find(key => {
        if (!phases.includes(key)) return false;
        const item = unit.banks[key]?.[0];
        const latest = profile.reviews?.findLast(entry => entry.unit === unit.id && entry.revision === unit.revision &&
          entry.item === item?.id);
        return latest?.review?.criteria.some(criterion => criterion.rating !== 'logrado');
      });
      const dueReview = phases.find(key => key.startsWith('review'));
      const nextProduction = productionPhases.find(key => phases.includes(key) && !progress.latest(key));
      const production = nextProduction &&
        rank(progress.state) >= rank('Applied');
      const phase = dueReview ?? correction ?? (production && !phases.some(key => key.startsWith('review')) ? nextProduction : undefined) ?? phases.find(key => key !== 'practice' || !progress.latest(key)) ??
        (progress.state === 'Practised' || progress.latest('intro') ? phases.find(key => key === 'practice') : undefined);
      if (!phase || (rank(progress.state) >= rank('Applied') && !phase.startsWith('review') && phase !== 'reassessment' && !productionPhases.includes(phase))) return [];
      const recurring = Object.values(progress.errors).some(count => count >= 2) ||
        Object.values(unit.banks).flat().some(item => (crossErrors.get(dimensionFor(item)) ?? 0) >= 2);
      const matchesGoal = !profile.goal || unit.level.startsWith(profile.goal);
      const weak = progress.diagnostic && !pass(progress.diagnostic, settings.recognition);
      const priority = (phase.startsWith('review') ? 100 : 0) + (correction === phase ? 45 : 0) + (uncovered.has(unit.id) ? 16 : 0) + (matchesGoal ? 12 : 0) +
        (recurring ? 8 : 0) + (weak ? 6 : 0) + (progress.diagnostic ? 4 : 0);
      return [{
        unit, phase, recurring, priority, minutes: unit.minutes[bankFor(phase)],
        reason: phase.startsWith('review') ? 'Repaso pendiente' : correction === phase ? 'Corrige y vuelve a enviar tu producción' : phase === 'reassessment' ? 'Renueva la evidencia independiente' : uncovered.has(unit.id) ? 'Prerrequisito de una unidad disponible' : productionPhases.includes(phase) ? 'Falta evidencia de producción' : phase === 'repair' ? 'Práctica correctiva tras los intentos anteriores' : recurring ? 'Errores recurrentes' :
          matchesGoal && profile.goal ? 'Prioridad de tu objetivo' : 'Siguiente paso disponible'
      }];
    }).sort((a, b) => b.priority - a.priority);
    const selected = [];
    const deferred = [];
    const used = new Set();
    // alterna competencias siempre que quepan en el tiempo disponible.
    for (const item of queue) {
      const skill = library.graph.find(node => node.id === item.unit.knowledgeId).competence;
      if (used.has(skill) && !item.phase.startsWith('review')) deferred.push(item);
      else {
        selected.push(item);
        used.add(skill);
      }
    }
    const spent = profile.events.filter(event => event.day === day).reduce((total, event) =>
      total + (library.units.find(unit => unit.id === event.unitId)?.minutes[bankFor(event.phase)] ?? 0), 0);
    let remaining = Math.max(0, minutes - spent);
    return [...selected, ...deferred].filter(item => {
      if (item.minutes > remaining) return false;
      remaining -= item.minutes;
      return true;
    });
  }

  return { policy, banks, productionPhases, states, dimensions, bankFor, curriculumIssues, migrate, evidence, competencies, prerequisites, itemsFor, eligibility, record, recommend, addDays };
})();
