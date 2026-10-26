# Cerca de Mí

MVP de una aplicación para encontrar lugares cercanos por categoría y ordenarlos por calificación y distancia. Nombre provisional del proyecto: **Cerca de Mí**.

## Estado

Versión local navegable con Expo, TypeScript y Expo Router. Incluye inicio, seis categorías, búsqueda con filtros, ordenamiento, detalle del lugar y perfil. El registro y acceso utilizan Clerk, con verificación del correo, recuperación de contraseña y sesión persistente; también se permite explorar como invitado.

La app muestra **solo lugares reales** mediante Supabase y Google Places (New), con ubicación bajo petición y mapas con marcadores en web y Android. Sin conexión configurada o sin ubicación se muestra el aviso correspondiente. Los usuarios pueden editar su nombre público y crear, editar o eliminar una reseña por lugar. Las calificaciones de la comunidad y las de Google aparecen por separado; el orden usa las propias cuando existen. Ver [Perfiles, reseñas y mapa Android](docs/PERFILES_RESENAS.md).

La distribución prevista es una beta privada: PWA en Firebase Hosting y APK para Android en Firebase App Distribution. En iPhone se utilizará la PWA mediante Safari.

## Planeación

- [Documento original del MVP](docs/MVP_App_Recomendacion_Lugares.md): referencia de alcance, arquitectura y fases. Sus ejemplos, precios y plantillas legales deben revisarse antes de implementarlos o publicarlos.
- [Guía de contribución](CONTRIBUTING.md): ramas, commits y revisión de cambios.
- [Estado y siguientes pasos](docs/ESTADO_MVP.md): avance verificable de la configuración.
- [Validación inicial](docs/VALIDACION_INICIAL.md): comprobaciones realizadas y pendientes.

## Base tecnológica

- React Native con Expo SDK 58, TypeScript y Expo Router para Android y web. Se usa SDK 58 para coincidir con Expo Go actualizado en el dispositivo de prueba.
- TanStack Query para la capa de consultas; ranking bayesiano y distancia Haversine.
- ESLint, Prettier y Jest; comprobaciones de código y exportaciones mediante GitHub Actions.
- Clerk para identidad y sesiones; Supabase para el servicio de lugares, los perfiles y las reseñas.
- Google Places mediante Edge Function con validación y límites de consultas. Mapa web con `@vis.gl/react-google-maps` y mapa Android con `react-native-maps`.
- EAS asociado para [compilar el APK](docs/COMPILAR_APK.md). Firebase y la distribución a testers siguen pendientes de asociación.

## Ramas

| Rama                            | Propósito                                                     |
| ------------------------------- | ------------------------------------------------------------- |
| `main`                          | Base estable y entregas revisadas. Rama predeterminada.       |
| `develop`                       | Integración de funcionalidades antes de pasar a `main`.       |
| `feature/configuracion-inicial` | Proyecto Expo, estructura inicial y CI básico.                |
| `feature/login`                 | Autenticación, perfil y eliminación de cuenta.                |
| `feature/mapa`                  | Ubicación, mapas por plataforma y búsqueda de lugares.        |
| `feature/resenas-ranking`       | Reseñas y orden por calidad y distancia.                      |
| `feature/moderacion-legal`      | Reportes, bloqueos, consentimiento y pantallas legales.       |
| `feature/pwa`                   | Manifest, íconos, service worker e instalación web.           |
| `feature/beta-privada`          | Preparación de distribución y pruebas con usuarios invitados. |

Las ramas de funcionalidad parten de `develop`. Crearlas no significa que las funciones ya estén implementadas. Antes de trabajar en una rama reservada, actualizarla desde `develop`.

Flujo: `feature/*` → Pull Request a `develop` → Pull Request de entrega a `main`. Todo cambio posterior al arranque del repositorio debe pasar por revisión. Los commits siguen Conventional Commits (`feat:`, `fix:`, `docs:`, `chore:`).

## Comenzar el desarrollo

```bash
git clone https://github.com/Juancv45F/cerca-de-mi.git
cd cerca-de-mi
git switch --track origin/feature/resenas-ranking
npm ci
npm run web
```

Requiere **Node.js 24 LTS (24.3 o posterior)** y npm. La versión se indica en `.nvmrc`.

En una copia local que ya tenga esta rama, usar `git switch feature/resenas-ranking`. Esta entrega parte de los mapas y el acceso con Clerk todavía en revisión.

Para Android, ejecutar `npm run mobile` y escanear el QR desde Expo Go compatible con SDK 58. La computadora y el teléfono deben estar en la misma red Wi-Fi. [Diagnóstico de Expo Go](docs/EXPO_GO_ANDROID.md). `npm run android` abre un emulador o dispositivo conectado cuando el SDK de Android está instalado. La validación en un dispositivo real sigue pendiente.

### Comprobaciones

```bash
npm run check
npm run export:web
npm run export:android
```

`check` ejecuta TypeScript, ESLint, Prettier y Jest. La exportación de Android comprueba el empaquetado de JavaScript y recursos; no genera un APK ni sustituye una prueba en un dispositivo.

### Configuración de servicios

Copiar `.env.example` a `.env` y seguir [Lugares reales](docs/LUGARES_REALES.md). La búsqueda requiere la función `nearby-places` y sus migraciones en Supabase, una clave pública de Supabase y la clave de Places guardada exclusivamente en el servidor. Para registro y acceso, seguir [Autenticación con Clerk](docs/AUTENTICACION.md); se utiliza la clave publicable de la aplicación de desarrollo vinculada.

`EXPO_PUBLIC_FEEDBACK_URL` permite configurar un enlace `https://` o `mailto:` para los comentarios de testers. Si no existe, la pantalla explica que el canal todavía está en preparación.

Consultar [Configuración y pruebas locales](docs/DESARROLLO_LOCAL.md) para conocer el alcance y los siguientes pasos.

## Configuración sensible

Los archivos `.env`, credenciales de servicios, claves de firma y archivos de salida están excluidos del control de versiones. Solo se versionarán ejemplos sin valores reales. Las claves privadas de Google Places y Supabase `service_role` pertenecen al servidor; nunca deben incluirse en la app o en la PWA.
