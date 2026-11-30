# Reporte de pruebas — Motor de Aprendizaje Adaptativo — Grupo 4

**Fecha de ejecución:** 30 de noviembre de 2026 a las 11:33 a. m. · **Duración:** — · **Casos:** 196 · **Verificaciones automatizadas:** 268

> Archivo generado automáticamente con `npm test` (carpeta `tests/`). No editarlo a mano.

## Resumen

| Estado | Casos | % |
|---|---:|---:|
| ✅ APROBADO | 176 | 90 % |
| ❌ FALLIDO | 6 | 3 % |
| ⛔ BLOQUEADO | 14 | 7 % |
| **Total** | **196** | 100 % |

**Criterio:** un caso es BLOQUEADO cuando no puede ejecutarse por falta de integración (endpoint o pantalla pendiente). No se cuenta como fallo.

## Trazabilidad por requisito

| Requisito | Descripción | ✅ | ❌ | ⛔ | Casos |
|---|---|---:|---:|---:|---|
| RF-01 | Autenticación: registro, inicio y cierre de sesión | 17 | 0 | 1 | CP-LOG-01, CP-LOG-02, CP-LOG-03, CP-LOG-04, CP-LOG-05, CP-LOG-06, CP-LOG-07, CP-LOG-08, CP-LOG-09, CP-LOG-10, CP-LOG-11, CP-LOG-12, CP-UI-01, CP-UI-02, CP-UI-03, CP-UI-06, CP-UI-08, CP-USR-12 |
| RF-02 | Roles y permisos (estudiante, docente, administrador) | 8 | 1 | 2 | CP-ROL-01, CP-ROL-02, CP-ROL-03, CP-ROL-04, CP-ROL-05, CP-CRUD-04, CP-BE-06, CP-UI-05, CP-UI-18, CP-USR-02, CP-USR-07 |
| RF-03 | Gestión de usuarios | 3 | 0 | 5 | CP-CRUD-01, CP-CRUD-02, CP-CRUD-05, CP-CRUD-06, CP-CRUD-07, CP-USR-01, CP-USR-04, CP-USR-08 |
| RF-04 | CRUD de cursos (administrador) | 7 | 0 | 0 | CP-CUR-01, CP-CUR-02, CP-CUR-03, CP-CUR-04, CP-CUR-05, CP-CUR-06, CP-UI-16 |
| RF-05 | CRUD de módulos y temas (docente/administrador) | 8 | 2 | 0 | CP-MT-01, CP-MT-02, CP-MT-03, CP-MT-04, CP-MT-05, CP-MT-06, CP-MT-07, CP-MT-08, CP-UI-17, CP-UI-19 |
| RF-06 | Actividades, intentos y resultados del estudiante | 2 | 0 | 0 | CP-CRUD-09, CP-DIF-02 |
| RF-07 | Motor adaptativo: recomendaciones según desempeño | 42 | 0 | 0 | CP-BD-13, CP-MOTD-01, CP-MOTD-02, CP-MOTD-03, CP-MOTD-04, CP-MOTD-05, CP-MOTD-06, CP-MOTD-16, CP-MOTD-17, CP-MOT-01, CP-MOT-02, CP-MOT-03, CP-MOT-04, CP-MOT-05, CP-MOT-06, CP-MOT-07, CP-MOT-08, CP-MOT-09, CP-MOT-10, CP-MOT-11, CP-ADP-01, CP-ADP-02, CP-ADP-03, CP-ADP-04, CP-ADP-05, CP-ADP-06, CP-ADP-07, CP-ADP-08, CP-ADP-09, CP-UI-10, CP-UI-11, CP-UI-12, CP-SEL-01, CP-SEL-02, CP-SEL-03, CP-SEL-04, CP-ESC-01, CP-ESC-02, CP-ESC-03, CP-DIF-01, CP-DIF-03, CP-UI-21 |
| RF-08 | Dashboard y progreso del estudiante | 4 | 0 | 0 | CP-CRUD-08, CP-UI-09, CP-UI-13, CP-UI-20 |
| RF-09 | Persistencia de datos en PostgreSQL | 5 | 0 | 0 | CP-PER-01, CP-PER-02, CP-PER-03, CP-PER-04, CP-BD-16 |
| RNF-01 | Seguridad (tokens, contraseñas, límites, datos sensibles) | 6 | 0 | 4 | CP-SEG-01, CP-SEG-02, CP-BE-03, CP-BE-05, CP-BD-18, CP-DIF-05, CP-USR-05, CP-USR-09, CP-USR-10, CP-USR-11 |
| RNF-02 | Validación de datos y manejo de errores | 42 | 0 | 1 | CP-CRUD-03, CP-MOTD-07, CP-MOTD-08, CP-MOTD-09, CP-MOTD-10, CP-MOTD-11, CP-MOTD-12, CP-MOTD-13, CP-MOTD-14, CP-MOTD-15, CP-MOTD-18, CP-MOTD-19, CP-MOTD-20, CP-VAL-01, CP-VAL-02, CP-VAL-03, CP-VAL-04, CP-VAL-05, CP-VAL-06, CP-VAL-07, CP-VAL-08, CP-VAL-09, CP-VAL-10, CP-VAL-11, CP-VAL-12, CP-VAL-13, CP-VAL-14, CP-VAL-15, CP-BE-01, CP-BE-02, CP-BE-04, CP-BE-07, CP-BE-09, CP-BE-10, CP-FE-01, CP-FE-02, CP-FE-03, CP-UI-04, CP-UI-14, CP-UI-15, CP-SEL-05, CP-DIF-04, CP-USR-03 |
| RNF-03 | Usabilidad y navegación del frontend | 1 | 0 | 0 | CP-UI-07 |
| RNF-04 | Integridad y reglas de la base de datos | 16 | 0 | 1 | CP-BD-01, CP-BD-02, CP-BD-03, CP-BD-04, CP-BD-05, CP-BD-06, CP-BD-07, CP-BD-08, CP-BD-09, CP-BD-10, CP-BD-11, CP-BD-12, CP-SEL-06, CP-BD-14, CP-BD-15, CP-BD-17, CP-USR-06 |
| RNF-05 | Documentación de la API (OpenAPI) | 1 | 0 | 0 | CP-BE-08 |
| RNF-06 | Concurrencia: varias conexiones simultáneas sin errores ni datos inconsistentes | 9 | 0 | 0 | CP-BD-19, CP-BD-20, CP-CON-01, CP-CON-02, CP-CON-03, CP-CON-04, CP-CON-05, CP-CON-06, CP-CON-07 |
| RNF-07 | Tolerancia a fallos: pérdida de conexión con la base de datos o de la red del usuario | 2 | 3 | 0 | CP-RED-01, CP-RED-02, CP-RED-03, CP-RED-04, CP-UI-22 |
| RNF-08 | Instalación reproducible desde cero | 3 | 0 | 0 | CP-INS-02, CP-INS-01, CP-INS-03 |

## Por módulo y responsable

| Módulo | Responsable | ✅ | ❌ | ⛔ | Total |
|---|---|---:|---:|---:|---:|
| Backend / API | Porfirio Ramírez | 73 | 3 | 14 | 90 |
| Base de datos | Jeison Rosario | 22 | 0 | 0 | 22 |
| Motor adaptativo | Daniel Beltre | 58 | 0 | 0 | 58 |
| Frontend | Yuleidy De Los Santos | 21 | 3 | 0 | 24 |
| Instalación | Pablo Gutiérrez (QA) con todo el equipo | 2 | 0 | 0 | 2 |

## Re-pruebas de incidencias corregidas

| Incidencia | Título | Estado | Resultado de la re-prueba |
|---|---|---|---|
| INC-01 | El backend no tiene CORS: el login real desde el navegador falla | Verificada | CP-UI-01: APROBADO |
| INC-02 | JSON mal formado devuelve un mensaje técnico en inglés en vez de 'JSON inválido' | Verificada | CP-LOG-06: APROBADO, CP-BE-07: APROBADO |
| INC-03 | Motor: si el JSON no es un objeto, Python termina con traceback y no con JSON de error | Verificada | CP-VAL-14: APROBADO |
| INC-04 | Motor: acepta Infinity y devuelve un JSON que Node no puede leer | Verificada | CP-VAL-09: APROBADO, CP-VAL-15: APROBADO |
| INC-05 | Motor: falta de student_id o topic produce KeyError sin mensaje claro | Verificada | CP-VAL-07: APROBADO |
| INC-06 | Motor: acepta true/false como números (true = 1 %) | Verificada | CP-VAL-10: APROBADO |
| INC-07 | Motor: los conteos con decimales se truncan en silencio | Verificada | CP-VAL-11: APROBADO |
| INC-08 | Dashboard y Progreso en modo real usan endpoints que no existen | Verificada | CP-CRUD-08: APROBADO |
| INC-10 | Las operaciones académicas de la base de datos no están expuestas por HTTP | Verificada | CP-CRUD-09: APROBADO |
| INC-11 | El backend todavía no llama al motor adaptativo (POST /api/adaptive/analyze) | Verificada | CP-MOT-11: APROBADO, CP-ADP-01: APROBADO, CP-ADP-02: APROBADO, CP-ADP-03: APROBADO |
| INC-12 | Los ejercicios no envían tiempo, intentos ni errores al backend | Verificada | CP-UI-11: APROBADO |
| INC-13 | Cuerpo demasiado grande responde en inglés y su rama 413 nunca se ejecuta | Verificada | CP-BE-10: APROBADO |
| INC-14 | Rutas inexistentes bajo /api responden 401 en lugar de 404 | Verificada | CP-BE-09: APROBADO |
| INC-15 | El Dashboard se rompe cuando no hay recomendación (estudiante sin intentos o motor caído) | Verificada | CP-UI-13: APROBADO, CP-UI-20: APROBADO |
| INC-16 | El Dashboard real se marca como 'Datos de ejemplo' y la actividad reciente es simulada | Verificada | CP-UI-09: APROBADO |
| INC-17 | El docente debe escribir el ID numérico del curso para gestionar contenido | Verificada | CP-UI-19: FALLIDO → ATENCIÓN: marcada como Verificada pero sus pruebas no pasan (posible regresión). |

## Casos fallidos

| Caso | Requisito | Título | Incidencia | Responsable | Resultado real |
|---|---|---|---|---|---|
| [CP-UI-17](#cp-ui-17) | RF-05 | El docente crea un módulo desde la pantalla | INC-18 | Yuleidy De Los Santos | Menú del estudiante: Dashboard, Contenido, Resultados y Progreso; «Contenido» abre /contenido. (ver INC-18) |
| [CP-UI-18](#cp-ui-18) | RF-02 | El menú muestra solo las secciones de cada rol | INC-18 | Yuleidy De Los Santos | Menú del estudiante: Dashboard, Contenido, Resultados y Progreso; «Contenido» abre /contenido. (ver INC-18) |
| [CP-UI-19](#cp-ui-19) | RF-05 | El docente elige su curso de una lista | INC-17, INC-18 | Yuleidy De Los Santos | Campo numérico; hay que saber el ID interno (3). (ver INC-17) |
| [CP-RED-01](#cp-red-01) | RNF-07 | Se corta la conexión con PostgreSQL: el backend no se cae | INC-19 | Porfirio Ramírez | El proceso termina: «Error: Connection terminated unexpectedly» seguido de la salida de Node. (ver INC-19) |
| [CP-RED-03](#cp-red-03) | RNF-07 | Red colgada: la API no se queda esperando | INC-20 | Porfirio Ramírez | La petición no responde en 15 s. (ver INC-20) |
| [CP-RED-04](#cp-red-04) | RNF-07 | Al volver la conexión el backend se recupera solo | INC-19 | Porfirio Ramírez | El proceso termina: «Error: Connection terminated unexpectedly» seguido de la salida de Node. (ver INC-19) |

## Casos bloqueados

| Caso | Título | Motivo del bloqueo | Incidencia |
|---|---|---|---|
| [CP-CRUD-06](#cp-crud-06) | Actualizar usuario / cambiar rol | BLOQUEADO: POST /api/admin/usuarios/:id/roles no está implementado en el backend (404). | INC-09 |
| [CP-CRUD-07](#cp-crud-07) | Eliminar / desactivar usuario | BLOQUEADO: PATCH /api/admin/usuarios/:id/estado no está implementado en el backend (404). | INC-09 |
| [CP-USR-01](#cp-usr-01) | El administrador lista y consulta usuarios | BLOQUEADO: el backend no tiene /api/admin/usuarios (INC-09 sin integrar en esta rama) | INC-09 |
| [CP-USR-02](#cp-usr-02) | Acceso de no administrador | BLOQUEADO: el backend no tiene /api/admin/usuarios (INC-09 sin integrar en esta rama) | INC-09 |
| [CP-USR-03](#cp-usr-03) | Crear usuario: validaciones y campos prohibidos | BLOQUEADO: el backend no tiene /api/admin/usuarios (INC-09 sin integrar en esta rama) | INC-09 |
| [CP-USR-04](#cp-usr-04) | Editar datos básicos del usuario | BLOQUEADO: el backend no tiene /api/admin/usuarios (INC-09 sin integrar en esta rama) | INC-09 |
| [CP-USR-05](#cp-usr-05) | Cuenta inactiva: su JWT deja de servir | BLOQUEADO: el backend no tiene /api/admin/usuarios (INC-09 sin integrar en esta rama) | INC-09 |
| [CP-USR-06](#cp-usr-06) | Último administrador | BLOQUEADO: el backend no tiene /api/admin/usuarios (INC-09 sin integrar en esta rama) | INC-09 |
| [CP-USR-07](#cp-usr-07) | Roles compatibles | BLOQUEADO: el backend no tiene /api/admin/usuarios (INC-09 sin integrar en esta rama) | INC-09 |
| [CP-USR-08](#cp-usr-08) | Cambio académico con intento abierto | BLOQUEADO: el backend no tiene /api/admin/usuarios (INC-09 sin integrar en esta rama) | INC-09 |
| [CP-USR-09](#cp-usr-09) | Revocación docente | BLOQUEADO: el backend no tiene /api/admin/usuarios (INC-09 sin integrar en esta rama) | INC-09 |
| [CP-USR-10](#cp-usr-10) | JWT emitido antes de retirar ADMINISTRADOR | BLOQUEADO: el backend no tiene /api/admin/usuarios (INC-09 sin integrar en esta rama) | INC-09 |
| [CP-USR-11](#cp-usr-11) | Cuenta sin roles activos | BLOQUEADO: el backend no tiene /api/admin/usuarios (INC-09 sin integrar en esta rama) | INC-09 |
| [CP-USR-12](#cp-usr-12) | Registro con registrar_estudiante, también con el cierre 002 | BLOQUEADO: el backend no tiene /api/admin/usuarios (INC-09 sin integrar en esta rama) | INC-09 |

## Incidencias

Detalle completo con pasos de reproducción en [`tests/INCIDENCIAS.md`](../INCIDENCIAS.md).

| ID | Título | Tipo | Severidad | Responsable | Estado |
|---|---|---|---|---|---|
| INC-01 | El backend no tiene CORS: el login real desde el navegador falla | Defecto | Alta | Porfirio Ramírez | Verificada |
| INC-02 | JSON mal formado devuelve un mensaje técnico en inglés en vez de 'JSON inválido' | Defecto | Baja | Porfirio Ramírez | Verificada |
| INC-03 | Motor: si el JSON no es un objeto, Python termina con traceback y no con JSON de error | Defecto | Media | Daniel Beltre | Verificada |
| INC-04 | Motor: acepta Infinity y devuelve un JSON que Node no puede leer | Defecto | Media | Daniel Beltre | Verificada |
| INC-05 | Motor: falta de student_id o topic produce KeyError sin mensaje claro | Defecto | Baja | Daniel Beltre | Verificada |
| INC-06 | Motor: acepta true/false como números (true = 1 %) | Defecto | Baja | Daniel Beltre | Verificada |
| INC-07 | Motor: los conteos con decimales se truncan en silencio | Defecto | Baja | Daniel Beltre | Verificada |
| INC-08 | Dashboard y Progreso en modo real usan endpoints que no existen | Integración pendiente | Alta | Porfirio Ramírez (endpoints) y Yuleidy De Los Santos (pantalla) | Verificada |
| INC-09 | Administración de usuarios y roles por la API (listar, editar, estado, roles) | Integración pendiente | Media | Porfirio Ramírez | Corregida en rama (pendiente de merge) |
| INC-10 | Las operaciones académicas de la base de datos no están expuestas por HTTP | Integración pendiente | Media | Porfirio Ramírez y Jeison Rosario | Verificada |
| INC-11 | El backend todavía no llama al motor adaptativo (POST /api/adaptive/analyze) | Integración pendiente | Alta | Porfirio Ramírez y Daniel Beltre | Verificada |
| INC-12 | Los ejercicios no envían tiempo, intentos ni errores al backend | Integración pendiente | Media | Yuleidy De Los Santos y Porfirio Ramírez | Verificada |
| INC-13 | Cuerpo demasiado grande responde en inglés y su rama 413 nunca se ejecuta | Defecto | Baja | Porfirio Ramírez | Verificada |
| INC-14 | Rutas inexistentes bajo /api responden 401 en lugar de 404 | Defecto | Baja | Porfirio Ramírez | Verificada |
| INC-15 | El Dashboard se rompe cuando no hay recomendación (estudiante sin intentos o motor caído) | Defecto | Alta | Yuleidy De Los Santos | Verificada |
| INC-16 | El Dashboard real se marca como 'Datos de ejemplo' y la actividad reciente es simulada | Defecto | Media | Yuleidy De Los Santos | Verificada |
| INC-17 | El docente debe escribir el ID numérico del curso para gestionar contenido | Integración pendiente | Media | Yuleidy De Los Santos | Verificada |
| INC-18 | Regresión: el docente ve el menú del estudiante y ya no llega a la gestión de contenido | Defecto | Alta | Yuleidy De Los Santos | Abierta |
| INC-19 | El backend se cae (termina el proceso) si PostgreSQL corta las conexiones abiertas | Defecto | Alta | Porfirio Ramírez | Corregida en rama (pendiente de merge) |
| INC-20 | Sin tiempo límite de conexión a la base: con la red colgada las peticiones quedan sin respuesta | Defecto | Media | Porfirio Ramírez | Corregida en rama (pendiente de merge) |
| INC-21 | El aviso de conexión culpa al backend aunque el problema sea el internet del estudiante | Mejora | Baja | Yuleidy De Los Santos | Abierta |

## Detalle de todos los casos

### CP-LOG-01

**✅ APROBADO** — Login con credenciales válidas

- **Requisito:** RF-01 — Autenticación: registro, inicio y cierre de sesión
- **Módulo / área:** Backend / API · Login · Integración · prioridad Alta
- **Responsable:** Porfirio Ramírez
- **Pasos:** POST /api/auth/login con la cuenta demo del seed de integración.
- **Datos:** estudiante.demo@example.com / DemoEquipo-2026!
- **Resultado esperado:** 200, success=true, token JWT válido (id y rol), usuario con rol ESTUDIANTE y sin passwordHash.
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [03_integracion.log](../evidencias/logs/03_integracion.log)

### CP-LOG-02

**✅ APROBADO** — Login sin distinguir mayúsculas y con espacios en el correo

- **Requisito:** RF-01 — Autenticación: registro, inicio y cierre de sesión
- **Módulo / área:** Backend / API · Login · Integración · prioridad Media
- **Responsable:** Porfirio Ramírez
- **Pasos:** POST /api/auth/login con el correo en mayúsculas y con espacios alrededor.
- **Datos:** '  ESTUDIANTE.DEMO@EXAMPLE.COM  '
- **Resultado esperado:** 200: el correo se normaliza (trim + lower).
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [03_integracion.log](../evidencias/logs/03_integracion.log)

### CP-LOG-03

**✅ APROBADO** — Login con contraseña incorrecta

- **Requisito:** RF-01 — Autenticación: registro, inicio y cierre de sesión
- **Módulo / área:** Backend / API · Login · Integración · prioridad Alta
- **Responsable:** Porfirio Ramírez
- **Pasos:** POST /api/auth/login con un correo existente y contraseña errónea.
- **Datos:** estudiante.demo@example.com / ClaveIncorrecta1
- **Resultado esperado:** 401 'Credenciales inválidas', sin token.
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [03_integracion.log](../evidencias/logs/03_integracion.log)

### CP-LOG-04

**✅ APROBADO** — Login con correo no registrado

- **Requisito:** RF-01 — Autenticación: registro, inicio y cierre de sesión
- **Módulo / área:** Backend / API · Login · Integración · prioridad Alta
- **Responsable:** Porfirio Ramírez
- **Pasos:** POST /api/auth/login con un correo inexistente.
- **Datos:** no.existe@example.com
- **Resultado esperado:** 401 con el MISMO mensaje que contraseña incorrecta (no revela si el correo existe).
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [03_integracion.log](../evidencias/logs/03_integracion.log)

### CP-LOG-05

**✅ APROBADO** — Login con campos vacíos o ausentes

- **Requisito:** RF-01 — Autenticación: registro, inicio y cierre de sesión
- **Módulo / área:** Backend / API · Login · Integración · prioridad Media
- **Responsable:** Porfirio Ramírez
- **Pasos:** POST /api/auth/login con email y password vacíos, y con cuerpo {}.
- **Datos:** {email:'', password:''} y {}
- **Resultado esperado:** 400 'Datos inválidos' con details por campo.
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [03_integracion.log](../evidencias/logs/03_integracion.log)

### CP-LOG-06

**✅ APROBADO** — Login con JSON mal formado

- **Requisito:** RF-01 — Autenticación: registro, inicio y cierre de sesión
- **Módulo / área:** Backend / API · Login · Integración · prioridad Media
- **Responsable:** Porfirio Ramírez
- **Pasos:** POST /api/auth/login con un cuerpo que no es JSON válido.
- **Datos:** {"email": 
- **Resultado esperado:** 400 'JSON inválido' (no 500).
- **Resultado real:** Coincide con el esperado.
- **Incidencias:** INC-02
- **Evidencia:** [03_integracion.log](../evidencias/logs/03_integracion.log)

### CP-LOG-07

**✅ APROBADO** — Login con tipos de datos incorrectos

- **Requisito:** RF-01 — Autenticación: registro, inicio y cierre de sesión
- **Módulo / área:** Backend / API · Login · Integración · prioridad Media
- **Responsable:** Porfirio Ramírez
- **Pasos:** POST /api/auth/login con password numérico, email como objeto y cuerpo como arreglo.
- **Datos:** {password: 12345678}, {email:{}}, []
- **Resultado esperado:** 400 en todos los casos (no 500).
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [03_integracion.log](../evidencias/logs/03_integracion.log)

### CP-LOG-08

**✅ APROBADO** — Login de usuario con hash ficticio del seed

- **Requisito:** RF-01 — Autenticación: registro, inicio y cierre de sesión
- **Módulo / área:** Backend / API · Login · Integración · prioridad Media
- **Responsable:** Porfirio Ramírez
- **Pasos:** POST /api/auth/login con estudiante@example.com (password_hash = HASH_FICTICIO_NO_USAR).
- **Datos:** estudiante@example.com / estudiante123
- **Resultado esperado:** 401 controlado (no 500).
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [03_integracion.log](../evidencias/logs/03_integracion.log)

### CP-LOG-09

**✅ APROBADO** — Login de cuenta desactivada

- **Requisito:** RF-01 — Autenticación: registro, inicio y cierre de sesión
- **Módulo / área:** Backend / API · Login · Integración · prioridad Alta
- **Responsable:** Porfirio Ramírez
- **Pasos:** Registrar un usuario, desactivarlo en BD (activo=false) e intentar login; probar también /me con su token previo.
- **Datos:** Usuario QA temporal
- **Resultado esperado:** Login 401; /me con token emitido antes de desactivar → 401.
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [03_integracion.log](../evidencias/logs/03_integracion.log)

### CP-LOG-10

**✅ APROBADO** — Consultar /api/auth/me con token válido

- **Requisito:** RF-01 — Autenticación: registro, inicio y cierre de sesión
- **Módulo / área:** Backend / API · Login · Integración · prioridad Alta
- **Responsable:** Porfirio Ramírez
- **Pasos:** Login y luego GET /api/auth/me con Authorization: Bearer <token>.
- **Datos:** Token de la cuenta demo
- **Resultado esperado:** 200 con los datos del usuario autenticado (sin passwordHash).
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [03_integracion.log](../evidencias/logs/03_integracion.log)

### CP-LOG-11

**✅ APROBADO** — Acceso a /me sin token, con token alterado o vencido

- **Requisito:** RF-01 — Autenticación: registro, inicio y cierre de sesión
- **Módulo / área:** Backend / API · Login · Integración · prioridad Alta
- **Responsable:** Porfirio Ramírez
- **Pasos:** GET /api/auth/me sin cabecera, con esquema distinto de Bearer, con firma alterada, con otro secreto y con token expirado.
- **Datos:** Tokens generados en la prueba
- **Resultado esperado:** 401 en todos los casos.
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [03_integracion.log](../evidencias/logs/03_integracion.log)

### CP-LOG-12

**✅ APROBADO** — Intento de inyección SQL en el login

- **Requisito:** RF-01 — Autenticación: registro, inicio y cierre de sesión
- **Módulo / área:** Backend / API · Login · Integración · prioridad Alta
- **Responsable:** Porfirio Ramírez
- **Pasos:** POST /api/auth/login con cargas típicas de inyección en email y password.
- **Datos:** ' OR '1'='1' -- , admin@example.com'--
- **Resultado esperado:** 401 (las consultas son parametrizadas); nunca 200 ni 500.
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [03_integracion.log](../evidencias/logs/03_integracion.log)

### CP-ROL-01

**✅ APROBADO** — Cada cuenta demo inicia sesión con su rol

- **Requisito:** RF-02 — Roles y permisos (estudiante, docente, administrador)
- **Módulo / área:** Backend / API · Roles y permisos · Integración · prioridad Alta
- **Responsable:** Porfirio Ramírez
- **Pasos:** Login y /me con estudiante, docente y administrador demo.
- **Datos:** Cuentas demo de los seeds
- **Resultado esperado:** Rol ESTUDIANTE, DOCENTE y ADMINISTRADOR respectivamente.
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [03_integracion.log](../evidencias/logs/03_integracion.log)

### CP-ROL-02

**✅ APROBADO** — Matriz de permisos por rol en rutas protegidas

- **Requisito:** RF-02 — Roles y permisos (estudiante, docente, administrador)
- **Módulo / área:** Backend / API · Roles y permisos · Integración · prioridad Alta
- **Responsable:** Porfirio Ramírez
- **Pasos:** Llamar /cursos, /cursos-administrables, /modulos y /mis-cursos con cada rol y sin token.
- **Datos:** Tabla de rutas × roles
- **Resultado esperado:** Estudiante: solo /mis-cursos. Docente: contenido y cursos administrables. Administrador: cursos y contenido. Sin token: 401.
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [03_integracion.log](../evidencias/logs/03_integracion.log)

### CP-ROL-03

**✅ APROBADO** — Acceso a los datos de un estudiante según el rol

- **Requisito:** RF-02 — Roles y permisos (estudiante, docente, administrador)
- **Módulo / área:** Backend / API · Roles y permisos · Integración · prioridad Alta
- **Responsable:** Porfirio Ramírez
- **Pasos:** GET /api/students/:id con el propio estudiante, otro estudiante, un docente ajeno y el administrador.
- **Datos:** Cuenta demo y estudiante QA
- **Resultado esperado:** El estudiante ve lo suyo; otro estudiante 403; su docente (seed 010) 200 y un docente que no le da clase 403; el administrador 200; un id que no es estudiante 404.
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [03_integracion.log](../evidencias/logs/03_integracion.log)

### CP-ROL-04

**✅ APROBADO** — El docente solo edita el contenido de sus cursos

- **Requisito:** RF-02 — Roles y permisos (estudiante, docente, administrador)
- **Módulo / área:** Backend / API · Roles y permisos · Integración · prioridad Alta
- **Responsable:** Porfirio Ramírez
- **Pasos:** Docente demo crea un módulo en CALC-PRUEBA (no es editor).
- **Datos:** docente.demo@example.com
- **Resultado esperado:** Solo recibe los cursos que edita según curso_editores (DEMO-006 y DEMO-CUESTIONARIOS-010); crear un módulo en un curso ajeno da 403 y no se guarda.
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [03_integracion.log](../evidencias/logs/03_integracion.log)

### CP-ROL-05

**✅ APROBADO** — Usuario con varios roles recibe el de mayor jerarquía

- **Requisito:** RF-02 — Roles y permisos (estudiante, docente, administrador)
- **Módulo / área:** Backend / API · Roles y permisos · Integración · prioridad Media
- **Responsable:** Porfirio Ramírez
- **Pasos:** Agregar ADMINISTRADOR a un estudiante y hacer login; intentar agregar DOCENTE a otro estudiante.
- **Datos:** Estudiantes nuevos
- **Resultado esperado:** Login con rol ADMINISTRADOR (mayor jerarquía); ESTUDIANTE + DOCENTE rechazado por la base (55000, regla de 011).
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [03_integracion.log](../evidencias/logs/03_integracion.log)

### CP-SEG-01

**✅ APROBADO** — Límite de intentos de login

- **Requisito:** RNF-01 — Seguridad (tokens, contraseñas, límites, datos sensibles)
- **Módulo / área:** Backend / API · Seguridad · Integración · prioridad Alta
- **Responsable:** Porfirio Ramírez
- **Pasos:** 11 intentos de login fallidos seguidos desde la misma IP.
- **Datos:** Credenciales incorrectas
- **Resultado esperado:** Los 10 primeros 401; el 11.º 429 'Demasiados intentos'.
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [03_integracion.log](../evidencias/logs/03_integracion.log)

### CP-SEG-02

**✅ APROBADO** — Las respuestas no exponen datos sensibles

- **Requisito:** RNF-01 — Seguridad (tokens, contraseñas, límites, datos sensibles)
- **Módulo / área:** Backend / API · Seguridad · Integración · prioridad Alta
- **Responsable:** Porfirio Ramírez
- **Pasos:** Revisar el resumen del estudiante y una respuesta de error.
- **Datos:** Cuenta demo
- **Resultado esperado:** Sin contraseñas, hashes, SQL ni trazas internas.
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [03_integracion.log](../evidencias/logs/03_integracion.log)

### CP-CRUD-01

**✅ APROBADO** — Crear (registro) con datos válidos

- **Requisito:** RF-03 — Gestión de usuarios
- **Módulo / área:** Backend / API · CRUD usuarios · Integración · prioridad Alta
- **Responsable:** Porfirio Ramírez
- **Pasos:** POST /api/auth/register con nombre, apellido, email y password válidos.
- **Datos:** Usuario QA con correo único
- **Resultado esperado:** 201, usuario con id, rol ESTUDIANTE y sin passwordHash.
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [03_integracion.log](../evidencias/logs/03_integracion.log)

### CP-CRUD-02

**✅ APROBADO** — Crear con correo duplicado (otra capitalización)

- **Requisito:** RF-03 — Gestión de usuarios
- **Módulo / área:** Backend / API · CRUD usuarios · Integración · prioridad Alta
- **Responsable:** Porfirio Ramírez
- **Pasos:** Registrar dos veces el mismo correo; la segunda en mayúsculas.
- **Datos:** qa.xxx@example.com y QA.XXX@EXAMPLE.COM
- **Resultado esperado:** 409 'Ya existe un usuario con ese email'.
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [03_integracion.log](../evidencias/logs/03_integracion.log)

### CP-CRUD-03

**✅ APROBADO** — Crear con datos inválidos

- **Requisito:** RNF-02 — Validación de datos y manejo de errores
- **Módulo / área:** Backend / API · CRUD usuarios · Integración · prioridad Alta
- **Responsable:** Porfirio Ramírez
- **Pasos:** Registrar con email mal formado, contraseña de 7 y de 73 caracteres, nombre vacío y apellido de 51 caracteres.
- **Datos:** Varias combinaciones
- **Resultado esperado:** 400 'Datos inválidos' con el campo señalado en details.
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [03_integracion.log](../evidencias/logs/03_integracion.log)

### CP-CRUD-04

**✅ APROBADO** — Registro no permite escalar privilegios

- **Requisito:** RF-02 — Roles y permisos (estudiante, docente, administrador)
- **Módulo / área:** Backend / API · CRUD usuarios · Integración · prioridad Alta
- **Responsable:** Porfirio Ramírez
- **Pasos:** Registrar enviando rol: 'ADMINISTRADOR' en el cuerpo.
- **Datos:** {..., rol:'ADMINISTRADOR'}
- **Resultado esperado:** 201 con rol ESTUDIANTE; el campo rol se ignora.
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [03_integracion.log](../evidencias/logs/03_integracion.log)

### CP-CRUD-05

**✅ APROBADO** — Leer el usuario recién creado

- **Requisito:** RF-03 — Gestión de usuarios
- **Módulo / área:** Backend / API · CRUD usuarios · Integración · prioridad Alta
- **Responsable:** Porfirio Ramírez
- **Pasos:** Registrar, iniciar sesión y consultar GET /api/auth/me.
- **Datos:** Usuario QA
- **Resultado esperado:** 200 con los mismos nombre, apellido y email registrados.
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [03_integracion.log](../evidencias/logs/03_integracion.log)

### CP-CRUD-06

**⛔ BLOQUEADO** — Actualizar usuario / cambiar rol

- **Requisito:** RF-03 — Gestión de usuarios
- **Módulo / área:** Backend / API · CRUD usuarios · Integración · prioridad Media
- **Responsable:** Porfirio Ramírez
- **Pasos:** POST /api/admin/usuarios/:id/roles con el token del estudiante demo (ruta del contrato de INC-09).
- **Datos:** {rol:'DOCENTE'} con token de administrador
- **Resultado esperado:** 403: un estudiante no puede cambiar roles (o BLOQUEADO si la ruta no existe).
- **Resultado real:** BLOQUEADO: POST /api/admin/usuarios/:id/roles no está implementado en el backend (404).
- **Incidencias:** INC-09
- **Evidencia:** [03_integracion.log](../evidencias/logs/03_integracion.log)

### CP-CRUD-07

**⛔ BLOQUEADO** — Eliminar / desactivar usuario

- **Requisito:** RF-03 — Gestión de usuarios
- **Módulo / área:** Backend / API · CRUD usuarios · Integración · prioridad Baja
- **Responsable:** Porfirio Ramírez
- **Pasos:** PATCH /api/admin/usuarios/:id/estado {activo:false} con el token del estudiante demo (baja lógica).
- **Datos:** Usuario QA
- **Resultado esperado:** 403: un estudiante no puede desactivar usuarios (o BLOQUEADO si la ruta no existe).
- **Resultado real:** BLOQUEADO: PATCH /api/admin/usuarios/:id/estado no está implementado en el backend (404).
- **Incidencias:** INC-09
- **Evidencia:** [03_integracion.log](../evidencias/logs/03_integracion.log)

### CP-CRUD-08

**✅ APROBADO** — Consultar resumen y progreso de un estudiante

- **Requisito:** RF-08 — Dashboard y progreso del estudiante
- **Módulo / área:** Backend / API · CRUD usuarios · Integración · prioridad Media
- **Responsable:** Porfirio Ramírez
- **Pasos:** GET /api/students/:id y /progress con el token del propio estudiante; luego con el token de otro estudiante; y GET /api/students.
- **Datos:** Cuenta demo y un estudiante QA
- **Resultado esperado:** 200 para el propio estudiante con simulado=false; 403 para otro estudiante; el listado general aún no existe (404, ver INC-09).
- **Resultado real:** Coincide con el esperado.
- **Incidencias:** INC-08
- **Evidencia:** [03_integracion.log](../evidencias/logs/03_integracion.log)

### CP-CRUD-09

**✅ APROBADO** — Flujo académico por HTTP: inscripciones, actividades, intento, respuestas y entrega

- **Requisito:** RF-06 — Actividades, intentos y resultados del estudiante
- **Módulo / área:** Backend / API · CRUD académico · Integración · prioridad Media
- **Responsable:** Porfirio Ramírez
- **Pasos:** GET /mis-cursos, /modulos, /temas y /actividades; POST intento; PUT opciones correctas; POST entrega; GET resultados.
- **Datos:** Cuenta demo, curso DEMO-SQL-007, evaluación de SQL JOIN
- **Resultado esperado:** 201 al iniciar (sin exponer respuestas correctas), 100 % al entregar, intento CALIFICADO en PostgreSQL y visible en resultados.
- **Resultado real:** Coincide con el esperado.
- **Incidencias:** INC-10
- **Evidencia:** [03_integracion.log](../evidencias/logs/03_integracion.log)

### CP-CUR-01

**✅ APROBADO** — Crear curso y guardarlo en PostgreSQL

- **Requisito:** RF-04 — CRUD de cursos (administrador)
- **Módulo / área:** Backend / API · CRUD cursos · Integración · prioridad Alta
- **Responsable:** Porfirio Ramírez
- **Pasos:** POST /api/cursos como administrador y consultar la tabla cursos.
- **Datos:** Código QA-xxxx
- **Resultado esperado:** 201; fila en cursos con creado_por = administrador.
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [03_integracion.log](../evidencias/logs/03_integracion.log)

### CP-CUR-02

**✅ APROBADO** — Listar, filtrar y consultar cursos

- **Requisito:** RF-04 — CRUD de cursos (administrador)
- **Módulo / área:** Backend / API · CRUD cursos · Integración · prioridad Media
- **Responsable:** Porfirio Ramírez
- **Pasos:** GET /api/cursos, con filtro de estado y por id.
- **Datos:** Curso QA
- **Resultado esperado:** El curso aparece; el filtro respeta el estado; GET por id 200.
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [03_integracion.log](../evidencias/logs/03_integracion.log)

### CP-CUR-03

**✅ APROBADO** — Actualizar curso y persistir el cambio

- **Requisito:** RF-04 — CRUD de cursos (administrador)
- **Módulo / área:** Backend / API · CRUD cursos · Integración · prioridad Alta
- **Responsable:** Porfirio Ramírez
- **Pasos:** PUT /api/cursos/:id y consultar la tabla.
- **Datos:** Nombre y descripción nuevos
- **Resultado esperado:** 200 y los nuevos valores guardados.
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [03_integracion.log](../evidencias/logs/03_integracion.log)

### CP-CUR-04

**✅ APROBADO** — Archivar curso (baja lógica) y bloquear cambios posteriores

- **Requisito:** RF-04 — CRUD de cursos (administrador)
- **Módulo / área:** Backend / API · CRUD cursos · Integración · prioridad Alta
- **Responsable:** Porfirio Ramírez
- **Pasos:** PATCH estado ARCHIVADO; luego intentar reactivar y editar.
- **Datos:** Curso QA
- **Resultado esperado:** 200 al archivar y el registro se conserva; reactivar y editar → 409 (regla documentada).
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [03_integracion.log](../evidencias/logs/03_integracion.log)

### CP-CUR-05

**✅ APROBADO** — Código de curso duplicado

- **Requisito:** RF-04 — CRUD de cursos (administrador)
- **Módulo / área:** Backend / API · CRUD cursos · Integración · prioridad Media
- **Responsable:** Porfirio Ramírez
- **Pasos:** Crear un curso con un código existente.
- **Datos:** Código QA-xxxx
- **Resultado esperado:** 409 y no se crea un segundo registro.
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [03_integracion.log](../evidencias/logs/03_integracion.log)

### CP-CUR-06

**✅ APROBADO** — Datos inválidos e ids inexistentes en cursos

- **Requisito:** RF-04 — CRUD de cursos (administrador)
- **Módulo / área:** Backend / API · CRUD cursos · Integración · prioridad Media
- **Responsable:** Porfirio Ramírez
- **Pasos:** Código vacío, nombre de 151, descripción en blanco, estado inválido, id 'abc', id inexistente, paginación y filtro inválidos.
- **Datos:** Tabla de casos
- **Resultado esperado:** 400 en datos inválidos, 404 en id inexistente.
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [03_integracion.log](../evidencias/logs/03_integracion.log)

### CP-MT-01

**✅ APROBADO** — Crear módulo (BORRADOR por defecto) y guardarlo

- **Requisito:** RF-05 — CRUD de módulos y temas (docente/administrador)
- **Módulo / área:** Backend / API · CRUD módulos y temas · Integración · prioridad Alta
- **Responsable:** Porfirio Ramírez
- **Pasos:** POST /api/modulos como docente en DEMO-006.
- **Datos:** Módulo QA
- **Resultado esperado:** 201, estado BORRADOR, fila en modulos con el docente como autor.
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [03_integracion.log](../evidencias/logs/03_integracion.log)

### CP-MT-02

**✅ APROBADO** — Listar y actualizar módulo

- **Requisito:** RF-05 — CRUD de módulos y temas (docente/administrador)
- **Módulo / área:** Backend / API · CRUD módulos y temas · Integración · prioridad Alta
- **Responsable:** Porfirio Ramírez
- **Pasos:** GET /api/modulos?cursoId y PUT /api/modulos/:id sin estado.
- **Datos:** Módulo QA
- **Resultado esperado:** Aparece en la lista; el cambio se guarda y conserva el estado.
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [03_integracion.log](../evidencias/logs/03_integracion.log)

### CP-MT-03

**✅ APROBADO** — Orden de módulo duplicado

- **Requisito:** RF-05 — CRUD de módulos y temas (docente/administrador)
- **Módulo / área:** Backend / API · CRUD módulos y temas · Integración · prioridad Media
- **Responsable:** Porfirio Ramírez
- **Pasos:** Crear otro módulo con el mismo orden en el mismo curso.
- **Datos:** Orden repetido
- **Resultado esperado:** 409.
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [03_integracion.log](../evidencias/logs/03_integracion.log)

### CP-MT-04

**✅ APROBADO** — Crear, listar, actualizar y publicar tema

- **Requisito:** RF-05 — CRUD de módulos y temas (docente/administrador)
- **Módulo / área:** Backend / API · CRUD módulos y temas · Integración · prioridad Alta
- **Responsable:** Porfirio Ramírez
- **Pasos:** POST, GET, PUT y PATCH estado de un tema.
- **Datos:** Tema QA
- **Resultado esperado:** Cambios guardados en la tabla temas; estado PUBLICADO.
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [03_integracion.log](../evidencias/logs/03_integracion.log)

### CP-MT-05

**✅ APROBADO** — Cambiar estado del módulo

- **Requisito:** RF-05 — CRUD de módulos y temas (docente/administrador)
- **Módulo / área:** Backend / API · CRUD módulos y temas · Integración · prioridad Media
- **Responsable:** Porfirio Ramírez
- **Pasos:** PATCH estado PUBLICADO, ARCHIVADO y BORRADOR.
- **Datos:** Módulo QA
- **Resultado esperado:** 200 y cada estado guardado.
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [03_integracion.log](../evidencias/logs/03_integracion.log)

### CP-MT-06

**✅ APROBADO** — Reglas de eliminación de temas y módulos

- **Requisito:** RF-05 — CRUD de módulos y temas (docente/administrador)
- **Módulo / área:** Backend / API · CRUD módulos y temas · Integración · prioridad Alta
- **Responsable:** Porfirio Ramírez
- **Pasos:** Eliminar un módulo con temas; pasar el tema a BORRADOR y eliminarlo; eliminar el módulo.
- **Datos:** Módulo y tema QA
- **Resultado esperado:** 409 con temas dependientes; luego 200 y ambos desaparecen de la base.
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [03_integracion.log](../evidencias/logs/03_integracion.log)

### CP-MT-07

**✅ APROBADO** — Datos inválidos e ids inexistentes en módulos y temas

- **Requisito:** RF-05 — CRUD de módulos y temas (docente/administrador)
- **Módulo / área:** Backend / API · CRUD módulos y temas · Integración · prioridad Media
- **Responsable:** Porfirio Ramírez
- **Pasos:** Nombre vacío, orden 0 o texto, estado inválido, descripción de 1001, ids inválidos o inexistentes.
- **Datos:** Tabla de casos
- **Resultado esperado:** 400 en datos inválidos, 404 en ids inexistentes.
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [03_integracion.log](../evidencias/logs/03_integracion.log)

### CP-MT-08

**✅ APROBADO** — El estudiante solo ve contenido publicado

- **Requisito:** RF-05 — CRUD de módulos y temas (docente/administrador)
- **Módulo / área:** Backend / API · CRUD módulos y temas · Integración · prioridad Alta
- **Responsable:** Porfirio Ramírez
- **Pasos:** El administrador crea un módulo BORRADOR en DEMO-SQL-007 y luego lo publica.
- **Datos:** Módulo QA
- **Resultado esperado:** Oculto para el estudiante en BORRADOR; visible al publicarlo.
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [03_integracion.log](../evidencias/logs/03_integracion.log)

### CP-PER-01

**✅ APROBADO** — El registro se guarda en PostgreSQL de forma segura

- **Requisito:** RF-09 — Persistencia de datos en PostgreSQL
- **Módulo / área:** Backend / API · Persistencia · Integración · prioridad Alta
- **Responsable:** Porfirio Ramírez
- **Pasos:** Registrar por la API y consultar directamente usuarios y usuario_roles.
- **Datos:** Usuario QA
- **Resultado esperado:** 1 fila en usuarios con hash bcrypt (no la contraseña en texto plano) y 1 rol ESTUDIANTE activo.
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [03_integracion.log](../evidencias/logs/03_integracion.log)

### CP-PER-02

**✅ APROBADO** — Los datos sobreviven a un reinicio del backend

- **Requisito:** RF-09 — Persistencia de datos en PostgreSQL
- **Módulo / área:** Backend / API · Persistencia · Integración · prioridad Alta
- **Responsable:** Porfirio Ramírez
- **Pasos:** Registrar un usuario, cerrar la conexión, iniciar un proceso NUEVO con backend/src/server.js e iniciar sesión.
- **Datos:** Usuario QA
- **Resultado esperado:** El servidor nuevo arranca (checkRoles OK) y el login devuelve 200.
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [03_integracion.log](../evidencias/logs/03_integracion.log)

### CP-PER-03

**✅ APROBADO** — Un registro rechazado no deja datos a medias

- **Requisito:** RF-09 — Persistencia de datos en PostgreSQL
- **Módulo / área:** Backend / API · Persistencia · Integración · prioridad Media
- **Responsable:** Porfirio Ramírez
- **Pasos:** Contar filas, provocar un duplicado y datos inválidos, volver a contar.
- **Datos:** Correo existente
- **Resultado esperado:** El número de usuarios y de usuario_roles no cambia.
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [03_integracion.log](../evidencias/logs/03_integracion.log)

### CP-PER-04

**✅ APROBADO** — Resultados persistidos del seed de integración

- **Requisito:** RF-09 — Persistencia de datos en PostgreSQL
- **Módulo / área:** Base de datos · Persistencia · Integración · prioridad Media
- **Responsable:** Jeison Rosario
- **Pasos:** Consultar resultados_actividades para la cuenta demo con el rol del backend.
- **Datos:** Curso DEMO-003
- **Resultado esperado:** Práctica: promedio 50, nota académica NULL. Evaluación: promedio 100, nota 100.
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [03_integracion.log](../evidencias/logs/03_integracion.log)

### CP-BD-01

**✅ APROBADO** — Regresión de la migración 003 (actividades, intentos, resultados, permisos)

- **Requisito:** RNF-04 — Integridad y reglas de la base de datos
- **Módulo / área:** Base de datos · Pruebas SQL existentes · SQL · prioridad Alta
- **Responsable:** Jeison Rosario
- **Pasos:** psql -f database/test/pruebas_migracion_003.sql sobre la base de QA.
- **Datos:** Seeds iniciales
- **Resultado esperado:** Termina con 'PRUEBAS 003 COMPLETADAS' y ROLLBACK.
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [03_integracion.log](../evidencias/logs/03_integracion.log)

### CP-BD-02

**✅ APROBADO** — Pruebas de la migración 004 (inscripción)

- **Requisito:** RNF-04 — Integridad y reglas de la base de datos
- **Módulo / área:** Base de datos · Pruebas SQL existentes · SQL · prioridad Alta
- **Responsable:** Jeison Rosario
- **Pasos:** psql -f database/test/pruebas_migracion_004.sql.
- **Datos:** Datos propios del script
- **Resultado esperado:** Avisos OK 1–7 y 'PRUEBAS 004 COMPLETADAS'.
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [03_integracion.log](../evidencias/logs/03_integracion.log)

### CP-BD-03

**✅ APROBADO** — Restricciones de integridad (5 rechazos esperados)

- **Requisito:** RNF-04 — Integridad y reglas de la base de datos
- **Módulo / área:** Base de datos · Pruebas SQL existentes · SQL · prioridad Media
- **Responsable:** Jeison Rosario
- **Pasos:** psql -f database/test/pruebas_restricciones.sql (cada bloque debe fallar).
- **Datos:** Seeds iniciales
- **Resultado esperado:** Exactamente 5 errores de restricción, uno por bloque.
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [03_integracion.log](../evidencias/logs/03_integracion.log)

### CP-BD-04

**✅ APROBADO** — Orden de módulos y temas (4 rechazos esperados)

- **Requisito:** RNF-04 — Integridad y reglas de la base de datos
- **Módulo / área:** Base de datos · Pruebas SQL existentes · SQL · prioridad Media
- **Responsable:** Jeison Rosario
- **Pasos:** psql -f database/test/pruebas_temas_modulos.sql.
- **Datos:** Seeds de módulos y temas
- **Resultado esperado:** Exactamente 4 errores, uno por bloque.
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [03_integracion.log](../evidencias/logs/03_integracion.log)

### CP-BD-05

**✅ APROBADO** — Permisos del rol plataforma_backend

- **Requisito:** RNF-04 — Integridad y reglas de la base de datos
- **Módulo / área:** Base de datos · Pruebas SQL existentes · SQL · prioridad Alta
- **Responsable:** Jeison Rosario
- **Pasos:** psql -f database/test/pruebas_permisos.sql.
- **Datos:** —
- **Resultado esperado:** Sin INSERT en intentos, sin UPDATE en respuestas, sin DELETE en selecciones; con EXECUTE en iniciar_intento.
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [03_integracion.log](../evidencias/logs/03_integracion.log)

### CP-BD-06

**✅ APROBADO** — Pruebas de la migración 005 (CRUD de cursos)

- **Requisito:** RNF-04 — Integridad y reglas de la base de datos
- **Módulo / área:** Base de datos · Pruebas SQL del equipo · SQL · prioridad Alta
- **Responsable:** Jeison Rosario
- **Pasos:** psql -f database/test/pruebas_migracion_005.sql
- **Datos:** Fixtures propios
- **Resultado esperado:** 'PRUEBAS 005 COMPLETADAS' y ROLLBACK.
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [03_integracion.log](../evidencias/logs/03_integracion.log)

### CP-BD-07

**✅ APROBADO** — Pruebas de la migración 006 (módulos y temas)

- **Requisito:** RNF-04 — Integridad y reglas de la base de datos
- **Módulo / área:** Base de datos · Pruebas SQL del equipo · SQL · prioridad Alta
- **Responsable:** Jeison Rosario
- **Pasos:** psql -f database/test/pruebas_migracion_006.sql
- **Datos:** Fixtures propios
- **Resultado esperado:** 'PRUEBAS 006 COMPLETADAS' y ROLLBACK.
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [03_integracion.log](../evidencias/logs/03_integracion.log)

### CP-BD-08

**✅ APROBADO** — Pruebas de la migración 007 (lectura del estudiante)

- **Requisito:** RNF-04 — Integridad y reglas de la base de datos
- **Módulo / área:** Base de datos · Pruebas SQL del equipo · SQL · prioridad Alta
- **Responsable:** Jeison Rosario
- **Pasos:** psql -f database/test/pruebas_migracion_007.sql
- **Datos:** Fixtures propios
- **Resultado esperado:** 'PRUEBAS 007 COMPLETADAS' y ROLLBACK.
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [03_integracion.log](../evidencias/logs/03_integracion.log)

### CP-BD-09

**✅ APROBADO** — Pruebas de la migración 008 (integración y motor)

- **Requisito:** RNF-04 — Integridad y reglas de la base de datos
- **Módulo / área:** Base de datos · Pruebas SQL del equipo · SQL · prioridad Alta
- **Responsable:** Jeison Rosario
- **Pasos:** psql -f database/test/pruebas_migracion_008.sql
- **Datos:** Seeds DEMO-SQL-007 y DEMO-006
- **Resultado esperado:** 'PRUEBAS 008 COMPLETADAS' y ROLLBACK.
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [03_integracion.log](../evidencias/logs/03_integracion.log)

### CP-BD-10

**✅ APROBADO** — Pruebas del seed de integración DEMO-SQL-007

- **Requisito:** RNF-04 — Integridad y reglas de la base de datos
- **Módulo / área:** Base de datos · Pruebas SQL del equipo · SQL · prioridad Media
- **Responsable:** Jeison Rosario
- **Pasos:** psql -f database/test/pruebas_seed_integracion_resultados.sql
- **Datos:** Seed recién cargado
- **Resultado esperado:** Seis 'OK SEED' y 'PRUEBAS SEED INTEGRACION COMPLETADAS'.
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [03_integracion.log](../evidencias/logs/03_integracion.log)

### CP-BD-11

**✅ APROBADO** — Pruebas de la migración 009 (dificultad y candidatas)

- **Requisito:** RNF-04 — Integridad y reglas de la base de datos
- **Módulo / área:** Base de datos · Pruebas SQL del equipo · SQL · prioridad Media
- **Responsable:** Jeison Rosario
- **Pasos:** Ejecutar database/test/pruebas_migracion_009.sql sobre la base de QA.
- **Datos:** Seeds del repositorio
- **Resultado esperado:** 'OK 009' y 'PRUEBAS 009 COMPLETADAS'.
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [03_integracion.log](../evidencias/logs/03_integracion.log)

### CP-BD-12

**✅ APROBADO** — Pruebas del seed de dificultad 009

- **Requisito:** RNF-04 — Integridad y reglas de la base de datos
- **Módulo / área:** Base de datos · Pruebas SQL del equipo · SQL · prioridad Media
- **Responsable:** Jeison Rosario
- **Pasos:** Ejecutar database/test/pruebas_seed_dificultad_009.sql sobre la base de QA.
- **Datos:** Seeds del repositorio
- **Resultado esperado:** 'PRUEBAS SEED 009 COMPLETADAS'.
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [03_integracion.log](../evidencias/logs/03_integracion.log)

### CP-BD-13

**✅ APROBADO** — Selección de actividad según el ajuste del motor (ejemplo JS de la 009)

- **Requisito:** RF-07 — Motor adaptativo: recomendaciones según desempeño
- **Módulo / área:** Base de datos · Pruebas SQL del equipo · Unitaria · prioridad Media
- **Responsable:** Jeison Rosario
- **Pasos:** Ejecutar database/test/pruebas_seleccion_009.cjs sobre la base de QA.
- **Datos:** Seeds del repositorio
- **Resultado esperado:** node --test sin fallos: reduced→BAJA, current→MEDIA, increased→ALTA, límites y empates.
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [03_integracion.log](../evidencias/logs/03_integracion.log)

### CP-MOTD-01

**✅ APROBADO** — Prueba de Daniel: rendimiento bajo

- **Requisito:** RF-07 — Motor adaptativo: recomendaciones según desempeño
- **Módulo / área:** Motor adaptativo · Pruebas del motor (Daniel) · Unitaria · prioridad Alta
- **Responsable:** Daniel Beltre
- **Pasos:** adaptive-engine/tests/test_engine.py::test_low_performance
- **Datos:** score 45, 6 errores
- **Resultado esperado:** reinforce_topic / reduced.
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [02b_pruebas_motor_daniel.log](../evidencias/logs/02b_pruebas_motor_daniel.log)

### CP-MOTD-02

**✅ APROBADO** — Prueba de Daniel: rendimiento medio

- **Requisito:** RF-07 — Motor adaptativo: recomendaciones según desempeño
- **Módulo / área:** Motor adaptativo · Pruebas del motor (Daniel) · Unitaria · prioridad Alta
- **Responsable:** Daniel Beltre
- **Pasos:** test_engine.py::test_medium_performance
- **Datos:** score 75, 2 errores
- **Resultado esperado:** maintain_difficulty.
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [02b_pruebas_motor_daniel.log](../evidencias/logs/02b_pruebas_motor_daniel.log)

### CP-MOTD-03

**✅ APROBADO** — Prueba de Daniel: rendimiento alto

- **Requisito:** RF-07 — Motor adaptativo: recomendaciones según desempeño
- **Módulo / área:** Motor adaptativo · Pruebas del motor (Daniel) · Unitaria · prioridad Alta
- **Responsable:** Daniel Beltre
- **Pasos:** test_engine.py::test_high_performance
- **Datos:** score 95, 0 errores, 1 intento
- **Resultado esperado:** increase_difficulty.
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [02b_pruebas_motor_daniel.log](../evidencias/logs/02b_pruebas_motor_daniel.log)

### CP-MOTD-04

**✅ APROBADO** — Prueba de Daniel: interacciones vacías

- **Requisito:** RF-07 — Motor adaptativo: recomendaciones según desempeño
- **Módulo / área:** Motor adaptativo · Pruebas del motor (Daniel) · Unitaria · prioridad Alta
- **Responsable:** Daniel Beltre
- **Pasos:** test_engine.py::test_empty_interactions
- **Datos:** interactions = []
- **Resultado esperado:** ValueError.
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [02b_pruebas_motor_daniel.log](../evidencias/logs/02b_pruebas_motor_daniel.log)

### CP-MOTD-05

**✅ APROBADO** — Prueba de Daniel: puntuación inválida

- **Requisito:** RF-07 — Motor adaptativo: recomendaciones según desempeño
- **Módulo / área:** Motor adaptativo · Pruebas del motor (Daniel) · Unitaria · prioridad Media
- **Responsable:** Daniel Beltre
- **Pasos:** test_engine.py::test_invalid_score
- **Datos:** score 150
- **Resultado esperado:** ValueError.
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [02b_pruebas_motor_daniel.log](../evidencias/logs/02b_pruebas_motor_daniel.log)

### CP-MOTD-06

**✅ APROBADO** — Prueba de Daniel: campo obligatorio faltante

- **Requisito:** RF-07 — Motor adaptativo: recomendaciones según desempeño
- **Módulo / área:** Motor adaptativo · Pruebas del motor (Daniel) · Unitaria · prioridad Media
- **Responsable:** Daniel Beltre
- **Pasos:** test_engine.py::test_missing_required_field
- **Datos:** sin navigation_count
- **Resultado esperado:** ValueError.
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [02b_pruebas_motor_daniel.log](../evidencias/logs/02b_pruebas_motor_daniel.log)

### CP-MOTD-07

**✅ APROBADO** — Prueba de Daniel: json raíz que no es un objeto

- **Requisito:** RNF-02 — Validación de datos y manejo de errores
- **Módulo / área:** Motor adaptativo · Pruebas del motor (Daniel) · Unitaria · prioridad Media
- **Responsable:** Daniel Beltre
- **Pasos:** adaptive-engine/tests/test_engine.py::test_invalid_json_root
- **Datos:** Datos de la prueba
- **Resultado esperado:** ValueError (corrige INC-03).
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [02b_pruebas_motor_daniel.log](../evidencias/logs/02b_pruebas_motor_daniel.log)

### CP-MOTD-08

**✅ APROBADO** — Prueba de Daniel: interactions con estructura inválida

- **Requisito:** RNF-02 — Validación de datos y manejo de errores
- **Módulo / área:** Motor adaptativo · Pruebas del motor (Daniel) · Unitaria · prioridad Media
- **Responsable:** Daniel Beltre
- **Pasos:** adaptive-engine/tests/test_engine.py::test_invalid_interactions_structure
- **Datos:** Datos de la prueba
- **Resultado esperado:** ValueError.
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [02b_pruebas_motor_daniel.log](../evidencias/logs/02b_pruebas_motor_daniel.log)

### CP-MOTD-09

**✅ APROBADO** — Prueba de Daniel: elemento de interactions que no es objeto

- **Requisito:** RNF-02 — Validación de datos y manejo de errores
- **Módulo / área:** Motor adaptativo · Pruebas del motor (Daniel) · Unitaria · prioridad Media
- **Responsable:** Daniel Beltre
- **Pasos:** adaptive-engine/tests/test_engine.py::test_invalid_interaction_item
- **Datos:** Datos de la prueba
- **Resultado esperado:** ValueError.
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [02b_pruebas_motor_daniel.log](../evidencias/logs/02b_pruebas_motor_daniel.log)

### CP-MOTD-10

**✅ APROBADO** — Prueba de Daniel: valores infinity

- **Requisito:** RNF-02 — Validación de datos y manejo de errores
- **Módulo / área:** Motor adaptativo · Pruebas del motor (Daniel) · Unitaria · prioridad Media
- **Responsable:** Daniel Beltre
- **Pasos:** adaptive-engine/tests/test_engine.py::test_infinity_values
- **Datos:** Datos de la prueba
- **Resultado esperado:** ValueError (corrige INC-04).
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [02b_pruebas_motor_daniel.log](../evidencias/logs/02b_pruebas_motor_daniel.log)

### CP-MOTD-11

**✅ APROBADO** — Prueba de Daniel: valores nan

- **Requisito:** RNF-02 — Validación de datos y manejo de errores
- **Módulo / área:** Motor adaptativo · Pruebas del motor (Daniel) · Unitaria · prioridad Media
- **Responsable:** Daniel Beltre
- **Pasos:** adaptive-engine/tests/test_engine.py::test_nan_values
- **Datos:** Datos de la prueba
- **Resultado esperado:** ValueError.
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [02b_pruebas_motor_daniel.log](../evidencias/logs/02b_pruebas_motor_daniel.log)

### CP-MOTD-12

**✅ APROBADO** — Prueba de Daniel: falta student_id

- **Requisito:** RNF-02 — Validación de datos y manejo de errores
- **Módulo / área:** Motor adaptativo · Pruebas del motor (Daniel) · Unitaria · prioridad Media
- **Responsable:** Daniel Beltre
- **Pasos:** adaptive-engine/tests/test_engine.py::test_missing_student_id
- **Datos:** Datos de la prueba
- **Resultado esperado:** ValueError claro (corrige INC-05).
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [02b_pruebas_motor_daniel.log](../evidencias/logs/02b_pruebas_motor_daniel.log)

### CP-MOTD-13

**✅ APROBADO** — Prueba de Daniel: falta topic

- **Requisito:** RNF-02 — Validación de datos y manejo de errores
- **Módulo / área:** Motor adaptativo · Pruebas del motor (Daniel) · Unitaria · prioridad Media
- **Responsable:** Daniel Beltre
- **Pasos:** adaptive-engine/tests/test_engine.py::test_missing_topic
- **Datos:** Datos de la prueba
- **Resultado esperado:** ValueError claro (corrige INC-05).
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [02b_pruebas_motor_daniel.log](../evidencias/logs/02b_pruebas_motor_daniel.log)

### CP-MOTD-14

**✅ APROBADO** — Prueba de Daniel: booleanos en campos numéricos

- **Requisito:** RNF-02 — Validación de datos y manejo de errores
- **Módulo / área:** Motor adaptativo · Pruebas del motor (Daniel) · Unitaria · prioridad Media
- **Responsable:** Daniel Beltre
- **Pasos:** adaptive-engine/tests/test_engine.py::test_boolean_numeric_fields
- **Datos:** Datos de la prueba
- **Resultado esperado:** ValueError (corrige INC-06).
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [02b_pruebas_motor_daniel.log](../evidencias/logs/02b_pruebas_motor_daniel.log)

### CP-MOTD-15

**✅ APROBADO** — Prueba de Daniel: decimales en conteos

- **Requisito:** RNF-02 — Validación de datos y manejo de errores
- **Módulo / área:** Motor adaptativo · Pruebas del motor (Daniel) · Unitaria · prioridad Media
- **Responsable:** Daniel Beltre
- **Pasos:** adaptive-engine/tests/test_engine.py::test_decimal_integer_fields
- **Datos:** Datos de la prueba
- **Resultado esperado:** ValueError (corrige INC-07).
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [02b_pruebas_motor_daniel.log](../evidencias/logs/02b_pruebas_motor_daniel.log)

### CP-MOTD-16

**✅ APROBADO** — Prueba de Daniel: decimales válidos en minutos y puntuación

- **Requisito:** RF-07 — Motor adaptativo: recomendaciones según desempeño
- **Módulo / área:** Motor adaptativo · Pruebas del motor (Daniel) · Unitaria · prioridad Media
- **Responsable:** Daniel Beltre
- **Pasos:** adaptive-engine/tests/test_engine.py::test_valid_decimal_fields
- **Datos:** Datos de la prueba
- **Resultado esperado:** Se aceptan y procesan.
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [02b_pruebas_motor_daniel.log](../evidencias/logs/02b_pruebas_motor_daniel.log)

### CP-MOTD-17

**✅ APROBADO** — Prueba de Daniel: cli con json válido

- **Requisito:** RF-07 — Motor adaptativo: recomendaciones según desempeño
- **Módulo / área:** Motor adaptativo · Pruebas del motor (Daniel) · Unitaria · prioridad Media
- **Responsable:** Daniel Beltre
- **Pasos:** adaptive-engine/tests/test_engine.py::test_cli_valid_json
- **Datos:** Datos de la prueba
- **Resultado esperado:** Código 0 y JSON en stdout.
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [02b_pruebas_motor_daniel.log](../evidencias/logs/02b_pruebas_motor_daniel.log)

### CP-MOTD-18

**✅ APROBADO** — Prueba de Daniel: cli con raíz json inválida

- **Requisito:** RNF-02 — Validación de datos y manejo de errores
- **Módulo / área:** Motor adaptativo · Pruebas del motor (Daniel) · Unitaria · prioridad Media
- **Responsable:** Daniel Beltre
- **Pasos:** adaptive-engine/tests/test_engine.py::test_cli_invalid_json_root
- **Datos:** Datos de la prueba
- **Resultado esperado:** Código 1 y error JSON en stderr.
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [02b_pruebas_motor_daniel.log](../evidencias/logs/02b_pruebas_motor_daniel.log)

### CP-MOTD-19

**✅ APROBADO** — Prueba de Daniel: cli con infinity/nan

- **Requisito:** RNF-02 — Validación de datos y manejo de errores
- **Módulo / área:** Motor adaptativo · Pruebas del motor (Daniel) · Unitaria · prioridad Media
- **Responsable:** Daniel Beltre
- **Pasos:** adaptive-engine/tests/test_engine.py::test_cli_invalid_constants
- **Datos:** Datos de la prueba
- **Resultado esperado:** Código 1 y error JSON (sin Infinity en la salida).
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [02b_pruebas_motor_daniel.log](../evidencias/logs/02b_pruebas_motor_daniel.log)

### CP-MOTD-20

**✅ APROBADO** — Prueba de Daniel: cli con json mal formado

- **Requisito:** RNF-02 — Validación de datos y manejo de errores
- **Módulo / área:** Motor adaptativo · Pruebas del motor (Daniel) · Unitaria · prioridad Media
- **Responsable:** Daniel Beltre
- **Pasos:** adaptive-engine/tests/test_engine.py::test_cli_malformed_json
- **Datos:** Datos de la prueba
- **Resultado esperado:** Código 1 y error JSON en stderr.
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [02b_pruebas_motor_daniel.log](../evidencias/logs/02b_pruebas_motor_daniel.log)

### CP-MOT-01

**✅ APROBADO** — Escenario 1 — Rendimiento bajo

- **Requisito:** RF-07 — Motor adaptativo: recomendaciones según desempeño
- **Módulo / área:** Motor adaptativo · Escenarios · Unitaria · prioridad Alta
- **Responsable:** Daniel Beltre
- **Pasos:** process_student con puntuación 45 y 6 errores.
- **Datos:** score=45, errors=6, attempts=2
- **Resultado esperado:** action=reinforce_topic, difficulty=reduced, mensaje con el tema.
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [02_unitarias_motor.log](../evidencias/logs/02_unitarias_motor.log)

### CP-MOT-02

**✅ APROBADO** — Escenario 2 — Rendimiento medio

- **Requisito:** RF-07 — Motor adaptativo: recomendaciones según desempeño
- **Módulo / área:** Motor adaptativo · Escenarios · Unitaria · prioridad Alta
- **Responsable:** Daniel Beltre
- **Pasos:** process_student con puntuación 75 y 2 errores.
- **Datos:** score=75, errors=2, attempts=2
- **Resultado esperado:** action=maintain_difficulty, difficulty=current.
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [02_unitarias_motor.log](../evidencias/logs/02_unitarias_motor.log)

### CP-MOT-03

**✅ APROBADO** — Escenario 3 — Rendimiento alto

- **Requisito:** RF-07 — Motor adaptativo: recomendaciones según desempeño
- **Módulo / área:** Motor adaptativo · Escenarios · Unitaria · prioridad Alta
- **Responsable:** Daniel Beltre
- **Pasos:** process_student con puntuación 95, 0 errores y 1 intento.
- **Datos:** score=95, errors=0, attempts=1
- **Resultado esperado:** action=increase_difficulty, difficulty=increased.
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [02_unitarias_motor.log](../evidencias/logs/02_unitarias_motor.log)

### CP-MOT-04

**✅ APROBADO** — Valores límite de las reglas (60 %, 85 %, 2 y 5 errores, 2 intentos)

- **Requisito:** RF-07 — Motor adaptativo: recomendaciones según desempeño
- **Módulo / área:** Motor adaptativo · Escenarios · Unitaria · prioridad Alta
- **Responsable:** Daniel Beltre
- **Pasos:** Evaluar combinaciones justo en y alrededor de cada umbral.
- **Datos:** Tabla parametrizada
- **Resultado esperado:** Cada combinación cae en la regla que indica INTEGRATION.md (orden: refuerzo → aumento → mantener).
- **Resultado real:** Coincide con el esperado. 9 verificaciones aprobadas.
- **Evidencia:** [02_unitarias_motor.log](../evidencias/logs/02_unitarias_motor.log)
- **Verificaciones (9):**
  - ✅ `test_CP_MOT_04_valores_limite_de_las_reglas[59.99-0-1-reinforce_topic]`
  - ✅ `test_CP_MOT_04_valores_limite_de_las_reglas[60-0-1-maintain_difficulty]`
  - ✅ `test_CP_MOT_04_valores_limite_de_las_reglas[90-5-1-reinforce_topic]`
  - ✅ `test_CP_MOT_04_valores_limite_de_las_reglas[90-4-1-maintain_difficulty]`
  - ✅ `test_CP_MOT_04_valores_limite_de_las_reglas[84.99-0-1-maintain_difficulty]`
  - ✅ `test_CP_MOT_04_valores_limite_de_las_reglas[85-2-2-increase_difficulty]`
  - ✅ `test_CP_MOT_04_valores_limite_de_las_reglas[85-3-2-maintain_difficulty]`
  - ✅ `test_CP_MOT_04_valores_limite_de_las_reglas[85-2-3-maintain_difficulty]`
  - ✅ `test_CP_MOT_04_valores_limite_de_las_reglas[50-0-1-reinforce_topic]`

### CP-MOT-05

**✅ APROBADO** — Material complementario con 5 o más repeticiones

- **Requisito:** RF-07 — Motor adaptativo: recomendaciones según desempeño
- **Módulo / área:** Motor adaptativo · Escenarios · Unitaria · prioridad Media
- **Responsable:** Daniel Beltre
- **Pasos:** Refuerzo con 5 repeticiones y mantener con 5 repeticiones.
- **Datos:** repetitions=5
- **Resultado esperado:** Solo el refuerzo añade 'material complementario'.
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [02_unitarias_motor.log](../evidencias/logs/02_unitarias_motor.log)

### CP-MOT-06

**✅ APROBADO** — Datos de ejemplo data/estudiante_prueba.json

- **Requisito:** RF-07 — Motor adaptativo: recomendaciones según desempeño
- **Módulo / área:** Motor adaptativo · Escenarios · Unitaria · prioridad Media
- **Responsable:** Daniel Beltre
- **Pasos:** Procesar el archivo de ejemplo del repositorio.
- **Datos:** 3 interacciones de SQL JOIN
- **Resultado esperado:** Promedio 53.33, 9 errores, 3 intentos promedio → reinforce_topic.
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [02_unitarias_motor.log](../evidencias/logs/02_unitarias_motor.log)

### CP-MOT-07

**✅ APROBADO** — Cálculo correcto del perfil con varias interacciones

- **Requisito:** RF-07 — Motor adaptativo: recomendaciones según desempeño
- **Módulo / área:** Motor adaptativo · Escenarios · Unitaria · prioridad Media
- **Responsable:** Daniel Beltre
- **Pasos:** Comparar el perfil con cálculos manuales.
- **Datos:** 3 interacciones con valores conocidos
- **Resultado esperado:** Promedios, sumas y total de interacciones correctos.
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [02_unitarias_motor.log](../evidencias/logs/02_unitarias_motor.log)

### CP-MOT-08

**✅ APROBADO** — La salida respeta el contrato usado por el frontend

- **Requisito:** RF-07 — Motor adaptativo: recomendaciones según desempeño
- **Módulo / área:** Motor adaptativo · Contrato · Unitaria · prioridad Media
- **Responsable:** Daniel Beltre
- **Pasos:** Verificar claves y valores permitidos de profile y recommendation.
- **Datos:** Escenario medio
- **Resultado esperado:** Mismas claves que INTEGRATION.md y que el tipo Recommendation de frontend/src/types.
- **Resultado real:** Coincide con el esperado. 2 verificaciones aprobadas.
- **Evidencia:** [02_unitarias_motor.log](../evidencias/logs/02_unitarias_motor.log)
- **Verificaciones (2):**
  - ✅ `test_CP_MOT_08_salida_respeta_el_contrato_del_frontend`
  - ✅ `test_CP_MOT_08_no_modifica_los_datos_de_entrada`

### CP-MOT-09

**✅ APROBADO** — main.py --stdin devuelve JSON que Node puede leer

- **Requisito:** RF-07 — Motor adaptativo: recomendaciones según desempeño
- **Módulo / área:** Motor adaptativo · Integración Node ↔ Python · Integración · prioridad Alta
- **Responsable:** Daniel Beltre
- **Pasos:** Desde Node, ejecutar python main.py --stdin enviando JSON y hacer JSON.parse de la salida.
- **Datos:** Los 3 escenarios
- **Resultado esperado:** Código de salida 0 y JSON válido con la acción esperada.
- **Resultado real:** Coincide con el esperado. 3 verificaciones aprobadas.
- **Evidencia:** [03_integracion.log](../evidencias/logs/03_integracion.log)
- **Verificaciones (3):**
  - ✅ `CP-MOT-09 --stdin escenario bajo devuelve JSON legible por Node`
  - ✅ `CP-MOT-09 --stdin escenario medio devuelve JSON legible por Node`
  - ✅ `CP-MOT-09 --stdin escenario alto devuelve JSON legible por Node`

### CP-MOT-10

**✅ APROBADO** — main.py en modo local (sin --stdin) se ejecuta sin errores críticos

- **Requisito:** RF-07 — Motor adaptativo: recomendaciones según desempeño
- **Módulo / área:** Motor adaptativo · Integración Node ↔ Python · Integración · prioridad Media
- **Responsable:** Daniel Beltre
- **Pasos:** python main.py desde adaptive-engine.
- **Datos:** data/estudiante_prueba.json
- **Resultado esperado:** Código 0, imprime PERFIL y RECOMENDACIÓN.
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [03_integracion.log](../evidencias/logs/03_integracion.log)

### CP-MOT-11

**✅ APROBADO** — Backend llama al motor: POST /api/students/:id/recommendation

- **Requisito:** RF-07 — Motor adaptativo: recomendaciones según desempeño
- **Módulo / área:** Backend / API · Integración Node ↔ Python · Integración · prioridad Alta
- **Responsable:** Porfirio Ramírez
- **Pasos:** POST /api/students/:id/recommendation con {topic:'SQL JOIN'} y el token del estudiante demo.
- **Datos:** SQL JOIN (promedio 16.67)
- **Resultado esperado:** 200 con accion=reinforce_topic y dificultad=reduced calculadas por Python.
- **Resultado real:** Coincide con el esperado.
- **Incidencias:** INC-11
- **Evidencia:** [03_integracion.log](../evidencias/logs/03_integracion.log)

### CP-ADP-01

**✅ APROBADO** — Escenario bajo por la API: SQL JOIN

- **Requisito:** RF-07 — Motor adaptativo: recomendaciones según desempeño
- **Módulo / área:** Motor adaptativo · Escenarios por API · Integración · prioridad Alta
- **Responsable:** Daniel Beltre
- **Pasos:** POST /api/mis-inscripciones/:id/temas/:temaId/recomendacion y POST /api/students/:id/recommendation.
- **Datos:** SQL JOIN (0, 25, 25 → 16.67)
- **Resultado esperado:** reinforce_topic / reduced en ambas rutas.
- **Resultado real:** Coincide con el esperado.
- **Incidencias:** INC-11
- **Evidencia:** [03_integracion.log](../evidencias/logs/03_integracion.log)

### CP-ADP-02

**✅ APROBADO** — Escenario medio por la API: SQL WHERE

- **Requisito:** RF-07 — Motor adaptativo: recomendaciones según desempeño
- **Módulo / área:** Motor adaptativo · Escenarios por API · Integración · prioridad Alta
- **Responsable:** Daniel Beltre
- **Pasos:** Igual que CP-ADP-01 con SQL WHERE.
- **Datos:** SQL WHERE (50, 75, 75 → 66.67)
- **Resultado esperado:** maintain_difficulty / current.
- **Resultado real:** Coincide con el esperado.
- **Incidencias:** INC-11
- **Evidencia:** [03_integracion.log](../evidencias/logs/03_integracion.log)

### CP-ADP-03

**✅ APROBADO** — Escenario alto por la API: SQL SELECT

- **Requisito:** RF-07 — Motor adaptativo: recomendaciones según desempeño
- **Módulo / área:** Motor adaptativo · Escenarios por API · Integración · prioridad Alta
- **Responsable:** Daniel Beltre
- **Pasos:** Igual que CP-ADP-01 con SQL SELECT.
- **Datos:** SQL SELECT (75, 100, 100 → 91.67)
- **Resultado esperado:** increase_difficulty / increased.
- **Resultado real:** Coincide con el esperado.
- **Incidencias:** INC-11
- **Evidencia:** [03_integracion.log](../evidencias/logs/03_integracion.log)

### CP-ADP-04

**✅ APROBADO** — La evidencia de la recomendación coincide con PostgreSQL

- **Requisito:** RF-07 — Motor adaptativo: recomendaciones según desempeño
- **Módulo / área:** Motor adaptativo · Escenarios por API · Integración · prioridad Media
- **Responsable:** Daniel Beltre
- **Pasos:** Comparar mastery con el promedio de los intentos calificados en la base.
- **Datos:** Los tres temas
- **Resultado esperado:** mastery igual al promedio real; errores enteros ≥ 0.
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [03_integracion.log](../evidencias/logs/03_integracion.log)

### CP-ADP-05

**✅ APROBADO** — El progreso recomienda reforzar el tema más débil

- **Requisito:** RF-07 — Motor adaptativo: recomendaciones según desempeño
- **Módulo / área:** Motor adaptativo · Escenarios por API · Integración · prioridad Alta
- **Responsable:** Daniel Beltre
- **Pasos:** GET /api/students/:id/progress y comparar con el tema de menor promedio calculado en PostgreSQL.
- **Datos:** Cuenta demo (incluye el tema 'SQL JOIN (demo dificultad)' del seed 009)
- **Resultado esperado:** Recomienda el tema con menor promedio real, con reinforce_topic y prioridad alta.
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [03_integracion.log](../evidencias/logs/03_integracion.log)

### CP-ADP-06

**✅ APROBADO** — Un intento nuevo cambia los datos que analiza el motor

- **Requisito:** RF-07 — Motor adaptativo: recomendaciones según desempeño
- **Módulo / área:** Motor adaptativo · Escenarios por API · Integración · prioridad Media
- **Responsable:** Daniel Beltre
- **Pasos:** Hacer un intento al 100 % en la evaluación de SQL JOIN y volver a pedir la recomendación.
- **Datos:** Evaluación de SQL JOIN
- **Resultado esperado:** El promedio (mastery) sube y coincide con la base.
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [03_integracion.log](../evidencias/logs/03_integracion.log)

### CP-ADP-07

**✅ APROBADO** — Estudiante sin intentos

- **Requisito:** RF-07 — Motor adaptativo: recomendaciones según desempeño
- **Módulo / área:** Motor adaptativo · Casos límite · Integración · prioridad Alta
- **Responsable:** Daniel Beltre
- **Pasos:** Estudiante nuevo pide recomendación, resumen y progreso; el demo pide recomendación de un tema publicado sin intentos.
- **Datos:** Estudiante QA y tema QA
- **Resultado esperado:** 404 con mensaje claro; resumen y progreso 200 con recomendación null (sin errores 500).
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [03_integracion.log](../evidencias/logs/03_integracion.log)

### CP-ADP-08

**✅ APROBADO** — Datos inválidos en las rutas del motor

- **Requisito:** RF-07 — Motor adaptativo: recomendaciones según desempeño
- **Módulo / área:** Motor adaptativo · Casos límite · Integración · prioridad Alta
- **Responsable:** Daniel Beltre
- **Pasos:** Tema vacío o largo, ids inválidos, inscripción ajena y sin token.
- **Datos:** Tabla de casos
- **Resultado esperado:** 400, 403 o 401 según el caso; nunca 500.
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [03_integracion.log](../evidencias/logs/03_integracion.log)

### CP-ADP-09

**✅ APROBADO** — Errores del motor: Python ausente o motor que falla

- **Requisito:** RF-07 — Motor adaptativo: recomendaciones según desempeño
- **Módulo / área:** Motor adaptativo · Casos límite · Integración · prioridad Alta
- **Responsable:** Daniel Beltre
- **Pasos:** Configurar PYTHON_EXECUTABLE inválido y luego un ejecutable que no es Python.
- **Datos:** PYTHON_EXECUTABLE
- **Resultado esperado:** 502 'El motor de recomendación no está disponible' sin detalles internos; el progreso sigue respondiendo 200; se recupera al volver Python.
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [03_integracion.log](../evidencias/logs/03_integracion.log)

### CP-VAL-01

**✅ APROBADO** — Interacciones vacías

- **Requisito:** RNF-02 — Validación de datos y manejo de errores
- **Módulo / área:** Motor adaptativo · Datos vacíos e incorrectos · Unitaria · prioridad Alta
- **Responsable:** Daniel Beltre
- **Pasos:** process_student con interactions = [].
- **Datos:** []
- **Resultado esperado:** ValueError 'al menos una interacción'.
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [02_unitarias_motor.log](../evidencias/logs/02_unitarias_motor.log)

### CP-VAL-02

**✅ APROBADO** — Interacciones ausentes o null

- **Requisito:** RNF-02 — Validación de datos y manejo de errores
- **Módulo / área:** Motor adaptativo · Datos vacíos e incorrectos · Unitaria · prioridad Alta
- **Responsable:** Daniel Beltre
- **Pasos:** Sin la clave interactions y con interactions = None.
- **Datos:** {} / None
- **Resultado esperado:** ValueError.
- **Resultado real:** Coincide con el esperado. 2 verificaciones aprobadas.
- **Evidencia:** [02_unitarias_motor.log](../evidencias/logs/02_unitarias_motor.log)
- **Verificaciones (2):**
  - ✅ `test_CP_VAL_02_interacciones_ausentes_o_null[ausente]`
  - ✅ `test_CP_VAL_02_interacciones_ausentes_o_null[null]`

### CP-VAL-03

**✅ APROBADO** — Campo obligatorio faltante (cada uno de los 6)

- **Requisito:** RNF-02 — Validación de datos y manejo de errores
- **Módulo / área:** Motor adaptativo · Datos vacíos e incorrectos · Unitaria · prioridad Alta
- **Responsable:** Daniel Beltre
- **Pasos:** Eliminar uno a uno los campos obligatorios.
- **Datos:** study_minutes … score_percentage
- **Resultado esperado:** ValueError que nombra el campo faltante.
- **Resultado real:** Coincide con el esperado. 6 verificaciones aprobadas.
- **Evidencia:** [02_unitarias_motor.log](../evidencias/logs/02_unitarias_motor.log)
- **Verificaciones (6):**
  - ✅ `test_CP_VAL_03_campo_obligatorio_faltante[study_minutes]`
  - ✅ `test_CP_VAL_03_campo_obligatorio_faltante[errors]`
  - ✅ `test_CP_VAL_03_campo_obligatorio_faltante[attempts]`
  - ✅ `test_CP_VAL_03_campo_obligatorio_faltante[repetitions]`
  - ✅ `test_CP_VAL_03_campo_obligatorio_faltante[navigation_count]`
  - ✅ `test_CP_VAL_03_campo_obligatorio_faltante[score_percentage]`

### CP-VAL-04

**✅ APROBADO** — Valores no numéricos o nulos

- **Requisito:** RNF-02 — Validación de datos y manejo de errores
- **Módulo / área:** Motor adaptativo · Datos vacíos e incorrectos · Unitaria · prioridad Alta
- **Responsable:** Daniel Beltre
- **Pasos:** Enviar 'abc', '', None y listas en campos numéricos.
- **Datos:** score_percentage='abc', errors=None…
- **Resultado esperado:** ValueError que indica que el valor debe ser numérico.
- **Resultado real:** Coincide con el esperado. 5 verificaciones aprobadas.
- **Evidencia:** [02_unitarias_motor.log](../evidencias/logs/02_unitarias_motor.log)
- **Verificaciones (5):**
  - ✅ `test_CP_VAL_04_valores_no_numericos_o_nulos[score_percentage-abc]`
  - ✅ `test_CP_VAL_04_valores_no_numericos_o_nulos[score_percentage-]`
  - ✅ `test_CP_VAL_04_valores_no_numericos_o_nulos[errors-None]`
  - ✅ `test_CP_VAL_04_valores_no_numericos_o_nulos[attempts-valor3]`
  - ✅ `test_CP_VAL_04_valores_no_numericos_o_nulos[study_minutes-veinte]`

### CP-VAL-05

**✅ APROBADO** — Valores fuera de rango

- **Requisito:** RNF-02 — Validación de datos y manejo de errores
- **Módulo / área:** Motor adaptativo · Datos vacíos e incorrectos · Unitaria · prioridad Alta
- **Responsable:** Daniel Beltre
- **Pasos:** score 150 y -1, minutos/errores/repeticiones/navegación negativos, attempts 0.
- **Datos:** Tabla parametrizada
- **Resultado esperado:** ValueError 'fuera de los rangos permitidos'.
- **Resultado real:** Coincide con el esperado. 7 verificaciones aprobadas.
- **Evidencia:** [02_unitarias_motor.log](../evidencias/logs/02_unitarias_motor.log)
- **Verificaciones (7):**
  - ✅ `test_CP_VAL_05_valores_fuera_de_rango[score_percentage-150]`
  - ✅ `test_CP_VAL_05_valores_fuera_de_rango[score_percentage--1]`
  - ✅ `test_CP_VAL_05_valores_fuera_de_rango[study_minutes--5]`
  - ✅ `test_CP_VAL_05_valores_fuera_de_rango[errors--1]`
  - ✅ `test_CP_VAL_05_valores_fuera_de_rango[attempts-0]`
  - ✅ `test_CP_VAL_05_valores_fuera_de_rango[repetitions--2]`
  - ✅ `test_CP_VAL_05_valores_fuera_de_rango[navigation_count--3]`

### CP-VAL-06

**✅ APROBADO** — Números enviados como texto ('90')

- **Requisito:** RNF-02 — Validación de datos y manejo de errores
- **Módulo / área:** Motor adaptativo · Datos vacíos e incorrectos · Unitaria · prioridad Baja
- **Responsable:** Daniel Beltre
- **Pasos:** Enviar valores numéricos como cadenas.
- **Datos:** score_percentage='90'
- **Resultado esperado:** Se convierten y se procesan (comportamiento documentado por pd.to_numeric).
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [02_unitarias_motor.log](../evidencias/logs/02_unitarias_motor.log)

### CP-VAL-07

**✅ APROBADO** — Falta student_id o topic

- **Requisito:** RNF-02 — Validación de datos y manejo de errores
- **Módulo / área:** Motor adaptativo · Datos vacíos e incorrectos · Unitaria · prioridad Media
- **Responsable:** Daniel Beltre
- **Pasos:** process_student sin student_id y sin topic.
- **Datos:** {topic, interactions} / {student_id, interactions}
- **Resultado esperado:** ValueError con mensaje claro que nombre el campo (igual que los demás campos obligatorios).
- **Resultado real:** Coincide con el esperado. 2 verificaciones aprobadas.
- **Incidencias:** INC-05
- **Evidencia:** [02_unitarias_motor.log](../evidencias/logs/02_unitarias_motor.log)
- **Verificaciones (2):**
  - ✅ `test_CP_VAL_07_falta_student_id_o_topic[student_id]`
  - ✅ `test_CP_VAL_07_falta_student_id_o_topic[topic]`

### CP-VAL-08

**✅ APROBADO** — interactions con tipo incorrecto

- **Requisito:** RNF-02 — Validación de datos y manejo de errores
- **Módulo / área:** Motor adaptativo · Datos vacíos e incorrectos · Unitaria · prioridad Media
- **Responsable:** Daniel Beltre
- **Pasos:** interactions como texto, objeto y lista de números.
- **Datos:** 'abc', {a:1}, [1,2]
- **Resultado esperado:** ValueError controlado (no otra excepción).
- **Resultado real:** Coincide con el esperado. 3 verificaciones aprobadas.
- **Evidencia:** [02_unitarias_motor.log](../evidencias/logs/02_unitarias_motor.log)
- **Verificaciones (3):**
  - ✅ `test_CP_VAL_08_interactions_con_tipo_incorrecto[abc]`
  - ✅ `test_CP_VAL_08_interactions_con_tipo_incorrecto[valor1]`
  - ✅ `test_CP_VAL_08_interactions_con_tipo_incorrecto[valor2]`

### CP-VAL-09

**✅ APROBADO** — Valores infinitos (Infinity) o NaN

- **Requisito:** RNF-02 — Validación de datos y manejo de errores
- **Módulo / área:** Motor adaptativo · Datos vacíos e incorrectos · Unitaria · prioridad Media
- **Responsable:** Daniel Beltre
- **Pasos:** Enviar float('inf') y float('nan') en campos numéricos.
- **Datos:** study_minutes=inf, score=nan
- **Resultado esperado:** ValueError: no son datos válidos.
- **Resultado real:** Coincide con el esperado. 3 verificaciones aprobadas.
- **Incidencias:** INC-04
- **Evidencia:** [02_unitarias_motor.log](../evidencias/logs/02_unitarias_motor.log)
- **Verificaciones (3):**
  - ✅ `test_CP_VAL_09_infinito_o_nan_se_rechazan[study_minutes-inf]`
  - ✅ `test_CP_VAL_09_infinito_o_nan_se_rechazan[score_percentage-nan]`
  - ✅ `test_CP_VAL_09_infinito_o_nan_se_rechazan[navigation_count-inf]`

### CP-VAL-10

**✅ APROBADO** — Valores booleanos en campos numéricos

- **Requisito:** RNF-02 — Validación de datos y manejo de errores
- **Módulo / área:** Motor adaptativo · Datos vacíos e incorrectos · Unitaria · prioridad Baja
- **Responsable:** Daniel Beltre
- **Pasos:** Enviar true/false en score_percentage y errors.
- **Datos:** score_percentage=True
- **Resultado esperado:** ValueError (true no es una puntuación).
- **Resultado real:** Coincide con el esperado. 2 verificaciones aprobadas.
- **Incidencias:** INC-06
- **Evidencia:** [02_unitarias_motor.log](../evidencias/logs/02_unitarias_motor.log)
- **Verificaciones (2):**
  - ✅ `test_CP_VAL_10_booleanos_se_rechazan[score_percentage]`
  - ✅ `test_CP_VAL_10_booleanos_se_rechazan[errors]`

### CP-VAL-11

**✅ APROBADO** — Conteos con decimales (errores, intentos, repeticiones, navegación)

- **Requisito:** RNF-02 — Validación de datos y manejo de errores
- **Módulo / área:** Motor adaptativo · Datos vacíos e incorrectos · Unitaria · prioridad Baja
- **Responsable:** Daniel Beltre
- **Pasos:** Enviar errors=2.7.
- **Datos:** errors=2.7
- **Resultado esperado:** ValueError: los conteos deben ser enteros (hoy se truncan en silencio).
- **Resultado real:** Coincide con el esperado. 4 verificaciones aprobadas.
- **Incidencias:** INC-07
- **Evidencia:** [02_unitarias_motor.log](../evidencias/logs/02_unitarias_motor.log)
- **Verificaciones (4):**
  - ✅ `test_CP_VAL_11_conteos_con_decimales_se_rechazan[errors]`
  - ✅ `test_CP_VAL_11_conteos_con_decimales_se_rechazan[attempts]`
  - ✅ `test_CP_VAL_11_conteos_con_decimales_se_rechazan[repetitions]`
  - ✅ `test_CP_VAL_11_conteos_con_decimales_se_rechazan[navigation_count]`

### CP-VAL-12

**✅ APROBADO** — CLI: JSON mal formado

- **Requisito:** RNF-02 — Validación de datos y manejo de errores
- **Módulo / área:** Motor adaptativo · Datos vacíos e incorrectos · Integración · prioridad Media
- **Responsable:** Daniel Beltre
- **Pasos:** Enviar texto no JSON a main.py --stdin.
- **Datos:** { esto no es json
- **Resultado esperado:** Código 1 y {"error": ...} en stderr.
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [03_integracion.log](../evidencias/logs/03_integracion.log)

### CP-VAL-13

**✅ APROBADO** — CLI: interacciones vacías

- **Requisito:** RNF-02 — Validación de datos y manejo de errores
- **Módulo / área:** Motor adaptativo · Datos vacíos e incorrectos · Integración · prioridad Alta
- **Responsable:** Daniel Beltre
- **Pasos:** Enviar un estudiante con interactions=[] a main.py --stdin.
- **Datos:** interactions: []
- **Resultado esperado:** Código 1 y {"error": ...} en stderr.
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [03_integracion.log](../evidencias/logs/03_integracion.log)

### CP-VAL-14

**✅ APROBADO** — CLI: JSON válido cuya raíz no es un objeto

- **Requisito:** RNF-02 — Validación de datos y manejo de errores
- **Módulo / área:** Motor adaptativo · Datos vacíos e incorrectos · Integración · prioridad Media
- **Responsable:** Daniel Beltre
- **Pasos:** Enviar [], "texto", 5 y null a main.py --stdin.
- **Datos:** [] / "x" / 5 / null
- **Resultado esperado:** Código 1 y {"error": ...} en stderr (sin traceback de Python).
- **Resultado real:** Coincide con el esperado. 4 verificaciones aprobadas.
- **Incidencias:** INC-03
- **Evidencia:** [03_integracion.log](../evidencias/logs/03_integracion.log)
- **Verificaciones (4):**
  - ✅ `CP-VAL-14 CLI con raíz JSON que no es objeto: []`
  - ✅ `CP-VAL-14 CLI con raíz JSON que no es objeto: "texto"`
  - ✅ `CP-VAL-14 CLI con raíz JSON que no es objeto: 5`
  - ✅ `CP-VAL-14 CLI con raíz JSON que no es objeto: null`

### CP-VAL-15

**✅ APROBADO** — CLI: Infinity en la entrada no rompe el JSON de salida

- **Requisito:** RNF-02 — Validación de datos y manejo de errores
- **Módulo / área:** Motor adaptativo · Datos vacíos e incorrectos · Integración · prioridad Media
- **Responsable:** Daniel Beltre
- **Pasos:** Enviar study_minutes: Infinity (Python lo acepta al leer).
- **Datos:** study_minutes: Infinity
- **Resultado esperado:** Rechazo con código 1, o salida que JSON.parse de Node pueda leer.
- **Resultado real:** Coincide con el esperado.
- **Incidencias:** INC-04
- **Evidencia:** [03_integracion.log](../evidencias/logs/03_integracion.log)

### CP-BE-01

**✅ APROBADO** — registerDto acepta y rechaza según las reglas

- **Requisito:** RNF-02 — Validación de datos y manejo de errores
- **Módulo / área:** Backend / API · Validación · Unitaria · prioridad Alta
- **Responsable:** Porfirio Ramírez
- **Pasos:** safeParse con datos válidos e inválidos.
- **Datos:** Tabla de casos
- **Resultado esperado:** Válidos aceptados (con trim); inválidos rechazados con mensaje.
- **Resultado real:** Coincide con el esperado. 8 verificaciones aprobadas.
- **Evidencia:** [01_unitarias_node.log](../evidencias/logs/01_unitarias_node.log)
- **Verificaciones (8):**
  - ✅ `CP-BE-01 acepta datos válidos y aplica trim`
  - ✅ `CP-BE-01 rechaza email mal formado`
  - ✅ `CP-BE-01 rechaza contraseña de 7 caracteres`
  - ✅ `CP-BE-01 rechaza contraseña de 73 caracteres`
  - ✅ `CP-BE-01 rechaza nombre vacío`
  - ✅ `CP-BE-01 rechaza apellido de 51 caracteres`
  - ✅ `CP-BE-01 rechaza nombre numérico`
  - ✅ `CP-BE-01 acepta los límites exactos (8 y 72 caracteres, 50 en nombre)`

### CP-BE-02

**✅ APROBADO** — loginDto exige email y password

- **Requisito:** RNF-02 — Validación de datos y manejo de errores
- **Módulo / área:** Backend / API · Validación · Unitaria · prioridad Media
- **Responsable:** Porfirio Ramírez
- **Pasos:** safeParse con campos vacíos, ausentes y con tipos erróneos.
- **Datos:** —
- **Resultado esperado:** Rechazo en todos los casos inválidos.
- **Resultado real:** Coincide con el esperado. 5 verificaciones aprobadas.
- **Evidencia:** [01_unitarias_node.log](../evidencias/logs/01_unitarias_node.log)
- **Verificaciones (5):**
  - ✅ `CP-BE-02 rechaza campos vacíos`
  - ✅ `CP-BE-02 rechaza campos ausentes`
  - ✅ `CP-BE-02 rechaza campos email solo con espacios`
  - ✅ `CP-BE-02 rechaza campos password numérico`
  - ✅ `CP-BE-02 acepta credenciales con formato correcto`

### CP-BE-03

**✅ APROBADO** — toUserResponse nunca expone campos internos

- **Requisito:** RNF-01 — Seguridad (tokens, contraseñas, límites, datos sensibles)
- **Módulo / área:** Backend / API · Seguridad · Unitaria · prioridad Alta
- **Responsable:** Porfirio Ramírez
- **Pasos:** Pasar un objeto con passwordHash y activo.
- **Datos:** —
- **Resultado esperado:** Solo id, nombre, apellido, email y rol.
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [01_unitarias_node.log](../evidencias/logs/01_unitarias_node.log)

### CP-BE-04

**✅ APROBADO** — Middleware validate

- **Requisito:** RNF-02 — Validación de datos y manejo de errores
- **Módulo / área:** Backend / API · Validación · Unitaria · prioridad Media
- **Responsable:** Porfirio Ramírez
- **Pasos:** Ejecutar con cuerpo válido e inválido.
- **Datos:** —
- **Resultado esperado:** Inválido → AppError 400 con details {campo, mensaje}; válido → req.body limpio y next().
- **Resultado real:** Coincide con el esperado. 2 verificaciones aprobadas.
- **Evidencia:** [01_unitarias_node.log](../evidencias/logs/01_unitarias_node.log)
- **Verificaciones (2):**
  - ✅ `CP-BE-04 cuerpo inválido → AppError 400 con details {campo, mensaje}`
  - ✅ `CP-BE-04 cuerpo válido → next() y req.body limpio`

### CP-BE-05

**✅ APROBADO** — Middleware verifyToken

- **Requisito:** RNF-01 — Seguridad (tokens, contraseñas, límites, datos sensibles)
- **Módulo / área:** Backend / API · Seguridad · Unitaria · prioridad Alta
- **Responsable:** Porfirio Ramírez
- **Pasos:** Sin cabecera, esquema Basic, token inválido, expirado y válido.
- **Datos:** —
- **Resultado esperado:** 401 en los inválidos; con el válido, req.user = {id, rol}.
- **Resultado real:** Coincide con el esperado. 7 verificaciones aprobadas.
- **Evidencia:** [01_unitarias_node.log](../evidencias/logs/01_unitarias_node.log)
- **Verificaciones (7):**
  - ✅ `CP-BE-05 rechaza sin cabecera con 401`
  - ✅ `CP-BE-05 rechaza esquema Basic con 401`
  - ✅ `CP-BE-05 rechaza Bearer sin token con 401`
  - ✅ `CP-BE-05 rechaza token basura con 401`
  - ✅ `CP-BE-05 rechaza firmado con otro secreto con 401`
  - ✅ `CP-BE-05 rechaza expirado con 401`
  - ✅ `CP-BE-05 token válido → req.user con id y rol`

### CP-BE-06

**✅ APROBADO** — requireRole y requirePermission

- **Requisito:** RF-02 — Roles y permisos (estudiante, docente, administrador)
- **Módulo / área:** Backend / API · Seguridad · Unitaria · prioridad Media
- **Responsable:** Porfirio Ramírez
- **Pasos:** Probar cada rol contra cada permiso de config/permissions.js.
- **Datos:** —
- **Resultado esperado:** 403 si el rol no está autorizado; error si el permiso no existe.
- **Resultado real:** Coincide con el esperado. 3 verificaciones aprobadas.
- **Evidencia:** [01_unitarias_node.log](../evidencias/logs/01_unitarias_node.log)
- **Verificaciones (3):**
  - ✅ `CP-BE-06 requireRole permite el rol indicado y bloquea los demás`
  - ✅ `CP-BE-06 cada permiso respeta config/permissions.js para los 3 roles`
  - ✅ `CP-BE-06 un permiso no definido produce un error de programación`

### CP-BE-07

**✅ APROBADO** — errorHandler traduce cada tipo de error

- **Requisito:** RNF-02 — Validación de datos y manejo de errores
- **Módulo / área:** Backend / API · Errores · Unitaria · prioridad Media
- **Responsable:** Porfirio Ramírez
- **Pasos:** AppError, JSON inválido, código 23505 y error inesperado.
- **Datos:** —
- **Resultado esperado:** status propio, 400, 409 y 500 sin filtrar detalles internos.
- **Resultado real:** Coincide con el esperado. 5 verificaciones aprobadas.
- **Incidencias:** INC-02
- **Evidencia:** [01_unitarias_node.log](../evidencias/logs/01_unitarias_node.log)
- **Verificaciones (5):**
  - ✅ `CP-BE-07 AppError conserva su status, mensaje y details`
  - ✅ `CP-BE-07 JSON inválido → 400 'JSON inválido'`
  - ✅ `CP-BE-07 violación de unicidad de PostgreSQL (23505) → 409`
  - ✅ `CP-BE-07 error inesperado → 500 sin filtrar el detalle interno`
  - ✅ `CP-BE-07 notFound → 404 JSON`

### CP-BE-08

**✅ APROBADO** — OpenAPI coincide con las rutas implementadas

- **Requisito:** RNF-05 — Documentación de la API (OpenAPI)
- **Módulo / área:** Backend / API · Documentación · Unitaria · prioridad Baja
- **Responsable:** Porfirio Ramírez
- **Pasos:** Comparar paths de openapi.yaml con los routers de Express.
- **Datos:** —
- **Resultado esperado:** Mismos endpoints y enum de roles igual a config/roles.js.
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [01_unitarias_node.log](../evidencias/logs/01_unitarias_node.log)

### CP-BE-09

**✅ APROBADO** — Health check y ruta inexistente

- **Requisito:** RNF-02 — Validación de datos y manejo de errores
- **Módulo / área:** Backend / API · Errores · Integración · prioridad Baja
- **Responsable:** Porfirio Ramírez
- **Pasos:** GET /api/health y GET /api/no-existe.
- **Datos:** —
- **Resultado esperado:** 200 {status:'ok'}; una ruta que no existe responde 404 JSON 'Ruta no encontrada' (también sin token).
- **Resultado real:** Coincide con el esperado.
- **Incidencias:** INC-14
- **Evidencia:** [03_integracion.log](../evidencias/logs/03_integracion.log)

### CP-BE-10

**✅ APROBADO** — Cuerpo demasiado grande (413)

- **Requisito:** RNF-02 — Validación de datos y manejo de errores
- **Módulo / área:** Backend / API · Errores · Integración · prioridad Baja
- **Responsable:** Porfirio Ramírez
- **Pasos:** POST /api/auth/login con un cuerpo de más de 100 KB.
- **Datos:** email de 200.000 caracteres
- **Resultado esperado:** 413 con el mensaje en español 'El cuerpo de la petición es demasiado grande'.
- **Resultado real:** Coincide con el esperado.
- **Incidencias:** INC-13
- **Evidencia:** [03_integracion.log](../evidencias/logs/03_integracion.log)

### CP-FE-01

**✅ APROBADO** — loginSchema

- **Requisito:** RNF-02 — Validación de datos y manejo de errores
- **Módulo / área:** Frontend · Validación · Unitaria · prioridad Media
- **Responsable:** Yuleidy De Los Santos
- **Pasos:** safeParse con correo vacío, mal formado, contraseña vacía y datos válidos.
- **Datos:** —
- **Resultado esperado:** Mensajes 'Ingresa tu correo.', 'Ingresa un correo válido.', 'Ingresa tu contraseña.'
- **Resultado real:** Coincide con el esperado. 4 verificaciones aprobadas.
- **Evidencia:** [01_unitarias_node.log](../evidencias/logs/01_unitarias_node.log)
- **Verificaciones (4):**
  - ✅ `CP-FE-01 correo vacío → 'Ingresa tu correo.'`
  - ✅ `CP-FE-01 correo mal formado → 'Ingresa un correo válido.'`
  - ✅ `CP-FE-01 contraseña vacía → 'Ingresa tu contraseña.'`
  - ✅ `CP-FE-01 datos válidos se aceptan`

### CP-FE-02

**✅ APROBADO** — registerSchema

- **Requisito:** RNF-02 — Validación de datos y manejo de errores
- **Módulo / área:** Frontend · Validación · Unitaria · prioridad Media
- **Responsable:** Yuleidy De Los Santos
- **Pasos:** Contraseñas distintas, cortas, largas y nombres de más de 50 caracteres.
- **Datos:** —
- **Resultado esperado:** Rechazo con el mensaje y el campo correctos.
- **Resultado real:** Coincide con el esperado. 7 verificaciones aprobadas.
- **Evidencia:** [01_unitarias_node.log](../evidencias/logs/01_unitarias_node.log)
- **Verificaciones (7):**
  - ✅ `CP-FE-02 contraseñas distintas → 'Las contraseñas no coinciden.' en confirmPassword`
  - ✅ `CP-FE-02 contraseña corta → 'La contraseña debe tener al menos 8 caracteres.' en password`
  - ✅ `CP-FE-02 contraseña de 73 → 'Máximo 72 caracteres.' en password`
  - ✅ `CP-FE-02 nombre de 51 → 'Máximo 50 caracteres.' en nombre`
  - ✅ `CP-FE-02 apellido vacío → 'Ingresa tu apellido.' en apellido`
  - ✅ `CP-FE-02 confirmación vacía → 'Confirma tu contraseña.' en confirmPassword`
  - ✅ `CP-FE-02 datos válidos se aceptan`

### CP-FE-03

**✅ APROBADO** — Reglas del registro iguales en frontend y backend

- **Requisito:** RNF-02 — Validación de datos y manejo de errores
- **Módulo / área:** Frontend · Validación · Unitaria · prioridad Media
- **Responsable:** Yuleidy De Los Santos
- **Pasos:** Pasar los mismos datos a registerSchema (frontend) y registerDto (backend).
- **Datos:** Tabla de casos frontera
- **Resultado esperado:** Ambos aceptan o ambos rechazan cada caso.
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [01_unitarias_node.log](../evidencias/logs/01_unitarias_node.log)

### CP-UI-01

**✅ APROBADO** — Login real desde el navegador contra el backend (CORS) — re-prueba de INC-01

- **Requisito:** RF-01 — Autenticación: registro, inicio y cierre de sesión
- **Módulo / área:** Backend / API · Integración Frontend ↔ Backend · Funcional (E2E) · prioridad Alta
- **Responsable:** Porfirio Ramírez
- **Pasos:** Frontend con VITE_USE_MOCK=false en otro origen y backend real con CORS_ORIGIN; iniciar sesión con la cuenta demo.
- **Datos:** estudiante.demo@example.com / DemoEquipo-2026!
- **Resultado esperado:** Redirige al Dashboard sin errores de CORS.
- **Resultado real:** Coincide con el esperado.
- **Incidencias:** INC-01
- **Evidencia:** [CP-UI-01_login_real_con_cors.png](../evidencias/capturas/CP-UI-01_login_real_con_cors.png) · [04_e2e.log](../evidencias/logs/04_e2e.log)

### CP-UI-02

**✅ APROBADO** — Login válido en la pantalla

- **Requisito:** RF-01 — Autenticación: registro, inicio y cierre de sesión
- **Módulo / área:** Frontend · Login (UI) · Funcional (E2E) · prioridad Alta
- **Responsable:** Yuleidy De Los Santos
- **Pasos:** Escribir credenciales válidas y pulsar 'Iniciar sesión'.
- **Datos:** Cuenta demo
- **Resultado esperado:** Redirige a '/', muestra el nombre del usuario y su rol en la barra.
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [CP-UI-02_login_valido_dashboard.png](../evidencias/capturas/CP-UI-02_login_valido_dashboard.png) · [04_e2e.log](../evidencias/logs/04_e2e.log)

### CP-UI-03

**✅ APROBADO** — Login inválido en la pantalla

- **Requisito:** RF-01 — Autenticación: registro, inicio y cierre de sesión
- **Módulo / área:** Frontend · Login (UI) · Funcional (E2E) · prioridad Alta
- **Responsable:** Yuleidy De Los Santos
- **Pasos:** Escribir contraseña incorrecta y enviar.
- **Datos:** Cuenta demo / ClaveIncorrecta1
- **Resultado esperado:** Permanece en /login y muestra 'Credenciales inválidas'.
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [CP-UI-03_login_invalido.png](../evidencias/capturas/CP-UI-03_login_invalido.png) · [04_e2e.log](../evidencias/logs/04_e2e.log)

### CP-UI-04

**✅ APROBADO** — Validación de campos vacíos e inválidos en el formulario

- **Requisito:** RNF-02 — Validación de datos y manejo de errores
- **Módulo / área:** Frontend · Login (UI) · Funcional (E2E) · prioridad Media
- **Responsable:** Yuleidy De Los Santos
- **Pasos:** Enviar el formulario vacío y luego con un correo mal formado.
- **Datos:** '' y 'correo-invalido'
- **Resultado esperado:** Mensajes de validación junto a cada campo; no se llama al backend.
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [CP-UI-04a_login_campos_vacios.png](../evidencias/capturas/CP-UI-04a_login_campos_vacios.png) · [CP-UI-04b_login_correo_invalido.png](../evidencias/capturas/CP-UI-04b_login_correo_invalido.png) · [04_e2e.log](../evidencias/logs/04_e2e.log)

### CP-UI-05

**✅ APROBADO** — Rutas protegidas sin sesión

- **Requisito:** RF-02 — Roles y permisos (estudiante, docente, administrador)
- **Módulo / área:** Frontend · Navegación · Funcional (E2E) · prioridad Alta
- **Responsable:** Yuleidy De Los Santos
- **Pasos:** Abrir /, /contenido, /resultados, /progreso, /cursos y /gestion sin sesión.
- **Datos:** —
- **Resultado esperado:** Redirección a /login en todos los casos.
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [CP-UI-05_ruta_protegida_redirige.png](../evidencias/capturas/CP-UI-05_ruta_protegida_redirige.png) · [04_e2e.log](../evidencias/logs/04_e2e.log)

### CP-UI-06

**✅ APROBADO** — Registro desde la pantalla y login con la cuenta nueva

- **Requisito:** RF-01 — Autenticación: registro, inicio y cierre de sesión
- **Módulo / área:** Frontend · CRUD usuarios (UI) · Funcional (E2E) · prioridad Alta
- **Responsable:** Yuleidy De Los Santos
- **Pasos:** Completar /registro, enviar, iniciar sesión con la cuenta creada.
- **Datos:** Usuario QA único
- **Resultado esperado:** Cuenta creada (201) e inicio de sesión exitoso.
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [CP-UI-06a_registro_formulario.png](../evidencias/capturas/CP-UI-06a_registro_formulario.png) · [CP-UI-06b_registro_exitoso.png](../evidencias/capturas/CP-UI-06b_registro_exitoso.png) · [04_e2e.log](../evidencias/logs/04_e2e.log)

### CP-UI-07

**✅ APROBADO** — Navegación entre pantallas sin recarga

- **Requisito:** RNF-03 — Usabilidad y navegación del frontend
- **Módulo / área:** Frontend · Navegación · Funcional (E2E) · prioridad Media
- **Responsable:** Yuleidy De Los Santos
- **Pasos:** Con sesión, pulsar Contenido, Resultados, Progreso y Dashboard en la barra.
- **Datos:** —
- **Resultado esperado:** Cambia la URL y el contenido sin recargar la página (SPA).
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [04_e2e.log](../evidencias/logs/04_e2e.log)

### CP-UI-08

**✅ APROBADO** — La sesión se conserva al recargar y se borra al cerrar sesión

- **Requisito:** RF-01 — Autenticación: registro, inicio y cierre de sesión
- **Módulo / área:** Frontend · Persistencia (UI) · Funcional (E2E) · prioridad Media
- **Responsable:** Yuleidy De Los Santos
- **Pasos:** Iniciar sesión, recargar (F5), luego pulsar 'Cerrar sesión' e intentar volver a '/'.
- **Datos:** Cuenta demo
- **Resultado esperado:** Tras recargar sigue dentro; tras cerrar sesión vuelve a /login y no puede regresar.
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [CP-UI-08_sesion_cerrada.png](../evidencias/capturas/CP-UI-08_sesion_cerrada.png) · [04_e2e.log](../evidencias/logs/04_e2e.log)

### CP-UI-09

**✅ APROBADO** — Dashboard con datos reales del backend

- **Requisito:** RF-08 — Dashboard y progreso del estudiante
- **Módulo / área:** Frontend · Integración Frontend ↔ Backend · Funcional (E2E) · prioridad Alta
- **Responsable:** Yuleidy De Los Santos
- **Pasos:** Con VITE_USE_MOCK=false, iniciar sesión como estudiante demo y revisar el Dashboard.
- **Datos:** Cuenta demo
- **Resultado esperado:** Muestra el resumen y la tarjeta del motor con datos reales (SQL JOIN), sin etiquetas ni actividad de ejemplo.
- **Resultado real:** Coincide con el esperado.
- **Incidencias:** INC-16
- **Evidencia:** [CP-UI-09_dashboard_datos_reales.png](../evidencias/capturas/CP-UI-09_dashboard_datos_reales.png) · [04_e2e.log](../evidencias/logs/04_e2e.log)

### CP-UI-10

**✅ APROBADO** — Cuestionario real de Contenido: responder y entregar

- **Requisito:** RF-07 — Motor adaptativo: recomendaciones según desempeño
- **Módulo / área:** Frontend · Motor adaptativo (UI) · Funcional (E2E) · prioridad Media
- **Responsable:** Yuleidy De Los Santos
- **Pasos:** Contenido → curso 'SQL: integracion y resultados' → tema SQL JOIN → Iniciar 'SQL JOIN - practica' → responder todo bien → Entregar intento.
- **Datos:** Cuenta demo, actividad 'SQL JOIN - practica'
- **Resultado esperado:** Resultado 100 % en pantalla y el intento queda CALIFICADO en PostgreSQL.
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [CP-UI-10a_actividades_del_tema.png](../evidencias/capturas/CP-UI-10a_actividades_del_tema.png) · [CP-UI-10b_cuestionario_respondido.png](../evidencias/capturas/CP-UI-10b_cuestionario_respondido.png) · [CP-UI-10c_resultado_del_intento.png](../evidencias/capturas/CP-UI-10c_resultado_del_intento.png) · [04_e2e.log](../evidencias/logs/04_e2e.log)

### CP-UI-11

**✅ APROBADO** — Las respuestas del estudiante se envían y guardan en el backend

- **Requisito:** RF-07 — Motor adaptativo: recomendaciones según desempeño
- **Módulo / área:** Frontend · Motor adaptativo (UI) · Funcional (E2E) · prioridad Media
- **Responsable:** Yuleidy De Los Santos
- **Pasos:** Responder un cuestionario real y revisar las peticiones y la base de datos.
- **Datos:** —
- **Resultado esperado:** Un PUT /mis-respuestas/:id/opciones por pregunta, POST /mis-intentos/:id/entrega y las selecciones guardadas en respuesta_opciones. Si no se envían → BLOQUEADO.
- **Resultado real:** Coincide con el esperado.
- **Incidencias:** INC-12
- **Evidencia:** [04_e2e.log](../evidencias/logs/04_e2e.log)

### CP-UI-12

**✅ APROBADO** — Recorrido visual completo del estudiante con recomendación real

- **Requisito:** RF-07 — Motor adaptativo: recomendaciones según desempeño
- **Módulo / área:** Frontend · Recorrido completo · Funcional (E2E) · prioridad Alta
- **Responsable:** Yuleidy De Los Santos
- **Pasos:** Login → Dashboard → Contenido → curso SQL → tema SQL JOIN → Iniciar práctica → responder → Entregar → Ver recomendación del motor → Resultados → Progreso → Cerrar sesión.
- **Datos:** Cuenta demo
- **Resultado esperado:** Cada pantalla carga con datos reales; tras entregar, el motor real responde reinforce_topic y la tarjeta muestra 'Detectamos dificultades en SQL JOIN'.
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [CP-UI-12a_login.png](../evidencias/capturas/CP-UI-12a_login.png) · [CP-UI-12b_dashboard_recomendacion.png](../evidencias/capturas/CP-UI-12b_dashboard_recomendacion.png) · [CP-UI-12c_cuestionario.png](../evidencias/capturas/CP-UI-12c_cuestionario.png) · [CP-UI-12d_recomendacion_del_motor.png](../evidencias/capturas/CP-UI-12d_recomendacion_del_motor.png) · [04_e2e.log](../evidencias/logs/04_e2e.log)

### CP-UI-13

**✅ APROBADO** — Estudiante sin intentos ni cursos ve avisos, no errores

- **Requisito:** RF-08 — Dashboard y progreso del estudiante
- **Módulo / área:** Frontend · Motor adaptativo (UI) · Funcional (E2E) · prioridad Alta
- **Responsable:** Yuleidy De Los Santos
- **Pasos:** Registrar un estudiante nuevo, abrir el Dashboard y luego Contenido.
- **Datos:** Estudiante QA
- **Resultado esperado:** Dashboard sin error; Contenido muestra 'Aún no estás inscrito en ningún curso activo'.
- **Resultado real:** Coincide con el esperado.
- **Incidencias:** INC-15
- **Evidencia:** [CP-UI-13a_dashboard_sin_datos.png](../evidencias/capturas/CP-UI-13a_dashboard_sin_datos.png) · [CP-UI-13b_contenido_sin_cursos.png](../evidencias/capturas/CP-UI-13b_contenido_sin_cursos.png) · [04_e2e.log](../evidencias/logs/04_e2e.log)

### CP-UI-14

**✅ APROBADO** — Error del motor visto desde la pantalla

- **Requisito:** RNF-02 — Validación de datos y manejo de errores
- **Módulo / área:** Frontend · Motor adaptativo (UI) · Funcional (E2E) · prioridad Alta
- **Responsable:** Yuleidy De Los Santos
- **Pasos:** Entregar un intento real y pedir la recomendación con Python no disponible.
- **Datos:** PYTHON_EXECUTABLE inválido
- **Resultado esperado:** Mensaje 'No se pudo generar la recomendación. El motor de recomendación no está disponible'.
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [CP-UI-14_error_del_motor.png](../evidencias/capturas/CP-UI-14_error_del_motor.png) · [04_e2e.log](../evidencias/logs/04_e2e.log)

### CP-UI-15

**✅ APROBADO** — Desconexión del backend

- **Requisito:** RNF-02 — Validación de datos y manejo de errores
- **Módulo / área:** Frontend · Robustez · Funcional (E2E) · prioridad Alta
- **Responsable:** Yuleidy De Los Santos
- **Pasos:** Con sesión y un cuestionario respondido, apagar el backend; intentar entregar, abrir el Dashboard e iniciar sesión.
- **Datos:** Backend detenido
- **Resultado esperado:** 'No se pudo conectar con el servidor…' al entregar, en el Dashboard y en el Login, sin quedarse colgado.
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [CP-UI-15a_backend_desconectado_contenido.png](../evidencias/capturas/CP-UI-15a_backend_desconectado_contenido.png) · [CP-UI-15b_backend_desconectado_dashboard.png](../evidencias/capturas/CP-UI-15b_backend_desconectado_dashboard.png) · [CP-UI-15c_backend_desconectado_login.png](../evidencias/capturas/CP-UI-15c_backend_desconectado_login.png) · [04_e2e.log](../evidencias/logs/04_e2e.log)

### CP-UI-16

**✅ APROBADO** — El administrador crea un curso desde la pantalla

- **Requisito:** RF-04 — CRUD de cursos (administrador)
- **Módulo / área:** Frontend · CRUD cursos (UI) · Funcional (E2E) · prioridad Alta
- **Responsable:** Yuleidy De Los Santos
- **Pasos:** /cursos → + Nuevo curso → guardar.
- **Datos:** Curso UI-xxxx
- **Resultado esperado:** Aparece en la lista y queda guardado en PostgreSQL.
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [CP-UI-16a_nuevo_curso_formulario.png](../evidencias/capturas/CP-UI-16a_nuevo_curso_formulario.png) · [CP-UI-16b_curso_creado.png](../evidencias/capturas/CP-UI-16b_curso_creado.png) · [04_e2e.log](../evidencias/logs/04_e2e.log)

### CP-UI-17

**❌ FALLIDO** — El docente crea un módulo desde la pantalla

- **Requisito:** RF-05 — CRUD de módulos y temas (docente/administrador)
- **Módulo / área:** Frontend · CRUD módulos y temas (UI) · Funcional (E2E) · prioridad Alta
- **Responsable:** Yuleidy De Los Santos
- **Pasos:** /gestion → elegir DEMO-006 en el selector de curso → + Nuevo módulo → guardar.
- **Datos:** Módulo UI-xxxx
- **Resultado esperado:** Aparece en la lista y queda guardado en DEMO-006.
- **Resultado real:** Menú del estudiante: Dashboard, Contenido, Resultados y Progreso; «Contenido» abre /contenido. (ver INC-18)
- **Detalle técnico:** 1 de 1 verificaciones fallaron. page.waitForURL: Timeout 30000ms exceeded.=========================== logs ===========================waiting for navigation to "http://localhost:5181/gestion" until "load"============================================================
- **Incidencias:** INC-18
- **Evidencia:** [04_e2e.log](../evidencias/logs/04_e2e.log)

### CP-UI-18

**❌ FALLIDO** — El menú muestra solo las secciones de cada rol

- **Requisito:** RF-02 — Roles y permisos (estudiante, docente, administrador)
- **Módulo / área:** Frontend · Roles (UI) · Funcional (E2E) · prioridad Media
- **Responsable:** Yuleidy De Los Santos
- **Pasos:** Iniciar sesión con cada cuenta demo y leer el menú.
- **Datos:** 3 cuentas demo
- **Resultado esperado:** Estudiante: Dashboard/Contenido/Resultados/Progreso. Docente: Inicio/Contenido. Administrador: Inicio/Cursos/Contenido.
- **Resultado real:** Menú del estudiante: Dashboard, Contenido, Resultados y Progreso; «Contenido» abre /contenido. (ver INC-18)
- **Detalle técnico:** 1 de 1 verificaciones fallaron. DOCENTE+ actual - expected [+ 'Dashboard',- 'Inicio', 'Contenido',+ 'Resultados',+ 'Progreso' ]
- **Incidencias:** INC-18
- **Evidencia:** [CP-UI-18_inicio_docente.png](../evidencias/capturas/CP-UI-18_inicio_docente.png) · [CP-UI-18_inicio_estudiante.png](../evidencias/capturas/CP-UI-18_inicio_estudiante.png) · [04_e2e.log](../evidencias/logs/04_e2e.log)

### CP-UI-19

**❌ FALLIDO** — El docente elige su curso de una lista

- **Requisito:** RF-05 — CRUD de módulos y temas (docente/administrador)
- **Módulo / área:** Frontend · CRUD módulos y temas (UI) · Funcional (E2E) · prioridad Media
- **Responsable:** Yuleidy De Los Santos
- **Pasos:** Abrir /gestion como docente.
- **Datos:** docente.demo@example.com
- **Resultado esperado:** Selector con sus cursos (GET /api/cursos-administrables), sin escribir IDs. Si pide escribir el ID → BLOQUEADO.
- **Resultado real:** Campo numérico; hay que saber el ID interno (3). (ver INC-17)
- **Detalle técnico:** 1 de 1 verificaciones fallaron. page.waitForURL: Timeout 30000ms exceeded.=========================== logs ===========================waiting for navigation to "http://localhost:5181/gestion" until "load"============================================================
- **Incidencias:** INC-17, INC-18
- **Evidencia:** [04_e2e.log](../evidencias/logs/04_e2e.log)

### CP-UI-20

**✅ APROBADO** — El Dashboard sigue funcionando cuando el motor falla

- **Requisito:** RF-08 — Dashboard y progreso del estudiante
- **Módulo / área:** Frontend · Robustez · Funcional (E2E) · prioridad Alta
- **Responsable:** Yuleidy De Los Santos
- **Pasos:** Con Python no disponible, iniciar sesión como estudiante demo.
- **Datos:** PYTHON_EXECUTABLE inválido
- **Resultado esperado:** El Dashboard muestra los datos sin la tarjeta del motor, sin mensaje de error técnico.
- **Resultado real:** Coincide con el esperado.
- **Incidencias:** INC-15
- **Evidencia:** [CP-UI-20_dashboard_motor_caido.png](../evidencias/capturas/CP-UI-20_dashboard_motor_caido.png) · [04_e2e.log](../evidencias/logs/04_e2e.log)

### CP-SEL-01

**✅ APROBADO** — El ajuste del motor apunta al nivel correcto

- **Requisito:** RF-07 — Motor adaptativo: recomendaciones según desempeño
- **Módulo / área:** Backend / API · Actividad sugerida · Unitaria · prioridad Alta
- **Responsable:** Porfirio Ramírez
- **Pasos:** seleccionarActividad(candidatas, reduced|current|increased) con referencia MEDIA.
- **Datos:** 4 candidatas BAJA/MEDIA/MEDIA/ALTA
- **Resultado esperado:** reduced→BAJA, current→MEDIA, increased→ALTA; coincideNivel=true.
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [01_unitarias_node.log](../evidencias/logs/01_unitarias_node.log)

### CP-SEL-02

**✅ APROBADO** — Prefiere otra actividad antes que repetir la referencia

- **Requisito:** RF-07 — Motor adaptativo: recomendaciones según desempeño
- **Módulo / área:** Backend / API · Actividad sugerida · Unitaria · prioridad Media
- **Responsable:** Porfirio Ramírez
- **Pasos:** Ajuste current con la referencia y otra actividad MEDIA; luego solo la referencia.
- **Datos:** Referencia id 10
- **Resultado esperado:** Elige la otra MEDIA; si solo existe la referencia la repite con esRepeticion=true.
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [01_unitarias_node.log](../evidencias/logs/01_unitarias_node.log)

### CP-SEL-03

**✅ APROBADO** — Sin el nivel exacto elige el más cercano

- **Requisito:** RF-07 — Motor adaptativo: recomendaciones según desempeño
- **Módulo / área:** Backend / API · Actividad sugerida · Unitaria · prioridad Media
- **Responsable:** Porfirio Ramírez
- **Pasos:** Objetivo ALTA sin actividades ALTA; empate BAJA/ALTA con objetivo MEDIA.
- **Datos:** Candidatas sin el nivel objetivo
- **Resultado esperado:** Nivel más cercano (coincideNivel=false); en empate el inferior.
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [01_unitarias_node.log](../evidencias/logs/01_unitarias_node.log)

### CP-SEL-04

**✅ APROBADO** — Los niveles no se salen del rango

- **Requisito:** RF-07 — Motor adaptativo: recomendaciones según desempeño
- **Módulo / área:** Backend / API · Actividad sugerida · Unitaria · prioridad Baja
- **Responsable:** Porfirio Ramírez
- **Pasos:** reduced con referencia BAJA; increased con referencia ALTA.
- **Datos:** Referencias en los extremos
- **Resultado esperado:** Objetivo BAJA y ALTA respectivamente.
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [01_unitarias_node.log](../evidencias/logs/01_unitarias_node.log)

### CP-SEL-05

**✅ APROBADO** — Entradas inválidas del selector

- **Requisito:** RNF-02 — Validación de datos y manejo de errores
- **Módulo / área:** Backend / API · Actividad sugerida · Unitaria · prioridad Media
- **Responsable:** Porfirio Ramírez
- **Pasos:** Lista vacía, ajuste desconocido, no-arreglo, contextos mezclados, nivel inexistente.
- **Datos:** Datos inválidos
- **Resultado esperado:** Lista vacía → null; el resto lanza TypeError (no elige en silencio).
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [01_unitarias_node.log](../evidencias/logs/01_unitarias_node.log)

### CP-SEL-06

**✅ APROBADO** — El selector no modifica las candidatas recibidas

- **Requisito:** RNF-04 — Integridad y reglas de la base de datos
- **Módulo / área:** Backend / API · Actividad sugerida · Unitaria · prioridad Baja
- **Responsable:** Porfirio Ramírez
- **Pasos:** Comparar el arreglo antes y después de seleccionar.
- **Datos:** 4 candidatas
- **Resultado esperado:** Arreglo idéntico.
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [01_unitarias_node.log](../evidencias/logs/01_unitarias_node.log)

### CP-BD-14

**✅ APROBADO** — Pruebas de la migración 010 (gestión de cuestionarios)

- **Requisito:** RNF-04 — Integridad y reglas de la base de datos
- **Módulo / área:** Base de datos · Migración 010 · SQL · prioridad Alta
- **Responsable:** Jeison Rosario
- **Pasos:** psql -f database/test/pruebas_migracion_010.sql sobre la base de QA con 001–011.
- **Datos:** Fixtures propios con ROLLBACK
- **Resultado esperado:** PRUEBAS 010 COMPLETADAS con 67 comprobaciones OK.
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [03_integracion.log](../evidencias/logs/03_integracion.log)

### CP-BD-15

**✅ APROBADO** — Pruebas de la migración 011 (usuarios y roles)

- **Requisito:** RNF-04 — Integridad y reglas de la base de datos
- **Módulo / área:** Base de datos · Migración 011 · SQL · prioridad Alta
- **Responsable:** Jeison Rosario
- **Pasos:** psql -f database/test/pruebas_migracion_011.sql.
- **Datos:** Fixtures propios con ROLLBACK
- **Resultado esperado:** PRUEBAS 011 COMPLETADAS con 49 comprobaciones OK.
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [03_integracion.log](../evidencias/logs/03_integracion.log)

### CP-BD-16

**✅ APROBADO** — Seed DEMO-CUESTIONARIOS-010

- **Requisito:** RF-09 — Persistencia de datos en PostgreSQL
- **Módulo / área:** Base de datos · Seed 010 · SQL · prioridad Media
- **Responsable:** Jeison Rosario
- **Pasos:** Cargar datos_prueba_gestion_cuestionarios_010.sql y ejecutar pruebas_seed_010.sql.
- **Datos:** Docente y estudiante demo
- **Resultado esperado:** PRUEBAS SEED 010 COMPLETADAS.
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [03_integracion.log](../evidencias/logs/03_integracion.log)

### CP-BD-17

**✅ APROBADO** — Inventario de objetos después de 001–011

- **Requisito:** RNF-04 — Integridad y reglas de la base de datos
- **Módulo / área:** Base de datos · Inventario · SQL · prioridad Media
- **Responsable:** Jeison Rosario
- **Pasos:** Contar tablas, funciones, triggers, vistas y el tipo de 011.
- **Datos:** Base de QA
- **Resultado esperado:** 17 tablas, 94 funciones, 15 triggers, 1 vista y usuario_resumen_011 (database/README.md).
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [03_integracion.log](../evidencias/logs/03_integracion.log)

### CP-BD-18

**✅ APROBADO** — El cierre del registro directo (security/002) no se aplica sin confirmación

- **Requisito:** RNF-01 — Seguridad (tokens, contraseñas, límites, datos sensibles)
- **Módulo / área:** Base de datos · Cierre de registro · SQL · prioridad Alta
- **Responsable:** Jeison Rosario
- **Pasos:** Ejecutar security/002 sin registro_backend_migrado=true.
- **Datos:** Base de QA en fase A
- **Resultado esperado:** El script se detiene y los permisos de INSERT del backend no cambian.
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [03_integracion.log](../evidencias/logs/03_integracion.log)

### CP-BD-19

**✅ APROBADO** — Concurrencia 010 en una base aislada

- **Requisito:** RNF-06 — Concurrencia: varias conexiones simultáneas sin errores ni datos inconsistentes
- **Módulo / área:** Base de datos · Concurrencia 010 · SQL · prioridad Alta
- **Responsable:** Jeison Rosario
- **Pasos:** Base nueva con instalar_revision_010.sql y pruebas_concurrencia_010.cjs.
- **Datos:** Base motor_adaptativo_revision010_concurrencia
- **Resultado esperado:** Cuatro carreras y dos verificaciones aprobadas; fixtures eliminados.
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [03_integracion.log](../evidencias/logs/03_integracion.log)

### CP-BD-20

**✅ APROBADO** — Concurrencia 011 en una base aislada (último administrador)

- **Requisito:** RNF-06 — Concurrencia: varias conexiones simultáneas sin errores ni datos inconsistentes
- **Módulo / área:** Base de datos · Concurrencia 011 · SQL · prioridad Alta
- **Responsable:** Jeison Rosario
- **Pasos:** Base nueva con instalar_revision_011.sql y pruebas_concurrencia_011.cjs.
- **Datos:** Base motor_adaptativo_revision011_concurrencia
- **Resultado esperado:** Cinco carreras y cuatro comprobaciones aprobadas.
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [03_integracion.log](../evidencias/logs/03_integracion.log)

### CP-INS-02

**✅ APROBADO** — Instalador oficial 001–011 en una base vacía

- **Requisito:** RNF-08 — Instalación reproducible desde cero
- **Módulo / área:** Base de datos · Instalación · SQL · prioridad Alta
- **Responsable:** Jeison Rosario
- **Pasos:** psql -f database/test/instalar_revision_011.sql en una base nueva; repetirlo sobre la misma base.
- **Datos:** Base motor_adaptativo_revision_instalacion
- **Resultado esperado:** Inventario 17/94/15/1, sin cuentas; la segunda ejecución se niega y la base queda intacta.
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [03_integracion.log](../evidencias/logs/03_integracion.log)

### CP-ESC-01

**✅ APROBADO** — Rendimiento bajo: 0 % → reforzar y actividad BAJA

- **Requisito:** RF-07 — Motor adaptativo: recomendaciones según desempeño
- **Módulo / área:** Motor adaptativo · Escenarios de rendimiento · Integración · prioridad Alta
- **Responsable:** Daniel Beltre
- **Pasos:** Estudiante nuevo inscrito en DEMO-DIFICULTAD-009; intento de la Referencia con todas las respuestas mal; pedir recomendación.
- **Datos:** Referencia MEDIA, 2 preguntas
- **Resultado esperado:** reinforce_topic / reduced; actividadSugerida BAJA (Básico), sin repetición.
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [03_integracion.log](../evidencias/logs/03_integracion.log)

### CP-ESC-02

**✅ APROBADO** — Rendimiento medio: promedio 75 % → mantener y otra actividad MEDIA

- **Requisito:** RF-07 — Motor adaptativo: recomendaciones según desempeño
- **Módulo / área:** Motor adaptativo · Escenarios de rendimiento · Integración · prioridad Alta
- **Responsable:** Daniel Beltre
- **Pasos:** Dos intentos de la Referencia: 50 % y 100 %.
- **Datos:** Referencia MEDIA
- **Resultado esperado:** mastery 75; maintain_difficulty / current; sugiere Intermedio (MEDIA), no la referencia.
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [03_integracion.log](../evidencias/logs/03_integracion.log)

### CP-ESC-03

**✅ APROBADO** — Rendimiento alto: 100 % → subir y actividad ALTA

- **Requisito:** RF-07 — Motor adaptativo: recomendaciones según desempeño
- **Módulo / área:** Motor adaptativo · Escenarios de rendimiento · Integración · prioridad Alta
- **Responsable:** Daniel Beltre
- **Pasos:** Un intento de la Referencia con todo correcto.
- **Datos:** Referencia MEDIA
- **Resultado esperado:** increase_difficulty / increased; sugiere Avanzado (ALTA).
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [03_integracion.log](../evidencias/logs/03_integracion.log)

### CP-DIF-01

**✅ APROBADO** — Seed 009: el estudiante demo recibe la actividad BAJA

- **Requisito:** RF-07 — Motor adaptativo: recomendaciones según desempeño
- **Módulo / área:** Backend / API · Actividad sugerida · Integración · prioridad Alta
- **Responsable:** Porfirio Ramírez
- **Pasos:** POST /api/mis-inscripciones/:insc/temas/:tema/recomendacion con el estudiante demo.
- **Datos:** DEMO-DIFICULTAD-009 (0 % en la referencia)
- **Resultado esperado:** reinforce_topic y actividadSugerida «Básico» de dificultad BAJA.
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [03_integracion.log](../evidencias/logs/03_integracion.log)

### CP-DIF-02

**✅ APROBADO** — La actividad sugerida se inicia con la ruta normal

- **Requisito:** RF-06 — Actividades, intentos y resultados del estudiante
- **Módulo / área:** Backend / API · Actividad sugerida · Integración · prioridad Alta
- **Responsable:** Porfirio Ramírez
- **Pasos:** Pedir la sugerencia y POST .../actividades/:id/intentos con su actividadId.
- **Datos:** Estudiante nuevo
- **Resultado esperado:** 201 con preguntas; la sugerencia no crea intentos por su cuenta.
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [03_integracion.log](../evidencias/logs/03_integracion.log)

### CP-DIF-03

**✅ APROBADO** — La sugerencia se recalcula con cada intento nuevo

- **Requisito:** RF-07 — Motor adaptativo: recomendaciones según desempeño
- **Módulo / área:** Backend / API · Actividad sugerida · Integración · prioridad Media
- **Responsable:** Porfirio Ramírez
- **Pasos:** 0 % en la referencia, luego dos 100 % en la actividad BAJA.
- **Datos:** Estudiante nuevo
- **Resultado esperado:** Primero BAJA; después maintain_difficulty con objetivo BAJA y otra actividad distinta de la practicada.
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [03_integracion.log](../evidencias/logs/03_integracion.log)

### CP-DIF-04

**✅ APROBADO** — Sin actividades clasificadas la recomendación sigue funcionando

- **Requisito:** RNF-02 — Validación de datos y manejo de errores
- **Módulo / área:** Backend / API · Actividad sugerida · Integración · prioridad Media
- **Responsable:** Porfirio Ramírez
- **Pasos:** Recomendación de SQL SELECT en DEMO-SQL-007.
- **Datos:** Seed DEMO-SQL-007
- **Resultado esperado:** 200 con la acción del motor; actividadSugerida presente (null u objeto válido).
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [03_integracion.log](../evidencias/logs/03_integracion.log)

### CP-DIF-05

**✅ APROBADO** — No se obtienen sugerencias de la inscripción de otro estudiante

- **Requisito:** RNF-01 — Seguridad (tokens, contraseñas, límites, datos sensibles)
- **Módulo / área:** Backend / API · Actividad sugerida · Integración · prioridad Alta
- **Responsable:** Porfirio Ramírez
- **Pasos:** Pedir la recomendación de la inscripción de A con el token de B.
- **Datos:** Dos estudiantes
- **Resultado esperado:** 403 sin datos de la sugerencia.
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [03_integracion.log](../evidencias/logs/03_integracion.log)

### CP-CON-01

**✅ APROBADO** — 60 lecturas simultáneas de los tres roles

- **Requisito:** RNF-06 — Concurrencia: varias conexiones simultáneas sin errores ni datos inconsistentes
- **Módulo / área:** Backend / API · Conexiones simultáneas · Integración · prioridad Alta
- **Responsable:** Porfirio Ramírez
- **Pasos:** 60 GET a la vez (mis-cursos, progreso, /me, cursos administrables, cursos).
- **Datos:** Cuentas demo
- **Resultado esperado:** Todas 200; cada /me corresponde a su token (no se mezclan sesiones).
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [03_integracion.log](../evidencias/logs/03_integracion.log)

### CP-CON-02

**✅ APROBADO** — 15 recomendaciones simultáneas (15 procesos del motor)

- **Requisito:** RNF-06 — Concurrencia: varias conexiones simultáneas sin errores ni datos inconsistentes
- **Módulo / área:** Motor adaptativo · Conexiones simultáneas · Integración · prioridad Alta
- **Responsable:** Daniel Beltre
- **Pasos:** 15 POST de recomendación a la vez del mismo tema.
- **Datos:** Estudiante demo, SQL JOIN
- **Resultado esperado:** Todas 200 con la misma acción y el mismo promedio.
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [03_integracion.log](../evidencias/logs/03_integracion.log)

### CP-CON-03

**✅ APROBADO** — Registros simultáneos con el mismo correo

- **Requisito:** RNF-06 — Concurrencia: varias conexiones simultáneas sin errores ni datos inconsistentes
- **Módulo / área:** Backend / API · Conexiones simultáneas · Integración · prioridad Alta
- **Responsable:** Porfirio Ramírez
- **Pasos:** 5 registros a la vez con el mismo correo y 5 con correos distintos.
- **Datos:** Correos nuevos
- **Resultado esperado:** Mismo correo: un 201 y cuatro 409, una sola fila; distintos: cinco 201.
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [03_integracion.log](../evidencias/logs/03_integracion.log)

### CP-CON-04

**✅ APROBADO** — Iniciar el mismo intento a la vez

- **Requisito:** RNF-06 — Concurrencia: varias conexiones simultáneas sin errores ni datos inconsistentes
- **Módulo / área:** Backend / API · Conexiones simultáneas · Integración · prioridad Alta
- **Responsable:** Porfirio Ramírez
- **Pasos:** 6 POST .../intentos simultáneos de la misma actividad.
- **Datos:** Estudiante nuevo en DEMO-SQL-007
- **Resultado esperado:** Un 201 y cinco 409; un solo intento EN_CURSO.
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [03_integracion.log](../evidencias/logs/03_integracion.log)

### CP-CON-05

**✅ APROBADO** — Entregar el mismo intento 8 veces a la vez

- **Requisito:** RNF-06 — Concurrencia: varias conexiones simultáneas sin errores ni datos inconsistentes
- **Módulo / área:** Backend / API · Conexiones simultáneas · Integración · prioridad Alta
- **Responsable:** Porfirio Ramírez
- **Pasos:** 8 POST /api/mis-intentos/:id/entrega simultáneos.
- **Datos:** Intento EN_CURSO
- **Resultado esperado:** Todas 200 con el mismo resultado (entrega idempotente); el intento queda CALIFICADO una vez.
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [03_integracion.log](../evidencias/logs/03_integracion.log)

### CP-CON-06

**✅ APROBADO** — Guardar respuestas de la misma pregunta a la vez

- **Requisito:** RNF-06 — Concurrencia: varias conexiones simultáneas sin errores ni datos inconsistentes
- **Módulo / área:** Backend / API · Conexiones simultáneas · Integración · prioridad Media
- **Responsable:** Porfirio Ramírez
- **Pasos:** 10 PUT /api/mis-respuestas/:id/opciones simultáneos con opciones distintas.
- **Datos:** Pregunta de selección única
- **Resultado esperado:** Todas 200; queda exactamente una opción guardada.
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [03_integracion.log](../evidencias/logs/03_integracion.log)

### CP-CON-07

**✅ APROBADO** — Crear cursos con el mismo código a la vez

- **Requisito:** RNF-06 — Concurrencia: varias conexiones simultáneas sin errores ni datos inconsistentes
- **Módulo / área:** Backend / API · Conexiones simultáneas · Integración · prioridad Media
- **Responsable:** Porfirio Ramírez
- **Pasos:** 6 POST /api/cursos simultáneos con el mismo código.
- **Datos:** Administrador demo
- **Resultado esperado:** Un 201 y cinco 409; una sola fila.
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [03_integracion.log](../evidencias/logs/03_integracion.log)

### CP-RED-01

**❌ FALLIDO** — Se corta la conexión con PostgreSQL: el backend no se cae

- **Requisito:** RNF-07 — Tolerancia a fallos: pérdida de conexión con la base de datos o de la red del usuario
- **Módulo / área:** Backend / API · Pérdida de conexión · Integración · prioridad Alta
- **Responsable:** Porfirio Ramírez
- **Pasos:** Backend como proceso aparte detrás de un proxy TCP; cortar las conexiones abiertas.
- **Datos:** Proxy de la prueba
- **Resultado esperado:** El proceso del backend sigue vivo.
- **Resultado real:** El proceso termina: «Error: Connection terminated unexpectedly» seguido de la salida de Node. (ver INC-19)
- **Detalle técnico:** 1 de 1 verificaciones fallaron. El proceso del backend terminó al perder la conexión: hasExecuted: true, _poolUseCount: 3, [Symbol(shapeMode)]: false, [Symbol(kCapture)]: false }}Node.js v22.23.4[el proceso del backend terminó: código 1, señal null]
- **Incidencias:** INC-19
- **Evidencia:** [03_integracion.log](../evidencias/logs/03_integracion.log)

### CP-RED-02

**✅ APROBADO** — Con la base caída la API responde un error controlado

- **Requisito:** RNF-07 — Tolerancia a fallos: pérdida de conexión con la base de datos o de la red del usuario
- **Módulo / área:** Backend / API · Pérdida de conexión · Integración · prioridad Alta
- **Responsable:** Porfirio Ramírez
- **Pasos:** PostgreSQL rechaza conexiones nuevas; GET /api/mis-cursos.
- **Datos:** Proxy en modo rechazar
- **Resultado esperado:** 5xx con success=false en menos de 10 s, sin detalles internos.
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [03_integracion.log](../evidencias/logs/03_integracion.log)

### CP-RED-03

**❌ FALLIDO** — Red colgada: la API no se queda esperando

- **Requisito:** RNF-07 — Tolerancia a fallos: pérdida de conexión con la base de datos o de la red del usuario
- **Módulo / área:** Backend / API · Pérdida de conexión · Integración · prioridad Alta
- **Responsable:** Porfirio Ramírez
- **Pasos:** La red no contesta; POST /api/auth/login.
- **Datos:** Proxy en modo colgado
- **Resultado esperado:** Error 5xx en un tiempo razonable (no queda sin respuesta).
- **Resultado real:** La petición no responde en 15 s. (ver INC-20)
- **Detalle técnico:** 1 de 1 verificaciones fallaron. la petición quedó colgada 15001 ms sin respuesta
- **Incidencias:** INC-20
- **Evidencia:** [03_integracion.log](../evidencias/logs/03_integracion.log)

### CP-RED-04

**❌ FALLIDO** — Al volver la conexión el backend se recupera solo

- **Requisito:** RNF-07 — Tolerancia a fallos: pérdida de conexión con la base de datos o de la red del usuario
- **Módulo / área:** Backend / API · Pérdida de conexión · Integración · prioridad Alta
- **Responsable:** Porfirio Ramírez
- **Pasos:** Corte breve y nuevas peticiones.
- **Datos:** Proxy
- **Resultado esperado:** 200 sin reiniciar el proceso.
- **Resultado real:** El proceso termina: «Error: Connection terminated unexpectedly» seguido de la salida de Node. (ver INC-19)
- **Detalle técnico:** 1 de 1 verificaciones fallaron. hubo que reiniciar el backend: hasExecuted: true, _poolUseCount: 1, [Symbol(shapeMode)]: false, [Symbol(kCapture)]: false }}Node.js v22.23.4[el proceso del backend terminó: código 1, señal null]
- **Incidencias:** INC-19
- **Evidencia:** [03_integracion.log](../evidencias/logs/03_integracion.log)

### CP-USR-01

**⛔ BLOQUEADO** — El administrador lista y consulta usuarios

- **Requisito:** RF-03 — Gestión de usuarios
- **Módulo / área:** Backend / API · Gestión de usuarios (INC-09) · Integración · prioridad Alta
- **Responsable:** Porfirio Ramírez
- **Pasos:** GET /api/admin/usuarios, filtros y GET /:id.
- **Datos:** Administrador demo
- **Resultado esperado:** 200 con rolesActivos y sin password_hash.
- **Resultado real:** BLOQUEADO: el backend no tiene /api/admin/usuarios (INC-09 sin integrar en esta rama)
- **Incidencias:** INC-09
- **Evidencia:** [03_integracion.log](../evidencias/logs/03_integracion.log)

### CP-USR-02

**⛔ BLOQUEADO** — Acceso de no administrador

- **Requisito:** RF-02 — Roles y permisos (estudiante, docente, administrador)
- **Módulo / área:** Backend / API · Gestión de usuarios (INC-09) · Integración · prioridad Alta
- **Responsable:** Porfirio Ramírez
- **Pasos:** Estudiante y docente llaman a listar, crear y cambiar estado; sin token.
- **Datos:** Cuentas demo
- **Resultado esperado:** 403 para estudiante y docente; 401 sin token.
- **Resultado real:** BLOQUEADO: el backend no tiene /api/admin/usuarios (INC-09 sin integrar en esta rama)
- **Incidencias:** INC-09
- **Evidencia:** [03_integracion.log](../evidencias/logs/03_integracion.log)

### CP-USR-03

**⛔ BLOQUEADO** — Crear usuario: validaciones y campos prohibidos

- **Requisito:** RNF-02 — Validación de datos y manejo de errores
- **Módulo / área:** Backend / API · Gestión de usuarios (INC-09) · Integración · prioridad Alta
- **Responsable:** Porfirio Ramírez
- **Pasos:** POST /api/admin/usuarios válido, duplicado y con datos inválidos o campos extra.
- **Datos:** password_hash, asignado_por, rol inexistente
- **Resultado esperado:** 201 y login posible; duplicado 409; inválidos 400.
- **Resultado real:** BLOQUEADO: el backend no tiene /api/admin/usuarios (INC-09 sin integrar en esta rama)
- **Incidencias:** INC-09
- **Evidencia:** [03_integracion.log](../evidencias/logs/03_integracion.log)

### CP-USR-04

**⛔ BLOQUEADO** — Editar datos básicos del usuario

- **Requisito:** RF-03 — Gestión de usuarios
- **Módulo / área:** Backend / API · Gestión de usuarios (INC-09) · Integración · prioridad Media
- **Responsable:** Porfirio Ramírez
- **Pasos:** PATCH /api/admin/usuarios/:id.
- **Datos:** Usuario nuevo
- **Resultado esperado:** 200 y cambio guardado; campos de estado 400; usuario inexistente 404.
- **Resultado real:** BLOQUEADO: el backend no tiene /api/admin/usuarios (INC-09 sin integrar en esta rama)
- **Incidencias:** INC-09
- **Evidencia:** [03_integracion.log](../evidencias/logs/03_integracion.log)

### CP-USR-05

**⛔ BLOQUEADO** — Cuenta inactiva: su JWT deja de servir

- **Requisito:** RNF-01 — Seguridad (tokens, contraseñas, límites, datos sensibles)
- **Módulo / área:** Backend / API · Gestión de usuarios (INC-09) · Integración · prioridad Alta
- **Responsable:** Porfirio Ramírez
- **Pasos:** Login, baja lógica (PATCH estado false) y uso del token anterior; reactivar.
- **Datos:** Estudiante nuevo
- **Resultado esperado:** Token anterior 401, login rechazado, roles conservados; al reactivar entra.
- **Resultado real:** BLOQUEADO: el backend no tiene /api/admin/usuarios (INC-09 sin integrar en esta rama)
- **Incidencias:** INC-09
- **Evidencia:** [03_integracion.log](../evidencias/logs/03_integracion.log)

### CP-USR-06

**⛔ BLOQUEADO** — Último administrador

- **Requisito:** RNF-04 — Integridad y reglas de la base de datos
- **Módulo / área:** Backend / API · Gestión de usuarios (INC-09) · Integración · prioridad Alta
- **Responsable:** Porfirio Ramírez
- **Pasos:** El administrador intenta desactivarse; dos administradores se desactivan mutuamente a la vez.
- **Datos:** Administrador demo y uno nuevo
- **Resultado esperado:** 403 a sí mismo; nunca ganan las dos bajas; queda al menos un administrador.
- **Resultado real:** BLOQUEADO: el backend no tiene /api/admin/usuarios (INC-09 sin integrar en esta rama)
- **Incidencias:** INC-09
- **Evidencia:** [03_integracion.log](../evidencias/logs/03_integracion.log)

### CP-USR-07

**⛔ BLOQUEADO** — Roles compatibles

- **Requisito:** RF-02 — Roles y permisos (estudiante, docente, administrador)
- **Módulo / área:** Backend / API · Gestión de usuarios (INC-09) · Integración · prioridad Alta
- **Responsable:** Porfirio Ramírez
- **Pasos:** Asignar ADMINISTRADOR y luego DOCENTE a un estudiante.
- **Datos:** Estudiante nuevo
- **Resultado esperado:** ADMINISTRADOR+ESTUDIANTE permitido; DOCENTE 409; rol repetido idempotente; rol inexistente 400.
- **Resultado real:** BLOQUEADO: el backend no tiene /api/admin/usuarios (INC-09 sin integrar en esta rama)
- **Incidencias:** INC-09
- **Evidencia:** [03_integracion.log](../evidencias/logs/03_integracion.log)

### CP-USR-08

**⛔ BLOQUEADO** — Cambio académico con intento abierto

- **Requisito:** RF-03 — Gestión de usuarios
- **Módulo / área:** Backend / API · Gestión de usuarios (INC-09) · Integración · prioridad Alta
- **Responsable:** Porfirio Ramírez
- **Pasos:** Estudiante con intento EN_CURSO; PUT /rol-academico DOCENTE; entregar y repetir.
- **Datos:** Estudiante nuevo en DEMO-SQL-007
- **Resultado esperado:** 409 con intento abierto; 200 después; su JWT anterior ya no abre rutas de estudiante; la nota se conserva.
- **Resultado real:** BLOQUEADO: el backend no tiene /api/admin/usuarios (INC-09 sin integrar en esta rama)
- **Incidencias:** INC-09
- **Evidencia:** [03_integracion.log](../evidencias/logs/03_integracion.log)

### CP-USR-09

**⛔ BLOQUEADO** — Revocación docente

- **Requisito:** RNF-01 — Seguridad (tokens, contraseñas, límites, datos sensibles)
- **Módulo / área:** Backend / API · Gestión de usuarios (INC-09) · Integración · prioridad Alta
- **Responsable:** Porfirio Ramírez
- **Pasos:** Docente editor de un curso; DELETE /roles/DOCENTE; usar su token anterior.
- **Datos:** Docente nuevo
- **Resultado esperado:** curso_editores inactivo; el token anterior no lista ni edita contenido (401/403).
- **Resultado real:** BLOQUEADO: el backend no tiene /api/admin/usuarios (INC-09 sin integrar en esta rama)
- **Incidencias:** INC-09
- **Evidencia:** [03_integracion.log](../evidencias/logs/03_integracion.log)

### CP-USR-10

**⛔ BLOQUEADO** — JWT emitido antes de retirar ADMINISTRADOR

- **Requisito:** RNF-01 — Seguridad (tokens, contraseñas, límites, datos sensibles)
- **Módulo / área:** Backend / API · Gestión de usuarios (INC-09) · Integración · prioridad Alta
- **Responsable:** Porfirio Ramírez
- **Pasos:** Login con rol ADMINISTRADOR; otro administrador le retira el rol; reutilizar el token.
- **Datos:** Usuario ADMINISTRADOR+ESTUDIANTE
- **Resultado esperado:** 403 en usuarios y cursos; conserva el acceso de estudiante.
- **Resultado real:** BLOQUEADO: el backend no tiene /api/admin/usuarios (INC-09 sin integrar en esta rama)
- **Incidencias:** INC-09
- **Evidencia:** [03_integracion.log](../evidencias/logs/03_integracion.log)

### CP-USR-11

**⛔ BLOQUEADO** — Cuenta sin roles activos

- **Requisito:** RNF-01 — Seguridad (tokens, contraseñas, límites, datos sensibles)
- **Módulo / área:** Backend / API · Gestión de usuarios (INC-09) · Integración · prioridad Media
- **Responsable:** Porfirio Ramírez
- **Pasos:** Quitar el único rol y usar el token anterior.
- **Datos:** Estudiante nuevo
- **Resultado esperado:** 401 y no puede iniciar sesión.
- **Resultado real:** BLOQUEADO: el backend no tiene /api/admin/usuarios (INC-09 sin integrar en esta rama)
- **Incidencias:** INC-09
- **Evidencia:** [03_integracion.log](../evidencias/logs/03_integracion.log)

### CP-USR-12

**⛔ BLOQUEADO** — Registro con registrar_estudiante, también con el cierre 002

- **Requisito:** RF-01 — Autenticación: registro, inicio y cierre de sesión
- **Módulo / área:** Backend / API · Gestión de usuarios (INC-09) · Integración · prioridad Alta
- **Responsable:** Porfirio Ramírez
- **Pasos:** Registro público; aplicar security/002 con confirmación y pruebas_cierre_registro_011.sql; registrar de nuevo; restaurar fase A.
- **Datos:** Correos nuevos
- **Resultado esperado:** Rol ESTUDIANTE siempre; con el cierre aplicado el registro y el login siguen funcionando.
- **Resultado real:** BLOQUEADO: el backend no tiene /api/admin/usuarios (INC-09 sin integrar en esta rama)
- **Incidencias:** INC-09
- **Evidencia:** [03_integracion.log](../evidencias/logs/03_integracion.log)

### CP-UI-21

**✅ APROBADO** — La pantalla muestra la actividad sugerida y permite practicarla

- **Requisito:** RF-07 — Motor adaptativo: recomendaciones según desempeño
- **Módulo / área:** Frontend · Actividad sugerida · Funcional (E2E) · prioridad Alta
- **Responsable:** Yuleidy De Los Santos
- **Pasos:** Contenido → SQL JOIN (demo dificultad) → Referencia → entregar → Ver recomendación → Practicar esta actividad.
- **Datos:** Estudiante demo, DEMO-DIFICULTAD-009
- **Resultado esperado:** Caja «Actividad sugerida» con la actividad BAJA; el botón inicia esa actividad (201).
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** [CP-UI-21a_actividad_sugerida.png](../evidencias/capturas/CP-UI-21a_actividad_sugerida.png) · [CP-UI-21b_practicando_sugerida.png](../evidencias/capturas/CP-UI-21b_practicando_sugerida.png) · [04_e2e.log](../evidencias/logs/04_e2e.log)

### CP-UI-22

**✅ APROBADO** — Sin internet a mitad del intento

- **Requisito:** RNF-07 — Tolerancia a fallos: pérdida de conexión con la base de datos o de la red del usuario
- **Módulo / área:** Frontend · Pérdida de conexión · Funcional (E2E) · prioridad Alta
- **Responsable:** Yuleidy De Los Santos
- **Pasos:** Iniciar actividad, cortar la red del navegador, marcar una opción, restablecer la red, marcar de nuevo y entregar.
- **Datos:** Estudiante demo
- **Resultado esperado:** Aviso de conexión, nada guardado sin red; al volver la conexión se guarda y se entrega.
- **Resultado real:** Coincide con el esperado.
- **Incidencias:** INC-21
- **Evidencia:** [CP-UI-22a_sin_conexion.png](../evidencias/capturas/CP-UI-22a_sin_conexion.png) · [CP-UI-22b_conexion_recuperada.png](../evidencias/capturas/CP-UI-22b_conexion_recuperada.png) · [04_e2e.log](../evidencias/logs/04_e2e.log)

### CP-INS-01

**✅ APROBADO** — Instalación completa desde una copia limpia

- **Requisito:** RNF-08 — Instalación reproducible desde cero
- **Módulo / área:** Instalación · Instalación desde cero · Instalación · prioridad Alta
- **Responsable:** Pablo Gutiérrez (QA) con todo el equipo
- **Pasos:** git clone → npm ci (backend y frontend) → venv + pip → pruebas del motor → base nueva → backend → salud, login, cursos y recomendación.
- **Datos:** Copia limpia del commit actual
- **Resultado esperado:** Todo con código 0; login 200 y recomendación increase_difficulty con el Python del entorno nuevo.
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** —

### CP-INS-03

**✅ APROBADO** — El frontend de la copia limpia compila para producción

- **Requisito:** RNF-08 — Instalación reproducible desde cero
- **Módulo / área:** Instalación · Instalación desde cero · Instalación · prioridad Media
- **Responsable:** Pablo Gutiérrez (QA) con todo el equipo
- **Pasos:** npm run build en frontend.
- **Datos:** Copia limpia
- **Resultado esperado:** Compila sin errores y genera dist/index.html.
- **Resultado real:** Coincide con el esperado.
- **Evidencia:** —
