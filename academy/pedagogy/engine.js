// deriva el estado a partir de evidencias y usa fechas civiles para programar el repaso.
const pedagogyEngine = (() => {
  const policy = Object.freeze({ recognition: 0.75, mastery: 0.8, intervals: Object.freeze([2, 7, 21, 45]), retryDays: 1, reuseDays: 2, minimumEvidence: 1, difficultyCompression: 0.15 });
  const banks = ['diagnostic', 'practice', 'assessment', 'assessmentAlternate', 'transfer', 'transferAlternate', 'review', 'reviewAlternate', 'production', 'repair', 'retryAssessment', 'retryTransfer', 'sufficiency'];
  const states = ['Not assessed', 'Introduced', 'Recognised', 'Practised', 'Independent', 'Applied', 'Retained'];
  const assessments = ['assessment', 'assessmentAlternate', 'retryAssessment'];
  const transfers = ['transfer', 'transferAlternate', 'retryTransfer'];
  const dimensions = ['Grammar', 'Vocabulary', 'Reading', 'Listening', 'Speaking', 'Writing', 'Pronunciation', 'Interaction', 'Mediation', 'Retention'];
  const productive = new Set(['Speaking', 'Writing', 'Pronunciation', 'Interaction', 'Mediation']);
  const rank = state => states.indexOf(state);
  const pass = (event, threshold, minimum = 1) => event?.fraction >= threshold && event.fraction !== null &&
    !event.assisted && event.results?.filter(result => result.status !== 'pending').length >= minimum;
  const isDay = day => typeof day === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(day) &&
    Number.isFinite(Date.parse(day)) && new Date(day).toISOString().slice(0, 10) === day;
  const eventIsValid = event => event && typeof event.unitId === 'string' && Number.isInteger(event.revision) &&
    isDay(event.day) && (event.phase === 'intro' || (banks.includes(event.phase) &&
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
    if (pass(assessment, settings.mastery, settings.minimumEvidence)) {
      state = 'Independent';
      if (pass(transfer, settings.mastery, settings.minimumEvidence) && events.indexOf(transfer) > events.indexOf(assessment)) state = 'Applied';
      historical = state;
      due = addDays(assessment.day, reviewDelay(unit, 0, settings));
      for (const review of reviewed) {
        if (review.day < due) continue;
        if (pass(review, settings.mastery, settings.minimumEvidence)) {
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

  function prerequisites(library, profile, unit, settings = policy) {
    const node = library.graph.find(item => item.id === unit.knowledgeId);
    return (node?.prerequisites ?? []).map(id => {
      const candidates = library.units.filter(candidate => candidate.knowledgeId === id && candidate.editorial !== 'Draft');
      const ready = candidates.some(candidate => {
        const info = evidence(profile, candidate, settings);
        return rank(info.state) >= rank('Independent') ||
          pass(info.latest('sufficiency'), settings.mastery, settings.minimumEvidence);
      });
      return { id, status: ready ? 'ready' : candidates.length ? 'unmet' : 'unavailable', candidates };
    });
  }

  // usa primero material inédito y reserva la reutilización para días posteriores.
  function itemsFor(profile, unit, phase, day, settings = policy) {
    const items = unit.banks[phase] ?? [];
    if (!['retryAssessment', 'retryTransfer'].includes(phase)) return items;
    const seen = new Map();
    for (const event of profile.events) {
      if (event.unitId !== unit.id || event.revision !== unit.revision || event.phase !== phase) continue;
      for (const result of event.results) seen.set(result.itemId, event.day);
    }
    return items.filter(item => !seen.has(item.id) || addDays(seen.get(item.id), settings.reuseDays) <= day)
      .sort((a, b) => (seen.get(a.id) ?? '').localeCompare(seen.get(b.id) ?? ''))
      .slice(0, settings.minimumEvidence);
  }

  function eligibility(library, profile, unit, phase, day, settings = policy) {
    if (!isDay(day)) return false;
    const progress = evidence(profile, unit, settings);
    const history = profile.events.filter(event => event.unitId === unit.id && event.revision === unit.revision);
    const last = group => history.findLast(event => group.includes(event.phase));
    const after = (a, b) => Boolean(a && history.indexOf(a) > history.indexOf(b));
    const routed = prerequisites(library, profile, unit, settings).every(item => item.status === 'ready');
    const assessment = last(assessments);
    const transfer = last(transfers);
    const failure = last(assessments.concat(transfers).filter(key => progress.latest(key) && !pass(progress.latest(key), settings.mastery, settings.minimumEvidence)));
    const correction = progress.latest('repair');
    const repaired = after(correction, failure) && pass(correction, settings.mastery);
    if (phase === 'diagnostic') return !progress.diagnostic;
    if (!progress.diagnostic) return false;
    if (phase === 'intro') return !progress.latest('intro');
    if (phase === 'practice') return Boolean(progress.latest('intro'));
    if (phase === 'production') return Boolean(progress.latest('intro')) && !progress.pending;
    if (phase === 'sufficiency') return Boolean(unit.banks.sufficiency?.length) &&
      (library.graph.some(node => node.prerequisites.includes(unit.knowledgeId))) &&
      rank(progress.state) < rank('Independent') &&
      (!progress.latest(phase) || (!pass(progress.latest(phase), settings.mastery, settings.minimumEvidence) &&
       after(progress.latest('practice'), progress.latest(phase)) && progress.latest(phase).day < day));
    if (phase === 'repair') return Boolean(progress.latest('intro') && failure && !repaired &&
      ((assessment && !pass(assessment, settings.mastery, settings.minimumEvidence) && progress.latest('assessmentAlternate')) ||
       (transfer && !pass(transfer, settings.mastery, settings.minimumEvidence) && progress.latest('transferAlternate'))));
    if (assessments.includes(phase)) {
      if (!routed || rank(progress.state) >= rank('Independent') || itemsFor(profile, unit, phase, day, settings).length < settings.minimumEvidence) return false;
      if (phase === 'retryAssessment') return Boolean(progress.latest('assessmentAlternate') && repaired &&
        itemsFor(profile, unit, phase, day, settings).length >= settings.minimumEvidence);
      if (progress.latest(phase) ||
          (phase === 'assessmentAlternate' && (!progress.latest('assessment') || !progress.latest('practice')))) return false;
      return Boolean(progress.latest('practice')) || pass(progress.diagnostic, settings.recognition);
    }
    if (transfers.includes(phase)) {
      if (progress.state !== 'Independent' || itemsFor(profile, unit, phase, day, settings).length < settings.minimumEvidence) return false;
      if (phase === 'retryTransfer') return Boolean(progress.latest('transferAlternate') && repaired &&
        itemsFor(profile, unit, phase, day, settings).length >= settings.minimumEvidence);
      return !progress.latest(phase) && (phase === 'transfer' || Boolean(progress.latest('transfer')));
    }
    return ['review', 'reviewAlternate'].includes(phase) && Boolean(progress.due && progress.due <= day && phase === progress.reviewPhase);
  }

  function dimensionFor(item, audio) {
    if (item.dimension) return item.dimension;
    if (['listening', 'dictation'].includes(item.type)) {
      return audio === 'heard' ? 'Listening' : audio === 'transcript' ? 'Reading' : null;
    }
    if (item.type === 'reading') return 'Reading';
    if (item.type === 'word-formation') return 'Vocabulary';
    if (item.type === 'speaking') return 'Speaking';
    if (item.type === 'writing') return 'Writing';
    if (item.type === 'conversation') return 'Interaction';
    if (item.type === 'communicative') return 'Writing';
    return 'Grammar';
  }

  function competencies(profile, unit, day, settings = policy) {
    const result = Object.fromEntries(dimensions.map(key => [key, { state: 'Not assessed', attempts: 0, pending: 0, retained: false }]));
    const events = profile.events.filter(event => event.unitId === unit.id && event.revision === unit.revision);
    const retention = new Map();
    function raise(entry, state) {
      if (rank(state) > rank(entry.state)) entry.state = state;
    }
    for (const event of events) {
      if (event.phase === 'intro') {
        raise(result.Grammar, 'Introduced');
        continue;
      }
      for (const row of event.results ?? []) {
        const item = unit.banks[event.phase]?.find(candidate => candidate.id === row.itemId);
        if (!item) continue;
        const dimension = row.dimension ?? dimensionFor(item);
        const entry = result[dimension];
        if (!entry) continue;
        entry.attempts++;
        if (row.status === 'pending') {
          const review = reviewedSubmission(profile, event);
          if (!review) entry.pending++;
          else raise(entry, review.criteria.every(criterion => criterion.rating === 'logrado') ? 'Independent' : 'Practised');
          continue;
        }
        if (row.status !== 'correct' || productive.has(dimension)) continue;
        if (event.phase === 'diagnostic') raise(entry, 'Recognised');
        if (['practice', 'repair'].includes(event.phase)) raise(entry, 'Practised');
        if (assessments.includes(event.phase) && pass(event, settings.mastery, settings.minimumEvidence)) raise(entry, 'Independent');
        if (transfers.includes(event.phase) && pass(event, settings.mastery, settings.minimumEvidence) &&
            rank(entry.state) >= rank('Independent')) raise(entry, 'Applied');
      }
      if (['review', 'reviewAlternate'].includes(event.phase)) {
        for (const dimension of new Set(event.results.map(row => row.dimension ??
          dimensionFor(unit.banks[event.phase]?.find(item => item.id === row.itemId) ?? {})))) {
          if (!result[dimension] || productive.has(dimension)) continue;
          if (!pass(event, settings.mastery, settings.minimumEvidence)) retention.delete(dimension);
          else if (event.results.some(row => row.status === 'correct' && (row.dimension ??
            dimensionFor(unit.banks[event.phase].find(item => item.id === row.itemId) ?? {})) === dimension)) {
            if (!retention.has(dimension)) retention.set(dimension, new Set());
            retention.get(dimension).add(event.phase);
          }
        }
      }
    }
    const unitEvidence = evidence(profile, unit, settings);
    for (const [dimension, forms] of retention) {
      if (forms.size >= 2 && rank(result[dimension].state) >= rank('Independent')) {
        result[dimension].retained = !unitEvidence.due || unitEvidence.due >= day;
        result.Retention.attempts += forms.size;
        raise(result.Retention, 'Retained');
        if (result[dimension].retained) raise(result[dimension], 'Retained');
      }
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
    const queue = library.units.flatMap(unit => {
      const progress = evidence(profile, unit, settings);
      const order = ['review', 'reviewAlternate', 'repair', 'transfer', 'transferAlternate', 'retryTransfer', 'diagnostic', 'intro', 'practice', 'assessment', 'assessmentAlternate', 'retryAssessment', 'sufficiency', 'production'];
      const phases = order.filter(phase => eligibility(library, profile, unit, phase, day, settings));
      const production = phases.includes('production') && !progress.latest('production') &&
        rank(progress.state) >= rank('Applied');
      const phase = (production && !phases.some(key => key.startsWith('review')) ? 'production' : undefined) ?? phases.find(key => key !== 'practice' || !progress.latest(key)) ??
        (progress.state === 'Practised' || progress.latest('intro') ? phases.find(key => key === 'practice') : undefined);
      if (!phase || (rank(progress.state) >= rank('Applied') && !phase.startsWith('review') && phase !== 'production')) return [];
      const recurring = Object.values(progress.errors).some(count => count >= 2) ||
        Object.values(unit.banks).flat().some(item => (crossErrors.get(dimensionFor(item)) ?? 0) >= 2);
      const matchesGoal = !profile.goal || unit.level.startsWith(profile.goal);
      const weak = progress.diagnostic && !pass(progress.diagnostic, settings.recognition);
      const priority = (phase.startsWith('review') ? 100 : 0) + (matchesGoal ? 12 : 0) +
        (recurring ? 8 : 0) + (weak ? 6 : 0) + (progress.diagnostic ? 4 : 0);
      return [{
        unit, phase, recurring, priority, minutes: unit.minutes[phase],
        reason: phase.startsWith('review') ? 'Repaso pendiente' : phase === 'production' ? 'Falta evidencia de producción' : phase === 'repair' ? 'Práctica correctiva tras los intentos anteriores' : recurring ? 'Errores recurrentes' :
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
      total + (library.units.find(unit => unit.id === event.unitId)?.minutes[event.phase] ?? 0), 0);
    let remaining = Math.max(0, minutes - spent);
    return [...selected, ...deferred].filter(item => {
      if (item.minutes > remaining) return false;
      remaining -= item.minutes;
      return true;
    });
  }

  return { policy, banks, states, dimensions, migrate, evidence, competencies, prerequisites, itemsFor, eligibility, record, recommend, addDays };
})();
