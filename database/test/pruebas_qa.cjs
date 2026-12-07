'use strict';
module.exports=async function(t){
 const {c,path,fs,assert}=t;const qa=t.op('preparar_qa.cjs'),m=path.join(t.work,'qa.json');
 const snapshot=async()=>JSON.stringify((await c.query(`SELECT jsonb_build_object('usuarios',(SELECT jsonb_agg(to_jsonb(u) ORDER BY id) FROM usuarios u WHERE email~'^estudiante([1-9]|1[0-5])@gmail[.]com$'),'inscripciones',(SELECT jsonb_agg(to_jsonb(i) ORDER BY i.id) FROM inscripciones i JOIN usuarios u ON u.id=i.estudiante_id WHERE email~'^estudiante([1-9]|1[0-5])@gmail[.]com$'),'intentos',(SELECT jsonb_agg(to_jsonb(x) ORDER BY x.id) FROM intentos x JOIN inscripciones i ON i.id=x.inscripcion_id JOIN usuarios u ON u.id=i.estudiante_id WHERE email~'^estudiante([1-9]|1[0-5])@gmail[.]com$')) v`)).rows);
 const antes=await snapshot();await qa.main(['--generar',m]);await qa.main(['--validar',m]);await qa.main(['--preparar',m]);await qa.main(['--preparar',m]);assert.equal(await snapshot(),antes);t.ok('QA independiente conserva los quince participantes y no duplica matrículas');
 const u=(await c.query("SELECT id FROM usuarios WHERE email='qa.estudiante@example.com'")).rows[0].id;const a=(await c.query('SELECT * FROM actividades ORDER BY id LIMIT 1')).rows[0];const ins=(await c.query('SELECT id FROM inscripciones WHERE estudiante_id=$1 AND seccion_id=$2',[u,a.seccion_id])).rows[0].id;
 const preguntas=(await c.query('SELECT p.id, o.id opcion FROM preguntas p JOIN opciones_respuestas o ON o.pregunta_id=p.id AND o.es_correcta WHERE p.actividad_id=$1 ORDER BY p.orden',[a.id])).rows;
 await c.query('SET ROLE plataforma_backend');const it=(await c.query('SELECT iniciar_intento($1,$2,$3) id',[a.id,ins,u])).rows[0].id;
 const qs=(await c.query('SELECT * FROM obtener_cuestionario_estudiante($1,$2)',[u,it])).rows;assert(!JSON.stringify(qs).includes('es_correcta'));t.ok('Cuestionario estudiantil sin exposición de claves');
 for(const q of preguntas){const r=qs.find(x=>x.pregunta_id===q.id).respuesta_id;await c.query('SELECT guardar_opciones_respuesta($1,$2,$3::int[])',[r,u,[q.opcion]]);}
 await c.query('SELECT entregar_intento($1,$2)',[it,u]);const nota=(await c.query('SELECT * FROM calificar_intento($1)',[it])).rows[0];assert.equal(Number(nota.puntaje_obtenido),100);await c.query('RESET ROLE');assert.equal(await snapshot(),antes);t.ok('Entrega y calificación QA de 100/100 sin modificar participantes');
 const reg=JSON.parse(fs.readFileSync(m));reg.password+='diferente';const otro=path.join(t.work,'qa_colision.json');fs.writeFileSync(otro,JSON.stringify(reg));await t.fail(()=>qa.main(['--preparar',otro]),/no coincide/);t.ok('Colisión de credenciales QA rechazada sin restablecer password');
 await t.archivo('operacion/piloto/consultas_control_piloto.sql');await t.archivo('operacion/respaldo/003_verificar_qa.sql');t.ok('Consultas de cohorte y verificación QA válidas en su nueva ubicación');
 Object.assign(t,{qaManifest:m,qaId:u,qaActividad:a,qaIntento:it,snapshot});
};
