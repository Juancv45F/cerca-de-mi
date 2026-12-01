# Resultados de pruebas

Fecha: 2026-11-18. Rama: feature/resenas-ranking. Ejecucion en copia aislada del repo (sin tocar el original).

Comandos: `npx jest --json` (reporte textual generado desde el JSON) y `npx tsc --noEmit`.

## Linea base

| Archivo | Suite | Tests | Estado |
|---|---|---|---|
| auth-flows.test.ts | verificación antes de activar una sesión | 13 | passed |
| auth-navigation.test.ts |  | 5 | passed |
| place-filters.test.ts | filtrar resultados del proveedor | 5 | passed |
| community.test.ts | Datos de perfiles y reseñas | 19 | passed |
| ranking.test.ts | ranking bayesiano del MVP | 7 | passed |
| distance.test.ts | distancia geográfica | 4 | passed |
| live-places.test.ts | contrato de búsqueda real | 18 | passed |
| **Total** | 7 suites | **71** | **PASS (71/71)** |

`tsc --noEmit`: exit 0, sin errores.

Salidas crudas: `jest-base.txt`, `tsc-base.txt`.

## Inyeccion de fallas (fault injection)

Una falla a la vez; tras cada una se corrio jest y se revirtio el archivo (hash SHA-256 identico al original, verificado).

| ID | Archivo | Cambio | Tests fallidos | Resultado | Reversion |
|---|---|---|---|---|---|
| FI-01 | src/utils/distance.ts | radio terrestre `6371` -> `637` en `haversineKm` | 2 (distance.test.ts) | Detectada | Verificada |
| FI-02 | src/services/community.validation.ts | `validateReview`: rango `1..5` -> `0..6` | 2 (community.test.ts) | Detectada | Verificada |
| FI-03 | src/utils/ranking.ts | `sortByScore`: comparador invertido (`a - b` en vez de `b - a`) | 2 (ranking.test.ts, community.test.ts) | Detectada | Verificada |
| FI-04 | src/auth/navigation.ts | tras login `router.replace('/(tabs)/home')` -> `'/(auth)/sign-in'` | 2 (auth-navigation.test.ts) | Detectada | Verificada |
| FI-05 | src/utils/distance.ts | error de tipos: `export const tipoInvalido: number = '637'` | tsc (no jest) | Detectada por tsc | Verificada (tsc exit 0) |

Todas las fallas inyectadas fueron detectadas; no hay hallazgos de cobertura insuficiente en estas cuatro areas. Salvo FI-05, en cada caso: 69 pasan, 2 fallan, 71 total.

### FI-01 haversineKm

Fallan: `distancia geografica calcula cero en la misma posicion y aproximadamente 111 km por grado en el ecuador`; `distancia geografica es simetrica y maneja puntos antipodas sin valores NaN`.

```
Error: expect(received).toBeCloseTo(expected, precision)

Expected: 111.195
Received: 11.117747335203878

Expected precision:    2
Expected difference: < 0.005
Received difference:   100.07725266479612
    at Object.toBeCloseTo (...\__tests__\distance.test.ts:8:64)
```
Salida: `jest-FI-01.txt`.

### FI-02 validateReview

Fallan: `rechaza estrellas invalidas: 0` y `rechaza estrellas invalidas: 6`.

```
Error: expect(received).toThrow()

Received function did not throw
    at toThrow (...\__tests__\community.test.ts:29:62)
```
Salida: `jest-FI-02.txt`.

### FI-03 sortByScore

Fallan: `ranking bayesiano del MVP evita que una unica resena perfecta desplace a un lugar consolidado` (ranking.test.ts); `Orden de calificaciones con dos fuentes usa las opiniones propias sin cambiar ni atribuir a Google sus valores` (community.test.ts).

```
Error: expect(received).toEqual(expected)

- Expected  - 4
+ Received  + 4

  Array [
    Object {
      "distanceKm": 0.2,
-     "ratingAvg": 4.7,
```
Salida: `jest-FI-03.txt`.

### FI-04 flujo de autenticacion (navegacion tras login)

Fallan: `utiliza una ruta interna en Android sin abrir el navegador`; `no abre esquemas ejecutables que no sean HTTP o HTTPS`.

```
Error: expect(jest.fn()).toHaveBeenCalledWith(...expected)

Expected: "/(tabs)/home"
Received: "/(auth)/sign-in"

Number of calls: 1
    at Object.toHaveBeenCalledWith (...\__tests__\auth-navigation.test.ts:51:26)
```
Salida: `jest-FI-04.txt`.

### FI-05 error de tipos

Comando: `npx tsc --noEmit` (exit 2).

```
src/utils/distance.ts(33,14): error TS2322: Type 'string' is not assignable to type 'number'.
```
Salida: `tsc-FI-05.txt`.

## SQL de seguridad (RLS)

Script: `supabase/tests/community_rls.sql` (transaccion con rollback; no crea cuentas de Clerk ni conserva datos). El usuario lo ejecuto en produccion con resultado:

> PASS: propietarios, fotos, invitados, emisor, validacion, unicidad, perfiles, resenas y agregados; sin datos persistidos

Evidencia declarada por el usuario; no ejecutada por este proceso.
