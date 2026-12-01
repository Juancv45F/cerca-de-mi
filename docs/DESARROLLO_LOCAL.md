# Desarrollo y pruebas locales

## Ejecutar la primera versión

1. Instalar Node.js 24 LTS, versión 24.3 o posterior.
2. Ejecutar `npm ci` desde la carpeta del proyecto.
3. Ejecutar `npm run web` para abrir la versión web o `npm run mobile` para obtener el QR de Expo Go en Android. El proyecto y el teléfono deben utilizar SDK 58.

Configurar `.env` para consultar los lugares reales de Google mediante Supabase; ver [configuración y pruebas](LUGARES_REALES.md). No hay modo demostración ni datos ficticios. Sin configuración o ubicación la pantalla explica qué falta.

## Recorrido de comprobación manual

- Abrir el inicio y comprobar las seis categorías.
- Compartir la ubicación y seleccionar Cafeterías: deben mostrarse resultados reales de esa categoría.
- Buscar un nombre de los resultados y comprobar el filtro sin depender de mayúsculas o acentos.
- Buscar un texto sin coincidencias y utilizar «Ver todos los lugares» para limpiar los filtros.
- Cambiar entre recomendados, más cercanos y mejor calificados.
- Abrir un detalle y volver a los resultados; la búsqueda debe conservarse.
- Alternar entre lista y mapa web real.
- Abrir Mi perfil y las dos pantallas de información de la prueba.
- Comprobar que no se solicita ubicación automáticamente.
- En un dispositivo propio, probar el permiso y los mensajes de permiso concedido, denegado o error. Al buscar se envían las coordenadas a Supabase y Google. Mi perfil permite borrar ubicación y resultados de la sesión.
- Revisar el diseño con ventana estrecha y en escritorio, además de Android y Safari cuando estén disponibles.

## Comprobaciones automáticas

- `npm run typecheck`: tipos estrictos, incluidos accesos a arreglos potencialmente vacíos.
- `npm run lint`: reglas de Expo sin advertencias.
- `npm run format:check`: formato consistente del código y la documentación editada. El documento original del MVP se conserva sin reformatear.
- `npm test`: ranking bayesiano, distancias y combinación de filtros.
- `npm run export:web`: genera `dist/` para una futura publicación.
- `npm run export:android`: comprueba el empaquetado nativo, sin generar APK ni requerir claves.

El flujo de GitHub Actions ejecuta estas comprobaciones en los Pull Requests dirigidos a `develop` o `main`. El resultado de una exportación no demuestra que la aplicación ya fue probada en un teléfono.

También se valida el PR de mapas apoyado en `feature/configuracion-inicial`. Ejecutar las exportaciones una después de otra. Expo administra `expo-env.d.ts`; se ignora en Git y los tipos globales de Expo se incluyen directamente desde `tsconfig.json`.

## Conectar los servicios en las siguientes etapas

### Identidad y Supabase

Crear el proyecto y revisar el SQL del documento antes de aplicarlo. Habrá que comprobar las políticas RLS, los permisos de modificación de campos de moderación y los disparadores de perfiles y reseñas; el SQL de planeación no se despliega automáticamente.

Copiar a `.env` la URL y la clave pública de Supabase usando los nombres de `.env.example`. El acceso de usuarios utiliza Clerk: ver [Autenticación](AUTENTICACION.md). La integración con Supabase, las tablas y sus políticas están descritas en [Perfiles y reseñas](PERFILES_RESENAS.md). El SQL de referencia del documento original no se aplica automáticamente. El consentimiento verificable sigue pendiente.

### Google Maps y Places

La búsqueda real y los mapas web y Android están implementados; seguir [Lugares reales](LUGARES_REALES.md) y [Mapa Android](PERFILES_RESENAS.md). Android requiere la clave `GOOGLE_MAPS_ANDROID_API_KEY` en el entorno de compilación y un APK actualizado. Las restricciones de origen, paquete, firma y las cuotas se configuran en Google Cloud.

### Firebase y EAS

`firebase.json` define `dist/` y el retorno a `index.html` para las rutas de la aplicación. Falta seleccionar el proyecto de Firebase antes de desplegar. No se ejecuta ninguna publicación como parte de esta entrega.

La web utiliza salida `single` (SPA). Su plantilla HTML está en `public/index.html`; `app/+html.tsx` corresponde a las modalidades de renderizado estático o de servidor y no se utiliza en esta configuración.

El proyecto EAS está asociado a `@dAniElopalv/cerca-de-mi` (Daniel debe ejecutar `eas init` en su cuenta), con identidad Android `com.danielopalv.cercademi`. `eas.json` utiliza Node.js 24.22.1 y el entorno `preview` para generar un APK firmado con credenciales administradas por EAS. Ver [Compilar el APK](COMPILAR_APK.md). El perfil de desarrollo requerirá incorporar `expo-dev-client` cuando se utilice. La instalación PWA, el service worker, los íconos definitivos y la distribución en App Distribution siguen pendientes.

## Fuentes técnicas de la configuración

- [Instalación de Expo Router](https://docs.expo.dev/router/installation/).
- [Pruebas con Jest en Expo](https://docs.expo.dev/develop/unit-testing/).
- [ESLint y Prettier con Expo](https://docs.expo.dev/guides/using-eslint/).
- [Variables de entorno de Expo](https://docs.expo.dev/guides/environment-variables/).
