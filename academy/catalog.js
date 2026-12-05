// usa identificadores estables para poder ampliar el currículo sin perder intentos.
const academyCatalog = [
  {
    id: 'a1-impersonal-it-and-invitations',
    revision: 1,
    level: 'A1',
    title: 'Hablar del tiempo y proponer un plan',
    objective: 'Al terminar podrás preguntar la hora, describir el clima y proponer una actividad a otra persona.',
    explanations: [
      {
        title: 'It impersonal',
        text: 'En inglés normalmente hace falta un sujeto. En expresiones de hora, clima y distancia se usa it sin señalar a una persona o cosa. Para preguntar con be, coloca is antes de it.',
        example: 'Is it cold outside? It is nine o’clock. It is two kilometres to the station.'
      },
      {
        title: 'Invitaciones con let’s',
        text: 'Usa let’s + verbo base para hacer una propuesta que incluya a quien habla. Una alternativa negativa empieza con let’s not + verbo base.',
        example: 'Let’s take the bus. Let’s not wait outside.'
      }
    ],
    context: 'Sofia: What time is it? Dan: It’s half past four. Sofia: It’s raining. Let’s wait in the café. Dan: Good idea.',
    questions: [
      {
        id: 'weather',
        prompt: 'Completa el mensaje: “___ windy today, so bring a jacket.”',
        choices: ['There is', 'It’s', 'I’m'],
        answer: 1,
        feedback: 'El clima se expresa con it + is. Windy es un adjetivo, por lo que “there is windy” no funciona.'
      },
      {
        id: 'time-question',
        prompt: '¿Qué pregunta sirve para saber la hora?',
        choices: ['What time does it?', 'What time it is?', 'What time is it?'],
        answer: 2,
        feedback: 'Con be, coloca is antes de it en la pregunta directa.'
      },
      {
        id: 'distance',
        prompt: 'Elige una respuesta natural a “How far is the park?”',
        choices: ['It’s about two kilometres from here.', 'It has two kilometres from here.', 'It’s two o’clock.'],
        answer: 0,
        feedback: 'Para dar la distancia, usa it + be y una medida. “Two o’clock” da la hora.'
      },
      {
        id: 'invitation',
        prompt: 'Quieres proponer que tú y tu amiga tomen el metro. ¿Qué dices?',
        choices: ['Let’s to take the metro.', 'You take the metro.', 'Let’s take the metro.'],
        answer: 2,
        feedback: 'Después de let’s va el verbo base sin to. La propuesta incluye a las dos personas.'
      },
      {
        id: 'negative-invitation',
        prompt: 'Hay mucho frío. Elige una propuesta para no comer afuera.',
        choices: ['Let’s not eat outside.', 'Let’s don’t eat outside.', 'It doesn’t eat outside.'],
        answer: 0,
        feedback: 'La forma negativa es let’s not + verbo base. No se añade don’t.'
      },
      {
        id: 'reading',
        prompt: 'Según el diálogo, ¿por qué propone Sofia esperar en el café?',
        choices: ['Porque el café queda a dos kilómetros.', 'Porque está lloviendo.', 'Porque son las nueve.'],
        answer: 1,
        feedback: 'Sofia dice “It’s raining” inmediatamente antes de proponer esperar en el café.'
      }
    ],
    transfer: 'Imagina que estás con alguien y empieza a nevar. Describe el clima, pregunta la hora y propón un lugar para esperar. Léelo en voz alta.',
    model: 'It’s snowing. What time is it? Let’s wait in the station.'
  }
];
