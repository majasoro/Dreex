// unidad original de dreex.
(() => {
  const { create, gap, choice, section, task, varied, addAssessmentContext } = pedagogyAuthoring;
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
  addAssessmentContext(argument, 'The clinic offered one late session per week. Bookings rose 8% among existing patients. The pilot did not track people who stopped attending before it began.', 'Our evening clinic may have reduced missed appointments, but we compared different months. Before adding sessions, we could repeat the comparison in the same season next year.', [
        choice('reading', '¿A qué grupo corresponde el 8%?',['A todo el barrio','A pacientes que ya usaban la clínica','A quienes habían dejado de acudir'],1,'El 8% se observó entre pacientes existentes.'),
        choice('reading', '¿Cuál es la limitación del registro?',['No incluye a quienes dejaron de acudir antes','No registra ninguna reserva','Solo consultó a personal nocturno'],0,'El informe no siguió a exusuarios.'),
        choice('listening', '¿Por qué la interpretación es cautelosa?',['Se compararon los mismos meses','No hubo citas','La comparación usa meses diferentes'],2,'El mensaje dice que se compararon meses diferentes.'),
        choice('listening', '¿Qué paso se propone?',['Añadir sesiones inmediatamente','Repetir la comparación en la misma temporada','Cerrar el servicio nocturno'],1,'Se propone contrastar la misma temporada antes de ampliar.')
  ]);
  varied(argument, 'match', 'Relaciona cada estructura con su función en un argumento.',
    ['Concesión con oración completa', 'Concesión con grupo nominal', 'Posibilidad sobre un hecho pasado'],
    ['0','1','2'], 'Although introduce la oración, despite puede introducir el nombre y may have señala posibilidad pasada.',
    ['Although attendance fell', 'Despite the low turnout', 'The rain may have affected attendance']);
  alphaContent.push(argument);
})();
