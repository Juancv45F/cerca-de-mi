# Validación de la primera versión

Fecha: **23 de octubre de 2026**.

## Comprobaciones realizadas

- **TypeScript:** sin errores con tipos estrictos.
- **ESLint:** sin errores ni advertencias.
- **Prettier:** todos los archivos comprobados tienen el formato esperado.
- **Jest:** 3 suites y 16 pruebas aprobadas, centradas en el ranking, distancias, filtros y búsqueda.
- **Web:** exportación de producción generada en `dist/`, con rutas de la aplicación y recursos empaquetados.
- **Android:** empaquetado de producción generado con bytecode Hermes y recursos nativos. No se generó un APK.
- **Credenciales y artefactos:** `.env`, dependencias, exportaciones y utilidades locales están excluidos de Git.

## Comprobaciones pendientes

- Recorrido visual en navegador y pruebas de accesibilidad con dispositivos de asistencia.
- Pruebas en teléfono Android o emulador y en Safari/iPhone.
- Pruebas con servicios reales de autenticación, mapas y base de datos, que todavía no están configurados.
- Instalación como PWA, APK y distribución a testers.
- Revisión de las alertas de dependencias detalladas en [Dependencias](DEPENDENCIAS.md).

La herramienta de navegador de esta sesión no estuvo disponible para realizar la inspección visual. Las exportaciones y las pruebas de lógica no sustituyen esa comprobación ni la validación en un teléfono.
