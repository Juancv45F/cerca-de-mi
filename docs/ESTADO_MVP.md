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

Esta etapa todavía no constituye el MVP completo ni una beta conectada a servicios reales. Las pantallas legales describen la demostración y están marcadas como borradores.

## Pendientes de servicios

- [ ] Crear el proyecto Supabase y revisar las migraciones SQL de referencia.
- [ ] Crear los proyectos de Firebase y Google Cloud con las restricciones y cuotas necesarias.
- [ ] Asociar el proyecto de Firebase y el proyecto EAS antes de distribuir versiones.
- [ ] Configurar los valores públicos y los secretos exclusivamente del servidor en sus servicios correspondientes.

## Pendientes funcionales

- [ ] Autenticación, consentimiento, perfil y eliminación de cuenta.
- [ ] Ubicación, mapa nativo, mapa web y búsqueda mediante función de servidor.
- [ ] Reseñas y ranking por calificación y distancia.
- [ ] Reportes, bloqueo y textos legales revisados.
- [ ] PWA instalable y validación en Safari, Android y escritorio.
- [ ] Distribución de prueba mediante Firebase Hosting y App Distribution.

El trabajo de esta entrega está en `feature/configuracion-inicial` y debe revisarse mediante Pull Request hacia `develop`. La siguiente fase funcional es autenticación, junto con la base de datos y el consentimiento. La publicación en tiendas queda fuera de la beta actual.
