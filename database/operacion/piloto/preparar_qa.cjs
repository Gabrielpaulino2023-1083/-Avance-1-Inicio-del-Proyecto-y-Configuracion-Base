'use strict';
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const C=require('../lib/comun.cjs');
const email='qa.estudiante@example.com',identidad=require('./identidad_piloto.cjs'),codigos=identidad.cursos.map(c=>c.codigo);
function guardar(p,m){
 C.escribir(p,m);
 fs.writeFileSync(p+'.md',`# Cuenta de QA del piloto\n\nEstado: **${m.estado}**. No implica que exista en BD hasta CONFIRMADO.\n\nCorreo: ${m.email}\n\nContraseña: ${m.password}\n\nSolo para pruebas técnicas. No repartir a participantes ni incluir en sus resultados. Conservar fuera del repositorio.\n`,{mode:0o600});
}
function generar(p){
 C.fueraRepositorio(p);
 if(fs.existsSync(p)||fs.existsSync(p+'.md'))throw Error('Ya existe el manifiesto o su tabla; no regenerar contraseñas.');
 const m={version:1,email,nombre:'Estudiante',apellido:'QA Equipo',password:crypto.randomBytes(12).toString('base64url'),estado:'PENDIENTE_DE_CARGA',destino:null};
 C.escribir(p,m,true);guardar(p,m);
 console.log('Credencial privada generada. La cuenta todavía no existe en BD.');
}
async function backend(c,sql,args){await c.query('SET LOCAL ROLE plataforma_backend');try{return await c.query(sql,args);}finally{await c.query('RESET ROLE').catch(()=>{});}}
async function main(argv=process.argv.slice(2)){
 const [modo,ruta,adminEmail='administrador.demo@example.com']=argv;
 if(!['--generar','--validar','--preparar'].includes(modo)||!ruta)throw Error('Uso: preparar_qa.cjs --generar|--validar|--preparar MANIFIESTO_PRIVADO [ADMIN_EMAIL]');
 const p=path.resolve(ruta);C.fueraRepositorio(p);
 if(modo==='--generar'){generar(p);return;}
 const m=C.json(p),con=C.conexion(),destino=C.destino(con),escribir=modo==='--preparar';
 if(m.version!==1||m.email!==email||m.nombre!=='Estudiante'||m.apellido!=='QA Equipo'||typeof m.password!=='string'||m.password.length<12)throw Error('Manifiesto QA inválido.');
 if(m.destino&&!C.igual(m.destino,destino))throw Error('La credencial QA está vinculada a otra base. No modificar su destino.');
 const {pg,bcrypt}=C.dependencias(),hashNuevo=escribir?await bcrypt.hash(m.password,10):null,c=new pg.Client(con);await c.connect();let tx=false,lock=false;
 try{
  await C.preflight(c);
  await c.query("SELECT pg_advisory_lock(hashtextextended('QA-piloto100-v1',10015))");lock=true;
  await c.query('BEGIN ISOLATION LEVEL READ COMMITTED');tx=true;
  await c.query("SET LOCAL lock_timeout='10s';SET LOCAL statement_timeout='60s';SET LOCAL search_path=pg_catalog,public,pg_temp");
  const ad=(await c.query(`SELECT u.id FROM public.usuarios u JOIN public.usuario_roles ur ON ur.usuario_id=u.id AND ur.activo JOIN public.roles r ON r.id=ur.rol_id AND r.codigo='ADMINISTRADOR' WHERE lower(u.email)=lower($1) AND u.activo`,[adminEmail])).rows[0];
  if(!ad)throw Error('Administrador de aplicación no encontrado o inactivo.');
  const secciones=[];
  // Curso -> edición -> sección; serializa con inscribir_estudiante.
  for(const codigo of codigos){
   const alias=identidad.cursos.find(c=>c.codigo===codigo);const candidatos=(await c.query("SELECT id FROM public.cursos WHERE codigo=ANY($1::text[]) AND estado='ACTIVO'",[[alias.anterior,alias.codigo]])).rows;if(candidatos.length>1)throw Error('Curso duplicado entre códigos anteriores y nuevos.');const curso=candidatos[0];if(!curso)throw Error(`Falta curso activo ${codigo}.`);
   if(escribir)await c.query('SELECT id FROM public.cursos WHERE id=$1 FOR UPDATE',[curso.id]);
   const rows=(await c.query(`SELECT s.id seccion_id,s.cupo_maximo,s.estado se,e.id edicion_id,e.estado ee,e.inscripcion_desde,e.inscripcion_hasta
     FROM public.secciones s JOIN public.ediciones_curso e ON e.id=s.edicion_id WHERE e.curso_id=$1 AND e.codigo='PILOTO-100-202612' AND s.codigo='PILOTO-15'`,[curso.id])).rows;
   if(rows.length!==1)throw Error(`No hay una sección inequívoca del piloto para ${codigo}.`);const s=rows[0];
   if(escribir){await c.query('SELECT id FROM public.ediciones_curso WHERE id=$1 FOR SHARE',[s.edicion_id]);await c.query('SELECT id FROM public.secciones WHERE id=$1 FOR UPDATE',[s.seccion_id]);}
   if(s.se!=='ABIERTA'||!['ABIERTA','EN_CURSO'].includes(s.ee))throw Error(`Contexto no abierto: ${codigo}.`);
   secciones.push({...s,codigo});
  }
  if(escribir)await c.query('SELECT public.g011_serializar()');
  let u=(await c.query('SELECT * FROM public.usuarios WHERE lower(email)=lower($1)',[email])).rows[0];
  if(u){const roles=(await c.query(`SELECT r.codigo FROM public.usuario_roles ur JOIN public.roles r ON r.id=ur.rol_id WHERE ur.usuario_id=$1 AND ur.activo`,[u.id])).rows;
   if(!u.activo||u.nombre!==m.nombre||u.apellido!==m.apellido||roles.length!==1||roles[0].codigo!=='ESTUDIANTE'||!await bcrypt.compare(m.password,u.password_hash))throw Error('La cuenta QA existente no coincide; no se cambia su clave ni sus roles.');
  }
  const matriculas=[];
  for(const s of secciones){
   const i=u?(await c.query('SELECT * FROM public.inscripciones WHERE estudiante_id=$1 AND edicion_id=$2',[u.id,s.edicion_id])).rows[0]:null;
   if(i&&(i.seccion_id!==s.seccion_id||i.estado!=='ACTIVA'))throw Error('Inscripción QA incompatible; no se mueve ni reactiva.');
   if(!i){if(s.ee!=='ABIERTA'||!s.inscripcion_desde||!s.inscripcion_hasta||Date.now()<+s.inscripcion_desde||Date.now()>=+s.inscripcion_hasta)throw Error(`Inscripción fuera de ventana: ${s.codigo}. No se cambian fechas.`);
    const n=Number((await c.query("SELECT count(*) n FROM public.inscripciones WHERE seccion_id=$1 AND estado='ACTIVA'",[s.seccion_id])).rows[0].n);if(n>=s.cupo_maximo)throw Error(`Sin cupo: ${s.codigo}.`);
   }
   matriculas.push({s,i});
  }
  if(escribir){m.destino=destino;m.estado='EN_PROCESO_NO_REPARTIR';guardar(p,m);
   if(!u)u=(await backend(c,'SELECT * FROM public.crear_usuario_admin($1,$2,$3,$4,$5,$6)',[ad.id,m.nombre,m.apellido,email,hashNuevo,'ESTUDIANTE'])).rows[0];
   for(const row of matriculas){if(!row.i)row.i=(await backend(c,'SELECT * FROM public.inscribir_estudiante($1,$2,$3)',[row.s.seccion_id,u.id,ad.id])).rows[0];}
   await c.query('COMMIT');tx=false;m.estado='CONFIRMADO';m.usuarioId=u.id;guardar(p,m);
  }else{await c.query('ROLLBACK');tx=false;}
  const resultado={estado:escribir?'CONFIRMADO':'VALIDACION_SIN_ESCRITURAS',email,usuarioId:u?.id||null,destino,
    inscripciones:matriculas.map(({s,i})=>({curso:s.codigo,seccionId:s.seccion_id,inscripcionId:i?.id||null})),nota:'Cuenta técnica fuera de la cohorte de 15 estudiantes; excluirla explícitamente de informes agregados.'};
  C.escribir(p+'.resultado.json',resultado);console.table(resultado.inscripciones);
  console.log(escribir?'QA CONFIRMADA: cuenta independiente y cinco inscripciones. Credencial en el archivo privado .md.':'QA VALIDADA SIN ESCRITURAS.');
 }finally{if(tx)await c.query('ROLLBACK').catch(()=>{});if(lock)await c.query('SELECT pg_advisory_unlock_all()').catch(()=>{});await c.end();}
}
if(require.main===module)main().catch(e=>{console.error(`ERROR${e.code?' '+e.code:''}: ${e.message}`);process.exitCode=1;});
module.exports={main};
