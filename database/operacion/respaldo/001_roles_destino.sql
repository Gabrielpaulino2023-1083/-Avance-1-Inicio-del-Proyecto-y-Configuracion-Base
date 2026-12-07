\set ON_ERROR_STOP on
BEGIN;
DO $$
BEGIN
 IF current_setting('server_version_num')::integer NOT BETWEEN 180000 AND 189999 THEN
  RAISE EXCEPTION 'Se requiere PostgreSQL 18 en el destino.';
 END IF;
 IF NOT EXISTS(SELECT 1 FROM pg_roles WHERE rolname='plataforma_backend') THEN
  CREATE ROLE plataforma_backend LOGIN NOSUPERUSER NOCREATEDB NOCREATEROLE NOREPLICATION NOBYPASSRLS;
 END IF;
 IF NOT EXISTS(SELECT 1 FROM pg_roles WHERE rolname='plataforma_operaciones') THEN
  CREATE ROLE plataforma_operaciones NOLOGIN NOSUPERUSER NOCREATEDB NOCREATEROLE NOREPLICATION NOBYPASSRLS;
 END IF;
 IF NOT EXISTS(SELECT 1 FROM pg_roles WHERE rolname='plataforma_worker') THEN
  CREATE ROLE plataforma_worker LOGIN INHERIT NOSUPERUSER NOCREATEDB NOCREATEROLE NOREPLICATION NOBYPASSRLS;
 END IF;
 IF EXISTS(SELECT 1 FROM pg_roles WHERE rolname IN('plataforma_backend','plataforma_operaciones','plataforma_worker') AND
  (rolsuper OR rolcreatedb OR rolcreaterole OR rolreplication OR rolbypassrls OR
  (rolname='plataforma_backend' AND NOT rolcanlogin) OR (rolname='plataforma_operaciones' AND rolcanlogin)
  OR (rolname='plataforma_worker' AND (NOT rolcanlogin OR NOT rolinherit)))) THEN
  RAISE EXCEPTION 'Roles existentes incompatibles; no se modifican.';
 END IF;
 IF EXISTS(SELECT 1 FROM pg_auth_members WHERE member IN
  (SELECT oid FROM pg_roles WHERE rolname IN('plataforma_backend','plataforma_operaciones','plataforma_worker'))
  OR roleid=(SELECT oid FROM pg_roles WHERE rolname='plataforma_worker')) THEN
  RAISE EXCEPTION 'Membresias inesperadas en los roles de aplicacion; revisar.';
 END IF;
END$$;
COMMIT;
