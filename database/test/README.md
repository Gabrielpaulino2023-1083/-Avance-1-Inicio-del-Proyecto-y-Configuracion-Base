# Pruebas de la entrega final

Usar exclusivamente bases aisladas. No ejecutar fixtures, concurrencia ni alteraciones de prueba sobre la central. Los fixtures SQL usan ROLLBACK; las secuencias pueden avanzar. Las carreras 011 conservan sus filas en su base descartable para respetar al último administrador.

## Suite automatizada aislada

Desde database/test, `npm ci` y `npm test`. Node 22+, pg/bcryptjs y embedded-postgres están declarados en package.json y package-lock.json. Se descarga un binario temporal PostgreSQL; no usa tu servicio central, ignora su conexión y elige puerto loopback libre con contraseña aleatoria. El directorio de trabajo está fuera del repo; BD_TEST_TMPDIR permite elegir otro directorio temporal (por ejemplo en D:). No usar sudo para initdb en Linux.

La validación de esta entrega se ejecutó en PostgreSQL 18.6/Linux. El proveedor tiene binarios por plataforma; no se afirma que el nuevo empaquetado PowerShell o su binario Windows se hayan ejecutado aquí. Si no se permite descargar binarios, usar el PostgreSQL instalado y los lanzadores siguientes.

`ejecutar_integracion.cjs` ejecuta 27 casos agrupados: instalación final, regresiones 004–007/009–011, cierre de registro, escenarios legacy 003/008 y seeds, demostración oficial, QA, entrega/calificación, protección editorial e integridad. Prepara tres bases nuevas con sus dependencias y detiene el servidor temporal al terminar. No confundir casos agrupados con cada aserción SQL interna.

`pruebas_seleccion_009.cjs` contiene pruebas unitarias del selector puro. `ejecutar_concurrencia.cjs` prepara otras bases hasta 010 y 011 y ejecuta sus scripts de carreras originales con dos clientes concurrentes. La 010 no se prueba encima de 011: cambiaría sus condiciones de limpieza.

## PostgreSQL ya instalado

Crear una base con nombre test/prueba/validacion/revision, instalar 001–011 y seguridad. El runner PowerShell de regresiones requiere el seed inicial datos_prueba.sql porque 005/006 usan un administrador adicional efectivo frente a la protección 011. No cargar escenarios sobre una BD de usuarios reales.

```powershell
psql -X -U postgres -d BD_TEST -v ON_ERROR_STOP=1 -f database/seeds/datos_prueba.sql
& .\database\test\ejecutar_pruebas.ps1 -BaseDatos BD_TEST -RegistroCerrado
```

Las regresiones 003 y 008 tienen escenarios específicos, descritos abajo. `ejecutar_concurrencia_010_011.ps1` crea sus propias bases nuevas e instala la versión adecuada; conserva instalar_revision_009/010/011 porque se encadenan. Los helpers exigen DB_NAME y confirmación de entorno aislado. No quitar esas guardas.

| Prueba | Datos previos |
|---|---|
| pruebas_migracion_003.sql | datos_prueba.sql + datos_prueba_modulos_temas.sql |
| pruebas_migracion_004/005/006/007/009/010/011.sql | Fixtures propios; mantener administrador inicial para compatibilidad de 005/006 con 011 |
| pruebas_migracion_008.sql | Escenarios inicial, administrador/docente/estudiante demo y seed SQL de integración |
| pruebas_seed_integracion_resultados.sql | Seed SQL sin completar su evaluación pendiente |
| pruebas_seed_dificultad_009.sql | Seed 009 |
| pruebas_seed_010.sql | Seed editorial 010 |
| pruebas_cierre_registro_011.sql | Cierre explícito de INSERT directo ya aplicado |
| pruebas_permisos.sql | Inspección de permisos; revisar valores, no es una suite con aserciones |
| pruebas_restricciones.sql / pruebas_temas_modulos.sql | Comprobaciones históricas manuales con errores esperados; seguir cada bloque y no contarlas como ejecución automática aprobada |

Los seeds con prompt requieren hash bcrypt costo 10. La suite Node prepara y sustituye esos parámetros en memoria, sin exponer claves. No altera los archivos originales. Para probar casos de rango temporal, usar fechas propias del escenario y distinguir resultados históricos de datos reales del piloto.

## Evidencia y resultados

[resultados/INFORME_VALIDACION_FINAL.md](resultados/INFORME_VALIDACION_FINAL.md)