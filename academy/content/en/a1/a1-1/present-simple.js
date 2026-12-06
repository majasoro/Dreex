// unidad original de dreex.
(() => {
  const { create, gap, choice, section, task, varied, addAssessmentContext, addRows } = pedagogyAuthoring;
  const present = create({
    id:'en-alpha-present-simple', knowledgeId:'en.grammar.present-simple', level:'A1.1', difficulty:1,
    title:'Present Simple · Tu semana en el centro comunitario',
    objective:'Describe dos hábitos con la tercera persona, formula una pregunta de horario y corrige una negación.',
    theory:'El presente simple describe rutinas, horarios y hechos. El auxiliar do o does lleva la concordancia en preguntas y negativas.',
    structure:'I/you/we/they + base; he/she/it + -s; do/does + sujeto + base.',
    example:'Lina volunteers on Tuesdays. Her brother does not work there. Does he come on Saturdays?',
    commonError:'Evita “Does he works?” y “She don’t work”. Escribe “Does he work?” y “She doesn’t work”.',
    vocabulary:'volunteer, shift, open, close, usually, weekday',
    pronunciation:'La terminación de works suena /s/, la de opens /z/ y la de closes /ɪz/. Escucha el sonido final de la base.',
    reading:'Rosa opens the community centre at nine on weekdays. Ben does not work on Mondays. On Thursdays he teaches a cooking class at six. The centre closes at eight on Fridays.',
    listening:'Hi, this is Rosa. I work at the front desk, but I don’t work on Saturdays. Amir opens the centre then. Our Saturday art class starts at eleven.',
    chapters:[
      { title:'Hábitos y horarios', sections:[section('Identifica la decisión de tiempo', 'Usa el presente simple para una rutina que se repite o un horario que sigue vigente. For now o right now suele señalar una situación actual y puede necesitar presente continuo.',
        ['I help on Mondays.', 'The class ends at seven.', 'I’m helping at the desk right now.'])] },
      { title:'Forma, concordancia y auxiliares', sections:[section('Construye las tres formas',
        'Con he, she o it añade -s en afirmativo. Usa -es en verbos como watch y go, cambia study a studies y conserva play → plays. Have cambia a has. En preguntas y negaciones con does, vuelve a la base. Be sigue un patrón propio: Is she here? She isn’t here.',
        ['He watches the door.', 'She does not study on Sundays.', 'Does Ben have a key?'],
        [['Sujeto', 'Afirmativa', 'Negativa', 'Interrogativa'], ['I / we / they', 'They help.', 'They do not help.', 'Do they help?'], ['he / she / it', 'She helps.', 'She does not help.', 'Does she help?']])] },
      { title:'Uso y pronunciación', sections:[section('Precisa la frecuencia', 'Usually y often van normalmente antes del verbo léxico, pero después de be. Every Tuesday y on weekdays pueden ir al final. Sustituye “all the Mondays” por “every Monday” cuando expreses una rutina.', ['Rosa usually arrives early.', 'Ben is often busy.', 'Does Amir work every Monday?'])] }
    ],
    sets:[
      [['Completa con work: Maya ___ near the library.', 'works', 'Maya es tercera persona singular: works.'], ['Completa el auxiliar: ___ your friends play chess?', 'do', 'Your friends es plural: do.']],
      [['Escribe la negativa contraída de “Rosa opens on Sunday”.', ["Rosa doesn’t open on Sunday", 'Rosa does not open on Sunday'], 'Después de does not va open.'], choice('reading','Según el aviso, ¿qué día da Ben una clase?',['Monday','Thursday','Friday'],1,'El aviso sitúa la clase el jueves.')],
      [['Completa con study: Aisha ___ at night.', 'studies', 'Consonante + y cambia a -ies.'], ['Pregunta si Lina tiene un turno. Usa “a shift”.', 'Does Lina have a shift', 'Does ya marca singular; el verbo es have.'], ['Completa la negativa: My neighbours ___ work here.', ["don’t","do not"], 'El sujeto plural usa do not.']],
      [['Completa con go: Amir ___ home at five.', 'goes', 'Go añade -es en tercera persona.'], ['Transforma a pregunta: Rosa closes the hall at eight.', 'Does Rosa close the hall at eight', 'Usa does y la base close.']],
      [choice('listening','¿Quién abre el centro el sábado?',['Rosa','Amir','Ben'],1,'Rosa indica que Amir abre ese día.'), choice('listening','¿A qué hora empieza la clase de arte del sábado?',['Nine','Ten','Eleven'],2,'El mensaje indica eleven.')],
      [['Escribe la pregunta para confirmar si Jo trabaja los viernes. Usa on Fridays.', 'Does Jo work on Fridays', 'Does + Jo + work pregunta por un turno.'], ['Completa la nota de servicio con close: The office ___ at six today.', 'closes', 'El presente simple comunica el horario.']],
      [['Completa con teach: My cousin ___ music.', 'teaches', 'Teach añade -es con tercera persona.'], ['Completa: ___ either of the two cafés open at nine? Usa do en su forma correcta.', 'does', 'Either refiere a uno de los cafés.']],
      [['Corrige: Does Rosa works here?', 'Does Rosa work here', 'Work va en forma base.'], ['Con be, formula pregunta: Ben is ready.', 'Is Ben ready', 'Invierte is y el sujeto.']],
      [['Corrige: She don’t have a key.', ["She doesn’t have a key", 'She does not have a key'], 'She va con does not.'], ['Completa: The shop usually ___ open at ten. Usa be.', 'is', 'Is concuerda con shop.']],
      [['Completa con watch: Jo ___ the door every morning.', 'watches', 'Watch añade -es.'], ['Corrige: When does the hall opens?', 'When does the hall open', 'Open recupera la base.']],
      [['Completa la nota con start: The late class ___ at seven.', 'starts', 'El sujeto singular exige starts.'], ['Pregunta si Ben tiene las llaves. Usa the keys.', 'Does Ben have the keys', 'Does usa el verbo base have.']],
      [['Completa con wash: She ___ the cups.', 'washes', 'Wash añade -es.'], ['Completa con do: ___ they clean the kitchen on Tuesdays?', 'do', 'They usa do.']]
    ],
    speaking:task('speaking','Speaking','Graba de 45 a 60 segundos. Describe dos turnos de otra persona, indica un día que no trabaja y formula una pregunta de horario.',
      ['Expresa dos horarios comprensibles.', 'Usa una negativa y una pregunta pertinentes.', 'La pronunciación permite distinguir los horarios.']),
    writing:task('writing','Writing','Escribe un aviso de 50 a 70 palabras con horarios de dos personas, una negativa y una pregunta para confirmar el turno.',
      ['El lector entiende quién trabaja y cuándo.', 'Hay una negativa y una pregunta reconocibles.', 'Los sujetos y auxiliares concuerdan.'])
  });

  addAssessmentContext(present, 'Notice: The pool opens at seven on weekdays. Meera teaches on Wednesdays. The café doesn’t open on Tuesdays.', 'I’m Luis. I start work at eight on Fridays. Kim opens the office at seven. We don’t answer calls on Saturday.', [
        choice('reading', '¿Quién da clase los miércoles?',['Meera','Luis','Kim'],0,'Meera teaches on Wednesdays.'),
        choice('reading', '¿Qué servicio está cerrado el martes?',['Pool','Café','Office'],1,'The café doesn’t open on Tuesdays.'),
        choice('listening', '¿Quién abre la oficina a las siete?',['Luis','Kim','Meera'],1,'Kim opens the office at seven.'),
        choice('listening', '¿Cuándo dejan de atender llamadas?',['Friday','Wednesday','Saturday'],2,'We don’t answer calls on Saturday.')
  ]);
  varied(present, 'order', 'Ordena la pregunta para confirmar el horario del centro.',
    ['the centre', 'open?', 'When', 'does'], ['2','3','0','1'], 'Pon When primero y sigue con does, el sujeto y el verbo base.');
  present.chapters.push({ title: 'Del horario al intercambio', sections: [
    section('Pregunta por el dato que falta', 'Usa When para pedir la hora o el día y How often para pedir frecuencia. Responde primero con el dato preguntado. Para horarios expresados con be utiliza is o are sin do.',
      ['When does the gallery close?', 'How often do you work the early shift?', 'Is the gallery open on Sundays?',
        'The gallery opens at ten.', 'Does Jo take the bus on Mondays?', 'The front desk doesn’t close at noon.'])
  ] });
  present.banks.practice.push(
    { ...choice('choice', 'El centro anuncia “Lessons start at six on Thursdays”. ¿Qué comunica el presente simple?',
      ['Un horario vigente', 'Lo que pasa en este preciso instante', 'Una actividad que terminó'], 0,
      'On Thursdays señala un horario que se repite.'), id: 'en-alpha-present-simple-schedule-meaning' },
    { ...gap(['Completa la respuesta corta a “Does Mina volunteer on Mondays?”: Yes, ___.',
      'she does', 'La respuesta breve mantiene el auxiliar does.']), id: 'en-alpha-present-simple-short-reply' },
    { ...gap(['La clase empieza ahora mismo en la sala. Para una rutina distinta completa: “The club ___ at seven every Friday” con meet.',
      'meets', 'Every Friday señala repetición y the club funciona como sujeto singular.']), id: 'en-alpha-present-simple-routine-meet' }
  );
  present.banks.assessmentAlternate.push({
    ...gap(['Reformula como negativa “The office sends notices on Saturdays”.',
      ['The office doesn’t send notices on Saturdays', 'The office does not send notices on Saturdays'],
      'Does not marca singular y el verbo send queda en la base.']),
    id: 'en-alpha-present-simple-notice-negative'
  });
  addRows(present, 'practice', `
Corrige la concordancia de “My uncle drive a van every morning”. Escribe la frase completa.~My uncle drives a van every morning~My uncle es tercera persona singular.
Describe una tarea habitual de Ivy. Completa con fix: “Ivy ___ bikes on Fridays”.~fixes~Fix termina en x y añade -es.
Lee el horario “The gym shuts at nine”. Escribe una pregunta con when, the gym y shut.~When does the gym shut~Does lleva la concordancia; shut vuelve a su base.
Usa be para preguntar por el estado del comedor: “___ the dining hall open?”~Is~Be no necesita el auxiliar do.
Convierte “They deliver parcels on Saturdays” en negativa.~They don’t deliver parcels on Saturdays/They do not deliver parcels on Saturdays~They usa do not y deliver queda en la base.
Completa la respuesta afirmativa: “Do you clean the room before lunch? Yes, ___”.~I do~El hablante responde en primera persona y retoma el auxiliar.
Corrige solo el verbo “haves” en “Mina haves a morning shift”.~has~Have toma la forma irregular has.
Corrige “She doesn’t has a morning shift”. Escribe toda la frase.~She doesn’t have a morning shift/She does not have a morning shift~Does lleva la marca de tercera persona; usa have.
En un mensaje de tu equipo, completa “We ___ (start) at eight every weekday”.~start~We se combina con la forma base.
Completa la nota con carry: “Omar ___ two boxes to the shop on Mondays”.~carries~Consonante más y cambia a -ies.
Transforma “You call the centre on Tuesdays” en pregunta de sí o no.~Do you call the centre on Tuesdays~Do se coloca antes de you.
Completa la pregunta de una coordinadora: “___ the visitors need a badge?” Usa do.~Do~Visitors es plural.
Pregunta si Luis suele llegar a las nueve mediante “usually arrive at nine”.~Does Luis usually arrive at nine~Does marca singular y usually antecede al verbo léxico.
Completa el aviso “The café ___ (serve) lunch on Sundays”.~serves~El nombre del café es singular; serve añade -s.`);
  present.minutes.practice = 20;
  alphaContent.push(present);
})();
