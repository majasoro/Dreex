// deriva el estado a partir de evidencias y usa fechas civiles para programar el repaso.
const pedagogyEngine = (() => {
  const policy = Object.freeze({ recognition: 0.75, mastery: 0.8, intervals: Object.freeze([2, 7, 21, 45]), retryDays: 1, difficultyCompression: 0.15 });
  const banks = ['diagnostic', 'practice', 'assessment', 'assessmentAlternate', 'transfer', 'transferAlternate', 'review', 'reviewAlternate', 'production'];
  const states = ['Not assessed', 'Introduced', 'Recognised', 'Practised', 'Independent', 'Applied', 'Retained'];
  const rank = state => states.indexOf(state);
  const pass = (event, threshold) => event?.fraction >= threshold && event.fraction !== null && !event.assisted;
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

  function evidence(profile, unit, settings = policy) {
    const events = profile.events.filter(event => event.unitId === unit.id && event.revision === unit.revision);
    const latest = phase => events.findLast(event => event.phase === phase);
    const diagnostic = latest('diagnostic');
    const assessment = events.findLast(event => ['assessment', 'assessmentAlternate'].includes(event.phase));
    const transfer = events.findLast(event => ['transfer', 'transferAlternate'].includes(event.phase));
    const reviewed = events.filter(event => ['review', 'reviewAlternate'].includes(event.phase) &&
      (!assessment || events.indexOf(event) > events.indexOf(assessment)));
    let state = 'Not assessed';
    if (latest('intro')) state = 'Introduced';
    if (pass(diagnostic, settings.recognition)) state = 'Recognised';
    if (latest('practice')?.fraction > 0) state = 'Practised';
    let due = null;
    let repetitions = 0;
    const retentionForms = new Set();
    if (pass(assessment, settings.mastery)) {
      state = 'Independent';
      if (pass(transfer, settings.mastery) && events.indexOf(transfer) > events.indexOf(assessment)) state = 'Applied';
      due = addDays(assessment.day, reviewDelay(unit, 0, settings));
      for (const review of reviewed) {
        if (review.day < due) continue;
        if (pass(review, settings.mastery)) {
          repetitions += 1;
          retentionForms.add(review.phase);
          due = addDays(review.day, reviewDelay(unit, repetitions, settings));
        } else {
          repetitions = 0;
          retentionForms.clear();
          due = addDays(review.day, settings.retryDays);
        }
      }
      if (retentionForms.size >= 2 && state === 'Applied') state = 'Retained';
    }
    const errors = Object.create(null);
    for (const event of events.slice(-12)) {
      for (const result of event.results ?? []) {
        if (result.status === 'incorrect' && result.error) errors[result.error] = (errors[result.error] ?? 0) + 1;
      }
    }
    return { state, due, repetitions, reviewPhase: reviewed.length % 2 ? 'reviewAlternate' : 'review', errors, diagnostic, latest, pending: events.flatMap(event =>
      (event.results ?? []).filter(result => result.status === 'pending')).length };
  }

  function eligibility(library, profile, unit, phase, day, settings = policy) {
    const progress = evidence(profile, unit, settings);
    if (phase === 'diagnostic') return !progress.diagnostic;
    if (!progress.diagnostic) return false;
    if (phase === 'intro') return !progress.latest('intro');
    if (phase === 'practice' || phase === 'production') return Boolean(progress.latest('intro'));
    if (phase === 'assessment' || phase === 'assessmentAlternate') {
      if (progress.latest(phase) || rank(progress.state) >= rank('Independent') ||
          (phase === 'assessmentAlternate' && (!progress.latest('assessment') || !progress.latest('practice')))) return false;
      const prerequisites = library.graph.find(node => node.id === unit.knowledgeId).prerequisites;
      const ready = prerequisites.every(id => library.units.some(candidate => candidate.knowledgeId === id &&
        rank(evidence(profile, candidate, settings).state) >= rank('Independent')));
      return (ready && Boolean(progress.latest('practice'))) || pass(progress.diagnostic, settings.recognition);
    }
    if (phase === 'transfer' || phase === 'transferAlternate') {
      return progress.state === 'Independent' && !progress.latest(phase) &&
        (phase === 'transfer' || Boolean(progress.latest('transfer')));
    }
    if (phase === 'review' || phase === 'reviewAlternate') {
      return Boolean(progress.due && progress.due <= day && phase === progress.reviewPhase);
    }
    return false;
  }

  function record(library, profile, unit, { phase, day, answers = {}, hints = [] }, settings = policy) {
    if (!isDay(day) || !eligibility(library, profile, unit, phase, day, settings)) return null;
    const usedHints = phase === 'practice' ? unit.banks.practice
      .filter(item => item.hint && hints.includes(item.id)).map(item => item.id) : [];
    const event = { unitId: unit.id, revision: unit.revision, phase, day, hints: usedHints, assisted: usedHints.length > 0 };
    if (phase !== 'intro') {
      const scored = pedagogyExercises.score(unit.banks[phase], answers);
      if (!scored) return null;
      event.fraction = scored.fraction;
      event.results = scored.results.map(({ itemId, answer, status }) => ({
        itemId, answer, status, error: status === 'incorrect' ? unit.banks[phase].find(item => item.id === itemId).error : undefined
      }));
    }
    return { ...profile, events: [...profile.events, event] };
  }

  function recommend(library, profile, day, minutes, settings = policy) {
    const queue = library.units.flatMap(unit => {
      const progress = evidence(profile, unit, settings);
      const order = ['review', 'reviewAlternate', 'transfer', 'transferAlternate', 'diagnostic', 'intro', 'practice', 'assessment', 'assessmentAlternate'];
      const phases = order.filter(phase => eligibility(library, profile, unit, phase, day, settings));
      const phase = phases.find(key => key !== 'practice' || !progress.latest(key)) ??
        (progress.state === 'Practised' || progress.latest('intro') ? phases.find(key => key === 'practice') : undefined);
      if (!phase || (rank(progress.state) >= rank('Applied') && !phase.startsWith('review'))) return [];
      const recurring = Object.values(progress.errors).some(count => count >= 2);
      const matchesGoal = !profile.goal || unit.level.startsWith(profile.goal);
      const weak = progress.diagnostic && !pass(progress.diagnostic, settings.recognition);
      const priority = (phase.startsWith('review') ? 100 : 0) + (matchesGoal ? 12 : 0) +
        (recurring ? 8 : 0) + (weak ? 6 : 0) + (progress.diagnostic ? 4 : 0);
      return [{
        unit, phase, recurring, priority, minutes: unit.minutes[phase],
        reason: phase.startsWith('review') ? 'Repaso pendiente' : recurring ? 'Errores recurrentes' :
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
    let remaining = minutes;
    return [...selected, ...deferred].filter(item => {
      if (item.minutes > remaining) return false;
      remaining -= item.minutes;
      return true;
    });
  }

  return { policy, banks, states, migrate, evidence, eligibility, record, recommend, addDays };
})();
