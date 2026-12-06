// valida estructura, referencias, materiales y separación entre bancos antes de renderizar.
const pedagogyValidation = (() => {
  const text = value => typeof value === 'string' && Boolean(value.trim());
  const id = value => text(value) && /^[a-z0-9]+(?:[.-][a-z0-9]+)*$/.test(value);
  const unique = values => new Set(values).size === values.length;
  const url = value => typeof value === 'string' && /^https:\/\/[^\s]+$/.test(value);
  const levels = /^[ABC][12]\.[12]$/;
  const editorial = ['Draft', 'Review', 'Validated', 'Published'];

  function graphErrors(graph) {
    const errors = [];
    if (!Array.isArray(graph)) return ['graph: se esperaba una lista'];
    const byId = new Map(graph.map(node => [node.id, node]));
    if (byId.size !== graph.length) errors.push('graph: ids duplicados');
    const descriptors = graph.map(node => [node.language, node.descriptor?.trim().toLowerCase()].join(':'));
    if (!unique(descriptors)) errors.push('graph: descriptores duplicados');
    const visiting = new Set();
    const visited = new Set();
    function visit(key) {
      if (visiting.has(key)) {
        errors.push('graph: ciclo en ' + key);
        return;
      }
      if (visited.has(key)) return;
      visiting.add(key);
      for (const dependency of Array.isArray(byId.get(key).prerequisites) ? byId.get(key).prerequisites : []) {
        if (byId.has(dependency)) visit(dependency);
        else errors.push(key + ': prerrequisito inexistente ' + dependency);
      }
      visiting.delete(key);
      visited.add(key);
    }
    for (const node of graph) {
      if (!id(node.id) || !text(node.language) || !levels.test(node.level) || !text(node.competence) || !text(node.descriptor) ||
          !Number.isInteger(node.difficulty) || node.difficulty < 1 || node.difficulty > 5 ||
          !Array.isArray(node.prerequisites) || !unique(node.prerequisites) ||
          !Array.isArray(node.misconceptions) || !node.misconceptions.length ||
          !node.misconceptions.every(m => id(m.id) && text(m.description)) ||
          !unique(node.misconceptions.map(m => m.id)) ||
          node.mastery?.independent !== 'assessment' || node.mastery?.applied !== 'transfer' ||
          !['review', 'reviewAlternate'].every(phase => node.mastery?.retained?.includes(phase))) {
        errors.push(node.id + ': nodo incompleto');
      }
      if (Array.isArray(node.prerequisites)) visit(node.id);
    }
    return errors;
  }

  function exerciseValid(item) {
    const { type, options, key } = item;
    if (!id(item.id) || !text(item.prompt)) return false;
    if (pedagogyExercises.openTypes.has(type)) return Array.isArray(item.rubric) && item.rubric.length >= 2 && item.rubric.every(text);
    if (!text(item.feedback?.correct) || !text(item.feedback?.incorrect) || !id(item.error)) return false;
    if (pedagogyExercises.textTypes.has(type)) return Array.isArray(item.variants) && Boolean(item.variants.length) &&
      item.variants.every(text) && unique(item.variants.map(pedagogyExercises.normalize));
    if (!Array.isArray(options) || options.length < 2 ||
        !options.every(option => /^[a-z0-9-]+$/.test(option.id) && text(option.label)) ||
        !unique(options.map(option => option.id)) || !unique(options.map(option => option.label))) return false;
    const exists = value => options.some(option => option.id === value);
    if (pedagogyExercises.choiceTypes.has(type)) return exists(key);
    if (!Array.isArray(key) || !key.length || !key.every(exists)) return false;
    if (type === 'multiple') return unique(key) && key.length < options.length;
    if (type === 'order') return unique(key) && key.length === options.length;
    return type === 'match' && Array.isArray(item.pairs) && item.pairs.length >= 2 && key.length === item.pairs.length && item.pairs.every(text);
  }

  // valida capítulos y tablas sin exigir que la línea base histórica tenga el esquema ampliado.
  function chapterErrors(unit) {
    if (!unit.chapters) return [];
    const validSections = sections => Array.isArray(sections) && sections.length > 0 && sections.every(section =>
      text(section.title) && text(section.text) && Array.isArray(section.examples) &&
      section.examples.length > 0 && section.examples.every(text) &&
      (!section.table || (Array.isArray(section.table) && section.table.length >= 2 &&
        Array.isArray(section.table[0]) && section.table[0].length >= 2 &&
        section.table.every(row => Array.isArray(row) && row.length === section.table[0].length && row.every(text)))));
    return Array.isArray(unit.chapters) && unit.chapters.length >= 2 &&
      unit.chapters.every(chapter => text(chapter.title) && validSections(chapter.sections))
      ? [] : [unit.id + ': capítulos o tablas inválidos'];
  }

  function validLexicon(unit, library) {
    return Array.isArray(unit.lexicon) && unique(unit.lexicon.map(entry => entry.id)) &&
      unit.lexicon.every(entry =>
        id(entry.id) && ['word', 'phrasal', 'collocation', 'idiom', 'word-family'].includes(entry.kind) &&
        ['expression', 'meaning', 'category', 'ipa', 'example', 'pronunciation', 'register'].every(field => text(entry[field])) &&
        levels.test(entry.level) &&
        ['regional', 'family', 'combinations'].every(field => Array.isArray(entry[field]) && entry[field].every(text)) &&
        Array.isArray(entry.references) && entry.references.length > 0 && entry.references.every(key => url(library.sources?.[key])) &&
        Array.isArray(entry.units) && entry.units.includes(unit.id) &&
        entry.units.every(key => library.units.some(candidate => candidate.id === key)));
  }

  function validate(library) {
    const errors = graphErrors(library.graph);
    if (!Array.isArray(library.graph) || !Array.isArray(library.units) || library.schemaVersion !== 1 ||
        !id(library.program) || !text(library.language)) return [...errors, 'catálogo: esquema incorrecto'];
    if (!unique(library.units.map(unit => unit.id))) errors.push('catálogo: unidades duplicadas');
    const allItemIds = new Set();
    const allPrompts = new Set();
    for (const unit of library.units) {
      const node = library.graph.find(entry => entry.id === unit.knowledgeId);
      errors.push(...chapterErrors(unit));
      if (unit.lexicon !== undefined && !validLexicon(unit, library)) errors.push(unit.id + ': léxico inválido');
      if (unit.stimuli && (typeof unit.stimuli !== 'object' || !Object.entries(unit.stimuli).every(([phase, sample]) =>
        pedagogyEngine.banks.includes(phase) && text(sample?.reading) && text(sample?.listening) &&
        ['synthetic', 'recorded'].includes(sample?.audioKind)))) errors.push(unit.id + ': estímulo o tipo de audio inválido');
      for (const skill of ['reading', 'listening']) {
        const practice = unit.stimuli?.practice?.[skill] ?? unit[skill];
        for (const phase of ['assessment', 'assessmentAlternate']) {
          const assessment = unit.stimuli?.[phase]?.[skill];
          const shared = text(practice) && (!text(assessment) ||
            pedagogyExercises.normalize(practice) === pedagogyExercises.normalize(assessment));
          if (unit.chapters && unit.banks?.practice?.some(item => item.type === skill) &&
              unit.banks?.[phase]?.some(item => item.type === skill) && shared) {
            errors.push(unit.id + ': estímulo compartido entre práctica y ' + phase + ' (' + skill + ')');
          }
        }
      }
      if (unit.chapters && (!Number.isInteger(unit.evidenceMinimum) || unit.evidenceMinimum < 2 ||
          !['assessment', 'assessmentAlternate', 'transfer', 'transferAlternate', 'retryAssessment', 'retryTransfer', 'review', 'reviewAlternate']
            .every(phase => unit.banks?.[phase]?.length >= unit.evidenceMinimum) ||
          ![...(unit.banks?.production ?? []), ...(unit.banks?.productionSpeaking ?? [])].some(item => item.type === 'speaking') ||
          !unit.banks?.productionWriting?.some(item => item.type === 'writing'))) errors.push(unit.id + ': evidencia de referencia insuficiente');
      const required = ['title', 'objective', 'theory', 'structure', 'example', 'commonError', 'vocabulary', 'pronunciation', 'reading', 'listening', 'license'];
      if (!id(unit.id) || !node || node.level !== unit.level || node.difficulty !== unit.difficulty || node.language !== library.language ||
          !Number.isInteger(unit.revision) || unit.revision < 1 || !editorial.includes(unit.editorial) ||
          !(unit.minutes?.intro > 0) || !required.every(field => text(unit[field])) || !Array.isArray(unit.references) || unit.references.length < 2 ||
          !unit.references.every(source => url(library.sources?.[source]))) errors.push(unit.id + ': metadatos incompletos');
      if (node?.competence === 'mediation' && !text(unit.mediation)) errors.push(unit.id + ': falta mediación');
      if (unit.editorial === 'Published' && (!text(unit.audio) ||
          !['linguistic', 'pedagogical', 'technical', 'editorial'].every(area => text(unit.reviews?.[area])))) {
        errors.push(unit.id + ': publicación sin audio o revisiones');
      }
      for (const bank of pedagogyEngine.banks) {
        const items = unit.banks?.[bank];
        if (bank === 'productionSpeaking' && !items) continue;
        const openBank = pedagogyEngine.productionPhases.includes(bank);
        if (bank === 'productionWriting' && !items && !unit.chapters) continue;
        if (bank === 'sufficiency' && !items && !library.graph.some(entry => entry.prerequisites.includes(unit.knowledgeId))) continue;
        if (!Array.isArray(items) || !items.length || (!openBank && !(unit.minutes?.[bank] > 0))) {
          errors.push(unit.id + ': banco incompleto ' + bank);
          continue;
        }
        for (const item of items) {
          if (!exerciseValid(item) || openBank !== pedagogyExercises.openTypes.has(item.type) ||
              (!openBank && !node?.misconceptions?.some(error => error.id === item.error)) ||
              (item.hint && !['practice', 'repair'].includes(bank))) errors.push(unit.id + ': ejercicio inválido ' + item.id);
          const prompt = text(item.prompt) ? pedagogyExercises.normalize(item.prompt) : '';
          if (allItemIds.has(item.id) || allPrompts.has(prompt)) errors.push(unit.id + ': ejercicio repetido ' + item.id);
          allItemIds.add(item.id);
          allPrompts.add(prompt);
        }
      }
    }
    return errors;
  }

  return { validate, graphErrors, exerciseValid, chapterErrors };
})();
