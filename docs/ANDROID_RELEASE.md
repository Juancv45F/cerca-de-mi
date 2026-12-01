# Comprobación de arranque de Android

El APK 0.2.0 compiló correctamente pero el usuario informó que se cerraba al abrir. Se reprodujo el fallo instalando ese mismo archivo en un emulador Android 16 de solo lectura. El cierre ocurrió en `androidx.startup.InitializationProvider`, antes de iniciar las pantallas JavaScript.

El APK contiene WorkManager 2.9.1 y Room 2.5.0. La inspección de sus archivos DEX confirmó que estaban presentes `WorkDatabase_Impl`, `OverwritingInputMerger` y `ArrayCreatingInputMerger`, pero habían perdido sus constructores sin argumentos. Room y WorkManager los crean mediante reflexión; R8 con el modo estricto de AGP 9 los eliminó durante la optimización. Coincide con el [fallo documentado en Expo SDK 58](https://github.com/expo/expo/issues/52173).

## Corrección

La versión 0.2.1, código Android 3, añade `config/android-release.pro` mediante `expo-build-properties` y `extraProguardRules`. Las reglas conservan explícitamente los constructores sin argumentos de las subclases de RoomDatabase e InputMerger. El cambio se genera con Prebuild y queda versionado en el proyecto administrado de Expo.

## Verificación del APK real

```powershell
npm run verify:android-release -- build/CercaDeMi-0.3.0.apk
```

El script usa únicamente Node.js y examina los métodos reales de los DEX dentro del APK/AAB. Falla si cualquiera de los tres componentes carece del constructor necesario. Ejecutado contra 0.2.0 detectó los tres constructores ausentes, reproduciendo la regresión del archivo entregado.

EAS ejecuta el mismo script mediante `eas-build-on-success` para los artefactos Android. En iOS el control se omite. Las exportaciones de JavaScript y las pruebas unitarias siguen siendo necesarias, pero no detectan por sí solas este tipo de eliminación de código nativo.

Antes de entregar una versión Android:

1. Comprobar el archivo generado con el script y verificar su versión, firma y configuración del mapa.
2. Instalarlo como actualización y hacer tres arranques en frío en un emulador o teléfono.
3. Comprobar que la actividad permanece abierta y revisar los errores AndroidRuntime del proceso de la app.
4. Recorrer acceso/invitado, perfil, búsqueda, mapa y reseñas. El análisis de constructores verifica la regresión nativa; no sustituye ese recorrido.

El diagnóstico USB no consiguió detectar el teléfono mediante ADB pese a que Windows veía su interfaz. Se utilizó el emulador existente con `-read-only` y sin guardar snapshots, preservando sus datos originales. No se borraron los datos de la app del teléfono.

Referencias: [propiedades de compilación de Expo](https://docs.expo.dev/versions/latest/sdk/build-properties/), [hooks de EAS](https://docs.expo.dev/build-reference/npm-hooks/).
