// Pruebas unitarias del selector de la actividad sugerida (backend/src/services/actividadSelector.js).
// El selector recibe las candidatas de listar_candidatas_actividad (migración 009) y el ajuste del
// motor (reduced / current / increased) y elige la actividad que se le sugiere al estudiante.
//
// Ejecutar: node --test tests/unit/backend
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { BACKEND_DIR, requireFromBackend } from "../../config.mjs";

const archivo = path.join(BACKEND_DIR, "src/services/actividadSelector.js");
const BLOCKED = fs.existsSync(archivo)
  ? false
  : "BLOQUEADO: no existe backend/src/services/actividadSelector.js (actividad sugerida no integrada)";
const { seleccionarActividad } = BLOCKED ? {} : requireFromBackend(archivo);

// Candidatas como las devuelve la base: la referencia es la última actividad calificada (MEDIA).
const ref = { actividad_referencia_id: 10, dificultad_referencia: "MEDIA" };
const fila = (actividad_id, dificultad, titulo = `Actividad ${actividad_id}`) =>
  ({ ...ref, actividad_id, dificultad, titulo });
const candidatas = () => [fila(10, "MEDIA", "Referencia"), fila(11, "BAJA", "Básica"), fila(12, "MEDIA", "Intermedia"), fila(13, "ALTA", "Avanzada")];

describe("Selector de actividad sugerida por dificultad", { skip: BLOCKED }, () => {
  test("CP-SEL-01 cada ajuste del motor apunta al nivel correcto", () => {
    assert.equal(seleccionarActividad(candidatas(), "reduced").dificultad, "BAJA");
    assert.equal(seleccionarActividad(candidatas(), "current").dificultad, "MEDIA");
    assert.equal(seleccionarActividad(candidatas(), "increased").dificultad, "ALTA");
    const r = seleccionarActividad(candidatas(), "increased");
    assert.equal(r.dificultadObjetivo, "ALTA");
    assert.equal(r.coincideNivel, true);
    assert.equal(r.actividadReferenciaId, 10);
  });

  test("CP-SEL-02 prefiere otra actividad antes que repetir la de referencia", () => {
    const r = seleccionarActividad(candidatas(), "current");
    assert.equal(r.actividadId, 12, "elige la otra actividad MEDIA, no la referencia");
    assert.equal(r.esRepeticion, false);
    // Si la única candidata es la referencia, la repite y lo informa.
    const sola = seleccionarActividad([fila(10, "MEDIA")], "current");
    assert.equal(sola.actividadId, 10);
    assert.equal(sola.esRepeticion, true);
  });

  test("CP-SEL-03 sin el nivel exacto elige el más cercano (y el inferior en empate)", () => {
    // Objetivo ALTA pero solo hay BAJA y MEDIA → MEDIA (más cercano).
    const r = seleccionarActividad([fila(10, "MEDIA"), fila(11, "BAJA"), fila(12, "MEDIA")], "increased");
    assert.equal(r.dificultad, "MEDIA");
    assert.equal(r.coincideNivel, false);
    // Objetivo MEDIA con BAJA y ALTA a la misma distancia → BAJA (inferior).
    const empate = seleccionarActividad([fila(10, "MEDIA"), fila(11, "ALTA"), fila(12, "BAJA")], "current");
    assert.equal(empate.dificultad, "BAJA");
  });

  test("CP-SEL-04 los niveles no se salen del rango (BAJA no baja, ALTA no sube)", () => {
    const baja = { actividad_referencia_id: 1, dificultad_referencia: "BAJA" };
    const alta = { actividad_referencia_id: 1, dificultad_referencia: "ALTA" };
    const filasB = [{ ...baja, actividad_id: 1, dificultad: "BAJA", titulo: "a" }, { ...baja, actividad_id: 2, dificultad: "BAJA", titulo: "b" }];
    const filasA = [{ ...alta, actividad_id: 1, dificultad: "ALTA", titulo: "a" }, { ...alta, actividad_id: 2, dificultad: "ALTA", titulo: "b" }];
    assert.equal(seleccionarActividad(filasB, "reduced").dificultadObjetivo, "BAJA");
    assert.equal(seleccionarActividad(filasA, "increased").dificultadObjetivo, "ALTA");
  });

  test("CP-SEL-05 entradas inválidas: lista vacía da null y lo desconocido se rechaza", () => {
    assert.equal(seleccionarActividad([], "current"), null);
    assert.throws(() => seleccionarActividad(candidatas(), "subir"), TypeError);
    assert.throws(() => seleccionarActividad("no es lista", "current"), TypeError);
    const mezcladas = [fila(10, "MEDIA"), { ...fila(11, "BAJA"), actividad_referencia_id: 99 }];
    assert.throws(() => seleccionarActividad(mezcladas, "current"), TypeError, "no mezcla contextos de referencia");
    assert.throws(() => seleccionarActividad([fila(10, "EXPERTA")], "current"), TypeError);
  });

  test("CP-SEL-06 no modifica el arreglo recibido", () => {
    const filas = candidatas();
    const copia = JSON.parse(JSON.stringify(filas));
    seleccionarActividad(filas, "reduced");
    assert.deepEqual(filas, copia);
  });
});
