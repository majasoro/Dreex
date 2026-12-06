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
      objective:'Identifica objetos cercanos y lejanos y selecciona demostrativos según su número.',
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
  // las ampliaciones conservan los identificadores de los reactivos ya entregados.
  const extensions = [
    {
      unit: foundation[0], title: 'Quién habla y a quién se refiere',
      explanation: 'Al cambiar de interlocutor, I y you intercambian sus papeles. En un diálogo, repite el nombre cuando dos personas podrían ser el referente de she o he. Para objetos y mascotas cuyo nombre no importa puedes empezar con it; para varios, usa they. En preguntas con be el sujeto sigue apareciendo, aunque cambia de posición.',
      examples: [
        'I am Lina. Are you my partner?', 'You are in Room C, Luis.', 'You are both on the list.',
        'Ana is the guide. She has the map.', 'Hugo is at the desk. He has the tickets.',
        'The hall is open. It is behind the café.', 'My parents are here. They are outside.',
        'The lifts are busy. They are on your left.', 'Luz and I are classmates. We study together.',
        'We are on duty, but you are free.', 'Is she on the list?', 'Are they at the gate?'
      ],
      practice: `
Cambia “Omar and I” por un pronombre en “Omar and I are early”.~We are early~We incluye al hablante.
Hablas a Carla y Luz. ¿You indica una o dos personas aquí? Responde una o dos.~dos~El interlocutor es el grupo de dos.
Completa el correo: The files are ready. ___ are in the shared folder.~They~They retoma varios archivos.
Escribe la forma correcta de “i” para iniciar “i am Alex”.~I~La primera persona siempre lleva mayúscula.
Ana utiliza she. Corrige el sujeto en “Her is our guide”.~She~Her no funciona como sujeto de is aquí.
Leo usa he. Completa el parte: ___ is at the back door.~He~Leo es la persona retomada.
Completa la respuesta: Are you new here? Yes, ___ am.~I~El hablante habla de sí al responder.
Completa la pregunta sobre un portátil: Is ___ on the shelf?~it~It retoma un solo objeto.
Un compañero te pregunta por ustedes dos: Are ___ both ready?~you~You puede dirigirse a ambos.
Retoma “the keys and the pass” en “___ are in the drawer”.~They~El referente incluye varios objetos.
Di en español quién incluye we en “Eva and I are here. We are early”. Escribe “Eva y yo”.~Eva y yo~We incluye a Eva y al hablante.
Completa la identificación: My seat is by the window. ___ is seat eleven.~It~It retoma my seat.
Corrige solo el sujeto “Us” en “Us are partners”.~We~We es el pronombre de sujeto.
Completa para una persona llamada Nuri sin sustituir el nombre por un pronombre: ___ is in Group B.~Nuri~El nombre es una opción clara cuando no sabes qué pronombre usa.`,
      assessment: `
En un aviso del museo, retoma “the main doors”: ___ are locked at nine.~They~El referente tiene número plural.
El encargado dice a Jo: “___ are on this list”. Habla directamente a Jo.~You~Jo es quien recibe el mensaje.
Sustituye el sujeto de “My sister and I share a room” por un pronombre. Escribe la oración.~We share a room~El sujeto incluye al hablante.`
    },
    {
      unit: foundation[1], title: 'Afirmar, negar y verificar en una ficha',
      explanation: 'Be une el sujeto con una identificación, edad, estado o lugar. En la negativa se puede contraer el sujeto con be, o is/are con not. En respuestas breves afirmativas no se deja la contracción al final. La pregunta invierte el orden de be, incluso si comienza con una palabra interrogativa.',
      examples: [
        'Marta is the receptionist.', 'I am from Toluca.', 'My cousins are eighteen.', 'The hall is cold.',
        'Those bags are in Room Two.', 'I’m not in the afternoon class.', 'We aren’t from Madrid.',
        'The printer isn’t on.', 'Is your surname Vega?', 'Are you on the list?', 'Where is Room C?',
        'Yes, he is. He’s at the desk.'
      ],
      practice: `
Elige la forma de be para la ficha “I ___ twenty-one”.~am~La edad se expresa con be y el sujeto es I.
Completa el turno de bienvenida: We ___ from Sonora.~are~We requiere are.
Una ficha dice “My address are wrong”. Corrige solo are.~is~Address es singular.
Escribe la contracción de “she is” para una presentación.~she’s~El apóstrofo marca la reducción de is.
Completa la negativa “They ___ ready” con are + not sin contraer.~are not~Not sigue al verbo are.
Escribe la negativa de “I am at Gate 4” usando I’m.~I’m not at Gate 4~La forma I’m admite not.
Pregunta si el carnet es nuevo. Usa “your card” y “new”.~Is your card new~Is precede al objeto singular your card.
Responde “No, ___” a “Is she in Class A?” con una contracción de is not.~she isn’t~El sujeto sigue siendo she y la respuesta niega con isn’t.
Ordena “from / where / you / are” como pregunta.~Where are you from~Where encabeza la pregunta y are va antes de you.
Completa “Yes, we ___” para responder “Are you classmates?”~are~La respuesta afirmativa breve conserva are completo.
Completa con el verbo en “The doors ___ open”.~are~Doors es plural.
Corrige solo el verbo “have” en “I have sixteen years old”.~am~Con years old se usa be.
Completa “Class A and Class B ___ full”.~are~Dos clases forman un sujeto plural.
Completa con la contracción de “is not”: The desk ___ open today.~isn’t~La contracción reúne is y not.`,
      assessment: `
Verifica con un visitante si sus bolsas están listas. Escribe una pregunta con “your bags” y “ready”.~Are your bags ready~Bags es plural y la pregunta empieza con are.
Completa el aviso “The only lift ___ broken” con la forma de be adecuada.~is~Lift es singular, aunque el aviso se dirija a muchas personas.
La nota te sitúa en el grupo incorrecto. Niega “I am in the evening group”.~I am not in the evening group/I’m not in the evening group~Not modifica am y corrige la identificación.`
    },
    {
      unit: foundation[2], title: 'La primera mención y las referencias compartidas',
      explanation: 'Haz una primera mención con a/an si cualquiera que cumpla la descripción sirve. Cuando especificas cuál, usa the si el lector puede identificarlo. A y an requieren un contable singular. No los añadas a un plural ni a un nombre de masa como paper cuando significa material; para una unidad, di a sheet of paper.',
      examples: [
        'We need a ruler.', 'I found an orange pen.', 'Can I borrow a black marker?', 'Please bring an extra chair.',
        'I need a USB cable.', 'Wait an hour before opening the box.', 'I have a notebook. The notebook is green.',
        'Close the door next to the desk.', 'Take the only umbrella.', 'There are pencils by the window.',
        'We need paper for the printer.', 'Can I have a sheet of paper?'
      ],
      practice: `
Completa ___ USB cable. USB se pronuncia letra por letra.~a~La primera letra se pronuncia con /j/.
Completa ___ ID card. ID se lee letra por letra.~an~I comienza con un sonido vocálico.
Pide ___ large envelope cualquiera.~a~El sonido de large determina el artículo.
Completa ___ unmarked envelope, si cualquiera sirve.~an~Unmarked empieza con vocal.
Elige el artículo de “___ university notebook” para una primera mención.~a~University empieza con el sonido /j/.
Corrige “an heavy box” y escribe solo el artículo correcto.~a~Heavy comienza con h pronunciada.
Pide que devuelvan el diccionario concreto que está sobre tu mesa: Return ___ dictionary on my desk.~the~El lugar especifica el diccionario.
Completa “We need ___ sheet of paper” con a o an.~a~Sheet es la unidad contable y comienza con consonante.
Elimina el artículo indebido y escribe “a pencils” correctamente en plural indefinido.~pencils~A no acompaña un plural.
Se anuncia el único reloj de la sala: Check ___ only clock.~the~Only hace identificable el referente.
En “Please close ___ door behind you” se identifica la puerta. Completa.~the~Behind you especifica cuál.
Una compañera pide un cable cualquiera. Completa “Do you have ___ spare cable?”~a~Spare empieza con consonante.
Completa “We need ___ orange label” para pedir una etiqueta nueva.~an~Orange aporta el primer sonido.
Escribe solo la palabra de medida que falta: a ___ of paper.~sheet~Sheet convierte el material en una unidad contable.`,
      assessment: `
Dos personas buscan el cartel que colocaron ayer: Have you seen ___ poster we put up yesterday?~the~La relativa identifica el cartel compartido.
En una compra de material, elige a o an en “___ A4 folder”.~an~La letra A se pronuncia con sonido vocálico inicial.
Reescribe “I need an scissors” con “pair” para pedir unas tijeras.~I need a pair of scissors~A se aplica a pair, que es contable, singular y comienza con consonante.`
    },
    {
      unit: foundation[3], title: 'Número, ortografía y lectura de cantidades',
      explanation: 'Antes de escribir un inventario, separa cantidad, nombre y ubicación. Con cero también suele aparecer el plural: zero boxes. Algunos nombres tienen formas irregulares y algunas palabras conservan su forma. No uses un apóstrofo para añadir el plural. Si entiendes el número al escuchar pero no oyes el sufijo, comprueba ambos antes de leer tu inventario.',
      examples: [
        'One brush is clean.', 'Four brushes are wet.', 'Two families use the workshop.', 'The keys are in the drawer.',
        'I count three buses.', 'There are zero empty boxes.', 'A child waits at the desk.', 'Two children are in the hall.',
        'One person is waiting.', 'Five people are outside.', 'One sheep is in the field.', 'Six sheep are by the gate.'
      ],
      practice: `
Quita el apóstrofo indebido de “two pen’s”. Escribe solo el sustantivo.~pens~Un plural regular usa -s sin apóstrofo.
Una caja contiene zero ___ (brush).~brushes~El inglés usa plural después de zero.
Completa: one ___ (class) starts at nine.~class~One señala un único grupo.
Escribe el plural de sheep en una ficha de animales.~sheep~Sheep conserva la misma forma.
En el taller de cocina se lavan six ___ (dish).~dishes~Dish termina en -sh y toma -es.
Se entregan three ___ (story) por equipo.~stories~Consonante más y cambia a -ies.
Inventaría seven ___ (day) en el calendario.~days~La y se conserva después de una vocal.
Cambia children a singular.~child~Child es el singular correspondiente.
Hay una fila de cuatro personas. Completa “four ___” con el plural habitual de person.~people~People es el plural usual para individuos.
Escribe el plural de fox en el cartel del parque.~foxes~Fox termina en x y añade -es.
Corrige el nombre en “one benches”.~bench~One requiere singular.
Se necesitan two ___ (battery) para una linterna.~batteries~La y precedida de consonante cambia a -ies.
¿Qué palabra añade una sílaba al formar plural, desk o brush?~brush~Brushes termina en /ɪz/.
Completa “one shelf and two ___ (tray)”.~trays~La vocal anterior a y permite añadir solo -s.`,
      assessment: `
Prepara un informe de asistencia: Twelve ___ (person) came to the class. Usa el plural habitual.~people~People es la forma habitual para contar individuos.
Anota el número de pruebas pendientes: There are zero ___ (match) on the list.~matches~Zero se combina con plural y match añade -es.
Entrega una lista con “tres bolsas de material”. Escribe “three” seguido del plural de “supply bag”.~three supply bags~El sustantivo central bag lleva el plural; supply lo modifica.`
    },
    {
      unit: foundation[4], title: 'Señalar desde el punto de vista del hablante',
      explanation: 'La distancia depende de quien habla. Si sostienes una carpeta, di this folder. Si tu compañero la tiene y tú la ves desde lejos, puedes decir that folder. El demostrativo puede aparecer sin sustantivo si el objeto es claro. En inglés no se combina con a ni con the delante del mismo sustantivo.',
      examples: [
        'This label is for my bag.', 'That shelf is for visitors.', 'These forms are blank.', 'Those folders belong to the office.',
        'Is this your receipt?', 'Are those your boots?', 'I don’t need that card.', 'I can’t read these labels.',
        'This is the new form.', 'That is your chair by the window.', 'These are my notes.', 'Those are the spare chairs.'
      ],
      practice: `
Tienes un vaso delante. Completa “___ is my glass” sin repetir glass.~This~El demostrativo funciona como pronombre singular cercano.
Ves varios coches a distancia. Completa “___ are taxis”.~Those~Plural y distancia requieren those.
Tu compañero sostiene una foto lejos de ti: “Is ___ your photo?”~that~La distancia se interpreta desde quien habla.
Quita el artículo sobrante de “the this chair”. Escribe la expresión correcta.~this chair~No se antepone the al demostrativo.
Un libro está en tu mano. Corrige solo “those” en “those book”.~this~El libro es singular y cercano.
Hay varias llaves bajo tu mano. Corrige solo “that” en “that keys”.~these~Las llaves están cerca y son plurales.
Señala la única puerta del fondo: Go through ___ door.~that~Puerta singular distante.
Pides que te dejen unas etiquetas al lado de tu mano: Leave ___ labels here.~these~El referente es un grupo cercano.
Comprueba el número con el verbo. Completa “These papers ___ mine” con be.~are~These y papers son plurales.
Señala un edificio lejano y completa “___ is the library”.~That~That funciona solo si puedes indicar el edificio.
Corrige solo el verbo en “Those boxes is heavy”.~are~Boxes es plural y concuerda con are.
Señala dos lápices en tu mano: “___ are yours”.~These~Se pueden señalar sin repetir el sustantivo.
Escribe this o these para una única entrada que tienes en la mano: “Is ___ valid?”~this~Una entrada cercana usa this.
Desde la calle ves un escaparate al fondo: “I like ___ window display”.~that~El escaparate es singular y está lejos.`,
      assessment: `
En recepción, señala varios pases sobre el mostrador donde estás: “___ passes are for the tour”.~These~Los pases son varios y se encuentran cerca de quien habla.
A lo lejos solo hay una taquilla. Pregunta si está abierta usando that, “ticket booth” y open.~Is that ticket booth open~That concuerda con el singular distante; is abre la pregunta.
Corrige “Those signs over there is in English”. Escribe la frase completa.~Those signs over there are in English~El demostrativo y el sustantivo plurales requieren are.`
    }
  ];
  for (const extension of extensions) {
    const { unit, title, explanation, examples, practice, assessment } = extension;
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
  }
  const practiceFormats = [
    ['order', 'Ordena la presentación de la persona que habla.', ['new', 'I', 'here', 'am'], ['1', '3', '0', '2'],
      'I identifica al hablante y precede al verbo am.'],
    ['order', 'Ordena la pregunta que confirma una procedencia.', ['from', 'Are', 'Cusco?', 'you'], ['1', '3', '0', '2'],
      'En una pregunta de sí o no, are precede a you.'],
    ['multiple', 'Selecciona las dos peticiones que usan an porque el sonido siguiente es vocálico.',
      ['an orange pen', 'an useful ruler', 'an empty bag', 'an USB cable'], ['0', '2'],
      'Orange y empty empiezan con una vocal. Useful y USB empiezan con /j/.'],
    ['multiple', 'Selecciona las dos etiquetas correctas para el inventario.',
      ['two brushes', 'one batteries', 'six tray’s', 'three boxes'], ['0', '3'],
      'Brush y box añaden -es en plural. One toma el singular y un plural no usa apóstrofo.'],
    ['match', 'Relaciona cada etiqueta con lo que puedes señalar desde tu mesa.',
      ['this notebook', 'those notebooks', 'these notebooks'], ['0', '1', '2'],
      'This señala uno cerca, those señala varios lejos y these señala varios cerca.',
      ['Un cuaderno en tu mano', 'Varios cuadernos en el estante del fondo', 'Varios cuadernos sobre tu mesa']]
  ];
  for (const [index, unit] of foundation.entries()) {
    // se reemplaza un hueco de esta misma ampliación para mantener el banco en veinte prácticas.
    unit.banks.practice.pop();
    varied(unit, ...practiceFormats[index]);
  }

  const challengeForms = [
    [
      'En una llamada, Kim dice “Sam and I are inside”. Completa su siguiente frase “___ can wait here”.~We~El hablante Kim se incluye junto con Sam.',
      'En un mensaje, “The passes are orange”. Retoma el referente: “___ are easy to see”.~They~The passes es un grupo de objetos.',
      'Completa la corrección de un aviso: “___ am your new tutor”. La frase la dice el tutor.~I~Am concuerda con el hablante en primera persona.',
      'Hablas directamente a Sara y Leo. Completa “___ can sign here”.~You~You se dirige a ambos.'
    ],
    [
      'Completa una pregunta de admisión: “___ the other students in Class F?”~Are~El sujeto students es plural y are inicia la pregunta.',
      'Corrige la tarjeta “Jon are nineteen”. Escribe la oración completa.~Jon is nineteen~Jon es un sujeto singular y be expresa edad.',
      'Negación sin contraer: “I ___ on the list” con dos palabras.~am not~Am va antes de not.',
      'Completa “No, he ___” con una contracción negativa para responder “Is he from Osaka?”~isn’t~He se retoma con is not contraído.'
    ],
    [
      'Lee un inventario: “I found a key. ___ key opens the cupboard.”~The~La segunda mención señala la llave encontrada.',
      'Pide “___ unopened packet” cuando sirve cualquiera.~an~Unopened empieza por un sonido vocálico.',
      'Corrige solo el artículo de “an yellow folder”.~a~Yellow arranca con el sonido consonántico /j/.',
      'Si se menciona “the only marker”, ¿ya está identificado? Responde sí o no.~sí/si~Only permite identificar cuál es el marcador.'
    ],
    [
      'Completa el recuento del botiquín: “six ___ (bandage)”.~bandages~Bandage forma el plural añadiendo s a su e final.',
      'El aviso informa de dos mujeres. Completa “two ___ (woman)”.~women~Woman tiene plural irregular.',
      'Corrige solo “shelf” en “four shelf” para el almacén.~shelves~Shelf cambia f por v y añade -es.',
      'Escribe el singular de boxes para un registro de una unidad.~box~El singular no incluye el sufijo plural -es.'
    ],
    [
      'Una persona sostiene una radio junto a ti. Pregunta si es nueva usando this, radio y new.~Is this radio new~Un objeto singular cercano toma this; is inicia la pregunta.',
      'Desde la entrada indicas los interruptores lejanos. Completa “Turn off ___ switches”.~those~Those señala varios referentes distantes.',
      'En “this red folders”, corrige el demostrativo para carpetas que están en tu mano.~these~These concuerda con folders y mantiene cercanía.',
      'Señala tres sillas junto a ti sin repetir chairs: “___ are free”.~These~These puede funcionar solo y marca plural cercano.'
    ]
  ];
  for (const [index, unit] of foundation.entries()) {
    for (const [i, bank] of ['assessment', 'assessment', 'repair', 'reviewAlternate'].entries()) {
      const [prompt, variants, explanation] = challengeForms[index][i].split('~');
      unit.banks[bank].push({
        ...gap([prompt, variants.split('/'), explanation]), id: unit.id + '-challenge-' + (i + 1)
      });
    }
    unit.minutes.assessment = 10;
  }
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
  const possession = introductory({
    slug: 'lost-property-ownership', target: 'possessive-s', title: '¿De quién es el cuaderno?',
    objective: 'Devuelve objetos perdidos e identifica a sus dueños en avisos y mensajes.',
    theory: 'Con una persona o nombre singular, añade apóstrofo y s al dueño antes del objeto. Cuando el plural regular acaba en s, añade solo el apóstrofo. Los plurales irregulares sin s final reciben ’s. En una respuesta breve puedes omitir el objeto si ya está claro.',
    structure: 'Nora’s pen / the students’ bags / the children’s coats.',
    examples: ['This is Sara’s notebook.', 'Those are the players’ bags.', 'These are the children’s coats.',
      'Is that Eli’s?', 'That isn’t Sam’s umbrella.', 'Whose ruler is this?'],
    error: 'Distingue the student’s bag, de un solo estudiante, de the students’ bags, de varios.',
    vocabulary: 'lost property (objetos perdidos), owner (dueño), umbrella (paraguas), label (etiqueta), notebook (cuaderno)',
    pronunciation: 'Escucha /z/ al final de Leo’s y /s/ en Kate’s. El apóstrofo por sí mismo no añade un sonido.',
    reading: 'Lost property desk: Eli’s blue notebook is in Box A. The children’s coats are beside the desk. Bea’s keys are in Box B.',
    listening: 'This red umbrella is Rosa’s. The green one is Dan’s. The teachers’ bags are on the floor.',
    readingCheck: ['¿Dónde están las llaves de Bea?', ['Box A', 'Box B', 'Beside the desk'], 1, 'El aviso dice Bea’s keys are in Box B.'],
    listeningCheck: ['¿De quién es el paraguas rojo?', ['Rosa', 'Dan', 'Los docentes'], 0, 'This red umbrella is Rosa’s identifica a su dueña.'],
    speaking: ['Responde a tres preguntas de mostrador sobre un cuaderno, un abrigo y un objeto de varios dueños.',
      ['Identifica al dueño de cada objeto.', 'Distingue dueño singular de grupo.', 'Responde al menos una vez sin repetir el objeto.']],
    writing: ['Redacta un aviso de objetos perdidos con dos dueños individuales y un grupo de dueños.',
      ['Cada objeto tiene dueño claro.', 'El apóstrofo corresponde al número del dueño.', 'Incluye un dato que permite recuperar cada objeto.']],
    forms: `
diagnostic|Etiqueta “el bolso de Eli” empezando por Eli.~Eli’s bag~Eli recibe ’s antes de bag.|Completa para varias niñas “the ___ coats” usando girls como dueño.~girls’~Un plural regular acabado en s recibe solo el apóstrofo.
practice|Etiqueta “la regla de Omar” empezando por Omar.~Omar’s ruler~El nombre singular recibe ’s.|Etiqueta “la mesa de los niños” usando “the children” y table.~the children’s table~Children es plural irregular sin s.|Completa una respuesta: Whose is the folder? It’s ___ (Ada).~Ada’s~El objeto folder ya se conoce.
assessment|Escribe “las llaves de Luz” con keys y el nombre al inicio.~Luz’s keys~El dueño singular recibe ’s.|Escribe “los asientos de las estudiantes” usando the students y seats.~the students’ seats~Students es plural en s.|Completa “the ___ books” con women como dueñas.~women’s~Women es un plural irregular.
assessmentAlternate|Señala el reloj de Dan usando “Dan” y watch. Empieza con Dan.~Dan’s watch~El nombre recibe ’s.|Completa “It’s ___” para indicar que el paraguas ya mencionado es de Jo.~Jo’s~El referente ya está claro.
transfer|El cajón pertenece a varios trabajadores. Etiquétalo con “the workers” y drawer.~the workers’ drawer~El plural regular recibe apóstrofo final.|Devuelve el teléfono de Alma. Completa “This is ___ phone”.~Alma’s~Alma recibe ’s como dueña singular.
transferAlternate|Identifica los vasos de dos bebés usando “the babies” y cups.~the babies’ cups~Babies es plural regular terminado en s.|Responde “It’s ___” si el pase olvidado es de Eva.~Eva’s~El objeto se omite tras una mención previa.
review|Escribe “la bici de Marta” con bike y empezando por Marta.~Marta’s bike~El dueño singular precede al objeto.|Completa para varios artistas “the ___ brushes” con artists.~artists’~Se añade solo el apóstrofo al plural en s.
reviewAlternate|Identifica el vestidor de los hombres con “the men” y room.~the men’s room~Men no termina en s, por lo que admite ’s.|Completa “Where is ___ badge?” con Nora como dueña.~Nora’s~El nombre singular toma ’s.
repair|Corrige “Anas coat” si pertenece a Ana. Escribe toda la expresión.~Ana’s coat~El apóstrofo precede a s con Ana.
retryAssessment|Completa “the ___ desk” si pertenece a varios doctors.~doctors’~El dueño es plural ya terminado en s.|Escribe “la botella de Mei” con bottle y empezando por Mei.~Mei’s bottle~Mei es el dueño singular.
retryTransfer|Un paño es de Kim. Completa “Is this ___ cloth?”~Kim’s~El nombre recibe ’s.|Completa “the ___ uniforms” usando players como dueños.~players’~Players es plural regular.
sufficiency|Identifica “el pase de Bea” con pass y el nombre al inicio.~Bea’s pass~El apóstrofo marca el posesivo singular.|Completa un letrero del cuarto de varios nurses: the ___ room.~nurses’~Solo se agrega apóstrofo al plural en s.`
  });
  const frequency = introductory({
    slug: 'habit-frequency', target: 'adverbs-of-frequency', title: '¿Con qué frecuencia?',
    objective: 'Compara dos hábitos y ubica los adverbios de frecuencia con verbos léxicos y con be.',
    theory: 'Always, usually, often, sometimes y never indican frecuencia sin fijar un porcentaje. Normalmente se sitúan antes del verbo léxico y después de be. Sometimes también puede iniciar la frase. Con never, el verbo puede aparecer en forma afirmativa porque never ya aporta el sentido negativo.',
    structure: 'I often walk. / I am often early. / How often do you walk?',
    examples: ['I usually walk to work.', 'Sal is never late.', 'Sometimes we meet after class.',
      'How often does Dara cook?', 'I don’t often drive.', 'They always bring water.'],
    error: 'Evita “I don’t never walk” para decir que nunca caminas en el inglés estándar de esta unidad. Usa I never walk.',
    vocabulary: 'usually (habitualmente), often (a menudo), sometimes (a veces), never (nunca), early (temprano)',
    pronunciation: 'En often son válidas las pronunciaciones con y sin /t/. Al comparar hábitos, da énfasis a la frecuencia que cambia.',
    reading: 'Club survey: Ada always walks to practice. Luz usually takes the bus, but she sometimes walks. Tim is never late.',
    listening: 'On Tuesdays I usually cycle to the hall. I sometimes take the bus when it rains. I am always early for class.',
    readingCheck: ['¿Quién nunca llega tarde?', ['Ada', 'Luz', 'Tim'], 2, 'El último dato indica Tim is never late.'],
    listeningCheck: ['¿Qué medio usa habitualmente la persona los martes?', ['Bus', 'Bicycle', 'Train'], 1, 'Usually cycle indica que normalmente va en bicicleta.'],
    speaking: ['Compara dos hábitos semanales tuyos con dos de otra persona. Incluye un enunciado con be.',
      ['Expresa dos diferencias comprensibles.', 'Ubica el adverbio correctamente con be.', 'Ubica el adverbio correctamente con otro verbo.']],
    writing: ['Redacta tres líneas para la encuesta del club. Explica un hábito frecuente, uno ocasional y uno que nunca realizas.',
      ['Los tres grados de frecuencia son distinguibles.', 'Usa un orden comprensible.', 'Never expresa la negación sin do not.']],
    forms: `
diagnostic|Ordena “is / usually / Ali / early”.~Ali is usually early~Usually suele ir después de be.|Completa “I ___ ride on Sundays” para decir que nunca vas en bici.~never~Never indica frecuencia cero.
practice|Coloca often en “We study together” antes del verbo.~We often study together~Often suele preceder a study.|Coloca sometimes al comienzo de “I cook after class”.~Sometimes I cook after class~Sometimes admite posición inicial.|Corrige “They don’t never walk to school”. Usa never.~They never walk to school~Never ya expresa la negación.
assessment|Coloca always en “She is on time”.~She is always on time~Con be, el adverbio suele ir después.|Coloca usually en “Ben has lunch at noon”.~Ben usually has lunch at noon~Usually precede al verbo léxico.|Pregunta con how often si alguien usa el metro. Usa “you” y “take the metro”.~How often do you take the metro~Do introduce la pregunta sobre un hábito.
assessmentAlternate|Coloca never en “I work on Fridays”.~I never work on Fridays~Never va antes de work.|Coloca often en “The buses are full”.~The buses are often full~Often sigue a are.
transfer|Redacta “a veces vamos al parque” usando “we go to the park” y sometimes.~We sometimes go to the park/Sometimes we go to the park/We go to the park sometimes~Sometimes admite las tres posiciones aquí.|Expresa que Kai siempre llega temprano usando “Kai arrives early” y always.~Kai always arrives early~Always suele preceder a arrives.
transferAlternate|Expresa que las tiendas normalmente están abiertas. Usa “the shops are open” y usually.~The shops are usually open~Usually va después de are.|Pregunta la frecuencia con la que Ana trabaja desde casa. Usa “how often” y “work from home”.~How often does Ana work from home~Does marca concordancia y work queda en la base.
review|Completa “I ___ forget my badge” para indicar que nunca lo olvidas.~never~Never indica que el hecho no ocurre.|Coloca always en “We are ready at six”.~We are always ready at six~Always va después de are.
reviewAlternate|Coloca often en “Raj reads on the train”.~Raj often reads on the train~Often precede al verbo léxico.|Expresa que solo a veces hay retraso con “sometimes” antes de la frase “the bus is late”.~Sometimes the bus is late~Sometimes admite posición inicial.
repair|Corrige el orden “I arrive always before noon”.~I always arrive before noon~Always va normalmente antes de arrive.
retryAssessment|Coloca usually en “She leaves at five”.~She usually leaves at five~Usually va antes de leaves.|Completa “The lights are ___ on at night” para indicar que nunca se encienden.~never~Never expresa frecuencia cero y sigue a are.
retryTransfer|Redacta que el tren normalmente está lleno. Usa usually y “the train is full”.~The train is usually full~Usually sigue a is.|Pregunta “¿Con qué frecuencia abre temprano el museo?” con “the museum” y “open early”.~How often does the museum open early~Hace falta does antes del sujeto singular.
sufficiency|Coloca often en “We clean the hall”.~We often clean the hall~Often precede al verbo léxico.|Coloca never en “The office is busy on Mondays”.~The office is never busy on Mondays~Never sigue a be.`
  });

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
  return [present, perfect, argument, ...foundation, possessives, possession, frequency];
})();
