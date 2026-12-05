// unidades originales de referencia. el capítulo describe la enseñanza y los bancos recogen evidencias.
const alphaContent = (() => {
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

  const perfect = create({
    id:'en-alpha-perfect-past', knowledgeId:'en.grammar.perfect-past', level:'A2.2', difficulty:3,
    title:'Present Perfect y Past Simple · Del historial al detalle',
    objective:'Selecciona el tiempo según la referencia temporal y enlaza una experiencia con un detalle fechado.',
    theory:'El presente perfecto conecta una experiencia, continuidad o resultado con un marco presente. El pasado simple sitúa un hecho en un marco pasado cerrado.',
    structure:'have/has + participio; past simple afirmativo; did + base en preguntas y negativas.',
    example:'I’ve visited three museums this month. I went to the railway museum last Saturday.',
    commonError:'“I’ve gone yesterday” mezcla un marco cerrado con el perfecto. Usa “I went yesterday”.',
    vocabulary:'so far, yet, last month, since, for, arrange, visit',
    pronunciation:'Have y has suelen reducirse en afirmativas contraídas; never y yesterday llevan el énfasis temporal cuando contrastan.',
    reading:'Visitor log: I’ve tried two short courses this term. I joined the evening class in October and finished it three weeks later. The weekend course has not ended yet.',
    listening:'We have run three workshops so far this year. We ran the first one in February. I haven’t sent the spring report yet, but I sent the winter report last Monday.',
    chapters:[
      {title:'Dos marcos temporales',sections:[section('Distingue experiencia y episodio','Have you ever…? pregunta por experiencia sin fecharla. Si quieres detalles, cambia a When did…? o a una afirmativa en pasado simple. Today y this week admiten más de una perspectiva: depende de si se trata el periodo como abierto o del episodio como terminado.',
        ['Have you ever organised a workshop?', 'Yes, I organised one last June.', 'We’ve organised two workshops so far this term.'])]},
      {title:'Forma y participios',sections:[section('Compara los auxiliares','En presente perfecto el participio se mantiene en todos los tipos de oración. En pasado simple, did exige base. En inglés británico suele preferirse el perfecto con just, already y yet cuando importa el resultado actual; también existen usos con pasado simple, especialmente en inglés estadounidense.',
        ['She has already sent it.', 'Did she send it yesterday?', 'She didn’t send it on Monday.'],
        [['Función','Perfecto presente','Pasado simple'],['Afirmar','He has written.','He wrote on Tuesday.'],['Negar','He hasn’t written yet.','He didn’t write on Tuesday.'],['Preguntar','Has he written?','Did he write on Tuesday?']])]},
      {title:'Continuidad y errores de traducción',sections:[section('Distingue since, for y ago','Since marca el punto inicial y for una duración. Usa el perfecto cuando la situación continúa. For también funciona con pasado simple si terminó. Ago sitúa un hecho antes de ahora en un marco cerrado.',
        ['I’ve lived here since 2021.', 'I lived there for two years and moved away.', 'We finished the report two days ago.'])]}
    ],
    sets:[
      [['Completa con finish: We ___ it yesterday.', 'finished', 'Yesterday es un marco cerrado.'], ['Completa con visit: So far this year we ___ two galleries.', ["have visited","’ve visited"], 'So far conecta el recuento con el presente.']],
      [choice('reading','Según el registro, ¿qué curso sigue en marcha?',['El curso de fin de semana','La clase nocturna','Ninguno'],0,'The weekend course has not ended yet.'), ['Escribe el participio de “write”.','written','Write, wrote, written.']],
      [['Completa con send: I ___ the invoice on Monday last week.', 'sent','El lunes de la semana pasada es pasado cerrado.'], ['Completa con see: So far this month she ___ four films.', 'has seen','La cuenta sigue abierta.'], ['Completa con since o for: I’ve known her ___ 2021.', 'since','2021 es el punto de partida.']],
      [['Completa la pregunta: When did you ___ there? Usa go.', 'go','Did va con base.'], ['Completa con live: He ___ here since May and still does.', 'has lived','La residencia continúa.']],
      [choice('listening','¿Cuándo se realizó el primer taller?',['February','Last Monday','June'],0,'El primer taller se fecha en febrero.'), choice('listening','¿Qué informe sigue pendiente?',['The winter report','The spring report','Both reports'],1,'El informe de primavera aún no se ha enviado.')],
      [['Redacta una pregunta por experiencia usando Have you ever + run + a course.', 'Have you ever run a course','Run conserva esa forma como participio.'], ['Responde con un episodio fechado: I ___ one in 2022. Usa run.', 'ran','2022 es un marco cerrado.']],
      [['Completa con for o since: I’ve worked here ___ three years.', 'for','Three years es duración.'], ['Completa con ago: They left two weeks ___.','ago','Ago sitúa un hecho pasado cerrado.']],
      [['Corrige “We have met her yesterday”.', 'We met her yesterday','Con yesterday usa pasado simple.'], ['Escribe el participio de “break”.','broken','Break, broke, broken.']],
      [['Corrige “Did you saw it last night?”','Did you see it last night','Did exige base.'], ['Escribe “Aún no he pagado” con pay y yet.', ["I haven’t paid yet","I have not paid yet"],'Use have not + paid + yet.']],
      [['Completa con go: Ana ___ to Rome in 2019.', 'went','El evento fechado usa went.'], ['Completa con read: She ___ three chapters so far.', 'has read','So far pide una cuenta vinculada al presente.']],
      [['Portal de visitas: completa con open: The site ___ in 2017.', 'opened','In 2017 es un marco cerrado.'], ['Estado actual: completa con not receive: We ___ the permits yet.', ["haven’t received","have not received"],'El resultado sigue pendiente.']],
      [['Completa con lose: I ___ my badge yesterday.', 'lost','El tiempo cerrado determina lost.'], ['Completa con for o since: We’ve been here ___ noon.', 'since','Noon es un punto de partida.']]
    ],
    speaking:task('speaking','Speaking','Graba una entrevista simulada de un minuto. Haz una pregunta por experiencia, responde y añade un episodio fechado y un resultado actual.',
      ['Se distingue la experiencia del detalle fechado.', 'Los tiempos son comprensibles y concordantes.', 'La secuencia es inteligible sin leer un texto adjunto.']),
    writing:task('writing','Writing','Escribe una nota de 90 a 120 palabras sobre proyectos de este trimestre. Describe el progreso hasta hoy y dos acciones con fechas cerradas.',
      ['El lector distingue progreso vigente y hechos cerrados.', 'Usa al menos un marcador y un participio apropiados.', 'La nota explica qué queda pendiente.'])
  });

  const argument = create({
    id:'en-alpha-qualified-argument', knowledgeId:'en.discourse.qualified-argument', level:'B2.2', difficulty:4,
    title:'Argumentation, concession and hedging · Decide con evidencia limitada',
    objective:'Formula una tesis, reconoce una objeción y ajusta la certeza de una recomendación a sus datos.',
    theory:'Una concesión concede una parte de la objeción sin renunciar a la tesis. La cautela calibra la certeza o el alcance de una inferencia.',
    structure:'although + oración; despite + grupo nominal o gerundio; may/might + base; may have + participio.',
    example:'Although the sample was small, the pilot may justify a second trial. It does not establish citywide demand.',
    commonError:'“Despite the trial was short” necesita although o un grupo nominal como despite the short trial.',
    vocabulary:'response rate, sample, findings, objections, provisionally, preliminary',
    pronunciation:'Marca el contraste con una pausa y enfatiza el modal cuando el grado de certeza cambia.',
    reading:'The library tested evening opening for six weeks. Among 42 people who stayed after seven, 31 said the hours helped. Staff did not survey residents who could not reach the library at night. Overtime rose by 12%.',
    listening:'The trial helped some night-shift workers, but we only interviewed visitors. Rather than expanding citywide now, we could repeat the pilot in two areas and survey residents who did not attend.',
    chapters:[
      {title:'Arquitectura del argumento',sections:[section('Afirmación, dato y garantía','Separa qué recomiendas, qué observaste y por qué el dato apoya la recomendación. Un dato de usuarios actuales no describe automáticamente a la población. La alternativa puede ajustar el alcance de la decisión.', ['I recommend a limited second trial.', 'Thirty-one of the visitors reported a benefit.', 'This supports further testing, not a citywide rollout.'])]},
      {title:'Concesión y contraste',sections:[section('Elige la estructura','Although introduce una proposición con verbo finito. Despite e in spite of van con nombre o gerundio; también admiten the fact that + oración. However enlaza dos enunciados y suele requerir punto o punto y coma antes de él.',
        ['Although costs rose, access improved.', 'Despite rising costs, access improved.', 'Costs rose. However, access improved.'],
        [['Forma','Complemento','Función'],['although','the sample was small','concede un hecho'],['despite','the small sample','introduce una limitación'],['however','enunciado independiente','contrasta argumentos']])]},
      {title:'Calibra la inferencia',sections:[section('Fuerza, fuente y alcance','Suggests indica que los datos apoyan una interpretación; proves exige una justificación mucho más sólida. May have + participio plantea una explicación posible de un hecho pasado. Identifica fuente, población y periodo en una recomendación. No acumules modales que ya expresan la misma duda.',
        ['The figures suggest that later hours helped some visitors.', 'An earlier advertisement may have increased turnout.', 'The evidence is insufficient to infer demand across the city.'])]}
    ],
    sets:[
      [['Completa con although o despite: ___ the higher cost, the trial ran for six weeks.', 'despite','The higher cost es un grupo nominal.'], ['Completa: The result may ___ reflected seasonal demand.', 'have','May have + participio formula una hipótesis pasada.']],
      [choice('reading','¿A quién no consultó el equipo?',['A residentes que no podían llegar de noche','A las 42 personas contabilizadas','A todo el personal'],0,'El texto identifica quién quedó fuera de la consulta.'), ['Corrige “Despite it was late, they continued”. Usa although.','Although it was late, they continued','Although admite una oración.']],
      [['Completa: ___ the overtime rose, access improved. Usa although o despite.', 'although','The overtime rose incluye un verbo finito.'], ['Completa con el presente de suggest: This sample ___ that there may be a benefit.', 'suggests','El sujeto es singular y la inferencia es provisional.'], ['Reformula con may: It is possible that the change reduced waiting times.', 'The change may have reduced waiting times','May have reduced formula una causa pasada posible.']],
      [['Completa: ___ having limited data, we can run another trial.', ['Despite','In spite of'],'Antes de having se usa despite o in spite of.'], ['Corrige: The results may shows a benefit.', 'The results may show a benefit','May requiere forma base.']],
      [choice('listening','¿Cuál es la recomendación del mensaje?',['Expandir toda la ciudad ahora','Repetir en dos zonas e incluir a quienes no asistieron','Eliminar el horario nocturno'],1,'El mensaje propone un segundo ensayo en dos zonas.'), choice('listening','¿Qué problema tiene la muestra inicial?',['Solo se entrevistó a quienes fueron','Se entrevistó a toda la ciudad','Los horarios no cambiaron'],0,'Solo se entrevistó a visitantes.')],
      [['Completa una recomendación con un modal de posibilidad: Surveying non-visitors ___ reveal other barriers.', ['may','might','could'],'El modal indica una posibilidad, no una certeza.'], ['Completa con although o despite: ___ the financial estimates were incomplete, the committee approved a small trial.', 'although','The estimates were incomplete es una cláusula.']],
      [['Completa: ___ the small sample, the survey merits a follow-up.', ['Despite','In spite of'],'El complemento es nominal.'], ['Completa: These findings ___ a possible link. Usa suggest.', 'suggest','Findings es plural.']],
      [['Corrige: The higher cost might reflects inflation.', 'The higher cost might reflect inflation','Might requiere base.'], ['Completa: The rise could ___ come from an unrelated event.', 'have','Could have come expresa posibilidad pasada.']],
      [['Reformula “Despite the data were incomplete, we continued” con although.', 'Although the data were incomplete, we continued','Although introduce una cláusula.'], ['Completa con suggest: The evidence ___ that we should repeat the pilot.', 'suggests','Evidence es singular.']],
      [['Completa: ___ a shortage of staff, the trial continued.', ['Despite','In spite of'],'A shortage of staff es nominal.'], ['Corrige: The trial could has encouraged more visits.', 'The trial could have encouraged more visits','Could have + participio.']],
      [['Completa: ___ the cost exceeded the estimate, we can still collect useful data.', 'Although','La concesión contiene una cláusula.'], ['Con may, reformula “Perhaps the extra buses helped.”','The extra buses may have helped','La proposición pasada requiere may have + participio.']],
      [['Completa con although o despite: ___ her reservation, she voted in favour.', 'despite','Her reservation es nominal.'], ['Completa: The results might ___ been influenced by a holiday.', 'have','Might have been expresa una explicación posible.']]
    ],
    mediation:'Resume para el consejo qué demuestra la prueba y qué queda por comprobar, en términos accesibles.',
    speaking:task('speaking','Speaking','Graba 90 segundos para el consejo. Formula una recomendación, concede una objeción y responde indicando qué dato falta.',
      ['La recomendación incluye una justificación comprobable.', 'La concesión reconoce una objeción real.', 'El grado de certeza es proporcional a los datos.']),
    writing:task('writing','Writing','Escribe un informe de 160 a 190 palabras que recomiende una decisión. Incorpora el costo, la limitación de la muestra y una propuesta verificable.',
      ['Distingue datos, inferencias y recomendación.', 'Integra una concesión con un contraargumento pertinente.', 'Adapta el registro al consejo y propone una evaluación medible.'])
  });
  const reading = (...args) => choice('reading', ...args);
  const listening = (...args) => choice('listening', ...args);
  // la evaluación usa estímulos nuevos, no las muestras utilizadas en práctica o transferencia.
  const independentContexts = [
    {
      unit:present,
      reading:'Notice: The pool opens at seven on weekdays. Meera teaches on Wednesdays. The café doesn’t open on Tuesdays.',
      listening:'I’m Luis. I start work at eight on Fridays. Kim opens the office at seven. We don’t answer calls on Saturday.',
      rows:[
        reading('¿Quién da clase los miércoles?',['Meera','Luis','Kim'],0,'Meera teaches on Wednesdays.'),
        reading('¿Qué servicio está cerrado el martes?',['Pool','Café','Office'],1,'The café doesn’t open on Tuesdays.'),
        listening('¿Quién abre la oficina a las siete?',['Luis','Kim','Meera'],1,'Kim opens the office at seven.'),
        listening('¿Cuándo dejan de atender llamadas?',['Friday','Wednesday','Saturday'],2,'We don’t answer calls on Saturday.')
      ]
    },
    {
      unit:perfect,
      reading:'Nadia has submitted three applications this month. She sent the first on the third. Her final interview hasn’t taken place yet.',
      listening:'We’ve collected four signatures so far. Sara signed yesterday. The landlord hasn’t replied yet.',
      rows:[
        reading('¿Cuántas solicitudes ha enviado este mes?',['One','Three','Four'],1,'El recuento de este mes es tres.'),
        reading('¿Qué hecho sigue pendiente?',['La primera solicitud','La última entrevista','Abrir el plazo'],1,'La entrevista final aún no ha ocurrido.'),
        listening('¿Quién firmó ayer?',['Sara','The landlord','Nadia'],0,'Sara signed yesterday.'),
        listening('¿Qué acción todavía no sucede?',['Recibir la primera firma','Obtener la respuesta del arrendador','Contactar con Sara'],1,'The landlord hasn’t replied yet.')
      ]
    },
    {
      unit:argument,
      reading:'The clinic offered one late session per week. Bookings rose 8% among existing patients. The pilot did not track people who stopped attending before it began.',
      listening:'Our evening clinic may have reduced missed appointments, but we compared different months. Before adding sessions, we could repeat the comparison in the same season next year.',
      rows:[
        reading('¿A qué grupo corresponde el 8%?',['A todo el barrio','A pacientes que ya usaban la clínica','A quienes habían dejado de acudir'],1,'El 8% se observó entre pacientes existentes.'),
        reading('¿Cuál es la limitación del registro?',['No incluye a quienes dejaron de acudir antes','No registra ninguna reserva','Solo consultó a personal nocturno'],0,'El informe no siguió a exusuarios.'),
        listening('¿Por qué la interpretación es cautelosa?',['Se compararon los mismos meses','No hubo citas','La comparación usa meses diferentes'],2,'El mensaje dice que se compararon meses diferentes.'),
        listening('¿Qué paso se propone?',['Añadir sesiones inmediatamente','Repetir la comparación en la misma temporada','Cerrar el servicio nocturno'],1,'Se propone contrastar la misma temporada antes de ampliar.')
      ]
    }
  ];
  for (const { unit, reading: text, listening: audio, rows } of independentContexts) {
    unit.stimuli = { assessment: { reading: text, listening: audio, audioKind: 'synthetic' } };
    unit.banks.assessment.push(...rows.map((row, index) => ({ id: unit.id + '-assessment-context-' + (index + 1), ...row })));
    unit.audioKind = 'synthetic';
  }
  const options = values => values.map((label, index) => ({ id:String(index), label }));
  function varied(unit, type, prompt, values, key, reason, pairs) {
    unit.banks.practice.push({ id:unit.id + '-practice-' + type, type, prompt,
      options:options(values), key, pairs, feedback:{correct:reason, incorrect:reason} });
  }
  varied(present, 'order', 'Ordena la pregunta para confirmar el horario del centro.',
    ['the centre', 'open?', 'When', 'does'], ['2','3','0','1'], 'Pon When primero y sigue con does, el sujeto y el verbo base.');
  varied(perfect, 'multiple', 'Selecciona dos expresiones que sitúan un hecho en un periodo pasado ya cerrado.',
    ['yesterday', 'so far this year', 'in 2021', 'yet'], ['0','2'], 'Yesterday e in 2021 sitúan episodios terminados.');
  varied(argument, 'match', 'Relaciona cada estructura con su función en un argumento.',
    ['Concesión con oración completa', 'Concesión con grupo nominal', 'Posibilidad sobre un hecho pasado'],
    ['0','1','2'], 'Although introduce la oración, despite puede introducir el nombre y may have señala posibilidad pasada.',
    ['Although attendance fell', 'Despite the low turnout', 'The rain may have affected attendance']);
  // las filas describen reactivos originales. la puntuación depende del banco, no del orden de edición.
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

  const foundation = [
    introductory({
      slug: 'welcome-group', target: 'subject-pronouns', title: 'Bienvenida al grupo',
      objective: 'Presenta a dos compañeros y retoma sus nombres con pronombres adecuados.',
      theory: 'En una afirmación inglesa normalmente se expresa el sujeto. I identifica a quien habla, you a quien escucha, we incluye a quien habla y they puede retomar a varias personas. He y she retoman a una persona cuando conoces el pronombre que usa. Usa el nombre si no sabes qué pronombre prefiere.',
      structure: 'Nombre + información. Pronombre sujeto + verbo + información nueva.',
      examples: ['I am Sol. This is Ada. She is in my group.', 'Omar and I are new. We are in room five.', 'Jin and Tom are here. They are at the door.'],
      error: 'En español puedes decir «Somos nuevos». En inglés expresa también el sujeto: We are new. Escribe I siempre con mayúscula.',
      vocabulary: 'group (grupo), new (nuevo), partner (compañero), door (puerta), room (sala)',
      pronunciation: 'En we y she mantén brevemente /iː/. Pronuncia el inicio de they con la lengua entre los dientes y la voz activa.',
      reading: 'Welcome board: Hi, I am Ada. I am in Group Red. Leo and May are new. They are in Group Blue. Ada and Inez meet in Room 4.',
      listening: 'Hello, my name is Rosa. I am in Group Green. Dan and I are partners. We meet at the door.',
      readingCheck: ['¿En qué grupo están Leo y May?', ['Red','Blue','Green'], 1, 'They retoma a Leo y May; el aviso los sitúa en Blue.'],
      listeningCheck: ['¿Dónde se reúnen Rosa y Dan?', ['At the door','In Room 4','At home'], 0, 'We incluye a Rosa y Dan. La grabación dice at the door.'],
      speaking: ['Graba una bienvenida al grupo. Presenta a dos personas ficticias e indica un dato del grupo que compartes con una de ellas.',
        ['Identifica a las dos personas.', 'Retoma al menos un nombre con un pronombre comprensible.', 'Usa we para incluirte en el dato compartido.']],
      writing: ['Redacta una nota de tres frases para un compañero nuevo. Nombra a dos integrantes y retómalos en plural para decir dónde están.',
        ['Menciona a dos integrantes.', 'Indica un lugar concreto.', 'They retoma a las dos personas.']],
      forms: `
diagnostic|___ am Elena. Habla Elena.~I~I identifica a quien habla.|Rita and I are partners. ___ are in Group Two.~We~We incluye a quien habla.
practice|You y Pat esperan fuera. Háblales directamente: ___ are next.~You~You puede referirse a dos interlocutores.|Inés usa she. Inés is my partner. ___ is ready.~She~She retoma a Inés.|Una caja está junto a la puerta. Retoma la caja con ___ is heavy.~It~It retoma una cosa singular.|Corrige solo el sujeto de “Me am ready”.~I~I es sujeto; me no ocupa esa posición.
assessment|Usa un pronombre para retomar a los dos guías: ___ are at the desk.~They~They retoma a ambos guías.|Hablas de ti y Noor: ___ are in Room 9.~We~We incluye al hablante.|Kai usa he. ___ is the group leader.~He~He retoma a Kai.
assessmentAlternate|Le dices a Sam dónde debe esperar: ___ are in line two.~You~You se dirige a Sam.|Retoma the badge: ___ is yellow.~It~It retoma un objeto singular.
transfer|Dices tu nombre sin repetirlo en el sujeto: ___ am Lucía from Group Oak.~I~I presenta a quien habla.|Al enviar el aviso sobre tus dos invitados, completa: ___ are at the gate.~They~Los invitados son las personas de quienes se habla.
transferAlternate|Hablas directamente a todo el grupo: ___ are in the right room.~You~You incluye a todo el grupo al que te diriges.|Anuncias una actividad en la que participas: ___ are on the same team.~We~We incluye a quien habla.
review|Escribe el pronombre sujeto que siempre lleva mayúscula en inglés.~I~I se escribe con mayúscula en cualquier posición.|Al retomar the keys, completa ___ are on the desk.~They~They retoma objetos plurales.
reviewAlternate|Completa: My pass is new. ___ is green.~It~El segundo sujeto retoma un pase.|Jo y tú están en un equipo. Habla en primera persona plural: ___ are a team.~We~We incluye al hablante.
repair|Completa el sujeto que falta: ___ am from Lima. Hablas de ti.~I~Am requiere I en esta afirmación.
retryAssessment|Sobre Rosa y Leo, completa ___ are in Class B.~They~Son dos personas de quienes se habla.|Sobre Sol y tú, completa ___ are at table six.~We~We incluye al hablante y a Sol.
retryTransfer|Confirmas a tu interlocutor que su asiento es correcto: ___ are in seat eight.~You~Te diriges a esa persona.|Completa un aviso sobre the printer: ___ is near Room C.~It~It retoma una impresora singular.
sufficiency|Completa la presentación propia: ___ am new here.~I~I indica primera persona singular.|Un hablante comparte turno con Nita: ___ are both on duty.~We~Both abarca al hablante y a Nita.`
    }),
    introductory({
      slug: 'student-profile', target: 'verb-to-be', title: 'Mi ficha de estudiante',
      objective: 'Completa y lee una ficha con nombre y procedencia, y corrige un dato.',
      theory: 'Usa am con I, is con he, she o it y are con you, we o they. Añade not después del verbo para negar. Para verificar un dato coloca be antes del sujeto. En respuestas cortas afirmativas se mantiene la forma plena: Yes, I am.',
      structure: 'I am / she is / we are. Is she from Quito? She is not from Quito.',
      examples: ['I am Eva. I am from Quito.', 'Is Eva from Lima? No, she isn’t.', 'We are in Class C. We aren’t in Class B.'],
      error: 'Para decir la edad en inglés usa be: I am nineteen. Evita convertir «tengo» en have en esta expresión.',
      vocabulary: 'first name (nombre), surname (apellido), from (de), age (edad), class (clase)',
      pronunciation: 'En I’m, la /m/ final se une a I. En una respuesta breve plena como Yes, I am, deja am audible.',
      reading: 'New student card: First name: Mei. Surname: Tan. City: Ipoh. Class: A. Age: 18.',
      listening: 'Hi, I’m Sofía Pérez. I’m from Mérida. I’m eighteen. I’m in Class D.',
      readingCheck: ['¿Qué dato corresponde al apellido de Mei?', ['Ipoh','Tan','A'], 1, 'Tan aparece junto a Surname.'],
      listeningCheck: ['¿En qué clase está Sofía?', ['A','B','D'], 2, 'La última frase dice in Class D.'],
      speaking: ['Graba cuatro frases para presentarte con datos ficticios. Corrige una ciudad que te asignaron por error.',
        ['Indica nombre, ciudad y clase.', 'La corrección contiene una forma negativa de be.', 'Se entiende qué ciudad es la correcta.']],
      writing: ['Entrega una ficha de cuatro campos y dos frases que confirmen el nombre y la procedencia de una persona.',
        ['Los datos de las frases coinciden con la ficha.', 'Usa is con una persona identificada.', 'La ciudad aparece después de from.']],
      forms: `
diagnostic|Completa: My name ___ Ali.~is~Name es singular y lleva is.|Completa: I ___ from Rabat.~am~I concuerda con am.
practice|Completa: Ana and Luz ___ in Class B.~are~Dos personas llevan are.|Niega con una contracción: He ___ from Porto.~isn’t~He usa is; la contracción de is not es isn’t.|Completa: ___ you in Class J?~Are~You usa are y el verbo va al principio.|Completa con be: My friends ___ nineteen.~are~La edad se expresa con be.
assessment|Pregunta si Sam está en Class K. Usa las palabras Sam e in Class K.~Is Sam in Class K~Is va antes del sujeto singular.|El dato es incorrecto: I ___ from Venice. Completa con dos palabras negativas.~am not~I usa am, seguido de not.|Dos personas comparten apellido: Their surname ___ Soto.~is~El sujeto es surname en singular.
assessmentAlternate|Completa una respuesta positiva: Yes, she ___.~is~La respuesta positiva breve mantiene is.|Corrige solamente el verbo en “We is in Room H”.~are~We concuerda con are.
transfer|Escribe una pregunta a una persona para verificar si viene de Lima. Usa from Lima.~Are you from Lima~Are precede a you para verificar el dato.|Responde con dos palabras tras No: Are you sixteen? No, ___.~I’m not~La respuesta negativa retoma I y conserva not.
transferAlternate|En una nota de grupo, completa Maria and I ___ from León.~are~La coordinación de dos personas se trata como we.|Corrige solo el verbo: “The class are full”.~is~Class designa un grupo singular aquí.
review|Completa: My surname ___ Ruiz.~is~Surname lleva is en singular.|Pregunta si estás en la clase correcta. Usa in the right class.~Am I in the right class~Am se coloca antes de I.
reviewAlternate|Confirma una ficha plural: They ___ from Dakar.~are~They lleva are.|Corrige el dato: She ___ in Class E. Usa is y not sin contraer.~is not~Not va después de is.
repair|Completa “I ___ twenty”, sin contracción.~am~I usa am para la edad.
retryAssessment|Completa: The student ___ from Accra.~is~The student es singular.|Pregunta si Tina y Jo están en Class M. Usa ambos nombres.~Are Tina and Jo in Class M~Dos personas usan are antes del sujeto.
retryTransfer|La ficha errónea dice quince. Corrige con “I ___ fifteen” usando dos palabras.~am not~Niega con am not.|Una ficha indica Group Gold: Our group ___ Gold.~is~Group es singular.
sufficiency|Completa: Inez ___ eighteen.~is~El nombre singular lleva is.|Completa el verbo en “___ they from Rome?”~Are~They exige are en la pregunta.`
    }),
    introductory({
      slug:'classroom-objects', target:'articles', title:'Objetos del aula',
      objective:'Pide tres objetos singulares con a o an y distingue un objeto ya identificado.',
      theory:'A y an presentan un objeto contable singular. Elige por el primer sonido de la palabra siguiente, también si hay adjetivo. Usa an antes de sonido vocálico y a antes de sonido consonántico. Si ambas personas ya saben cuál es el objeto, puede corresponder the.',
      structure:'a pencil / an eraser / an old ruler / the ruler on your desk',
      examples:['Can I have an eraser, please?', 'Here’s a blue pen.', 'The pen in this box is mine.'],
      error:'En a university card y an hour manda el sonido: university empieza con /j/ y la h de hour es muda.',
      vocabulary:'eraser (goma), ruler (regla), marker (marcador), folder (carpeta), pencil case (estuche)',
      pronunciation:'Escucha el enlace en an eraser. La n pertenece al artículo aunque suene unida a la palabra que sigue.',
      reading:'Supply desk: You can borrow a ruler and an eraser. Return the ruler before lunch. Keep the eraser until Friday.',
      listening:'I need a marker for the board and an empty folder for these papers. The marker must be black.',
      readingCheck:['¿Qué debes devolver antes del almuerzo?',['The eraser','The ruler','The folder'],1,'Return the ruler indica que debes devolver la regla.'],
      listeningCheck:['¿De qué color debe ser el marcador?',['Black','Blue','Red'],0,'La última instrucción dice black.'],
      speaking:['Pide una goma, un marcador y un objeto adicional del aula con cortesía.',['Pide tres objetos identificables.','Usa a y an cuando corresponde.','Incluye una fórmula cortés.']],
      writing:['Escribe una nota solicitando dos objetos que todavía no tienes y menciona una regla ya identificada.',['Incluye los dos objetos solicitados.','Distingue a o an de the según el contexto.','La regla identificada tiene una referencia clara.']],
      forms:`
diagnostic|Completa ___ pencil.~a~Pencil empieza con consonante.|Completa ___ orange notebook.~an~Orange comienza con vocal.
practice|Pide ___ marker para escribir.~a~Marker inicia con /m/.|Necesitas ___ extra sheet.~an~Extra empieza con vocal.|Pide ___ useful guide.~a~Useful arranca con /j/.|Complete: Please return ___ pen I lent you.~the~La persona sabe cuál es el bolígrafo.
assessment|Un objeto nuevo: ___ empty pencil case.~an~Empty empieza con vocal.|Para identificar la mesa ya acordada: Put it on ___ agreed table.~the~La mesa se identifica por el acuerdo.|Necesitas por primera vez ___ wooden ruler.~a~Wooden comienza con /w/.
assessmentAlternate|Presenta un nuevo objeto: ___ English dictionary.~an~English empieza con vocal.|Pide prestado ___ calculator disponible cualquiera.~a~Calculator empieza con consonante.
transfer|En el mostrador pide ___ umbrella para salir.~an~Umbrella comienza con vocal.|Habla del estuche que ya señalaste: Where is ___ pencil case?~the~El estuche está identificado.
transferAlternate|Necesitas ___ blue folder para las reglas.~a~Blue empieza con consonante.|Pide ___ open box para esos papeles.~an~Open empieza con vocal.
review|Pide ___ notebook cualquiera.~a~Notebook empieza con consonante.|Completa: We have ___ hour before class.~an~La h de hour es muda.
reviewAlternate|Presenta ___ old poster que acabas de encontrar.~an~Old inicia con vocal.|Recoge el libro que nombraron: Get ___ book we discussed.~the~El libro ya está identificado.
repair|Presenta ___ eraser sin señalar ninguna en particular.~an~Eraser empieza con sonido vocálico.
retryAssessment|Pide ___ yellow highlighter.~a~Yellow inicia con /j/.|Menciona ___ item de la lista cualquiera.~an~Item empieza con vocal.
retryTransfer|Consigue ___ additional chair para el grupo.~an~Additional comienza con vocal.|Usa ___ black pen nuevo para el cartel.~a~Black comienza con consonante.
sufficiency|Una compañera pide ___ ink cartridge cualquiera.~an~Ink comienza con vocal.|Avisas que trajiste ___ small backpack.~a~Small empieza con consonante.`
    }),
    introductory({
      slug:'workshop-inventory', target:'singular-and-plural-nouns', title:'Inventario del taller',
      objective:'Distingue uno de varios objetos y escribe cantidades con plurales adecuados.',
      theory:'Después de one usa el singular. Con two o más usa el plural de un sustantivo contable. Normalmente se añade -s. Con finales como -sh, -ch y -x suele añadirse -es. Con consonante más y, cambia y por -ies; con vocal más y conserva la y. Algunos plurales se aprenden por separado.',
      structure:'one brush → two brushes; one tray → two trays; one child → two children',
      examples:['One box is empty.', 'Two boxes are full.', 'Three trays are on the table.'],
      error:'Evita “three box”. La palabra box cambia a boxes aunque three ya indique cantidad.',
      vocabulary:'tray (bandeja), box (caja), brush (brocha), battery (pila), shelf (estante)',
      pronunciation:'Compara trays /z/ con brushes /ɪz/. Solo brushes añade una sílaba final en este par.',
      reading:'Workshop checklist: Table A: one tray and three brushes. Table B: two trays and one box. Shelf C: four batteries.',
      listening:'Before you leave, count the tools by the door. There are two brushes, four trays and one empty box.',
      readingCheck:['¿En qué lugar se guardan las pilas?',['Table A','Table B','Shelf C'],2,'Four batteries pertenece a Shelf C.'],
      listeningCheck:['¿Cuántas bandejas hay junto a la puerta?',['Two','Four','One'],1,'La grabación dice four trays.'],
      speaking:['Lee un inventario de cuatro objetos, con uno singular y dos plurales diferentes.',['Las cantidades se entienden.','Distingue singular de plural.','Al menos un plural añade una sílaba audible.']],
      writing:['Prepara un inventario para la mesa de dibujo con tres líneas. Una cantidad debe ser uno y las demás deben ser mayores.',['Tres objetos identificables.','Singular después de one.','Dos plurales escritos correctamente.']],
      forms:`
diagnostic|Escribe el plural de tray.~trays~Vocal más y conserva la y.|Completa: one ___. Usa brush en la forma correcta.~brush~One lleva singular.
practice|Registra three ___ (box).~boxes~Box añade -es.|Registra four ___ (battery).~batteries~Consonante más y cambia a -ies.|Escribe el plural de child para un cartel.~children~Children es irregular.|Completa two ___ (patch).~patches~Patch termina en -ch y añade -es.
assessment|Escribe el plural de dish para una ficha de cocina.~dishes~Dish termina en -sh.|Completa six ___ (key) en recepción.~keys~Key conserva la y tras vocal.|Recibimos one ___ (battery).~battery~One pide singular.
assessmentAlternate|Completa ten ___ (copy) de una hoja.~copies~Consonante más y cambia a -ies.|Completa two ___ (bench) del taller.~benches~Bench añade -es.
transfer|Anota tres relojes. Completa three ___ (watch).~watches~Watch añade -es.|Cuenta una sola bandeja: one ___ (tray).~tray~One exige singular.
transferAlternate|Registra five ___ (toy) para el aula.~toys~Toy conserva la y tras vocal.|Registra two ___ (cherry) en una caja.~cherries~Cherry cambia a -ies.
review|Registra seven ___ (pen).~pens~Pen toma -s.|Escribe el plural de person cuando hablas de individuos en general.~people~People es el plural usual de person.
reviewAlternate|Anota two ___ (glass) de seguridad como recipientes.~glasses~Glass añade -es.|Escribe el singular correspondiente a batteries.~battery~Recupera la y del singular.
repair|Corrige solo el sustantivo en “three brush”.~brushes~Brush añade -es con una cantidad mayor que uno.
retryAssessment|Registra eight ___ (badge).~badges~Badge ya termina en e; añade s.|Completa four ___ (city) para un mapa.~cities~City cambia a -ies.
retryTransfer|Anota two ___ (sandwich) en la caja del almuerzo.~sandwiches~Sandwich añade -es.|Haz la ficha de un solo cajón: one ___ (drawer).~drawer~One lleva singular.
sufficiency|Escribe el plural de notebook para dos cuadernos.~notebooks~Notebook forma el plural con -s.|Completa two ___ (class) en el horario.~classes~Class añade -es.`
    }),
    introductory({
      slug:'pointing-to-objects', target:'demonstratives', title:'Esta carpeta, esos libros',
      objective:'Identifica objetos cercanos y lejanos y selecciona demonstrativos según su número.',
      theory:'This y these señalan lo que presentas como cercano. That y those señalan algo más alejado. This y that acompañan al singular; these y those al plural. También funcionan solos cuando señalas algo que ambos pueden identificar.',
      structure:'this folder / these folders; that book / those books',
      examples:['This folder is mine.', 'Those books are for Ali.', 'Are these yours?'],
      error:'Evita “this books”. Con books cerca de ti usa these. Si están lejos, usa those.',
      vocabulary:'folder (carpeta), shelf (estante), near (cerca), across the room (al otro lado), labels (etiquetas)',
      pronunciation:'Distingue this /ðɪs/ de these /ðiːz/. These tiene una vocal más larga y una consonante final sonora.',
      reading:'Desk labels: This folder beside the sign is for the tutor. Those books on the far shelf are for visitors. These pens here are for everyone.',
      listening:'Please take this blue folder from my hand. Leave those red folders on the shelf across the room.',
      readingCheck:['¿Para quién son los libros del estante lejano?',['The tutor','Visitors','Everyone'],1,'Those books are for visitors.'],
      listeningCheck:['¿Qué debes tomar?',['A blue folder','Red folders','A red pen'],0,'La instrucción pide this blue folder.'],
      speaking:['Señala un objeto junto a ti y dos objetos lejos en una foto. Nómbralos con frases cortas.',['Usa this con un singular cercano.','Usa those con un plural lejano.','Cada frase identifica el objeto de la foto.']],
      writing:['Dibuja una mesa y un estante al fondo. Escribe tres etiquetas con demostrativos para dirigir a un visitante.',['Distingue las dos zonas.','Usa demostrativos con singular y plural.','Las palabras elegidas señalan los objetos dibujados.']],
      forms:`
diagnostic|La pluma está en tu mano: ___ pen is mine.~This~Cerca y singular pide this.|Los papeles están al otro lado: ___ papers are ready.~Those~Lejos y plural pide those.
practice|Tienes junto a ti dos lápices: ___ pencils are new.~These~Cerca y plural exige these.|Ves un reloj en la pared opuesta: ___ clock is fast.~That~Lejos y singular exige that.|Señala la silla a tu lado: Is ___ chair free?~this~La silla es una y está cerca.|Señala unos mapas al fondo: Are ___ maps for us?~those~Los mapas están lejos y son varios.
assessment|Estás sosteniendo una llave: ___ key opens the door.~This~Se trata de una llave cercana.|Señala dos ventanas al fondo: ___ windows are closed.~Those~Las ventanas son plurales y lejanas.|Señala las fotografías en tu mano: ___ photos are new.~These~Estas fotos están próximas.
assessmentAlternate|Habla del autobús señalado lejos: ___ bus is ours.~That~Un referente lejano singular usa that.|Estás junto a varias cajas. Completa: Are ___ boxes empty?~these~Son varias cajas cercanas.
transfer|En mesa de objetos perdidos tienes dos mochilas delante: Are ___ your bags?~these~El plural cercano permite usar these solo o con el sustantivo.|Desde la puerta, muestra una única oficina al fondo: ___ office is open.~That~La oficina está lejos.
transferAlternate|Entrega un cuaderno que sostienes: ___ notebook is for you.~This~El cuaderno está a tu alcance.|Envía a otra persona por varios folletos al fondo: Bring me ___ leaflets, please.~those~Los folletos son lejanos y plurales.
review|Completa para dos vasos ante ti: ___ glasses are clean.~These~Plural cercano toma these.|Completa para una mesa al fondo: ___ table is free.~That~Singular lejano toma that.
reviewAlternate|Señala varias sillas lejos: ___ chairs are broken.~Those~Those combina distancia y plural.|Muestra un pase que llevas en mano: ___ pass is valid.~This~This combina cercanía y singular.
repair|Corrige solo “this” en “this keys” si las llaves están en tu mano.~these~These concuerda con keys y mantiene cercanía.
retryAssessment|Señala un abrigo lejos: Is ___ coat hers?~that~That indica un abrigo distante.|Señala monedas frente a ti: ___ coins are not mine.~These~Monedas plurales y cercanas piden these.
retryTransfer|Indica un armario al otro extremo de la sala: Put the papers in ___ cupboard.~that~El armario es un referente singular distante.|Presenta tres etiquetas nuevas que sostienes: Use ___ labels.~these~Las etiquetas son varias y están contigo.
sufficiency|Señalas un borrador junto a tu mano: Take ___ eraser.~this~Se trata de un objeto singular junto al hablante.|Señalas mapas al fondo: Don’t move ___ maps.~those~Los mapas están lejos y en plural.`
    })
  ];
  return [present, perfect, argument, ...foundation];
})();
