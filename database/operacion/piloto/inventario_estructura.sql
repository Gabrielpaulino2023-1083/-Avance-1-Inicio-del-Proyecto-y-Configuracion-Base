\set ON_ERROR_STOP on
\encoding UTF8
-- Solo lectura. No crea cursos, ni secciones ni cuentas.
SELECT current_database() AS base, current_user AS usuario;
SELECT c.id AS curso_id,c.codigo,c.nombre AS curso,c.estado AS estado_curso,
       m.id AS modulo_id,m.nombre AS modulo,m.orden AS orden_modulo,m.estado AS estado_modulo,
       t.id AS tema_id,t.nombre AS tema,t.orden AS orden_tema,t.estado AS estado_tema
FROM public.cursos c
LEFT JOIN public.modulos m ON m.curso_id=c.id
LEFT JOIN public.temas t ON t.modulo_id=m.id
ORDER BY c.id,m.orden,t.orden;
SELECT c.id AS curso_id,c.nombre AS curso,e.id AS edicion_id,e.codigo AS edicion,
       e.estado AS estado_edicion,e.fecha_inicio,e.fecha_fin,e.inscripcion_desde,e.inscripcion_hasta,
       s.id AS seccion_id,s.codigo AS seccion,s.estado AS estado_seccion,s.cupo_maximo,
       (SELECT count(*) FROM public.inscripciones i WHERE i.seccion_id=s.id AND i.estado='ACTIVA') AS ocupados
FROM public.cursos c LEFT JOIN public.ediciones_curso e ON e.curso_id=c.id
LEFT JOIN public.secciones s ON s.edicion_id=e.id ORDER BY c.id,e.id,s.id;
SELECT u.id,u.nombre,u.apellido,u.email
FROM public.usuarios u JOIN public.usuario_roles ur ON ur.usuario_id=u.id AND ur.activo
JOIN public.roles r ON r.id=ur.rol_id AND r.codigo='ADMINISTRADOR'
WHERE u.activo ORDER BY u.id;
