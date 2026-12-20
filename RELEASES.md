# Releases y estado del proyecto

Notas personales para no perder el hilo. Actualizar al terminar o empezar algo.

Última actualización: 2026-12-12

## En progreso

### Body parser (`src/default/middleware/body.middleware.ts`)

Hecho:
- `readBody` lee el stream del request (`data` / `end` / `error`) y lo convierte en Promise.
- `BodyParseDefault` espera el body, lo parsea y lo deja en `req.body`.
- Tipos: genérico `B` y campo `body` en `abstract_req.ts` y `interfaces/custom-request.ts`.
- Se diferencia un JSON inválido de un body `null` válido.
- Compila (`tsc --noEmit`).

Falta:
- [ ] Propagar errores con `next(error)` cuando el JSON es inválido (hoy el middleware hace `return` y la petición podría quedar colgada). Debe responder 400.
- [ ] Decidir el parseo según `Content-Type` (`contentTypeParser` está vacío, `parse-header.helper.ts` está en blanco).
  - `application/json` y `application/*+json` -> `JSON.parse`
  - `text/plain` -> string
  - otro tipo -> 415, o no parsear
- [ ] Límite de tamaño del body en `readBody` (413). Comprobar `Content-Length` y contar bytes reales mientras llegan los chunks.
- [ ] Capturar el rechazo de `readBody` dentro del middleware.
- [ ] Rechazar `Content-Encoding` distinto de vacío o `identity` hasta soportar descompresión.
- [ ] Registrar `BodyParseDefault` para que se ejecute (hoy no se usa en ningún sitio).
- [ ] Ampliar el tipo de `B`: hoy es `Record<any, any>`, que no admite `string`, `number` ni arrays.

## Resuelto

- Agrupar métodos HTTP bajo el mismo path (antes en el TODO del readme). `add_path_abstract.ts` reutiliza el mapa de métodos en rutas estáticas y compara `RegExp.source` en las dinámicas.
  - Sin verificar: qué pasa al registrar el mismo path y método dos veces (reemplaza o lanza error).
  - Sin verificar: no hay test de regresión para `GET` y `POST` en el mismo path.
- Query params disponibles en `req.query`.
- Middlewares globales y por ruta.
- Router con rutas dinámicas tipadas (`/<int:id>`).
- Se quitó un `console.log` de depuración en `router.manager.ts`.

## Pendiente (ideas, sin empezar)

- Test de regresión para métodos sobre el mismo path.
- Router con radix tree (nota en `router.manager.ts`: hoy es O(1) promedio, con radix sería O(k)).
- Multipart (`multipart/form-data`) y `application/x-www-form-urlencoded`.
- Revisar `readme.md`: se borraron las notas del TODO y quedó el título vacío.
- Revisar el paquete: `package.json` dice `"main": "dist/index.js"` pero el script `start` ejecuta `dist/run.js`.

## Referencias

- Express body-parser: https://expressjs.com/en/resources/middleware/body-parser/
- Fastify Content-Type Parser: https://fastify.dev/docs/v5.5.x/Reference/ContentTypeParser/
- Códigos de estado: JSON mal formado 400, body demasiado grande 413, `Content-Type` no soportado 415.
