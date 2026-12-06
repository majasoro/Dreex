// unidad original de dreex.
(() => {
  const { introductory } = pedagogyAuthoring;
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
  alphaContent.push(possession);
})();
