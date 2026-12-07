'use strict';
const fs = require('node:fs');
const path = require('node:path');
const { createRequire } = require('node:module');
const crypto = require('node:crypto');
const { spawn } = require('node:child_process');

function dependencias() {
  const base = process.env.SESION15_DEPENDENCIAS
    ? path.resolve(process.env.SESION15_DEPENDENCIAS, 'package.json')
    : path.resolve(__dirname, '../../..', 'backend/package.json');
  const req = createRequire(base);
  try { return { pg: req('pg'), bcrypt: req('bcryptjs') }; }
  catch { throw Error('Instala las dependencias del backend con npm ci. No se cambió package.json.'); }
}
function conexion(database) {
  for (const n of ['PGHOST', 'PGPORT', 'PGDATABASE', 'PGUSER']) {
    if (!process.env[n]) throw Error(`Falta ${n}; el destino debe indicarse explícitamente.`);
  }
  if (!/^\d+$/.test(process.env.PGPORT)) throw Error('PGPORT inválido.');
  if (!/^[a-zA-Z_][a-zA-Z0-9_-]{0,62}$/.test(database || process.env.PGDATABASE))
    throw Error('Usa un nombre simple de base, no una URI ni una cadena de conexión.');
  return { host: process.env.PGHOST, port: Number(process.env.PGPORT),
    database: database || process.env.PGDATABASE, user: process.env.PGUSER,
    password: process.env.PGPASSWORD, connectionTimeoutMillis: 10000,
    application_name: 'operacion_sesion15' };
}
function destino(c) { return { host: c.host, port: c.port, database: c.database }; }
function igual(a, b) { return JSON.stringify(a) === JSON.stringify(b); }
function fueraRepositorio(p) {
  let d = path.dirname(path.resolve(p));
  while (true) {
    if (fs.existsSync(path.join(d, '.git')) ||
      (fs.existsSync(path.join(d, 'backend/package.json')) && fs.existsSync(path.join(d, 'database')))) {
      throw Error('Guarda credenciales, reportes privados y respaldos fuera del repositorio.');
    }
    const next = path.dirname(d); if (next === d) break; d = next;
  }
}
function json(p) { return JSON.parse(fs.readFileSync(p, 'utf8').replace(/^\uFEFF/, '')); }
function escribir(p, data, nuevo = false) {
  fueraRepositorio(p);
  fs.mkdirSync(path.dirname(path.resolve(p)), { recursive: true, mode: 0o700 });
  if (nuevo) fs.writeFileSync(p, JSON.stringify(data, null, 2) + '\n', { flag: 'wx', mode: 0o600 });
  else {
    const tmp = p + '.' + crypto.randomBytes(6).toString('hex') + '.tmp';
    fs.writeFileSync(tmp, JSON.stringify(data, null, 2) + '\n', { flag: 'wx', mode: 0o600 });
    fs.renameSync(tmp, p);
  }
}
function sha(p) { return crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex'); }
function qi(s) { return '"' + s.replaceAll('"', '""') + '"'; }
function ql(s) { return "'" + s.replaceAll("'", "''") + "'"; }
async function preflight(c) {
  const d = (await c.query(`SELECT current_database() base,current_user usuario,
    current_setting('server_version_num')::int version,
    to_regprocedure('public.publicar_actividad(integer,integer)')::text f010,
    to_regprocedure('public.registrar_estudiante(text,text,text,text)')::text f011,
    to_regprocedure('public.inscribir_estudiante(integer,integer,integer)')::text f004,
    to_regprocedure('public.listar_candidatas_actividad(integer,integer,integer,integer)')::text f009`)).rows[0];
  if (!d.f010 || !d.f011 || !d.f004 || !d.f009) throw Error('Faltan objetos de 004/009/010/011 en la base elegida.');
  if (d.version < 180000 || d.version >= 190000) throw Error('Este paquete se verifica para PostgreSQL 18.');
  return d;
}
function ejecutar(bin, args, extraEnv = {}) {
  return new Promise((resolve, reject) => {
    const env = { ...process.env, ...extraEnv, PGCLIENTENCODING: 'UTF8' };
    delete env.PGOPTIONS; delete env.DATABASE_URL; delete env.PGSERVICE; delete env.PGSERVICEFILE;
    const p = spawn(bin, args, { env, shell: false, windowsHide: true, stdio: ['ignore', 'pipe', 'pipe'] });
    let out = '', err = '';
    p.stdout.on('data', b => { out += b; }); p.stderr.on('data', b => { err += b; });
    p.on('error', reject);
    p.on('close', code => code === 0 ? resolve({ out, err }) : reject(Error(`${path.basename(bin)} falló (${code}): ${err.slice(-2500)}`)));
  });
}
function herramienta(nombre) {
  return process.env.PGBIN ? path.join(process.env.PGBIN, nombre + (process.platform === 'win32' ? '.exe' : '')) : nombre;
}
function parametros(c) { return ['--host', c.host, '--port', String(c.port), '--username', c.user, '--no-password']; }
module.exports = { dependencias, conexion, destino, igual, fueraRepositorio, json, escribir, sha, qi, ql,
  preflight, ejecutar, herramienta, parametros };
