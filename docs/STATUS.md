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
