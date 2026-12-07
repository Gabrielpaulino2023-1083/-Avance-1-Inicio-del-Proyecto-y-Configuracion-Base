'use strict';
const {entorno}=require('./lib/entorno.cjs'),{spawn}=require('node:child_process');
async function main(){return entorno(async t=>{
 for(const v of ['010','011']){
  await t.base('bd_test_concurrencia_'+v);
  for(const f of t.fs.readdirSync(t.path.join(t.bd,'migrations')).filter(f=>f.endsWith('.sql')).sort()){
   if(Number(f.slice(0,3))>Number(v))break;
   await t.archivo('migrations/'+f);if(f.startsWith('003_'))await t.archivo('security/001_roles_permisos.sql');
  }
  const env={...process.env,DB_HOST:process.env.PGHOST,DB_PORT:process.env.PGPORT,DB_NAME:process.env.PGDATABASE,DB_USER:'postgres',DB_PASSWORD:process.env.PGPASSWORD,[`BD${v}_VALIDACION_AISLADA`]:'SI',[`BD${v}_PG_MODULE`]:t.req.resolve('pg')};
  const result=await new Promise((resolve,reject)=>{const p=spawn(process.execPath,[t.path.join(t.bd,'test',`pruebas_concurrencia_${v}.cjs`)],{env,stdio:['ignore','pipe','pipe'],shell:false});let out='',err='';p.stdout.on('data',b=>out+=b);p.stderr.on('data',b=>err+=b);p.on('error',reject);p.on('close',code=>resolve({code,out,err}));});
  process.stdout.write(result.out);if(result.err)process.stderr.write(result.err);t.assert.equal(result.code,0,'La suite concurrente '+v+' debe terminar sin error');t.assert(result.out.includes('PRUEBAS CONCURRENCIA '+v+' COMPLETADAS'));t.ok('Concurrencia '+v+' en base separada y versión correcta');
 }
});}
if(require.main===module)main().catch(e=>{console.error('FALLO: '+e.message);process.exitCode=1;});module.exports={main};
