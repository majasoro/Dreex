// unidad original de dreex.
(() => {
  const { introductory } = pedagogyAuthoring;
  const possessives = introductory({
    slug: 'family-possessive-adjectives', target: 'possessive-adjectives', title: 'Mi familia',
    objective: 'Identifica parentescos y selecciona el posesivo según la persona a quien se refiere.',
    theory: 'My, your, his, her, its, our y their preceden al sustantivo. La elección depende de la persona o cosa relacionada, no del género ni número del sustantivo que viene después. Your sirve para uno o varios interlocutores. Su en español puede requerir his, her o their según el contexto.',
    structure: 'poseedor → posesivo + nombre: Leo → his sister; Eva → her cousins.',
    examples: ['This is my brother.', 'Ana lives with her parents.', 'Leo and Kim visit their aunt.',
      'They are our neighbours.', 'Is that your cousin?', 'Her son is not in the photo.'],
    error: 'Evita elegir his porque father es masculino. En Eva visits her father, her representa a Eva.',
    vocabulary: 'parents (padres), cousin (primo o prima), aunt (tía), family photo (foto familiar), neighbour (vecino)',
    pronunciation: 'En their, usa voz en /ð/ al comienzo. Contrasta her /hɜː/ con their /ðeə/ en las formas fuertes británicas.',
    reading: 'Family photo: I’m Bea. This is my aunt Sara. Her son is Tom. Tom and Lina are cousins. Their grandmother lives in León.',
    listening: 'Hi, I’m Dani. My sister is Rosa. Her husband is Ben. Our parents live next door.',
    readingCheck: ['¿Quién es el hijo de Sara?', ['Bea', 'Lina', 'Tom'], 2, 'Her son retoma a Sara y nombra a Tom.'],
    listeningCheck: ['¿Quién vive al lado de Dani?', ['Sus padres', 'Ben', 'Rosa'], 0, 'Our parents incluye a los padres de Dani y Rosa.'],
    speaking: ['Presenta tres personas de un árbol familiar ficticio y explica dos parentescos.',
      ['Presenta tres personas distintas.', 'Usa dos posesivos con referentes claros.', 'Expresa correctamente dos parentescos.']],
    writing: ['Escribe un pie de foto para una familia ficticia. Incluye dos adultos y dos parentescos.',
      ['Los referentes pueden seguirse.', 'Usa dos posesivos distintos.', 'Los parentescos coinciden con la descripción.']],
    forms: `
diagnostic|Paul usa he. Completa Paul lives with ___ dad.~his~His representa a Paul.|Tú y yo compartimos abuela. She is ___ grandmother.~our~Our incluye al hablante y al interlocutor.
practice|Mina usa she. Mina calls ___ brothers on Fridays.~her~Her representa a Mina aunque brothers sea plural.|Pregunta directamente a Pam: Is this ___ sister?~your~Your representa a la interlocutora.|Los gemelos comparten tía: This is ___ aunt.~their~Their retoma a los gemelos.
assessment|I’m Kim. ___ cousin lives in Puebla.~My~La frase la dice Kim sobre su propio parentesco.|Rafa usa he. Rafa has ___ grandmother’s photo.~his~His retoma a Rafa.|Dos hermanas presentan a su madre. This is ___ mother.~our~Our las representa a ambas cuando hablan.
assessmentAlternate|Sofía usa she: ___ father is a teacher.~Her~El posesivo depende de Sofía, no de father.|Raj and Ira show me a picture of ___ children.~their~Their representa a las dos personas.
transfer|En un formulario para ti, completa “___ parents are in Oaxaca” en primera persona.~My~My identifica al hablante.|Preguntas a dos visitantes por su madre: Is this ___ mother?~your~Your funciona con uno o varios interlocutores.
transferAlternate|Un voluntario acompaña a Jo, que usa he: We are looking for ___ sister.~his~His indica que se busca a la hermana de Jo.|Dos tutores hablan de su propio grupo: ___ students are here.~Our~Our expresa posesión compartida por los hablantes.
review|La niña Amira usa she. ___ cousins are in town.~Her~Her retoma a Amira.|Hablas a Iván: Where is ___ uncle?~your~Your retoma a la persona a quien hablas.
reviewAlternate|Dos primas presentan su casa en primera persona plural: This is ___ home.~our~Our incluye a ambas primas.|Ana y Teo van con su padre: They are with ___ father.~their~Their retoma a Ana y Teo.
repair|Corrige solo el posesivo: “Sofía loves his mother”. Se refiere a la madre de Sofía, que usa she.~her~Elige el posesivo según Sofía.
retryAssessment|Una familia busca su perro: They are looking for ___ dog.~their~Their representa a la familia como varias personas.|Completa “I’m Omar. ___ aunt is at the gate”.~My~My se refiere a Omar como hablante.
retryTransfer|Hugo usa he: Tell Hugo ___ uncle is here.~his~His retoma a Hugo.|Dos alumnos comparten profesor y hablan de él: ___ teacher is new.~Our~Our expresa que ambos hablan de su profesor.
sufficiency|Mia usa she. ___ brother is in the photo.~Her~Her retoma a Mia.|Pregunta a una familia si esa es su casa: Is that ___ home?~your~Your se dirige a toda la familia.`
  });
  alphaContent.push(possessives);
})();
