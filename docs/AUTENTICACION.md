# Acceso con Clerk

El login utiliza Clerk, aplicación «Cerca de mi», en su instancia de desarrollo. El SDK instalado es `@clerk/expo` 4.14.1, compatible con Expo SDK 58. Se utiliza una interfaz propia en español para web y Expo Go.

## Flujos implementados

- `/sign-in`: correo y contraseña, con comprobación adicional del dispositivo cuando Clerk la solicita.
- `/sign-up`: registro, confirmación de contraseña, lectura de las pantallas de información y verificación del correo mediante código.
- `/forgot-password`: código por correo, contraseña nueva y revocación de las otras sesiones mediante Clerk.
- Mi perfil: identidad y correo reales, y cierre de sesión.
- Se permite explorar como invitado: los lugares de Google son información pública. Las rutas de autenticación dejan de estar disponibles al iniciar sesión.

La configuración actual de Clerk exige contraseñas de **15 caracteres como mínimo** y verifica el correo con un código. Clerk aplica la validación definitiva y sus controles de intentos, contraseñas filtradas y confianza del dispositivo. Si se cambia el mínimo en el Dashboard, actualizar también `passwordMinimumLength` y revisar el flujo.

No se crean usuarios de prueba automáticamente ni se guardan contraseñas o códigos en almacenamiento local. Android utiliza `expo-secure-store` para los tokens a través de `tokenCache`; en web la sesión la administra el SDK. Al cambiar la cuenta o cerrar sesión, la navegación, el cliente de consultas y la ubicación se montan de nuevo, retirando los datos temporales de la cuenta anterior.

## Configuración local

La aplicación ya se vinculó desde la CLI con la aplicación seleccionada en el Dashboard. Las claves de desarrollo se obtuvieron en `.env.local`, excluido de Git. Las variables de búsqueda existentes en `.env` siguen separadas.

La única variable de Clerk utilizada por la app es:

```dotenv
EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY=
```

La CLI puede incluir `CLERK_SECRET_KEY` en el archivo local; no debe llevar el prefijo `EXPO_PUBLIC_`, usarse en pantallas ni incluirse en el repositorio o los paquetes distribuidos. La vinculación de la CLI queda en estado local ignorado.

Para otra copia, autenticar la CLI, vincular la misma aplicación y obtener sus claves de desarrollo. No crear una aplicación sustituta ni sustituir las claves por claves temporales.

Después de obtener o cambiar claves, detener el servidor anterior y ejecutar `npm run mobile` o `npm run mobile:tunnel` para Android; para navegador, `npm run web`. La API nativa debe estar habilitada en Clerk → Native applications. La consulta de diagnóstico nativa del entorno respondió correctamente durante esta implementación.

Sin clave de Clerk la app permite explorar como invitado y explica que el acceso a cuentas no está disponible. No utiliza credenciales simuladas.

## Prueba manual

1. Abrir la app: aparece el acceso. Entrar como invitado debe abrir los lugares; Mi perfil debe ofrecer registro/login.
2. Crear una cuenta con un correo propio. Comprobar validación de correo, mínimo de contraseña, confirmación y casilla de lectura de las condiciones de prueba.
3. Introducir el código recibido; un código incorrecto no debe dar acceso. El reenvío tiene una espera de 30 segundos.
4. Comprobar que Mi perfil muestra el correo real. Reiniciar o recargar debe recuperar la sesión mediante Clerk.
5. Cerrar sesión: se retiran ubicación y resultados temporales. Entrar con otra cuenta no debe recuperar esos datos.
6. Probar contraseña incorrecta, recuperación por correo y cambio de contraseña. Completar las comprobaciones adicionales que Clerk solicite.
7. Repetir en Expo Go Android, escritorio y Safari/PWA. La compilación y las pruebas unitarias no sustituyen este recorrido con una cuenta real.

## Relación con Supabase y alcance

Clerk administra el acceso y Supabase acepta sus tokens mediante el proveedor de terceros configurado. El cliente usa `accessToken` de la sesión de Clerk, sin una segunda sesión de Supabase ni plantillas JWT antiguas. La búsqueda de Google continúa mediante `nearby-places` con la clave publicable y los límites existentes.

Las tablas de perfiles y reseñas ya utilizan el identificador de texto de Clerk y políticas RLS por propietario y emisor. La identidad, el correo y las contraseñas permanecen en Clerk. Ver [Perfiles y reseñas](PERFILES_RESENAS.md). El SQL original basado en UUID de `auth.users` no se aplicó. La búsqueda de Google sigue siendo pública; los permisos de escritura de la comunidad son independientes.

El nombre público se edita desde Mi perfil y las reseñas desde el detalle del lugar. Quedan pendientes eliminación de cuenta y sus datos, consentimiento legal verificable, moderación y revisión de los textos antes de distribuir la beta. La casilla del registro es una confirmación de lectura en la interfaz; no sustituye el registro de consentimiento del servidor. No se configuró producción.

## Validación del 24 de octubre de 2026

- Tipos, lint y formato aprobados; 52 pruebas en 6 suites aprobadas.
- Exportación web y empaquetado Android/Hermes completos con SDK 58.
- Expo Doctor: 20/20 comprobaciones. Clerk Doctor confirma aplicación, sesión de CLI y claves de desarrollo.
- Consultas de entorno y cliente nativos de Clerk sin errores; el estado del servicio de lugares responde HTTP 200 y disponible.
- Revisión visual detenida por Computer Use: la herramienta no pudo determinar con suficiente certeza la URL actual de la ventana del navegador. El recorrido manual con registro, acceso, persistencia, recuperación y cierre de sesión sigue pendiente en web, Safari y el Android físico.

## Referencias

- [Clerk para Expo](https://clerk.com/docs/expo/getting-started/quickstart).
- [Correo y contraseña](https://clerk.com/docs/guides/development/custom-flows/authentication/email-password).
- [Recuperación de contraseña](https://clerk.com/docs/guides/development/custom-flows/authentication/forgot-password).
- [Clerk y Supabase](https://supabase.com/docs/guides/auth/third-party/clerk).
