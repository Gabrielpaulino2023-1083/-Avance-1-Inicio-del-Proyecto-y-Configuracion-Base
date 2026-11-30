# Pruebas (QA)

Matriz de casos de prueba, pruebas automatizadas, evidencias e incidencias de toda la aplicación.

## Resultado actual (main, 30/11/2026)

| Casos | Aprobados | Fallidos | Bloqueados |
|---:|---:|---:|---:|
| 196 | 176 | 6 | 14 |

- **Fallido:** se ejecutó y encontró un defecto (INC-18, INC-19 e INC-20).
- **Bloqueado:** todavía no se puede probar porque falta una integración. Los 14 bloqueados son de INC-09: las rutas `/api/admin/usuarios` están en la rama de Porfirio y todavía no llegan a main. No cuentan como fallo.
- Con main + la rama de Porfirio el resultado es **191 aprobados, 3 fallidos (INC-18) y 2 sin ejecutar**. El detalle está en `reportes/validacion_rama_inc09.md`.

Cubre autenticación, roles y permisos, gestión de usuarios (INC-09), CRUD de cursos, módulos y temas contra PostgreSQL, el motor adaptativo por la API, los escenarios de rendimiento bajo, medio y alto, la actividad sugerida por dificultad, conexiones simultáneas, pérdida de conexión, un recorrido visual completo y la instalación desde cero. Incluye las pruebas SQL de `database/test/` (001–011 y la concurrencia de 010/011) y las 20 pruebas del motor de `adaptive-engine/tests/`.

## Dónde está cada cosa

| Qué | Archivo |
|---|---|
| Matriz de casos (Excel): ID, requisito, pasos, datos, esperado, real, estado, evidencia | `matriz/matriz_casos_prueba.csv` |
| Matriz de casos (Markdown) | `matriz/MATRIZ_DE_PRUEBAS.md` |
| Reporte de resultados (trazabilidad por requisito y re-pruebas) | `reportes/REPORTE_DE_PRUEBAS.md` |
| Validación previa al merge de INC-09 | `reportes/validacion_rama_inc09.md` |
| Incidencias | `INCIDENCIAS.md` |
| Capturas y logs | `evidencias/` |
| Pruebas | `unit/`, `integration/`, `functional/`, `instalacion/` |

## Instalación (una sola vez)

Necesitas Node.js 22.18 o superior, Python 3, PostgreSQL (con `psql` en el PATH), Google Chrome y Git.

Desde la raíz del proyecto:

```powershell
cd backend;  npm install; cd ..
cd frontend; npm install; cd ..
cd tests;    npm install; pip install -r requirements.txt
Copy-Item .env.test.example .env.test
```

En `tests/.env.test` pon la contraseña de `postgres` en `PG_ADMIN_PASSWORD`.

## Ejecutar

Desde la carpeta `tests`:

```powershell
npm test
```

Este comando crea la base de pruebas (migraciones 001–011 y todos los seeds), ejecuta todas las pruebas y actualiza la matriz, el reporte y las incidencias. Tarda unos 6 minutos. La base de pruebas (`motor_adaptativo_qa`) es aparte: no toca tu base de desarrollo. Las pruebas de concurrencia e instalación crean bases temporales con nombres `motor_adaptativo_revision...` o `..._instalacion_qa` y las borran al terminar.

`security/002_cerrar_registro_directo.sql` **no** se aplica a la base de QA: según `database/LEEME_011.md` va después de que el backend registre con `registrar_estudiante`. CP-USR-12 lo aplica de forma temporal para comprobarlo y luego lo revierte.

Otras opciones:

| Comando | Para qué |
|---|---|
| `npm test -- --sin-e2e` | Sin navegador (más rápido) |
| `npm test -- --sin-instalacion` | Sin la instalación desde cero (no necesita Internet) |
| `npm run test:unit` | Solo pruebas unitarias |
| `npm run test:integration` | Solo pruebas de integración |
| `npm run test:e2e` | Solo pruebas en el navegador |
| `npm run test:motor-equipo` | Solo las pruebas del motor de Daniel |

## Cómo se prueban la concurrencia y la pérdida de conexión

- **Conexiones simultáneas (CP-CON):** cada prueba lanza muchas peticiones a la vez y comprueba que no haya errores 500 y que las reglas se cumplan (un solo registro por correo, un solo intento abierto, la misma nota aunque se entregue 8 veces, etc.). Los tiempos quedan en `evidencias/logs/concurrencia_http.json`.
- **Pérdida de conexión (CP-RED):** el backend se ejecuta como un proceso aparte y se conecta a PostgreSQL a través de un proxy de la prueba que puede cortar, rechazar o dejar colgada la conexión, sin tocar el servicio de PostgreSQL. CP-UI-22 corta el internet del navegador a mitad de un intento.

## Agregar o actualizar casos

- Los casos están en `matriz/casos.json` y las incidencias en `matriz/incidencias.json`.
- Cada prueba empieza con el ID de su caso (por ejemplo `CP-LOG-01`), así el reporte las relaciona solo.
- Cuando se corrija una incidencia, cambia su `estado` en `incidencias.json` y vuelve a ejecutar `npm test`. El reporte indica si la re-prueba pasó.

## Problemas comunes

| Problema | Solución |
|---|---|
| `psql` no se reconoce | Agrega `C:\Program Files\PostgreSQL\16\bin` al PATH |
| Error de contraseña de `postgres` | Revisa `PG_ADMIN_PASSWORD` en `.env.test` |
| Casi todo sale bloqueado | PostgreSQL está apagado: inícialo en Servicios de Windows |
| `python` no funciona | Pon `PYTHON=py` en `.env.test` |
| CP-INS-01 bloqueado por Internet | Ejecuta con `--sin-instalacion` o revisa la conexión |
