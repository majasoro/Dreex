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
