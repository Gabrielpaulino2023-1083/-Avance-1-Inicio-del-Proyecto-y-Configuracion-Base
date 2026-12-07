-- Catálogo mínimo sin cuentas, contraseñas ni escenarios académicos.
BEGIN;
INSERT INTO public.roles(codigo,nombre) VALUES
 ('ESTUDIANTE','Estudiante'),('DOCENTE','Docente'),('ADMINISTRADOR','Administrador')
ON CONFLICT(codigo) DO NOTHING;
COMMIT;
