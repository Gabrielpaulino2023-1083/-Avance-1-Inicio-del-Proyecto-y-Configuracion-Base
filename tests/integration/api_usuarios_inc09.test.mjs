// INC-09 — Administración de usuarios y roles por HTTP (/api/admin/usuarios) sobre la migración 011.
//
// Regresión conjunta acordada con Jeison (BD) y Porfirio (backend):
//   último administrador · cuenta inactiva · acceso de no administrador · roles compatibles ·
//   cambio académico con intento abierto · revocación docente · JWT emitidos antes de retirar permisos.
//
// Las pruebas SQL de 011 (CP-BD-15 y CP-BD-20) NO sustituyen estas: aquí se prueba la API real.
// Si el backend todavía no tiene /api/admin/usuarios, todos los casos quedan BLOQUEADOS (no fallidos).
import { test, describe, after } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import path from "node:path";
import { checkDatabase, config, DATABASE_DIR } from "../config.mjs";
import { iniciarServidor } from "../helpers/servidor.mjs";

const dbProblem = await checkDatabase();
let srv = null;
let A; // administrador demo
let BLOCKED = dbProblem ? `BLOQUEADO: ${dbProblem}` : false;
if (!BLOCKED) {
  srv = await iniciarServidor();
  A = await srv.sesion("ADMINISTRADOR");
  const probe = await srv.api("GET", "/api/admin/usuarios", { token: A.token });
  if (probe.status === 404) {
    BLOCKED = "BLOQUEADO: el backend no tiene /api/admin/usuarios (INC-09 sin integrar en esta rama)";
  }
}
after(async () => {
  if (!srv) return;
  // Pase lo que pase, el administrador demo queda activo (lo usan las pruebas E2E).
  await srv.admin.query(
    `UPDATE usuarios SET activo = TRUE WHERE lower(email) = lower($1) AND NOT activo`, [config.adminDemoEmail]);
  await srv.cerrar();
});

const uid = () => `${Date.now()}.${Math.random().toString(36).slice(2, 6)}`;
const PASS = "ClaveSegura-1";
const adminApi = (method, ruta, body, token = A.token) => srv.api(method, `/api/admin/usuarios${ruta}`, { token, body });

async function crearUsuario(rol, extra = {}) {
  const email = `qa.inc09.${rol.toLowerCase()}.${uid()}@example.com`;
  const r = await adminApi("POST", "", { nombre: "QA", apellido: rol, email, password: PASS, rol, ...extra });
  assert.equal(r.status, 201, JSON.stringify(r.data));
  return { ...r.data.data, email };
}
async function entrar(email, password = PASS) {
  const r = await srv.api("POST", "/api/auth/login", { body: { email, password } });
  return r;
}
async function token(email) {
  const r = await entrar(email);
  assert.equal(r.status, 200, JSON.stringify(r.data));
  return r.data.token;
}
const sinHash = (obj) => !/password_?hash|passwordHash|\$2[aby]\$/i.test(JSON.stringify(obj));

// Cada caso se marca BLOQUEADO por separado para que aparezca en la matriz con su motivo.
const caso = (nombre, fn) => test(nombre, { skip: BLOCKED }, fn);

describe("INC-09 — administración de usuarios (API)", () => {
  caso("CP-USR-01 el administrador lista y consulta usuarios sin exponer contraseñas", async () => {
    const r = await adminApi("GET", "?limite=100");
    assert.equal(r.status, 200, JSON.stringify(r.data));
    assert.ok(Array.isArray(r.data.data) && r.data.data.length >= 3);
    assert.ok(sinHash(r.data), "ninguna respuesta contiene password_hash");
    const uno = await adminApi("GET", `/${r.data.data[0].id}`);
    assert.equal(uno.status, 200);
    assert.ok(Array.isArray(uno.data.data.rolesActivos));
    const filtro = await adminApi("GET", "?rol=DOCENTE");
    assert.ok(filtro.data.data.every((u) => u.rolesActivos.includes("DOCENTE")));
  });

  caso("CP-USR-02 acceso de no administrador: estudiante y docente reciben 403, sin token 401", async () => {
    const E = await srv.sesion("ESTUDIANTE");
    const D = await srv.sesion("DOCENTE");
    for (const s of [E, D]) {
      assert.equal((await adminApi("GET", "", undefined, s.token)).status, 403);
      assert.equal((await adminApi("POST", "", { nombre: "X", apellido: "Y", email: `x.${uid()}@example.com`, password: PASS, rol: "ADMINISTRADOR" }, s.token)).status, 403);
      assert.equal((await adminApi("PATCH", `/${A.user.id}/estado`, { activo: false }, s.token)).status, 403);
    }
    assert.equal((await srv.api("GET", "/api/admin/usuarios")).status, 401);
  });

  caso("CP-USR-03 crear usuario: validaciones, correo duplicado y campos prohibidos", async () => {
    const u = await crearUsuario("ESTUDIANTE");
    assert.deepEqual(u.rolesActivos, ["ESTUDIANTE"]);
    assert.ok(sinHash(u));
    assert.equal((await entrar(u.email)).status, 200, "la cuenta creada puede iniciar sesión");
    const dup = await adminApi("POST", "", { nombre: "QA", apellido: "Dup", email: u.email.toUpperCase(), password: PASS, rol: "ESTUDIANTE" });
    assert.equal(dup.status, 409, "correo repetido (sin distinguir mayúsculas)");
    const malos = [
      { nombre: "", apellido: "X", email: `a.${uid()}@example.com`, password: PASS, rol: "ESTUDIANTE" },
      { nombre: "X", apellido: "X", email: "no-es-correo", password: PASS, rol: "ESTUDIANTE" },
      { nombre: "X", apellido: "X", email: `b.${uid()}@example.com`, password: "corta", rol: "ESTUDIANTE" },
      { nombre: "X", apellido: "X", email: `c.${uid()}@example.com`, password: PASS, rol: "SUPERUSUARIO" },
      { nombre: "X", apellido: "X", email: `d.${uid()}@example.com`, password: PASS, rol: "ESTUDIANTE", password_hash: "$2b$10$" + "A".repeat(53) },
      { nombre: "X", apellido: "X", email: `e.${uid()}@example.com`, password: PASS, rol: "ESTUDIANTE", asignado_por: 1 },
    ];
    for (const body of malos) {
      const r = await adminApi("POST", "", body);
      assert.equal(r.status, 400, `${JSON.stringify(body)} → ${r.status}`);
    }
  });

  caso("CP-USR-04 editar datos básicos del usuario", async () => {
    const u = await crearUsuario("ESTUDIANTE");
    const nuevoEmail = `qa.inc09.editado.${uid()}@example.com`;
    const r = await adminApi("PATCH", `/${u.id}`, { nombre: "Editado", apellido: "QA", email: nuevoEmail });
    assert.equal(r.status, 200, JSON.stringify(r.data));
    assert.equal(r.data.data.nombre, "Editado");
    const { rows } = await srv.admin.query("SELECT nombre, email FROM usuarios WHERE id = $1", [u.id]);
    assert.equal(rows[0].email, nuevoEmail);
    assert.equal((await adminApi("PATCH", `/${u.id}`, { nombre: "X", apellido: "Y", email: nuevoEmail, activo: false })).status, 400, "el estado no se cambia por esta ruta");
    assert.equal((await adminApi("PATCH", "/999999", { nombre: "X", apellido: "Y", email: `z.${uid()}@example.com` })).status, 404);
  });

  caso("CP-USR-05 cuenta inactiva: su JWT deja de servir al instante y no puede iniciar sesión", async () => {
    const u = await crearUsuario("ESTUDIANTE");
    const jwtViejo = await token(u.email);
    assert.equal((await srv.api("GET", "/api/auth/me", { token: jwtViejo })).status, 200);
    const baja = await adminApi("PATCH", `/${u.id}/estado`, { activo: false });
    assert.equal(baja.status, 200, JSON.stringify(baja.data));
    assert.equal(baja.data.data.activo, false);
    assert.equal((await srv.api("GET", "/api/auth/me", { token: jwtViejo })).status, 401, "token emitido antes de la baja");
    assert.equal((await srv.api("GET", "/api/mis-cursos", { token: jwtViejo })).status, 401);
    assert.notEqual((await entrar(u.email)).status, 200, "no inicia sesión estando inactivo");
    // Baja lógica: la fila y sus roles se conservan; al reactivar vuelve a entrar.
    const { rows } = await srv.admin.query("SELECT count(*)::int n FROM usuario_roles WHERE usuario_id = $1 AND activo", [u.id]);
    assert.equal(rows[0].n, 1);
    assert.equal((await adminApi("PATCH", `/${u.id}/estado`, { activo: true })).status, 200);
    assert.equal((await entrar(u.email)).status, 200);
  });

  caso("CP-USR-06 último administrador: no se puede dejar el sistema sin administrador", async () => {
    // a) El administrador no puede desactivarse ni quitarse su rol a sí mismo por la API.
    assert.equal((await adminApi("PATCH", `/${A.user.id}/estado`, { activo: false })).status, 403);
    assert.equal((await adminApi("DELETE", `/${A.user.id}/roles/ADMINISTRADOR`)).status, 403);
    // b) Dos administradores intentan desactivarse mutuamente a la vez: queda al menos uno.
    const B = await crearUsuario("ADMINISTRADOR");
    const tB = await token(B.email);
    const otros = (await srv.admin.query(
      `SELECT u.id FROM usuarios u JOIN usuario_roles ur ON ur.usuario_id=u.id AND ur.activo JOIN roles r ON r.id=ur.rol_id
       WHERE r.codigo='ADMINISTRADOR' AND u.activo AND u.id NOT IN ($1,$2)`, [A.user.id, B.id])).rows;
    // Para que la carrera sea real, solo A y B deben ser administradores efectivos.
    for (const o of otros) await adminApi("DELETE", `/${o.id}/roles/ADMINISTRADOR`);
    const [r1, r2] = await Promise.all([
      adminApi("PATCH", `/${B.id}/estado`, { activo: false }),
      adminApi("PATCH", `/${A.user.id}/estado`, { activo: false }, tB),
    ]);
    const { rows } = await srv.admin.query(
      `SELECT count(*)::int n FROM usuarios u JOIN usuario_roles ur ON ur.usuario_id=u.id AND ur.activo
       JOIN roles r ON r.id=ur.rol_id WHERE r.codigo='ADMINISTRADOR' AND u.activo`);
    // Restaurar: A activo (lo garantiza también el after) y B fuera.
    await srv.admin.query("UPDATE usuarios SET activo = TRUE WHERE id = $1", [A.user.id]);
    for (const o of otros) await srv.admin.query(
      `UPDATE usuario_roles SET activo = TRUE, desactivado_en = NULL WHERE usuario_id = $1
       AND rol_id = (SELECT id FROM roles WHERE codigo = 'ADMINISTRADOR')`, [o.id]);
    assert.ok(rows[0].n >= 1, `quedaron ${rows[0].n} administradores efectivos (respuestas ${r1.status}, ${r2.status})`);
    assert.ok(!(r1.status === 200 && r2.status === 200), "no pueden ganar las dos bajas");
    assert.ok([r1.status, r2.status].every((s) => [200, 401, 403, 409].includes(s)), `${r1.status}, ${r2.status}`);
  });

  caso("CP-USR-07 roles compatibles: ADMINISTRADOR + académico sí, ESTUDIANTE + DOCENTE no", async () => {
    const est = await crearUsuario("ESTUDIANTE");
    const admin = await adminApi("POST", `/${est.id}/roles`, { rol: "ADMINISTRADOR" });
    assert.equal(admin.status, 200, JSON.stringify(admin.data));
    assert.deepEqual([...admin.data.data.rolesActivos].sort(), ["ADMINISTRADOR", "ESTUDIANTE"]);
    assert.equal(admin.data.data.rolPrincipal, "ADMINISTRADOR");
    const docente = await adminApi("POST", `/${est.id}/roles`, { rol: "DOCENTE" });
    assert.equal(docente.status, 409, "ESTUDIANTE y DOCENTE no pueden coexistir");
    const otra = await adminApi("POST", `/${est.id}/roles`, { rol: "ADMINISTRADOR" });
    assert.equal(otra.status, 200, "asignar un rol que ya tiene es idempotente");
    assert.equal((await adminApi("POST", `/${est.id}/roles`, { rol: "INVITADO" })).status, 400);
  });

  caso("CP-USR-08 cambio académico con intento abierto: se rechaza hasta entregar el intento", async () => {
    const u = await crearUsuario("ESTUDIANTE");
    const t = await token(u.email);
    const { rows: [ctx] } = await srv.admin.query(
      `SELECT s.id seccion, (SELECT a.id FROM actividades a JOIN temas tm ON tm.id=a.tema_id
          WHERE a.seccion_id=s.id AND tm.nombre='SQL JOIN' ORDER BY a.id LIMIT 1) act
       FROM cursos c JOIN ediciones_curso e ON e.curso_id=c.id JOIN secciones s ON s.edicion_id=e.id
       WHERE c.codigo='DEMO-SQL-007' LIMIT 1`);
    const ins = (await srv.admin.query("SELECT id FROM inscribir_estudiante($1,$2,$3)", [ctx.seccion, u.id, A.user.id])).rows[0].id;
    const start = await srv.api("POST", `/api/mis-inscripciones/${ins}/actividades/${ctx.act}/intentos`, { token: t });
    assert.equal(start.status, 201, JSON.stringify(start.data));
    const cambio = await adminApi("PUT", `/${u.id}/rol-academico`, { rol: "DOCENTE" });
    assert.equal(cambio.status, 409, "hay un intento EN_CURSO");
    assert.equal((await srv.api("GET", "/api/mis-cursos", { token: t })).status, 200, "sigue siendo estudiante");
    await srv.api("POST", `/api/mis-intentos/${start.data.data.intentoId}/entrega`, { token: t });
    const ahora = await adminApi("PUT", `/${u.id}/rol-academico`, { rol: "DOCENTE" });
    assert.equal(ahora.status, 200, JSON.stringify(ahora.data));
    assert.deepEqual(ahora.data.data.rolesActivos, ["DOCENTE"]);
    // Su JWT anterior (rol ESTUDIANTE en el token) ya no abre rutas de estudiante.
    assert.equal((await srv.api("GET", "/api/mis-cursos", { token: t })).status, 403);
    // La inscripción y la nota se conservan.
    const { rows } = await srv.admin.query("SELECT count(*)::int n FROM intentos WHERE inscripcion_id = $1 AND estado = 'CALIFICADO'", [ins]);
    assert.equal(rows[0].n, 1);
  });

  caso("CP-USR-09 revocación docente: pierde sus cursos y su JWT deja de editar contenido", async () => {
    const d = await crearUsuario("DOCENTE");
    const curso = (await srv.admin.query("SELECT id FROM cursos WHERE codigo = 'DEMO-SQL-007'")).rows[0].id;
    await srv.admin.query("INSERT INTO curso_editores (curso_id, usuario_id, asignado_por) VALUES ($1, $2, $3)", [curso, d.id, A.user.id]);
    const t = await token(d.email);
    const antes = await srv.api("GET", "/api/cursos-administrables", { token: t });
    assert.equal(antes.status, 200);
    assert.ok(antes.data.data.some((c) => c.id === curso), "ve el curso que edita");
    const r = await adminApi("DELETE", `/${d.id}/roles/DOCENTE`);
    assert.equal(r.status, 200, JSON.stringify(r.data));
    assert.deepEqual(r.data.data.rolesActivos, []);
    const { rows } = await srv.admin.query("SELECT activo FROM curso_editores WHERE usuario_id = $1", [d.id]);
    assert.ok(rows.every((x) => x.activo === false), "sus asignaciones de editor quedan inactivas");
    const despues = await srv.api("GET", "/api/cursos-administrables", { token: t });
    assert.ok([401, 403].includes(despues.status), `JWT anterior: ${despues.status}`);
    const modulo = await srv.api("POST", `/api/cursos/${curso}/modulos`, { token: t, body: { nombre: "No debería", descripcion: "x", orden: 999 } });
    assert.ok([401, 403].includes(modulo.status), `crear módulo con el JWT anterior: ${modulo.status}`);
  });

  caso("CP-USR-10 JWT emitido antes de retirar ADMINISTRADOR: pierde el acceso administrativo", async () => {
    const u = await crearUsuario("ESTUDIANTE");
    await adminApi("POST", `/${u.id}/roles`, { rol: "ADMINISTRADOR" });
    const t = await token(u.email); // token con rol ADMINISTRADOR
    assert.equal((await adminApi("GET", "", undefined, t)).status, 200);
    assert.equal((await srv.api("DELETE", `/api/admin/usuarios/${u.id}/roles/ADMINISTRADOR`, { token: A.token })).status, 200);
    assert.equal((await adminApi("GET", "", undefined, t)).status, 403, "usuarios: el token viejo ya no administra");
    assert.equal((await srv.api("POST", "/api/cursos", { token: t, body: { codigo: `QA-JWT-${uid()}`.slice(0, 40), nombre: "x", descripcion: "x" } })).status, 403, "cursos");
    assert.equal((await srv.api("GET", "/api/mis-cursos", { token: t })).status, 200, "conserva su rol ESTUDIANTE");
  });

  caso("CP-USR-11 cuenta sin ningún rol activo: su JWT ya no da acceso", async () => {
    const u = await crearUsuario("ESTUDIANTE");
    const t = await token(u.email);
    assert.equal((await adminApi("DELETE", `/${u.id}/roles/ESTUDIANTE`)).status, 200);
    assert.equal((await srv.api("GET", "/api/auth/me", { token: t })).status, 401);
    assert.notEqual((await entrar(u.email)).status, 200);
  });

  caso("CP-USR-12 registro público con registrar_estudiante, también con el cierre 002 aplicado", async () => {
    const email = `qa.inc09.registro.${uid()}@example.com`;
    const r = await srv.api("POST", "/api/auth/register", { body: { nombre: "Registro", apellido: "QA", email, password: PASS, rol: "ADMINISTRADOR" } });
    assert.ok([201, 400].includes(r.status), JSON.stringify(r.data));
    if (r.status === 201) assert.equal(r.data.user.rol, "ESTUDIANTE", "el cliente no elige su rol");
    // Fase B (security/002): sin INSERT directo, el registro debe seguir funcionando.
    const env = { ...process.env, PGHOST: config.pgHost, PGPORT: String(config.pgPort), PGUSER: config.adminUser, PGPASSWORD: config.adminPassword };
    const cierre = spawnSync("psql", ["-X", "-v", "ON_ERROR_STOP=1", "-v", "registro_backend_migrado=true", "-d", config.dbName,
      "-f", path.join(DATABASE_DIR, "security", "002_cerrar_registro_directo.sql")], { env, encoding: "utf8" });
    try {
      assert.equal(cierre.status, 0, cierre.stderr);
      const prueba = spawnSync("psql", ["-X", "-v", "ON_ERROR_STOP=1", "-d", config.dbName,
        "-f", path.join(DATABASE_DIR, "test", "pruebas_cierre_registro_011.sql")], { env, encoding: "utf8" });
      assert.match(prueba.stdout + prueba.stderr, /PRUEBAS CIERRE 011 COMPLETADAS/);
      const email2 = `qa.inc09.cierre.${uid()}@example.com`;
      const r2 = await srv.api("POST", "/api/auth/register", { body: { nombre: "Cierre", apellido: "QA", email: email2, password: PASS } });
      assert.equal(r2.status, 201, `registro con el cierre aplicado: ${JSON.stringify(r2.data)}`);
      assert.equal((await entrar(email2)).status, 200);
    } finally {
      // La base de QA vuelve a la fase A (como la deja preparar_bd) para el resto de las pruebas.
      spawnSync("psql", ["-X", "-d", config.dbName, "-c",
        "GRANT INSERT (nombre, apellido, email, password_hash) ON public.usuarios TO plataforma_backend; " +
        "GRANT INSERT (usuario_id, rol_id, asignado_por) ON public.usuario_roles TO plataforma_backend;"], { env, encoding: "utf8" });
    }
  });
});
