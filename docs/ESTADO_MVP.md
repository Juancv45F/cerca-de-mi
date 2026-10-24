# Estado del MVP

Inicio de la configuración: **23 de octubre de 2026**.

## Entrega inicial del repositorio

Repositorio privado: `Juancv45F/cerca-de-mi`. Cuenta con `main`, `develop` y siete ramas de funcionalidad. La protección automática no está habilitada porque el plan de GitHub exige Pro para este repositorio privado. El flujo de Pull Request y revisión está documentado.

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

Esta etapa todavía no constituye el MVP completo. Las pantallas legales describen tanto demostración como búsqueda real y siguen marcadas como borradores.

## Pendientes de servicios

- [x] Proyecto Supabase conectado y migraciones mínimas de contador aplicadas. El SQL de perfiles y reseñas del documento sigue pendiente de revisión.
- [x] Claves de Google Cloud y secreto de Places configurados; una búsqueda real devuelve 20 resultados.
- [ ] Completar Firebase, cuotas de Google y configuración de distribución.
- [ ] Asociar el proyecto de Firebase y el proyecto EAS antes de distribuir versiones.
- [x] Valores públicos en `.env` local ignorado; clave de Places solo en Supabase.

## Búsqueda real y mapa web

- [x] Ubicación solicitada al pulsar un botón, compartida solo para las búsquedas y el mapa.
- [x] Edge Function `nearby-places` con validación, autenticación por clave publicable y límite compartido de 60 consultas/día UTC y 12/minuto.
- [x] Lista real de hasta 20 lugares en 2 km, categorías, filtro local y orden por calificación/distancia.
- [x] Detalle real, calificaciones atribuidas a Google Maps y enlace al establecimiento.
- [x] Implementación del mapa web con marcadores avanzados.
- [x] Separación visible de datos reales y ficticios, errores sin sustitución por ejemplos y borrado de ubicación/resultados de la sesión.
- [ ] Validación visual del mapa con la clave web y pruebas de permiso en navegador, Safari y Android.
- [ ] Mapa nativo integrado: Android dispone de lista y detalle reales y enlace externo a Google Maps.

Configuración, límites y comprobaciones del servicio: [Lugares reales](LUGARES_REALES.md).

## Pendientes funcionales

- [ ] Autenticación, consentimiento, perfil y eliminación de cuenta.
- [ ] Completar mapa nativo y validación de ubicación/mapa web en dispositivos.
- [ ] Reseñas y ranking por calificación y distancia.
- [ ] Reportes, bloqueo y textos legales revisados.
- [ ] PWA instalable y validación en Safari, Android y escritorio.
- [ ] Distribución de prueba mediante Firebase Hosting y App Distribution.

La base está en `feature/configuracion-inicial`; esta continuación está en `feature/mapa`, apoyada en la base todavía en revisión. Ambos cambios requieren revisión antes de integrarse en `develop`. La siguiente fase funcional es autenticación, junto con la base de datos y el consentimiento. La publicación en tiendas queda fuera de la beta actual.
