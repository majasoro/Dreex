# Grafo de conocimientos

Cada nodo declara `id`, idioma, subnivel, competencia, descriptor observable, dificultad de 1 a 5, prerrequisitos, errores frecuentes con ID y fuentes de evidencia para dominio. Un ID identifica el concepto aun cuando cambie el título de la unidad. El contenido asocia cada unidad a un nodo por `knowledgeId`.

| ID | Evaluación focal |
| --- | --- |
| `en.existence.present` | Selección y uso de there is / there are en mensajes sencillos |
| `en.existence.past` | Selección y uso de there was / there were; depende de `en.existence.present` |
| `en.narration.interruption` | Identificación y uso de pasado continuo y simple en secuencias |
| `en.interaction.indirect-questions` | Elección y formulación de peticiones indirectas |
| `en.argumentation.concession` | Concesión, evidencia y recomendación en un caso controlado |

Los prerrequisitos señalan qué conocimiento revisar, no el nivel entero. Una respuesta diagnóstica suficiente permite intentar la evaluación sin pasar por el requisito usual de práctica. Ese acceso provisional conserva la obligación de aportar evidencias independientes y de retención. El validador comprueba IDs y descriptores duplicados, referencias y ciclos. La duplicidad conceptual entre descriptores redactados de manera diferente se revisa editorialmente.

## Auditoría al cierre de Alpha 0.5

El [índice generado](knowledge-graph-alpha.json) conserva 344 nodos, 334 entradas V1 y 194 fichas AVI. La regeneración rechaza IDs de vínculos inexistentes; los tests recorren las aristas y comprueban ciclos. Las relaciones explícitas de relativas, pasiva, cuantificación, tiempos y concesión tienen justificación registrada.

Se marcaron 10 conceptos amplios o compuestos y tres familias de posibles solapamientos (concesión, relativas y pasivas). Son candidatos de refinamiento, no fusiones automáticas. Hay 216 nodos cuya nivelación sigue pendiente. Diez nodos tienen una unidad del catálogo base vinculada y 334 aún no. El catálogo publicado puede añadir cobertura.

El motor consulta los prerrequisitos curriculares pertinentes. Si la unidad requerida existe pero falta evidencia, prioriza comprobarla. Si no existe una unidad, muestra la brecha como orientación y permite avanzar con la evaluación propia; no declara suficiente ese prerrequisito. [Marco MCER](https://www.coe.int/en/web/common-european-framework-reference-languages) · [AVI UNAM](https://avi.cuaed.unam.mx/practica-ingles.html)
