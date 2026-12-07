# Referencia de funciones SQL

Firmas, retornos, propietario y modalidad de ejecución obtenidos del catálogo de la instalación de referencia v1. El esquema SQL y los GRANT siguen siendo la fuente ejecutable. No se crean rutas HTTP por documentar una función.

Una ACL EXECUTE no sustituye la validación de actor, contexto, estado o inscripción. Los actores de operaciones autenticadas proceden del JWT verificado; el registro público fija ESTUDIANTE. No ejecutar directamente funciones auxiliares para eludir el flujo principal.

## Índice de operaciones ejecutables por plataforma_backend

| Función | Retorno |
|---|---|
| `actualizar_actividad(integer,integer,text,text,text,text,integer,integer,timestamp with time zone,timestamp with time zone)` | `actividades` |
| `actualizar_curso_admin(integer,integer,text,text,text)` | `cursos` |
| `actualizar_hash_usuario(integer,integer,text)` | `usuario_resumen_011` |
| `actualizar_mi_perfil(integer,text,text)` | `usuario_resumen_011` |
| `actualizar_modulo(integer,integer,text,text,integer,text)` | `TABLE(id integer, curso_id integer, nombre text, descripcion text, orden integer, estado character varying, creado_por integer, creado_en timestamp with time zone, actualizado_en timestamp with time zone, total_temas bigint)` |
| `actualizar_opcion_respuesta(integer,integer,text,integer,boolean)` | `opciones_respuestas` |
| `actualizar_pregunta(integer,integer,text,text,integer,numeric,text)` | `preguntas` |
| `actualizar_tema(integer,integer,text,text,integer,text)` | `temas` |
| `actualizar_usuario_admin(integer,integer,text,text,text)` | `usuario_resumen_011` |
| `asignar_rol_usuario(integer,integer,text)` | `usuario_resumen_011` |
| `calificar_intento(integer)` | `intentos` |
| `cambiar_estado_actividad(integer,integer,text)` | `actividades` |
| `cambiar_estado_curso_admin(integer,integer,text)` | `cursos` |
| `cambiar_estado_modulo(integer,integer,text)` | `TABLE(id integer, curso_id integer, nombre text, descripcion text, orden integer, estado character varying, creado_por integer, creado_en timestamp with time zone, actualizado_en timestamp with time zone, total_temas bigint)` |
| `cambiar_estado_tema(integer,integer,text)` | `temas` |
| `cambiar_estado_usuario_admin(integer,integer,boolean)` | `usuario_resumen_011` |
| `cambiar_rol_academico(integer,integer,text)` | `usuario_resumen_011` |
| `crear_actividad(integer,integer,integer,text,text,text,text,integer,integer,timestamp with time zone,timestamp with time zone)` | `actividades` |
| `crear_curso_admin(integer,text,text,text)` | `cursos` |
| `crear_modulo(integer,integer,text,text,integer,text)` | `TABLE(id integer, curso_id integer, nombre text, descripcion text, orden integer, estado character varying, creado_por integer, creado_en timestamp with time zone, actualizado_en timestamp with time zone, total_temas bigint)` |
| `crear_opcion_respuesta(integer,integer,text,integer,boolean)` | `opciones_respuestas` |
| `crear_pregunta(integer,integer,text,text,integer,numeric,text)` | `preguntas` |
| `crear_tema(integer,integer,text,text,integer,text)` | `temas` |
| `crear_usuario_admin(integer,text,text,text,text,text)` | `usuario_resumen_011` |
| `desactivar_rol_usuario(integer,integer,text)` | `usuario_resumen_011` |
| `duplicar_actividad(integer,integer,integer,integer,text,timestamp with time zone,timestamp with time zone)` | `actividades` |
| `eliminar_actividad(integer,integer)` | `integer` |
| `eliminar_modulo(integer,integer)` | `integer` |
| `eliminar_opcion_respuesta(integer,integer)` | `integer` |
| `eliminar_pregunta(integer,integer)` | `integer` |
| `eliminar_tema(integer,integer)` | `integer` |
| `entregar_intento(integer,integer)` | `intentos` |
| `guardar_opciones_respuesta(integer,integer,integer[])` | `void` |
| `iniciar_intento(integer,integer,integer)` | `integer` |
| `inscribir_estudiante(integer,integer,integer)` | `inscripciones` |
| `listar_actividad_reciente_estudiante(integer,integer,integer)` | `TABLE(intento_id integer, actividad_id integer, tema_id integer, titulo text, estado text, ocurrido_en timestamp with time zone, puntaje_porcentaje numeric)` |
| `listar_actividades_gestion(integer,integer,integer)` | `SETOF actividades` |
| `listar_actividades_publicadas_estudiante(integer,integer,integer)` | `TABLE(id integer, seccion_id integer, tema_id integer, titulo text, finalidad text, metodo_calificacion text, max_intentos integer, duracion_minutos integer, disponible_desde timestamp with time zone, disponible_hasta timestamp with time zone, estado character varying, disponible_ahora boolean)` |
| `listar_candidatas_actividad(integer,integer,integer,integer)` | `TABLE(actividad_id integer, tema_id integer, seccion_id integer, titulo text, dificultad text, intentos_iniciados bigint, max_intentos integer, intentos_restantes bigint, disponible_desde timestamp with time zone, disponible_hasta timestamp with time zone, actividad_referencia_id integer, dificultad_referencia text, es_repeticion boolean)` |
| `listar_cursos_admin(integer,text,integer,integer)` | `SETOF cursos` |
| `listar_cursos_administrables(integer)` | `TABLE(curso_id integer, codigo text, nombre text, estado character varying, puede_editar_contenido boolean)` |
| `listar_inscripciones_estudiante(integer)` | `TABLE(inscripcion_id integer, curso_id integer, codigo text, curso text, edicion_id integer, seccion_id integer, seccion text)` |
| `listar_interacciones_motor_estudiante(integer,integer,integer)` | `TABLE(tema text, score_percentage numeric, errors bigint, attempts integer, repetitions integer, navigation_count integer, study_minutes numeric)` |
| `listar_minutos_intentos_estudiante(integer,integer,date,date)` | `TABLE(dia_local date, intentos_entregados bigint, minutos_transcurridos numeric)` |
| `listar_modulos_por_curso(integer,integer)` | `TABLE(id integer, curso_id integer, nombre text, descripcion text, orden integer, estado character varying, creado_por integer, creado_en timestamp with time zone, actualizado_en timestamp with time zone, total_temas bigint)` |
| `listar_modulos_publicados_estudiante(integer,integer)` | `TABLE(id integer, curso_id integer, nombre text, descripcion text, orden integer, estado character varying, actualizado_en timestamp with time zone, total_temas bigint)` |
| `listar_opciones_gestion(integer,integer)` | `SETOF opciones_respuestas` |
| `listar_preguntas_gestion(integer,integer)` | `SETOF preguntas` |
| `listar_progreso_estudiante(integer,integer)` | `TABLE(tema_id integer, modulo_id integer, actividades_publicadas bigint, actividades_calificadas bigint, progreso_porcentaje numeric, completado boolean)` |
| `listar_resultados_estudiante(integer,integer)` | `TABLE(actividad_id integer, tema_id integer, modulo_id integer, titulo text, finalidad text, intentos_calificados bigint, promedio_porcentaje numeric, nota_academica_porcentaje numeric, ultima_calificacion_en timestamp with time zone)` |
| `listar_temas_por_modulo(integer,integer)` | `SETOF temas` |
| `listar_temas_publicados_estudiante(integer,integer)` | `TABLE(id integer, modulo_id integer, nombre text, descripcion text, orden integer, estado character varying, actualizado_en timestamp with time zone)` |
| `listar_usuarios_admin(integer,boolean,text,text,integer,integer)` | `SETOF usuario_resumen_011` |
| `obtener_actividad_gestion(integer,integer)` | `actividades` |
| `obtener_cuestionario_estudiante(integer,integer)` | `TABLE(intento_id integer, actividad_id integer, instrucciones text, vence_en timestamp with time zone, pregunta_id integer, respuesta_id integer, enunciado text, tipo text, orden integer, puntaje_maximo numeric, opciones jsonb, opciones_seleccionadas integer[])` |
| `obtener_curso_admin(integer,integer)` | `cursos` |
| `obtener_modulo(integer,integer)` | `TABLE(id integer, curso_id integer, nombre text, descripcion text, orden integer, estado character varying, creado_por integer, creado_en timestamp with time zone, actualizado_en timestamp with time zone, total_temas bigint)` |
| `obtener_opcion_gestion(integer,integer)` | `opciones_respuestas` |
| `obtener_pregunta_gestion(integer,integer)` | `preguntas` |
| `obtener_tema(integer,integer)` | `temas` |
| `obtener_usuario(integer,integer)` | `usuario_resumen_011` |
| `publicar_actividad(integer,integer)` | `actividades` |
| `registrar_estudiante(text,text,text,text)` | `usuario_resumen_011` |
| `reordenar_opciones(integer,integer,integer[])` | `SETOF opciones_respuestas` |
| `reordenar_preguntas(integer,integer,integer[])` | `SETOF preguntas` |

## Detalle completo

También se listan auxiliares y funciones de triggers para que el inventario sea trazable. El campo de acceso muestra la ACL; una función RETURNS trigger solo se usa mediante su trigger.

### actualizar_actividad(integer,integer,text,text,text,text,integer,integer,timestamp with time zone,timestamp with time zone)

```sql
public.actualizar_actividad(p_actor integer, p_actividad integer, p_titulo text, p_instrucciones text, p_finalidad text, p_dificultad text, p_max_intentos integer, p_duracion_minutos integer, p_desde timestamp with time zone, p_hasta timestamp with time zone)
RETURNS actividades
```

Propietario: `plataforma_operaciones`. Ejecución: SECURITY DEFINER. ACL EXECUTE backend: sí. Configuración: `search_path=pg_catalog, public, pg_temp`.

### actualizar_curso_admin(integer,integer,text,text,text)

```sql
public.actualizar_curso_admin(p_actor_id integer, p_curso_id integer, p_codigo text, p_nombre text, p_descripcion text)
RETURNS cursos
```

Propietario: `plataforma_operaciones`. Ejecución: SECURITY DEFINER. ACL EXECUTE backend: sí. Configuración: `search_path=pg_catalog, public, pg_temp`.

### actualizar_hash_usuario(integer,integer,text)

```sql
public.actualizar_hash_usuario(p_actor integer, p_usuario integer, p_hash text)
RETURNS usuario_resumen_011
```

Propietario: `plataforma_operaciones`. Ejecución: SECURITY DEFINER. ACL EXECUTE backend: sí. Configuración: `search_path=pg_catalog, public, pg_temp`.

### actualizar_mi_perfil(integer,text,text)

```sql
public.actualizar_mi_perfil(p_actor integer, p_nombre text, p_apellido text)
RETURNS usuario_resumen_011
```

Propietario: `plataforma_operaciones`. Ejecución: SECURITY DEFINER. ACL EXECUTE backend: sí. Configuración: `search_path=pg_catalog, public, pg_temp`.

### actualizar_modulo(integer,integer,text,text,integer,text)

```sql
public.actualizar_modulo(p_actor_id integer, p_modulo_id integer, p_nombre text, p_descripcion text, p_orden integer, p_estado text)
RETURNS TABLE(id integer, curso_id integer, nombre text, descripcion text, orden integer, estado character varying, creado_por integer, creado_en timestamp with time zone, actualizado_en timestamp with time zone, total_temas bigint)
```

Propietario: `plataforma_operaciones`. Ejecución: SECURITY DEFINER. ACL EXECUTE backend: sí. Configuración: `search_path=pg_catalog, public, pg_temp`.

### actualizar_opcion_respuesta(integer,integer,text,integer,boolean)

```sql
public.actualizar_opcion_respuesta(p_actor integer, p_opcion integer, p_texto text, p_orden integer, p_correcta boolean)
RETURNS opciones_respuestas
```

Propietario: `plataforma_operaciones`. Ejecución: SECURITY DEFINER. ACL EXECUTE backend: sí. Configuración: `search_path=pg_catalog, public, pg_temp`.

### actualizar_pregunta(integer,integer,text,text,integer,numeric,text)

```sql
public.actualizar_pregunta(p_actor integer, p_pregunta integer, p_enunciado text, p_tipo text, p_orden integer, p_puntaje numeric, p_explicacion text)
RETURNS preguntas
```

Propietario: `plataforma_operaciones`. Ejecución: SECURITY DEFINER. ACL EXECUTE backend: sí. Configuración: `search_path=pg_catalog, public, pg_temp`.

### actualizar_tema(integer,integer,text,text,integer,text)

```sql
public.actualizar_tema(p_actor_id integer, p_tema_id integer, p_nombre text, p_descripcion text, p_orden integer, p_estado text)
RETURNS temas
```

Propietario: `plataforma_operaciones`. Ejecución: SECURITY DEFINER. ACL EXECUTE backend: sí. Configuración: `search_path=pg_catalog, public, pg_temp`.

### actualizar_usuario_admin(integer,integer,text,text,text)

```sql
public.actualizar_usuario_admin(p_actor integer, p_usuario integer, p_nombre text, p_apellido text, p_email text)
RETURNS usuario_resumen_011
```

Propietario: `plataforma_operaciones`. Ejecución: SECURITY DEFINER. ACL EXECUTE backend: sí. Configuración: `search_path=pg_catalog, public, pg_temp`.

### asignar_rol_usuario(integer,integer,text)

```sql
public.asignar_rol_usuario(p_actor integer, p_usuario integer, p_rol text)
RETURNS usuario_resumen_011
```

Propietario: `plataforma_operaciones`. Ejecución: SECURITY DEFINER. ACL EXECUTE backend: sí. Configuración: `search_path=pg_catalog, public, pg_temp`.

### calificar_intento(integer)

```sql
public.calificar_intento(p_intento_id integer)
RETURNS intentos
```

Propietario: `plataforma_operaciones`. Ejecución: SECURITY DEFINER. ACL EXECUTE backend: sí. Configuración: `search_path=pg_catalog, public, pg_temp`.

### cambiar_estado_actividad(integer,integer,text)

```sql
public.cambiar_estado_actividad(p_actor integer, p_actividad integer, p_estado text)
RETURNS actividades
```

Propietario: `plataforma_operaciones`. Ejecución: SECURITY DEFINER. ACL EXECUTE backend: sí. Configuración: `search_path=pg_catalog, public, pg_temp`.

### cambiar_estado_curso_admin(integer,integer,text)

```sql
public.cambiar_estado_curso_admin(p_actor_id integer, p_curso_id integer, p_estado text)
RETURNS cursos
```

Propietario: `plataforma_operaciones`. Ejecución: SECURITY DEFINER. ACL EXECUTE backend: sí. Configuración: `search_path=pg_catalog, public, pg_temp`.

### cambiar_estado_modulo(integer,integer,text)

```sql
public.cambiar_estado_modulo(p_actor_id integer, p_modulo_id integer, p_estado text)
RETURNS TABLE(id integer, curso_id integer, nombre text, descripcion text, orden integer, estado character varying, creado_por integer, creado_en timestamp with time zone, actualizado_en timestamp with time zone, total_temas bigint)
```

Propietario: `plataforma_operaciones`. Ejecución: SECURITY DEFINER. ACL EXECUTE backend: sí. Configuración: `search_path=pg_catalog, public, pg_temp`.

### cambiar_estado_tema(integer,integer,text)

```sql
public.cambiar_estado_tema(p_actor_id integer, p_tema_id integer, p_estado text)
RETURNS temas
```

Propietario: `plataforma_operaciones`. Ejecución: SECURITY DEFINER. ACL EXECUTE backend: sí. Configuración: `search_path=pg_catalog, public, pg_temp`.

### cambiar_estado_usuario_admin(integer,integer,boolean)

```sql
public.cambiar_estado_usuario_admin(p_actor integer, p_usuario integer, p_activo boolean)
RETURNS usuario_resumen_011
```

Propietario: `plataforma_operaciones`. Ejecución: SECURITY DEFINER. ACL EXECUTE backend: sí. Configuración: `search_path=pg_catalog, public, pg_temp`.

### cambiar_rol_academico(integer,integer,text)

```sql
public.cambiar_rol_academico(p_actor integer, p_usuario integer, p_rol text)
RETURNS usuario_resumen_011
```

Propietario: `plataforma_operaciones`. Ejecución: SECURITY DEFINER. ACL EXECUTE backend: sí. Configuración: `search_path=pg_catalog, public, pg_temp`.

### crear_actividad(integer,integer,integer,text,text,text,text,integer,integer,timestamp with time zone,timestamp with time zone)

```sql
public.crear_actividad(p_actor integer, p_seccion integer, p_tema integer, p_titulo text, p_instrucciones text, p_finalidad text, p_dificultad text, p_max_intentos integer, p_duracion_minutos integer, p_desde timestamp with time zone, p_hasta timestamp with time zone)
RETURNS actividades
```

Propietario: `plataforma_operaciones`. Ejecución: SECURITY DEFINER. ACL EXECUTE backend: sí. Configuración: `search_path=pg_catalog, public, pg_temp`.

### crear_curso_admin(integer,text,text,text)

```sql
public.crear_curso_admin(p_actor_id integer, p_codigo text, p_nombre text, p_descripcion text)
RETURNS cursos
```

Propietario: `plataforma_operaciones`. Ejecución: SECURITY DEFINER. ACL EXECUTE backend: sí. Configuración: `search_path=pg_catalog, public, pg_temp`.

### crear_modulo(integer,integer,text,text,integer,text)

```sql
public.crear_modulo(p_actor_id integer, p_curso_id integer, p_nombre text, p_descripcion text, p_orden integer, p_estado text DEFAULT 'BORRADOR'::text)
RETURNS TABLE(id integer, curso_id integer, nombre text, descripcion text, orden integer, estado character varying, creado_por integer, creado_en timestamp with time zone, actualizado_en timestamp with time zone, total_temas bigint)
```

Propietario: `plataforma_operaciones`. Ejecución: SECURITY DEFINER. ACL EXECUTE backend: sí. Configuración: `search_path=pg_catalog, public, pg_temp`.

### crear_opcion_respuesta(integer,integer,text,integer,boolean)

```sql
public.crear_opcion_respuesta(p_actor integer, p_pregunta integer, p_texto text, p_orden integer, p_correcta boolean)
RETURNS opciones_respuestas
```

Propietario: `plataforma_operaciones`. Ejecución: SECURITY DEFINER. ACL EXECUTE backend: sí. Configuración: `search_path=pg_catalog, public, pg_temp`.

### crear_pregunta(integer,integer,text,text,integer,numeric,text)

```sql
public.crear_pregunta(p_actor integer, p_actividad integer, p_enunciado text, p_tipo text, p_orden integer, p_puntaje numeric, p_explicacion text)
RETURNS preguntas
```

Propietario: `plataforma_operaciones`. Ejecución: SECURITY DEFINER. ACL EXECUTE backend: sí. Configuración: `search_path=pg_catalog, public, pg_temp`.

### crear_tema(integer,integer,text,text,integer,text)

```sql
public.crear_tema(p_actor_id integer, p_modulo_id integer, p_nombre text, p_descripcion text, p_orden integer, p_estado text DEFAULT 'BORRADOR'::text)
RETURNS temas
```

Propietario: `plataforma_operaciones`. Ejecución: SECURITY DEFINER. ACL EXECUTE backend: sí. Configuración: `search_path=pg_catalog, public, pg_temp`.

### crear_usuario_admin(integer,text,text,text,text,text)

```sql
public.crear_usuario_admin(p_actor integer, p_nombre text, p_apellido text, p_email text, p_hash text, p_rol text)
RETURNS usuario_resumen_011
```

Propietario: `plataforma_operaciones`. Ejecución: SECURITY DEFINER. ACL EXECUTE backend: sí. Configuración: `search_path=pg_catalog, public, pg_temp`.

### desactivar_rol_usuario(integer,integer,text)

```sql
public.desactivar_rol_usuario(p_actor integer, p_usuario integer, p_rol text)
RETURNS usuario_resumen_011
```

Propietario: `plataforma_operaciones`. Ejecución: SECURITY DEFINER. ACL EXECUTE backend: sí. Configuración: `search_path=pg_catalog, public, pg_temp`.

### duplicar_actividad(integer,integer,integer,integer,text,timestamp with time zone,timestamp with time zone)

```sql
public.duplicar_actividad(p_actor integer, p_origen integer, p_seccion integer, p_tema integer, p_titulo text, p_desde timestamp with time zone, p_hasta timestamp with time zone)
RETURNS actividades
```

Propietario: `plataforma_operaciones`. Ejecución: SECURITY DEFINER. ACL EXECUTE backend: sí. Configuración: `search_path=pg_catalog, public, pg_temp`.

### eliminar_actividad(integer,integer)

```sql
public.eliminar_actividad(p_actor integer, p_actividad integer)
RETURNS integer
```

Propietario: `plataforma_operaciones`. Ejecución: SECURITY DEFINER. ACL EXECUTE backend: sí. Configuración: `search_path=pg_catalog, public, pg_temp`.

### eliminar_modulo(integer,integer)

```sql
public.eliminar_modulo(p_actor_id integer, p_modulo_id integer)
RETURNS integer
```

Propietario: `plataforma_operaciones`. Ejecución: SECURITY DEFINER. ACL EXECUTE backend: sí. Configuración: `search_path=pg_catalog, public, pg_temp`.

### eliminar_opcion_respuesta(integer,integer)

```sql
public.eliminar_opcion_respuesta(p_actor integer, p_opcion integer)
RETURNS integer
```

Propietario: `plataforma_operaciones`. Ejecución: SECURITY DEFINER. ACL EXECUTE backend: sí. Configuración: `search_path=pg_catalog, public, pg_temp`.

### eliminar_pregunta(integer,integer)

```sql
public.eliminar_pregunta(p_actor integer, p_pregunta integer)
RETURNS integer
```

Propietario: `plataforma_operaciones`. Ejecución: SECURITY DEFINER. ACL EXECUTE backend: sí. Configuración: `search_path=pg_catalog, public, pg_temp`.

### eliminar_tema(integer,integer)

```sql
public.eliminar_tema(p_actor_id integer, p_tema_id integer)
RETURNS integer
```

Propietario: `plataforma_operaciones`. Ejecución: SECURITY DEFINER. ACL EXECUTE backend: sí. Configuración: `search_path=pg_catalog, public, pg_temp`.

### entregar_intento(integer,integer)

```sql
public.entregar_intento(p_intento_id integer, p_estudiante_id integer)
RETURNS intentos
```

Propietario: `plataforma_operaciones`. Ejecución: SECURITY DEFINER. ACL EXECUTE backend: sí. Configuración: `search_path=pg_catalog, public, pg_temp`.

### g010_actividad(integer,integer,boolean,boolean)

```sql
public.g010_actividad(p_actor integer, p_id integer, p_escritura boolean, p_borrador boolean)
RETURNS actividades
```

Propietario: `plataforma_operaciones`. Ejecución: SECURITY DEFINER. ACL EXECUTE backend: no. Configuración: `search_path=pg_catalog, public, pg_temp`.

### g010_contexto(integer,integer,integer,boolean)

```sql
public.g010_contexto(p_actor integer, p_seccion integer, p_tema integer, p_escritura boolean)
RETURNS void
```

Propietario: `plataforma_operaciones`. Ejecución: SECURITY DEFINER. ACL EXECUTE backend: no. Configuración: `search_path=pg_catalog, public, pg_temp`.

### g010_datos(text,text,text,text,integer,integer,timestamp with time zone,timestamp with time zone)

```sql
public.g010_datos(p_titulo text, p_instrucciones text, p_finalidad text, p_dificultad text, p_max_intentos integer, p_duracion_minutos integer, p_desde timestamp with time zone, p_hasta timestamp with time zone)
RETURNS void
```

Propietario: `plataforma_operaciones`. Ejecución: SECURITY DEFINER. ACL EXECUTE backend: no. Configuración: `search_path=pg_catalog, public, pg_temp`.

### g010_opcion_datos(text,integer,boolean)

```sql
public.g010_opcion_datos(p_texto text, p_orden integer, p_correcta boolean)
RETURNS void
```

Propietario: `plataforma_operaciones`. Ejecución: SECURITY DEFINER. ACL EXECUTE backend: no. Configuración: `search_path=pg_catalog, public, pg_temp`.

### g010_padre(integer,integer,boolean,boolean)

```sql
public.g010_padre(p_actor integer, p_id integer, p_opcion boolean, p_escritura boolean)
RETURNS integer
```

Propietario: `plataforma_operaciones`. Ejecución: SECURITY DEFINER. ACL EXECUTE backend: no. Configuración: `search_path=pg_catalog, public, pg_temp`.

### g010_pregunta_datos(text,text,integer,numeric,text)

```sql
public.g010_pregunta_datos(p_enunciado text, p_tipo text, p_orden integer, p_puntaje numeric, p_explicacion text)
RETURNS void
```

Propietario: `plataforma_operaciones`. Ejecución: SECURITY DEFINER. ACL EXECUTE backend: no. Configuración: `search_path=pg_catalog, public, pg_temp`.

### g010_proteger_borrado()

```sql
public.g010_proteger_borrado()
RETURNS trigger
```

Propietario: `plataforma_operaciones`. Ejecución: SECURITY DEFINER. ACL EXECUTE backend: no. Configuración: `search_path=pg_catalog, public, pg_temp`.

### g011_admin(integer)

```sql
public.g011_admin(p_actor integer)
RETURNS void
```

Propietario: `plataforma_operaciones`. Ejecución: SECURITY DEFINER. ACL EXECUTE backend: no. Configuración: `search_path=pg_catalog, public, pg_temp`.

### g011_datos(text,text,text)

```sql
public.g011_datos(p_nombre text, p_apellido text, p_email text)
RETURNS void
```

Propietario: `plataforma_operaciones`. Ejecución: SECURITY DEFINER. ACL EXECUTE backend: no. Configuración: `search_path=pg_catalog, public, pg_temp`.

### g011_hash(text)

```sql
public.g011_hash(p_hash text)
RETURNS void
```

Propietario: `plataforma_operaciones`. Ejecución: SECURITY DEFINER. ACL EXECUTE backend: no. Configuración: `search_path=pg_catalog, public, pg_temp`.

### g011_objetivo(integer,integer,boolean)

```sql
public.g011_objetivo(p_actor integer, p_usuario integer, p_solo_admin boolean)
RETURNS void
```

Propietario: `plataforma_operaciones`. Ejecución: SECURITY DEFINER. ACL EXECUTE backend: no. Configuración: `search_path=pg_catalog, public, pg_temp`.

### g011_otro_admin(integer)

```sql
public.g011_otro_admin(p_usuario integer)
RETURNS boolean
```

Propietario: `plataforma_operaciones`. Ejecución: SECURITY DEFINER. ACL EXECUTE backend: no. Configuración: `search_path=pg_catalog, public, pg_temp`.

### g011_proteger_rol()

```sql
public.g011_proteger_rol()
RETURNS trigger
```

Propietario: `plataforma_operaciones`. Ejecución: SECURITY DEFINER. ACL EXECUTE backend: no. Configuración: `search_path=pg_catalog, public, pg_temp`.

### g011_proteger_usuario()

```sql
public.g011_proteger_usuario()
RETURNS trigger
```

Propietario: `plataforma_operaciones`. Ejecución: SECURITY DEFINER. ACL EXECUTE backend: no. Configuración: `search_path=pg_catalog, public, pg_temp`.

### g011_resumen(integer)

```sql
public.g011_resumen(p_usuario integer)
RETURNS usuario_resumen_011
```

Propietario: `plataforma_operaciones`. Ejecución: SECURITY DEFINER. ACL EXECUTE backend: no. Configuración: `search_path=pg_catalog, public, pg_temp`.

### g011_serializar()

```sql
public.g011_serializar()
RETURNS void
```

Propietario: `plataforma_operaciones`. Ejecución: SECURITY DEFINER. ACL EXECUTE backend: no. Configuración: `search_path=pg_catalog, public, pg_temp`.

### g011_serializar_sentencia()

```sql
public.g011_serializar_sentencia()
RETURNS trigger
```

Propietario: `plataforma_operaciones`. Ejecución: SECURITY DEFINER. ACL EXECUTE backend: no. Configuración: `search_path=pg_catalog, public, pg_temp`.

### guardar_opciones_respuesta(integer,integer,integer[])

```sql
public.guardar_opciones_respuesta(p_respuesta_id integer, p_estudiante_id integer, p_opciones integer[])
RETURNS void
```

Propietario: `plataforma_operaciones`. Ejecución: SECURITY DEFINER. ACL EXECUTE backend: sí. Configuración: `search_path=pg_catalog, public, pg_temp`.

### impedir_cambio_padre_academico()

```sql
public.impedir_cambio_padre_academico()
RETURNS trigger
```

Propietario: `postgres`. Ejecución: SECURITY INVOKER. ACL EXECUTE backend: sí. Configuración: `search_path=pg_catalog, public, pg_temp`.

### iniciar_intento(integer,integer,integer)

```sql
public.iniciar_intento(p_actividad_id integer, p_inscripcion_id integer, p_estudiante_id integer)
RETURNS integer
```

Propietario: `plataforma_operaciones`. Ejecución: SECURITY DEFINER. ACL EXECUTE backend: sí. Configuración: `search_path=pg_catalog, public, pg_temp`.

### inscribir_estudiante(integer,integer,integer)

```sql
public.inscribir_estudiante(p_seccion_id integer, p_estudiante_id integer, p_actor_id integer)
RETURNS inscripciones
```

Propietario: `plataforma_operaciones`. Ejecución: SECURITY DEFINER. ACL EXECUTE backend: sí. Configuración: `search_path=pg_catalog, public, pg_temp`.

### listar_actividad_reciente_estudiante(integer,integer,integer)

```sql
public.listar_actividad_reciente_estudiante(p_actor_id integer, p_inscripcion_id integer, p_limite integer DEFAULT 10)
RETURNS TABLE(intento_id integer, actividad_id integer, tema_id integer, titulo text, estado text, ocurrido_en timestamp with time zone, puntaje_porcentaje numeric)
```

Propietario: `plataforma_operaciones`. Ejecución: SECURITY DEFINER. ACL EXECUTE backend: sí. Configuración: `search_path=pg_catalog, public, pg_temp`.

### listar_actividades_gestion(integer,integer,integer)

```sql
public.listar_actividades_gestion(p_actor integer, p_seccion integer, p_tema integer)
RETURNS SETOF actividades
```

Propietario: `plataforma_operaciones`. Ejecución: SECURITY DEFINER. ACL EXECUTE backend: sí. Configuración: `search_path=pg_catalog, public, pg_temp`.

### listar_actividades_publicadas_estudiante(integer,integer,integer)

```sql
public.listar_actividades_publicadas_estudiante(p_actor_id integer, p_inscripcion_id integer, p_tema_id integer)
RETURNS TABLE(id integer, seccion_id integer, tema_id integer, titulo text, finalidad text, metodo_calificacion text, max_intentos integer, duracion_minutos integer, disponible_desde timestamp with time zone, disponible_hasta timestamp with time zone, estado character varying, disponible_ahora boolean)
```

Propietario: `plataforma_operaciones`. Ejecución: SECURITY DEFINER. ACL EXECUTE backend: sí. Configuración: `search_path=pg_catalog, public, pg_temp`.

### listar_candidatas_actividad(integer,integer,integer,integer)

```sql
public.listar_candidatas_actividad(p_actor_id integer, p_inscripcion_id integer, p_tema_id integer, p_actividad_referencia_id integer DEFAULT NULL::integer)
RETURNS TABLE(actividad_id integer, tema_id integer, seccion_id integer, titulo text, dificultad text, intentos_iniciados bigint, max_intentos integer, intentos_restantes bigint, disponible_desde timestamp with time zone, disponible_hasta timestamp with time zone, actividad_referencia_id integer, dificultad_referencia text, es_repeticion boolean)
```

Propietario: `plataforma_operaciones`. Ejecución: SECURITY DEFINER. ACL EXECUTE backend: sí. Configuración: `search_path=pg_catalog, public, pg_temp`.

### listar_cursos_admin(integer,text,integer,integer)

```sql
public.listar_cursos_admin(p_actor_id integer, p_estado text DEFAULT NULL::text, p_limite integer DEFAULT 50, p_desplazamiento integer DEFAULT 0)
RETURNS SETOF cursos
```

Propietario: `plataforma_operaciones`. Ejecución: SECURITY DEFINER. ACL EXECUTE backend: sí. Configuración: `search_path=pg_catalog, public, pg_temp`.

### listar_cursos_administrables(integer)

```sql
public.listar_cursos_administrables(p_actor_id integer)
RETURNS TABLE(curso_id integer, codigo text, nombre text, estado character varying, puede_editar_contenido boolean)
```

Propietario: `plataforma_operaciones`. Ejecución: SECURITY DEFINER. ACL EXECUTE backend: sí. Configuración: `search_path=pg_catalog, public, pg_temp`.

### listar_inscripciones_estudiante(integer)

```sql
public.listar_inscripciones_estudiante(p_actor_id integer)
RETURNS TABLE(inscripcion_id integer, curso_id integer, codigo text, curso text, edicion_id integer, seccion_id integer, seccion text)
```

Propietario: `plataforma_operaciones`. Ejecución: SECURITY DEFINER. ACL EXECUTE backend: sí. Configuración: `search_path=pg_catalog, public, pg_temp`.

### listar_interacciones_motor_estudiante(integer,integer,integer)

```sql
public.listar_interacciones_motor_estudiante(p_actor_id integer, p_inscripcion_id integer, p_tema_id integer)
RETURNS TABLE(tema text, score_percentage numeric, errors bigint, attempts integer, repetitions integer, navigation_count integer, study_minutes numeric)
```

Propietario: `plataforma_operaciones`. Ejecución: SECURITY DEFINER. ACL EXECUTE backend: sí. Configuración: `search_path=pg_catalog, public, pg_temp`.

### listar_minutos_intentos_estudiante(integer,integer,date,date)

```sql
public.listar_minutos_intentos_estudiante(p_actor_id integer, p_inscripcion_id integer, p_desde date, p_hasta_exclusiva date)
RETURNS TABLE(dia_local date, intentos_entregados bigint, minutos_transcurridos numeric)
```

Propietario: `plataforma_operaciones`. Ejecución: SECURITY DEFINER. ACL EXECUTE backend: sí. Configuración: `search_path=pg_catalog, public, pg_temp`.

### listar_modulos_por_curso(integer,integer)

```sql
public.listar_modulos_por_curso(p_actor_id integer, p_curso_id integer)
RETURNS TABLE(id integer, curso_id integer, nombre text, descripcion text, orden integer, estado character varying, creado_por integer, creado_en timestamp with time zone, actualizado_en timestamp with time zone, total_temas bigint)
```

Propietario: `plataforma_operaciones`. Ejecución: SECURITY DEFINER. ACL EXECUTE backend: sí. Configuración: `search_path=pg_catalog, public, pg_temp`.

### listar_modulos_publicados_estudiante(integer,integer)

```sql
public.listar_modulos_publicados_estudiante(p_actor_id integer, p_curso_id integer)
RETURNS TABLE(id integer, curso_id integer, nombre text, descripcion text, orden integer, estado character varying, actualizado_en timestamp with time zone, total_temas bigint)
```

Propietario: `plataforma_operaciones`. Ejecución: SECURITY DEFINER. ACL EXECUTE backend: sí. Configuración: `search_path=pg_catalog, public, pg_temp`.

### listar_opciones_gestion(integer,integer)

```sql
public.listar_opciones_gestion(p_actor integer, p_pregunta integer)
RETURNS SETOF opciones_respuestas
```

Propietario: `plataforma_operaciones`. Ejecución: SECURITY DEFINER. ACL EXECUTE backend: sí. Configuración: `search_path=pg_catalog, public, pg_temp`.

### listar_preguntas_gestion(integer,integer)

```sql
public.listar_preguntas_gestion(p_actor integer, p_actividad integer)
RETURNS SETOF preguntas
```

Propietario: `plataforma_operaciones`. Ejecución: SECURITY DEFINER. ACL EXECUTE backend: sí. Configuración: `search_path=pg_catalog, public, pg_temp`.

### listar_progreso_estudiante(integer,integer)

```sql
public.listar_progreso_estudiante(p_actor_id integer, p_inscripcion_id integer)
RETURNS TABLE(tema_id integer, modulo_id integer, actividades_publicadas bigint, actividades_calificadas bigint, progreso_porcentaje numeric, completado boolean)
```

Propietario: `plataforma_operaciones`. Ejecución: SECURITY DEFINER. ACL EXECUTE backend: sí. Configuración: `search_path=pg_catalog, public, pg_temp`.

### listar_resultados_estudiante(integer,integer)

```sql
public.listar_resultados_estudiante(p_actor_id integer, p_inscripcion_id integer)
RETURNS TABLE(actividad_id integer, tema_id integer, modulo_id integer, titulo text, finalidad text, intentos_calificados bigint, promedio_porcentaje numeric, nota_academica_porcentaje numeric, ultima_calificacion_en timestamp with time zone)
```

Propietario: `plataforma_operaciones`. Ejecución: SECURITY DEFINER. ACL EXECUTE backend: sí. Configuración: `search_path=pg_catalog, public, pg_temp`.

### listar_temas_por_modulo(integer,integer)

```sql
public.listar_temas_por_modulo(p_actor_id integer, p_modulo_id integer)
RETURNS SETOF temas
```

Propietario: `plataforma_operaciones`. Ejecución: SECURITY DEFINER. ACL EXECUTE backend: sí. Configuración: `search_path=pg_catalog, public, pg_temp`.

### listar_temas_publicados_estudiante(integer,integer)

```sql
public.listar_temas_publicados_estudiante(p_actor_id integer, p_modulo_id integer)
RETURNS TABLE(id integer, modulo_id integer, nombre text, descripcion text, orden integer, estado character varying, actualizado_en timestamp with time zone)
```

Propietario: `plataforma_operaciones`. Ejecución: SECURITY DEFINER. ACL EXECUTE backend: sí. Configuración: `search_path=pg_catalog, public, pg_temp`.

### listar_usuarios_admin(integer,boolean,text,text,integer,integer)

```sql
public.listar_usuarios_admin(p_actor integer, p_activo boolean DEFAULT NULL::boolean, p_rol text DEFAULT NULL::text, p_busqueda text DEFAULT NULL::text, p_limite integer DEFAULT 50, p_desplazamiento integer DEFAULT 0)
RETURNS SETOF usuario_resumen_011
```

Propietario: `plataforma_operaciones`. Ejecución: SECURITY DEFINER. ACL EXECUTE backend: sí. Configuración: `search_path=pg_catalog, public, pg_temp`.

### obtener_actividad_gestion(integer,integer)

```sql
public.obtener_actividad_gestion(p_actor integer, p_actividad integer)
RETURNS actividades
```

Propietario: `plataforma_operaciones`. Ejecución: SECURITY DEFINER. ACL EXECUTE backend: sí. Configuración: `search_path=pg_catalog, public, pg_temp`.

### obtener_cuestionario_estudiante(integer,integer)

```sql
public.obtener_cuestionario_estudiante(p_actor_id integer, p_intento_id integer)
RETURNS TABLE(intento_id integer, actividad_id integer, instrucciones text, vence_en timestamp with time zone, pregunta_id integer, respuesta_id integer, enunciado text, tipo text, orden integer, puntaje_maximo numeric, opciones jsonb, opciones_seleccionadas integer[])
```

Propietario: `plataforma_operaciones`. Ejecución: SECURITY DEFINER. ACL EXECUTE backend: sí. Configuración: `search_path=pg_catalog, public, pg_temp`.

### obtener_curso_admin(integer,integer)

```sql
public.obtener_curso_admin(p_actor_id integer, p_curso_id integer)
RETURNS cursos
```

Propietario: `plataforma_operaciones`. Ejecución: SECURITY DEFINER. ACL EXECUTE backend: sí. Configuración: `search_path=pg_catalog, public, pg_temp`.

### obtener_modulo(integer,integer)

```sql
public.obtener_modulo(p_actor_id integer, p_modulo_id integer)
RETURNS TABLE(id integer, curso_id integer, nombre text, descripcion text, orden integer, estado character varying, creado_por integer, creado_en timestamp with time zone, actualizado_en timestamp with time zone, total_temas bigint)
```

Propietario: `plataforma_operaciones`. Ejecución: SECURITY DEFINER. ACL EXECUTE backend: sí. Configuración: `search_path=pg_catalog, public, pg_temp`.

### obtener_opcion_gestion(integer,integer)

```sql
public.obtener_opcion_gestion(p_actor integer, p_opcion integer)
RETURNS opciones_respuestas
```

Propietario: `plataforma_operaciones`. Ejecución: SECURITY DEFINER. ACL EXECUTE backend: sí. Configuración: `search_path=pg_catalog, public, pg_temp`.

### obtener_pregunta_gestion(integer,integer)

```sql
public.obtener_pregunta_gestion(p_actor integer, p_pregunta integer)
RETURNS preguntas
```

Propietario: `plataforma_operaciones`. Ejecución: SECURITY DEFINER. ACL EXECUTE backend: sí. Configuración: `search_path=pg_catalog, public, pg_temp`.

### obtener_tema(integer,integer)

```sql
public.obtener_tema(p_actor_id integer, p_tema_id integer)
RETURNS temas
```

Propietario: `plataforma_operaciones`. Ejecución: SECURITY DEFINER. ACL EXECUTE backend: sí. Configuración: `search_path=pg_catalog, public, pg_temp`.

### obtener_usuario(integer,integer)

```sql
public.obtener_usuario(p_actor integer, p_usuario integer)
RETURNS usuario_resumen_011
```

Propietario: `plataforma_operaciones`. Ejecución: SECURITY DEFINER. ACL EXECUTE backend: sí. Configuración: `search_path=pg_catalog, public, pg_temp`.

### proteger_actividad_con_intentos()

```sql
public.proteger_actividad_con_intentos()
RETURNS trigger
```

Propietario: `postgres`. Ejecución: SECURITY INVOKER. ACL EXECUTE backend: sí. Configuración: `search_path=pg_catalog, public, pg_temp`.

### proteger_dificultad_actividad()

```sql
public.proteger_dificultad_actividad()
RETURNS trigger
```

Propietario: `postgres`. Ejecución: SECURITY INVOKER. ACL EXECUTE backend: no. Configuración: `search_path=pg_catalog, public, pg_temp`.

### proteger_opciones_actividad()

```sql
public.proteger_opciones_actividad()
RETURNS trigger
```

Propietario: `postgres`. Ejecución: SECURITY INVOKER. ACL EXECUTE backend: sí. Configuración: `search_path=pg_catalog, public, pg_temp`.

### proteger_preguntas_actividad()

```sql
public.proteger_preguntas_actividad()
RETURNS trigger
```

Propietario: `postgres`. Ejecución: SECURITY INVOKER. ACL EXECUTE backend: sí. Configuración: `search_path=pg_catalog, public, pg_temp`.

### publicar_actividad(integer,integer)

```sql
public.publicar_actividad(p_actor integer, p_actividad integer)
RETURNS actividades
```

Propietario: `plataforma_operaciones`. Ejecución: SECURITY DEFINER. ACL EXECUTE backend: sí. Configuración: `search_path=pg_catalog, public, pg_temp`.

### registrar_estudiante(text,text,text,text)

```sql
public.registrar_estudiante(p_nombre text, p_apellido text, p_email text, p_hash text)
RETURNS usuario_resumen_011
```

Propietario: `plataforma_operaciones`. Ejecución: SECURITY DEFINER. ACL EXECUTE backend: sí. Configuración: `search_path=pg_catalog, public, pg_temp`.

### reordenar_opciones(integer,integer,integer[])

```sql
public.reordenar_opciones(p_actor integer, p_padre integer, p_ids integer[])
RETURNS SETOF opciones_respuestas
```

Propietario: `plataforma_operaciones`. Ejecución: SECURITY DEFINER. ACL EXECUTE backend: sí. Configuración: `search_path=pg_catalog, public, pg_temp`.

### reordenar_preguntas(integer,integer,integer[])

```sql
public.reordenar_preguntas(p_actor integer, p_padre integer, p_ids integer[])
RETURNS SETOF preguntas
```

Propietario: `plataforma_operaciones`. Ejecución: SECURITY DEFINER. ACL EXECUTE backend: sí. Configuración: `search_path=pg_catalog, public, pg_temp`.

### validar_administrador_cursos(integer)

```sql
public.validar_administrador_cursos(p_actor_id integer)
RETURNS void
```

Propietario: `plataforma_operaciones`. Ejecución: SECURITY DEFINER. ACL EXECUTE backend: no. Configuración: `search_path=pg_catalog, public, pg_temp`.

### validar_contexto_resultados(integer,integer)

```sql
public.validar_contexto_resultados(p_actor_id integer, p_inscripcion_id integer)
RETURNS integer
```

Propietario: `plataforma_operaciones`. Ejecución: SECURITY DEFINER. ACL EXECUTE backend: no. Configuración: `search_path=pg_catalog, public, pg_temp`.

### validar_curso_actividad()

```sql
public.validar_curso_actividad()
RETURNS trigger
```

Propietario: `postgres`. Ejecución: SECURITY INVOKER. ACL EXECUTE backend: sí. Configuración: `search_path=pg_catalog, public, pg_temp`.

### validar_datos_contenido(text,text,integer,text)

```sql
public.validar_datos_contenido(p_nombre text, p_descripcion text, p_orden integer, p_estado text)
RETURNS void
```

Propietario: `plataforma_operaciones`. Ejecución: SECURITY INVOKER. ACL EXECUTE backend: no. Configuración: `search_path=pg_catalog, public, pg_temp`.

### validar_editor_contenido(integer,integer,boolean)

```sql
public.validar_editor_contenido(p_actor_id integer, p_curso_id integer, p_escritura boolean)
RETURNS void
```

Propietario: `plataforma_operaciones`. Ejecución: SECURITY DEFINER. ACL EXECUTE backend: no. Configuración: `search_path=pg_catalog, public, pg_temp`.

### validar_lectura_estudiante(integer,integer,integer)

```sql
public.validar_lectura_estudiante(p_actor_id integer, p_curso_id integer, p_inscripcion_id integer DEFAULT NULL::integer)
RETURNS void
```

Propietario: `plataforma_operaciones`. Ejecución: SECURITY DEFINER. ACL EXECUTE backend: no. Configuración: `search_path=pg_catalog, public, pg_temp`.

### validar_publicacion_actividad()

```sql
public.validar_publicacion_actividad()
RETURNS trigger
```

Propietario: `postgres`. Ejecución: SECURITY INVOKER. ACL EXECUTE backend: sí. Configuración: `search_path=pg_catalog, public, pg_temp`.

## Flujo de intentos

1. Iniciar intento y obtener el cuestionario dentro de una transacción corta; revertir el inicio si la lectura autorizada falla.
2. Guardar selecciones con actor estudiante, respuesta e INTEGER[] de opciones de esa pregunta.
3. Entregar y calificar en una transacción del mismo cliente. La función histórica calificar_intento no recibe actor: el backend debe comprobar propiedad y no exponer calificación arbitraria.
4. Consultar resultados e interacciones, cerrar la transacción y ejecutar Python fuera de ella.

No mantener una transacción abierta mientras una persona responde o el motor procesa. Los SQLSTATE esperados se documentan en SEGURIDAD_Y_PERMISOS.md.
