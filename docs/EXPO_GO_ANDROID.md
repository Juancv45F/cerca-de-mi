# Abrir Cerca de Mí en Android con Expo Go

1. Utilizar [Expo Go compatible con SDK 58 para Android](https://expo.dev/go?sdkVersion=58&platform=android&device=true). El usuario actualizó Expo Go y confirmó que ahora solicita **SDK 58**; el proyecto se actualizó para que coincidan. Un SDK diferente puede ser rechazado.
2. Conectar la computadora y el celular a la misma red Wi-Fi.
3. Detener el servidor anterior con **Ctrl+C** en su terminal. Cerrar solo la pestaña web no detiene Expo.
4. En la carpeta del proyecto, ejecutar `npm run mobile`. Este comando selecciona Expo Go, conexión LAN y limpieza de caché.
5. Esperar a que aparezca el QR y el mensaje `Using Expo Go`. En Android, abrir Expo Go → Scan QR code y escanear el QR de la terminal. No escanear un enlace `localhost` ni la dirección de la página web.
6. Al entrar en la app, pulsar **Usar mi ubicación y buscar** y aceptar el permiso.

Si Windows solicita permitir acceso a Node.js, permitirlo en la red privada de confianza donde están ambos dispositivos. No es necesario desactivar el firewall.

Si la terminal indica que `expo` no se reconoce como comando, las dependencias locales faltan o su instalación está incompleta. Ejecutar `npm ci` en la carpeta del proyecto y esperar a que termine antes de volver a ejecutar `npm run mobile` o `npm run mobile:tunnel`. No ejecutar el servidor mientras se reinstalan las dependencias; no hace falta instalar Expo globalmente.

## Si aparece una pantalla azul con recargar y Home

Esa pantalla es un aviso general y los iconos no identifican la causa. Leer el texto del error, recargar y revisar la terminal del proyecto. No se debe dar por resuelto el problema del teléfono solo porque el código compila.

- Si el mensaje indica proyecto incompatible, comprobar Expo Go para **SDK 58** y revisar [la guía oficial de versiones](https://docs.expo.dev/troubleshooting/expo-go-version-mismatch/).
- Si dice que no puede descargar la actualización o conectarse, comprobar Wi-Fi, permiso de red privada, dirección LAN y que Expo siga ejecutándose.
- Si la red bloquea conexiones entre dispositivos, detener el servidor y ejecutar `npm run mobile:tunnel`. Expo puede solicitar instalar su herramienta de túnel y necesita conexión a Internet. El túnel expone temporalmente el servidor de desarrollo mediante un enlace de acceso; usarlo solo mientras se prueba y detenerlo con Ctrl+C.
- Si hay un error de JavaScript, conservar el mensaje completo y comprobar qué archivo y línea señala. `npm run check` comprueba tipos, formato, lint y pruebas, pero no sustituye abrir la app en el dispositivo.

El aviso web `Received false for a non-boolean attribute accessible` provenía del SVG del mapa ilustrativo. Ese componente y los datos ficticios se retiraron; no se ocultan advertencias de React. La app muestra exclusivamente resultados del proveedor.

[Conexión con dispositivos en la documentación de Expo](https://docs.expo.dev/get-started/start-developing/).
