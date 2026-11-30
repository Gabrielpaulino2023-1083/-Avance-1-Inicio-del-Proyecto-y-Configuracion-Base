// Conexiones simultáneas contra el backend real (Express + PostgreSQL + motor Python).
//
// Cada prueba lanza varias peticiones AL MISMO TIEMPO (Promise.all) y comprueba que:
//   • ninguna falla por la concurrencia (sin 500, sin respuestas mezcladas), y
//   • las reglas de negocio se cumplen aunque las peticiones compitan
//     (un solo registro por correo, una sola entrega por intento, etc.).
// Los tiempos se guardan en evidencias/logs/concurrencia_http.json.
import { test, describe, before, after } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { checkDatabase, LOGS_DIR, ensureDir, resetAuthRateLimit } from "../config.mjs";
import { iniciarServidor } from "../helpers/servidor.mjs";

const dbProblem = await checkDatabase();
const BLOCKED = dbProblem ? `BLOQUEADO: ${dbProblem}` : false;
let srv;
const tiempos = {};

before(async () => { if (!BLOCKED) srv = await iniciarServidor(); });
after(async () => {
  if (BLOCKED) return;
  await srv.cerrar();
  ensureDir(LOGS_DIR);
  fs.writeFileSync(path.join(LOGS_DIR, "concurrencia_http.json"), JSON.stringify(tiempos, null, 2), "utf8");
});

// Lanza `n` peticiones a la vez y mide cuánto tarda el grupo y la más lenta.
async function simultaneas(nombre, n, fn) {
  const t0 = Date.now();
  const res = await Promise.all(Array.from({ length: n }, async (_, i) => {
    const t = Date.now();
    const r = await fn(i);
    return { ...r, ms: Date.now() - t };
  }));
  tiempos[nombre] = { peticiones: n, total_ms: Date.now() - t0, mas_lenta_ms: Math.max(...res.map((r) => r.ms)) };
  return res;
}
const cuenta = (res, status) => res.filter((r) => r.status === status).length;
const codigos = (res) => res.map((r) => r.status).join(",");

// Inscripción y tema SQL JOIN del estudiante demo en DEMO-SQL-007.
async function contextoDemo(E) {
  const cursos = await srv.api("GET", "/api/mis-cursos", { token: E.token });
  const insc = cursos.data.data.find((c) => c.codigo === "DEMO-SQL-007");
  const tema = (await srv.admin.query(
    `SELECT t.id FROM temas t JOIN modulos m ON m.id = t.modulo_id WHERE m.curso_id = $1 AND t.nombre = 'SQL JOIN'`, [insc.cursoId])).rows[0].id;
  return { insc, tema };
}

describe("Conexiones simultáneas", { skip: BLOCKED }, () => {
  test("CP-CON-01 60 lecturas simultáneas de los tres roles responden bien", async () => {
    const E = await srv.sesion("ESTUDIANTE");
    const D = await srv.sesion("DOCENTE");
    const A = await srv.sesion("ADMINISTRADOR");
    const rutas = [
      [E, "/api/mis-cursos"], [E, `/api/students/${E.user.id}/progress`], [E, "/api/auth/me"],
      [D, "/api/cursos-administrables"], [A, "/api/cursos"], [A, "/api/auth/me"],
    ];
    const res = await simultaneas("CP-CON-01 lecturas", 60, (i) => {
      const [s, ruta] = rutas[i % rutas.length];
      return srv.api("GET", ruta, { token: s.token });
    });
    assert.equal(cuenta(res, 200), 60, codigos(res));
    // Cada respuesta de /me corresponde al token que la pidió (no se mezclan sesiones).
    for (const [i, r] of res.entries()) {
      const [s, ruta] = rutas[i % rutas.length];
      if (ruta === "/api/auth/me") assert.equal(r.data.user.id, s.user.id);
    }
  });

  test("CP-CON-02 15 recomendaciones simultáneas (15 procesos del motor) dan el mismo resultado", async () => {
    const E = await srv.sesion("ESTUDIANTE");
    const { insc, tema } = await contextoDemo(E);
    const res = await simultaneas("CP-CON-02 recomendaciones", 15, () =>
      srv.api("POST", `/api/mis-inscripciones/${insc.inscripcionId}/temas/${tema}/recomendacion`, { token: E.token }));
    assert.equal(cuenta(res, 200), 15, codigos(res));
    const acciones = new Set(res.map((r) => `${r.data.data.accion}|${r.data.data.mastery}`));
    assert.equal(acciones.size, 1, `resultados distintos: ${[...acciones]}`);
  });

  test("CP-CON-03 registros simultáneos: con el mismo correo solo uno se crea", async () => {
    resetAuthRateLimit();
    const email = `qa.carrera.${Date.now()}@example.com`;
    const res = await simultaneas("CP-CON-03 registro mismo correo", 5, () =>
      srv.api("POST", "/api/auth/register", { body: { nombre: "Carrera", apellido: "QA", email, password: "ClaveSegura-1" } }));
    assert.equal(cuenta(res, 201), 1, codigos(res));
    assert.equal(cuenta(res, 409), 4, codigos(res));
    const { rows } = await srv.admin.query("SELECT count(*)::int n FROM usuarios WHERE lower(email) = $1", [email]);
    assert.equal(rows[0].n, 1, "una sola cuenta en PostgreSQL");
    // Y 5 correos distintos a la vez se crean todos.
    resetAuthRateLimit();
    const distintos = await simultaneas("CP-CON-03 registro correos distintos", 5, (i) =>
      srv.api("POST", "/api/auth/register", { body: { nombre: "Carrera", apellido: "QA", email: `qa.par${i}.${Date.now()}@example.com`, password: "ClaveSegura-1" } }));
    assert.equal(cuenta(distintos, 201), 5, codigos(distintos));
    resetAuthRateLimit();
  });

  test("CP-CON-04 iniciar el mismo intento a la vez deja un solo intento abierto", async () => {
    const est = await srv.nuevoEstudiante();
    // Inscripción en DEMO-SQL-007 con la función oficial.
    const { rows: [ctx] } = await srv.admin.query(
      `SELECT s.id seccion, (SELECT u.id FROM usuarios u JOIN usuario_roles ur ON ur.usuario_id=u.id AND ur.activo
         JOIN roles r ON r.id=ur.rol_id AND r.codigo='ADMINISTRADOR' WHERE u.activo ORDER BY u.id LIMIT 1) ad,
         (SELECT a.id FROM actividades a JOIN temas t ON t.id=a.tema_id WHERE a.seccion_id=s.id AND t.nombre='SQL JOIN' ORDER BY a.id LIMIT 1) act
       FROM cursos c JOIN ediciones_curso e ON e.curso_id=c.id JOIN secciones s ON s.edicion_id=e.id
       WHERE c.codigo='DEMO-SQL-007' LIMIT 1`);
    const ins = (await srv.admin.query("SELECT id FROM inscribir_estudiante($1,$2,$3)", [ctx.seccion, est.id, ctx.ad])).rows[0].id;
    const res = await simultaneas("CP-CON-04 iniciar intento", 6, () =>
      srv.api("POST", `/api/mis-inscripciones/${ins}/actividades/${ctx.act}/intentos`, { token: est.token }));
    assert.equal(res.filter((r) => r.status >= 500).length, 0, codigos(res));
    assert.equal(cuenta(res, 201), 1, codigos(res));
    assert.equal(cuenta(res, 409), 5, `los demás reciben 409 (ya hay un intento abierto): ${codigos(res)}`);
    const { rows } = await srv.admin.query(
      "SELECT count(*)::int n FROM intentos WHERE inscripcion_id = $1 AND actividad_id = $2 AND estado = 'EN_CURSO'", [ins, ctx.act]);
    assert.equal(rows[0].n, 1, "un solo intento EN_CURSO");
    // Todas las respuestas correctas apuntan al mismo intento.
    const ids = new Set(res.filter((r) => r.status === 201 || r.status === 200).map((r) => r.data.data.intentoId));
    assert.equal(ids.size, 1, `intentos distintos: ${[...ids]}`);
  });

  test("CP-CON-05 entregar el mismo intento 8 veces a la vez: se califica una sola vez", async () => {
    // entregar_intento (003) bloquea la fila (FOR UPDATE) y es idempotente: si el intento ya
    // se entregó, devuelve el mismo resultado. Se espera: todas 200 con la MISMA nota y fecha.
    const E = await srv.sesion("ESTUDIANTE");
    const { insc, tema } = await contextoDemo(E);
    const acts = await srv.api("GET", `/api/mis-inscripciones/${insc.inscripcionId}/temas/${tema}/actividades`, { token: E.token });
    const act = acts.data.data.find((a) => a.finalidad === "PRACTICA") ?? acts.data.data[0];
    const start = await srv.api("POST", `/api/mis-inscripciones/${insc.inscripcionId}/actividades/${act.id}/intentos`, { token: E.token });
    assert.ok([200, 201].includes(start.status), JSON.stringify(start.data));
    const intento = start.data.data.intentoId;
    const res = await simultaneas("CP-CON-05 entrega", 8, () =>
      srv.api("POST", `/api/mis-intentos/${intento}/entrega`, { token: E.token }));
    assert.equal(cuenta(res, 200), 8, codigos(res));
    const resultados = new Set(res.map((r) => JSON.stringify(r.data.data)));
    assert.equal(resultados.size, 1, `respuestas distintas: ${[...resultados].join(" | ")}`);
    const { rows } = await srv.admin.query("SELECT estado, entregado_en FROM intentos WHERE id = $1", [intento]);
    assert.equal(rows[0].estado, "CALIFICADO");
  });

  test("CP-CON-06 guardar respuestas a la misma pregunta a la vez deja una selección coherente", async () => {
    const E = await srv.sesion("ESTUDIANTE");
    const { insc, tema } = await contextoDemo(E);
    const acts = await srv.api("GET", `/api/mis-inscripciones/${insc.inscripcionId}/temas/${tema}/actividades`, { token: E.token });
    const act = acts.data.data.find((a) => a.finalidad === "PRACTICA") ?? acts.data.data[0];
    const start = await srv.api("POST", `/api/mis-inscripciones/${insc.inscripcionId}/actividades/${act.id}/intentos`, { token: E.token });
    const p = start.data.data.preguntas[0];
    const opciones = p.opciones.map((o) => o.id);
    const res = await simultaneas("CP-CON-06 respuestas", 10, (i) =>
      srv.api("PUT", `/api/mis-respuestas/${p.respuestaId}/opciones`, { token: E.token, body: { opciones: [opciones[i % opciones.length]] } }));
    assert.equal(res.filter((r) => r.status >= 500).length, 0, codigos(res));
    assert.equal(cuenta(res, 200), 10, codigos(res));
    const { rows } = await srv.admin.query("SELECT opcion_id FROM respuesta_opciones WHERE respuesta_id = $1", [p.respuestaId]);
    assert.equal(rows.length, 1, `queda exactamente una opción guardada: ${JSON.stringify(rows)}`);
    assert.ok(opciones.includes(rows[0].opcion_id));
    await srv.api("POST", `/api/mis-intentos/${start.data.data.intentoId}/entrega`, { token: E.token });
  });

  test("CP-CON-07 crear cursos con el mismo código a la vez: solo uno se crea", async () => {
    const A = await srv.sesion("ADMINISTRADOR");
    const codigo = `QA-CON-${Date.now().toString(36).toUpperCase()}`;
    const res = await simultaneas("CP-CON-07 cursos mismo código", 6, () =>
      srv.api("POST", "/api/cursos", { token: A.token, body: { codigo, nombre: "Concurrencia", descripcion: "QA" } }));
    assert.equal(cuenta(res, 201), 1, codigos(res));
    assert.equal(cuenta(res, 409), 5, codigos(res));
    const { rows } = await srv.admin.query("SELECT count(*)::int n FROM cursos WHERE codigo = $1", [codigo]);
    assert.equal(rows[0].n, 1);
  });
});
