'use strict';
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const C=require('../lib/comun.cjs');
const banco=C.json(path.join(__dirname,'../../seeds/banco_100.json'));
const bancoHash=crypto.createHash('sha256').update(JSON.stringify(banco)).digest('hex');
function validarBanco(b=banco){
  if(b.cursos?.length!==5)throw Error('Se requieren cinco cursos del PDF.');
  let n=0;
  for(const c of b.cursos){
    if(c.modulos?.length!==2)throw Error('Dos módulos por curso.');
    for(const m of c.modulos){
      if(!['BAJA','MEDIA','ALTA'].includes(m.dificultad)||m.preguntas?.length!==10)throw Error('Cada actividad requiere 10 preguntas y dificultad BAJA, MEDIA o ALTA.');
      for(const [i,p] of m.preguntas.entries()){
        if(p.numero!==i+1||!p.enunciado?.trim()||p.tipo!=='SELECCION_UNICA'||p.puntaje!==10||
          p.opciones?.length!==4||p.opciones.filter(o=>o.esCorrecta).length!==1||
          p.opciones.some((o,j)=>o.letra!=='ABCD'[j]||!o.texto?.trim()))throw Error('Pregunta/opciones inválidas.');
        n++;
      }
    }
  }
  if(n!==100)throw Error('El banco debe contener 100 preguntas.');return n;
}
function configurar(p){
  const x=C.json(p);
  if(!/^[a-z0-9-]{3,50}$/.test(x.sesion)||!x.administradorEmail?.includes('@'))throw Error('Sesión o administrador inválido.');
  for(const k of ['inicio','fin','disponibleDesde','disponibleHasta'])
    if(typeof x[k]!=='string'||!/(Z|[+-]\d\d:\d\d)$/.test(x[k])||!Number.isFinite(Date.parse(x[k])))throw Error(`Completar ${k} con una fecha ISO y zona.`);
  if(Date.parse(x.fin)<=Date.now())throw Error('La fecha fin ya pasó según el reloj del equipo. Revisar fecha/hora del sistema y configuración.');
  if(Date.parse(x.inicio)>=Date.parse(x.fin)||
    Date.parse(x.disponibleDesde)>Date.parse(x.inicio)||Date.parse(x.disponibleHasta)<Date.parse(x.fin))throw Error('La disponibilidad debe cubrir desde inicio hasta fin. Se permite preparar una sesión futura.');
  if(!['PRACTICA','EVALUACION'].includes(x.finalidad)||!Number.isInteger(x.maxIntentos)||x.maxIntentos<1||
    !Number.isInteger(x.duracionMinutos)||x.duracionMinutos<1||typeof x.crearContexto!=='boolean')throw Error('Configuración de actividades inválida.');
  if(x.cursos?.length!==5)throw Error('Configurar los cinco cursos.');
  const used=new Set();
  for(const [i,c] of x.cursos.entries()){
    if(c.numeroPDF!==i+1||!Number.isInteger(c.cursoId)||c.cursoId<=0||used.has(c.cursoId)||c.modulos?.length!==2)throw Error('Faltan IDs de cursos o están repetidos.');used.add(c.cursoId);
    if(!x.crearContexto&&(!Number.isInteger(c.seccionId)||c.seccionId<=0))throw Error('Falta seccionId; o habilitar crearContexto para edición/sección exclusivas del piloto.');
    for(const [j,m] of c.modulos.entries())if(m.numeroPDF!==j+1||!Number.isInteger(m.moduloId)||m.moduloId<=0||!Number.isInteger(m.temaId)||m.temaId<=0)throw Error('Faltan IDs de módulos o temas.');
  }
  if(x.crearContexto&&(!/^[A-Z0-9_-]{3,50}$/i.test(x.codigoEdicion)||!/^[A-Z0-9_-]{3,50}$/i.test(x.codigoSeccion)||!Number.isInteger(x.cupoSeccion)||x.cupoSeccion<15))throw Error('Contexto del piloto inválido.');
  return x;
}
function credenciales(p){
  const m=C.json(p);
  if(m.version!==100||m.participantes?.length!==15||m.participantes.some((u,i)=>u.email!==`estudiante${i+1}@gmail.com`||
    typeof u.password!=='string'||u.password.length<12))throw Error('Manifiesto de las 15 cuentas inválido.');
  if(new Set(m.participantes.map(u=>u.password)).size!==15)throw Error('Las contraseñas deben ser diferentes.');return m;
}
function exportar(p,m){
  C.escribir(p,m);
  const text=`# Credenciales del piloto\n\nEstado: **${m.estado}**. Solo son válidas después de que la carga termine con COMMIT y estado CONFIRMADO.\n\nEstas direcciones son identificadores de prueba dentro de la plataforma; no se crearon buzones Gmail. No enviar correos ni recuperación a esos buzones.\n\n| Correo | Contraseña |\n|---|---|\n`+
    m.participantes.map(u=>`| ${u.email} | ${u.password} |`).join('\n')+'\n';
  fs.writeFileSync(p+'.md',text,{mode:0o600});
  fs.writeFileSync(p+'.csv','correo,password\r\n'+m.participantes.map(u=>`${u.email},${u.password}`).join('\r\n')+'\r\n',{mode:0o600});
}
function generar(p){
  C.fueraRepositorio(p);if([p,p+'.md',p+'.csv'].some(f=>fs.existsSync(f)))throw Error('Ya existe un manifiesto/exportación; no se reemplazan passwords.');
  const m={version:100,estado:'PENDIENTE_DE_CARGA',creadoEn:new Date().toISOString(),destino:null,configHash:null,bancoHash,
    participantes:Array.from({length:15},(_,i)=>({email:`estudiante${i+1}@gmail.com`,nombre:'Estudiante',apellido:`Piloto ${i+1}`,password:crypto.randomBytes(12).toString('base64url')}))};
  C.escribir(p,m,true);exportar(p,m);console.log('Manifiesto y tabla privada creados. Las cuentas todavía NO existen en la BD.');
}
async function comoBackend(c,sql,args){
  await c.query('SET LOCAL ROLE plataforma_backend');try{return await c.query(sql,args);}finally{await c.query('RESET ROLE').catch(()=>{});}
}
async function cuenta(c,email){return(await c.query(`SELECT u.*,
 ARRAY(SELECT r.codigo::text FROM public.usuario_roles ur JOIN public.roles r ON r.id=ur.rol_id WHERE ur.usuario_id=u.id AND ur.activo ORDER BY r.codigo) roles
 FROM public.usuarios u WHERE lower(email)=lower($1)`,[email])).rows[0];}
async function validarUsuario(u,p,bcrypt){
  if(!u.activo||u.nombre!==p.nombre||u.apellido!==p.apellido||!C.igual(u.roles,['ESTUDIANTE'])||!await bcrypt.compare(p.password,u.password_hash))throw Error(`Cuenta existente incompatible: ${p.email}. No se modifican roles ni passwords.`);
}
async function mapa(c,x){
  const out=[];
  for(const cc of x.cursos){
    const curso=(await c.query('SELECT * FROM public.cursos WHERE id=$1',[cc.cursoId])).rows[0];
    if(!curso||curso.estado!=='ACTIVO')throw Error(`Curso ${cc.cursoId} inexistente o no ACTIVO.`);
    const ms=[];
    for(const mm of cc.modulos){
      const r=(await c.query(`SELECT m.id modulo_id,t.id tema_id,m.nombre modulo,t.nombre tema,m.estado me,t.estado te
        FROM public.modulos m JOIN public.temas t ON t.modulo_id=m.id WHERE m.id=$1 AND t.id=$2 AND m.curso_id=$3`,[mm.moduloId,mm.temaId,cc.cursoId])).rows[0];
      if(!r||r.me!=='PUBLICADO'||r.te!=='PUBLICADO')throw Error(`Módulo/tema ${mm.moduloId}/${mm.temaId}: relación o publicación inválida.`);
      ms.push({...mm,...r});
    }
    out.push({...cc,curso,modulos:ms});
  }
  return out;
}
async function contexto(c,x,cc,actor,escritura){
  let s;
  if(!x.crearContexto){s=(await c.query(`SELECT s.*,e.curso_id,e.estado ee,e.fecha_inicio,e.fecha_fin,e.inscripcion_desde,e.inscripcion_hasta
    FROM public.secciones s JOIN public.ediciones_curso e ON e.id=s.edicion_id WHERE s.id=$1 AND e.curso_id=$2`,[cc.seccionId,cc.cursoId])).rows[0];}
  else {
    let e=(await c.query('SELECT * FROM public.ediciones_curso WHERE curso_id=$1 AND codigo=$2',[cc.cursoId,x.codigoEdicion])).rows[0];
    if(!e&&escritura)e=(await c.query(`INSERT INTO public.ediciones_curso(curso_id,codigo,nombre,fecha_inicio,fecha_fin,inscripcion_desde,inscripcion_hasta,estado,creado_por)
      VALUES($1,$2,$3,$4,$5,LEAST($4::timestamptz,statement_timestamp()),$5,'ABIERTA',$6) RETURNING *`,[cc.cursoId,x.codigoEdicion,'Piloto: '+x.sesion,x.disponibleDesde,x.disponibleHasta,actor])).rows[0];
    if(e){
      if(e.creado_por!==actor||e.nombre!=='Piloto: '+x.sesion)throw Error('Existe una edición con el código del piloto, pero no coincide con esta carga.');
      s=(await c.query(`SELECT s.*,e.curso_id,e.estado ee,e.fecha_inicio,e.fecha_fin,e.inscripcion_desde,e.inscripcion_hasta FROM public.secciones s JOIN public.ediciones_curso e ON e.id=s.edicion_id WHERE s.edicion_id=$1 AND s.codigo=$2`,[e.id,x.codigoSeccion])).rows[0];
      if(!s&&escritura){await c.query(`INSERT INTO public.secciones(edicion_id,codigo,cupo_maximo,estado,creado_por) VALUES($1,$2,$3,'ABIERTA',$4)`,[e.id,x.codigoSeccion,x.cupoSeccion,actor]);return contexto(c,x,cc,actor,false);}
    }
  }
  if(!s){if(x.crearContexto&&!escritura)return {pendienteCrear:true};throw Error('Falta sección válida para el curso.');}
  const now=Date.now();
  if(s.estado!=='ABIERTA'||!['ABIERTA','EN_CURSO'].includes(s.ee)||+s.fecha_inicio>Date.parse(x.inicio)||+s.fecha_fin<Date.parse(x.fin))throw Error('Sección/edición no cubre la sesión.');
  if(escritura){
    await c.query('SELECT id FROM public.ediciones_curso WHERE id=$1 FOR SHARE',[s.edicion_id]);
    await c.query('SELECT id FROM public.secciones WHERE id=$1 FOR UPDATE',[s.id]);
  }
  return s;
}
function titulo(x,c,m){return `${banco.cursos[c.numeroPDF-1].nombre} — ${m.nombrePDF}`;}
function instrucciones(m){return m.instrucciones+(m.textoReferencia?'\n\nTexto de referencia: '+m.textoReferencia:'');}
async function comprobarActividad(c,a,modelo,x,actor){
  if(a.estado!=='PUBLICADO'||a.dificultad!==modelo.dificultad||a.finalidad!==x.finalidad||a.max_intentos!==x.maxIntentos||a.duracion_minutos!==x.duracionMinutos||
    +a.disponible_desde!==Date.parse(x.disponibleDesde)||+a.disponible_hasta!==Date.parse(x.disponibleHasta)||a.instrucciones!==instrucciones(modelo))throw Error('La actividad existente no coincide con el banco/configuración; no se sobrescribe.');
  const ps=(await comoBackend(c,'SELECT * FROM public.listar_preguntas_gestion($1,$2)',[actor,a.id])).rows;
  if(ps.length!==10)throw Error('Cuestionario existente incompleto.');
  for(const [i,p] of ps.entries()){
    const q=modelo.preguntas[i];if(p.orden!==q.numero||p.enunciado!==q.enunciado||p.tipo!=='SELECCION_UNICA'||Number(p.puntaje_maximo)!==10||p.explicacion!==null)throw Error('Pregunta existente distinta del PDF.');
    const os=(await comoBackend(c,'SELECT * FROM public.listar_opciones_gestion($1,$2)',[actor,p.id])).rows;
    if(os.length!==4||os.some((o,j)=>o.orden!==j+1||o.texto!==q.opciones[j].texto||o.es_correcta!==q.opciones[j].esCorrecta))throw Error('Opciones existentes distintas del PDF.');
  }
}
async function cargarContenido(c,x,cc,sec,actor,escritura){
  const ids=[];const original=banco.cursos[cc.numeroPDF-1];
  for(const mm of cc.modulos){
    const mo=original.modulos[mm.numeroPDF-1];const title=titulo(x,cc,mm);const anterior=`PILOTO100:${x.sesion}:C${cc.numeroPDF}M${mm.numeroPDF} - ${mm.nombrePDF}`;
    const rows=(await c.query('SELECT * FROM public.actividades WHERE seccion_id=$1 AND tema_id=$2 AND titulo=ANY($3::text[]) ORDER BY id',[sec.id,mm.temaId,[title,anterior]])).rows;
    if(rows.length>1)throw Error('Actividades duplicadas con el identificador de carga.');
    let a=rows[0];
    if(a){await comprobarActividad(c,a,mo,x,actor);}
    else if(escritura){
      a=(await comoBackend(c,'SELECT * FROM public.crear_actividad($1,$2,$3,$4,$5,$6,$7,$8,$9,$10::timestamptz,$11::timestamptz)',
        [actor,sec.id,mm.temaId,title,instrucciones(mo),x.finalidad,mo.dificultad,x.maxIntentos,x.duracionMinutos,x.disponibleDesde,x.disponibleHasta])).rows[0];
      for(const q of mo.preguntas){
        const p=(await comoBackend(c,'SELECT * FROM public.crear_pregunta($1,$2,$3,$4,$5,$6::numeric,$7)',[actor,a.id,q.enunciado,'SELECCION_UNICA',q.numero,10,null])).rows[0];
        for(const [j,o] of q.opciones.entries())await comoBackend(c,'SELECT * FROM public.crear_opcion_respuesta($1,$2,$3,$4,$5)',[actor,p.id,o.texto,j+1,o.esCorrecta]);
      }
      a=(await comoBackend(c,'SELECT * FROM public.publicar_actividad($1,$2)',[actor,a.id])).rows[0];await comprobarActividad(c,a,mo,x,actor);
    }
    ids.push({actividadId:a?.id||null,temaId:mm.temaId,titulo:title,dificultad:mo.dificultad});
  }
  return ids;
}
async function main(argv=process.argv.slice(2)){
  validarBanco();const [modo,archivo,manifiesto]=argv;
  if(modo==='--generar-credenciales'){if(!archivo)throw Error('Indicar ruta privada para credenciales.json.');generar(path.resolve(archivo));return;}
  if(!['--validar','--cargar'].includes(modo)||!archivo||!manifiesto)throw Error('Uso: --generar-credenciales ARCHIVO | --validar CONFIG MANIFIESTO | --cargar CONFIG MANIFIESTO');
  const x=configurar(archivo),m=credenciales(manifiesto),{pg,bcrypt}=C.dependencias(),con=C.conexion();C.fueraRepositorio(manifiesto);
  if(x.preparacionEstructura&&!C.igual(x.preparacionEstructura.destino,C.destino(con)))throw Error('Los IDs de la estructura corresponden a otra base. Preparar configuración propia de este entorno.');
  const huella=crypto.createHash('sha256').update(JSON.stringify(x)).digest('hex');
  if(m.bancoHash!==bancoHash||(m.destino&&!C.igual(m.destino,C.destino(con)))||(m.configHash&&m.configHash!==huella))throw Error('El manifiesto está vinculado a otro destino, banco o configuración.');
  const escritura=modo==='--cargar';const hashes=escritura?await Promise.all(m.participantes.map(p=>bcrypt.hash(p.password,10))):[];
  const c=new pg.Client(con);await c.connect();let tx=false,lock=false;
  try{
    await C.preflight(c);
    await c.query('SELECT pg_advisory_lock(hashtextextended($1,10015))',[x.sesion]);lock=true;
    await c.query('BEGIN ISOLATION LEVEL READ COMMITTED');tx=true;
    await c.query("SET LOCAL lock_timeout='10s'; SET LOCAL statement_timeout='60s'; SET LOCAL search_path=pg_catalog,public,pg_temp");
    const admin=await cuenta(c,x.administradorEmail);if(!admin?.activo||!admin.roles.includes('ADMINISTRADOR'))throw Error('El actor no es administrador activo.');
    const cursos=await mapa(c,x);const contextos=[];
    for(const cc of [...cursos].sort((a,b)=>a.cursoId-b.cursoId)){
      if(escritura)await c.query('SELECT id FROM public.cursos WHERE id=$1 FOR UPDATE',[cc.cursoId]);
      const sec=await contexto(c,x,cc,admin.id,escritura);contextos.push({cc,sec});
    }
    if(escritura)await c.query('SELECT public.g011_serializar()');
    if(escritura){m.destino=C.destino(con);m.configHash=huella;m.estado='EN_PROCESO_NO_REPARTIR';exportar(manifiesto,m);}
    const users=[];
    for(const [n,p] of m.participantes.entries()){
      let u=await cuenta(c,p.email);
      if(u)await validarUsuario(u,p,bcrypt);
      else if(escritura)u=(await comoBackend(c,'SELECT * FROM public.crear_usuario_admin($1,$2,$3,$4,$5,$6)',[admin.id,p.nombre,p.apellido,p.email,hashes[n],'ESTUDIANTE'])).rows[0];
      users.push({p,u});
    }
    const resultado=[];
    for(const {cc,sec} of contextos){
      if(sec.pendienteCrear){resultado.push({cursoId:cc.cursoId,pendienteCrearContexto:true});continue;}
      const ocupados=Number((await c.query("SELECT count(*) n FROM public.inscripciones WHERE seccion_id=$1 AND estado='ACTIVA'",[sec.id])).rows[0].n);
      const previos=[];
      for(const {p,u} of users){
        const i=u?(await c.query('SELECT * FROM public.inscripciones WHERE estudiante_id=$1 AND edicion_id=$2',[u.id,sec.edicion_id])).rows[0]:null;
        if(i&&(i.seccion_id!==sec.id||i.estado!=='ACTIVA'))throw Error(`Inscripción incompatible para ${p.email}.`);previos.push(i);
      }
      const faltan=previos.filter(i=>!i).length;
      if(ocupados+faltan>sec.cupo_maximo)throw Error('No hay cupo para las 15 cuentas en uno de los cursos.');
      if(faltan&&(sec.ee!=='ABIERTA'||!sec.inscripcion_desde||!sec.inscripcion_hasta||Date.now()<+sec.inscripcion_desde||Date.now()>=+sec.inscripcion_hasta))throw Error('Ventana de inscripción no vigente.');
      const actividades=await cargarContenido(c,x,cc,sec,admin.id,escritura);
      const matriculas=[];
      for(const [n,{p,u}] of users.entries()){
        let i=previos[n];if(!i&&escritura)i=(await comoBackend(c,'SELECT * FROM public.inscribir_estudiante($1,$2,$3)',[sec.id,u.id,admin.id])).rows[0];
        if(escritura)for(const a of actividades){
          const total=Number((await c.query('SELECT count(*) n FROM public.intentos WHERE inscripcion_id=$1 AND actividad_id=$2',[i.id,a.actividadId])).rows[0].n);
          if(total>=x.maxIntentos)throw Error('Un participante agotó los intentos; no se borran resultados.');
        }
        matriculas.push({email:p.email,usuarioId:u?.id||null,inscripcionId:i?.id||null});
        if(i)for(const mm of cc.modulos)await comoBackend(c,'SELECT * FROM public.listar_actividades_publicadas_estudiante($1,$2,$3)',[u.id,i.id,mm.temaId]);
      }
      resultado.push({cursoId:cc.cursoId,curso:cc.curso.nombre,seccionId:sec.id,actividades,matriculas});
    }
    if(escritura){await c.query('COMMIT');tx=false;m.estado='CONFIRMADO';m.confirmadoEn=new Date().toISOString();exportar(manifiesto,m);}
    else {await c.query('ROLLBACK');tx=false;}
    C.escribir(manifiesto+'.resultado.json',{modo,fecha:new Date().toISOString(),destino:C.destino(con),bancoHash,estado:escritura?'CONFIRMADO':'VALIDACION_SIN_ESCRITURAS',cursos:resultado,
      nota:'100 preguntas originales y 400 opciones; dificultades BAJA/MEDIA/ALTA asignadas aleatoriamente para la demostración y conservadas entre ejecuciones. La sugerencia exige candidatas disponibles dentro del mismo tema; esta distribución no las garantiza.'});
    console.log(escritura?'OK: carga confirmada; 10 actividades, 100 preguntas, 400 opciones y 75 matrículas verificadas. Tabla de credenciales en el archivo privado .md.':'Validación completada sin escribir en BD; revisar el informe privado.');
  }finally{if(tx)await c.query('ROLLBACK').catch(()=>{});if(lock)await c.query('SELECT pg_advisory_unlock_all()').catch(()=>{});await c.end();}
}
if(require.main===module)main().catch(e=>{console.error(`ERROR${e.code?' '+e.code:''}: ${e.message}`);process.exitCode=1;});
module.exports={main,validarBanco,configurar};
