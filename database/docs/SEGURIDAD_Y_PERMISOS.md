# Seguridad, permisos y reglas de la BD v1

## Identidad y roles

Roles de aplicación: ADMINISTRADOR, DOCENTE y ESTUDIANTE, relacionados mediante usuario_roles. ADMINISTRADOR puede coexistir con un rol académico. ESTUDIANTE y DOCENTE no pueden estar activos simultáneamente para una misma cuenta; cambiar_rol_academico realiza la transición atómica. El último administrador efectivo no puede desactivarse, eliminarse ni perder su rol.

Roles PostgreSQL: plataforma_backend (LOGIN, acceso limitado); plataforma_operaciones (NOLOGIN, propietaria de funciones SECURITY DEFINER); plataforma_worker (LOGIN/INHERIT sin privilegios administrativos, rol auxiliar reconocido para recuperación). Ninguno tiene SUPERUSER, CREATEDB, CREATEROLE, REPLICATION, BYPASSRLS ni membresías que eludan el aislamiento. La creación del worker no le concede automáticamente funciones de negocio. No asignar la cuenta instaladora postgres a Express.

Las funciones autenticadas reciben actor de la identidad validada por el backend, nunca de un valor arbitrario del body. El backend verifica JWT, estado y roles actuales. La conexión compartida SQL no conoce por sí sola la identidad HTTP; no hay RLS de usuario final. Una ACL EXECUTE no autoriza cualquier contexto. Los retornos administrativos de 011 omiten password_hash. Cambiar un hash no invalida por sí mismo todos los JWT previos.

## Matriz principal

| Operación | Administrador | Docente | Estudiante |
|---|---|---|---|
| Crear/editar/activar/archivar cursos | Sí | No | No |
| Gestionar módulos/temas | Sí | Editor activo de ese curso | No |
| Gestionar actividades/preguntas/opciones | Contexto editable | Editor de curso y docente de sección activos | No |
| Ver claves editoriales | Autorizado | Mismo alcance editorial | No |
| Leer actividades y cuestionario estudiante | Requiere rol estudiante e inscripción propia | No por ser docente | Contexto propio autorizado |
| Administrar usuarios/roles | Sí, con protecciones | No | No |
| Perfil propio | Sí | Sí | Sí |
| Inscripción autónoma | Requiere rol estudiante | No por ser docente | Sí, para sí mismo |
| Asignar inscripción ajena | Sí | No | No |

Curso editor y docente de sección son asignaciones distintas de una inscripción de estudiante. Actividades pertenecen a tema y sección del mismo curso. No trasladar padres académicos con historial.

## Publicación y edición

Cursos: BORRADOR, ACTIVO y ARCHIVADO según sus funciones; el archivo no elimina historial. Módulos, temas y actividades: BORRADOR, PUBLICADO y ARCHIVADO. La publicación editorial de actividad exige datos coherentes, padres publicados, dificultad y cuestionario válido. Preguntas de selección única tienen una clave correcta; selección múltiple exige varias y la calificación compara el conjunto completo, sin crédito parcial.

La interfaz editorial 010 modifica configuración e hijos solo en BORRADOR sin intentos. Con historial no se vuelve a BORRADOR ni se cambia configuración protegida. Duplicar actividad crea contenido nuevo sin intentos. Borrado editorial limitado a BORRADOR sin dependencias/historial, según cada entidad. Orden duplicado produce 23505. El título de una actividad con intentos está protegido; su corrección excepcional es mantenimiento transaccional como postgres, no permiso del docente.

## Inscripción y evaluación

inscribir_estudiante valida cuenta/rol, curso/edición/sección, ventana, inscripción única por edición y cupo bajo bloqueo; requiere READ COMMITTED. El administrador tampoco supera el cupo. No se simulan traslados duplicando inscripciones.

iniciar_intento valida la actividad, inscripción propia, estado, disponibilidad, máximo y ausencia de otro EN_CURSO. Inicio más lectura de cuestionario se ejecutan en una transacción: 007 verifica además el contexto de lectura y sus padres. Mantener esa validación completa en el backend. No mostrar es_correcta en el cuestionario del estudiante.

guardar_opciones_respuesta usa opciones de la pregunta y un intento EN_CURSO dentro de plazo; arreglo vacío limpia la selección. entregar_intento conserva entrega previa y marca motivo MANUAL/VENCIMIENTO. No existe un trigger de reloj: los abandonos no se cierran sin ejecutar el flujo de entrega. calificar_intento suma puntos en el servidor, es idempotente para un intento ya calificado y no recibe actor; el backend debe comprobar propiedad antes de invocarla.

PROMEDIO usa intentos CALIFICADO. Prácticas participan en estadísticas y no aportan nota académica. Sin calificados, los promedios son NULL; sin intentos, resultados_actividades no tiene fila. La consulta 008 incluye actividades pendientes. Progreso cuenta actividades publicadas con al menos un intento calificado, sin nota mínima; un tema sin actividades tiene porcentaje NULL y completado=false.

## Métricas y motor

Una interacción del motor corresponde a un intento calificado del tema/inscripción. score_percentage: porcentaje; errors: respuestas a cero; attempts: número secuencial del intento; repetitions=attempts-1; navigation_count=0 porque no se mide; study_minutes: tiempo transcurrido inicio→entrega, no tiempo activo. Minutos diarios usan America/Santo_Domingo y rangos semiabiertos de hasta 366 días.

El motor de esta versión es de reglas. study_minutes y navigation_count no intervienen en sus reglas actuales. El backend deriva prioridad desde reinforce_topic/maintain_difficulty/increase_difficulty. La sugerencia de actividad requiere candidata del mismo tema y sección, publicada, disponible, con intentos restantes y sin intento propio EN_CURSO. No se inicia ni reserva por consultar candidatas. Sin candidata se conserva la recomendación de tema. Los niveles del banco del piloto son asignaciones de demostración, no una validación pedagógica.

## Errores y transacciones

| SQLSTATE | Significado habitual | Tratamiento HTTP del backend |
|---|---|---|
| 42501 | No autorizado | 403 |
| 22023 | Parámetro inválido | 400 |
| P0002 | Recurso/contexto no disponible | 404 |
| 23505 | Duplicado | 409 |
| 55000 / P0001 | Conflicto de estado/regla | 409 |
| 25000 | Aislamiento no permitido | Revisar transacción |

Filtrar mensajes internos antes de enviarlos al cliente. Entregar y calificar en una transacción del mismo cliente; ejecutar Python fuera de transacciones abiertas. No dejar bloqueos mientras una persona responde. Los fallos de comunicación Python son de la capa backend, no SQLSTATE de PostgreSQL.

Contraseñas y hashes reales, archivos .env, manifiestos privados, tokens y dumps no se versionan. Los generadores de futuras demostraciones crean claves nuevas; no cambian los manifiestos existentes ni sus usuarios al reorganizar archivos.
