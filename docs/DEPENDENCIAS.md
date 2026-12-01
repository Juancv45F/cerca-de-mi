# Dependencias: revisión inicial

Revisión inicial: **23 de octubre de 2026**. Actualización a SDK 58: **24 de octubre de 2026**. Revisar de nuevo antes de distribuir la beta.

Se utiliza Expo SDK 58 y sus versiones recomendadas de React Native, React y módulos nativos para coincidir con Expo Go actualizado en el teléfono de prueba. El archivo `package-lock.json` conserva la instalación exacta para `npm ci`.

La auditoría inicial de npm informa **cinco alertas de severidad alta**. Dos dependencias afectadas propagan alertas a los paquetes de herramientas que las contienen:

El ajuste temporal a SDK 57 informó 8 alertas (3 moderadas y 5 altas). Al actualizar de nuevo a SDK 58 el 24 de octubre, npm informa **5 alertas altas**. Se mantiene pendiente su revisión antes de distribuir la beta; no se fuerza una actualización que mezcle versiones incompatibles del SDK.

Después de añadir Clerk el mismo día, la auditoría informa **6 alertas altas**. La alerta adicional se propaga a `@clerk/expo` por su dependencia de Expo; el informe mantiene como causas originales `node-forge` y `zod` en las herramientas de Expo. No se publica una corrección compatible en el informe actual.

| Dependencia        | Utilizada por                             | Estado de la revisión                                                                                                                                        |
| ------------------ | ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `node-forge@1.4.0` | CLI de Expo y utilidades de certificados  | El aviso oficial no publica una versión corregida. Seguir la actualización del proveedor.                                                                    |
| `zod@3.25.76`      | CLI de Expo; también herramientas de lint | El aviso indica corrección en Zod 4.6.6. La CLI instalada declara dependencia de Zod 3; una sustitución de versión mayor requiere validar su compatibilidad. |

Fuentes: [aviso de node-forge](https://github.com/advisories/GHSA-86w9-cpqp-85rv) y [aviso de Zod](https://github.com/advisories/GHSA-mrhx-c7xc-m3w5).

Estas alertas de la revisión inicial requieren seguimiento. La aplicación no usa Zod para validar entradas ni opera servicios de certificados, pero las herramientas forman parte del entorno de desarrollo. La auditoría debe resolverse o evaluarse expresamente antes de distribuir la beta.

Para repetir la revisión: `npm audit`. Cualquier actualización debe mantener las versiones nativas compatibles con el SDK y pasar las comprobaciones y exportaciones del proyecto.
