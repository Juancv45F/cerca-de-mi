# Dependencias: revisión inicial

Fecha: **23 de octubre de 2026**. Revisar de nuevo antes de distribuir la beta.

Se utiliza Expo SDK 58 y sus versiones recomendadas de React Native, React y módulos nativos. El archivo `package-lock.json` conserva la instalación exacta para `npm ci`.

La auditoría inicial de npm informa **cinco alertas de severidad alta**. Dos dependencias afectadas propagan alertas a los paquetes de herramientas que las contienen:

| Dependencia        | Utilizada por                             | Estado de la revisión                                                                                                                                        |
| ------------------ | ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `node-forge@1.4.0` | CLI de Expo y utilidades de certificados  | El aviso oficial no publica una versión corregida. Seguir la actualización del proveedor.                                                                    |
| `zod@3.25.76`      | CLI de Expo; también herramientas de lint | El aviso indica corrección en Zod 4.6.6. La CLI instalada declara dependencia de Zod 3; una sustitución de versión mayor requiere validar su compatibilidad. |

Fuentes: [aviso de node-forge](https://github.com/advisories/GHSA-86w9-cpqp-85rv) y [aviso de Zod](https://github.com/advisories/GHSA-mrhx-c7xc-m3w5).

Estas alertas permanecen abiertas. La aplicación de demostración no usa Zod para validar entradas ni opera servicios de certificados, pero las herramientas forman parte del entorno de desarrollo. La auditoría debe resolverse o evaluarse expresamente antes de la beta real.

Para repetir la revisión: `npm audit`. Cualquier actualización debe mantener las versiones nativas compatibles con el SDK y pasar las comprobaciones y exportaciones del proyecto.
