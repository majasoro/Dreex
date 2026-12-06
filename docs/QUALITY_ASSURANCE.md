# Aseguramiento de calidad académica

| Estado | Criterio de aceptación |
| --- | --- |
| Draft | Autoría, objetivo y licencia identificados. Incompleto para uso con alumnos. |
| Review | Material coherente y utilizable como piloto con identificación visible. La revisión externa sigue abierta. |
| Validated | Revisión lingüística, pedagógica, técnica y editorial registrada. Descriptores, claves, variantes, distractores, rúbricas y accesibilidad comprobados. |
| Published | Registros de revisión completos, material de escucha con audio verificable, procedencia clara y versión estable. |

La revisión lingüística comprueba precisión, registro, coherencia del nivel y variantes aceptables. La pedagógica comprueba correspondencia entre objetivo y evidencia, transferencia y andamiaje. La técnica verifica grafo, separación entre bancos, pistas, almacenamiento, recuperación y accesibilidad. La editorial verifica licencia, procedencia, artefactos multimedia y publicación. Los registros de revisión deben identificar revisor, fecha y observaciones en la revisión del contenido. Las cinco unidades actuales permanecen en **Review**. No hay revisiones humanas independientes registradas.

Las pruebas automatizadas verifican consistencia del catálogo, ciclos, vínculos, duplicados exactos normalizados, claves, estados, reglas de fecha, incompatibilidad de versiones y navegación simulada. Quedan pendientes revisión lingüística externa, grabaciones, revisión de teclado y dispositivos, calibración y análisis de datos de aprendizaje reales.

## Verificación del motor 2.0

- `node --test` ejecuta pruebas unitarias y de integración, incluidos casos de historial, reintentos, suficiencia, evidencia por competencia, entregas, autorización y aislamiento.
- `node qa/browser.mjs` ejecuta controles en Brave o Chromium con un perfil efímero, servidor en loopback y datos de prueba independientes. La variable `DREEX_BROWSER` permite elegir el ejecutable. Comprueba navegación, teclado, foco y vista de 390 px. También registra una cuenta de prueba, verifica que su entrega escrita quede pendiente, la revisa con otra cuenta de administrador y vuelve al perfil del estudiante para comprobar la rúbrica y el estado de escritura.
- La revisión docente, validación de niveles, grabaciones académicas y pruebas con lectores de pantalla siguen siendo criterios externos. Consultar los resultados ejecutados en [STATUS.md](STATUS.md).

## Auditoría de seguridad

Las credenciales, los progresos y las entregas se mantienen fuera de los archivos públicos de la app. El servidor usa una lista de archivos servidos y nunca publica cuentas ni datos de revisión. Las rutas de audio comprueban dueño o rol. Las escrituras exigen el mismo origen; la autorización se comprueba después de procesar cuerpos asíncronos. El registro, recuperación y entregas tienen límites además del límite de inicio de sesión. Los mensajes de la cola se renderizan como texto.

La autenticación y los límites están diseñados para el servidor local. El inicio de sesión distingue una cuenta inexistente para conservar la migración desde modo estático. El progreso previo se mantiene ligado a navegador y origen; el administrador no obtiene acceso al almacenamiento de progreso. Para recuperación conserva una copia privada del directorio de datos del servidor y del perfil de navegador. Una instalación en red requiere HTTPS, verificación de correo y controles de operación revisados antes de exponerla.

## Cierre técnico de Alpha 0.5

Las pruebas cubren las transiciones con roles separados, el rechazo de publicar contenido cambiado o incompleto, el acceso privado al audio, la selección de revisión publicada, la consulta de evidencias anteriores y el rechazo de orígenes ajenos. La suite de navegador usa perfiles y cuentas desechables para verificar el catálogo publicado y productionWriting.

Se valida el proxy de Codespaces por simulación HTTP, incluidos origen exacto, cabeceras de reenvío y atributo Secure. No se inició un Codespace real. Las unidades existentes no se publicaron ni se declararon validadas académicamente.

El workflow comprueba el manifiesto y genera los informes de producción en dos formatos. Sus conteos distinguen reactivos independientes y otros bancos. Los defectos estructurales se reportan incluso si impiden cerrar el lote.
