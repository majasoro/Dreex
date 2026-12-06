# Cobertura académica

El [plan curricular](curriculum-plan.tsv) registra objetivos principales y secundarios. El [grafo](KNOWLEDGE_GRAPH.md) conserva los identificadores del inventario V1 y la trazabilidad con [AVI UNAM](AVI_CROSSWALK.md).

El informe se genera con `node scripts/academic-report.mjs` en JSON o `node scripts/academic-report.mjs reports --markdown` en Markdown. La columna Vinculadas cuenta las unidades que coinciden con una plaza por subnivel y conocimiento principal. Los pilotos de otro alcance se conservan. Estar en el catálogo, pasar QA y contar con validación docente son estados distintos.

Los bancos independientes suman solo `assessment` y `assessmentAlternate`. El diagnóstico, los reintentos, la transferencia y los repasos tienen conteos propios. La evidencia de audio requiere haber completado la reproducción. Consultar la transcripción durante el intento impide clasificarlo como escucha.
