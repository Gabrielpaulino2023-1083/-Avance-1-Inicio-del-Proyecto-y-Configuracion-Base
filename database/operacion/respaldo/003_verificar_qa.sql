\set ON_ERROR_STOP on
BEGIN READ ONLY;
DO $$
DECLARE uid INTEGER; n INTEGER;
BEGIN
 SELECT id INTO STRICT uid FROM public.usuarios WHERE email='qa.estudiante@example.com' AND activo AND nombre='Estudiante' AND apellido='QA Equipo';
 SELECT count(*) INTO n FROM public.usuario_roles ur JOIN public.roles r ON r.id=ur.rol_id WHERE ur.usuario_id=uid AND ur.activo;
 IF n<>1 OR NOT EXISTS(SELECT 1 FROM public.usuario_roles ur JOIN public.roles r ON r.id=ur.rol_id WHERE ur.usuario_id=uid AND ur.activo AND r.codigo='ESTUDIANTE') THEN RAISE EXCEPTION 'QA debe conservar solo ESTUDIANTE activo.';END IF;
 SELECT count(*) INTO n FROM public.inscripciones i JOIN public.secciones s ON s.id=i.seccion_id JOIN public.ediciones_curso e ON e.id=i.edicion_id JOIN public.cursos c ON c.id=e.curso_id
 WHERE i.estudiante_id=uid AND i.estado='ACTIVA' AND s.codigo='PILOTO-15' AND e.codigo='PILOTO-100-202612'
 AND c.codigo IN('PDF100-SOC','PDF100-LEN','PDF100-MAT','PDF100-FIS','PDF100-EFI','CIENCIAS-SOCIALES','LENGUA-ESPANOLA','MATEMATICA','FISICA','EDUCACION-FISICA');
 IF n<>5 THEN RAISE EXCEPTION 'QA no tiene cinco inscripciones activas del piloto.';END IF;
 IF (SELECT count(*) FROM public.usuarios WHERE email ~ '^estudiante([1-9]|1[0-5])@gmail[.]com$' AND activo)<>15 THEN RAISE EXCEPTION 'Cohorte de participantes incompleta.';END IF;
 RAISE NOTICE 'QA COMPROBADA: cuenta activa, rol ESTUDIANTE y cinco inscripciones; participantes separados.';
END$$;
SELECT u.email,u.activo,count(DISTINCT i.id) FILTER(WHERE i.estado='ACTIVA') AS inscripciones_qa,
 count(DISTINCT t.id) AS intentos_qa,count(DISTINCT t.id) FILTER(WHERE t.estado='CALIFICADO') AS calificados_qa
FROM public.usuarios u LEFT JOIN public.inscripciones i ON i.estudiante_id=u.id
LEFT JOIN public.intentos t ON t.inscripcion_id=i.id WHERE u.email='qa.estudiante@example.com' GROUP BY u.id;
ROLLBACK;
