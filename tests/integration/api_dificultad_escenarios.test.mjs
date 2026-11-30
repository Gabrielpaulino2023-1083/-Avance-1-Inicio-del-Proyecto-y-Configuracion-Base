// Actividad sugerida por dificultad y escenarios de rendimiento bajo, medio y alto.
//
// Flujo real por la API: el estudiante hace intentos → PostgreSQL califica → el motor
// Python decide (reforzar / mantener / subir) → el backend elige la siguiente
// actividad del tema según su dificultad (migración 009 + actividadSelector.js).
//
// Curso usado: DEMO-DIFICULTAD-009 (seed datos_prueba_dificultad_009.sql), tema
// "SQL JOIN (demo dificultad)" con 4 actividades: Referencia (MEDIA), Básico (BAJA),
// Intermedio (MEDIA) y Avanzado (ALTA), cada una con 2 preguntas de 10 puntos.
import { test, describe, before, after } from "node:test";
import assert from "node:assert/strict";
import { checkDatabase } from "../config.mjs";
import { iniciarServidor } from "../helpers/servidor.mjs";

const dbProblem = await checkDatabase();
const BLOCKED = dbProblem ? `BLOQUEADO: ${dbProblem}` : false;
let srv;
let demo; // { seccionId, temaId, actividades: { REFERENCIA, BAJA, MEDIA, ALTA } }

before(async () => {
  if (BLOCKED) return;
  srv = await iniciarServidor();
  const { rows } = await srv.admin.query(
    `SELECT s.id AS seccion_id, t.id AS tema_id, a.id AS actividad_id, a.titulo, a.dificultad
     FROM cursos c
     JOIN ediciones_curso e ON e.curso_id = c.id
     JOIN secciones s ON s.edicion_id = e.id
     JOIN actividades a ON a.seccion_id = s.id
     JOIN temas t ON t.id = a.tema_id
     WHERE c.codigo = 'DEMO-DIFICULTAD-009'`);
  if (rows.length === 0) throw new Error("Falta el seed DEMO-DIFICULTAD-009 (datos_prueba_dificultad_009.sql)");
  const act = (re) => rows.find((r) => re.test(r.titulo)).actividad_id;
  demo = {
    seccionId: rows[0].seccion_id,
    temaId: rows[0].tema_id,
    actividades: { REFERENCIA: act(/Referencia/), BAJA: act(/Basico/), MEDIA: act(/Intermedio/), ALTA: act(/Avanzado/) },
  };
});
after(async () => { if (!BLOCKED) await srv.cerrar(); });

// Estudiante nuevo inscrito en DEMO-DIFICULTAD-009 (la inscripción la hace la función oficial de 004).
async function estudianteInscrito() {
  const est = await srv.nuevoEstudiante();
  const ad = (await srv.admin.query(
    `SELECT u.id FROM usuarios u JOIN usuario_roles ur ON ur.usuario_id = u.id AND ur.activo
     JOIN roles r ON r.id = ur.rol_id AND r.codigo = 'ADMINISTRADOR' WHERE u.activo ORDER BY u.id LIMIT 1`)).rows[0].id;
  const ins = (await srv.admin.query("SELECT id FROM inscribir_estudiante($1, $2, $3)", [demo.seccionId, est.id, ad])).rows[0].id;
  return { ...est, inscripcionId: ins };
}

// Inicia un intento, responde bien `correctas` preguntas (las demás mal) y lo entrega.
async function hacerIntento(est, actividadId, correctas) {
  const start = await srv.api("POST", `/api/mis-inscripciones/${est.inscripcionId}/actividades/${actividadId}/intentos`, { token: est.token });
  assert.equal(start.status, 201, JSON.stringify(start.data));
  for (const [i, p] of start.data.data.preguntas.entries()) {
    const { rows } = await srv.admin.query("SELECT id, es_correcta FROM opciones_respuestas WHERE pregunta_id = $1 ORDER BY id", [p.preguntaId]);
    const opcion = i < correctas ? rows.find((r) => r.es_correcta) : rows.find((r) => !r.es_correcta);
    const r = await srv.api("PUT", `/api/mis-respuestas/${p.respuestaId}/opciones`, { token: est.token, body: { opciones: [opcion.id] } });
    assert.equal(r.status, 200, JSON.stringify(r.data));
  }
  const entrega = await srv.api("POST", `/api/mis-intentos/${start.data.data.intentoId}/entrega`, { token: est.token });
  assert.equal(entrega.status, 200, JSON.stringify(entrega.data));
  return entrega.data.data;
}

const recomendacion = (est) =>
  srv.api("POST", `/api/mis-inscripciones/${est.inscripcionId}/temas/${demo.temaId}/recomendacion`, { token: est.token });

describe("Escenarios de rendimiento bajo, medio y alto (intentos reales)", { skip: BLOCKED }, () => {
  test("CP-ESC-01 rendimiento bajo: 0 % → reforzar y sugerir una actividad BAJA", async () => {
    const est = await estudianteInscrito();
    const nota = await hacerIntento(est, demo.actividades.REFERENCIA, 0);
    assert.equal(nota.porcentaje, 0);
    const r = await recomendacion(est);
    assert.equal(r.status, 200, JSON.stringify(r.data));
    assert.equal(r.data.data.accion, "reinforce_topic");
    assert.equal(r.data.data.dificultad, "reduced");
    const s = r.data.data.actividadSugerida;
    assert.ok(s, "incluye actividadSugerida");
    assert.equal(s.dificultad, "BAJA");
    assert.equal(s.dificultadObjetivo, "BAJA");
    assert.equal(s.actividadId, demo.actividades.BAJA);
    assert.equal(s.esRepeticion, false);
  });

  test("CP-ESC-02 rendimiento medio: 50 % y 100 % (promedio 75) → mantener y sugerir otra MEDIA", async () => {
    const est = await estudianteInscrito();
    await hacerIntento(est, demo.actividades.REFERENCIA, 1);
    await hacerIntento(est, demo.actividades.REFERENCIA, 2);
    const r = await recomendacion(est);
    assert.equal(r.status, 200, JSON.stringify(r.data));
    assert.equal(r.data.data.mastery, 75);
    assert.equal(r.data.data.accion, "maintain_difficulty");
    assert.equal(r.data.data.dificultad, "current");
    const s = r.data.data.actividadSugerida;
    assert.equal(s.dificultad, "MEDIA");
    assert.equal(s.actividadId, demo.actividades.MEDIA, "elige la otra actividad MEDIA, no repite la referencia");
    assert.equal(s.esRepeticion, false);
  });

  test("CP-ESC-03 rendimiento alto: 100 % al primer intento → subir y sugerir una actividad ALTA", async () => {
    const est = await estudianteInscrito();
    const nota = await hacerIntento(est, demo.actividades.REFERENCIA, 2);
    assert.equal(nota.porcentaje, 100);
    const r = await recomendacion(est);
    assert.equal(r.status, 200, JSON.stringify(r.data));
    assert.equal(r.data.data.accion, "increase_difficulty");
    assert.equal(r.data.data.dificultad, "increased");
    const s = r.data.data.actividadSugerida;
    assert.equal(s.dificultad, "ALTA");
    assert.equal(s.actividadId, demo.actividades.ALTA);
    assert.equal(s.coincideNivel, true);
  });
});

describe("Actividad sugerida por dificultad", { skip: BLOCKED }, () => {
  test("CP-DIF-01 datos del seed 009: el estudiante demo (0 % en la referencia) recibe la actividad BAJA", async () => {
    const E = await srv.sesion("ESTUDIANTE");
    const cursos = await srv.api("GET", "/api/mis-cursos", { token: E.token });
    const insc = cursos.data.data.find((c) => c.codigo === "DEMO-DIFICULTAD-009");
    assert.ok(insc, "el estudiante demo está inscrito en DEMO-DIFICULTAD-009");
    const r = await srv.api("POST", `/api/mis-inscripciones/${insc.inscripcionId}/temas/${demo.temaId}/recomendacion`, { token: E.token });
    assert.equal(r.status, 200, JSON.stringify(r.data));
    assert.equal(r.data.data.accion, "reinforce_topic");
    assert.equal(r.data.data.actividadSugerida.dificultad, "BAJA");
    assert.match(r.data.data.actividadSugerida.titulo, /Basico/);
  });

  test("CP-DIF-02 la actividad sugerida se puede iniciar con la ruta normal de intentos", async () => {
    const est = await estudianteInscrito();
    await hacerIntento(est, demo.actividades.REFERENCIA, 0);
    const s = (await recomendacion(est)).data.data.actividadSugerida;
    const start = await srv.api("POST", `/api/mis-inscripciones/${est.inscripcionId}/actividades/${s.actividadId}/intentos`, { token: est.token });
    assert.equal(start.status, 201, JSON.stringify(start.data));
    assert.ok(start.data.data.preguntas.length > 0);
    // La sugerencia no inició nada por su cuenta: solo existe el intento que pidió el estudiante.
    const { rows } = await srv.admin.query("SELECT count(*)::int n FROM intentos WHERE inscripcion_id = $1 AND actividad_id = $2", [est.inscripcionId, s.actividadId]);
    assert.equal(rows[0].n, 1);
  });

  test("CP-DIF-03 la sugerencia se recalcula con cada intento nuevo", async () => {
    const est = await estudianteInscrito();
    await hacerIntento(est, demo.actividades.REFERENCIA, 0);
    assert.equal((await recomendacion(est)).data.data.actividadSugerida.dificultad, "BAJA");
    // Practica la actividad BAJA con 100 % dos veces: ahora la referencia es BAJA y el promedio sube.
    await hacerIntento(est, demo.actividades.BAJA, 2);
    await hacerIntento(est, demo.actividades.BAJA, 2);
    const r = (await recomendacion(est)).data.data;
    // Promedio (0 + 100 + 100) / 3 = 66.67 → mantener; referencia BAJA → sugiere otra BAJA o la más cercana.
    assert.equal(r.accion, "maintain_difficulty");
    assert.equal(r.actividadSugerida.dificultadObjetivo, "BAJA");
    assert.notEqual(r.actividadSugerida.actividadId, demo.actividades.BAJA, "prefiere otra actividad antes que repetir");
  });

  test("CP-DIF-04 sin actividades clasificadas la recomendación sigue funcionando (actividadSugerida null)", async () => {
    // DEMO-SQL-007 (Jeison) no tiene dificultad clasificada en sus actividades.
    const E = await srv.sesion("ESTUDIANTE");
    const cursos = await srv.api("GET", "/api/mis-cursos", { token: E.token });
    const insc = cursos.data.data.find((c) => c.codigo === "DEMO-SQL-007");
    const tema = (await srv.admin.query(
      `SELECT t.id FROM temas t JOIN modulos m ON m.id = t.modulo_id WHERE m.curso_id = $1 AND t.nombre = 'SQL SELECT'`, [insc.cursoId])).rows[0].id;
    const r = await srv.api("POST", `/api/mis-inscripciones/${insc.inscripcionId}/temas/${tema}/recomendacion`, { token: E.token });
    assert.equal(r.status, 200, JSON.stringify(r.data));
    assert.equal(r.data.data.accion, "increase_difficulty");
    assert.ok("actividadSugerida" in r.data.data, "el campo existe en la respuesta");
    const s = r.data.data.actividadSugerida;
    assert.ok(s === null || ["BAJA", "MEDIA", "ALTA"].includes(s.dificultad), JSON.stringify(s));
  });

  test("CP-DIF-05 un estudiante no recibe sugerencias de la inscripción de otro", async () => {
    const a = await estudianteInscrito();
    await hacerIntento(a, demo.actividades.REFERENCIA, 0);
    const intruso = await srv.nuevoEstudiante();
    const r = await srv.api("POST", `/api/mis-inscripciones/${a.inscripcionId}/temas/${demo.temaId}/recomendacion`, { token: intruso.token });
    assert.equal(r.status, 403);
    assert.ok(!JSON.stringify(r.data).includes("actividadSugerida"));
  });
});
