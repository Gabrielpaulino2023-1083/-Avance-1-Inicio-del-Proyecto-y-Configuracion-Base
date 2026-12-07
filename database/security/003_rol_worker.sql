-- Rol auxiliar de recuperación. No concede acceso adicional a tablas ni funciones.
BEGIN;
DO $$
BEGIN
 IF NOT EXISTS(SELECT 1 FROM pg_roles WHERE rolname='plataforma_worker') THEN
  CREATE ROLE plataforma_worker LOGIN INHERIT NOSUPERUSER NOCREATEDB NOCREATEROLE NOREPLICATION NOBYPASSRLS;
 END IF;
 IF EXISTS(SELECT 1 FROM pg_roles WHERE rolname='plataforma_worker' AND
  (NOT rolcanlogin OR NOT rolinherit OR rolsuper OR rolcreatedb OR rolcreaterole OR rolreplication OR rolbypassrls)) THEN
  RAISE EXCEPTION 'plataforma_worker existe con atributos incompatibles; no se modifica.';
 END IF;
 IF EXISTS(SELECT 1 FROM pg_auth_members WHERE member=(SELECT oid FROM pg_roles WHERE rolname='plataforma_worker')
 OR roleid=(SELECT oid FROM pg_roles WHERE rolname='plataforma_worker')) THEN
  RAISE EXCEPTION 'plataforma_worker tiene membresias no previstas; revisar.';
 END IF;
 EXECUTE format('GRANT CONNECT ON DATABASE %I TO plataforma_worker',current_database());
END$$;
COMMIT;
