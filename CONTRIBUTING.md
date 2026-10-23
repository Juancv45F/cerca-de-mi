# Guía de contribución

## Flujo con Git

- `main` contiene la base estable y es la rama predeterminada.
- `develop` integra el trabajo que se validará antes de una entrega.
- Cada funcionalidad se desarrolla en una rama `feature/<nombre>`, creada desde `develop` actualizado.
- Las correcciones utilizan `fix/<nombre>` y las tareas de documentación pueden utilizar `docs/<nombre>`.
- Las ramas de funcionalidad reservadas al crear el repositorio deben actualizarse desde `develop` antes de empezar a utilizarlas. No implican trabajo implementado.

Para una nueva funcionalidad:

```bash
git fetch origin
git switch develop
git pull --ff-only origin develop
git switch -c feature/nombre-de-la-funcionalidad
```

Para utilizar una rama de funcionalidad que ya existe en GitHub:

```bash
git fetch origin
git switch --track origin/feature/login
git merge origin/develop
```

Si la rama ya existe localmente, usar `git switch feature/login` en lugar de volver a crear su seguimiento.

## Pull Requests y revisión

1. Guardar cambios pequeños con mensajes descriptivos.
2. Subir la rama a GitHub y abrir un Pull Request hacia `develop`.
3. Completar la plantilla, explicar el comportamiento y adjuntar evidencia de las comprobaciones pertinentes.
4. Solicitar revisión y resolver los comentarios antes de fusionar.
5. Para una entrega estable, abrir un Pull Request de `develop` hacia `main` y revisar el conjunto de cambios.

No integrar trabajo sin revisar directamente en `main` o `develop`. La existencia de esta guía no equivale a tener protección automática: esta debe verificarse en la configuración de GitHub y depende de las capacidades del plan para repositorios privados.

## Mensajes de commit

Usar Conventional Commits:

```text
feat(auth): agrega inicio de sesión por correo
fix(mapa): maneja permiso de ubicación denegado
docs: actualiza los pasos de configuración
chore: configura las herramientas de calidad
```

Se recomienda fusionar funcionalidades mediante squash y conservar un título de Pull Request que siga esta convención.

## Criterios de terminado

Para funcionalidades de la aplicación:

- Funciona en Android y web; los flujos de iPhone se validan con Safari/PWA.
- Maneja los errores aplicables: sin internet, permiso denegado y búsqueda sin resultados.
- No contiene claves privadas ni datos personales de prueba en el repositorio.
- Incluye evidencia de pruebas manuales y las comprobaciones automáticas que correspondan.
- Tiene revisión antes de fusionarse.

Los cambios de documentación deben revisar sus enlaces, claridad y consistencia; no necesitan simular pruebas de la aplicación.

## Variables y credenciales

- No versionar `.env`, claves de firma, cuentas de servicio ni credenciales de producción.
- Cuando se configure Expo, añadir `.env.example` con nombres de variables y valores de ejemplo, sin secretos.
- Las variables públicas del cliente no son un almacén de secretos.
- Las credenciales de servidor deben configurarse en el servicio correspondiente.
