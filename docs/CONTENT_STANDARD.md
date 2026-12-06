# Estándar de contenido

El catálogo de esquema `1` declara programa, idioma, fuentes, grafo y unidades. Cada unidad tiene ID estable, revisión entera, licencia y estado editorial. El contenido y las claves se definen por datos en [content.js](../academy/pedagogy/content.js). La lógica de corrección no depende de la interfaz.

| Campo | Contrato |
| --- | --- |
| Objetivo y prerrequisitos | Objetivo observable y enlace al nodo del grafo. Los prerrequisitos se declaran en el nodo. |
| Enseñanza | Teoría, estructuras, reglas y excepciones aplicables, ejemplo contextualizado, error frecuente, léxico y pronunciación. |
| Material | Lectura y guion de escucha de autoría original. Mediación explícita cuando corresponde. La escucha del piloto usa voz del dispositivo con transcripción accesible. |
| Bancos | Diagnóstico, práctica guiada, evaluación, evaluación alternativa, dos contextos de transferencia, dos variantes de repaso y producción con rúbrica. Cada pregunta tiene ID y consigna únicos. |
| Interacción | Opción única y múltiple, texto con variantes, orden, emparejamiento, formación de palabras, transformación, corrección, traducción, dictado, comprensión de escucha y lectura, escritura, conversación y tareas comunicativas. |
| Corrección | Las preguntas cerradas definen clave y retroalimentación distinta para acierto y error. La normalización admite mayúsculas, espacios y puntuación final equivalentes. Los ejercicios abiertos registran la entrega y los criterios. |
| Procedencia | Referencias verificables, licencia de los materiales originales, revisión y justificación de cambios. Los materiales externos se enlazan. |

Los bancos de esta fase usan preguntas cerradas, texto, corrección, transformación, orden, selección múltiple y tareas abiertas. Los formatos restantes ya se pueden configurar en el motor; necesitan unidades que justifiquen su uso. El validador de publicación exige audio y registros de revisión. Los pilotos en **Review** se habilitan en la vista explícita de piloto y quedan fuera del conteo de unidades publicadas.

## Ampliación del catálogo

Las diez unidades abarcan A1.1, A1.2, A2.1, A2.2, B1.1, B1.2, B2.1 y B2.2. Los bancos de diagnóstico, práctica, evaluación, transferencia, recuperación y retención tienen consignas distintas. La práctica correctiva puede ofrecer pistas; para reabrir la evaluación debe superarse sin usarlas. Los cambios preservan IDs de los ejercicios históricos. El audio reproducido por síntesis se indica en la interfaz. La transcripción sigue disponible como apoyo accesible y cambia el tipo de evidencia.

Toda unidad permanece en **Review** hasta comprobar lenguaje, objetivos, accesibilidad, condiciones de escucha y rúbricas. La fuente académica se registra como referencia; el texto y los reactivos son originales.

## Publicación editorial

Draft y Review son versiones privadas de edición. Validated exige un manuscrito Review de otro autor y evidencia registrada en los cuatro controles. Published exige ese mismo manuscrito validado, una revisión académica nueva, bancos suficientes, capítulos, rúbricas de Speaking y Writing, una grabación de lección y una grabación independiente cuando la evaluación tiene escucha. Antes de publicar se valida el vínculo curricular. Las tres unidades de referencia incluidas siguen en Review.

## Autoría modular y léxico inicial

Registra las unidades en el manifiesto de `index.html` y agrupa los bancos por función en el archivo de cada unidad. Las ampliaciones conservan los IDs de los reactivos existentes. Usa muestras diferenciadas para práctica y evaluación.

La colección opcional `lexicon` describe cada sentido, pronunciación, ejemplos, combinaciones, registro y referencias. Las tarjetas permiten estudiar en ambas direcciones. Distingue el reconocimiento en el diagnóstico de la recuperación en los repasos y admite variantes regionales justificadas.
