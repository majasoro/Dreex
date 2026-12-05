// compara elecciones con la clave y valida el intento antes de guardar.
const academyAssessment = (() => {
  function grade(unit, choices) {
    if (!Array.isArray(choices) || choices.length !== unit.questions.length) return null;
    const results = unit.questions.map((question, index) => {
      const choice = choices[index];
      if (typeof choice !== 'string' || !/^\d+$/.test(choice)) return null;
      const selected = Number(choice);
      if (!Number.isInteger(selected) || selected >= question.choices.length) return null;
      return { question, selected, correct: selected === question.answer };
    });
    if (results.includes(null)) return null;
    return { choices: results.map(({ selected }) => String(selected)), results, score: results.filter(result => result.correct).length };
  }

  return { grade };
})();
