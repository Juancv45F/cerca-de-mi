# Perfiles, reseñas y mapa Android

Las funciones se incorporaron en 0.2.0, código Android 2. Ese APK presentó un cierre nativo al arrancar, reproducido en un emulador. La corrección está en 0.2.1, código Android 3: ver [diagnóstico y validación de arranque](ANDROID_RELEASE.md). La versión anterior 0.1.0 fue probada en un teléfono por el usuario, que confirmó su funcionamiento. Las funciones nuevas requieren su propio recorrido de comprobación.

## Identidad y datos

Clerk sigue administrando las cuentas, correos y contraseñas. Los tokens de sus sesiones incluyen `role: authenticated` y duran 60 segundos; el SDK los renueva. El usuario confirmó la activación del proveedor con emisor `https://nice-ram-6613.clerk.accounts.dev` en Supabase. El cliente utiliza `accessToken` del SDK de Supabase con el token de la sesión concreta de Clerk; no inicia una segunda sesión ni utiliza plantillas JWT antiguas.

Las migraciones `20261025080919_profiles_reviews.sql` y `20261025082631_community_policy_initplans.sql` están aplicadas en el proyecto existente. Las nuevas tablas son:

- `profiles`: identificador de Clerk, nombre público y fechas. No copia el correo ni las credenciales. El perfil se crea al abrir el perfil o las reseñas con sesión iniciada; un perfil sin reseñas publicadas solo es visible para su dueño.
- `reviews`: identificador propio, `google_place_id`, autor, estrellas de 1 a 5, comentario de 3 a 2000 caracteres y fechas. Una reseña por autor y lugar. No se persisten nombres, direcciones, coordenadas ni respuestas de Google.

Ambas tablas tienen RLS. Solo el dueño autenticado por la instancia de Clerk configurada puede insertar o editar sus datos; únicamente puede borrar sus reseñas. Los invitados pueden leer reseñas y nombres públicos de autores con opiniones publicadas. Los permisos por columna impiden cambiar el autor, el lugar y las fechas. La eliminación de una cuenta de Clerk y la sincronización de su baja con Supabase todavía requieren la funcionalidad de eliminación de cuenta.

`community_rating_stats` es una función con permisos del solicitante que devuelve el promedio y contador de un máximo de 60 lugares. La lista conserva separados los valores originales de Google y los de la comunidad. El orden recomendado y por calificación usan las opiniones de Cerca de Mí si existen; si no, usan las de Google. El orden por distancia se conserva. La lectura de reseñas está paginada en grupos de 20 y los cambios actualizan los datos de la comunidad en la sesión.

## Mapa Android

`LiveMap.android.tsx` utiliza `react-native-maps` y Google Maps, con la ubicación ya compartida y marcadores de establecimientos. Tocar la ventana de un marcador abre el detalle. No solicita ubicación adicional ni seguimiento en segundo plano. El mapa web conserva su componente independiente.

La clave `GOOGLE_MAPS_ANDROID_API_KEY` está en `.env` local y en el entorno `preview` de EAS como variable sensible. `app.config.js` la entrega al plugin nativo; no se guarda su valor en Git. La clave forma parte del cliente Android y debe estar restringida al SDK, paquete y certificado de la app:

- API: Maps SDK for Android.
- Paquete: `com.danielopalv.cercademi`.
- SHA-1 de la firma EAS: `24:3E:6D:9B:84:45:95:C2:F1:90:B3:F0:F8:90:0A:11:2F:1D:FA:C8`.

El usuario confirmó esa configuración. Reutilizar la firma al compilar futuras versiones. Una firma distinta requiere actualizar la restricción de Google Cloud. Las claves de servidor permanecen fuera del cliente.

## Validación y recorrido

`supabase/tests/community_rls.sql` pasó en el proyecto real, también después de optimizar las políticas: creación y edición propias, aislamiento entre autores, lectura pública, rechazo de invitados al escribir, emisor incorrecto, límites, duplicados, eliminación y promedios. Usa una transacción con `ROLLBACK`; no crea cuentas de Clerk ni conserva datos de prueba. La API real respondió HTTP 200 al leer tablas y promedios y rechazó un token falsificado con HTTP 401. El asesor de rendimiento quedó sin avisos; el de seguridad no informa problemas nuevos. Su aviso informativo sobre el contador privado sin políticas es el bloqueo intencional a accesos directos existente.

Para probar el APK nuevo:

1. Iniciar sesión, abrir Mi perfil, modificar el nombre público y volver a abrir la app para comprobarlo.
2. Buscar lugares, abrir Mapa y comprobar zona, marcadores y acceso al detalle.
3. Publicar estrellas y comentario. Comprobar que aparecen el nombre público y la calificación de la comunidad por separado de Google.
4. Editar la reseña y comprobar el promedio y el orden; después eliminarla mediante la confirmación.
5. Leer como invitado y comprobar que se solicita iniciar sesión para publicar.
6. Cambiar de cuenta y comprobar que no se ofrecen controles para modificar reseñas ajenas.
7. Repetir en web y comprobar errores sin conexión. La compilación y las pruebas de base de datos no sustituyen la validación del mapa y el acceso con una sesión real en el teléfono.

Reportes, bloqueo, eliminación de cuenta, consentimiento verificable, documentos legales definitivos, PWA y distribución con Firebase siguen pendientes.

Referencias: [Clerk en Supabase](https://supabase.com/docs/guides/auth/third-party/clerk), [cliente de Clerk con Supabase](https://clerk.com/docs/guides/development/integrations/databases/supabase) y [mapas en Expo](https://docs.expo.dev/versions/latest/sdk/map-view/).
