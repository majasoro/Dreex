# Estado de English Lab 2.0

Actualizado el 4 de diciembre de 2026.

La carpeta disponible no incluía `AGENTS.md`, la documentación citada ni el directorio `legacy/`. La especificación y el roadmap de este repositorio se redactaron como borradores provisionales. Los números de etapa se aplican a esos borradores. Falta contrastarlos con los documentos del proyecto citados en el encargo.

## Hito 0 · línea base y auditoría

- **Implementado.** Se conservó la aplicación activa y se recuperó un [HTML histórico autónomo](../legacy/index.html) a partir de la copia de trabajo de la primera extracción de estilos y scripts. Se creó la [instantánea del currículo V1](curriculum-v1.json) con 334 entradas rastreables y se documentaron funciones, límites y riesgos en la [auditoría](CURRICULUM_AUDIT.md).
- **Verificado.** La huella del archivo histórico, su JavaScript embebido, las 59 sesiones y los 12 reactivos pasan las comprobaciones. El temario coincide entre el HTML recuperado, el JSON y la aplicación. Se probó la lectura de avance anterior y el aislamiento de datos entre dos cuentas.
- **Pendiente.** Conciliar la línea base con el archivo `legacy` y las instrucciones originales cuando estén disponibles. La reconstrucción conserva las funciones de la primera versión, incluidas las opciones de respaldo históricas. La aplicación actual conserva la decisión posterior de retirar esos controles.
- **Paso siguiente.** Contrastar el temario con AVI, priorizar las brechas y comprobar el contrato de una unidad con un piloto. Este paso se ejecutó en el hito 1 provisional.

## Hito 1 · matriz, arquitectura y piloto

- **Implementado.** [Matriz con 194 fichas](AVI_CROSSWALK.md) y [datos estructurados](avi-crosswalk.json). Hay 130 temas en el inventario, 55 correspondencias parciales y 9 fichas sin entrada específica en la V1. Se [documentó la arquitectura](ARCHITECTURE.md) y se integró en **Grammar → A1** una unidad que cubre el uso impersonal de *it* y las invitaciones con *let’s*. Incluye teoría, un diálogo original, seis preguntas con explicación y una actividad abierta con modelo. Se guarda el último intento por perfil, unidad y revisión.
- **Verificado.** `node --test` pasa las cuatro pruebas. Las pruebas validan los totales por nivel, enlaces únicos y referencias internas de la matriz, además de la clave de respuestas y el rechazo de intentos incompletos. La simulación de navegador verificó navegación, registro, inicio y cierre de sesión, calendario personalizado, compatibilidad con avance anterior, corrección y recuperación del intento después de recargar. También verificó que una segunda cuenta no vea el intento de la primera.
- **Pendiente.** Probar en navegadores reales la interacción con teclado, el foco, los avisos de accesibilidad y los diseños móviles. Revisar por separado la disponibilidad de los destinos AVI y validar pedagógicamente las correspondencias parciales. La matriz mide presencia temática, no cobertura de habilidades. El piloto no es un diagnóstico de nivel.
- **Paso siguiente.** Conciliar el roadmap y producir el primer bloque completo A1, con lectura, escucha, interacción oral y escritura, criterios por actividad y pruebas de navegador. Priorizar adjetivos descriptivos y construcciones existenciales; revisar las restantes brechas al planificar los bloques de A2 a B2+.

Las instrucciones de arranque y verificación están en el [README](../README.md).

La teoría, los ejemplos y las actividades de estudio requieren una sesión activa. El catálogo de temas y la biblioteca siguen disponibles para visitantes.

## Motor pedagógico · primera fase

- **Auditoría.** Se revisó el árbol versionado de Dreex, su README, documentación, datos académicos, HTML histórico, código, licencia y cuatro pruebas iniciales. La rama local `feat/pedagogical-engine` se creó desde `main` en `05277e5`. No se encontró `AGENTS.md` en el árbol de trabajo ni en los directorios ascendentes examinados.
- **Entregado.** Cinco unidades originales en Review para A1.1, A1.2, A2.1, B1.1 y B2.2. El grafo valida IDs, referencias y ciclos. Hay diagnóstico, teoría, práctica con ayudas, dos formas de evaluación, transferencia, entrega abierta con rúbrica y repaso programado. La academia usa el diseño y las cuentas existentes. El historial tiene su propio registro por perfil y el calendario muestra los repasos.
- **Verificado.** Las nueve pruebas de Node pasan y cubren el catálogo, formatos, grafo, navegación simulada, persistencia por cuenta, historial, avance sin equiparar la V1 a dominio y el ciclo completo hasta retención y reintento. Consulta el README para reproducirlas.
- **Pendiente.** Revisión académica independiente, audio grabado, validación visual y de accesibilidad en dispositivos (Brave headless no produjo una comprobación válida), moderación humana de producción y calibración. Continúa pendiente la producción de los ocho subniveles completos, evaluaciones agregadas y simulacros.


## Administración local

El servidor Node habilita sesiones por correo y contraseña y reserva el panel de gestión al rol administrador. Permite consultar, suspender y reactivar cuentas de estudiantes. La compatibilidad de origen conserva el avance y el plan locales. Las cuentas de navegador anteriores se incorporan al servidor al iniciar sesión. La contraseña inicial de la primera cuenta administradora se materializa fuera del repositorio.

## Motor 2.0 · recuperación, evidencias y planificación

La rama de trabajo es `feat/pedagogical-engine`. Los reintentos de evaluación y transferencia abren variantes adicionales tras una práctica correctiva. Se conservan los intentos previos y se aplica un intervalo antes de reutilizar un reactivo. El perfil distingue evidencia por competencia, y una entrega pendiente no acredita producción. El progreso muestra el dominio histórico, el refuerzo reciente y las fechas de repaso. El prerrequisito del pasado existencial se puede comprobar mediante una prueba del conocimiento previo. El catálogo de diez unidades continúa en Review.

Se ejecutaron siete pruebas del motor para ciclos de recuperación, fechas, suficiencia, referencias, formatos, persistencia y producción pendiente. La verificación de los siguientes EPICS se registra por separado cuando concluya.

## Motor 2.0 · evaluación humana, seguridad y navegador

- **Implementado.** Las diez unidades de referencia cubren los ocho subniveles. Todas siguen en Review. El panel permite valorar entregas escritas y grabaciones con criterios por tarea, revisor autenticado, fecha y retroalimentación. Las entregas anteriores guardadas en el navegador se pueden enviar desde su historial. Las grabaciones están disponibles para su autor y para el administrador.
- **Seguridad.** Se conservaron el servidor local, las cuentas, la suspensión y la recuperación. Se añadieron límites a registro, recuperación y entregas, validación de formatos y tamaño de audio, y autorización por dueño o rol. El panel muestra contenido de usuarios como texto. El almacenamiento privado no se incluye en Git.
- **Verificado.** `node --test` pasó 14 pruebas. Incluyen recuperación tras fallos repetidos, suficiencia sin unidad disponible, presupuesto de producción oral y escrita, retención y fechas, migración, aislamiento y revisión humana autorizada. La prueba HTTP también comprobó respuestas 429 al superar los límites de registro y recuperación. `node qa/browser.mjs` pasó en Brave headless: registro y navegación, envío mediante teclado, foco en el resultado, cierre del menú con Escape y vista de 390 px sin desbordamiento horizontal. También se comprobó de punta a punta el envío escrito del estudiante, la valoración en Administración y la aparición de la rúbrica y del estado de escritura en la sesión del estudiante. `git diff --check` no reportó problemas.
- **Pendiente.** Revisión docente independiente, calibración de los mínimos, producción de audio académico, evaluación con lectores de pantalla y verificación adicional en otros navegadores y dispositivos. Los porcentajes no son estimaciones MCER. Los bancos son finitos y su reutilización solo se habilita tras el intervalo. No se ha iniciado la producción masiva de 200 unidades.

## Conclusión de Alpha 0.5

Base auditada: `62401bc` de `feat/pedagogical-engine`. Ya estaban el editor, el almacén de Studio, la estructura de capítulos y las tres unidades; faltaba conectar sus rutas, publicar de forma controlada y aplicar los mínimos del motor.

- **Studio y catálogo.** Conexión HTTP con autorización, validación independiente por rol, publicación inalterada, edición versionada, audio privado y acceso al catálogo publicado. Se conservan las evidencias de revisiones anteriores.
- **Grafo y dominio.** 344 nodos trazables, 10 vinculados a unidades base, 334 pendientes de unidad y 216 pendientes de nivelación. Los prerrequisitos sin unidad son orientativos. La política distingue las fases, las habilidades, el histórico y el riesgo de olvido.
- **Producción y unidades.** Reentrega y evaluación enlazadas, recomendaciones de corrección, pruebas de productionWriting y tres unidades con estímulos independientes y estado Review.
- **Verificado.** `node --test` pasó 19 pruebas. Brave confirmó navegación, teclado, menú a 390 px, Studio, revisión humana, productionWriting y activación de una publicación de prueba con historial anterior visible. Se verificó el proxy simulado de Codespaces y la cookie segura.
- **Pendiente.** Validación académica independiente, grabaciones para las tres unidades, asignación de niveles pendientes y un Codespace real. No se inició la producción masiva.

## Alpha 0.6 · primer lote en Review

Se trazaron las 200 unidades del plan contra un grafo de 344 nodos. 195 tienen al menos un vínculo principal, 12 tienen vínculos secundarios y 147 carecen de ambos. La pronunciación de -ed se introduce en A1.2 y se consolida en A2. Cinco unidades nuevas en Review incorporan 30 prácticas, 35 reactivos en las formas de evaluación y reintento, y cinco tareas de cada habilidad. La prueba histórica de prerrequisitos requiere aislar el escenario sin la nueva unidad de pronombres. El siguiente lote queda pendiente de completar bancos y verificar el primero.

Se ajustaron las pruebas de tamaño del catálogo y del prerrequisito orientativo. Resultado final local: 19 de 21 pruebas pasaron y dos quedaron bloqueadas por ENOSPC al crear directorios temporales para Administración y el proxy. Brave también quedó bloqueado al crear su perfil. La prueba nueva enlaza las cinco unidades con sus objetivos y bancos del plan. La revisión independiente y la ampliación de bancos siguen pendientes.

## Alpha 0.6 · continuación de A1.1

- **Primer lote.** Las cinco unidades en Review tienen 15 ejemplos contextualizados, 20 prácticas y 10 reactivos distribuidos entre la evaluación ordinaria y la alternativa. Cada una conserva además dos reactivos de recuperación para evaluación y amplía el refuerzo y el repaso. Continúan las cuatro habilidades y el audio de práctica identificado como sintético.
- **Segundo lote.** Se incorporaron posesivos adjetivales, posesivo con apóstrofo y adverbios de frecuencia. Present Simple amplió su teoría y sus bancos. Servicios del barrio amplió su explicación y añadió una tarea escrita con rúbrica. Se mantuvieron los IDs de unidad, las revisiones anteriores y la tarea histórica del piloto de servicios. Las cinco plazas tienen contenido en Review. Queda ampliar sus bancos y añadir una tarea oral específica a Servicios del barrio.
- **Grafo y automatización.** El grafo conserva 344 nodos y 143 siguen sin vínculo planificado. La matriz mantiene sus referencias V1 y AVI. GitHub Actions agrega el informe académico con cobertura, conteos y resultados de pruebas como artefacto. Esta versión del flujo se comprobó con la generación local del informe.
- **Verificación local.** Las 22 pruebas automatizadas pasaron. Brave comprobó la navegación a posesivos y la práctica ampliada de pronombres junto con los recorridos existentes. El catálogo estático contiene 21 unidades, 11 de ellas de A1.1. Los criterios de publicación y la revisión independiente se mantienen.
- **Pendiente.** Completar los bancos del segundo lote y revisarlos antes de abrir los lotes tercero y cuarto. La evaluación acumulativa de A1.1 sigue pendiente.

## Alpha 0.6 · producción modular

- El catálogo se separó por idioma y subnivel. El refactor aislado produjo el mismo JSON de catálogo que el commit anterior. Los 21 registros, los IDs y las revisiones se conservaron.
- Las primeras cinco unidades ganaron diez reactivos independientes de comprensión con estímulos originales propios. Posesivos adjetivales, posesivo con apóstrofo, Present Simple y frecuencia alcanzaron 20 prácticas y 10 reactivos independientes cada una. Servicios del barrio recibió una tarea oral separada. Sus bancos siguen por ampliar.
- El catálogo cuenta 11 plazas A1.1 vinculadas, 184 prácticas y 105 reactivos independientes. El grafo mantiene 344 nodos y 139 sin vínculo curricular. El informe automatizado permite verificar los conteos en JSON y Markdown.
- El piloto de léxico contiene dos entradas, tarjetas bidireccionales y recuperación activa en el repaso de la unidad. La velocidad de escucha es ajustable. Consultar la transcripción sigue excluyendo la evidencia de escucha.
- Las 21 unidades continúan en Review. Siguen pendientes las plazas restantes, la evaluación acumulativa, la ampliación de actividades de pronunciación e interacción y la revisión académica independiente.

Verificación local de este bloque. Pasaron las 24 pruebas de Node y el recorrido de Brave. Se comprobaron también la recepción de la tarea oral de Servicios del barrio, la protección del audio, la separación de estímulos y el selector de velocidad. La generación local de ambos formatos del informe terminó sin incidencias estructurales.
