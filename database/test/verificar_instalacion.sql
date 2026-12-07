\set ON_ERROR_STOP on
BEGIN;
SET LOCAL search_path=pg_catalog,public,pg_temp;
DO $$
DECLARE f TEXT;
BEGIN
 IF current_setting('server_version_num')::int NOT BETWEEN 180000 AND 189999 THEN RAISE EXCEPTION 'Se requiere PostgreSQL 18.';END IF;
 IF (SELECT count(*) FROM pg_tables WHERE schemaname='public')<>17 THEN RAISE EXCEPTION 'No se encontraron las 17 tablas del modelo.';END IF;
 IF (SELECT count(*) FROM public.roles WHERE codigo IN('ADMINISTRADOR','DOCENTE','ESTUDIANTE'))<>3 THEN RAISE EXCEPTION 'Falta catalogo de roles.';END IF;
 FOREACH f IN ARRAY ARRAY['public.inscribir_estudiante(integer,integer,integer)','public.listar_cursos_administrables(integer)',
 'public.obtener_cuestionario_estudiante(integer,integer)','public.listar_candidatas_actividad(integer,integer,integer,integer)',
 'public.publicar_actividad(integer,integer)','public.registrar_estudiante(text,text,text,text)','public.obtener_usuario(integer,integer)'] LOOP
  IF to_regprocedure(f) IS NULL OR NOT has_function_privilege('plataforma_backend',f,'EXECUTE') THEN RAISE EXCEPTION 'Falta funcion o permiso: %',f;END IF;
 END LOOP;
 IF to_regtype('public.usuario_resumen_011') IS NULL THEN RAISE EXCEPTION 'Falta tipo de 011.';END IF;
 IF has_column_privilege('plataforma_backend','public.opciones_respuestas','es_correcta','SELECT')
 OR pg_has_role('plataforma_backend','plataforma_operaciones','MEMBER')
 OR EXISTS(SELECT 1 FROM pg_roles WHERE rolname IN('plataforma_backend','plataforma_operaciones','plataforma_worker') AND (rolsuper OR rolcreatedb OR rolcreaterole OR rolreplication OR rolbypassrls)) THEN RAISE EXCEPTION 'Permisos elevados inesperados.';END IF;
 IF NOT EXISTS(SELECT 1 FROM pg_roles WHERE rolname='plataforma_backend' AND rolcanlogin)
 OR NOT EXISTS(SELECT 1 FROM pg_roles WHERE rolname='plataforma_operaciones' AND NOT rolcanlogin)
 OR NOT EXISTS(SELECT 1 FROM pg_roles WHERE rolname='plataforma_worker' AND rolcanlogin AND rolinherit) THEN RAISE EXCEPTION 'LOGIN/NOLOGIN incorrecto.';END IF;
 RAISE NOTICE 'ESTRUCTURA Y PERMISOS BASE VERIFICADOS';
END$$;
SELECT current_database() AS base,current_user AS usuario,version();
SELECT has_any_column_privilege('plataforma_backend','public.usuarios','INSERT') AS registro_directo_habilitado;
ROLLBACK;
