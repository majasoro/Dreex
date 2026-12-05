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
