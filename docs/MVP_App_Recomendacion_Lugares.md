# 📍 Cerca de Mí — MVP de App Móvil de Recomendación de Lugares

> Nombre provisional: **"Cerca de Mí"** (cámbialo cuando elijas el nombre definitivo).
> **Estado actual:** MVP en **pruebas privadas**. Se distribuirá como **PWA (web instalable) en Firebase Hosting** y como **APK en Firebase App Distribution** solo para testers invitados. **Por ahora no se publicará en Google Play ni en App Store**, pero el proyecto se diseña para **cumplir sus políticas** y poder publicarse después sin rehacer nada.
>
> Documento de planeación del MVP. Los precios, límites y políticas de terceros cambian con frecuencia: verifícalos en las páginas oficiales antes de publicar.

---

## Tabla de contenido

1. [Idea del proyecto](#1-idea-del-proyecto)
2. [Alcance del MVP](#2-alcance-del-mvp)
3. [Proceso de desarrollo](#3-proceso-de-desarrollo)
4. [Herramientas y stack tecnológico](#4-herramientas-y-stack-tecnológico)
5. [Los 3 servicios en la nube](#5-los-3-servicios-en-la-nube)
6. [Estructura del proyecto](#6-estructura-del-proyecto)
7. [Base de datos SQL](#7-base-de-datos-sql)
8. [Diagrama Entidad-Relación](#8-diagrama-entidad-relación)
9. [Algoritmo de ranking](#9-algoritmo-de-ranking)
10. [Configuración de Expo, manifest y PWA](#10-configuración-de-expo-manifest-y-pwa)
11. [Distribución: PWA en Firebase, APK de prueba y ruta a tiendas](#11-distribución-pwa-en-firebase-apk-de-prueba-y-ruta-a-tiendas)
12. [Políticas de Apple App Store y Google Play](#12-políticas-de-apple-app-store-y-google-play)
13. [Aviso de Privacidad](#13-aviso-de-privacidad)
14. [Términos y Condiciones](#14-términos-y-condiciones)
15. [Costos estimados](#15-costos-estimados)
16. [Riesgos y siguientes pasos](#16-riesgos-y-siguientes-pasos)
---

## 1. Idea del proyecto

Una aplicación móvil tipo "Google Maps" enfocada en **recomendar lugares cercanos según lo que el usuario necesita**.

**Flujo principal:**

1. El usuario abre la app y elige una categoría (cafetería, farmacia, restaurante, gasolinera, etc.).
2. La app **solicita permiso de ubicación**.
3. Con la ubicación obtenida, la app muestra los lugares cercanos de esa categoría en un mapa y en una lista.
4. La lista se **ordena colocando primero los mejor calificados** (considerando también la cercanía).
5. Los usuarios registrados pueden **calificar (1 a 5 estrellas) y comentar** cada lugar.

**Problema que resuelve:** encontrar rápido el mejor lugar cercano para una necesidad concreta, con opiniones de una comunidad.

**Propuesta de valor:** recomendaciones filtradas por necesidad + ranking por calidad + reseñas de la comunidad de la propia app.

**Modalidad de distribución (fase actual):** la app se comparte solo con **usuarios de prueba invitados**, por dos vías:

- **PWA** (aplicación web instalable) alojada en **Firebase Hosting**: funciona en iPhone, Android y computadora desde el navegador, y puede "instalarse" en la pantalla de inicio.
- **APK** para Android, distribuido con **Firebase App Distribution**.

Más adelante, si la idea se valida, se publicará en las tiendas.
---

## 2. Alcance del MVP

### Incluido

- App React Native (Expo) que corre en **Android (APK)** y en **web/PWA**.
- Registro e inicio de sesión (correo/contraseña y opcionalmente Google).
- Solicitud de permiso de ubicación (solo mientras la app está en uso; en web lo pide el navegador).
- Búsqueda de lugares cercanos por categoría.
- Mapa con marcadores + lista ordenada por puntaje.
- Detalle del lugar (nombre, dirección, calificación, reseñas).
- Crear, editar y eliminar reseñas propias (calificación + comentario).
- Reportar reseñas inapropiadas y bloquear usuarios.
- Eliminar cuenta desde la app.
- Pantallas de Aviso de Privacidad y Términos y Condiciones (también como páginas públicas en Firebase Hosting).
- Aviso visible de "versión de pruebas (beta)" y canal de feedback para testers.
- PWA instalable (manifest web + service worker básico).

### Fuera del MVP actual

- **Publicación en Google Play y App Store** (queda como etapa futura, ver sección 11.4).
- App nativa para iPhone distribuida como archivo (requiere cuenta de Apple Developer); los usuarios de iPhone usarán la PWA.
- Fotos en reseñas, favoritos, notificaciones push, modo offline completo, rutas paso a paso, panel de administración web, modelo de negocio (publicidad o lugares patrocinados).
---

## 3. Proceso de desarrollo

Metodología sugerida: **iterativa en sprints de 1–2 semanas**.

| Fase | Duración aprox. | Entregables |
|---|---|---|
| **0. Descubrimiento** | 1 semana | Validar idea, definir categorías iniciales, bocetos de pantallas (Figma) |
| **1. Configuración** | 1 semana | Repositorio, proyecto Expo, proyecto Supabase, proyecto Firebase, claves de Google Cloud, CI básico |
| **2. Autenticación** | 1 semana | Registro, login, recuperación de contraseña, perfil, eliminar cuenta |
| **3. Mapa y ubicación** | 1–2 semanas | Permiso de ubicación, mapa nativo y mapa web, búsqueda de lugares cercanos |
| **4. Reseñas y ranking** | 1–2 semanas | CRUD de reseñas, cálculo de puntaje, orden de la lista |
| **5. Moderación y legal** | 1 semana | Reportar/bloquear, aviso de privacidad, términos, pantalla de consentimiento |
| **6. PWA** | 3–5 días | Manifest web, íconos, service worker, prueba de instalación en Android, iPhone y escritorio |
| **7. Beta privada** | 1–2 semanas | Despliegue en Firebase Hosting, APK en App Distribution, invitar testers, recoger feedback y corregir errores |
| **8. (Futura) Publicación en tiendas** | 1–2 semanas | Cuentas de desarrollador, fichas de tienda, revisión de Apple y Google (ver 11.4) |

### Flujo de trabajo con Git

- Rama `main` (estable) y `develop` (integración).
- Una rama por funcionalidad: `feature/login`, `feature/mapa`, etc.
- Pull Request + revisión antes de fusionar.
- Commits siguiendo *Conventional Commits* (`feat:`, `fix:`, `docs:`).

### Definición de "terminado" por funcionalidad

- Funciona en **Android y en web (PWA)**; en iPhone se valida mediante Safari/PWA.
- Maneja errores (sin internet, permiso denegado, sin resultados).
- No expone claves secretas en el código.
- Probada manualmente con una lista de casos.
---

## 4. Herramientas y stack tecnológico

| Capa | Herramienta |
|---|---|
| Framework | **React Native** con **Expo** (SDK vigente) |
| Lenguaje | **TypeScript** |
| Arranque en desarrollo | `npx expo start` (tecla `w` para abrir la versión web) |
| Plataformas objetivo | Android (APK) y web/PWA (Android, iPhone, escritorio) |
| Navegación | Expo Router |
| Mapa nativo | `react-native-maps` |
| Mapa web | `@vis.gl/react-google-maps` (Google Maps JavaScript API) |
| Ubicación | `expo-location` (en web usa la geolocalización del navegador y requiere **HTTPS**) |
| Estado y datos | TanStack Query + Zustand (opcional) |
| Formularios y validación | React Hook Form + Zod |
| Cliente backend | `@supabase/supabase-js` |
| Persistencia de sesión | `@react-native-async-storage/async-storage` (funciona también en web) |
| Exportar a web | `npx expo export --platform web` |
| Hosting de la PWA | **Firebase Hosting** (`firebase-tools`) |
| Compilar el APK | EAS Build, perfil `preview` (también se puede compilar localmente) |
| Distribuir el APK | **Firebase App Distribution** |
| Diseño | Figma |
| Control de versiones | Git + GitHub |
| Calidad | ESLint, Prettier, Jest |
| Monitoreo de errores (opcional) | Sentry (plan gratuito) |

> **Importante:** `react-native-maps` **no funciona en web**. Se usan archivos por plataforma (`MapView.native.tsx` y `MapView.web.tsx`), ver sección 10.3. Igualmente, `expo-secure-store` no existe en web, por eso se usa AsyncStorage.

### Comandos iniciales

```bash
# Crear el proyecto
npx create-expo-app@latest cerca-de-mi --template blank-typescript
cd cerca-de-mi

# Dependencias de la app (incluye soporte web)
npx expo install expo-location react-native-maps @react-native-async-storage/async-storage react-native-web react-dom @expo/metro-runtime
npm install @supabase/supabase-js @tanstack/react-query zod react-hook-form @vis.gl/react-google-maps

# Herramientas de línea de comandos
npm install -g firebase-tools eas-cli

# Iniciar en desarrollo
npx expo start
```

> Para probar rápido en celular usa **Expo Go**; para web presiona `w` en la terminal. Para probar mapas nativos y permisos como en producción usa un **development build** con EAS.
---

## 5. Los 3 servicios en la nube

### ☁️ 1) Supabase — Backend, autenticación y base de datos

- **Base de datos PostgreSQL** administrada (SQL) con la extensión **PostGIS** para consultas geográficas.
- **Supabase Auth**: registro, login, recuperación de contraseña, proveedores OAuth.
- **Row Level Security (RLS)**: reglas de seguridad por fila directamente en la base de datos.
- **Edge Functions**: lógica del servidor (por ejemplo, llamar a Google Places sin exponer la clave).
- Plan gratuito suficiente para un MVP.

### 🔥 2) Firebase — Publicación como web/PWA y distribución a testers

Se usa **solo** para publicar y distribuir (la base de datos sigue siendo SQL en Supabase, por eso no se usan Firestore ni Firebase Auth).

- **Firebase Hosting**: aloja la PWA con **HTTPS**, CDN y dominio gratuito (`tu-proyecto.web.app`). El HTTPS es obligatorio para que el navegador permita la geolocalización y la instalación como PWA. También aloja las páginas públicas de **Política de privacidad** y **Términos**.
- **Canales de vista previa** (*preview channels*): URLs temporales para que los testers prueben una versión sin afectar la principal.
- **Firebase App Distribution**: envía el **APK** a los testers por correo o enlace, con notas de versión, sin pasar por Play Store.
- Opcional: Crashlytics. Si agregas Analytics o Crashlytics, debes reflejarlo en el Aviso de Privacidad y, al publicar en tiendas, en los formularios de datos.
- Plan gratuito (Spark) con límites de almacenamiento y transferencia; verifícalos en la página de precios de Firebase.

### 🗺️ 3) Google Maps Platform — Mapas y datos de lugares

- **Places API (New)**: búsqueda de lugares cercanos (*Nearby Search*).
- **Maps JavaScript API**: mapa en la versión web/PWA.
- **Maps SDK for Android** (y para iOS en el futuro): mapa nativo.
- Límite gratuito mensual por categoría de producto; después se cobra por uso.
- **Buenas prácticas:** una clave por plataforma, restringida correctamente (ver tabla en 10.6), **presupuesto y alertas** en Google Cloud Console y cuotas diarias.
- Alternativa gratuita para evitar costos: OpenStreetMap + Leaflet/MapLibre (sin calificaciones propias de inicio).

> **Herramienta de apoyo (no cuenta como servicio principal):** **EAS Build** de Expo sirve para compilar el APK en la nube con plan gratuito limitado. Si prefieres no usarlo, puedes compilar localmente con Android Studio (`npx expo run:android --variant release`).

### Arquitectura general

```mermaid
flowchart LR
    T1[Testers Android<br/>APK] --> A
    T2[Testers iPhone / PC<br/>PWA en navegador] --> FH
    FAD[Firebase<br/>App Distribution] -->|APK| T1
    FH[Firebase Hosting<br/>HTTPS + PWA] --> A
    A[App React Native / Expo<br/>nativa y web] -->|Auth + CRUD reseñas| B[(Supabase<br/>PostgreSQL + Auth)]
    A -->|Búsqueda de lugares| C[Edge Function<br/>Supabase]
    C -->|Nearby Search| D[Google Places API]
    A -->|Mapa| E[Google Maps<br/>JS API / SDK]
    EAS[EAS Build<br/>solo compila el APK] --> FAD
```

> **Importante:** la clave de Google Places que se usa para buscar lugares debe vivir en la **Edge Function** (servidor), no dentro de la app ni de la web. Solo las claves de mapa van en el cliente, y siempre restringidas.
---

## 6. Estructura del proyecto

```
cerca-de-mi/
├── app/                          # Pantallas (Expo Router)
│   ├── _layout.tsx               # Layout raíz + proveedores + registro del service worker
│   ├── +html.tsx                 # HTML base de la web (manifest, meta tags PWA)
│   ├── index.tsx                 # Pantalla de inicio / categorías
│   ├── (auth)/
│   │   ├── login.tsx
│   │   ├── register.tsx
│   │   └── forgot-password.tsx
│   ├── (tabs)/
│   │   ├── explore.tsx           # Mapa + lista de lugares
│   │   ├── favorites.tsx         # (futuro)
│   │   └── profile.tsx           # Perfil, eliminar cuenta, legales, feedback
│   ├── place/
│   │   └── [id].tsx              # Detalle del lugar + reseñas
│   └── legal/
│       ├── privacy.tsx           # Aviso de privacidad
│       └── terms.tsx             # Términos y condiciones
├── public/                       # Archivos estáticos que se copian a la web
│   ├── manifest.json             # Manifest de la PWA
│   ├── sw.js                     # Service worker
│   ├── privacy.html              # Política de privacidad pública (URL para tiendas)
│   ├── terms.html                # Términos públicos
│   └── icons/
│       ├── icon-192.png
│       ├── icon-512.png
│       └── icon-maskable-512.png
├── src/
│   ├── components/
│   │   ├── PlaceCard.tsx, RatingStars.tsx, ReviewItem.tsx, BetaBanner.tsx
│   │   ├── MapView.native.tsx    # react-native-maps (Android/iOS)
│   │   ├── MapView.web.tsx       # Google Maps JS API (web/PWA)
│   │   └── MapView.types.ts      # Props compartidas
│   ├── hooks/                    # useLocation, usePlaces, useAuth, useReviews
│   ├── services/
│   │   ├── supabase.ts           # Cliente de Supabase
│   │   ├── places.service.ts     # Llamadas a la Edge Function de lugares
│   │   └── reviews.service.ts    # CRUD de reseñas
│   ├── utils/
│   │   ├── ranking.ts            # Puntaje bayesiano + distancia
│   │   └── distance.ts           # Fórmula de Haversine
│   ├── constants/                # Categorías, colores, textos
│   ├── types/                    # Tipos TypeScript
│   └── store/                    # Estado global (Zustand)
├── supabase/
│   ├── migrations/
│   │   └── 0001_init.sql
│   ├── functions/
│   │   └── nearby-places/
│   │       └── index.ts          # Edge Function (llama a Google Places)
│   └── seed.sql
├── assets/                       # Íconos, splash, imágenes
├── docs/                         # Este documento, capturas, diagramas
├── app.json                      # Configuración de Expo (genera el manifest nativo)
├── eas.json                      # Perfiles de compilación EAS
├── firebase.json                 # Configuración de Firebase Hosting
├── .firebaserc                   # Proyecto de Firebase asociado
├── .env.example                  # Variables de entorno (sin secretos reales)
├── tsconfig.json
├── package.json
└── README.md
```
---

## 7. Base de datos SQL

**Motor:** PostgreSQL (vía Supabase) con extensiones `postgis` y `pgcrypto`.

### Decisión de diseño

- Los **lugares** vienen de Google Places. Los términos de Google limitan lo que puedes almacenar de forma permanente: normalmente solo el **`google_place_id`**. Por eso la tabla `places` guarda el identificador y datos mínimos propios, y los datos de Google (nombre, dirección, etc.) se **consultan al momento**. Verifica los términos vigentes antes de decidir qué columnas conservar.
- Las **reseñas y calificaciones** son contenido de **tus usuarios**, y esas sí se guardan en tu base de datos.
- La tabla `profiles` extiende a `auth.users` de Supabase (la contraseña nunca se guarda en tus tablas).

### Script de creación

```sql
-- =========================================================
-- 0001_init.sql  |  Cerca de Mí
-- =========================================================
create extension if not exists postgis;
create extension if not exists pgcrypto;

-- ---------- Perfiles (extiende auth.users) ----------
create table public.profiles (
  id             uuid primary key references auth.users(id) on delete cascade,
  display_name   varchar(60)  not null,
  avatar_url     text,
  accepted_terms_at   timestamptz not null,
  accepted_privacy_at timestamptz not null,
  terms_version       varchar(20) not null,
  created_at     timestamptz not null default now(),
  updated_at     timestamptz not null default now()
);

-- ---------- Categorías ----------
create table public.categories (
  id          serial primary key,
  slug        varchar(40) unique not null,      -- 'cafeteria'
  name        varchar(60) not null,             -- 'Cafetería'
  google_type varchar(60) not null,             -- 'cafe' (tipo de Google Places)
  icon        varchar(40),
  is_active   boolean not null default true
);

-- ---------- Lugares (datos mínimos propios) ----------
create table public.places (
  id               uuid primary key default gen_random_uuid(),
  google_place_id  varchar(255) unique not null,
  category_id      int references public.categories(id),
  location         geography(Point, 4326),      -- opcional, para consultas geográficas propias
  review_count     int          not null default 0,
  rating_avg       numeric(3,2) not null default 0 check (rating_avg between 0 and 5),
  created_at       timestamptz  not null default now()
);
create index idx_places_location on public.places using gist (location);
create index idx_places_category on public.places (category_id);

-- ---------- Reseñas ----------
create table public.reviews (
  id          uuid primary key default gen_random_uuid(),
  place_id    uuid not null references public.places(id) on delete cascade,
  user_id     uuid not null references public.profiles(id) on delete cascade,
  rating      smallint not null check (rating between 1 and 5),
  comment     varchar(1000),
  is_hidden   boolean not null default false,   -- moderación
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now(),
  unique (place_id, user_id)                    -- una reseña por usuario y lugar
);
create index idx_reviews_place on public.reviews (place_id, created_at desc);
create index idx_reviews_user  on public.reviews (user_id);

-- ---------- Reportes de reseñas (moderación) ----------
create table public.review_reports (
  id           uuid primary key default gen_random_uuid(),
  review_id    uuid not null references public.reviews(id) on delete cascade,
  reporter_id  uuid not null references public.profiles(id) on delete cascade,
  reason       varchar(30) not null
               check (reason in ('spam','ofensivo','falso','acoso','otro')),
  details      varchar(500),
  status       varchar(15) not null default 'pendiente'
               check (status in ('pendiente','revisado','descartado')),
  created_at   timestamptz not null default now(),
  unique (review_id, reporter_id)
);

-- ---------- Bloqueo de usuarios ----------
create table public.user_blocks (
  blocker_id  uuid not null references public.profiles(id) on delete cascade,
  blocked_id  uuid not null references public.profiles(id) on delete cascade,
  created_at  timestamptz not null default now(),
  primary key (blocker_id, blocked_id),
  check (blocker_id <> blocked_id)
);

-- ---------- Trigger: recalcular promedio y conteo del lugar ----------
create or replace function public.refresh_place_rating() returns trigger
language plpgsql as $$
declare pid uuid := coalesce(new.place_id, old.place_id);
begin
  update public.places p
     set review_count = s.cnt,
         rating_avg   = coalesce(s.avg_rating, 0)
    from (select count(*) cnt, round(avg(rating)::numeric, 2) avg_rating
            from public.reviews
           where place_id = pid and is_hidden = false) s
   where p.id = pid;
  return null;
end $$;

create trigger trg_reviews_rating
after insert or update or delete on public.reviews
for each row execute function public.refresh_place_rating();

-- ---------- Seguridad: Row Level Security ----------
alter table public.profiles       enable row level security;
alter table public.reviews        enable row level security;
alter table public.review_reports enable row level security;
alter table public.user_blocks    enable row level security;
alter table public.places         enable row level security;
alter table public.categories     enable row level security;

-- Lectura pública de categorías, lugares y reseñas visibles
create policy "categorias_lectura" on public.categories for select using (true);
create policy "lugares_lectura"    on public.places     for select using (true);
create policy "resenas_lectura"    on public.reviews    for select using (is_hidden = false);

-- Cada usuario gestiona solo su perfil y sus reseñas
create policy "perfil_propio_select" on public.profiles for select using (true);
create policy "perfil_propio_update" on public.profiles for update using (auth.uid() = id);
create policy "resena_insert" on public.reviews for insert with check (auth.uid() = user_id);
create policy "resena_update" on public.reviews for update using (auth.uid() = user_id);
create policy "resena_delete" on public.reviews for delete using (auth.uid() = user_id);

-- Reportes y bloqueos: solo los del propio usuario
create policy "reporte_insert" on public.review_reports for insert with check (auth.uid() = reporter_id);
create policy "reporte_select" on public.review_reports for select using (auth.uid() = reporter_id);
create policy "bloqueo_all"    on public.user_blocks    for all
  using (auth.uid() = blocker_id) with check (auth.uid() = blocker_id);
```

### Datos iniciales (`seed.sql`)

```sql
insert into public.categories (slug, name, google_type, icon) values
  ('cafeteria',   'Cafetería',   'cafe',            'coffee'),
  ('restaurante', 'Restaurante', 'restaurant',      'utensils'),
  ('farmacia',    'Farmacia',    'pharmacy',        'pill'),
  ('gasolinera',  'Gasolinera',  'gas_station',     'fuel'),
  ('supermercado','Supermercado','supermarket',     'shopping-cart'),
  ('banco_cajero','Cajero/Banco','atm',             'landmark');
```

### Diccionario de datos (resumen)

| Tabla | Propósito | Datos personales |
|---|---|---|
| `profiles` | Datos públicos del usuario y registro de aceptación legal | Nombre visible, avatar |
| `categories` | Catálogo de tipos de lugar | No |
| `places` | Referencia a lugares y agregados de calificación | No |
| `reviews` | Calificación y comentario de cada usuario | Sí (contenido generado por el usuario) |
| `review_reports` | Reportes de contenido inapropiado | Sí (quién reporta) |
| `user_blocks` | Usuarios bloqueados por otro usuario | Sí |

> El correo electrónico y la contraseña (cifrada) residen en `auth.users`, gestionada por Supabase Auth.

---

## 8. Diagrama Entidad-Relación

```mermaid
erDiagram
    AUTH_USERS ||--|| PROFILES : "extiende"
    PROFILES ||--o{ REVIEWS : "escribe"
    PLACES ||--o{ REVIEWS : "recibe"
    CATEGORIES ||--o{ PLACES : "clasifica"
    REVIEWS ||--o{ REVIEW_REPORTS : "es reportada en"
    PROFILES ||--o{ REVIEW_REPORTS : "reporta"
    PROFILES ||--o{ USER_BLOCKS : "bloquea (blocker)"
    PROFILES ||--o{ USER_BLOCKS : "es bloqueado (blocked)"

    AUTH_USERS {
        uuid id PK
        string email
        string encrypted_password
    }
    PROFILES {
        uuid id PK, FK
        varchar display_name
        text avatar_url
        timestamptz accepted_terms_at
        timestamptz accepted_privacy_at
        varchar terms_version
        timestamptz created_at
        timestamptz updated_at
    }
    CATEGORIES {
        int id PK
        varchar slug UK
        varchar name
        varchar google_type
        varchar icon
        boolean is_active
    }
    PLACES {
        uuid id PK
        varchar google_place_id UK
        int category_id FK
        geography location
        int review_count
        numeric rating_avg
        timestamptz created_at
    }
    REVIEWS {
        uuid id PK
        uuid place_id FK
        uuid user_id FK
        smallint rating
        varchar comment
        boolean is_hidden
        timestamptz created_at
        timestamptz updated_at
    }
    REVIEW_REPORTS {
        uuid id PK
        uuid review_id FK
        uuid reporter_id FK
        varchar reason
        varchar details
        varchar status
        timestamptz created_at
    }
    USER_BLOCKS {
        uuid blocker_id PK, FK
        uuid blocked_id PK, FK
        timestamptz created_at
    }
```

**Cardinalidades clave:**

- Un usuario escribe **muchas** reseñas, pero **una sola por lugar** (`unique(place_id, user_id)`).
- Un lugar tiene **muchas** reseñas y pertenece a **una** categoría.
- Una reseña puede recibir **muchos** reportes, pero cada usuario la reporta una sola vez.

---

## 9. Algoritmo de ranking

Para que los mejor calificados aparezcan primero **sin que un lugar con una sola reseña de 5★ supere injustamente a uno con 500 reseñas de 4.7★**, se usa un **promedio bayesiano** combinado con la distancia.

```
promedio_bayesiano = (v / (v + m)) * R + (m / (v + m)) * C
puntaje_final      = promedio_bayesiano - (peso_distancia * distancia_km)
```

| Variable | Significado |
|---|---|
| `R` | Promedio de calificaciones del lugar |
| `v` | Número de reseñas del lugar |
| `m` | Mínimo de reseñas para ser "confiable" (ej. 10) |
| `C` | Promedio general de todos los lugares (ej. 4.0) |
| `peso_distancia` | Qué tanto penaliza la lejanía (ej. 0.15 por km) |

### Implementación (`src/utils/ranking.ts`)

```ts
export type PlaceScoreInput = {
  ratingAvg: number;     // R
  reviewCount: number;   // v
  distanceKm: number;
};

const M = 10;               // mínimo de reseñas
const C = 4.0;              // promedio global
const DISTANCE_WEIGHT = 0.15;

export function computeScore({ ratingAvg, reviewCount, distanceKm }: PlaceScoreInput): number {
  const v = reviewCount;
  const bayes = (v / (v + M)) * ratingAvg + (M / (v + M)) * C;
  return bayes - DISTANCE_WEIGHT * distanceKm;
}

export function sortByScore<T extends PlaceScoreInput>(places: T[]): T[] {
  return [...places].sort((a, b) => computeScore(b) - computeScore(a));
}
```

> **Nota sobre el origen de la calificación:** si en el MVP combinas la calificación de Google con la de tus usuarios, muestra claramente cuál es cuál. Si no usas la de Google, empezarás con lugares sin calificar (problema de "arranque en frío"); en ese caso puedes mostrarlos al final con la etiqueta "Sé el primero en calificar".

---

## 10. Configuración de Expo, manifest y PWA

Hay **dos manifests distintos**:

| Plataforma | Manifest | Cómo se define |
|---|---|---|
| **Android / iOS (nativo)** | `AndroidManifest.xml` / `Info.plist` | **No se editan a mano**: se configuran en `app.json` y Expo los genera al compilar (*prebuild*) |
| **Web / PWA** | `manifest.json` (Web App Manifest) | Se escribe en `public/manifest.json` y se enlaza desde `app/+html.tsx` |

### 10.1 `app.json`

```json
{
  "expo": {
    "name": "Cerca de Mí",
    "slug": "cerca-de-mi",
    "version": "0.1.0",
    "orientation": "portrait",
    "icon": "./assets/icon.png",
    "scheme": "cercademi",
    "userInterfaceStyle": "automatic",
    "splash": {
      "image": "./assets/splash.png",
      "resizeMode": "contain",
      "backgroundColor": "#ffffff"
    },
    "ios": {
      "bundleIdentifier": "com.tuempresa.cercademi",
      "buildNumber": "1",
      "supportsTablet": false,
      "config": { "googleMapsApiKey": "IOS_MAPS_KEY_RESTRINGIDA" },
      "infoPlist": {
        "NSLocationWhenInUseUsageDescription": "Usamos tu ubicación para mostrarte los lugares más cercanos que necesitas. No se comparte con otros usuarios.",
        "ITSAppUsesNonExemptEncryption": false
      }
    },
    "android": {
      "package": "com.tuempresa.cercademi",
      "versionCode": 1,
      "adaptiveIcon": {
        "foregroundImage": "./assets/adaptive-icon.png",
        "backgroundColor": "#ffffff"
      },
      "permissions": ["ACCESS_COARSE_LOCATION", "ACCESS_FINE_LOCATION"],
      "config": { "googleMaps": { "apiKey": "ANDROID_MAPS_KEY_RESTRINGIDA" } }
    },
    "web": {
      "bundler": "metro",
      "output": "single",
      "favicon": "./assets/favicon.png",
      "name": "Cerca de Mí",
      "shortName": "Cerca de Mí",
      "themeColor": "#0F766E",
      "backgroundColor": "#ffffff"
    },
    "plugins": [
      "expo-router",
      [
        "expo-location",
        {
          "locationWhenInUsePermission": "Usamos tu ubicación para mostrarte los lugares más cercanos que necesitas."
        }
      ]
    ],
    "extra": { "eas": { "projectId": "TU_PROJECT_ID" } }
  }
}
```

**Puntos importantes:**

- `ios.*` se deja configurado desde ahora aunque no compiles iOS todavía; así no habrá que rehacerlo al publicar.
- `android.package` y `ios.bundleIdentifier` deben ser **únicos y no cambiar** después de publicar. Aunque hoy solo repartas el APK, usa el identificador definitivo.
- `android.versionCode` se incrementa en **cada APK** que subas a App Distribution (y luego a Play).
- Pide **solo** los permisos necesarios; no uses ubicación en segundo plano.
- `output: "single"` genera una aplicación de una sola página (SPA), compatible con la regla de reescritura de Firebase Hosting. Verifica en la documentación de Expo Router que `+html.tsx` aplica al modo de salida que elijas.

### 10.2 Archivos de la PWA

**`public/manifest.json`**

```json
{
  "name": "Cerca de Mí",
  "short_name": "Cerca de Mí",
  "description": "Encuentra los mejores lugares cerca de ti.",
  "lang": "es",
  "start_url": "/",
  "scope": "/",
  "display": "standalone",
  "orientation": "portrait",
  "background_color": "#ffffff",
  "theme_color": "#0F766E",
  "icons": [
    { "src": "/icons/icon-192.png", "sizes": "192x192", "type": "image/png" },
    { "src": "/icons/icon-512.png", "sizes": "512x512", "type": "image/png" },
    { "src": "/icons/icon-maskable-512.png", "sizes": "512x512", "type": "image/png", "purpose": "maskable" }
  ]
}
```

**`app/+html.tsx`** (enlaza el manifest y agrega metadatos para iPhone)

```tsx
import { ScrollViewStyleReset } from 'expo-router/html';
import { type PropsWithChildren } from 'react';

export default function Root({ children }: PropsWithChildren) {
  return (
    <html lang="es">
      <head>
        <meta charSet="utf-8" />
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, shrink-to-fit=no, viewport-fit=cover"
        />
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#0F766E" />
        <link rel="apple-touch-icon" href="/icons/icon-192.png" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-title" content="Cerca de Mí" />
        <ScrollViewStyleReset />
      </head>
      <body>{children}</body>
    </html>
  );
}
```

**`public/sw.js`** (service worker mínimo: red primero, caché de respaldo)

```js
const CACHE = 'cerca-de-mi-v1'; // sube el número en cada despliegue
const SHELL = ['/', '/index.html', '/manifest.json'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)));
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  // Solo archivos de nuestro propio dominio; las llamadas a Supabase y Google no se cachean
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  e.respondWith(
    fetch(req)
      .then((res) => {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(req, copy));
        return res;
      })
      .catch(() => caches.match(req).then((r) => r || caches.match('/index.html')))
  );
});
```

**Registro en `app/_layout.tsx`**

```tsx
import { useEffect } from 'react';
import { Platform } from 'react-native';

// dentro del componente raíz:
useEffect(() => {
  if (Platform.OS === 'web' && 'serviceWorker' in navigator) {
    navigator.serviceWorker.register('/sw.js').catch(console.warn);
  }
}, []);
```

**Requisitos para que sea instalable:** servirse por HTTPS (Firebase Hosting lo da), tener `manifest.json` válido con íconos de 192 y 512 px, y registrar un service worker. Puedes verificarlo con **Lighthouse** (Chrome DevTools → pestaña Lighthouse → categoría PWA/Instalabilidad).

### 10.3 Mapa multiplataforma

Se crean dos archivos con el mismo nombre; Expo/Metro elige automáticamente `.native.tsx` en Android/iOS y `.web.tsx` en web.

**`src/components/MapView.types.ts`**

```ts
export type MapPlace = { id: string; name: string; lat: number; lng: number };

export type PlacesMapProps = {
  center: { lat: number; lng: number };
  places: MapPlace[];
  onSelectPlace: (id: string) => void;
};
```

**`src/components/MapView.native.tsx`**

```tsx
import MapView, { Marker } from 'react-native-maps';
import type { PlacesMapProps } from './MapView.types';

export default function PlacesMap({ center, places, onSelectPlace }: PlacesMapProps) {
  return (
    <MapView
      style={{ flex: 1 }}
      initialRegion={{
        latitude: center.lat,
        longitude: center.lng,
        latitudeDelta: 0.02,
        longitudeDelta: 0.02,
      }}
      showsUserLocation
    >
      {places.map((p) => (
        <Marker
          key={p.id}
          coordinate={{ latitude: p.lat, longitude: p.lng }}
          title={p.name}
          onPress={() => onSelectPlace(p.id)}
        />
      ))}
    </MapView>
  );
}
```

**`src/components/MapView.web.tsx`**

```tsx
import { APIProvider, Map, AdvancedMarker } from '@vis.gl/react-google-maps';
import type { PlacesMapProps } from './MapView.types';

export default function PlacesMap({ center, places, onSelectPlace }: PlacesMapProps) {
  return (
    <APIProvider apiKey={process.env.EXPO_PUBLIC_GOOGLE_MAPS_WEB_KEY!}>
      <Map
        style={{ width: '100%', height: '100%' }}
        defaultCenter={{ lat: center.lat, lng: center.lng }}
        defaultZoom={15}
        mapId="DEMO_MAP_ID"
        gestureHandling="greedy"
      >
        {places.map((p) => (
          <AdvancedMarker
            key={p.id}
            position={{ lat: p.lat, lng: p.lng }}
            title={p.name}
            onClick={() => onSelectPlace(p.id)}
          />
        ))}
      </Map>
    </APIProvider>
  );
}
```

> Para usar un estilo propio de mapa, crea un **Map ID** en Google Cloud Console y reemplaza `DEMO_MAP_ID`.

### 10.4 Cliente de Supabase (nativo y web)

```ts
// src/services/supabase.ts
import 'react-native-url-polyfill/auto';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient } from '@supabase/supabase-js';

export const supabase = createClient(
  process.env.EXPO_PUBLIC_SUPABASE_URL!,
  process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY!, // la clave "anon" es pública; la protege RLS
  {
    auth: {
      storage: AsyncStorage, // en web usa localStorage internamente
      autoRefreshToken: true,
      persistSession: true,
      detectSessionInUrl: false,
    },
  }
);
```

Instala también `react-native-url-polyfill`. **Nunca** pongas la clave `service_role` de Supabase en la app ni en la web.

Si llamas a la Edge Function desde el navegador, la función debe responder las cabeceras **CORS** (usando `supabase.functions.invoke` y devolviendo `Access-Control-Allow-Origin` en la función).

### 10.5 Solicitar la ubicación

```ts
import * as Location from 'expo-location';

export async function getUserLocation() {
  const { status } = await Location.requestForegroundPermissionsAsync();
  if (status !== 'granted') {
    throw new Error('PERMISO_DENEGADO'); // mostrar alternativa: buscar por ciudad/colonia
  }
  const pos = await Location.getCurrentPositionAsync({
    accuracy: Location.Accuracy.Balanced,
  });
  return { lat: pos.coords.latitude, lng: pos.coords.longitude };
}
```

> En web, el navegador muestra su propio cuadro de permiso y **solo funciona bajo HTTPS** (o en `localhost`). Si el usuario lo niega, la app debe seguir funcionando con búsqueda manual.

### 10.6 Claves de API: una por plataforma y restringidas

| Clave | Dónde vive | Restricción |
|---|---|---|
| Maps JavaScript API (web) | Variable `EXPO_PUBLIC_GOOGLE_MAPS_WEB_KEY` en el cliente web | **Referentes HTTP**: `tu-proyecto.web.app/*`, `tu-proyecto.firebaseapp.com/*`, `localhost:*` para desarrollo; solo la API "Maps JavaScript" |
| Maps SDK for Android | `app.json` → `android.config` | Aplicación Android: `package` + huella **SHA-1**; solo "Maps SDK for Android" |
| Maps SDK for iOS | `app.json` → `ios.config` | Bundle ID; solo "Maps SDK for iOS" |
| Places API (New) | **Secreto en la Edge Function** de Supabase | Restringida a "Places API (New)" |

> Todo lo que lleva el prefijo `EXPO_PUBLIC_` queda **visible** en el código del navegador. Por eso estas claves deben estar restringidas y con presupuesto/alertas activos.

### 10.7 `eas.json`

```json
{
  "cli": { "version": ">= 12.0.0" },
  "build": {
    "development": {
      "developmentClient": true,
      "distribution": "internal"
    },
    "preview": {
      "distribution": "internal",
      "android": { "buildType": "apk" }
    },
    "production": {
      "autoIncrement": true,
      "android": { "buildType": "app-bundle" }
    }
  },
  "submit": {
    "production": {}
  }
}
```

- `preview` genera el **APK** que se reparte a los testers (fase actual).
- `production` genera el **AAB** que pedirá Google Play (fase futura).
---

## 11. Distribución: PWA en Firebase, APK de prueba y ruta a tiendas

### 11.1 Estrategia por etapas

| Etapa | Estado | Android | iPhone | Escritorio |
|---|---|---|---|---|
| **1. Beta privada** | **Actual** | APK (App Distribution) **o** PWA | **PWA** (Safari → "Agregar a pantalla de inicio") | PWA / navegador |
| **2. Publicación en tiendas** | Futura | Google Play (AAB) | App Store (IPA) | PWA (opcional) |

### 11.2 Publicar la PWA en Firebase Hosting

```bash
# Una sola vez
firebase login
firebase init hosting
#   - Proyecto: crear o elegir uno de Firebase
#   - Public directory: dist
#   - Single-page app (rewrite all to /index.html): Yes
#   - Sobrescribir index.html: No

# Cada despliegue
npx expo export --platform web
firebase deploy --only hosting
```

**`firebase.json`**

```json
{
  "hosting": {
    "public": "dist",
    "ignore": ["firebase.json", "**/.*", "**/node_modules/**"],
    "rewrites": [{ "source": "**", "destination": "/index.html" }],
    "headers": [
      {
        "source": "/sw.js",
        "headers": [{ "key": "Cache-Control", "value": "no-cache" }]
      },
      {
        "source": "/manifest.json",
        "headers": [{ "key": "Cache-Control", "value": "no-cache" }]
      }
    ]
  }
}
```

> El encabezado `no-cache` en `sw.js` evita que los testers se queden con una versión vieja de la app.

**Probar una versión sin tocar la principal (canal de vista previa):**

```bash
npx expo export --platform web
firebase hosting:channel:deploy beta --expires 14d
```

Firebase devuelve una URL temporal que puedes compartir con los testers.

**Cómo instalan la PWA los testers:**

| Dispositivo | Pasos |
|---|---|
| **Android (Chrome)** | Abrir la URL → menú ⋮ → "Instalar app" / "Agregar a la pantalla principal" |
| **iPhone (Safari)** | Abrir la URL **en Safari** → botón Compartir → "Agregar a pantalla de inicio" |
| **Escritorio (Chrome/Edge)** | Icono de instalar en la barra de direcciones |

> En iPhone la PWA tiene más limitaciones que en Android (por ejemplo, el permiso de ubicación puede volver a pedirse y no hay aviso automático de instalación). Dile a los testers de iPhone que usen Safari y avísales de esto.

### 11.3 Compartir el APK con testers (Firebase App Distribution)

1. En la consola de Firebase, registra la **app Android** del proyecto con el mismo `package` de `app.json` (`com.tuempresa.cercademi`) y copia el **App ID**.
2. Compila el APK:

```bash
eas build --platform android --profile preview
# Descarga el .apk cuando termine
```

3. Súbelo y envíalo a tu grupo de testers:

```bash
firebase appdistribution:distribute ./cerca-de-mi.apk \
  --app 1:1234567890:android:abcdef123456 \
  --groups "testers" \
  --release-notes "Beta 0.1.0: búsqueda por categoría, reseñas y mapa"
```

4. Los testers reciben un correo, instalan el APK y deben permitir la **instalación de fuentes desconocidas** para esa app si el teléfono lo pide.

**Y para iPhone:** instalar una app nativa en iPhones de terceros **requiere** una cuenta de Apple Developer (≈99 USD/año), ya sea con distribución ad hoc (dispositivos registrados) o TestFlight. Como por ahora no vas a pagarla, **los testers de iPhone usan la PWA**.

### 11.4 Ruta futura: publicar en Google Play y App Store

Cuando decidas publicar:

```bash
eas build --platform android --profile production   # genera .aab
eas build --platform ios --profile production       # genera .ipa
eas submit --platform android
eas submit --platform ios
```

| Tienda | Cuenta | Costo (verificar vigente) |
|---|---|---|
| Google Play | Google Play Console | Pago único (≈25 USD) |
| Apple App Store | Apple Developer Program | Anual (≈99 USD) |

> Google exige para **cuentas personales nuevas** un periodo de **pruebas cerradas** con un número mínimo de testers durante varios días antes de producción. Tu beta actual puede servir de base, pero la prueba cerrada se hace dentro de Play Console. Verifica el requisito vigente.

**Checklist de publicación (para el futuro):**

*Android (Google Play)*
- [ ] AAB firmado (EAS administra la firma)
- [ ] Ficha: título, descripciones, ícono 512×512, gráfico de funciones 1024×500, capturas
- [ ] Clasificación de contenido y formulario **Seguridad de los datos**
- [ ] URL pública de la **Política de privacidad** (ya disponible en Firebase Hosting)
- [ ] Declaración de permisos de ubicación
- [ ] Eliminación de cuenta y datos (en la app y enlace web)

*iOS (App Store)*
- [ ] App en App Store Connect y capturas por tamaño de dispositivo, ícono 1024×1024
- [ ] **Etiquetas de privacidad** (App Privacy)
- [ ] URL de política de privacidad y de soporte (en Firebase Hosting)
- [ ] Cuenta demo para el revisor de Apple
- [ ] Notas para el revisor explicando el uso de la ubicación
- [ ] Verificar la guía sobre *Sign in with Apple* si hay login con terceros
---

## 12. Políticas de Apple App Store y Google Play

### Estado actual y cómo aplica este apartado

**Por ahora no se publica en Google Play ni App Store**, pero el proyecto se construye **desde el inicio para cumplir sus políticas**. Así, cuando se decida publicar no habrá que rediseñar la app, la base de datos ni los textos legales.

| Requisito | ¿Cuándo aplica? |
|---|---|
| Aviso de Privacidad y Términos | **Ya.** La ley de protección de datos aplica aunque no estés en tiendas, incluso con testers. Publícalos en Firebase Hosting y dentro de la app |
| Consentimiento al registrarse | **Ya** |
| Eliminar cuenta desde la app | **Ya** (se construye ahora; las tiendas lo exigirán después) |
| Reportar contenido y bloquear usuarios | **Ya** (reseñas de usuarios = contenido generado por usuarios) |
| Permiso de ubicación en contexto, sin segundo plano | **Ya** |
| Atribución y términos de Google Maps | **Ya** (aplican a la web y a la app) |
| Formularios *Data Safety* / *App Privacy* | Al publicar en tiendas |
| Fichas, capturas, cuentas de desarrollador, revisión de Apple/Google, pruebas cerradas de Google | Al publicar en tiendas |
| Cuenta demo para revisores | Al publicar en tiendas |

**Recomendación:** mantén un registro de los datos que recolectas y de los SDKs que agregues (por ejemplo, Sentry o Crashlytics). Al llegar a tiendas, los formularios de privacidad deben coincidir exactamente con lo que la app hace.

> Resumen orientativo. Las políticas se actualizan constantemente: revisa los documentos oficiales antes de cada envío (*App Store Review Guidelines* y *Políticas del Programa para Desarrolladores de Google Play*).

### Requisitos comunes que aplican a esta app

| Tema | Qué debes cumplir |
|---|---|
| **Política de privacidad** | URL pública, accesible dentro de la app y en la ficha de la tienda. Debe describir qué datos se recogen, para qué, con quién se comparten y cómo borrarlos. |
| **Eliminación de cuenta** | Si la app permite crear cuenta, **debe permitir eliminarla desde la app** (y Google además pide un enlace web para solicitarlo). Elimina también los datos asociados. |
| **Contenido generado por usuarios (UGC)** | Apple (guideline 1.2) y Google exigen: mecanismo para **reportar** contenido, **bloquear** usuarios, filtrar contenido ofensivo, y contacto visible para soporte. Debes actuar sobre los reportes en un tiempo razonable. |
| **Permiso de ubicación** | Pedirlo **en contexto** (cuando el usuario toca "buscar cerca de mí"), con un texto claro y solo "mientras se usa la app". La app debe funcionar razonablemente si se deniega. |
| **Transparencia de datos** | Formulario *Data Safety* (Google) y *App Privacy* (Apple) deben coincidir con lo que realmente hace la app, incluyendo SDKs de terceros. |
| **Funcionalidad mínima** | Apple rechaza apps que son un simple envoltorio web o con funcionalidad limitada (guideline 4.2). Tu app tiene funcionalidad nativa propia (ubicación, mapa, cuentas, reseñas). |
| **Rendimiento y estabilidad** | Sin cierres inesperados, enlaces rotos o pantallas vacías. Prueba en dispositivos reales. |
| **Propiedad intelectual** | No uses logos o marcas de terceros sin permiso. |

### Apple App Store — puntos específicos

- **Sign in with Apple:** si ofreces inicio de sesión con terceros (Google, Facebook), Apple puede exigir ofrecer también *Sign in with Apple* u otra opción equivalente que cumpla sus criterios de privacidad. Si solo usas correo/contraseña propio, no aplica. Verifica la guideline 4.8 vigente.
- **Cuenta de prueba:** proporciona credenciales funcionales para el revisor.
- **Cifrado:** declara el uso de cifrado (`ITSAppUsesNonExemptEncryption`). Una app que solo usa HTTPS estándar normalmente califica como exenta; confírmalo en la documentación de exportación de Apple.
- **Textos de permiso:** deben ser específicos y honestos; los textos genéricos provocan rechazo.
- **Revisión:** suele tardar de 1 a 3 días; los rechazos son comunes la primera vez.

### Google Play — puntos específicos

- **API level objetivo:** Google exige un `targetSdkVersion` reciente; el SDK de Expo vigente normalmente lo cumple. Mantén Expo actualizado.
- **Formulario de seguridad de datos:** obligatorio, y debe reflejar los datos de ubicación, correo y contenido de usuario.
- **Permisos sensibles:** evita ubicación en segundo plano si no es indispensable.
- **Pruebas cerradas:** requisito para cuentas personales nuevas (ver sección anterior).
- **Contenido de reseñas:** debe haber política contra spam, acoso y contenido ilegal.

### Términos de Google Maps Platform (importantes para el desarrollo)

- Debes mostrar la **atribución** requerida ("Google" / logotipo) en el mapa y en datos de Places.
- **No puedes almacenar de forma permanente** la mayor parte del contenido de Places (solo el `place_id`, con ciertas excepciones). Consulta los términos de uso del servicio.
- No mezcles datos de Google con mapas de otros proveedores de forma que incumpla los términos.

### Matriz de cumplimiento para el MVP

| Requisito | Dónde se resuelve en la app |
|---|---|
| Política de privacidad | `app/legal/privacy.tsx` + URL pública |
| Términos y condiciones | `app/legal/terms.tsx` |
| Consentimiento al registrarse | Casillas obligatorias + campos `accepted_*_at` en `profiles` |
| Eliminar cuenta | `profile.tsx` → botón "Eliminar mi cuenta" (Edge Function que borra el usuario y sus datos) |
| Reportar reseña | Menú "⋯" en cada reseña → `review_reports` |
| Bloquear usuario | Menú "⋯" → `user_blocks` (se ocultan sus reseñas) |
| Permiso de ubicación en contexto | Botón "Buscar cerca de mí" → `requestForegroundPermissionsAsync` |
| Contacto de soporte | `profile.tsx` → correo de soporte |

---

## 13. Aviso de Privacidad

> ⚠️ **Plantilla de referencia, no asesoría legal.** Reemplaza los campos entre `[corchetes]` y haz que un abogado la revise antes de publicarla, especialmente según tu país de operación (por ejemplo, la **LFPDPPP** en México, el **RGPD** en la Unión Europea o la **CCPA** en California). Debe publicarse en una URL pública y dentro de la app.

---

### AVISO DE PRIVACIDAD — "Cerca de Mí"

**Última actualización:** [DD/MM/AAAA] | **Versión:** [1.0]

#### 1. Identidad y domicilio del responsable

[Nombre o razón social] (en adelante, "el Responsable"), con domicilio en [dirección completa], es responsable del tratamiento de sus datos personales conforme a este Aviso.

**Contacto de privacidad:** [correo de privacidad]

> **Versión de pruebas:** actualmente la App se ofrece a un grupo limitado de usuarios invitados (versión beta). Este Aviso aplica igualmente a sus datos.

#### 2. Datos personales que recabamos

| Categoría | Datos | Cómo los obtenemos |
|---|---|---|
| **Identificación y cuenta** | Correo electrónico, nombre visible, contraseña (almacenada de forma cifrada), foto de perfil opcional | Al registrarse |
| **Ubicación** | Ubicación aproximada o precisa del dispositivo **solo mientras usas la app** y **únicamente con tu permiso** | Sensor del dispositivo |
| **Contenido generado** | Calificaciones, comentarios y reportes que publicas | Al usar la app |
| **Datos técnicos** | Modelo de dispositivo, sistema operativo, versión de la app, registros de errores | Automáticamente |
| **Registro de aceptación** | Fecha y versión de los Términos y Aviso de Privacidad que aceptaste | Al registrarse |

No recabamos datos personales sensibles. No recabamos ubicación en segundo plano.

#### 3. Finalidades del tratamiento

**Finalidades necesarias** (sin ellas no podemos prestar el servicio):

- Crear y administrar tu cuenta y autenticarte.
- Mostrarte lugares cercanos a tu ubicación actual.
- Permitirte calificar, comentar y consultar reseñas.
- Moderar contenido, atender reportes y prevenir abusos o fraude.
- Cumplir obligaciones legales.

**Finalidades secundarias** (puedes oponerte sin afectar el servicio):

- Analizar el uso de la app de forma agregada para mejorarla.
- Enviarte comunicaciones sobre novedades de la app [solo si el usuario lo acepta].

Si no deseas el tratamiento para finalidades secundarias, escríbenos a [correo de privacidad].

#### 4. Uso de la ubicación

La ubicación se utiliza para consultar lugares cercanos. **[Indica una de las opciones según tu implementación real:]** *La ubicación se envía a nuestros proveedores únicamente para realizar la búsqueda y no se almacena de forma asociada a tu cuenta.* Puedes revocar el permiso en cualquier momento desde los ajustes de tu dispositivo; la app seguirá funcionando mediante búsqueda manual.

#### 5. Transferencias y proveedores

Compartimos datos únicamente con proveedores que nos prestan servicios, bajo obligaciones de confidencialidad:

| Proveedor | Finalidad | Datos involucrados |
|---|---|---|
| Supabase, Inc. | Alojamiento de base de datos y autenticación | Cuenta, reseñas, registros técnicos |
| Google LLC (Google Maps Platform) | Mapas y búsqueda de lugares | Coordenadas de búsqueda, datos técnicos del dispositivo |
| Google LLC (Firebase Hosting y App Distribution) | Alojamiento de la versión web y distribución de versiones de prueba | Datos técnicos de conexión (como dirección IP y registros del servidor), correo de testers invitados |
| Expo / EAS (Expo, Inc.) | Compilación de la app | Datos técnicos de compilación (no datos de usuarios finales) |
| [Sentry u otro, si lo usas] | Monitoreo de errores | Datos técnicos |

Algunos proveedores pueden almacenar datos fuera de tu país. No vendemos tus datos personales. Solo los divulgaremos a autoridades cuando exista un requerimiento legal válido.

#### 6. Contenido público

Tu **nombre visible, calificaciones y comentarios son visibles para otros usuarios**. No incluyas información personal o sensible en tus comentarios.

#### 7. Derechos ARCO y otros derechos

Tienes derecho a **Acceder, Rectificar, Cancelar u Oponerte** al tratamiento de tus datos (derechos ARCO), así como a revocar tu consentimiento y a limitar el uso o divulgación de tus datos. Según tu legislación, también puedes tener derecho a portabilidad y a presentar una reclamación ante la autoridad de protección de datos.

**Cómo ejercerlos:**
- Desde la app: *Perfil → Eliminar mi cuenta* (elimina tu cuenta y datos personales asociados).
- Por correo a [correo de privacidad], indicando nombre, correo registrado y el derecho que deseas ejercer.

Responderemos en un plazo máximo de [20] días hábiles.

#### 8. Conservación

Conservamos tus datos mientras tengas cuenta activa. Al eliminarla, borramos tus datos personales y anonimizamos o eliminamos tus reseñas en un plazo máximo de [30] días, salvo que la ley exija conservarlos por más tiempo (por ejemplo, registros de moderación vinculados a obligaciones legales).

#### 9. Seguridad

Aplicamos medidas técnicas y administrativas razonables: cifrado en tránsito (HTTPS/TLS), contraseñas cifradas, control de acceso por filas en la base de datos y principio de mínimo privilegio. Ningún sistema es 100 % seguro; en caso de una vulneración que afecte tus datos, te notificaremos conforme a la ley.

#### 10. Menores de edad

La app **no está dirigida a menores de [18] años** [o 13/16 según legislación aplicable], y no recabamos datos de menores de forma consciente. Si detectamos una cuenta de un menor, la eliminaremos.

#### 11. Cookies y tecnologías similares

La aplicación móvil no utiliza cookies. La versión web (PWA) utiliza **almacenamiento local del navegador** (localStorage) para mantener tu sesión y un *service worker* para el funcionamiento básico de la app; no utilizamos cookies publicitarias. Los proveedores listados pueden usar identificadores técnicos propios para su funcionamiento.

#### 12. Cambios a este Aviso

Podemos actualizar este Aviso. Te notificaremos dentro de la app y, si el cambio es sustancial, solicitaremos nuevamente tu aceptación. La versión vigente siempre estará disponible en [URL pública].

---

## 14. Términos y Condiciones

> ⚠️ **Plantilla de referencia, no asesoría legal.** Complétala y haz que un abogado la revise, adaptándola a la legislación de tu país.

---

### TÉRMINOS Y CONDICIONES DE USO — "Cerca de Mí"

**Última actualización:** [DD/MM/AAAA] | **Versión:** [1.0]

#### 1. Aceptación

Al crear una cuenta o usar "Cerca de Mí" (la "App"), aceptas estos Términos y nuestro Aviso de Privacidad. Si no estás de acuerdo, no uses la App. La App es operada por [Nombre o razón social] (el "Titular").

#### 1.1 Versión de pruebas (beta)

La App se encuentra en **fase de pruebas** y se ofrece a usuarios invitados mediante una aplicación web (PWA) y/o un archivo de instalación para Android. Puede contener errores, cambiar sin previo aviso, interrumpirse o dejar de estar disponible, y los datos de prueba podrían borrarse. Agradecemos tus comentarios, que podremos usar para mejorar la App. El acceso es personal e intransferible y no debes compartir enlaces o instaladores sin autorización.

#### 2. Descripción del servicio

La App permite consultar lugares cercanos por categoría, verlos ordenados por calificación y cercanía, y publicar calificaciones y comentarios. La información de lugares proviene de terceros (como Google) y de la comunidad, y se ofrece **"tal cual"**, sin garantía de exactitud, disponibilidad ni vigencia (horarios, direcciones, precios).

#### 3. Requisitos y cuenta

- Debes tener al menos [18] años o contar con autorización de tu representante legal.
- Debes proporcionar información veraz y mantener la confidencialidad de tus credenciales.
- Eres responsable de la actividad realizada con tu cuenta.
- Puedes eliminar tu cuenta en cualquier momento desde *Perfil → Eliminar mi cuenta*.

#### 4. Uso de la ubicación

La App solicita tu ubicación únicamente para mostrarte lugares cercanos y siempre con tu consentimiento. Puedes negarla o revocarla en los ajustes de tu dispositivo. Algunas funciones podrían verse limitadas sin ella.

#### 5. Contenido de los usuarios

**5.1 Tu responsabilidad.** Eres el único responsable de las calificaciones y comentarios que publiques. Debes basarlos en tu experiencia real.

**5.2 Licencia.** Conservas la titularidad de tu contenido y nos otorgas una licencia **no exclusiva, mundial, gratuita y revocable al eliminar tu cuenta** para almacenarlo, mostrarlo y distribuirlo dentro de la App con el fin de prestar el servicio.

**5.3 Conducta prohibida.** Está prohibido publicar contenido que:

- Sea falso, engañoso o producto de calificaciones pagadas, intercambiadas o manipuladas.
- Sea ofensivo, discriminatorio, amenazante, acosador, sexualmente explícito o violento.
- Revele datos personales de terceros (teléfonos, domicilios, etc.).
- Infrinja derechos de autor, marcas o derechos de terceros.
- Sea spam, publicidad no autorizada o enlaces maliciosos.
- Constituya difamación o sea ilegal de cualquier forma.

También está prohibido: usar bots o automatizaciones, intentar vulnerar la seguridad de la App, hacerse pasar por otra persona o extraer masivamente datos (scraping).

**5.4 Reseñas de negocios.** Los propietarios o empleados de un lugar no deben calificar su propio negocio ni el de sus competidores.

#### 6. Moderación

Ofrecemos herramientas para **reportar contenido** y **bloquear usuarios**. Revisamos los reportes y podemos, a nuestra discreción y sin previo aviso, ocultar o eliminar contenido y suspender o cancelar cuentas que infrinjan estos Términos. Nos esforzaremos por atender los reportes en un plazo razonable [por ejemplo, 24–72 horas]. Para contacto o apelaciones: [correo de soporte].

#### 7. Ranking de lugares

El orden de los lugares se calcula con un algoritmo que considera calificaciones, número de reseñas y distancia. No constituye una recomendación o respaldo del Titular sobre ningún establecimiento, y los lugares **no pagan** por mejorar su posición [ajusta si en el futuro hay lugares patrocinados, que deberán identificarse claramente].

#### 8. Servicios de terceros

La App utiliza servicios de terceros (Google Maps Platform, Supabase, Expo). Su uso puede estar sujeto a sus propios términos, incluidos los *Términos de Servicio de Google Maps Platform* y la *Política de Privacidad de Google*. Al usar la App aceptas dichos términos en lo que resulte aplicable. Los datos de mapas y lugares son propiedad de sus respectivos titulares.

#### 9. Propiedad intelectual

La App, su diseño, código, marcas y logotipos son propiedad del Titular o de sus licenciantes. No se te otorga ningún derecho sobre ellos, salvo una licencia limitada, personal, no exclusiva e intransferible para usar la App conforme a estos Términos.

#### 10. Exclusión de garantías

La App se ofrece "tal cual" y "según disponibilidad". No garantizamos que sea ininterrumpida, libre de errores o que la información sea exacta. **Las opiniones publicadas son de los usuarios**; no las verificamos ni las respaldamos. Eres responsable de verificar los datos importantes (horarios, disponibilidad, seguridad del lugar) antes de acudir.

#### 11. Limitación de responsabilidad

En la máxima medida permitida por la ley, el Titular no será responsable por daños indirectos, incidentales o consecuenciales derivados del uso de la App, de la información de lugares, del contenido de usuarios o de decisiones tomadas con base en ellos, incluidos accidentes o pérdidas en trayectos hacia lugares recomendados. Nada en estos Términos excluye responsabilidades que la ley no permita excluir.

#### 12. Indemnización

Te comprometes a mantener indemne al Titular frente a reclamaciones de terceros derivadas del contenido que publiques o de tu incumplimiento de estos Términos.

#### 13. Suspensión y terminación

Podemos suspender o terminar tu acceso por incumplimiento de estos Términos, por exigencia legal o por razones de seguridad. Tú puedes dejar de usar la App y eliminar tu cuenta en cualquier momento.

#### 14. Modificaciones

Podemos modificar estos Términos. Te informaremos dentro de la App y, ante cambios sustanciales, solicitaremos tu aceptación de nuevo. El uso continuado tras la notificación implica aceptación de la nueva versión.

#### 15. Tiendas de aplicaciones

*[Aplica únicamente si la App se distribuye en Google Play o App Store; puedes omitirlo durante la beta privada.]* Reconoces que estos Términos son entre tú y el Titular, **no con Apple Inc. ni Google LLC**, quienes no son responsables de la App, su mantenimiento ni de reclamaciones relacionadas. Apple y sus subsidiarias son beneficiarios terceros de estos Términos en lo relativo a la versión para iOS y podrán hacerlos valer en tu contra.

#### 16. Ley aplicable y jurisdicción

Estos Términos se rigen por las leyes de [país/estado]. Para cualquier controversia, las partes se someten a los tribunales competentes de [ciudad, país], salvo que la ley de protección al consumidor aplicable disponga otra cosa.

#### 17. Contacto

[Correo de soporte] | [Dirección postal, si aplica]

---

## 15. Costos estimados

### Fase actual (beta privada)

| Concepto | Costo estimado |
|---|---|
| Supabase (plan gratuito) | 0 USD (con límites; pasa a ~25 USD/mes al crecer) |
| Firebase Hosting + App Distribution (plan Spark) | 0 USD dentro de los límites gratuitos (verificar almacenamiento y transferencia) |
| Google Maps Platform | 0 USD dentro del límite gratuito mensual; luego por uso |
| EAS Build (plan gratuito) | 0 USD (cola limitada) o compilación local gratuita |
| Dominio propio (opcional) | ~10–15 USD al año. El dominio `web.app` de Firebase es gratuito |
| **Total para la beta** | **≈ 0 USD** (más el uso que exceda los límites gratuitos) |

### Costos futuros (solo si publicas en tiendas)

| Concepto | Costo estimado |
|---|---|
| Cuenta de Google Play | ~25 USD pago único |
| Cuenta de Apple Developer (también habilita TestFlight e instalación ad hoc en iPhone) | ~99 USD al año |

> Precios aproximados y sujetos a cambio. Configura **alertas de presupuesto** en Google Cloud (Maps) y en Firebase desde el primer día.
---

## 16. Riesgos y siguientes pasos

### Riesgos principales

| Riesgo | Mitigación |
|---|---|
| Costos inesperados de Google Maps | Presupuestos, alertas, cuotas diarias, caché de resultados dentro de lo permitido por los términos |
| Clave de Maps visible en la web | Restringir por referente HTTP y por API; presupuesto y alertas; la clave de Places solo en el servidor |
| `react-native-maps` no funciona en web | Archivos `MapView.native.tsx` / `MapView.web.tsx` |
| Limitaciones de la PWA en iPhone | Avisar a testers; usar Safari; considerar app nativa si se valida la idea |
| Versiones viejas por caché del service worker | Cambiar el número de `CACHE` en cada despliegue y `no-cache` en `sw.js` |
| Reseñas falsas o abusivas | Reportes, bloqueo, límites de frecuencia, moderación manual al inicio |
| Datos personales de testers | El Aviso de Privacidad y el consentimiento aplican desde la beta; no recolectar más de lo necesario |
| Arranque en frío (sin reseñas) | Mostrar calificación de Google claramente etiquetada o invitar a ser el primero en calificar |
| Rechazo futuro en tiendas | Seguir la matriz de cumplimiento (sección 12) desde ahora |
| Filtración de claves | Nunca subir `.env` a Git; nunca poner `service_role` en el cliente |
| Incumplimiento legal | Revisión del aviso de privacidad y términos por un abogado |

### Siguientes pasos inmediatos

1. Crear repositorio y proyecto Expo (`npx create-expo-app`).
2. Crear proyecto en Supabase y ejecutar `0001_init.sql` y `seed.sql`.
3. Crear proyecto en Firebase (Hosting y App Distribution) y en Google Cloud (Places API New, Maps JavaScript API, Maps SDK for Android) con presupuesto/alertas.
4. Implementar autenticación y pantalla de consentimiento legal.
5. Implementar mapa (nativo y web) + búsqueda de lugares cercanos mediante Edge Function.
6. Implementar reseñas y ranking.
7. Agregar reportar/bloquear/eliminar cuenta.
8. Configurar la PWA (manifest, íconos, service worker) y verificar con Lighthouse.
9. Publicar la web, el aviso de privacidad y los términos en Firebase Hosting.
10. Generar el APK, subirlo a App Distribution e invitar a los primeros testers.
11. Recoger feedback, corregir y decidir si se avanza a la publicación en tiendas.

---

*Documento generado como guía de planeación del MVP. Verifica siempre los precios, políticas y términos vigentes de Google, Apple, Firebase, Supabase y Expo antes de publicar.*