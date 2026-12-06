# English Lab 2.0

Este repositorio mantiene la aplicación local Dreex English Lab e incorpora el motor pedagógico piloto de English Lab 2.0. La interfaz existente ofrece temario, guías, biblioteca, cuenta, plan, calendario, cuestionario y registro de errores.

## Ejecutar en local

Usa Node.js 22 o posterior. El servidor de Dreex habilita las cuentas administradas por correo y contraseña y escucha solo en la computadora local.

```sh
node server/http.mjs
```

Para crear la primera cuenta administradora en una instalación nueva, ejecuta `node server/create-admin.mjs correo@ejemplo.com`. El comando escribe la contraseña inicial en `admin-inicial.txt` dentro del directorio privado de Dreex. En macOS ese directorio es `~/Library/Application Support/Dreex`. La pantalla **Administración** permite buscar, suspender y reactivar cuentas de estudiantes. La suspensión invalida las sesiones del servidor y conserva el progreso.

Abre [la aplicación](http://localhost:8000/). Crea una cuenta desde la portada o usa la biblioteca y el temario como visitante. Inicia sesión para acceder a la teoría y las actividades. En el menú **Academia piloto**, abre una unidad, completa el diagnóstico, revisa la teoría y continúa con práctica, evaluación y aplicación. Haz los repasos cuando se habiliten en el calendario. La unidad interactiva histórica sigue en **Grammar → A1**.

Usa siempre el mismo navegador, perfil y origen. Por ejemplo, `http://localhost:8000` y `http://127.0.0.1:8000` mantienen datos de estudio distintos. Las cuentas administradas viven en el servidor local y su sesión expira al reiniciarlo. El plan, las notas y el avance siguen en el navegador. Al iniciar sesión con una cuenta antigua en el mismo origen, el servidor crea la cuenta tras comprobar su contraseña local y conserva su progreso. Las cuentas antiguas aparecen en el panel después de ese paso. El modo estático sigue disponible para la experiencia histórica. El inicio de sesión usa el correo como identificador, sin enviar mensajes de verificación. La biblioteca enlaza a recursos externos y el ejercicio de escucha usa una voz en inglés del dispositivo cuando está disponible.

El [HTML original reconstruido](legacy/index.html) es una referencia histórica autónoma. Ábrelo con un perfil de navegador aparte si vas a hacer cambios de prueba. Si se sirve desde el mismo origen, comparte la clave de progreso del visitante con la app actual.

## Restablecer la contraseña

En **Mi cuenta y plan**, genera un código de recuperación y guárdalo en un lugar seguro. Si pierdes la contraseña, selecciona **Olvidé mi contraseña** en la pantalla de acceso y usa el código desde el mismo navegador y origen. El código se consume al guardar la nueva contraseña. Si generas otro, el anterior deja de funcionar.

## Verificar

Con Node.js 22 o posterior, ejecuta:

```sh
node --test
```

Las pruebas verifican la matriz, los currículos histórico y piloto, el motor de ejercicios y el ciclo de diagnóstico a retención. La prueba de integración navega por la interfaz con un navegador simulado.

## Documentación

- [Estado de los hitos](docs/STATUS.md)
- [Alcance provisional](docs/PRODUCT_SPEC.md)
- [Roadmap provisional](docs/ROADMAP.md)
- [Auditoría técnica y curricular](docs/CURRICULUM_AUDIT.md)
- [Matriz AVI](docs/AVI_CROSSWALK.md)
- [Arquitectura y evolución de datos](docs/ARCHITECTURE.md)

- [Pedagogía y referencias](docs/PEDAGOGY.md)
- [Currículo y objetivos de producción](docs/CURRICULUM.md)
- [Grafo de conocimientos](docs/KNOWLEDGE_GRAPH.md)
- [Estándar de contenido](docs/CONTENT_STANDARD.md)
- [Estándar de evaluación](docs/ASSESSMENT_STANDARD.md)
- [Aseguramiento de calidad](docs/QUALITY_ASSURANCE.md)

## Motor pedagógico 2.0

La **Academia piloto** tiene diez unidades. Si agotas las formas iniciales de evaluación o transferencia, abre **Práctica correctiva** para volver a intentarlo. El calendario distingue las próximas fechas, los repasos vencidos y el refuerzo. Con el servidor local, las tareas abiertas pueden enviarse desde la academia y revisarse en **Administración → Entregas para revisión**. La tarea oral admite una grabación WAV, WebM, M4A u Ogg de hasta 1 MB.

Para verificar teclado y móvil en un navegador real ejecuta `node qa/browser.mjs`. Usa Brave de forma predeterminada en macOS o indica el ejecutable de un navegador Chromium con `DREEX_BROWSER`. La prueba crea su propio servidor, cuentas y perfil de navegador temporales.

## Academic Studio y conclusión de Alpha 0.5

En **Administración → Academic Studio** edita capítulos, bancos, rúbricas, referencias y transcripciones. Adjunta grabaciones por separado para la unidad y su evaluación. Las versiones Draft y Review quedan fuera del catálogo. Para publicar se requiere una revisión académica nueva, evidencia de los cuatro controles y una aprobación de una cuenta revisora distinta del autor. El administrador publica el manuscrito validado sin editarlo. El aula conserva las evidencias de las revisiones anteriores.

Para habilitar un revisor, la persona designada debe tener una cuenta de estudiante activa en el servidor. Desde la terminal del servidor, ejecuta `node server/grant-reviewer.mjs correo-del-revisor@example.com`. Su sesión anterior se invalida y al volver a entrar tendrá acceso a Academic Studio con permisos de revisión. Los datos y grabaciones se guardan fuera del repositorio.

## GitHub Codespaces

1. Crea o reconstruye el Codespace desde la rama del proyecto para cargar [.devcontainer/devcontainer.json](.devcontainer/devcontainer.json). El contenedor usa Node.js 22 y reenvía el puerto 8000.
2. Ejecuta `node server/http.mjs`. En **Ports**, verifica que el puerto 8000 indique **Private** y abre la URL HTTPS reenviada. GitHub reenvía los puertos como privados de forma predeterminada. El servidor valida el nombre exacto del Codespace, el puerto y el origen, y usa cookies seguras en el acceso HTTPS. [Puertos en Codespaces](https://docs.github.com/en/codespaces/developing-in-a-codespace/forwarding-ports-in-your-codespace) · [Visibilidad y seguridad](https://docs.github.com/en/codespaces/reference/security-in-github-codespaces)
3. Usa el flujo normal para crear una cuenta de estudiante. Si el almacén privado de ese entorno es nuevo, crea su primer administrador con la herramienta de administración descrita arriba. Las cuentas del servidor local y el almacenamiento del navegador no se trasladan automáticamente a otro origen.

En localhost, ejecuta el mismo comando y abre `http://localhost:8000`. Para verificar usa `node --test` y `node qa/browser.mjs`. La suite simula el proxy de Codespaces en localhost; el despliegue real en GitHub sigue pendiente de una prueba en un Codespace.

## Producción académica

Consulta la [arquitectura del catálogo](docs/ARCHITECTURE.md), la [cobertura](docs/ACADEMIC_COVERAGE.md) y el [backlog](docs/PRODUCTION_BACKLOG.md). Genera el informe local con `node scripts/academic-report.mjs`. Para Markdown, ejecuta `node scripts/academic-report.mjs reports --markdown`.
