'use strict';
module.exports=async function(t){
 const {c,fs,path,assert}=t;const op=n=>require(path.join(t.bd,'operacion/piloto',n));
 const cuentas=op('cuentas_demo.cjs'),estructura=op('preparar_estructura.cjs'),loader=op('cargar_piloto100.cjs');
 const demo=path.join(t.work,'demo.json'),config=path.join(t.work,'config.json'),manifest=path.join(t.work,'participantes.json');
 await cuentas.main(['--generar',demo]);await cuentas.main(['--preparar',demo]);await cuentas.main(['--preparar',demo]);
 const d=JSON.parse(fs.readFileSync(demo));for(const x of d.cuentas){const u=(await c.query('SELECT * FROM usuarios WHERE email=$1',[x.email])).rows[0];assert(await t.req('bcryptjs').compare(x.password,u.password_hash));}t.ok('Bootstrap de cuentas demo con claves verificables y repetición sin duplicados');
 await estructura.main(['--crear',config]);const cfg=JSON.parse(fs.readFileSync(config));
 Object.assign(cfg,{inicio:new Date(Date.now()-3600000).toISOString(),fin:new Date(Date.now()+86400000).toISOString(),disponibleDesde:new Date(Date.now()-3600000).toISOString(),disponibleHasta:new Date(Date.now()+86400000).toISOString()});cfg.disponibleDesde=cfg.inicio;cfg.disponibleHasta=cfg.fin;fs.writeFileSync(config,JSON.stringify(cfg));
 await loader.main(['--generar-credenciales',manifest]);await loader.main(['--validar',config,manifest]);assert.equal((await c.query('SELECT count(*)::int n FROM actividades')).rows[0].n,0);t.ok('Validación de carga sin escrituras');
 await c.query(`CREATE FUNCTION fallo_final_fixture() RETURNS trigger LANGUAGE plpgsql AS $$BEGIN IF NEW.titulo LIKE '%Atletismo' THEN RAISE EXCEPTION 'Fallo intencional del último bloque';END IF;RETURN NEW;END$$;CREATE TRIGGER fallo_final_fixture BEFORE INSERT ON actividades FOR EACH ROW EXECUTE FUNCTION fallo_final_fixture()`);
 await t.fail(()=>loader.main(['--cargar',config,manifest]),/Fallo intencional/);assert.equal((await c.query('SELECT count(*)::int n FROM actividades')).rows[0].n,0);assert.equal((await c.query("SELECT count(*)::int n FROM usuarios WHERE email LIKE 'estudiante%@gmail.com'")).rows[0].n,0);await c.query('DROP TRIGGER fallo_final_fixture ON actividades;DROP FUNCTION fallo_final_fixture()');t.ok('Fallo tardío revierte actividades, participantes e inscripciones');
 await loader.main(['--cargar',config,manifest]);await cuentas.main(['--vincular',demo]);
 assert.equal((await c.query('SELECT count(*)::int n FROM preguntas')).rows[0].n,100);assert.equal((await c.query('SELECT count(*)::int n FROM opciones_respuestas')).rows[0].n,400);assert.equal((await c.query("SELECT count(*)::int n FROM inscripciones i JOIN usuarios u ON u.id=i.estudiante_id WHERE u.email~'^estudiante([1-9]|1[0-5])@gmail[.]com$'")).rows[0].n,75);t.ok('Cinco cursos, diez actividades, cien preguntas, cuatrocientas opciones y 75 matrículas');
 const antes=JSON.stringify((await c.query('SELECT * FROM inscripciones ORDER BY id')).rows);await loader.main(['--cargar',config,manifest]);await cuentas.main(['--vincular',demo]);assert.equal(JSON.stringify((await c.query('SELECT * FROM inscripciones ORDER BY id')).rows),antes);t.ok('Carga y asignación docente repetidas conservan IDs e inscripciones');
 const {rows:[doc]}=await c.query("SELECT id FROM usuarios WHERE email='docente.demo@example.com'");await c.query('SET ROLE plataforma_backend');assert.equal((await c.query('SELECT * FROM listar_cursos_administrables($1)',[doc.id])).rows.length,5);await c.query('RESET ROLE');t.ok('Docente demo puede consultar sus cinco cursos asignados');
 Object.assign(t,{demo,config,manifest,cfg,op});
};
