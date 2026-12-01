# Estado del MVP

Inicio de la configuración: **23 de octubre de 2026**.

## Entrega inicial del repositorio

Repositorio privado: `dAniElopalv/cerca-de-mi`. Cuenta con `main`, `develop` y siete ramas de funcionalidad. La protección automática no está habilitada porque el plan de GitHub exige Pro para este repositorio privado. El flujo de Pull Request y revisión está documentado.

- README con alcance y tecnologías previstas.
- Documento de planeación original conservado como referencia.
- Guía de ramas, Conventional Commits y revisión mediante Pull Requests.
- Plantilla de Pull Request.
- Exclusiones de credenciales y artefactos generados.

## Primera base de la aplicación

- [x] Proyecto Expo con TypeScript y navegación Expo Router.
- [x] Inicio, seis categorías, exploración, detalle y perfil de invitado.
- [x] Datos ficticios, filtros por categoría y texto, orden por recomendación, distancia o calificación.
- [x] Ranking bayesiano, distancia Haversine y pruebas de sus casos relevantes.
- [x] Configuración de ESLint, Prettier, Jest y CI para web y Android.
- [x] `.env.example` sin secretos y cliente opcional de Supabase.
- [x] Configuraciones iniciales de Firebase Hosting y perfiles EAS.
- [ ] Validar visualmente en navegador, Safari/PWA y Android real o emulador.
- [ ] Resolver o evaluar las alertas transitivas registradas en [Dependencias](DEPENDENCIAS.md) antes de la beta real.

Esta etapa todavía no constituye el MVP completo. Las pantallas legales describen la búsqueda real y siguen marcadas como borradores. El modo demostración de la primera entrega fue retirado a petición del usuario.

## Pendientes de servicios

- [x] Proyecto Supabase conectado y migraciones mínimas de contador aplicadas. El SQL de perfiles y reseñas del documento sigue pendiente de revisión.
- [x] Claves de Google Cloud y secreto de Places configurados; una búsqueda real devuelve 20 resultados.
- [ ] Completar Firebase, cuotas de Google y configuración de distribución.
- [x] Proyecto EAS asociado a `@dAniElopalv/cerca-de-mi` (pendiente de `eas init`), entorno `preview` con claves públicas y firma Android administrada por EAS.
- [ ] Asociar Firebase antes de distribuir versiones por App Distribution.
- [x] Valores públicos en `.env` local ignorado; clave de Places solo en Supabase.

## Búsqueda real y mapa web

- [x] Ubicación solicitada al pulsar un botón, compartida solo para las búsquedas y el mapa.
- [x] Edge Function `nearby-places` con validación, autenticación por clave publicable y límite compartido de 60 consultas/día UTC y 12/minuto.
- [x] Lista real de hasta 20 lugares en 2 km, categorías, filtro local y orden por calificación/distancia.
- [x] Detalle real, calificaciones atribuidas a Google Maps y enlace al establecimiento.
- [x] Implementación del mapa web con marcadores avanzados.
- [x] Solo resultados reales en Inicio, Explorar y Detalle, errores explícitos y borrado de ubicación/resultados de la sesión. Datos ficticios y mapa ilustrativo eliminados.
- [x] Validación visual del mapa con la clave web y pruebas de permiso en navegador, Safari y Android.
- [x] Mapa Android integrado en la entrega 0.2.0; falta comprobar su visualización en el APK nuevo.

## Compatibilidad con Expo Go y retiro de demostración

- [x] El usuario actualizó Expo Go en Android y confirmó que ahora solicita SDK 58. El proyecto utiliza SDK 58 y sus versiones recomendadas de React, React Native y módulos nativos.
- [x] Instalación reproducible con `npm ci`, dependencias verificadas por Expo y 20/20 comprobaciones de Expo Doctor. Tipos, lint, formato, 34 pruebas y exportaciones de web y Android/Hermes aprobados con SDK 58 el 24 de octubre de 2026.
- [x] Comandos `npm run mobile` (LAN con caché limpia) y `npm run mobile:tunnel` (alternativa de red).
- [x] Mapa ilustrativo retirado, eliminando el origen del aviso web sobre la propiedad `accessible` en un SVG.
- [x] Inicio y exploración muestran solo resultados de Google, sin tarjetas ficticias ni selector de demostración. Sin configuración o ubicación se presenta el aviso correspondiente.
- [ ] Volver a confirmar apertura y permiso de ubicación en el teléfono después de reiniciar el servidor con SDK 58.

Pasos para el teléfono: [Expo Go en Android](EXPO_GO_ANDROID.md).

Configuración, límites y comprobaciones del servicio: [Lugares reales](LUGARES_REALES.md).

## Pendientes funcionales

- [x] Login y registro con Clerk, verificación de correo, recuperación de contraseña, persistencia de sesión y perfil con identidad real. Se conserva acceso de invitado.
- [x] Cierre de sesión y cambio de cuenta retiran ubicación y resultados temporales.
- [ ] Completar recorrido de acceso con una cuenta real en navegador, Safari y Expo Go Android.
- [x] Perfiles persistentes y edición del nombre público en Supabase, conectados a Clerk con permisos por propietario y emisor.
- [x] Reseñas propias: publicar, editar y eliminar; promedio y contador de la comunidad separados de Google y usados en el ranking.
- [x] Mapa nativo Android con Google Maps, ubicación ya compartida y marcadores que abren el detalle.
- [ ] Eliminación de cuenta y sus datos y consentimiento verificable.
- [ ] Probar las funciones nuevas de comunidad y mapa del APK corregido 0.2.1 en un dispositivo, y completar validación en Safari/web.
- [ ] Reportes, bloqueo y textos legales revisados.
- [ ] PWA instalable y validación en Safari, Android y escritorio.
- [ ] Distribución de prueba mediante Firebase Hosting y App Distribution.

La base está en `feature/configuracion-inicial`, los lugares en `feature/mapa`, el acceso en `feature/login` y los perfiles, reseñas y mapa Android en `feature/resenas-ranking`. Los cambios requieren revisión antes de integrarse en `develop`. Las siguientes fases incluyen moderación, consentimiento, eliminación de cuenta, PWA y distribución con Firebase. La publicación en tiendas queda fuera de la beta actual.

## Perfiles, reseñas y mapa Android — 25 de octubre de 2026

- El usuario probó el APK 0.1.0 y confirmó su funcionamiento en el teléfono.
- Tablas `profiles` y `reviews`, restricciones, permisos por columna, RLS y consulta de promedios aplicados en Supabase. Sesiones de Clerk con `role: authenticated`; el usuario confirmó el proveedor y las restricciones de la clave de Maps Android.
- Pruebas SQL con dos autores e invitado aprobadas y revertidas, sin cuentas ni datos de prueba persistidos. Asesor de rendimiento sin avisos; seguridad sin problemas nuevos, con el aviso informativo ya existente sobre el contador privado bloqueado a clientes.
- API real: lectura de perfiles y reseñas y consulta de promedios HTTP 200; token falsificado rechazado con HTTP 401.
- 70 pruebas en 7 suites aprobadas, con tipos, ESLint y formato. La nueva versión requiere comprobar su recorrido en el APK actualizado.
- Ver [Perfiles, reseñas y mapa Android](PERFILES_RESENAS.md) para la configuración y los casos manuales.

El usuario reportó que 0.2.0 se cierra al abrir. El fallo se reprodujo instalando el mismo APK en el emulador: R8 eliminó los constructores de Room/WorkManager necesarios para el arranque. La corrección 0.2.1 añade reglas de conservación y un control de los DEX del APK/AAB durante la compilación. Ver [Arranque de Android](ANDROID_RELEASE.md).
