// contratos compartidos de autoría. las unidades conservan el esquema que consume el catálogo.
const pedagogyAuthoring = (() => {
  const phases = ['diagnostic', 'practice', 'assessment', 'assessmentAlternate', 'transfer',
    'transferAlternate', 'review', 'reviewAlternate', 'repair', 'retryAssessment', 'retryTransfer', 'sufficiency'];
  const gap = ([prompt, variants, explanation]) => ({
    prompt, type: 'gap', variants: Array.isArray(variants) ? variants : [variants],
    feedback: { correct: explanation, incorrect: explanation }
  });
  const choice = (type, prompt, labels, key, explanation) => ({
    type, prompt, options: labels.map((label, i) => ({ id: String(i), label })), key: String(key),
    feedback: { correct: explanation, incorrect: explanation }
  });
  const section = (title, text, examples, table) => ({ title, text, examples, table });
  const task = (type, dimension, prompt, rubric) => ({ type, dimension, prompt, rubric });

  function create(data) {
    const { sets, speaking, writing, ...unit } = data;
    const banks = Object.fromEntries(phases.map((phase, index) =>
      [phase, sets[index].map((item, i) => ({ ...(Array.isArray(item) ? gap(item) : item),
        id: unit.id + '-' + phase.toLowerCase() + '-' + (i + 1) }))]));
    banks.production = [{ ...speaking, id: unit.id + '-speaking' }];
    banks.productionWriting = [{ ...writing, id: unit.id + '-writing' }];
    return { revision: 1, editorial: 'Review', license: 'Unlicense', evidenceMinimum: 2,
      minutes: { ...Object.fromEntries(phases.map(phase => [phase, 6])), intro: 8, production: 12, productionWriting: 15 },
      references: ['cefr', 'avi', 'egp', 'british'], ...unit, banks };
  }

  const options = values => values.map((label, index) => ({ id:String(index), label }));
  function varied(unit, type, prompt, values, key, reason, pairs) {
    unit.banks.practice.push({ id:unit.id + '-practice-' + type, type, prompt,
      options:options(values), key, pairs, feedback:{correct:reason, incorrect:reason} });
  }
  function introductory({ slug, target, title, objective, theory, structure, examples, error, vocabulary,
    pronunciation, reading, listening, readingCheck, listeningCheck, speaking, writing, forms }) {
    const banks = Object.fromEntries(forms.trim().split('\n').map(row => {
      const [phase, ...items] = row.trim().split('|');
      return [phase, items.map(spec => {
        const [prompt, variants, explanation] = spec.split('~');
        return [prompt, variants.split('/'), explanation];
      })];
    }));
    for (const [kind, check] of [['reading', readingCheck], ['listening', listeningCheck]]) {
      banks.practice.push(choice(kind, ...check));
    }
    const id = 'en-a11-' + slug;
    return create({
      id, knowledgeId: 'en.a11.' + slug, curriculumId: 'grammar.' + target, level: 'A1.1', difficulty: 1,
      title, objective, theory, structure, example: examples[0], commonError: error, vocabulary, pronunciation,
      reading, listening, stimuli: { practice: { reading, listening, audioKind: 'synthetic' } },
      chapters: [
        { title: 'Construye el mensaje', sections: [section('Forma y uso', theory, examples)] },
        { title: 'Comprueba el sentido', sections: [section('Errores y pronunciación', error + ' ' + pronunciation, examples.slice(1))] }
      ],
      sets: phases.map(phase => banks[phase]),
      speaking: task('speaking', 'Speaking', ...speaking),
      writing: task('writing', 'Writing', ...writing)
    });
  }


  function addAssessmentContext(unit, reading, listening, rows) {
    unit.stimuli = { ...unit.stimuli, assessment: { reading, listening, audioKind: 'synthetic' } };
    unit.banks.assessment.push(...rows.map((row, index) => ({ id: unit.id + '-assessment-context-' + (index + 1), ...row })));
    unit.audioKind = 'synthetic';
  }

  function expand(unit, { title, explanation, examples, practice, assessment }, format, challenges) {
    unit.chapters.push({ title, sections: [section('Usa la forma en contexto', explanation, examples)] });
    for (const [bank, rows] of [['practice', practice], ['assessmentAlternate', assessment]]) {
      for (const [index, row] of rows.trim().split('\n').entries()) {
        const [prompt, variants, feedback] = row.split('~');
        unit.banks[bank].push({
          ...gap([prompt, variants.split('/'), feedback]), id: unit.id + '-extension-' + bank.toLowerCase() + '-' + (index + 1)
        });
      }
    }
    unit.minutes.practice = 20;
    unit.minutes.assessmentAlternate = 10;
    unit.banks.practice.pop();
    varied(unit, ...format);

    for (const [index, bank] of ['assessment', 'assessment', 'repair', 'reviewAlternate'].entries()) {
      const [prompt, variants, feedback] = challenges[index].split('~');
      unit.banks[bank].push({
        ...gap([prompt, variants.split('/'), feedback]), id: unit.id + '-challenge-' + (index + 1)
      });
    }
    unit.minutes.assessment = 10;
  }

  function addRows(unit, bank, rows) {
    for (const [index, row] of rows.trim().split('\n').entries()) {
      const [prompt, variants, feedback] = row.split('~');
      unit.banks[bank].push({
        ...gap([prompt, variants.split('/'), feedback]), id: unit.id + '-supplement-' + bank.toLowerCase() + '-' + (index + 1)
      });
    }
  }

  return { create, introductory, expand, gap, choice, section, task, varied, addAssessmentContext, addRows };
})();
const alphaContent = [];
