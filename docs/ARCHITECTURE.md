# Arquitectura de English Lab 2.0

## Arquitectura que ya ejecuta el navegador

```text
index.html + styles.css
        │
        ├── app.js                    navegación, pantallas y adaptador de progreso
        ├── course-data.js + lessons.js  inventario y guías existentes
        ├── local-accounts.js          cuenta, verificador y sesión local
        ├── study-plan.js              fechas, duración y rutina
        └── academy/
            ├── catalog.js            contenido original con IDs estables
            └── assessment.js         validación y corrección de preguntas cerradas
```

El catálogo declara unidades y preguntas. El corrector recibe una unidad y sus elecciones y devuelve resultados sin acceder al DOM ni al almacenamiento. La interfaz muestra el resultado y guarda la revisión y las elecciones por ID de pregunta del último intento en `academyAttempts`, dentro del registro de progreso del perfil.

## Datos y compatibilidad

El visitante sigue usando `english-lab-b2-2026-v1`. Cada cuenta sigue usando `english-lab-b2-2026-v1:account:<correo>`. La lectura incorpora `academyAttempts` vacío a registros anteriores y conserva notas, días, plan, errores, evaluaciones y progreso por tema. El archivo histórico comparte la clave de visitante cuando se sirve en el mismo origen.

El inventario V1 usa claves posicionales como `grammar-A1-0`. Conserva el orden histórico mientras existan esos identificadores. Para cada nueva unidad y pregunta usa un ID semántico permanente. Si cambia el significado de una pregunta o el orden de sus opciones, incrementa la revisión de la unidad. La vista restaura intentos de su misma revisión. El piloto guarda la última entrega y no ofrece historial.

## Evolución propuesta

1. Separar las vistas y sus eventos por dominio cuando el siguiente bloque incorpore varias unidades.
2. Extraer un repositorio de progreso y migraciones. Conservar historial por ID de unidad y revisión, resultados por habilidad y evidencias de producción.
3. Mantener catálogos y esquemas independientes de la interfaz para ampliar niveles y formatos. Al introducir audio grabado o archivos de usuario, evaluar IndexedDB y cuotas antes de incorporarlos.
4. Si se adopta sincronización entre dispositivos, usar autenticación y autorización de servidor y migración explícita desde cada origen local. La sesión local actual sirve para separar perfiles en un navegador y puede administrarse desde sus herramientas.

## Motor pedagógico de primera fase

`academy/pedagogy/content.js` declara esquema, currículo, grafo y fuentes. `validation.js` comprueba su integridad. `exercises.js` corrige formatos sin acceso a almacenamiento ni DOM. `engine.js` deriva estados, comprueba elegibilidad, agenda repasos y recomienda contenidos. `storage.js` adapta el historial versionado a almacenamiento local. `view.js` presenta catálogo, unidades, formularios e historial. `app.js` conecta eventos y sesión con el motor y añade los repasos al calendario existente.

Cada perfil usa un registro nuevo `dreex:learning:v1:<correo>`. La apertura inicial crea en memoria un historial vacío. Los datos anteriores siguen disponibles por sus vías actuales; ninguna casilla ni respuesta de V1 se convierte automáticamente en evidencia de dominio. Una versión incompatible se conserva en almacenamiento y el acceso a su historial se detiene. El piloto usa fecha civil local y no necesita backend.

## Motor 2.0 y revisión humana

El historial local `dreex:learning:v1:<correo>` conserva su clave y registros originales. Los nuevos eventos añaden ID, ayudas, dimensión por respuesta e ID de entrega cuando corresponde. La lectura acepta registros antiguos y rechaza historiales nuevos con IDs repetidos o secuencia inválida sin sobrescribirlos. La estimación de tiempo usa la duración editorial de cada actividad registrada.

`server/reviews.mjs` valida la tarea, revisión y rúbrica contra el catálogo del servidor. Las entregas se guardan con permisos privados en `reviews.json`, en el mismo directorio de datos que las cuentas. La API recibe texto o una grabación optativa según el tipo de tarea. El dueño consulta sus valoraciones. Solo el administrador puede ver la cola, escuchar entregas autorizadas y registrar criterios bajo su identidad. No puede evaluarse a sí mismo. El navegador conserva la referencia de la entrega y lee la valoración cuando se vuelve a abrir la academia. El historial de entrenamiento y los datos anteriores permanecen en el origen del navegador.

El servidor sigue limitado a loopback, con cookies HttpOnly y SameSite, comprobación de origen en escrituras, autorización por rol, suspensión por versión de sesión y PBKDF2 con sal. El panel usa nodos de texto para datos de usuarios. Se limitaron registro, recuperación y entregas. Las grabaciones tienen límite de 1 MB y se contrastan con su tipo de archivo antes de almacenar.

## Catálogo publicado y límites de confianza

Studio registra autor, revisor independiente, evidencia de cada control y versiones privadas. `Published` solo se emite desde una versión `Validated` sin cambios de contenido. El catálogo autenticado elige la última publicación por unidad e incluye las publicaciones anteriores para consultar historial. Las revisiones siguen resolviendo la rúbrica exacta de la revisión entregada. El audio de edición requiere sesión editorial; el audio del aula necesita una sesión y un recurso de una versión publicada.

La vista combina las publicaciones del servidor con el catálogo histórico y el grafo curricular. La política de dominio se aplica por fase y habilidad y sigue leyendo eventos existentes. Las nuevas reevaluaciones reutilizan el banco alternativo con su intervalo, conservando los reactivos e identificadores de la evidencia previa.

En localhost el servidor escucha en loopback. En Codespaces escucha en el contenedor y acepta el origen HTTPS predefinido. `server/origin.mjs` limita el host y los encabezados de reenvío al Codespace exacto en el puerto 8000. El origen se comprueba en escrituras, las cookies HTTPS llevan `Secure` y se mantienen `HttpOnly` y `SameSite=Strict`. La prueba de proxy local no equivale a un despliegue real.

## Módulos académicos

Los módulos nuevos viven en `academy/content/<idioma>/<nivel>/<subnivel>/<unidad>.js`. Cada archivo registra una unidad y agrupa sus capítulos, estímulos, bancos y rúbricas. Las funciones compartidas en `academy/pedagogy/alpha-content.js` conservan el contrato de autoría y el esquema que consumen el motor y Studio.

El orden de carga se declara en `index.html`. `academy/catalog-sources.cjs` usa ese mismo manifiesto para el servidor, el generador del grafo, los informes y las pruebas. Node sirve exclusivamente las rutas de unidades declaradas. Las publicaciones y los datos personales se gestionan en los almacenes existentes.
