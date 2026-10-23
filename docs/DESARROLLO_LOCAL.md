# Desarrollo y pruebas locales

## Ejecutar la primera versión

1. Instalar Node.js 24 LTS.
2. Ejecutar `npm ci` desde la carpeta del proyecto.
3. Ejecutar `npm run web` para abrir la versión web o `npm start` para obtener el QR de Expo.

No se necesita `.env` para la demostración. Todos los datos de lugares están en `src/data/demo-places.ts`. Son propios y ficticios; no se consultan ni almacenan datos de Google.

## Recorrido de comprobación manual

- Abrir el inicio y comprobar las seis categorías.
- Seleccionar Cafeterías: deben mostrarse únicamente los dos cafés de ejemplo.
- Buscar `CAFE BOTANICO`: debe encontrarse Café Botánico aunque no se escriban acentos.
- Buscar un texto sin coincidencias y utilizar «Ver todos los lugares» para limpiar los filtros.
- Cambiar entre recomendados, más cercanos y mejor calificados.
- Abrir un detalle y volver a los resultados; la búsqueda debe conservarse.
- Alternar entre lista y vista ilustrativa del mapa.
- Abrir Mi perfil y las dos pantallas de información de la prueba.
- Comprobar que no se solicita ubicación automáticamente.
- En un dispositivo propio, probar el permiso desde Mi perfil y comprobar los mensajes de permiso concedido o denegado. En web, Expo puede consultar la ubicación para solicitar el permiso; la aplicación no conserva ni envía las coordenadas.
- Revisar el diseño con ventana estrecha y en escritorio, además de Android y Safari cuando estén disponibles.

## Comprobaciones automáticas

- `npm run typecheck`: tipos estrictos, incluidos accesos a arreglos potencialmente vacíos.
- `npm run lint`: reglas de Expo sin advertencias.
- `npm run format:check`: formato consistente del código y la documentación editada. El documento original del MVP se conserva sin reformatear.
- `npm test`: ranking bayesiano, distancias y combinación de filtros.
- `npm run export:web`: genera `dist/` para una futura publicación.
- `npm run export:android`: comprueba el empaquetado nativo, sin generar APK ni requerir claves.

El flujo de GitHub Actions ejecuta estas comprobaciones en los Pull Requests dirigidos a `develop` o `main`. El resultado de una exportación no demuestra que la aplicación ya fue probada en un teléfono.

## Conectar los servicios en las siguientes etapas

### Supabase

Crear el proyecto y revisar el SQL del documento antes de aplicarlo. Habrá que comprobar las políticas RLS, los permisos de modificación de campos de moderación y los disparadores de perfiles y reseñas; el SQL de planeación no se despliega automáticamente.

Copiar a `.env` la URL y la clave pública de Supabase usando los nombres de `.env.example`. La función `getSupabaseClient()` está preparada para inicializar el cliente de forma diferida. La autenticación, su ciclo de sesión y las pantallas de consentimiento todavía deben implementarse.

### Google Maps y Places

La próxima fase de mapas utilizará implementaciones distintas para Android y web, como indica el documento. La clave de búsqueda de Places se utilizará exclusivamente en una función de servidor. La clave pública de mapas web deberá restringirse por origen y API; también se configurarán cuotas y presupuesto.

### Firebase y EAS

`firebase.json` define `dist/` y el retorno a `index.html` para las rutas de la aplicación. Falta seleccionar el proyecto de Firebase antes de desplegar. No se ejecuta ninguna publicación como parte de esta entrega.

La web utiliza salida `single` (SPA). Su plantilla HTML está en `public/index.html`; `app/+html.tsx` corresponde a las modalidades de renderizado estático o de servidor y no se utiliza en esta configuración.

`eas.json` incluye un perfil `preview` para APK. Falta asociar una cuenta/proyecto EAS y validar la identidad Android `com.juancv45f.cercademi` antes de la primera distribución. El perfil de desarrollo requerirá incorporar `expo-dev-client` cuando se utilice. La instalación PWA, el service worker, los íconos definitivos y la distribución en App Distribution siguen pendientes.

## Fuentes técnicas de la configuración

- [Instalación de Expo Router](https://docs.expo.dev/router/installation/).
- [Pruebas con Jest en Expo](https://docs.expo.dev/develop/unit-testing/).
- [ESLint y Prettier con Expo](https://docs.expo.dev/guides/using-eslint/).
- [Variables de entorno de Expo](https://docs.expo.dev/guides/environment-variables/).
