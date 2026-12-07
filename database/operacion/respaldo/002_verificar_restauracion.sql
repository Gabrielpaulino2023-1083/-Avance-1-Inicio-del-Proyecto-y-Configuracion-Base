\set ON_ERROR_STOP on
BEGIN;
SET LOCAL search_path=pg_catalog,public;
DO $$
DECLARE f TEXT; u INTEGER; n INTEGER;
BEGIN
 IF current_database()='proyectofinal_central' THEN RAISE EXCEPTION 'La verificacion debe ejecutarse en la copia, no en la central.';END IF;
 IF (SELECT count(*) FROM usuarios WHERE email ~ '^estudiante([1-9]|1[0-5])@gmail[.]com$' AND activo)<>15 THEN RAISE EXCEPTION 'No hay 15 cuentas activas del piloto.';END IF;
 IF (SELECT count(*) FROM inscripciones i JOIN usuarios u ON u.id=i.estudiante_id JOIN ediciones_curso e ON e.id=i.edicion_id JOIN cursos c ON c.id=e.curso_id
 WHERE u.email ~ '^estudiante([1-9]|1[0-5])@gmail[.]com$' AND i.estado='ACTIVA' AND e.codigo='PILOTO-100-202612'
 AND c.codigo IN('PDF100-SOC','PDF100-LEN','PDF100-MAT','PDF100-FIS','PDF100-EFI','CIENCIAS-SOCIALES','LENGUA-ESPANOLA','MATEMATICA','FISICA','EDUCACION-FISICA'))<>75 THEN RAISE EXCEPTION 'No hay 75 inscripciones activas del piloto.';END IF;
 IF (SELECT count(*) FROM actividades a WHERE a.id IN(SELECT ax.id FROM public.actividades ax JOIN public.secciones sx ON sx.id=ax.seccion_id JOIN public.ediciones_curso ex ON ex.id=sx.edicion_id JOIN public.cursos cx ON cx.id=ex.curso_id WHERE ex.codigo='PILOTO-100-202612' AND sx.codigo='PILOTO-15' AND cx.codigo IN('PDF100-SOC','PDF100-LEN','PDF100-MAT','PDF100-FIS','PDF100-EFI','CIENCIAS-SOCIALES','LENGUA-ESPANOLA','MATEMATICA','FISICA','EDUCACION-FISICA')))<>10
 OR (SELECT count(*) FROM preguntas p JOIN actividades a ON a.id=p.actividad_id WHERE a.id IN(SELECT ax.id FROM public.actividades ax JOIN public.secciones sx ON sx.id=ax.seccion_id JOIN public.ediciones_curso ex ON ex.id=sx.edicion_id JOIN public.cursos cx ON cx.id=ex.curso_id WHERE ex.codigo='PILOTO-100-202612' AND sx.codigo='PILOTO-15' AND cx.codigo IN('PDF100-SOC','PDF100-LEN','PDF100-MAT','PDF100-FIS','PDF100-EFI','CIENCIAS-SOCIALES','LENGUA-ESPANOLA','MATEMATICA','FISICA','EDUCACION-FISICA')))<>100
 OR (SELECT count(*) FROM opciones_respuestas o JOIN preguntas p ON p.id=o.pregunta_id JOIN actividades a ON a.id=p.actividad_id WHERE a.id IN(SELECT ax.id FROM public.actividades ax JOIN public.secciones sx ON sx.id=ax.seccion_id JOIN public.ediciones_curso ex ON ex.id=sx.edicion_id JOIN public.cursos cx ON cx.id=ex.curso_id WHERE ex.codigo='PILOTO-100-202612' AND sx.codigo='PILOTO-15' AND cx.codigo IN('PDF100-SOC','PDF100-LEN','PDF100-MAT','PDF100-FIS','PDF100-EFI','CIENCIAS-SOCIALES','LENGUA-ESPANOLA','MATEMATICA','FISICA','EDUCACION-FISICA')))<>400 THEN RAISE EXCEPTION 'Contenido del piloto incompleto.';END IF;
 IF has_column_privilege('plataforma_backend','public.opciones_respuestas','es_correcta','SELECT') OR pg_has_role('plataforma_backend','plataforma_operaciones','MEMBER') THEN RAISE EXCEPTION 'Aislamiento de permisos incorrecto.';END IF;
 FOREACH f IN ARRAY ARRAY['public.registrar_estudiante(text,text,text,text)','public.inscribir_estudiante(integer,integer,integer)',
 'public.obtener_usuario(integer,integer)','public.listar_cursos_administrables(integer)',
 'public.listar_actividades_publicadas_estudiante(integer,integer,integer)',
 'public.obtener_cuestionario_estudiante(integer,integer)','public.iniciar_intento(integer,integer,integer)',
 'public.guardar_opciones_respuesta(integer,integer,integer[])','public.entregar_intento(integer,integer)',
 'public.listar_candidatas_actividad(integer,integer,integer,integer)'] LOOP
  IF to_regprocedure(f) IS NULL THEN RAISE EXCEPTION 'Falta funcion: %',f;END IF;
  IF NOT has_function_privilege('plataforma_backend',f,'EXECUTE') THEN RAISE EXCEPTION 'Falta permiso EXECUTE: %',f;END IF;
 END LOOP;
 IF NOT EXISTS(SELECT 1 FROM usuarios u JOIN usuario_roles ur ON ur.usuario_id=u.id AND ur.activo JOIN roles r ON r.id=ur.rol_id AND r.codigo='ADMINISTRADOR' WHERE u.activo) THEN RAISE EXCEPTION 'No hay administrador activo.';END IF;
 IF (SELECT pg_get_userbyid(proowner) FROM pg_proc WHERE oid='public.registrar_estudiante(text,text,text,text)'::regprocedure)<>'plataforma_operaciones' THEN RAISE EXCEPTION 'Propietario incorrecto en registrar_estudiante.';END IF;
 RAISE NOTICE 'DATOS Y PERMISOS COMPROBADOS: 15 cuentas, 75 inscripciones, 10 actividades, 100 preguntas, 400 opciones.';
END$$;
SET LOCAL ROLE plataforma_backend;
SELECT current_database() AS base,current_user AS usuario;
SELECT count(*) AS usuarios_piloto_visibles FROM public.usuarios WHERE email ~ '^estudiante([1-9]|1[0-5])@gmail[.]com$';
SELECT (public.obtener_usuario(u.id,u.id)).id AS administrador_leido
FROM public.usuarios u JOIN public.usuario_roles ur ON ur.usuario_id=u.id AND ur.activo
JOIN public.roles r ON r.id=ur.rol_id AND r.codigo='ADMINISTRADOR'
WHERE u.activo ORDER BY u.id LIMIT 1;
ROLLBACK;
