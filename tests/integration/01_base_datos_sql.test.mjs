// Consolida en la matriz las pruebas SQL del equipo (database/test/).
// Se ejecutan con psql sobre la base de QA, como cuenta administrativa.
// El prefijo 01_ hace que corra ANTES que las pruebas de API: 008 y el seed
// esperan los datos iniciales, sin los intentos que agregan otras pruebas.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { DATABASE_DIR, LOGS_DIR, ROOT_DIR, BACKEND_DIR, config, checkDatabase, ensureDir } from "../config.mjs";

const psqlAvailable = spawnSync("psql", ["--version"], { encoding: "utf8" }).status === 0;
const dbProblem = psqlAvailable ? await checkDatabase() : "psql no está instalado o no está en el PATH";
const BLOCKED = dbProblem ? `BLOQUEADO: ${dbProblem}` : false;

function runSql(file, { stopOnError = true } = {}) {
  const r = spawnSync(
    "psql",
    ["-X", ...(stopOnError ? ["-v", "ON_ERROR_STOP=1"] : []), "-d", config.dbName, "-f", path.join(DATABASE_DIR, "test", file)],
    {
      encoding: "utf8",
      env: {
        ...process.env,
        PGHOST: config.pgHost, PGPORT: String(config.pgPort),
        PGUSER: config.adminUser, PGPASSWORD: config.adminPassword,
        PGCLIENTENCODING: "UTF8", LC_MESSAGES: "C",
      },
    }
  );
  const output = `${r.stdout}\n${r.stderr}`;
  ensureDir(LOGS_DIR);
  fs.writeFileSync(path.join(LOGS_DIR, `sql_${file.replace(".sql", "")}.log`), output, "utf8");
  return { code: r.status, output };
}

// Errores "reales" (descarta los avisos de transacción abortada que siguen al primero).
const realErrors = (output) =>
  output.split("\n").filter((l) => /ERROR:/.test(l) && !/current transaction is aborted|abortada/i.test(l));

describe("Pruebas SQL existentes del repositorio", { skip: BLOCKED }, () => {
  test("CP-BD-01 regresión de la migración 003", () => {
    const { code, output } = runSql("pruebas_migracion_003.sql");
    assert.equal(code, 0, output.slice(-800));
    assert.match(output, /PRUEBAS 003 COMPLETADAS/);
    assert.match(output, /ROLLBACK/);
  });

  test("CP-BD-02 pruebas de la migración 004 (inscripción)", () => {
    const { code, output } = runSql("pruebas_migracion_004.sql");
    assert.equal(code, 0, output.slice(-800));
    for (let i = 1; i <= 7; i++) assert.match(output, new RegExp(`OK ${i}:`));
    assert.match(output, /PRUEBAS 004 COMPLETADAS/);
  });

  test("CP-BD-03 restricciones de integridad: 5 rechazos esperados", () => {
    const { output } = runSql("pruebas_restricciones.sql", { stopOnError: false });
    const errors = realErrors(output);
    assert.equal(errors.length, 5, errors.join("\n"));
  });

  test("CP-BD-04 orden de módulos y temas: 4 rechazos esperados", () => {
    const { output } = runSql("pruebas_temas_modulos.sql", { stopOnError: false });
    const errors = realErrors(output);
    assert.equal(errors.length, 4, errors.join("\n"));
  });

  for (const [id, archivo, marca, titulo] of [
    ["CP-BD-06", "pruebas_migracion_005.sql", /PRUEBAS 005 COMPLETADAS/, "CRUD de cursos (005)"],
    ["CP-BD-07", "pruebas_migracion_006.sql", /PRUEBAS 006 COMPLETADAS/, "CRUD de módulos y temas (006)"],
    ["CP-BD-08", "pruebas_migracion_007.sql", /PRUEBAS 007 COMPLETADAS/, "lectura de contenido del estudiante (007)"],
    ["CP-BD-09", "pruebas_migracion_008.sql", /PRUEBAS 008 COMPLETADAS/, "consultas de integración y motor (008)"],
    ["CP-BD-10", "pruebas_seed_integracion_resultados.sql", /PRUEBAS SEED INTEGRACION COMPLETADAS/, "seed DEMO-SQL-007"],
    ["CP-BD-11", "pruebas_migracion_009.sql", /PRUEBAS 009 COMPLETADAS/, "dificultad y candidatas de actividades (009)"],
    ["CP-BD-12", "pruebas_seed_dificultad_009.sql", /PRUEBAS SEED 009 COMPLETADAS/, "seed de dificultad 009"],
  ]) {
    test(`${id} ${titulo}`, () => {
      const { code, output } = runSql(archivo);
      assert.equal(code, 0, output.slice(-800));
      assert.match(output, marca);
      assert.match(output, /ROLLBACK/);
    });
  }

  test("CP-BD-13 selección de actividad por dificultad (pruebas_seleccion_009.cjs)", () => {
    // Sin NODE_TEST_CONTEXT, el proceso hijo informa en texto normal (TAP) y no al runner de esta prueba.
    const env = { ...process.env };
    delete env.NODE_TEST_CONTEXT;
    const r = spawnSync(process.execPath, ["--test", "--test-reporter=tap", path.join(DATABASE_DIR, "test", "pruebas_seleccion_009.cjs")], { encoding: "utf8", env });
    ensureDir(LOGS_DIR);
    fs.writeFileSync(path.join(LOGS_DIR, "pruebas_seleccion_009.log"), `${r.stdout}\n${r.stderr}`, "utf8");
    assert.equal(r.status, 0, r.stdout.slice(-800));
    assert.match(r.stdout, /# fail 0/);
  });

  test("CP-BD-05 permisos del rol plataforma_backend", () => {
    const { code, output } = runSql("pruebas_permisos.sql");
    assert.equal(code, 0, output);
    // Fila de resultados de psql: " f | f | f | t"
    const row = output.split("\n").find((l) => /^\s*[tf]\s*\|/.test(l));
    assert.ok(row, output);
    assert.deepEqual(row.split("|").map((v) => v.trim()), ["f", "f", "f", "t"]);
  });
});

// ---------------------------------------------------------------------------
// Migraciones 010 (gestión de cuestionarios) y 011 (usuarios y roles, INC-09).
// Se instalan en la base de QA en orden (scripts/preparar_bd.mjs). El cierre del
// registro directo (security/002) NO se aplica: depende del cambio de backend.
// ---------------------------------------------------------------------------

const pgEnv = () => ({
  ...process.env,
  PGHOST: config.pgHost, PGPORT: String(config.pgPort),
  PGUSER: config.adminUser, PGPASSWORD: config.adminPassword,
  PGCLIENTENCODING: "UTF8", LC_MESSAGES: "C",
});

// psql sobre cualquier base; guarda la salida en evidencias/logs/<log>.log
function psqlEn(db, args, log, extra = {}) {
  const r = spawnSync("psql", ["-X", "-v", "ON_ERROR_STOP=1", "-d", db, ...args], { encoding: "utf8", env: pgEnv(), ...extra });
  const output = `${r.stdout}\n${r.stderr}`;
  if (log) { ensureDir(LOGS_DIR); fs.writeFileSync(path.join(LOGS_DIR, `${log}.log`), output, "utf8"); }
  return { code: r.status, output, stdout: r.stdout };
}
const valor = (db, sql) => psqlEn(db, ["-tAc", sql]).stdout.trim();

// Base nueva y vacía para instaladores y concurrencia (nunca la de desarrollo).
function baseNueva(nombre) {
  psqlEn("postgres", ["-c", `DROP DATABASE IF EXISTS ${nombre} WITH (FORCE)`]);
  const r = psqlEn("postgres", ["-c", `CREATE DATABASE ${nombre} ENCODING 'UTF8' TEMPLATE template0`]);
  assert.equal(r.code, 0, r.output);
  return nombre;
}
const borrarBase = (nombre) => psqlEn("postgres", ["-c", `DROP DATABASE IF EXISTS ${nombre} WITH (FORCE)`]);

const INVENTARIO = `SELECT
  (SELECT count(*) FROM pg_tables WHERE schemaname='public') || '|' ||
  (SELECT count(*) FROM pg_proc p JOIN pg_namespace n ON n.oid=p.pronamespace WHERE n.nspname='public') || '|' ||
  (SELECT count(*) FROM pg_trigger t JOIN pg_class c ON c.oid=t.tgrelid JOIN pg_namespace n ON n.oid=c.relnamespace
     WHERE n.nspname='public' AND NOT t.tgisinternal) || '|' ||
  (SELECT count(*) FROM pg_views WHERE schemaname='public') || '|' ||
  coalesce(to_regtype('public.usuario_resumen_011')::text,'sin tipo')`;
// database/README.md: 17 tablas, 94 funciones propias, 15 triggers, 1 vista y el tipo de 011.
const INVENTARIO_ESPERADO = "17|94|15|1|usuario_resumen_011";

describe("Migraciones 010 y 011 en la base de QA", { skip: BLOCKED }, () => {
  for (const [id, archivo, marca, oks, titulo] of [
    ["CP-BD-14", "pruebas_migracion_010.sql", /PRUEBAS 010 COMPLETADAS/, 67, "gestión de actividades y cuestionarios (010)"],
    ["CP-BD-15", "pruebas_migracion_011.sql", /PRUEBAS 011 COMPLETADAS/, 49, "usuarios y roles (011)"],
  ]) {
    test(`${id} ${titulo}`, () => {
      const { code, output } = runSql(archivo);
      assert.equal(code, 0, output.slice(-800));
      assert.match(output, marca);
      const n = (output.match(new RegExp(`NOTICE:  OK ${id === "CP-BD-14" ? "010" : "011"}:`, "g")) || []).length;
      assert.equal(n, oks, `comprobaciones OK esperadas: ${oks}`);
      assert.match(output, /ROLLBACK/);
    });
  }

  test("CP-BD-16 seed DEMO-CUESTIONARIOS-010 (docente autorizado y lectura del estudiante)", () => {
    const { code, output } = runSql("pruebas_seed_010.sql");
    assert.equal(code, 0, output.slice(-800));
    assert.match(output, /PRUEBAS SEED 010 COMPLETADAS/);
  });

  test("CP-BD-17 inventario después de 001–011: tablas, funciones, triggers, vista y tipo", () => {
    assert.equal(valor(config.dbName, INVENTARIO), INVENTARIO_ESPERADO);
  });

  test("CP-BD-18 el cierre del registro directo (security/002) no se aplica sin confirmación", () => {
    const antes = valor(config.dbName, "SELECT has_any_column_privilege('plataforma_backend','public.usuarios','INSERT')");
    const r = psqlEn(config.dbName, ["-f", path.join(DATABASE_DIR, "security", "002_cerrar_registro_directo.sql")], "sql_cierre_registro_sin_confirmar");
    const despues = valor(config.dbName, "SELECT has_any_column_privilege('plataforma_backend','public.usuarios','INSERT')");
    assert.notEqual(r.code, 0, "sin registro_backend_migrado=true el script debe detenerse");
    assert.match(r.output, /Migrar primero userModel\.create/);
    assert.equal(antes, "t", "fase A de 011: el backend actual todavía registra con INSERT");
    assert.equal(despues, "t", "no cambió ningún permiso");
  });
});

describe("Concurrencia 010 y 011 en bases aisladas (scripts del equipo)", { skip: BLOCKED }, () => {
  // Reproduce lo que hace ejecutar_concurrencia_010_011.ps1, pero multiplataforma:
  // base nueva, instalador de la versión, variables de aislamiento y el script .cjs.
  for (const [id, v, carreras, titulo] of [
    ["CP-BD-19", "010", "cuatro carreras y dos verificaciones", "concurrencia 010: edición simultánea de cuestionarios"],
    ["CP-BD-20", "011", "cinco carreras y cuatro comprobaciones", "concurrencia 011: último administrador y roles simultáneos"],
  ]) {
    test(`${id} ${titulo}`, () => {
      const db = baseNueva(`motor_adaptativo_revision${v}_concurrencia`);
      try {
        const inst = psqlEn(db, ["-f", path.join(DATABASE_DIR, "test", `instalar_revision_${v}.sql`)], `sql_instalar_revision_${v}`,
          { cwd: path.join(DATABASE_DIR, "test") });
        assert.equal(inst.code, 0, inst.output.slice(-800));
        const env = {
          ...process.env, DB_HOST: config.pgHost, DB_PORT: String(config.pgPort), DB_NAME: db,
          DB_USER: config.adminUser, DB_PASSWORD: config.adminPassword, [`BD${v}_VALIDACION_AISLADA`]: "SI",
          [`BD${v}_PG_MODULE`]: requireFromBackendPath("pg"),
        };
        delete env.NODE_TEST_CONTEXT;
        const r = spawnSync(process.execPath, [path.join(DATABASE_DIR, "test", `pruebas_concurrencia_${v}.cjs`)],
          { cwd: ROOT_DIR, env, encoding: "utf8", timeout: 120000 });
        ensureDir(LOGS_DIR);
        fs.writeFileSync(path.join(LOGS_DIR, `concurrencia_${v}.log`), `${r.stdout}\n${r.stderr}`, "utf8");
        assert.equal(r.status, 0, (r.stdout + r.stderr).slice(-800));
        assert.match(r.stdout, new RegExp(`PRUEBAS CONCURRENCIA ${v} COMPLETADAS: ${carreras}`));
      } finally {
        borrarBase(db);
      }
    });
  }
});

describe("Instalación de la base de datos desde cero", { skip: BLOCKED }, () => {
  test("CP-INS-02 instalador oficial 001–011 en una base vacía y rechazo de una base con datos", () => {
    const db = baseNueva("motor_adaptativo_revision_instalacion");
    try {
      const r = psqlEn(db, ["-f", path.join(DATABASE_DIR, "test", "instalar_revision_011.sql")], "sql_instalacion_desde_cero",
        { cwd: path.join(DATABASE_DIR, "test") });
      assert.equal(r.code, 0, r.output.slice(-800));
      assert.equal(valor(db, INVENTARIO), INVENTARIO_ESPERADO);
      assert.equal(valor(db, "SELECT count(*) FROM usuarios"), "0", "el instalador no crea cuentas");
      // Segunda ejecución sobre la misma base: debe negarse (no reinstala encima).
      const otra = psqlEn(db, ["-f", path.join(DATABASE_DIR, "test", "instalar_revision_011.sql")], null,
        { cwd: path.join(DATABASE_DIR, "test") });
      assert.notEqual(otra.code, 0, "no debe reinstalar sobre una base con tablas");
      assert.equal(valor(db, INVENTARIO), INVENTARIO_ESPERADO, "la base quedó intacta");
    } finally {
      borrarBase(db);
    }
  });
});

function requireFromBackendPath(mod) {
  return path.join(BACKEND_DIR, "node_modules", mod);
}
