# Guía de puesta en marcha para Daniel

Objetivo: dejar «Cerca de Mí» funcionando en tus propias cuentas (GitHub, Supabase, Clerk, Google Cloud, PostHog y Expo/EAS). Sigue los pasos en orden.

## 1. Requisitos

- Node.js 24 (serie 24, versión 24.3 o posterior; `.nvmrc` indica `24`, `package.json` exige `>=24.3.0 <25`).
- Git.
- eas-cli: `npm install -g eas-cli` (o usar `npx eas-cli@latest`).
- Supabase CLI: necesaria para aplicar migraciones y desplegar la función (`npx supabase ...` o instalación global).
- Cuentas gratuitas en: GitHub, Supabase, Clerk, Google Cloud (con facturación activada; Places y Maps pueden tener costo), PostHog (opcional) y Expo.

## 2. Repositorio propio sin el historial anterior

1. Descarga el código del proyecto (ZIP o clonado) y entra en la carpeta.
2. Borra el historial anterior:

```bash
rm -rf .git
```

En PowerShell: `Remove-Item -Recurse -Force .git`.

3. Crea el repositorio vacío `cerca-de-mi` en tu cuenta de GitHub (`dAniElopalv`), sin README.
4. Inicializa y publica:

```bash
git init
git branch -M main
git config user.name "TU NOMBRE"
git config user.email "tu-correo@ejemplo.com"
git add .
git commit -m "chore: initial commit"
git remote add origin https://github.com/dAniElopalv/cerca-de-mi.git
git push -u origin main
```

Los archivos `.env` y `.env.local` no se suben (están ignorados por Git). Nunca subas claves secretas.

## 3. Variables de entorno

Copia `.env.example` a `.env` y rellena los valores. Las variables `EXPO_PUBLIC_` se incluyen en la app y no son secretas. Los valores de ejemplo son falsos.

| Variable | Para qué sirve | Obligatoria | Dónde se obtiene | Ejemplo (falso) |
| --- | --- | --- | --- | --- |
| `EXPO_PUBLIC_SUPABASE_URL` | URL del proyecto Supabase. La app la valida con el formato `https://<ref>.supabase.co`. | Sí (sin ella no hay lugares reales ni comunidad) | Supabase: Project Settings > API > Project URL | `https://abcdefghijklmnop.supabase.co` |
| `EXPO_PUBLIC_SUPABASE_ANON_KEY` | Clave publicable de Supabase. Debe empezar por `sb_publishable_`. | Sí | Supabase: Project Settings > API Keys > Publishable key | `sb_publishable_AbCdEf1234567890` |
| `EXPO_PUBLIC_GOOGLE_MAPS_WEB_KEY` | Clave de Maps JavaScript API para el mapa de la versión web. | Sí para el mapa web | Google Cloud: APIs y servicios > Credenciales > Crear credenciales > Clave de API (ver sección 6) | `AIzaSyFAKE_web_key_0000000000000000000` |
| `GOOGLE_MAPS_ANDROID_API_KEY` | Clave de Maps SDK for Android. `app.config.js` la inserta en el mapa nativo al compilar. No lleva prefijo `EXPO_PUBLIC_`. | Sí para el mapa en el APK | Google Cloud: segunda clave de API, restringida a Android (ver sección 6) | `AIzaSyFAKE_android_key_00000000000000` |
| `EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY` | Clave publicable de Clerk para registro e inicio de sesión. Nunca usar una clave `sk_`. | Opcional (sin ella la app funciona como invitado y avisa que no hay cuentas); necesaria para reseñas y perfil | Clerk: Dashboard > Configure > API keys > Publishable key | `pk_test_ZmFrZS1jbGVyay1rZXkk` |
| `EXPO_PUBLIC_FEEDBACK_URL` | Enlace donde los testers envían comentarios. Solo se acepta `https://` o `mailto:`. | Opcional (si falta o es inválida, no se muestra) | Tú la defines: formulario público o `mailto:` | `mailto:tu-correo@ejemplo.com` |
| `EXPO_PUBLIC_POSTHOG_KEY` | Project API key de PostHog (empieza por `phc_`). | Opcional (ver sección de analítica) | PostHog: Project settings > Project API key | `phc_FAKEkey1234567890abcdef` |
| `EXPO_PUBLIC_POSTHOG_HOST` | Host de PostHog. Por defecto `https://us.i.posthog.com`. | Opcional | Depende de la región de tu proyecto (US o EU) | `https://us.i.posthog.com` |

Claves que NO van en variables públicas ni en `.env`: `service_role` de Supabase, `GOOGLE_PLACES_API_KEY` y la clave secreta de Clerk (`sk_`). Las claves de servidor se guardan como secrets de Supabase.

### Analítica con PostHog

Es opcional. En `src/services/analytics.ts`, si `EXPO_PUBLIC_POSTHOG_KEY` está vacía, `posthog` queda en `null` y `capture()` no hace nada: no se envía ningún evento y la app funciona igual.

Si quieres activarla:

1. Crea una cuenta en https://posthog.com y elige la región (US o EU) al registrarte.
2. Crea un proyecto (por ejemplo, `cerca-de-mi`).
3. Abre Project settings y copia la Project API key (`phc_...`). Es una clave pública y puede ir en la app.
4. Usa el host de tu región: `https://us.i.posthog.com` para US o `https://eu.i.posthog.com` para EU. Si dejas el host vacío, la app usa el de US por defecto (`env.ts`).
5. Pon ambas variables en `.env` y, para el APK, también en EAS (sección 7).

Eventos que envía el código: `review_created`, `avatar_updated`, `place_viewed`, `search_performed`. Solo se identifica con el id de Clerk, nunca con correo ni nombre.

## 4. Supabase

1. Crea un proyecto en https://supabase.com/dashboard (New project). Guarda la contraseña de la base de datos.
2. Copia la URL y la clave publicable (tabla de la sección 3).
3. Elimina el vínculo anterior y enlaza tu proyecto. La carpeta `supabase/.temp` es estado local del proyecto anterior: bórrala.

```bash
rm -rf supabase/.temp
npx supabase login
npx supabase link --project-ref TU_PROJECT_REF
```

El `project-ref` es el texto antes de `.supabase.co` en tu URL.

4. Aplica las migraciones (están en `supabase/migrations/` y se ejecutan en orden: presupuesto de peticiones a Places, perfiles y reseñas, políticas RLS, fotos con los buckets `avatars` y `review-photos`, y endurecimiento de seguridad):

```bash
npx supabase db push
```

5. Auth con Clerk. `supabase/config.toml` trae `[auth.third_party.clerk]` con un `domain` de la instancia de Clerk anterior. Cámbialo por el Frontend API URL de tu propia app de Clerk (sección 5), sin `https://`. Luego, en Supabase Dashboard: Authentication > Sign In / Providers > Third-Party Auth > Add provider > Clerk, y pega tu dominio de Clerk. El cliente usa el token de la sesión de Clerk (`accessToken`); no hace falta crear usuarios en Supabase ni plantillas JWT.
6. Secrets de la edge function `nearby-places`:

```bash
npx supabase secrets set GOOGLE_PLACES_API_KEY=AIzaSyFAKE_places_key_000000000000000
npx supabase secrets set ALLOWED_ORIGINS=http://localhost:8081,https://TU-DOMINIO-WEB
```

- `GOOGLE_PLACES_API_KEY`: clave de servidor con Places API (New) habilitada (sección 6). Obligatoria.
- `ALLOWED_ORIGINS`: orígenes web permitidos, separados por comas. Si no se define, solo se permiten `http://localhost:8081` y `http://127.0.0.1:8081`. Añade el dominio donde publiques la web, si lo haces.

7. Despliega la función (el `verify_jwt = false` de `config.toml` es intencional: la función valida la clave publicable):

```bash
npx supabase functions deploy nearby-places
```

La función limita a 60 consultas a Places por día UTC y 12 por minuto, compartidas por todos los usuarios (tabla de contador creada por las migraciones).

8. Opcional: `supabase/tests/community_rls.sql` contiene pruebas SQL de las políticas RLS.

## 5. Clerk

1. Crea una cuenta en https://dashboard.clerk.com y una aplicación nueva (por ejemplo, «Cerca de mi»). El código usa correo y contraseña con verificación por código de correo; activa esa opción en el método de acceso.
2. Contraseña mínima: el código está configurado para 15 caracteres (`passwordMinimumLength`). Pon el mismo mínimo en Clerk (Configure > User & authentication > Password) o ajusta el valor en el código.
3. Activa la API nativa: Configure > Native applications > Enable Native API. Es requisito para la app móvil.
4. Copia la Publishable key (`pk_test_...`) a `EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY`. Anota el Frontend API URL para el paso 5 de Supabase.
5. No uses la clave `sk_` en la app.
6. Detalle de flujos: `docs/AUTENTICACION.md`.

Nota: una instancia de desarrollo (`pk_test_`) sirve para pruebas. Para publicar la app, crea la instancia de producción.

## 6. Google Cloud

1. Crea un proyecto en https://console.cloud.google.com y activa la facturación.
2. APIs y servicios > Biblioteca. Habilita:
   - Places API (New): búsqueda de lugares (la usa la edge function).
   - Maps JavaScript API: mapa web.
   - Maps SDK for Android: mapa en el APK.
3. APIs y servicios > Credenciales > Crear credenciales > Clave de API. Crea tres claves separadas:

| Clave | Va en | Restricción de API | Restricción de aplicación |
| --- | --- | --- | --- |
| Web | `EXPO_PUBLIC_GOOGLE_MAPS_WEB_KEY` | Solo Maps JavaScript API | Sitios web (referentes HTTP): `localhost:*` y tu dominio web |
| Android | `GOOGLE_MAPS_ANDROID_API_KEY` | Solo Maps SDK for Android | Aplicaciones Android: paquete `com.danielopalv.cercademi` + SHA-1 |
| Places (servidor) | Secret `GOOGLE_PLACES_API_KEY` de Supabase | Solo Places API (New) | Ninguna o por IP; nunca en la app |

4. SHA-1 de la clave de Android: se obtiene de las credenciales de EAS (sección 7):

```bash
eas credentials --platform android
```

Elige el perfil `preview` > Keystore > ver el keystore y copia la huella `SHA1 Fingerprint`. Si todavía no existe keystore, haz primero una compilación (EAS lo crea), y luego añade la huella a la clave de Android en Google Cloud.

5. Define cuotas y alertas de presupuesto en Google Cloud para evitar cargos inesperados.

## 7. EAS (compilar el APK)

El proyecto ya trae `owner: dAniElopalv`, `slug: cerca-de-mi`, paquete `com.danielopalv.cercademi` y sin `extra.eas.projectId`.

1. Inicia sesión y crea el proyecto en tu cuenta:

```bash
eas login
eas init
```

Si `eas init` falla por el owner, cambia en `app.json` `"owner": "dAniElopalv"` por minúsculas, `"owner": "danielopalv"`, y repite. `eas init` escribirá `extra.eas.projectId` en `app.json`.

2. Variables del entorno de build. `eas.json` usa el entorno `preview` para el perfil `preview`. Crea cada variable con `eas env:create` (ejemplos con valores falsos):

```bash
eas env:create --environment preview --name EXPO_PUBLIC_SUPABASE_URL --value https://abcdefghijklmnop.supabase.co --visibility plaintext
eas env:create --environment preview --name EXPO_PUBLIC_SUPABASE_ANON_KEY --value sb_publishable_AbCdEf1234567890 --visibility plaintext
eas env:create --environment preview --name EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY --value pk_test_ZmFrZS1jbGVyay1rZXkk --visibility plaintext
eas env:create --environment preview --name EXPO_PUBLIC_GOOGLE_MAPS_WEB_KEY --value AIzaSyFAKE_web_key_0000000000000000000 --visibility plaintext
eas env:create --environment preview --name GOOGLE_MAPS_ANDROID_API_KEY --value AIzaSyFAKE_android_key_00000000000000 --visibility sensitive
```

Si usas analítica o feedback, añade también `EXPO_PUBLIC_POSTHOG_KEY`, `EXPO_PUBLIC_POSTHOG_HOST` y `EXPO_PUBLIC_FEEDBACK_URL` con `--visibility plaintext`. Los archivos `.env` no se envían a EAS, por eso hay que crearlas aquí.

3. Compila el APK (perfil `preview`: distribución interna, formato `apk`, Node 24.22.1):

```bash
eas build --platform android --profile preview
```

4. La primera vez, EAS pregunta si genera el keystore: acepta. Después obtén el SHA-1 (sección 6, paso 4) y añádelo a la clave de Android.
5. Al terminar, abre el enlace de la compilación, descarga el `.apk` e instálalo en un Android. Comprueba inicio, acceso con Clerk, ubicación y búsqueda de lugares.
6. Para versiones siguientes, sube `expo.android.versionCode` en `app.json` antes de compilar. Más detalle: `docs/COMPILAR_APK.md`.

## 8. Ejecutar en local y pruebas

```bash
npm ci
npm run web        # navegador
npm run mobile     # Expo Go por red local (SDK 58)
npm run mobile:tunnel   # Expo Go por túnel
```

Comprobaciones:

```bash
npm run typecheck
npm run lint
npm run format:check
npm test
npm run check      # ejecuta las cuatro anteriores
```

Sin `.env` la app arranca, pero muestra avisos en lugar de lugares reales. Más detalle: `docs/DESARROLLO_LOCAL.md`.

## 9. Checklist final

- [ ] Node 24 instalado y `npm ci` sin errores.
- [ ] Repositorio nuevo en `https://github.com/dAniElopalv/cerca-de-mi` sin historial anterior; `user.name` y `user.email` propios.
- [ ] Proyecto Supabase creado, enlazado y con las migraciones aplicadas (`supabase db push`).
- [ ] `domain` de `supabase/config.toml` y proveedor Clerk de Supabase apuntan a tu app de Clerk.
- [ ] Secrets `GOOGLE_PLACES_API_KEY` y `ALLOWED_ORIGINS` configurados y `nearby-places` desplegada.
- [ ] Clerk: aplicación creada, API nativa activada, contraseña mínima coherente, clave pública en `.env`.
- [ ] Google Cloud: tres APIs habilitadas, tres claves con sus restricciones, Android con `com.danielopalv.cercademi` + SHA-1.
- [ ] PostHog (opcional): proyecto creado, `phc_` y host de tu región en `.env` y EAS.
- [ ] `.env` completo y no subido a Git.
- [ ] `eas login` y `eas init` hechos; variables del entorno `preview` creadas con `eas env:create`.
- [ ] APK compilado, instalado y probado en un teléfono.
- [ ] `npm run check` pasa.
