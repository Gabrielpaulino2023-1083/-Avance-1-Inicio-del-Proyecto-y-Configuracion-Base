# Validación previa al merge — INC-09 (rama de Porfirio)

**Fecha:** 30 de noviembre de 2026 · **Responsable QA:** Pablo Gutiérrez

## Confirmación después del merge

El PR #29 se integró en main (`87591e3`) con el mismo commit validado (`32e4b72`). Re-prueba completa del 30/11/2026 en la rama `test/pruebas-sistema` (`c65b893`): **196 casos, 193 aprobados, 3 fallidos (INC-18) y 0 bloqueados**. INC-09, INC-19 e INC-20 quedan **Verificadas**.

## Qué se probó (antes del merge)

- **main** en `24f092b` (incluye 010/011 de Jeison, la actividad sugerida y la pantalla de usuarios de Yuleidy).
- **main + `feature/backend-revalidacion-usuarios-011`** (commit `32e4b72` de Porfirio, 28/11/2026): rutas `/api/admin/usuarios`, revalidación de cuenta y roles en cada petición, registro con `registrar_estudiante`, `pool.on("error")` y tiempo límite de conexión a la base. La combinación se hizo con `git merge --no-commit` en una copia aparte: **sin conflictos**.
- Misma carpeta `tests/` y misma base de QA (001–011 + seeds) en las dos corridas. En la rama se omitió solo la instalación desde cero (CP-INS-01/03), que clona el último commit y no la combinación sin confirmar.

## Resultado general

| Corrida | ✅ Aprobados | ❌ Fallidos | ⛔ Bloqueados | Total |
|---|---:|---:|---:|---:|
| main | 176 | 6 | 14 | 196 |
| main + rama de Porfirio | 191 | 3 | 2 (CP-INS-01/03 no ejecutados) | 196 |

Los 3 fallos que quedan con la rama son CP-UI-17, CP-UI-18 y CP-UI-19: dependen de **INC-18** (menú del docente, frontend), no del backend.

## Casos que cambian con la rama

| Caso | Qué comprueba | main | main + rama |
|---|---|---|---|
| CP-CRUD-06 | Actualizar usuario / cambiar rol | ⛔ BLOQUEADO | ✅ APROBADO |
| CP-CRUD-07 | Eliminar / desactivar usuario | ⛔ BLOQUEADO | ✅ APROBADO |
| CP-USR-01 | El administrador lista y consulta usuarios | ⛔ BLOQUEADO | ✅ APROBADO |
| CP-USR-02 | Acceso de no administrador | ⛔ BLOQUEADO | ✅ APROBADO |
| CP-USR-03 | Crear usuario: validaciones y campos prohibidos | ⛔ BLOQUEADO | ✅ APROBADO |
| CP-USR-04 | Editar datos básicos del usuario | ⛔ BLOQUEADO | ✅ APROBADO |
| CP-USR-05 | Cuenta inactiva: su JWT deja de servir | ⛔ BLOQUEADO | ✅ APROBADO |
| CP-USR-06 | Último administrador | ⛔ BLOQUEADO | ✅ APROBADO |
| CP-USR-07 | Roles compatibles | ⛔ BLOQUEADO | ✅ APROBADO |
| CP-USR-08 | Cambio académico con intento abierto | ⛔ BLOQUEADO | ✅ APROBADO |
| CP-USR-09 | Revocación docente | ⛔ BLOQUEADO | ✅ APROBADO |
| CP-USR-10 | JWT emitido antes de retirar ADMINISTRADOR | ⛔ BLOQUEADO | ✅ APROBADO |
| CP-USR-11 | Cuenta sin roles activos | ⛔ BLOQUEADO | ✅ APROBADO |
| CP-USR-12 | Registro con registrar_estudiante, también con el cierre 002 | ⛔ BLOQUEADO | ✅ APROBADO |
| CP-RED-01 | Se corta la conexión con PostgreSQL: el backend no se cae | ❌ FALLIDO | ✅ APROBADO |
| CP-RED-02 | Con la base caída la API responde un error controlado | ✅ APROBADO | ✅ APROBADO |
| CP-RED-03 | Red colgada: la API no se queda esperando | ❌ FALLIDO | ✅ APROBADO |
| CP-RED-04 | Al volver la conexión el backend se recupera solo | ❌ FALLIDO | ✅ APROBADO |
| CP-BE-05 | Middleware verifyToken | ✅ APROBADO | ✅ APROBADO |

## Regresión conjunta pedida por Jeison (HTTP, no solo SQL)

| Escenario | Caso | Resultado con la rama |
|---|---|---|
| Último administrador | CP-USR-06 | ✅ el administrador no puede darse de baja; en la carrera mutua gana una sola baja (200 / 401) y queda 1 administrador |
| Cuenta inactiva | CP-USR-05 | ✅ el JWT anterior recibe 401 al instante; no inicia sesión; al reactivar vuelve a entrar |
| Acceso de no administrador | CP-USR-02 | ✅ estudiante y docente 403, sin token 401 |
| Roles compatibles | CP-USR-07 | ✅ ADMINISTRADOR+ESTUDIANTE sí; ESTUDIANTE+DOCENTE 409 |
| Cambio académico con intento abierto | CP-USR-08 | ✅ 409 mientras hay intento EN_CURSO; 200 después; la nota se conserva |
| Revocación docente | CP-USR-09 | ✅ `curso_editores` queda inactivo y su JWT ya no lista ni edita contenido |
| JWT anteriores a retirar permisos | CP-USR-10, CP-USR-11 | ✅ 403 en rutas de administración; 401 si se queda sin roles |
| Registro con el cierre 002 | CP-USR-12 | ✅ el registro y el login siguen funcionando con `security/002` aplicado; la prueba restaura la fase A al terminar |

## Ajuste necesario en las pruebas (no es un defecto)

`verifyToken` ahora es asíncrono y consulta la base. La prueba unitaria CP-BE-05 se actualizó para esperar la promesa y simular `userModel.findCurrentAccess`; funciona con main y con la rama.

## Recomendación

1. Revisar y hacer merge de la rama de Porfirio: cierra INC-09, INC-19 e INC-20.
2. Después del merge, ejecutar `npm test` en main: los 14 casos de INC-09 y CP-RED-01/03/04 deben quedar aprobados y las tres incidencias pasan a **Verificada**.
3. Aplicar `security/002_cerrar_registro_directo.sql` en cada base solo después de ese merge (CP-USR-12 ya lo comprobó en QA).
4. Corregir INC-18 en el frontend (menú del docente).
