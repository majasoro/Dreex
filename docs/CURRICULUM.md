# Currículo de English Lab

El inventario histórico y su matriz son insumos temáticos. Las unidades del nuevo catálogo se cuentan por separado. [Inventario V1](curriculum-v1.json) · [Matriz AVI](AVI_CROSSWALK.md)

| Subnivel | Unidad piloto y evidencia observada |
| --- | --- |
| A1.1 | Encuentra servicios cerca de ti; Pide algo en una cafetería. Existencia, avisos y peticiones corteses. |
| A1.2 | Cuenta qué había en un mercado. Existencia en pasado y selección por número, lectura y corrección de un parte breve. |
| A2.1 | Explica un contratiempo de viaje. Fondo y evento de interrupción con pasado continuo y simple. |
| A2.2 | Negocia un plan para el fin de semana. Intención, decisiones y grabación para revisión. |
| B1.1 | Aclara los detalles de una reserva. Preguntas indirectas, reformulación y selección de una petición adecuada. |
| B1.2 | Redacta una actualización de servicio. Pasiva y comunicación de incidentes. |
| B2.1 | Interpreta un resultado sin exagerarlo. Hipótesis y mediación. |
| B2.2 | Defiende una propuesta con matices. Concesión, límites de evidencia y transferencia a un mensaje de mediación; Resuelve un malentendido por escrito, clarificación y acuerdos. |

Cada unidad tiene un banco de producción con rúbrica. Las diez son pilotos en revisión editorial. La cobertura de B2+ es una meta interna de consolidación. C1, C2 y otros idiomas se incorporarán mediante catálogos propios y revisión académica.

## Objetivo de producción

Ocho subniveles, 200 unidades, 4.000 ejercicios y 2.000 preguntas adicionales de evaluación. El objetivo también incluye 200 actividades de cada una de escucha, oralidad y escritura, 200 lecturas, 300 phrasal verbs, 500 colocaciones, 150 modismos, 300 familias léxicas, ocho evaluaciones de subnivel, diez simulacros B2, 40 proyectos y diez módulos de inglés profesional. La fase actual comprueba el motor con cinco unidades. Cada incremento se publicará al cumplir criterios editoriales y pedagógicos.

## Unidades de referencia conservadas

Present Simple, Present Perfect vs. Past Simple y Argumentation, Concession and Hedging conservan sus IDs y estado Review. Se añadieron muestras específicas de lectura y escucha para evaluación independiente, ejercicios de orden, selección múltiple y emparejamiento. El flujo oral y el escrito usan tareas separadas. Las muestras incluidas usan voz sintética identificada; las grabaciones y la validación docente corresponden al siguiente hito.

## Trazabilidad Alpha 0.6

El [plan curricular](curriculum-plan.tsv) reserva 200 unidades. Cada fila indica título, nodo principal y objetivo observable. Una cuarta columna opcional enumera nodos secundarios mediante comas. La auditoría registra 195 nodos principales distintos, 18 nodos secundarios distintos (seis solo secundarios) y 143 nodos aún sin vínculo. Los vínculos miden cobertura planificada y no acreditan dominio.

Las terminaciones -ed mantienen su identificador histórico y se exploran con apoyo en A1.2, después de los verbos regulares. En A2 se refuerza la discriminación de /t/, /d/ e /ɪd/ y la producción independiente. [Guía de British Council](https://learnenglishteens.britishcouncil.org/grammar/a1-a2-grammar/past-simple-regular-verbs)

## Producción A1.1

Las plazas 1 a 5 alcanzaron los mínimos de ejemplos, práctica y evaluación en Review. Las plazas 6 a 10 ya tienen contenidos en el catálogo. Present Simple y Servicios del barrio conservan sus IDs y revisiones. La unidad piloto de cafetería queda vinculada a la plaza 19, Un menú sencillo, por su práctica de peticiones y lectura de un menú.

Los vínculos nuevos se justifican por el contenido. Mi familia usa vocabulario de parentesco y los referentes de pronombres. El posesivo con apóstrofo usa número y la pronunciación de las terminaciones. La unidad de frecuencia retoma el presente habitual y el orden de palabras. Acordar una cita exige encontrar una hora y un día en el mensaje. El uso de have en pedidos enlaza el menú con sus colocaciones. En artículos, reconocer el primer sonido ayuda a elegir a o an.

La evaluación acumulativa queda pendiente. Su diseño deberá combinar comprensión de avisos y mensajes breves, verificación de datos, un intercambio oral y una nota escrita con rúbricas separadas. La producción se abrirá cuando estén revisadas las veinte unidades y haya consignas independientes de los bancos de las lecciones.

Genera la auditoría con `node scripts/academic-report.mjs`. GitHub Actions adjunta `academic-production.json` con los resultados de la ejecución. El informe se limita al catálogo en Git. Los cambios editoriales guardados en instancias locales de Studio se consultan en cada instancia.

La [auditoría de cobertura](ACADEMIC_COVERAGE.md) documenta cómo obtener los conteos a partir de los módulos. Las primeras cinco unidades usan muestras de comprensión originales separadas entre práctica y evaluación.
