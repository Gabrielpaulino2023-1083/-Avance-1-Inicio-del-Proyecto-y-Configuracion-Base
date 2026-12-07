'use strict';
const fs=require('node:fs'),crypto=require('node:crypto'),C=require('../lib/comun.cjs'),{cursos}=require('./identidad_piloto.cjs');
const perfiles=[['ADMINISTRADOR','Administrador','administrador.demo@example.com'],['DOCENTE','Docente','docente.demo@example.com'],['ESTUDIANTE','Estudiante','estudiante.demo@example.com']];
function guardar(p,m){C.escribir(p,m);fs.writeFileSync(p+'.md','# Credenciales demo\n\nEstado: '+m.estado+'\n\n| Rol | Correo | Contraseña |\n|---|---|---|\n'+m.cuentas.map(x=>`| ${x.rol} | ${x.email} | ${x.password} |`).join('\n')+'\n',{mode:0o600});}
async function main(argv=process.argv.slice(2)){
 const [modo,p]=argv;if(!['--generar','--preparar','--vincular'].includes(modo)||!p)throw Error('Uso: cuentas_demo.cjs --generar|--preparar|--vincular MANIFIESTO_PRIVADO');C.fueraRepositorio(p);
 if(modo==='--generar'){if(fs.existsSync(p)||fs.existsSync(p+'.md'))throw Error('Ya existen credenciales demo. No regenerar.');const m={version:1,estado:'PENDIENTE',destino:null,cuentas:perfiles.map(([rol,nombre,email])=>({rol,nombre,apellido:'Demo Equipo',email,password:crypto.randomBytes(12).toString('base64url')}))};C.escribir(p,m,true);guardar(p,m);console.log('Credenciales privadas generadas; falta prepararlas en BD.');return;}
 const m=C.json(p),con=C.conexion();if(m.version!==1||m.cuentas?.length!==3||m.cuentas.some((x,i)=>x.rol!==perfiles[i][0]||x.nombre!==perfiles[i][1]||x.apellido!=='Demo Equipo'||x.email!==perfiles[i][2]||typeof x.password!=='string'||x.password.length<12))throw Error('Manifiesto demo inválido.');
 if(m.destino&&!C.igual(m.destino,C.destino(con)))throw Error('Manifiesto vinculado a otra BD.');
 const {pg,bcrypt}=C.dependencias(),hashes=modo==='--preparar'?await Promise.all(m.cuentas.map(x=>bcrypt.hash(x.password,10))):[],c=new pg.Client(con);await c.connect();let tx=false;const ids={};
 async function backend(sql,args){await c.query('SET LOCAL ROLE plataforma_backend');try{return await c.query(sql,args);}finally{await c.query('RESET ROLE').catch(()=>{});}}
 try{
  await C.preflight(c);if(!(await c.query('SELECT rolsuper FROM pg_roles WHERE rolname=current_user')).rows[0].rolsuper)throw Error('Solo el administrador instalador prepara la demo.');
  await c.query('BEGIN');tx=true;await c.query("SET LOCAL lock_timeout='10s';SET LOCAL statement_timeout='60s';SELECT public.g011_serializar()");
  let actor=(await c.query("SELECT u.id FROM usuarios u JOIN usuario_roles ur ON ur.usuario_id=u.id AND ur.activo JOIN roles r ON r.id=ur.rol_id AND r.codigo='ADMINISTRADOR' WHERE u.activo ORDER BY u.id LIMIT 1")).rows[0]?.id;
  if(!actor&&Number((await c.query('SELECT count(*) n FROM usuarios')).rows[0].n)!==0)throw Error('No hay administrador activo, pero existen usuarios; revisar sin promover cuentas.');
  for(const [pos,x] of m.cuentas.entries()){
   let u=(await c.query('SELECT * FROM usuarios WHERE lower(email)=lower($1)',[x.email])).rows[0];
   if(u){const roles=(await c.query('SELECT r.codigo FROM usuario_roles ur JOIN roles r ON r.id=ur.rol_id WHERE ur.usuario_id=$1 AND ur.activo',[u.id])).rows;if(!u.activo||u.nombre!==x.nombre||u.apellido!==x.apellido||roles.length!==1||roles[0].codigo!==x.rol||!await bcrypt.compare(x.password,u.password_hash))throw Error('Cuenta demo incompatible: '+x.email);}
   else{
    if(modo==='--vincular')throw Error('Preparar primero las cuentas demo.');
    const hash=hashes[pos];
    if(!actor){
     u=(await c.query('INSERT INTO usuarios(nombre,apellido,email,password_hash) VALUES($1,$2,$3,$4) RETURNING *',[x.nombre,x.apellido,x.email,hash])).rows[0];
     await c.query("INSERT INTO usuario_roles(usuario_id,rol_id,asignado_por) SELECT $1,id,$1 FROM roles WHERE codigo='ADMINISTRADOR'",[u.id]);actor=u.id;
    }else u=(await backend('SELECT * FROM public.crear_usuario_admin($1,$2,$3,$4,$5,$6)',[actor,x.nombre,x.apellido,x.email,hash,x.rol])).rows[0];
   }
   ids[x.rol]=u.id;
  }
  if(modo==='--vincular')for(const item of cursos){
   const rows=(await c.query("SELECT c.id curso_id,s.id seccion_id,e.id edicion_id FROM cursos c JOIN ediciones_curso e ON e.curso_id=c.id AND e.codigo='PILOTO-100-202612' JOIN secciones s ON s.edicion_id=e.id AND s.codigo='PILOTO-15' WHERE c.codigo=ANY($1::text[])",[[item.anterior,item.codigo]])).rows;
   if(rows.length!==1)throw Error('Contexto ambiguo o ausente: '+item.codigo);const s=rows[0];
   for(const [tabla,columna,id] of [['curso_editores','curso_id',s.curso_id],['seccion_docentes','seccion_id',s.seccion_id]]){
    const prev=(await c.query(`SELECT activo FROM public.${C.qi(tabla)} WHERE ${C.qi(columna)}=$1 AND usuario_id=$2`,[id,ids.DOCENTE])).rows[0];if(prev&&!prev.activo)throw Error('Asignación docente desactivada; no reactivar automáticamente.');if(!prev)await c.query(`INSERT INTO public.${C.qi(tabla)}(${C.qi(columna)},usuario_id,asignado_por) VALUES($1,$2,$3)`,[id,ids.DOCENTE,ids.ADMINISTRADOR]);
   }
   const prev=(await c.query('SELECT * FROM inscripciones WHERE estudiante_id=$1 AND edicion_id=$2',[ids.ESTUDIANTE,s.edicion_id])).rows[0];if(prev&&(prev.estado!=='ACTIVA'||prev.seccion_id!==s.seccion_id))throw Error('Inscripción demo incompatible.');if(!prev)await backend('SELECT * FROM public.inscribir_estudiante($1,$2,$3)',[s.seccion_id,ids.ESTUDIANTE,ids.ADMINISTRADOR]);
  }
  m.destino=C.destino(con);m.estado='EN_PROCESO';guardar(p,m);await c.query('COMMIT');tx=false;m.estado=modo==='--vincular'?'DEMO_VINCULADA':'CUENTAS_CONFIRMADAS';m.ids=ids;guardar(p,m);console.log(m.estado+'; credenciales en archivo privado .md.');
 }finally{if(tx)await c.query('ROLLBACK').catch(()=>{});await c.end();}
}
if(require.main===module)main().catch(e=>{console.error('ERROR: '+e.message);process.exitCode=1;});module.exports={main};
