# Cerca de Mí

MVP de una aplicación para encontrar lugares cercanos por categoría y ordenarlos por calificación y distancia. Nombre provisional del proyecto: **Cerca de Mí**.

## Estado

Repositorio en preparación inicial. Esta entrega establece la documentación y el flujo de trabajo con Git. El proyecto Expo y las funciones de la aplicación están pendientes de implementación.

La distribución prevista es una beta privada: PWA en Firebase Hosting y APK para Android en Firebase App Distribution. En iPhone se utilizará la PWA mediante Safari.

## Planeación

- [Documento original del MVP](docs/MVP_App_Recomendacion_Lugares.md): referencia de alcance, arquitectura y fases. Sus ejemplos, precios y plantillas legales deben revisarse antes de implementarlos o publicarlos.
- [Guía de contribución](CONTRIBUTING.md): ramas, commits y revisión de cambios.
- [Estado y siguientes pasos](docs/ESTADO_MVP.md): avance verificable de la configuración.

## Tecnologías previstas

- React Native con Expo, TypeScript y Expo Router para Android y web.
- Supabase para autenticación, PostgreSQL y funciones de servidor.
- Google Maps Platform para mapas y búsqueda de lugares.
- Firebase Hosting para la web y Firebase App Distribution para las pruebas con APK.

## Ramas

| Rama | Propósito |
| --- | --- |
| `main` | Base estable y entregas revisadas. Rama predeterminada. |
| `develop` | Integración de funcionalidades antes de pasar a `main`. |
| `feature/configuracion-inicial` | Proyecto Expo, estructura inicial y CI básico. |
| `feature/login` | Autenticación, perfil y eliminación de cuenta. |
| `feature/mapa` | Ubicación, mapas por plataforma y búsqueda de lugares. |
| `feature/resenas-ranking` | Reseñas y orden por calidad y distancia. |
| `feature/moderacion-legal` | Reportes, bloqueos, consentimiento y pantallas legales. |
| `feature/pwa` | Manifest, íconos, service worker e instalación web. |
| `feature/beta-privada` | Preparación de distribución y pruebas con usuarios invitados. |

Las ramas de funcionalidad parten de `develop`. Crearlas no significa que las funciones ya estén implementadas. Antes de trabajar en una rama reservada, actualizarla desde `develop`.

Flujo: `feature/*` → Pull Request a `develop` → Pull Request de entrega a `main`. Todo cambio posterior al arranque del repositorio debe pasar por revisión. Los commits siguen Conventional Commits (`feat:`, `fix:`, `docs:`, `chore:`).

## Comenzar el desarrollo

```bash
git clone https://github.com/Juancv45F/cerca-de-mi.git
cd cerca-de-mi
git switch --track origin/feature/configuracion-inicial
```

El siguiente trabajo es crear y validar la base Expo con Android y web, incorporar Expo Router y configurar las comprobaciones de calidad. Todavía no hay una aplicación que ejecutar ni dependencias que instalar en este repositorio.

## Configuración sensible

Los archivos `.env`, credenciales de servicios, claves de firma y archivos de salida están excluidos del control de versiones. Solo se versionarán ejemplos sin valores reales. Las claves privadas de Google Places y Supabase `service_role` pertenecen al servidor; nunca deben incluirse en la app o en la PWA.
