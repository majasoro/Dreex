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
  return [present, perfect, argument];
})();
