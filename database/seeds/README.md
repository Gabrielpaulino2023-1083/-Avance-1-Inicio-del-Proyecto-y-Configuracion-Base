# Datos y escenarios

El escenario oficial de evaluación es el banco de cien preguntas, preparado mediante scripts/demostracion.ps1. Usa catalogos_roles.sql, cuentas demo con bcrypt, cursos con nombres legibles, quince participantes y QA. Requiere fechas ISO reales y una carpeta privada fuera del repositorio. No genera notas; estas se obtienen al responder.

banco_100.json conserva los enunciados, claves y lectura de comprensión del PDF suministrado por el equipo. Hay veinte preguntas por materia, dos bloques de diez por curso y cuatro opciones por pregunta. Todas tienen una única respuesta correcta, por eso se usan SELECCION_UNICA aunque el PDF use la expresión informal «selección múltiple». Dificultades fijadas para demostración: tres BAJA, cuatro MEDIA y tres ALTA. El banco no se sirve desde frontend/public.

Los siguientes seeds se conservan por las pruebas y escenarios históricos. No ejecutarlos todos sobre una demo que ya tenga sus cuentas; no son herramientas para reiniciar notas.

| Archivo | Dependencias / finalidad |
|---|---|
| catalogos_roles.sql | Solo esquema; catálogo mínimo sin usuarios |
| datos_prueba.sql | Escenario CALC-PRUEBA y cuentas ficticias; sus hashes no son login válido |
| datos_prueba_modulos_temas.sql | Escenario inicial; módulos/temas requeridos por regresión 003 |
| datos_prueba_actividades_intentos.sql | Inicial + bcrypt de estudiante demo; actividades e intentos DEMO-003 |
| datos_prueba_administrador.sql | Inicial + bcrypt; administrador demo |
| datos_prueba_docente.sql | Inicial, funciones 005/006 + bcrypt; docente y DEMO-006 |
| datos_prueba_integracion_resultados.sql | Estudiante demo y 007/008; SQL SELECT/WHERE/JOIN en dos semanas |
| datos_prueba_dificultad_009.sql | Estudiante demo y 009; actividades distintas BAJA/MEDIA/ALTA |
| datos_prueba_gestion_cuestionarios_010.sql | Cuentas demo, 010; doble asignación y prácticas editoriales |

Los seeds piden un hash bcrypt costo 10, no una contraseña plana. Los fixtures de pruebas solo validan estructura y no son cuentas que se deban repartir. Las pruebas automatizadas preparan sus propias bases y variables; la documentación de test diferencia esos escenarios del escenario oficial del evaluador.
