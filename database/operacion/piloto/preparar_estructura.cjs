'use strict';
const fs=require('node:fs'),path=require('node:path');
const C=require('../lib/comun.cjs');
const banco=C.json(path.join(__dirname,'../../seeds/banco_100.json'));
const identidad=require('./identidad_piloto.cjs');
const codigos=['PDF100-SOC','PDF100-LEN','PDF100-MAT','PDF100-FIS','PDF100-EFI'];
const marca='Banco PDF100: estructura v1';
async function backend(c,sql,args){
  await c.query('SET LOCAL ROLE plataforma_backend');
  try{return await c.query(sql,args);}finally{await c.query('RESET ROLE').catch(()=>{});}
}
function verificar(r,nombre,descripcion,actor,estado){
  if(r.nombre!==nombre||r.descripcion!==descripcion||r.creado_por!==actor||r.estado!==estado)
    throw Error(`Estructura existente incompatible: ${nombre}. No se modifica ni se adopta automáticamente.`);
}
async function main(argv=process.argv.slice(2)){
  const [modo,archivo]=argv;
  if(!['--validar','--crear'].includes(modo)||!archivo)throw Error('Uso: preparar_estructura.cjs --validar|--crear CONFIG_SALIDA_PRIVADA');
  const salida=path.resolve(archivo);C.fueraRepositorio(salida);
  const x=C.json(fs.existsSync(salida)?salida:path.join(__dirname,'../../config/demostracion.example.json'));
  if(!x.administradorEmail||x.cursos?.length!==5||x.cursos.some((c,i)=>c.numeroPDF!==i+1||c.modulos?.length!==2||c.modulos.some((m,j)=>m.numeroPDF!==j+1)))
    throw Error('Usar la configuración de este banco con sus cinco cursos y dos bloques por curso.');
  const con=C.conexion(),destino=C.destino(con);
  if(x.preparacionEstructura&&!C.igual(x.preparacionEstructura.destino,destino))throw Error('La configuración corresponde a otra base. Usar un archivo nuevo para este entorno.');
  const {pg}=C.dependencias();const c=new pg.Client(con);let tx=false,lock=false,confirmado=false;
  const crear=modo==='--crear',informe=[];
  await c.connect();
  try{
    await C.preflight(c);
    await c.query("SELECT pg_advisory_lock(hashtextextended('PDF100-estructura-v1',10015))");lock=true;
    await c.query('BEGIN ISOLATION LEVEL READ COMMITTED');tx=true;
    await c.query("SET LOCAL lock_timeout='10s'; SET LOCAL statement_timeout='60s'; SET LOCAL search_path=pg_catalog,public,pg_temp");
    const actor=(await c.query(`SELECT u.id FROM public.usuarios u JOIN public.usuario_roles ur ON ur.usuario_id=u.id AND ur.activo
      JOIN public.roles r ON r.id=ur.rol_id AND r.codigo='ADMINISTRADOR' WHERE lower(u.email)=lower($1) AND u.activo`,[x.administradorEmail])).rows[0]?.id;
    if(!actor)throw Error('El administrador de aplicación configurado no está activo.');
    for(const [i,bc] of banco.cursos.entries()){
      const cc=x.cursos[i],codigo=identidad.cursos[i].codigo,alias=[codigos[i],codigo],desc=`${marca}; curso ${i+1}.`;
      const candidatas=(await c.query('SELECT * FROM public.cursos WHERE codigo=ANY($1::text[])',[alias])).rows;if(candidatas.length>1)throw Error('Existen los códigos anterior y nuevo; revisar duplicados.');let curso=candidatas[0];
      const similares=(await c.query('SELECT id,codigo FROM public.cursos WHERE lower(btrim(nombre))=lower($1) AND NOT(codigo=ANY($2::text[]))',[bc.nombre,alias])).rows;
      if(similares.length)throw Error(`Ya existe otro curso llamado ${bc.nombre} (${similares.map(r=>r.codigo).join(', ')}). Revisar antes de duplicarlo.`);
      if(curso)verificar(curso,bc.nombre,desc,actor,'ACTIVO');
      else if(crear){
        curso=(await backend(c,'SELECT * FROM public.crear_curso_admin($1,$2,$3,$4)',[actor,codigo,bc.nombre,desc])).rows[0];
        curso=(await backend(c,"SELECT * FROM public.cambiar_estado_curso_admin($1,$2,'ACTIVO')",[actor,curso.id])).rows[0];
      }
      if(cc.cursoId&&cc.cursoId!==curso?.id)throw Error('La configuración ya contiene otro cursoId. No se reemplaza el mapeo existente.');
      cc.cursoId=curso?.id||null;cc.nombrePDF=bc.nombre;
      for(const [j,bm] of bc.modulos.entries()){
        const mm=cc.modulos[j],dm=`${marca}; módulo ${i+1}.${j+1}.`,dt=`${marca}; tema ${i+1}.${j+1}.`;
        let m=curso?(await c.query('SELECT * FROM public.modulos WHERE curso_id=$1 AND orden=$2',[curso.id,j+1])).rows[0]:null;
        if(m)verificar(m,bm.nombre,dm,actor,'PUBLICADO');
        else if(crear)m=(await backend(c,"SELECT * FROM public.crear_modulo($1,$2,$3,$4,$5,'PUBLICADO')",[actor,curso.id,bm.nombre,dm,j+1])).rows[0];
        let t=m?(await c.query('SELECT * FROM public.temas WHERE modulo_id=$1 AND orden=1',[m.id])).rows[0]:null;
        if(t)verificar(t,bm.nombre,dt,actor,'PUBLICADO');
        else if(crear)t=(await backend(c,"SELECT * FROM public.crear_tema($1,$2,$3,$4,1,'PUBLICADO')",[actor,m.id,bm.nombre,dt])).rows[0];
        if((mm.moduloId&&mm.moduloId!==m?.id)||(mm.temaId&&mm.temaId!==t?.id))throw Error('La configuración ya tiene un módulo/tema distinto. No se sustituye.');
        mm.moduloId=m?.id||null;mm.temaId=t?.id||null;mm.nombrePDF=bm.nombre;
        informe.push({codigo,curso:bc.nombre,cursoId:curso?.id||null,modulo:bm.nombre,moduloId:m?.id||null,temaId:t?.id||null,dificultad:bm.dificultad});
      }
    }
    if(crear){await c.query('COMMIT');tx=false;confirmado=true;
      // Se crean después las ediciones/secciones mediante el cargador ya probado.
      if(x.cursos.every(cc=>!cc.seccionId))x.crearContexto=true;
      x.preparacionEstructura={version:1,destino,estado:'CONFIRMADO'};
      C.escribir(salida,x);
    }else{await c.query('ROLLBACK');tx=false;}
    C.escribir(salida+'.estructura.json',{destino,estado:crear?'CONFIRMADO':'VALIDACION_SIN_ESCRITURAS',filas:informe});
    console.table(informe);
    console.log(crear?'ESTRUCTURA CONFIRMADA: cinco cursos ACTIVO, diez módulos y diez temas PUBLICADO. Configuración guardada; faltan fechas y carga de contenido/cuentas.':'ESTRUCTURA VALIDADA SIN ESCRITURAS: IDs nulos indican objetos pendientes de crear.');
  }catch(e){if(confirmado)console.error('La estructura quedó confirmada en BD, pero falló guardar el archivo. Repetir --crear con la misma ruta y administrador para recuperar IDs sin duplicar.');throw e;}
  finally{if(tx)await c.query('ROLLBACK').catch(()=>{});if(lock)await c.query('SELECT pg_advisory_unlock_all()').catch(()=>{});await c.end();}
}
if(require.main===module)main().catch(e=>{console.error(`ERROR${e.code?' '+e.code:''}: ${e.message}`);process.exitCode=1;});
module.exports={main};
