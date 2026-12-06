// unidad original de dreex.
(() => {
  const { introductory, expand, choice, addAssessmentContext } = pedagogyAuthoring;
  const unit = introductory({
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
  });
  expand(unit, { title: 'Número, ortografía y lectura de cantidades',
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
  }, ['multiple', 'Selecciona las dos etiquetas correctas para el inventario.',
      ['two brushes', 'one batteries', 'six tray’s', 'three boxes'], ['0', '3'],
      'Brush y box añaden -es en plural. One toma el singular y un plural no usa apóstrofo.'], [
      'Completa el recuento del botiquín: “six ___ (bandage)”.~bandages~Bandage forma el plural añadiendo s a su e final.',
      'El aviso informa de dos mujeres. Completa “two ___ (woman)”.~women~Woman tiene plural irregular.',
      'Corrige solo “shelf” en “four shelf” para el almacén.~shelves~Shelf cambia f por v y añade -es.',
      'Escribe el singular de boxes para un registro de una unidad.~box~El singular no incluye el sufijo plural -es.'
  ]);
  addAssessmentContext(unit,
    "Painting table: one brush and three trays. Repair bench: two boxes and five brushes. Cupboard: one battery and two notebooks.",
    "For the morning group, put two brushes and one tray on the table. Leave the three empty boxes at the door.",
    [choice("reading", "¿Qué cantidad de brochas indica el inventario para la mesa de reparación?", ["Una", "Tres", "Cinco"], 2, "Repair bench incluye five brushes."),
      choice("listening", "En la preparación del grupo de la mañana, ¿qué se deja junto a la puerta?", ["Tres cajas", "Dos brochas", "Una bandeja"], 0, "Leave the three empty boxes at the door especifica el objeto y la ubicación.")]);
  alphaContent.push(unit);
})();
