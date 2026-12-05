// corrige ejercicios cerrados sin acceder al navegador ni al historial.
const pedagogyExercises = (() => {
  const textTypes = new Set(['gap', 'word-formation', 'transformation', 'correction', 'translation', 'dictation']);
  const choiceTypes = new Set(['choice', 'listening', 'reading']);
  const openTypes = new Set(['writing', 'speaking', 'conversation', 'communicative']);
  const normalize = text => text.normalize('NFKC').toLowerCase().replace(/[’‘]/g, "'")
    .trim().replace(/\s+/g, ' ').replace(/[.!?]+$/, '').trim();
  const same = (a, b) => a.length === b.length && a.every((entry, index) => entry === b[index]);

  function grade(item, answer) {
    const result = { itemId: item.id, answer };
    if (openTypes.has(item.type)) {
      return typeof answer === 'string' && answer.trim() && answer.length <= 5000
        ? { ...result, status: 'pending', rubric: item.rubric } : null;
    }

    let correct;
    if (choiceTypes.has(item.type)) {
      if (typeof answer !== 'string' || !item.options.some(option => option.id === answer)) return null;
      correct = answer === item.key;
    } else if (textTypes.has(item.type)) {
      if (typeof answer !== 'string' || !normalize(answer) || answer.length > 500) return null;
      correct = item.variants.some(variant => normalize(variant) === normalize(answer));
    } else if (item.type === 'multiple') {
      if (!Array.isArray(answer) || !answer.length || new Set(answer).size !== answer.length ||
          answer.some(value => !item.options.some(option => option.id === value))) return null;
      correct = same([...answer].sort(), [...item.key].sort());
    } else if (item.type === 'order') {
      if (!Array.isArray(answer) || !same([...answer].sort(), item.options.map(option => option.id).sort())) return null;
      correct = same(answer, item.key);
    } else if (item.type === 'match') {
      if (!Array.isArray(answer) || answer.length !== item.pairs.length ||
          answer.some(value => !item.options.some(option => option.id === value))) return null;
      correct = same(answer, item.key);
    } else {
      return null;
    }
    return { ...result, status: correct ? 'correct' : 'incorrect', feedback: correct ? item.feedback.correct : item.feedback.incorrect };
  }

  function score(items, answers) {
    const results = items.map(item => grade(item, answers[item.id]));
    if (!results.length || results.includes(null)) return null;
    const marked = results.filter(result => result.status !== 'pending');
    return {
      results,
      autoScored: marked.length,
      fraction: marked.length ? marked.filter(result => result.status === 'correct').length / marked.length : null
    };
  }

  return { grade, score, choiceTypes, openTypes, textTypes, normalize };
})();
