# Informe de validación final

Fecha documental: 2026-12-07. Referencia: entrega BD v1.0.0, migraciones 001–011.

## Ejecución histórica del paquete completo reorganizado

| Grupo | Resultado | Evidencia |
|---|---|---|
| Integración SQL/Node | 30 casos agrupados aprobados | funcional_final_linux.log |
| Selector puro de candidatas | 15 pruebas unitarias, 0 fallidas | selector_final_linux.log |
| Concurrencia 010 | Cuatro carreras y dos comprobaciones aprobadas | concurrencia_final_linux.log |
| Concurrencia 011 | Cinco carreras y cuatro comprobaciones aprobadas | concurrencia_final_linux.log |

Los nombres de registros de la tabla identifican la evidencia técnica de la ejecución. Los archivos `.log` pueden conservarse por separado del repositorio; no son una dependencia de instalación ni de este informe. Las suites se reproducen siguiendo `database/test/README.md`.

Entorno: PostgreSQL 18.6/Linux x86_64, Node 22 y binario temporal aislado. Se crearon bases nuevas y no se conectó a la central. La suma de estos rótulos no representa un número universal de aserciones: algunos grupos contienen múltiples comprobaciones. No se suman conteos de entregas históricas repetidas.

## Validación vigente sin la herramienta de renombrado

El 2026-12-07 se retiraron `operacion/mantenimiento/` y `test/pruebas_nombres.cjs` por decisión del responsable. Se ajustó el ejecutor de integración y la documentación. La demostración nueva ya genera nombres simplificados.

La suite actual fue ejecutada nuevamente sobre PostgreSQL 18.6/Linux en bases aisladas: **27 casos agrupados aprobados**. Se conservaron las comprobaciones de protección editorial y de respaldo con QA y resultados legítimos. Se ejecutaron también las **15 pruebas del selector, todas aprobadas**. Las dos suites de concurrencia mantienen su validación anterior; no se volvieron a ejecutar en este ajuste porque no se modificaron.

El cambio de 30 a 27 casos responde al retiro de tres escenarios exclusivos del renombrado (validación, rollback e idempotencia); no representa pruebas fallidas. El listado siguiente y los registros de 30 casos corresponden al paquete anterior y se conservan como antecedentes. Esta modificación del ejecutor se comprobó en Linux; no se atribuye al responsable una ejecución nueva en Windows posterior a ella.

## Casos de integración históricos ejecutados

1. Instalación nueva 001–011, catálogo, worker y registro controlado.
2. Regresión SQL 4 en esquema final.
3. Regresión SQL 5 en esquema final.
4. Regresión SQL 6 en esquema final.
5. Regresión SQL 7 en esquema final.
6. Regresión SQL 9 en esquema final.
7. Regresión SQL 10 en esquema final.
8. Regresión SQL 11 en esquema final.
9. Registro mediante función y rechazo de INSERT directo.
10. Regresión 003 con su escenario académico requerido.
11. Regresión 008 y seed histórico SQL SELECT/WHERE/JOIN.
12. Seed 009 de dificultades y sus verificaciones.
13. Seed 010 y asignaciones editoriales verificadas.
14. Bootstrap de cuentas demo con claves verificables y repetición sin duplicados.
15. Validación de carga sin escrituras.
16. Fallo tardío revierte actividades, participantes e inscripciones.
17. Cinco cursos, diez actividades, cien preguntas, cuatrocientas opciones y 75 matrículas.
18. Carga y asignación docente repetidas conservan IDs e inscripciones.
19. Docente demo puede consultar sus cinco cursos asignados.
20. QA independiente conserva los quince participantes y no duplica matrículas.
21. Cuestionario estudiantil sin exposición de claves.
22. Entrega y calificación QA de 100/100 sin modificar participantes.
23. Colisión de credenciales QA rechazada sin restablecer password.
24. Consultas de cohorte y verificación QA válidas en su nueva ubicación.
25. Validación de nombres sin escrituras.
26. Fallo tardío de nombres revierte catálogo y estado del trigger.
27. Nombres simplificados e idempotentes con notas QA conservadas.
28. Protección editorial activa después del mantenimiento.
29. Verificadores de respaldo compatibles con nombres simplificados y QA.
30. Verificación de respaldo permite y conserva resultados legítimos de participantes.

## Conservación y organización

Migraciones y seguridad 001/002 verificadas contra los blobs del repositorio de referencia. Las rutas de helpers, banco de preguntas, plantillas, ejemplos y recuperación se ajustaron al nuevo árbol. Las pruebas crearon datos demo/QA, ejecutaron calificación real, rechazaron permisos inválidos y comprobaron rollback e idempotencia de carga y mantenimiento.

## Validación de instalación e integración en Windows

| Comprobación | Resultado informado |
|---|---|
| Ejecución del instalador PowerShell en una base nueva | Correcta |
| Ejecución del verificador de la BD | Confirmada |
| Preparación de demostración y acceso con sus cuentas | Correctos, según confirmación del recorrido completo |
| Conexión del backend a la base local de prueba | Confirmada |
| Administrador: acceso y consulta de cursos y usuarios | Correctos, según confirmación del recorrido completo |
| Docente: cursos asignados y gestión de módulo/tema temporal en borrador | Correctos, según confirmación del recorrido completo |
| Estudiante/QA: lectura de contenido, actividades y preguntas | Correcta, según confirmación del recorrido completo |
| Responder, entregar y obtener calificación | Correctos, según confirmación del recorrido completo |
| Recomendación del motor y sus métricas | Correctas, según confirmación del recorrido completo |
| Resultados y progreso después del intento | Correctos, según confirmación del recorrido completo |

La confirmación corresponde al responsable que ejecutó las pruebas; no se adjuntó una salida de consola individual para cada paso. El nombre propuesto para esta base fue `proyectofinal_prueba_entrega`; el identificador efectivo no se volvió a confirmar y no se presenta como evidencia observada.

Al iniciar, Windows bloqueó los scripts descargados por su política de ejecución. Después de aplicar el procedimiento indicado para permitir su ejecución, el responsable confirmó que funcionaron. No se informó un error SQL ni una referencia de archivo rota durante la instalación y el recorrido posterior.

Esta validación cubre el empaquetado reorganizado y su uso con el proyecto en una instalación local nueva. No implica que las suites automatizadas completas de Linux se hayan vuelto a ejecutar en Windows, ni sustituye la configuración de conexión propia de cada entorno.