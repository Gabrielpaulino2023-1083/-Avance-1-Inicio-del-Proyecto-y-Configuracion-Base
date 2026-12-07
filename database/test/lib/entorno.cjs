'use strict';
const fs=require('node:fs'),path=require('node:path'),os=require('node:os'),crypto=require('node:crypto'),net=require('node:net'),{createRequire}=require('node:module'),assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');
const bd=path.resolve(__dirname,'../..');
function sql(texto,vars={}){
 const out=[];const stack=[];let activo=true;
 for(const line of texto.split('\n')){
  let m;if((m=line.match(/^\s*\\if\s+:\{\?(\w+)\}/))){stack.push({padre:activo,cond:Object.hasOwn(vars,m[1])});activo=activo&&Object.hasOwn(vars,m[1]);continue;}
  if(/^\s*\\else/.test(line)){const s=stack.at(-1);activo=s.padre&&!s.cond;continue;}
  if(/^\s*\\endif/.test(line)){activo=stack.pop().padre;continue;}
  if(!activo)continue;
  if((m=line.match(/^\s*\\set\s+(\w+)\s+'(.*)'\s*$/))){vars[m[1]]=m[2];continue;}
  if((m=line.match(/^\s*\\prompt\s+.*\s+(\w+)\s*$/))){if(!Object.hasOwn(vars,m[1]))throw Error('Falta variable de seed '+m[1]);continue;}
  if(line.trimStart().startsWith('\\'))continue;
  out.push(line.replace(/:'([a-zA-Z0-9_]+)'/g,(_,k)=>{if(!Object.hasOwn(vars,k))throw Error('Variable SQL no definida: '+k);return "'"+String(vars[k]).replaceAll("'","''")+"'";}));
 }
 if(stack.length)throw Error('Condicional psql sin cerrar');return out.join('\n');
}
async function entorno(trabajo){
 const dep=process.env.BD_TEST_DEPENDENCIAS||process.env.SESION15_DEPENDENCIAS||path.join(bd,'test'),req=createRequire(path.join(path.resolve(dep),'package.json'));
 const {default:Embedded}=await import(pathToFileURL(req.resolve('embedded-postgres')).href);
 const probe=net.createServer();await new Promise(r=>probe.listen(0,'127.0.0.1',r));const port=probe.address().port;await new Promise(r=>probe.close(r));
 const work=fs.mkdtempSync(path.join(process.env.BD_TEST_TMPDIR||os.tmpdir(),'bd-final-'));
 const server=new Embedded({databaseDir:path.join(work,'pg'),port,user:'postgres',password:crypto.randomBytes(20).toString('hex'),persistent:false,autoRehydrateSymlinks:true,initdbFlags:['--encoding=UTF8','--locale=C'],postgresFlags:process.platform==='win32'?[]:['-c','unix_socket_directories='],onLog:()=>{},onError:()=>{}});
 const nombres=['PGHOST','PGPORT','PGUSER','PGPASSWORD','PGDATABASE','SESION15_DEPENDENCIAS'];const prev=Object.fromEntries(nombres.map(n=>[n,process.env[n]]));let c;
 const ctx={bd,work,req,assert,fs,path,casos:[],ok(m){this.casos.push(m);console.log(`OK ${this.casos.length}: ${m}`);},async fail(fn,re){let e;try{await fn();}catch(x){e=x;}assert(e,'Debía rechazarse');if(re)assert.match(e.message,re);},async archivo(f,vars){await c.query(sql(fs.readFileSync(path.join(bd,f),'utf8'),{...vars}));},get c(){return c;}};
 try{
  await server.initialise();await server.start();c=server.getPgClient();await c.connect();assert.equal((await c.query('SHOW server_encoding')).rows[0].server_encoding,'UTF8','El servidor temporal debe usar UTF8');
  Object.assign(process.env,{PGHOST:'127.0.0.1',PGPORT:String(port),PGUSER:'postgres',PGPASSWORD:c.connectionParameters.password,SESION15_DEPENDENCIAS:path.resolve(dep)});
  ctx.base=async(nombre)=>{if(!/^bd_test_\w+$/.test(nombre))throw Error('Nombre de base de prueba inválido');await c.query('CREATE DATABASE "'+nombre+'" WITH TEMPLATE template0 ENCODING '+"'UTF8'"+' LC_COLLATE '+"'C'"+' LC_CTYPE '+"'C'");await c.end();c=server.getPgClient(nombre);await c.connect();process.env.PGDATABASE=nombre;};
  ctx.instalar=async(cerrado=true)=>{
   const names=fs.readdirSync(path.join(bd,'migrations')).filter(f=>f.endsWith('.sql')).sort();
   for(const f of names){await ctx.archivo('migrations/'+f);if(f.startsWith('003_'))await ctx.archivo('security/001_roles_permisos.sql');}
   await ctx.archivo('seeds/catalogos_roles.sql');await ctx.archivo('security/003_rol_worker.sql');
   if(cerrado)await ctx.archivo('security/002_cerrar_registro_directo.sql',{registro_backend_migrado:'true'});
  };
  await trabajo(ctx);
  console.log('COMPLETADO: '+ctx.casos.length+' casos de entrega final; PostgreSQL 18 aislado.');
 }finally{if(c)await c.end().catch(()=>{});await server.stop().catch(()=>{});for(const n of nombres){if(prev[n]===undefined)delete process.env[n];else process.env[n]=prev[n];}}
 return ctx.casos;
}
module.exports={entorno,sql};
