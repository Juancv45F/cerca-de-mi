# Compilar el APK de Android

Proyecto: [@juancv45f/cerca-de-mi](https://expo.dev/accounts/juancv45f/projects/cerca-de-mi). Identificador Android: `com.juancv45f.cercademi`. El perfil `preview` genera una aplicación instalable, con JavaScript incluido, sin depender de Expo Go ni de un servidor local.

## Configuración

Usar Node.js 24.3 o posterior de la serie 24 y ejecutar `npm ci` si no están instaladas las dependencias.

```powershell
npx eas-cli@latest login
npx eas-cli@latest project:info
```

El entorno `preview` de EAS contiene las claves públicas `EXPO_PUBLIC_SUPABASE_URL`, `EXPO_PUBLIC_SUPABASE_ANON_KEY`, `EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY` y `EXPO_PUBLIC_GOOGLE_MAPS_WEB_KEY`. También contiene `GOOGLE_MAPS_ANDROID_API_KEY`, usada por `app.config.js` para configurar el mapa nativo. Esta última se guarda con visibilidad sensible en EAS y se incluye en el cliente Android; está restringida al SDK, paquete y firma de la app. Ver [Mapa Android](PERFILES_RESENAS.md).

Los archivos `.env` y `.env.local` no se envían con el código. Configurar o actualizar las variables públicas en el panel de EAS cuando cambien. La clave secreta de Clerk, las claves privadas de Places y `service_role` pertenecen al servidor y no se necesitan para compilar este cliente.

## Generar y descargar

```powershell
npx eas-cli@latest build --platform android --profile preview
```

El perfil utiliza Node.js 24.22.1, distribución interna, el entorno `preview` y formato `apk`. EAS administra la firma de Android; reutilizarla para que las siguientes versiones puedan actualizar una instalación existente.

Al terminar correctamente, abrir el enlace de la compilación y descargar el archivo `.apk`. Copiarlo al teléfono Android y abrirlo para instalar. Verificar inicio, acceso con Clerk, solicitud de ubicación y búsqueda de lugares en el dispositivo. La compilación no sustituye estas pruebas.

Para versiones posteriores, incrementar `expo.android.versionCode` en `app.json` antes de compilar. La primera versión usó `versionCode: 1` y versión visible `0.1.0`. La entrega inicial de perfiles, reseñas y mapa Android usó `versionCode: 2` y versión `0.2.0`; ese APK falló al arrancar. La corrección usó `versionCode: 3` y versión `0.2.1`. La versión actual usa `versionCode: 4` y versión `0.3.0`. Ver [verificación de arranque](ANDROID_RELEASE.md).

EAS comprueba los constructores nativos de WorkManager mediante `eas-build-on-success`. Después de descargar, también se puede ejecutar `npm run verify:android-release -- build/CercaDeMi-0.3.0.apk`. Completar un arranque real antes de entregar el archivo.

## Alcance de la entrega

La generación del APK no lo publica en Google Play ni lo distribuye a testers. Firebase App Distribution sigue pendiente de asociación. El acceso utiliza la instancia de desarrollo de Clerk vinculada. El mapa integrado de Android y las nuevas funciones de comunidad requieren probar el APK actualizado en un teléfono.

Referencias: [APK con EAS Build](https://docs.expo.dev/build-reference/apk/) y [variables de entorno de EAS](https://docs.expo.dev/eas/environment-variables/).
