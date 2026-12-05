# Auditoría de la línea base

## Procedencia

En la carpeta entregada estaban `index.html`, `styles.css`, `app.js`, los datos y guías de la V1, los módulos de cuenta y plan y las imágenes de biblioteca. No estaban `AGENTS.md`, `docs/` ni un directorio `legacy/`. El HTML de [legacy/index.html](../legacy/index.html) se reconstruyó a partir de los tres archivos de la primera extracción de CSS/JS de este trabajo. Se volvieron a insertar ambos bloques en sus ubicaciones anteriores y se guardó el resultado como documento autónomo. La suma SHA-256 es `55360c3b85a206c1c715f08fe468bb89dcbb5596753ed5121dca455b97341984`. No hay una copia entregada por separado con la cual comparar el hash.

## Auditoría funcional

| Área | Existente | Límite actual |
| --- | --- | --- |
| Navegación | Portada, cuatro pantallas tras iniciar sesión, diez módulos, biblioteca y cuaderno | Enrutamiento interno y vistas con plantillas de texto en un archivo |
| Temario | Búsqueda, filtro de estado, niveles gramaticales y casillas por tema | Las casillas representan autoevaluación. Las claves posicionales hacen que reordenar el inventario afecte datos antiguos. |
| Plan | 59 sesiones, horarios ajustables, notas y completado | La rutina escala minutos y calendario; no reajusta los objetivos por desempeño. |
| Diagnóstico | 12 preguntas de idioma con retroalimentación y registro manual de puntuaciones | La puntuación disponible no estima de forma validada un nivel MCER ni mide las cuatro habilidades. |
| Escucha y producción | Una transcripción para escucha con voz local cuando existe; consignas y modelos para lectura, oralidad y escritura | Faltan audios variados, entregables de producción y rúbricas por tarea. |
| Cuenta y avance | Verificador PBKDF2 con sal, progreso por cuenta, sesión por pestaña y datos antiguos del visitante | Los datos quedan asociados al navegador y origen. El acceso local no sustituye la autorización de servidor. |
| Biblioteca | 17 recursos y 7 libros | Material externo abre fuera de la app y requiere conexión. |

## Inventario académico

La V1 contiene 334 entradas rastreables. Gramática aporta 118 (24 A1, 28 A2, 30 B1 y 36 B2). El resto se reparte entre vocabulario, verbos compuestos, colocaciones, modismos, funciones, pronunciación, comprensión y producción, conectores y formación de palabras. Aparte hay 16 guías con 32 consignas abiertas, 59 sesiones y 12 reactivos del mini diagnóstico. [Instantánea del inventario](curriculum-v1.json)

Las guías introductorias explican temas representativos. No hay una lección evaluable por cada entrada del inventario. Las guías de habilidades no forman series completas escalonadas por nivel.

## Correspondencia con AVI y faltantes

Se compararon las 194 fichas indexadas con las entradas de la V1. Se identificaron 130 temas presentes, 55 correspondencias parciales y 9 fichas sin entrada dedicada. Algunos temas aparecen más de una vez en AVI. Los nueve faltantes representan seis temas distintos:

| Tema ausente en el inventario V1 | Acción prevista |
| --- | --- |
| Adjetivos descriptivos (cuatro fichas) | Enseñar posición atributiva y predicativa, descripción y selección de adjetivo según la situación. |
| It impersonal | Cubierto por el piloto A1 con hora, clima y distancia. |
| Invitaciones con let’s | Cubierto por el piloto A1 con propuestas afirmativas y negativas. |
| Construcciones existenciales en pasado | Practicar there was y there were en descripciones, preguntas y negaciones. |
| Verbos de creencia y conocimiento | Practicar think, know y believe con contexto y contraste entre usos. |
| Acuerdo con so, neither y nor | Practicar respuesta afirmativa y negativa con selección del auxiliar. |

Los 55 parciales requieren, entre otros, mejor cobertura de marcadores temporales, contraste de tiempos y modales, pasivas específicas y estilo indirecto. [Matriz detallada con enlaces](AVI_CROSSWALK.md)

## Referencias y criterio para las siguientes unidades

- AVI ofrece práctica pública por A1− a B2+. Sus fichas guían la comparación temática y su organización inspira la secuencia de teoría, comprensión y producción. Los materiales de la academia se redactan de forma original. [AVI UNAM](https://avi.cuaed.unam.mx/practica-ingles.html)
- El MCER aporta descriptores por actividad comunicativa. Para la siguiente secuencia hay que definir evidencias distintas de recepción, producción, interacción y mediación, además de la competencia lingüística. [Consejo de Europa, volumen complementario](https://www.coe.int/en/web/education/-/common-european-framework-of-reference-for-languages-learning-teaching-assessment-14)
- Cambridge English ofrece un modelo para distinguir comprensión, producción y uso del inglés. Su formato y escalas sirven para diseñar prácticas de tipo examen y revisar rúbricas, sin asignar equivalencia o certificación. [B2 First](https://www.cambridgeenglish.org/exams-and-tests/qualifications/first/format/)
- British Council sirve de referencia para contextualizar la gramática y diseñar progresión por habilidad. [Guía B2](https://learnenglish.britishcouncil.org/english-levels/improve-your-english-level/how-get-your-english-b2-level)
- Oxford orienta la selección de léxico por nivel y utilidad. Usa sus listas como referencia editorial para escoger sentidos y construir ejemplos propios. [Oxford 3000 y 5000](https://www.oxfordlearnersdictionaries.com/about/wordlists/oxford3000-5000)
