\set ON_ERROR_STOP on
\encoding UTF8
BEGIN READ ONLY;
-- Cohorte de participantes: la cuenta QA no está incluida.
SELECT count(DISTINCT u.id) AS participantes_activos,count(i.id) AS inscripciones_activas_piloto
FROM public.usuarios u JOIN public.inscripciones i ON i.estudiante_id=u.id AND i.estado='ACTIVA'
JOIN public.ediciones_curso e ON e.id=i.edicion_id AND e.codigo='PILOTO-100-202612'
JOIN public.cursos c ON c.id=e.curso_id AND c.codigo IN('PDF100-SOC','PDF100-LEN','PDF100-MAT','PDF100-FIS','PDF100-EFI','CIENCIAS-SOCIALES','LENGUA-ESPANOLA','MATEMATICA','FISICA','EDUCACION-FISICA')
WHERE u.activo AND u.email ~ '^estudiante([1-9]|1[0-5])@gmail[.]com$';
-- QA se informa por separado.
SELECT u.email,u.activo,count(DISTINCT i.id) FILTER(WHERE i.estado='ACTIVA') AS inscripciones_qa,
 count(DISTINCT t.id) AS intentos_qa
FROM public.usuarios u LEFT JOIN public.inscripciones i ON i.estudiante_id=u.id
LEFT JOIN public.intentos t ON t.inscripcion_id=i.id WHERE u.email='qa.estudiante@example.com'
GROUP BY u.id;
-- Fechas efectivas de las actividades: no modifica las del piloto.
SELECT c.codigo,count(*) AS actividades,min(a.disponible_desde) AS apertura_efectiva,
 max(a.disponible_hasta) AS cierre_efectivo
FROM public.actividades a JOIN public.secciones s ON s.id=a.seccion_id
JOIN public.ediciones_curso e ON e.id=s.edicion_id JOIN public.cursos c ON c.id=e.curso_id
WHERE a.id IN(SELECT ax.id FROM public.actividades ax JOIN public.secciones sx ON sx.id=ax.seccion_id JOIN public.ediciones_curso ex ON ex.id=sx.edicion_id JOIN public.cursos cx ON cx.id=ex.curso_id WHERE ex.codigo='PILOTO-100-202612' AND sx.codigo='PILOTO-15' AND cx.codigo IN('PDF100-SOC','PDF100-LEN','PDF100-MAT','PDF100-FIS','PDF100-EFI','CIENCIAS-SOCIALES','LENGUA-ESPANOLA','MATEMATICA','FISICA','EDUCACION-FISICA')) GROUP BY c.codigo ORDER BY c.codigo;
-- Historial individual de participantes, sin mezclar QA ni otros cursos.
SELECT u.email,count(t.id) AS intentos_totales,
 count(t.id) FILTER(WHERE t.estado='CALIFICADO') AS intentos_calificados
FROM public.usuarios u LEFT JOIN public.inscripciones i ON i.estudiante_id=u.id
LEFT JOIN public.actividades a ON a.seccion_id=i.seccion_id AND a.id IN(SELECT ax.id FROM public.actividades ax JOIN public.secciones sx ON sx.id=ax.seccion_id JOIN public.ediciones_curso ex ON ex.id=sx.edicion_id JOIN public.cursos cx ON cx.id=ex.curso_id WHERE ex.codigo='PILOTO-100-202612' AND sx.codigo='PILOTO-15' AND cx.codigo IN('PDF100-SOC','PDF100-LEN','PDF100-MAT','PDF100-FIS','PDF100-EFI','CIENCIAS-SOCIALES','LENGUA-ESPANOLA','MATEMATICA','FISICA','EDUCACION-FISICA'))
LEFT JOIN public.intentos t ON t.inscripcion_id=i.id AND t.actividad_id=a.id
WHERE u.email ~ '^estudiante([1-9]|1[0-5])@gmail[.]com$' GROUP BY u.email ORDER BY u.email;
ROLLBACK;
