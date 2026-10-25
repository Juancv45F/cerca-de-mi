# Lugares reales: configuración y validación

## Probar esta entrega

1. Configurar en `.env` `EXPO_PUBLIC_SUPABASE_URL`, `EXPO_PUBLIC_SUPABASE_ANON_KEY` con una clave **sb_publishable_**, y `EXPO_PUBLIC_GOOGLE_MAPS_WEB_KEY`.
2. Reiniciar Expo si estaba abierto después de cambiar `.env`: detener con Ctrl+C y ejecutar `npm run web`.
3. En Inicio o Explorar, pulsar Usar mi ubicación y buscar. Aceptar el permiso del navegador o dispositivo. No se consulta ubicación automáticamente.
4. Elegir una categoría y abrir un resultado. Alternar Vista mapa para mostrar el mapa web y tocar un marcador para ver el detalle.
5. Mi perfil → Borrar ubicación y resultados elimina la ubicación y las consultas de la memoria de la app; el permiso se revoca desde el navegador o dispositivo.

Se devuelven hasta 20 lugares en 2 km; el texto filtra esos resultados, sin realizar nuevas consultas al escribir. Cambiar categoría o pulsar Actualizar resultados consulta el servidor. Las distancias son en línea recta. El orden recomendado aplica el ranking bayesiano a las **calificaciones de Google Maps**, mientras se implementan las reseñas propias. Un error del servicio se muestra explícitamente. No hay modo demostración ni resultados ficticios.

En Android están implementados lista y detalle reales, pero el mapa integrado está pendiente; se ofrece abrir Google Maps externamente. El navegador requiere HTTPS o localhost para solicitar ubicación. Para conectar el teléfono, seguir [Expo Go en Android](EXPO_GO_ANDROID.md).

## Servidor

La función `nearby-places` y las dos migraciones de `supabase/migrations/` se desplegaron en el proyecto Supabase conectado el 24 de octubre de 2026. No hay que pegar SQL ni desplegarlas otra vez en ese proyecto. El SQL del documento de planeación no se ha aplicado; perfiles y reseñas siguen pendientes. El acceso de usuarios utiliza [Clerk](AUTENTICACION.md).

Para reproducir en otro proyecto, aplicar ambas migraciones en orden, configurar el secreto `GOOGLE_PLACES_API_KEY` y desplegar `nearby-places` con Supabase. La configuración `verify_jwt = false` es intencional: `@supabase/server` verifica la clave publicable de cada solicitud, porque las claves `sb_publishable_` no son JWT. No se admite una llamada sin clave válida. El contador solo puede ejecutarse con `service_role`, desde la función.

`ALLOWED_ORIGINS` admite una lista separada por comas. Por defecto solo permite `http://localhost:8081` y `http://127.0.0.1:8081`. Antes de publicar se debe añadir el dominio HTTPS exacto y restringir la clave web al mismo sitio. CORS limita navegadores; el límite agregado de consultas también protege las llamadas desde otros clientes.

El contador admite **60 solicitudes a Places por día UTC y 12 por minuto**, compartidas por todos los usuarios. El detalle puede consumir una consulta si no está ya en la memoria de la app. El límite es conservador para desarrollo; al agotarse devuelve HTTP 429. Si el contador falla, no se llama a Google. No limita las cargas del mapa JavaScript: esa API utiliza otra clave y necesita sus propias cuotas en Google Cloud. Las consultas, incluidos los campos de calificación solicitados, pueden tener costo según el plan de Google; no se presupone gratuidad.

El secreto de Places no se entrega a la app. La función valida coordenadas, radio, categoría e identificadores y usa una máscara explícita de campos, sin fotos ni reseñas de Google. No escribe coordenadas ni contenido de Google en la base de datos ni en registros propios. Se conservan solo dos contadores agregados; pueden existir registros técnicos de los proveedores. Los resultados del cliente viven en memoria y se descartan tras cinco minutos de inactividad de la consulta; no se persisten en almacenamiento local.

El mapa usa marcadores avanzados con `DEMO_MAP_ID` para desarrollo. Antes de distribuir, configurar un ID propio de Google Maps. La atribución de Google y los proveedores debe permanecer visible. Los textos legales describen esta etapa, pero requieren datos del responsable y revisión antes de distribuir la beta.

## Verificación del 24 de octubre de 2026

- Estado de la función: HTTP 200 y secreto configurado, sin devolver su valor.
- Sin clave: HTTP 401. Coordenadas inválidas: HTTP 400. Origen no permitido: HTTP 403.
- Búsqueda de cafeterías desde un punto público de muestra en CDMX: HTTP 200, fuente `google`, 20 resultados. No se utilizó ubicación personal.
- Detalle de un resultado: HTTP 200 con datos reales. Solicitud mayor a 2 KB: HTTP 413.
- Permisos SQL: función ejecutable por `service_role`, sin permiso para `anon` ni `authenticated`; tabla privada con RLS.
- Los límites diarios y por minuto se comprobaron dentro de una transacción revertida, sin conservar cambios de prueba en los contadores.
- 34 pruebas automatizadas aprobadas, incluidos entradas inválidas, contrato de datos, enlaces inseguros, ranking, pérdida de conexión y límite de consultas.
- Exportación web y empaquetado Android/Hermes completados. El empaquetado Android no genera un APK.
- El asesor de seguridad solo informa `RLS Enabled No Policy` en la tabla privada del contador: es deliberado para denegar acceso directo a clientes. [Referencia del asesor](https://supabase.com/docs/guides/database/database-linter?lint=0008_rls_enabled_no_policy).
- Prueba visual del mapa y permiso en navegador real, Safari y Android: pendiente. Las exportaciones y pruebas de código no sustituyen esa validación.

## Referencias

- [Autenticación de Edge Functions](https://supabase.com/docs/guides/functions/auth).
- [Nearby Search (New)](https://developers.google.com/maps/documentation/places/web-service/nearby-search).
- [Atribución y almacenamiento de Places](https://developers.google.com/maps/documentation/places/web-service/policies).
- [Marcadores avanzados](https://developers.google.com/maps/documentation/javascript/advanced-markers/migration).
