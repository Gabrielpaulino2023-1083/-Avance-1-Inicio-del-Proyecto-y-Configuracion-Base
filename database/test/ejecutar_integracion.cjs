'use strict';
const {entorno}=require('./lib/entorno.cjs');
async function main(){return entorno(async t=>{
 await t.base('bd_test_final_core');await t.instalar(true);await t.archivo('test/verificar_instalacion.sql');t.ok('Instalación nueva 001–011, catálogo, worker y registro controlado');
 await t.archivo('seeds/datos_prueba.sql');
 for(const n of [4,5,6,7,9,10,11]){await t.archivo(`test/pruebas_migracion_${String(n).padStart(3,'0')}.sql`);t.ok('Regresión SQL '+n+' en esquema final');}
 await t.archivo('test/pruebas_cierre_registro_011.sql');t.ok('Registro mediante función y rechazo de INSERT directo');
 if(process.env.BD_CATALOGO_SALIDA){
  const tablas=(await t.c.query("SELECT tablename FROM pg_tables WHERE schemaname='public' ORDER BY tablename")).rows;
  for(const x of tablas){x.columnas=(await t.c.query(`SELECT a.attname nombre,format_type(a.atttypid,a.atttypmod) tipo,a.attnotnull requerido,pg_get_expr(d.adbin,d.adrelid) defecto,a.attidentity identidad FROM pg_attribute a LEFT JOIN pg_attrdef d ON d.adrelid=a.attrelid AND d.adnum=a.attnum WHERE a.attrelid=('public.'||$1)::regclass AND a.attnum>0 AND NOT a.attisdropped ORDER BY a.attnum`,[x.tablename])).rows;x.restricciones=(await t.c.query("SELECT conname nombre,contype tipo,pg_get_constraintdef(oid) definicion FROM pg_constraint WHERE conrelid=('public.'||$1)::regclass ORDER BY contype,conname",[x.tablename])).rows;x.indices=(await t.c.query("SELECT indexname nombre,indexdef definicion FROM pg_indexes WHERE schemaname='public' AND tablename=$1 ORDER BY indexname",[x.tablename])).rows;}
  const funciones=(await t.c.query(`SELECT p.proname nombre,p.oid::regprocedure::text firma,pg_get_function_arguments(p.oid) argumentos,pg_get_function_result(p.oid) retorno,p.prosecdef definidor,pg_get_userbyid(p.proowner) propietario,p.proconfig configuracion,has_function_privilege('plataforma_backend',p.oid,'EXECUTE') backend,p.prorettype::regtype::text tipo_retorno FROM pg_proc p JOIN pg_namespace n ON n.oid=p.pronamespace WHERE n.nspname='public' ORDER BY p.proname,p.oid`)).rows;
  const triggers=(await t.c.query("SELECT c.relname tabla,t.tgname nombre,pg_get_triggerdef(t.oid) definicion FROM pg_trigger t JOIN pg_class c ON c.oid=t.tgrelid JOIN pg_namespace n ON n.oid=c.relnamespace WHERE n.nspname='public' AND NOT t.tgisinternal ORDER BY 1,2")).rows;
  const vistas=(await t.c.query("SELECT viewname nombre,definition definicion FROM pg_views WHERE schemaname='public' ORDER BY viewname")).rows;
  t.fs.writeFileSync(process.env.BD_CATALOGO_SALIDA,JSON.stringify({tablas,funciones,triggers,vistas},null,2));
 }
 await t.base('bd_test_final_legacy');await t.instalar(true);
 await t.archivo('seeds/datos_prueba.sql');await t.archivo('seeds/datos_prueba_modulos_temas.sql');await t.archivo('test/pruebas_migracion_003.sql');t.ok('Regresión 003 con su escenario académico requerido');
 const hash=await t.req('bcryptjs').hash('PruebaTemporalAislada123!',10);
 await t.archivo('seeds/datos_prueba_administrador.sql',{admin_hash:hash});await t.archivo('seeds/datos_prueba_docente.sql',{docente_hash:hash});await t.archivo('seeds/datos_prueba_actividades_intentos.sql',{demo_hash:hash});await t.archivo('seeds/datos_prueba_integracion_resultados.sql');await t.archivo('test/pruebas_migracion_008.sql');await t.archivo('test/pruebas_seed_integracion_resultados.sql');t.ok('Regresión 008 y seed histórico SQL SELECT/WHERE/JOIN');
 await t.archivo('seeds/datos_prueba_dificultad_009.sql');await t.archivo('test/pruebas_seed_dificultad_009.sql');t.ok('Seed 009 de dificultades y sus verificaciones');
 await t.archivo('seeds/datos_prueba_gestion_cuestionarios_010.sql');await t.archivo('test/pruebas_seed_010.sql');t.ok('Seed 010 y asignaciones editoriales verificadas');
 await t.base('bd_test_final_demo');await t.instalar(true);
 await require('./pruebas_piloto.cjs')(t);await require('./pruebas_qa.cjs')(t);await t.fail(()=>t.c.query('UPDATE actividades SET titulo=$1 WHERE id=$2',['Edición rechazada',t.qaActividad.id]),/configur|intentos/);t.ok('Protección editorial de actividades con intentos permanece activa');
 await t.archivo('operacion/respaldo/002_verificar_restauracion.sql');await t.archivo('operacion/respaldo/003_verificar_qa.sql');t.ok('Verificadores de respaldo compatibles con nombres actuales y QA');

 const u1=(await t.c.query("SELECT id FROM usuarios WHERE email='estudiante1@gmail.com'")).rows[0].id;
 const i1=(await t.c.query('SELECT id FROM inscripciones WHERE estudiante_id=$1 AND seccion_id=$2',[u1,t.qaActividad.seccion_id])).rows[0].id;
 await t.c.query('SET ROLE plataforma_backend');const legit=(await t.c.query('SELECT iniciar_intento($1,$2,$3) id',[t.qaActividad.id,i1,u1])).rows[0].id;await t.c.query('SELECT entregar_intento($1,$2)',[legit,u1]);await t.c.query('SELECT calificar_intento($1)',[legit]);await t.c.query('RESET ROLE');
 await t.archivo('operacion/respaldo/002_verificar_restauracion.sql');t.assert.equal((await t.c.query('SELECT count(*)::int n FROM intentos WHERE id=$1',[legit])).rows[0].n,1);t.ok('Verificación de respaldo permite y conserva resultados legítimos de participantes');
 const f={estado:'PRUEBAS_AISLADAS_APROBADAS',fecha:new Date().toISOString(),casos:t.casos,entorno:(await t.c.query('SELECT version() v')).rows[0].v,alcance:'SQL/Node; no sustituye ejecución PowerShell ni HTTP o segunda computadora.'};
 if(process.env.BD_INFORME_SALIDA)t.fs.writeFileSync(process.env.BD_INFORME_SALIDA,JSON.stringify(f,null,2));
 });}
if(require.main===module)main().catch(e=>{console.error('FALLO: '+e.message);process.exitCode=1;});module.exports={main};
