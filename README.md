# English Lab 2.0

Este repositorio mantiene la aplicación local Dreex English Lab e incorpora el primer piloto interactivo de English Lab 2.0. La interfaz existente ofrece temario, guías, biblioteca, cuenta, plan, calendario, cuestionario y registro de errores.

## Ejecutar en local

Usa Python 3 para servir la carpeta desde la terminal. No hay que instalar paquetes.

```sh
python3 -m http.server 8000
```

Abre [la aplicación](http://localhost:8000/). Crea una cuenta desde la portada o usa la biblioteca y el temario como visitante. Inicia sesión para acceder a la teoría y las actividades. Para probar el piloto, entra a **Grammar → A1 → Hablar del tiempo y proponer un plan**, responde las seis preguntas y pulsa **Comprobar respuestas**. El último intento aparece al volver a abrir la unidad.

Usa siempre el mismo navegador, perfil y origen. Por ejemplo, `http://localhost:8000` y `http://127.0.0.1:8000` mantienen datos distintos. La app guarda cuenta y progreso en el navegador y la sesión en la pestaña. La biblioteca enlaza a recursos externos y el ejercicio de escucha de la V1 usa una voz en inglés del dispositivo cuando está disponible.

El [HTML original reconstruido](legacy/index.html) es una referencia histórica autónoma. Ábrelo con un perfil de navegador aparte si vas a hacer cambios de prueba. Si se sirve desde el mismo origen, comparte la clave de progreso del visitante con la app actual.

## Restablecer la contraseña

En **Mi cuenta y plan**, genera un código de recuperación y guárdalo en un lugar seguro. Si pierdes la contraseña, selecciona **Olvidé mi contraseña** en la pantalla de acceso y usa el código desde el mismo navegador y origen. El código se consume al guardar la nueva contraseña. Si generas otro, el anterior deja de funcionar.

## Verificar

Con Node.js 22 o posterior, ejecuta:

```sh
node --test
```

Las pruebas verifican la matriz, el currículo, la corrección del piloto y los flujos de aplicación con interfaces de navegador simuladas.

## Documentación

- [Estado de los hitos](docs/STATUS.md)
- [Alcance provisional](docs/PRODUCT_SPEC.md)
- [Roadmap provisional](docs/ROADMAP.md)
- [Auditoría técnica y curricular](docs/CURRICULUM_AUDIT.md)
- [Matriz AVI](docs/AVI_CROSSWALK.md)
- [Arquitectura y evolución de datos](docs/ARCHITECTURE.md)
