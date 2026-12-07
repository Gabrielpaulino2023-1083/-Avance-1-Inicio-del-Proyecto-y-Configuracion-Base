# Diccionario de datos de la BD v1

Referencia obtenida por introspección de una instalación aislada de PostgreSQL 18.6 con las migraciones 001–011, seguridad y catálogo mínimo de esta entrega. No contiene filas de la central. Los tipos y restricciones se toman del catálogo PostgreSQL, no de inferencias sobre el frontend.

17 tablas, 94 funciones propias, 15 triggers y una vista de resultados. Las funciones y sus retornos se documentan en [FIRMAS_SQL.md](FIRMAS_SQL.md).

Las fechas TIMESTAMPTZ se transportan como ISO 8601 con zona; NUMERIC y BIGINT pueden llegar como texto mediante pg. Preservar NULL en resultados sin datos. No usar identificadores de otra instalación.

## actividades

| Columna | Tipo PostgreSQL | Obligatoria | Valor predeterminado / identidad |
|---|---|---|---|
| id | integer | Sí | IDENTITY ALWAYS |
| seccion_id | integer | Sí | — |
| tema_id | integer | Sí | — |
| titulo | text | Sí | — |
| instrucciones | text | Sí | — |
| finalidad | text | Sí | 'PRACTICA'::text |
| metodo_calificacion | text | Sí | 'PROMEDIO'::text |
| max_intentos | integer | No | — |
| duracion_minutos | integer | No | — |
| disponible_desde | timestamp with time zone | Sí | — |
| disponible_hasta | timestamp with time zone | No | — |
| estado | character varying(50) | Sí | 'BORRADOR'::character varying |
| creado_por | integer | Sí | — |
| creado_en | timestamp with time zone | Sí | CURRENT_TIMESTAMP |
| actualizado_en | timestamp with time zone | Sí | CURRENT_TIMESTAMP |
| dificultad | text | No | — |

Restricciones:

- `actividades_duracion_minutos_check`: `CHECK ((duracion_minutos > 0))`.
- `actividades_estado_check`: `CHECK (((estado)::text = ANY ((ARRAY['BORRADOR'::character varying, 'PUBLICADO'::character varying, 'ARCHIVADO'::character varying])::text[])))`.
- `actividades_finalidad_check`: `CHECK ((finalidad = ANY (ARRAY['EVALUACION'::text, 'PRACTICA'::text])))`.
- `actividades_instrucciones_check`: `CHECK ((btrim(instrucciones) <> ''::text))`.
- `actividades_max_intentos_check`: `CHECK ((max_intentos > 0))`.
- `actividades_metodo_calificacion_check`: `CHECK ((metodo_calificacion = 'PROMEDIO'::text))`.
- `actividades_titulo_check`: `CHECK ((btrim(titulo) <> ''::text))`.
- `ck_actividades_dificultad`: `CHECK ((dificultad = ANY (ARRAY['BAJA'::text, 'MEDIA'::text, 'ALTA'::text])))`.
- `ck_actividades_disponibilidad`: `CHECK (((disponible_hasta IS NULL) OR (disponible_hasta > disponible_desde)))`.
- `ck_actividades_fechas`: `CHECK ((actualizado_en >= creado_en))`.
- `actividades_creado_por_fkey`: `FOREIGN KEY (creado_por) REFERENCES usuarios(id) ON DELETE RESTRICT`.
- `actividades_seccion_id_fkey`: `FOREIGN KEY (seccion_id) REFERENCES secciones(id) ON DELETE RESTRICT`.
- `actividades_tema_id_fkey`: `FOREIGN KEY (tema_id) REFERENCES temas(id) ON DELETE RESTRICT`.
- `actividades_actualizado_en_not_null`: `NOT NULL actualizado_en`.
- `actividades_creado_en_not_null`: `NOT NULL creado_en`.
- `actividades_creado_por_not_null`: `NOT NULL creado_por`.
- `actividades_disponible_desde_not_null`: `NOT NULL disponible_desde`.
- `actividades_estado_not_null`: `NOT NULL estado`.
- `actividades_finalidad_not_null`: `NOT NULL finalidad`.
- `actividades_id_not_null`: `NOT NULL id`.
- `actividades_instrucciones_not_null`: `NOT NULL instrucciones`.
- `actividades_metodo_calificacion_not_null`: `NOT NULL metodo_calificacion`.
- `actividades_seccion_id_not_null`: `NOT NULL seccion_id`.
- `actividades_tema_id_not_null`: `NOT NULL tema_id`.
- `actividades_titulo_not_null`: `NOT NULL titulo`.
- `actividades_pkey`: `PRIMARY KEY (id)`.

Índices:

- `actividades_pkey`: `CREATE UNIQUE INDEX actividades_pkey ON public.actividades USING btree (id)`.

## curso_editores

| Columna | Tipo PostgreSQL | Obligatoria | Valor predeterminado / identidad |
|---|---|---|---|
| id | integer | Sí | IDENTITY ALWAYS |
| curso_id | integer | Sí | — |
| usuario_id | integer | Sí | — |
| activo | boolean | Sí | true |
| asignado_por | integer | Sí | — |
| asignado_en | timestamp with time zone | Sí | CURRENT_TIMESTAMP |

Restricciones:

- `curso_editores_asignado_por_fkey`: `FOREIGN KEY (asignado_por) REFERENCES usuarios(id) ON DELETE RESTRICT`.
- `curso_editores_curso_id_fkey`: `FOREIGN KEY (curso_id) REFERENCES cursos(id) ON DELETE RESTRICT`.
- `curso_editores_usuario_id_fkey`: `FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE RESTRICT`.
- `curso_editores_activo_not_null`: `NOT NULL activo`.
- `curso_editores_asignado_en_not_null`: `NOT NULL asignado_en`.
- `curso_editores_asignado_por_not_null`: `NOT NULL asignado_por`.
- `curso_editores_curso_id_not_null`: `NOT NULL curso_id`.
- `curso_editores_id_not_null`: `NOT NULL id`.
- `curso_editores_usuario_id_not_null`: `NOT NULL usuario_id`.
- `curso_editores_pkey`: `PRIMARY KEY (id)`.
- `curso_editores_curso_id_usuario_id_key`: `UNIQUE (curso_id, usuario_id)`.

Índices:

- `curso_editores_curso_id_usuario_id_key`: `CREATE UNIQUE INDEX curso_editores_curso_id_usuario_id_key ON public.curso_editores USING btree (curso_id, usuario_id)`.
- `curso_editores_pkey`: `CREATE UNIQUE INDEX curso_editores_pkey ON public.curso_editores USING btree (id)`.

## cursos

| Columna | Tipo PostgreSQL | Obligatoria | Valor predeterminado / identidad |
|---|---|---|---|
| id | integer | Sí | IDENTITY ALWAYS |
| codigo | text | Sí | — |
| nombre | text | Sí | — |
| descripcion | text | Sí | — |
| estado | character varying(50) | Sí | 'BORRADOR'::character varying |
| creado_por | integer | Sí | — |
| creado_en | timestamp with time zone | Sí | CURRENT_TIMESTAMP |
| actualizado_en | timestamp with time zone | Sí | CURRENT_TIMESTAMP |

Restricciones:

- `cursos_check`: `CHECK ((actualizado_en >= creado_en))`.
- `cursos_codigo_check`: `CHECK ((btrim(codigo) <> ''::text))`.
- `cursos_descripcion_check`: `CHECK ((btrim(descripcion) <> ''::text))`.
- `cursos_estado_check`: `CHECK (((estado)::text = ANY ((ARRAY['BORRADOR'::character varying, 'ACTIVO'::character varying, 'ARCHIVADO'::character varying])::text[])))`.
- `cursos_nombre_check`: `CHECK ((btrim(nombre) <> ''::text))`.
- `cursos_creado_por_fkey`: `FOREIGN KEY (creado_por) REFERENCES usuarios(id) ON DELETE RESTRICT`.
- `cursos_actualizado_en_not_null`: `NOT NULL actualizado_en`.
- `cursos_codigo_not_null`: `NOT NULL codigo`.
- `cursos_creado_en_not_null`: `NOT NULL creado_en`.
- `cursos_creado_por_not_null`: `NOT NULL creado_por`.
- `cursos_descripcion_not_null`: `NOT NULL descripcion`.
- `cursos_estado_not_null`: `NOT NULL estado`.
- `cursos_id_not_null`: `NOT NULL id`.
- `cursos_nombre_not_null`: `NOT NULL nombre`.
- `cursos_pkey`: `PRIMARY KEY (id)`.
- `cursos_codigo_key`: `UNIQUE (codigo)`.

Índices:

- `cursos_codigo_key`: `CREATE UNIQUE INDEX cursos_codigo_key ON public.cursos USING btree (codigo)`.
- `cursos_pkey`: `CREATE UNIQUE INDEX cursos_pkey ON public.cursos USING btree (id)`.

## ediciones_curso

| Columna | Tipo PostgreSQL | Obligatoria | Valor predeterminado / identidad |
|---|---|---|---|
| id | integer | Sí | IDENTITY ALWAYS |
| curso_id | integer | Sí | — |
| codigo | text | Sí | — |
| nombre | text | Sí | — |
| fecha_inicio | timestamp with time zone | Sí | — |
| fecha_fin | timestamp with time zone | Sí | — |
| inscripcion_desde | timestamp with time zone | No | — |
| inscripcion_hasta | timestamp with time zone | No | — |
| estado | character varying(50) | Sí | 'PLANIFICADA'::character varying |
| creado_por | integer | Sí | — |
| creado_en | timestamp with time zone | Sí | CURRENT_TIMESTAMP |

Restricciones:

- `ck_ediciones_fechas_obligatorias`: `CHECK ((((estado)::text = ANY ((ARRAY['PLANIFICADA'::character varying, 'CANCELADA'::character varying])::text[])) OR ((inscripcion_desde IS NOT NULL) AND (inscripcion_hasta IS NOT NULL))))`.
- `ck_ediciones_ventana_inscripcion`: `CHECK ((((inscripcion_desde IS NULL) AND (inscripcion_hasta IS NULL)) OR ((inscripcion_desde IS NOT NULL) AND (inscripcion_hasta IS NOT NULL) AND (inscripcion_hasta >= inscripcion_desde) AND (inscripcion_hasta <= fecha_fin))))`.
- `ediciones_curso_check`: `CHECK ((fecha_fin >= fecha_inicio))`.
- `ediciones_curso_codigo_check`: `CHECK ((btrim(codigo) <> ''::text))`.
- `ediciones_curso_estado_check`: `CHECK (((estado)::text = ANY ((ARRAY['PLANIFICADA'::character varying, 'ABIERTA'::character varying, 'EN_CURSO'::character varying, 'FINALIZADA'::character varying, 'CANCELADA'::character varying])::text[])))`.
- `ediciones_curso_nombre_check`: `CHECK ((btrim(nombre) <> ''::text))`.
- `ediciones_curso_creado_por_fkey`: `FOREIGN KEY (creado_por) REFERENCES usuarios(id) ON DELETE RESTRICT`.
- `ediciones_curso_curso_id_fkey`: `FOREIGN KEY (curso_id) REFERENCES cursos(id) ON DELETE RESTRICT`.
- `ediciones_curso_codigo_not_null`: `NOT NULL codigo`.
- `ediciones_curso_creado_en_not_null`: `NOT NULL creado_en`.
- `ediciones_curso_creado_por_not_null`: `NOT NULL creado_por`.
- `ediciones_curso_curso_id_not_null`: `NOT NULL curso_id`.
- `ediciones_curso_estado_not_null`: `NOT NULL estado`.
- `ediciones_curso_fecha_fin_not_null`: `NOT NULL fecha_fin`.
- `ediciones_curso_fecha_inicio_not_null`: `NOT NULL fecha_inicio`.
- `ediciones_curso_id_not_null`: `NOT NULL id`.
- `ediciones_curso_nombre_not_null`: `NOT NULL nombre`.
- `ediciones_curso_pkey`: `PRIMARY KEY (id)`.
- `ediciones_curso_curso_id_codigo_key`: `UNIQUE (curso_id, codigo)`.

Índices:

- `ediciones_curso_curso_id_codigo_key`: `CREATE UNIQUE INDEX ediciones_curso_curso_id_codigo_key ON public.ediciones_curso USING btree (curso_id, codigo)`.
- `ediciones_curso_pkey`: `CREATE UNIQUE INDEX ediciones_curso_pkey ON public.ediciones_curso USING btree (id)`.

## inscripciones

| Columna | Tipo PostgreSQL | Obligatoria | Valor predeterminado / identidad |
|---|---|---|---|
| id | integer | Sí | IDENTITY ALWAYS |
| estudiante_id | integer | Sí | — |
| edicion_id | integer | Sí | — |
| seccion_id | integer | Sí | — |
| estado | character varying(50) | Sí | 'ACTIVA'::character varying |
| origen | character varying(50) | Sí | — |
| registrado_por | integer | Sí | — |
| inscrito_en | timestamp with time zone | Sí | CURRENT_TIMESTAMP |
| cerrado_en | timestamp with time zone | No | — |

Restricciones:

- `ck_inscripciones_cierre`: `CHECK (((((estado)::text = 'ACTIVA'::text) AND (cerrado_en IS NULL)) OR (((estado)::text <> 'ACTIVA'::text) AND (cerrado_en IS NOT NULL) AND (cerrado_en >= inscrito_en))))`.
- `ck_inscripciones_origen`: `CHECK ((((origen)::text <> 'AUTONOMA'::text) OR (registrado_por = estudiante_id)))`.
- `inscripciones_estado_check`: `CHECK (((estado)::text = ANY ((ARRAY['ACTIVA'::character varying, 'RETIRADA'::character varying, 'COMPLETADA'::character varying, 'CANCELADA'::character varying])::text[])))`.
- `inscripciones_origen_check`: `CHECK (((origen)::text = ANY ((ARRAY['AUTONOMA'::character varying, 'ADMINISTRATIVA'::character varying])::text[])))`.
- `fk_inscripciones_seccion_edicion`: `FOREIGN KEY (seccion_id, edicion_id) REFERENCES secciones(id, edicion_id) ON DELETE RESTRICT`.
- `inscripciones_edicion_id_fkey`: `FOREIGN KEY (edicion_id) REFERENCES ediciones_curso(id) ON DELETE RESTRICT`.
- `inscripciones_estudiante_id_fkey`: `FOREIGN KEY (estudiante_id) REFERENCES usuarios(id) ON DELETE RESTRICT`.
- `inscripciones_registrado_por_fkey`: `FOREIGN KEY (registrado_por) REFERENCES usuarios(id) ON DELETE RESTRICT`.
- `inscripciones_edicion_id_not_null`: `NOT NULL edicion_id`.
- `inscripciones_estado_not_null`: `NOT NULL estado`.
- `inscripciones_estudiante_id_not_null`: `NOT NULL estudiante_id`.
- `inscripciones_id_not_null`: `NOT NULL id`.
- `inscripciones_inscrito_en_not_null`: `NOT NULL inscrito_en`.
- `inscripciones_origen_not_null`: `NOT NULL origen`.
- `inscripciones_registrado_por_not_null`: `NOT NULL registrado_por`.
- `inscripciones_seccion_id_not_null`: `NOT NULL seccion_id`.
- `inscripciones_pkey`: `PRIMARY KEY (id)`.
- `inscripciones_estudiante_id_edicion_id_key`: `UNIQUE (estudiante_id, edicion_id)`.

Índices:

- `inscripciones_estudiante_id_edicion_id_key`: `CREATE UNIQUE INDEX inscripciones_estudiante_id_edicion_id_key ON public.inscripciones USING btree (estudiante_id, edicion_id)`.
- `inscripciones_pkey`: `CREATE UNIQUE INDEX inscripciones_pkey ON public.inscripciones USING btree (id)`.

## intentos

| Columna | Tipo PostgreSQL | Obligatoria | Valor predeterminado / identidad |
|---|---|---|---|
| id | integer | Sí | IDENTITY ALWAYS |
| actividad_id | integer | Sí | — |
| inscripcion_id | integer | Sí | — |
| numero_intento | integer | Sí | — |
| estado | text | Sí | 'EN_CURSO'::text |
| iniciado_en | timestamp with time zone | Sí | CURRENT_TIMESTAMP |
| vence_en | timestamp with time zone | No | — |
| entregado_en | timestamp with time zone | No | — |
| motivo_entrega | text | No | — |
| calificado_en | timestamp with time zone | No | — |
| puntaje_obtenido | numeric(10,2) | No | — |
| puntaje_maximo | numeric(10,2) | Sí | — |

Restricciones:

- `ck_intentos_calificacion_fecha`: `CHECK (((calificado_en IS NULL) OR ((entregado_en IS NOT NULL) AND (calificado_en >= entregado_en))))`.
- `ck_intentos_entrega_fecha`: `CHECK (((entregado_en IS NULL) OR (entregado_en >= iniciado_en)))`.
- `ck_intentos_entrega_vencimiento`: `CHECK (((motivo_entrega IS DISTINCT FROM 'VENCIMIENTO'::text) OR ((vence_en IS NOT NULL) AND (entregado_en IS NOT NULL) AND (entregado_en >= vence_en))))`.
- `ck_intentos_estado_datos`: `CHECK ((((estado = 'EN_CURSO'::text) AND (entregado_en IS NULL) AND (motivo_entrega IS NULL) AND (calificado_en IS NULL) AND (puntaje_obtenido IS NULL)) OR ((estado = 'ENTREGADO'::text) AND (entregado_en IS NOT NULL) AND (motivo_entrega IS NOT NULL) AND (calificado_en IS NULL) AND (puntaje_obtenido IS NULL)) OR ((estado = 'CALIFICADO'::text) AND (entregado_en IS NOT NULL) AND (motivo_entrega IS NOT NULL) AND (calificado_en IS NOT NULL) AND (puntaje_obtenido IS NOT NULL))))`.
- `ck_intentos_puntaje`: `CHECK ((puntaje_obtenido <= puntaje_maximo))`.
- `ck_intentos_vencimiento`: `CHECK (((vence_en IS NULL) OR (vence_en >= iniciado_en)))`.
- `intentos_estado_check`: `CHECK ((estado = ANY (ARRAY['EN_CURSO'::text, 'ENTREGADO'::text, 'CALIFICADO'::text])))`.
- `intentos_motivo_entrega_check`: `CHECK ((motivo_entrega = ANY (ARRAY['MANUAL'::text, 'VENCIMIENTO'::text])))`.
- `intentos_numero_intento_check`: `CHECK ((numero_intento > 0))`.
- `intentos_puntaje_maximo_check`: `CHECK (((puntaje_maximo > (0)::numeric) AND (puntaje_maximo <> 'NaN'::numeric)))`.
- `intentos_puntaje_obtenido_check`: `CHECK (((puntaje_obtenido >= (0)::numeric) AND (puntaje_obtenido <> 'NaN'::numeric)))`.
- `intentos_actividad_id_fkey`: `FOREIGN KEY (actividad_id) REFERENCES actividades(id) ON DELETE RESTRICT`.
- `intentos_inscripcion_id_fkey`: `FOREIGN KEY (inscripcion_id) REFERENCES inscripciones(id) ON DELETE RESTRICT`.
- `intentos_actividad_id_not_null`: `NOT NULL actividad_id`.
- `intentos_estado_not_null`: `NOT NULL estado`.
- `intentos_id_not_null`: `NOT NULL id`.
- `intentos_iniciado_en_not_null`: `NOT NULL iniciado_en`.
- `intentos_inscripcion_id_not_null`: `NOT NULL inscripcion_id`.
- `intentos_numero_intento_not_null`: `NOT NULL numero_intento`.
- `intentos_puntaje_maximo_not_null`: `NOT NULL puntaje_maximo`.
- `intentos_pkey`: `PRIMARY KEY (id)`.
- `uq_intentos_actividad_inscripcion_numero`: `UNIQUE (actividad_id, inscripcion_id, numero_intento)`.
- `uq_intentos_id_actividad`: `UNIQUE (id, actividad_id)`.

Índices:

- `intentos_pkey`: `CREATE UNIQUE INDEX intentos_pkey ON public.intentos USING btree (id)`.
- `uq_intentos_actividad_inscripcion_numero`: `CREATE UNIQUE INDEX uq_intentos_actividad_inscripcion_numero ON public.intentos USING btree (actividad_id, inscripcion_id, numero_intento)`.
- `uq_intentos_id_actividad`: `CREATE UNIQUE INDEX uq_intentos_id_actividad ON public.intentos USING btree (id, actividad_id)`.
- `uq_intentos_uno_en_curso`: `CREATE UNIQUE INDEX uq_intentos_uno_en_curso ON public.intentos USING btree (actividad_id, inscripcion_id) WHERE (estado = 'EN_CURSO'::text)`.

## modulos

| Columna | Tipo PostgreSQL | Obligatoria | Valor predeterminado / identidad |
|---|---|---|---|
| id | integer | Sí | IDENTITY ALWAYS |
| curso_id | integer | Sí | — |
| nombre | text | Sí | — |
| descripcion | text | Sí | — |
| orden | integer | Sí | — |
| estado | character varying(50) | Sí | 'BORRADOR'::character varying |
| creado_por | integer | Sí | — |
| creado_en | timestamp with time zone | Sí | CURRENT_TIMESTAMP |
| actualizado_en | timestamp with time zone | Sí | CURRENT_TIMESTAMP |

Restricciones:

- `ck_modulos_fechas`: `CHECK ((actualizado_en >= creado_en))`.
- `modulos_descripcion_check`: `CHECK ((btrim(descripcion) <> ''::text))`.
- `modulos_estado_check`: `CHECK (((estado)::text = ANY ((ARRAY['BORRADOR'::character varying, 'PUBLICADO'::character varying, 'ARCHIVADO'::character varying])::text[])))`.
- `modulos_nombre_check`: `CHECK ((btrim(nombre) <> ''::text))`.
- `modulos_orden_check`: `CHECK ((orden > 0))`.
- `modulos_creado_por_fkey`: `FOREIGN KEY (creado_por) REFERENCES usuarios(id) ON DELETE RESTRICT`.
- `modulos_curso_id_fkey`: `FOREIGN KEY (curso_id) REFERENCES cursos(id) ON DELETE RESTRICT`.
- `modulos_actualizado_en_not_null`: `NOT NULL actualizado_en`.
- `modulos_creado_en_not_null`: `NOT NULL creado_en`.
- `modulos_creado_por_not_null`: `NOT NULL creado_por`.
- `modulos_curso_id_not_null`: `NOT NULL curso_id`.
- `modulos_descripcion_not_null`: `NOT NULL descripcion`.
- `modulos_estado_not_null`: `NOT NULL estado`.
- `modulos_id_not_null`: `NOT NULL id`.
- `modulos_nombre_not_null`: `NOT NULL nombre`.
- `modulos_orden_not_null`: `NOT NULL orden`.
- `modulos_pkey`: `PRIMARY KEY (id)`.
- `uq_modulos_curso_orden`: `UNIQUE (curso_id, orden)`.

Índices:

- `modulos_pkey`: `CREATE UNIQUE INDEX modulos_pkey ON public.modulos USING btree (id)`.
- `uq_modulos_curso_orden`: `CREATE UNIQUE INDEX uq_modulos_curso_orden ON public.modulos USING btree (curso_id, orden)`.

## opciones_respuestas

| Columna | Tipo PostgreSQL | Obligatoria | Valor predeterminado / identidad |
|---|---|---|---|
| id | integer | Sí | IDENTITY ALWAYS |
| pregunta_id | integer | Sí | — |
| texto | text | Sí | — |
| orden | integer | Sí | — |
| es_correcta | boolean | Sí | false |

Restricciones:

- `opciones_respuestas_orden_check`: `CHECK ((orden > 0))`.
- `opciones_respuestas_texto_check`: `CHECK ((btrim(texto) <> ''::text))`.
- `opciones_respuestas_pregunta_id_fkey`: `FOREIGN KEY (pregunta_id) REFERENCES preguntas(id) ON DELETE RESTRICT`.
- `opciones_respuestas_es_correcta_not_null`: `NOT NULL es_correcta`.
- `opciones_respuestas_id_not_null`: `NOT NULL id`.
- `opciones_respuestas_orden_not_null`: `NOT NULL orden`.
- `opciones_respuestas_pregunta_id_not_null`: `NOT NULL pregunta_id`.
- `opciones_respuestas_texto_not_null`: `NOT NULL texto`.
- `opciones_respuestas_pkey`: `PRIMARY KEY (id)`.
- `uq_opciones_id_pregunta`: `UNIQUE (id, pregunta_id)`.
- `uq_opciones_pregunta_orden`: `UNIQUE (pregunta_id, orden)`.

Índices:

- `opciones_respuestas_pkey`: `CREATE UNIQUE INDEX opciones_respuestas_pkey ON public.opciones_respuestas USING btree (id)`.
- `uq_opciones_id_pregunta`: `CREATE UNIQUE INDEX uq_opciones_id_pregunta ON public.opciones_respuestas USING btree (id, pregunta_id)`.
- `uq_opciones_pregunta_orden`: `CREATE UNIQUE INDEX uq_opciones_pregunta_orden ON public.opciones_respuestas USING btree (pregunta_id, orden)`.

## preguntas

| Columna | Tipo PostgreSQL | Obligatoria | Valor predeterminado / identidad |
|---|---|---|---|
| id | integer | Sí | IDENTITY ALWAYS |
| actividad_id | integer | Sí | — |
| enunciado | text | Sí | — |
| tipo | text | Sí | 'SELECCION_UNICA'::text |
| orden | integer | Sí | — |
| puntaje_maximo | numeric(10,2) | Sí | — |
| explicacion | text | No | — |

Restricciones:

- `preguntas_enunciado_check`: `CHECK ((btrim(enunciado) <> ''::text))`.
- `preguntas_explicacion_check`: `CHECK ((btrim(explicacion) <> ''::text))`.
- `preguntas_orden_check`: `CHECK ((orden > 0))`.
- `preguntas_puntaje_maximo_check`: `CHECK (((puntaje_maximo > (0)::numeric) AND (puntaje_maximo <> 'NaN'::numeric)))`.
- `preguntas_tipo_check`: `CHECK ((tipo = ANY (ARRAY['SELECCION_UNICA'::text, 'SELECCION_MULTIPLE'::text])))`.
- `preguntas_actividad_id_fkey`: `FOREIGN KEY (actividad_id) REFERENCES actividades(id) ON DELETE RESTRICT`.
- `preguntas_actividad_id_not_null`: `NOT NULL actividad_id`.
- `preguntas_enunciado_not_null`: `NOT NULL enunciado`.
- `preguntas_id_not_null`: `NOT NULL id`.
- `preguntas_orden_not_null`: `NOT NULL orden`.
- `preguntas_puntaje_maximo_not_null`: `NOT NULL puntaje_maximo`.
- `preguntas_tipo_not_null`: `NOT NULL tipo`.
- `preguntas_pkey`: `PRIMARY KEY (id)`.
- `uq_preguntas_actividad_orden`: `UNIQUE (actividad_id, orden)`.
- `uq_preguntas_id_actividad`: `UNIQUE (id, actividad_id)`.

Índices:

- `preguntas_pkey`: `CREATE UNIQUE INDEX preguntas_pkey ON public.preguntas USING btree (id)`.
- `uq_preguntas_actividad_orden`: `CREATE UNIQUE INDEX uq_preguntas_actividad_orden ON public.preguntas USING btree (actividad_id, orden)`.
- `uq_preguntas_id_actividad`: `CREATE UNIQUE INDEX uq_preguntas_id_actividad ON public.preguntas USING btree (id, actividad_id)`.

## respuesta_opciones

| Columna | Tipo PostgreSQL | Obligatoria | Valor predeterminado / identidad |
|---|---|---|---|
| respuesta_id | integer | Sí | — |
| pregunta_id | integer | Sí | — |
| opcion_id | integer | Sí | — |

Restricciones:

- `fk_respuesta_opciones_opcion`: `FOREIGN KEY (opcion_id, pregunta_id) REFERENCES opciones_respuestas(id, pregunta_id) ON DELETE RESTRICT`.
- `fk_respuesta_opciones_respuesta`: `FOREIGN KEY (respuesta_id, pregunta_id) REFERENCES respuestas(id, pregunta_id) ON DELETE RESTRICT`.
- `respuesta_opciones_opcion_id_not_null`: `NOT NULL opcion_id`.
- `respuesta_opciones_pregunta_id_not_null`: `NOT NULL pregunta_id`.
- `respuesta_opciones_respuesta_id_not_null`: `NOT NULL respuesta_id`.
- `pk_respuesta_opciones`: `PRIMARY KEY (respuesta_id, opcion_id)`.

Índices:

- `pk_respuesta_opciones`: `CREATE UNIQUE INDEX pk_respuesta_opciones ON public.respuesta_opciones USING btree (respuesta_id, opcion_id)`.

## respuestas

| Columna | Tipo PostgreSQL | Obligatoria | Valor predeterminado / identidad |
|---|---|---|---|
| id | integer | Sí | IDENTITY ALWAYS |
| intento_id | integer | Sí | — |
| pregunta_id | integer | Sí | — |
| actividad_id | integer | Sí | — |
| creado_en | timestamp with time zone | Sí | CURRENT_TIMESTAMP |
| actualizado_en | timestamp with time zone | Sí | CURRENT_TIMESTAMP |
| calificado_en | timestamp with time zone | No | — |
| puntaje_obtenido | numeric(10,2) | No | — |

Restricciones:

- `ck_respuestas_calificacion`: `CHECK ((((calificado_en IS NULL) AND (puntaje_obtenido IS NULL)) OR ((calificado_en IS NOT NULL) AND (puntaje_obtenido IS NOT NULL) AND (calificado_en >= creado_en))))`.
- `ck_respuestas_fechas`: `CHECK ((actualizado_en >= creado_en))`.
- `respuestas_puntaje_obtenido_check`: `CHECK (((puntaje_obtenido >= (0)::numeric) AND (puntaje_obtenido <> 'NaN'::numeric)))`.
- `fk_respuestas_intento_actividad`: `FOREIGN KEY (intento_id, actividad_id) REFERENCES intentos(id, actividad_id) ON DELETE RESTRICT`.
- `fk_respuestas_pregunta_actividad`: `FOREIGN KEY (pregunta_id, actividad_id) REFERENCES preguntas(id, actividad_id) ON DELETE RESTRICT`.
- `respuestas_actividad_id_not_null`: `NOT NULL actividad_id`.
- `respuestas_actualizado_en_not_null`: `NOT NULL actualizado_en`.
- `respuestas_creado_en_not_null`: `NOT NULL creado_en`.
- `respuestas_id_not_null`: `NOT NULL id`.
- `respuestas_intento_id_not_null`: `NOT NULL intento_id`.
- `respuestas_pregunta_id_not_null`: `NOT NULL pregunta_id`.
- `respuestas_pkey`: `PRIMARY KEY (id)`.
- `uq_respuestas_id_pregunta`: `UNIQUE (id, pregunta_id)`.
- `uq_respuestas_intento_pregunta`: `UNIQUE (intento_id, pregunta_id)`.

Índices:

- `respuestas_pkey`: `CREATE UNIQUE INDEX respuestas_pkey ON public.respuestas USING btree (id)`.
- `uq_respuestas_id_pregunta`: `CREATE UNIQUE INDEX uq_respuestas_id_pregunta ON public.respuestas USING btree (id, pregunta_id)`.
- `uq_respuestas_intento_pregunta`: `CREATE UNIQUE INDEX uq_respuestas_intento_pregunta ON public.respuestas USING btree (intento_id, pregunta_id)`.

## roles

| Columna | Tipo PostgreSQL | Obligatoria | Valor predeterminado / identidad |
|---|---|---|---|
| id | integer | Sí | IDENTITY ALWAYS |
| codigo | character varying(50) | Sí | — |
| nombre | character varying(50) | Sí | — |

Restricciones:

- `roles_codigo_check`: `CHECK (((codigo)::text = ANY ((ARRAY['ESTUDIANTE'::character varying, 'DOCENTE'::character varying, 'ADMINISTRADOR'::character varying])::text[])))`.
- `roles_nombre_check`: `CHECK ((btrim((nombre)::text) <> ''::text))`.
- `roles_codigo_not_null`: `NOT NULL codigo`.
- `roles_id_not_null`: `NOT NULL id`.
- `roles_nombre_not_null`: `NOT NULL nombre`.
- `roles_pkey`: `PRIMARY KEY (id)`.
- `roles_codigo_key`: `UNIQUE (codigo)`.

Índices:

- `roles_codigo_key`: `CREATE UNIQUE INDEX roles_codigo_key ON public.roles USING btree (codigo)`.
- `roles_pkey`: `CREATE UNIQUE INDEX roles_pkey ON public.roles USING btree (id)`.

## seccion_docentes

| Columna | Tipo PostgreSQL | Obligatoria | Valor predeterminado / identidad |
|---|---|---|---|
| id | integer | Sí | IDENTITY ALWAYS |
| seccion_id | integer | Sí | — |
| usuario_id | integer | Sí | — |
| activo | boolean | Sí | true |
| asignado_por | integer | Sí | — |
| asignado_en | timestamp with time zone | Sí | CURRENT_TIMESTAMP |

Restricciones:

- `seccion_docentes_asignado_por_fkey`: `FOREIGN KEY (asignado_por) REFERENCES usuarios(id) ON DELETE RESTRICT`.
- `seccion_docentes_seccion_id_fkey`: `FOREIGN KEY (seccion_id) REFERENCES secciones(id) ON DELETE RESTRICT`.
- `seccion_docentes_usuario_id_fkey`: `FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE RESTRICT`.
- `seccion_docentes_activo_not_null`: `NOT NULL activo`.
- `seccion_docentes_asignado_en_not_null`: `NOT NULL asignado_en`.
- `seccion_docentes_asignado_por_not_null`: `NOT NULL asignado_por`.
- `seccion_docentes_id_not_null`: `NOT NULL id`.
- `seccion_docentes_seccion_id_not_null`: `NOT NULL seccion_id`.
- `seccion_docentes_usuario_id_not_null`: `NOT NULL usuario_id`.
- `seccion_docentes_pkey`: `PRIMARY KEY (id)`.
- `seccion_docentes_seccion_id_usuario_id_key`: `UNIQUE (seccion_id, usuario_id)`.

Índices:

- `seccion_docentes_pkey`: `CREATE UNIQUE INDEX seccion_docentes_pkey ON public.seccion_docentes USING btree (id)`.
- `seccion_docentes_seccion_id_usuario_id_key`: `CREATE UNIQUE INDEX seccion_docentes_seccion_id_usuario_id_key ON public.seccion_docentes USING btree (seccion_id, usuario_id)`.

## secciones

| Columna | Tipo PostgreSQL | Obligatoria | Valor predeterminado / identidad |
|---|---|---|---|
| id | integer | Sí | IDENTITY ALWAYS |
| edicion_id | integer | Sí | — |
| codigo | text | Sí | — |
| cupo_maximo | integer | Sí | — |
| estado | character varying(50) | Sí | 'CERRADA'::character varying |
| creado_por | integer | Sí | — |
| creado_en | timestamp with time zone | Sí | CURRENT_TIMESTAMP |

Restricciones:

- `secciones_codigo_check`: `CHECK ((btrim(codigo) <> ''::text))`.
- `secciones_cupo_maximo_check`: `CHECK ((cupo_maximo > 0))`.
- `secciones_estado_check`: `CHECK (((estado)::text = ANY ((ARRAY['ABIERTA'::character varying, 'CERRADA'::character varying, 'CANCELADA'::character varying])::text[])))`.
- `secciones_creado_por_fkey`: `FOREIGN KEY (creado_por) REFERENCES usuarios(id) ON DELETE RESTRICT`.
- `secciones_edicion_id_fkey`: `FOREIGN KEY (edicion_id) REFERENCES ediciones_curso(id) ON DELETE RESTRICT`.
- `secciones_codigo_not_null`: `NOT NULL codigo`.
- `secciones_creado_en_not_null`: `NOT NULL creado_en`.
- `secciones_creado_por_not_null`: `NOT NULL creado_por`.
- `secciones_cupo_maximo_not_null`: `NOT NULL cupo_maximo`.
- `secciones_edicion_id_not_null`: `NOT NULL edicion_id`.
- `secciones_estado_not_null`: `NOT NULL estado`.
- `secciones_id_not_null`: `NOT NULL id`.
- `secciones_pkey`: `PRIMARY KEY (id)`.
- `secciones_edicion_id_codigo_key`: `UNIQUE (edicion_id, codigo)`.
- `secciones_id_edicion_id_key`: `UNIQUE (id, edicion_id)`.

Índices:

- `secciones_edicion_id_codigo_key`: `CREATE UNIQUE INDEX secciones_edicion_id_codigo_key ON public.secciones USING btree (edicion_id, codigo)`.
- `secciones_id_edicion_id_key`: `CREATE UNIQUE INDEX secciones_id_edicion_id_key ON public.secciones USING btree (id, edicion_id)`.
- `secciones_pkey`: `CREATE UNIQUE INDEX secciones_pkey ON public.secciones USING btree (id)`.

## temas

| Columna | Tipo PostgreSQL | Obligatoria | Valor predeterminado / identidad |
|---|---|---|---|
| id | integer | Sí | IDENTITY ALWAYS |
| modulo_id | integer | Sí | — |
| nombre | text | Sí | — |
| descripcion | text | Sí | — |
| orden | integer | Sí | — |
| estado | character varying(50) | Sí | 'BORRADOR'::character varying |
| creado_por | integer | Sí | — |
| creado_en | timestamp with time zone | Sí | CURRENT_TIMESTAMP |
| actualizado_en | timestamp with time zone | Sí | CURRENT_TIMESTAMP |

Restricciones:

- `ck_temas_fechas`: `CHECK ((actualizado_en >= creado_en))`.
- `temas_descripcion_check`: `CHECK ((btrim(descripcion) <> ''::text))`.
- `temas_estado_check`: `CHECK (((estado)::text = ANY ((ARRAY['BORRADOR'::character varying, 'PUBLICADO'::character varying, 'ARCHIVADO'::character varying])::text[])))`.
- `temas_nombre_check`: `CHECK ((btrim(nombre) <> ''::text))`.
- `temas_orden_check`: `CHECK ((orden > 0))`.
- `temas_creado_por_fkey`: `FOREIGN KEY (creado_por) REFERENCES usuarios(id) ON DELETE RESTRICT`.
- `temas_modulo_id_fkey`: `FOREIGN KEY (modulo_id) REFERENCES modulos(id) ON DELETE RESTRICT`.
- `temas_actualizado_en_not_null`: `NOT NULL actualizado_en`.
- `temas_creado_en_not_null`: `NOT NULL creado_en`.
- `temas_creado_por_not_null`: `NOT NULL creado_por`.
- `temas_descripcion_not_null`: `NOT NULL descripcion`.
- `temas_estado_not_null`: `NOT NULL estado`.
- `temas_id_not_null`: `NOT NULL id`.
- `temas_modulo_id_not_null`: `NOT NULL modulo_id`.
- `temas_nombre_not_null`: `NOT NULL nombre`.
- `temas_orden_not_null`: `NOT NULL orden`.
- `temas_pkey`: `PRIMARY KEY (id)`.
- `uq_temas_modulo_orden`: `UNIQUE (modulo_id, orden)`.

Índices:

- `temas_pkey`: `CREATE UNIQUE INDEX temas_pkey ON public.temas USING btree (id)`.
- `uq_temas_modulo_orden`: `CREATE UNIQUE INDEX uq_temas_modulo_orden ON public.temas USING btree (modulo_id, orden)`.

## usuario_roles

| Columna | Tipo PostgreSQL | Obligatoria | Valor predeterminado / identidad |
|---|---|---|---|
| id | integer | Sí | IDENTITY ALWAYS |
| usuario_id | integer | Sí | — |
| rol_id | integer | Sí | — |
| activo | boolean | Sí | true |
| asignado_por | integer | Sí | — |
| asignado_en | timestamp with time zone | Sí | CURRENT_TIMESTAMP |
| desactivado_en | timestamp with time zone | No | — |

Restricciones:

- `ck_usuario_roles_desactivacion`: `CHECK ((((activo = true) AND (desactivado_en IS NULL)) OR ((activo = false) AND (desactivado_en IS NOT NULL) AND (desactivado_en >= asignado_en))))`.
- `usuario_roles_asignado_por_fkey`: `FOREIGN KEY (asignado_por) REFERENCES usuarios(id) ON DELETE RESTRICT`.
- `usuario_roles_rol_id_fkey`: `FOREIGN KEY (rol_id) REFERENCES roles(id) ON DELETE RESTRICT`.
- `usuario_roles_usuario_id_fkey`: `FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE RESTRICT`.
- `usuario_roles_activo_not_null`: `NOT NULL activo`.
- `usuario_roles_asignado_en_not_null`: `NOT NULL asignado_en`.
- `usuario_roles_asignado_por_not_null`: `NOT NULL asignado_por`.
- `usuario_roles_id_not_null`: `NOT NULL id`.
- `usuario_roles_rol_id_not_null`: `NOT NULL rol_id`.
- `usuario_roles_usuario_id_not_null`: `NOT NULL usuario_id`.
- `usuario_roles_pkey`: `PRIMARY KEY (id)`.
- `usuario_roles_usuario_id_rol_id_key`: `UNIQUE (usuario_id, rol_id)`.

Índices:

- `usuario_roles_pkey`: `CREATE UNIQUE INDEX usuario_roles_pkey ON public.usuario_roles USING btree (id)`.
- `usuario_roles_usuario_id_rol_id_key`: `CREATE UNIQUE INDEX usuario_roles_usuario_id_rol_id_key ON public.usuario_roles USING btree (usuario_id, rol_id)`.

## usuarios

| Columna | Tipo PostgreSQL | Obligatoria | Valor predeterminado / identidad |
|---|---|---|---|
| id | integer | Sí | IDENTITY ALWAYS |
| nombre | character varying(50) | Sí | — |
| apellido | character varying(50) | Sí | — |
| email | text | Sí | — |
| password_hash | text | Sí | — |
| activo | boolean | Sí | true |
| creado_en | timestamp with time zone | Sí | CURRENT_TIMESTAMP |
| actualizado_en | timestamp with time zone | Sí | CURRENT_TIMESTAMP |

Restricciones:

- `usuarios_apellido_check`: `CHECK ((btrim((apellido)::text) <> ''::text))`.
- `usuarios_check`: `CHECK ((actualizado_en >= creado_en))`.
- `usuarios_email_check`: `CHECK (((btrim(email) <> ''::text) AND (email = btrim(email))))`.
- `usuarios_nombre_check`: `CHECK ((btrim((nombre)::text) <> ''::text))`.
- `usuarios_password_hash_check`: `CHECK ((btrim(password_hash) <> ''::text))`.
- `usuarios_activo_not_null`: `NOT NULL activo`.
- `usuarios_actualizado_en_not_null`: `NOT NULL actualizado_en`.
- `usuarios_apellido_not_null`: `NOT NULL apellido`.
- `usuarios_creado_en_not_null`: `NOT NULL creado_en`.
- `usuarios_email_not_null`: `NOT NULL email`.
- `usuarios_id_not_null`: `NOT NULL id`.
- `usuarios_nombre_not_null`: `NOT NULL nombre`.
- `usuarios_password_hash_not_null`: `NOT NULL password_hash`.
- `usuarios_pkey`: `PRIMARY KEY (id)`.

Índices:

- `uq_usuarios_email`: `CREATE UNIQUE INDEX uq_usuarios_email ON public.usuarios USING btree (lower(email))`.
- `usuarios_pkey`: `CREATE UNIQUE INDEX usuarios_pkey ON public.usuarios USING btree (id)`.

## Vista de resultados

`resultados_actividades` agrega intentos por actividad/inscripción. Sin intentos no hay fila. La lectura completa de actividades pendientes se realiza con listar_resultados_estudiante de 008. PROMEDIO usa intentos CALIFICADO; las prácticas no aportan nota académica.

## Tipos de retorno

`usuario_resumen_011`: id, nombre, apellido, email, activo, creado_en, actualizado_en, roles_activos TEXT[] y rol_principal nullable. No contiene password_hash. No es una tabla adicional de usuarios.
