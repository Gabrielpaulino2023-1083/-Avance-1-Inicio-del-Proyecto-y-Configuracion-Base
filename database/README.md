# Base de datos — entrega final v1.0.0

PostgreSQL de la plataforma educativa de aprendizaje adaptativo. Esta carpeta contiene el esquema versionado, permisos, datos de demostración, pruebas y herramientas para preparar y recuperar la base. No incluye credenciales ni respaldos reales.

La versión contiene **17 tablas, 94 funciones propias, 15 triggers, una vista y un tipo compuesto de retorno seguro**. Las migraciones 001–011 se conservan sin cambios respecto al repositorio de referencia. El catálogo mínimo y el rol auxiliar worker se preparan mediante archivos separados.

## Requisitos

- PostgreSQL 18; versión comprobada 18.6.
- PowerShell 5.1 o superior en Windows para los lanzadores `.ps1` y herramientas psql/createdb/pg_dump/pg_restore.
- Node.js 22 o superior. Los operadores Node utilizan pg y bcryptjs del backend: ejecutar `npm ci` dentro de backend antes de usarlos.
- Cuenta instaladora postgres. La aplicación utiliza plataforma_backend, nunca la cuenta instaladora.

## Instalación rápida en una base nueva

Desde la raíz del proyecto, ajustar la ruta de PostgreSQL:

```powershell
& .\database\scripts\instalar.ps1 -BaseDatos proyectofinal_evaluacion `
    -CrearBase -BinPostgres 'D:\PostgreSQL\18\bin'
& .\database\scripts\verificar.ps1 -BaseDatos proyectofinal_evaluacion `
    -BinPostgres 'D:\PostgreSQL\18\bin'
```

El instalador rechaza tablas públicas preexistentes. Por defecto cierra el registro directo: el backend actual debe usar registrar_estudiante. No carga automáticamente usuarios, contenido ni intentos. Definir una contraseña privada para plataforma_backend con `\password plataforma_backend` desde psql como postgres y configurar el backend según config/conexion.example.env.

Para preparar la demostración, elegir fechas reales ISO con zona y una carpeta **fuera del repositorio**:

```powershell
& .\database\scripts\demostracion.ps1 -BaseDatos proyectofinal_evaluacion `
    -CarpetaPrivada 'D:\BD_Privado_Evaluacion' `
    -Desde '2026-12-07T00:00:00-04:00' -Hasta '2026-12-10T00:00:00-04:00'
```

Las fechas son un ejemplo de formato y deben ajustarse al día de evaluación. Se crean tres cuentas demo, cinco cursos con diez actividades/cien preguntas, quince participantes y QA. Las claves se guardan en archivos privados; no se generan notas. Las cuentas del piloto no se incluyen en Git.

## Base existente

Copiar/reorganizar esta carpeta no ejecuta SQL ni modifica la central. Una base que ya tenga 001–011 no debe reinstalarse. Consultar [INSTALACION.md](docs/INSTALACION.md) para comprobar la versión y aplicar solo lo que falte, respaldando antes. Las demostraciones nuevas ya generan los títulos y códigos simplificados. La herramienta histórica de renombrado se conserva fuera de esta entrega.

## Documentación

| Documento | Uso |
|---|---|
| [Instalación](docs/INSTALACION.md) | Base nueva, actualización y configuración |
| [Diccionario](docs/DICCIONARIO_DATOS_BD.md) | Tipos, nulabilidad, restricciones e índices |
| [Funciones SQL](docs/FIRMAS_SQL.md) | Firmas, retornos, propietarios y permisos |
| [Seguridad](docs/SEGURIDAD_Y_PERMISOS.md) | Actores, roles y reglas de negocio |
| [Demostración](docs/DEMOSTRACION.md) | Datos, cuentas y recorrido del evaluador |
| [Mantenimiento](docs/MANTENIMIENTO.md) | Nombres, métricas e intervenciones controladas |
| [Recuperación](docs/RESPALDO_Y_RECUPERACION.md) | Respaldo, integridad y segunda PC |
| [Estado final](docs/ESTADO_FINAL.md) | Alcance, evidencia y límites de la versión |
| [Modelo](docs/modelo/modelo_entidad_relacion.svg) | Diagrama funcional; autorías y FKs completas en el diccionario |

## Pruebas

Las pruebas deben ejecutarse sobre bases aisladas. [test/README.md](test/README.md) explica las suites y sus dependencias. La ruta automatizada Node crea sus propios PostgreSQL temporales y no toma la conexión de la central:

```powershell
Set-Location .\database\test
npm ci
npm test
```

La primera instalación descarga binarios temporales de PostgreSQL para las pruebas. La alternativa con PostgreSQL ya instalado está en la misma guía. El informe final diferencia validación SQL/Node, concurrencia y comprobaciones operativas de Windows/HTTP.

## Estructura

migrations y security definen la base; seeds contiene datos; scripts ofrece las entradas principales; operacion agrupa preparación y recuperación; test conserva pruebas y evidencias; docs documenta la versión. Las rutas de scripts, ejemplos y banco de preguntas corresponden a esta organización.