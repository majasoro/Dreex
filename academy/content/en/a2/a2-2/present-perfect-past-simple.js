// unidad original de dreex.
(() => {
  const { create, gap, choice, section, task, varied, addAssessmentContext } = pedagogyAuthoring;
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

  addAssessmentContext(perfect, 'Nadia has submitted three applications this month. She sent the first on the third. Her final interview hasn’t taken place yet.', 'We’ve collected four signatures so far. Sara signed yesterday. The landlord hasn’t replied yet.', [
        choice('reading', '¿Cuántas solicitudes ha enviado este mes?',['One','Three','Four'],1,'El recuento de este mes es tres.'),
        choice('reading', '¿Qué hecho sigue pendiente?',['La primera solicitud','La última entrevista','Abrir el plazo'],1,'La entrevista final aún no ha ocurrido.'),
        choice('listening', '¿Quién firmó ayer?',['Sara','The landlord','Nadia'],0,'Sara signed yesterday.'),
        choice('listening', '¿Qué acción todavía no sucede?',['Recibir la primera firma','Obtener la respuesta del arrendador','Contactar con Sara'],1,'The landlord hasn’t replied yet.')
  ]);
  varied(perfect, 'multiple', 'Selecciona dos expresiones que sitúan un hecho en un periodo pasado ya cerrado.',
    ['yesterday', 'so far this year', 'in 2021', 'yet'], ['0','2'], 'Yesterday e in 2021 sitúan episodios terminados.');
  alphaContent.push(perfect);
})();
