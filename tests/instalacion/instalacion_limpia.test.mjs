// Instalación completa desde cero, como la haría un integrante nuevo del equipo o el jurado.
//
//   1. Copia limpia del repositorio (git clone del commit actual: sin node_modules, .env ni datos locales).
//   2. Dependencias: npm ci en backend y frontend; entorno virtual de Python con adaptive-engine/requirements.txt.
//   3. Base de datos nueva (motor_adaptativo_instalacion_qa) con las migraciones y seeds de ESA copia.
//   4. Arranque del backend de la copia (node src/server.js) y prueba de humo:
//      salud, login, cursos y una recomendación real del motor con el Python del entorno virtual.
//   5. Compilación del frontend para producción (npm run build).
// Todo se borra al terminar. Necesita Internet (npm y PyPI). Salida en evidencias/logs/instalacion_limpia.log.
import { test, describe, before, after } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import net from "node:net";
import path from "node:path";
import { spawnSync, spawn } from "node:child_process";
import { ROOT_DIR, TESTS_DIR, LOGS_DIR, config, ensureDir } from "../config.mjs";

const DB = "motor_adaptativo_instalacion_qa";
const npm = process.platform === "win32" ? "npm.cmd" : "npm";
const log = [];
let dir;
let backend;
let salidaBackend = "";

function paso(titulo, cmd, args, opts = {}) {
  const t0 = Date.now();
  const r = spawnSync(cmd, args, { encoding: "utf8", maxBuffer: 64 * 1024 * 1024, shell: process.platform === "win32" && cmd === npm, ...opts });
  const seg = ((Date.now() - t0) / 1000).toFixed(1);
  log.push(`### ${titulo} (${seg} s, código ${r.status})\n$ ${cmd} ${args.join(" ")}\n${(r.stdout ?? "").slice(-3000)}${(r.stderr ?? "").slice(-3000)}${r.error ? r.error.message : ""}`);
  return r;
}
const sinRed = (r) => /ENOTFOUND|EAI_AGAIN|ECONNREFUSED|ETIMEDOUT|Could not fetch|No matching distribution|network/i.test(`${r.stdout}${r.stderr}`);

const tieneGit = spawnSync("git", ["--version"]).status === 0 && fs.existsSync(path.join(ROOT_DIR, ".git"));
const BLOCKED = tieneGit ? false : "BLOQUEADO: se necesita git y la carpeta .git del repositorio para clonar una copia limpia";

before(() => {
  if (BLOCKED) return;
  dir = fs.mkdtempSync(path.join(os.tmpdir(), "instalacion-limpia-"));
});

after(async () => {
  if (backend && backend.exitCode === null) backend.kill();
  if (dir) {
    spawnSync("psql", ["-X", "-d", "postgres", "-c", `DROP DATABASE IF EXISTS ${DB} WITH (FORCE)`], {
      env: { ...process.env, PGHOST: config.pgHost, PGPORT: String(config.pgPort), PGUSER: config.adminUser, PGPASSWORD: config.adminPassword },
    });
    fs.rmSync(dir, { recursive: true, force: true });
  }
  ensureDir(LOGS_DIR);
  fs.writeFileSync(path.join(LOGS_DIR, "instalacion_limpia.log"), `${log.join("\n\n")}\n\n### backend de la copia\n${salidaBackend}`, "utf8");
});

describe("Instalación completa desde cero", { skip: BLOCKED }, () => {
  let repo;
  let python;

  test("CP-INS-01 copia limpia → dependencias → base de datos → backend → login y recomendación", async (t) => {
    repo = path.join(dir, "proyecto");
    const clon = paso("git clone (copia limpia del commit actual)", "git", ["clone", "--quiet", "--no-hardlinks", ROOT_DIR, repo]);
    assert.equal(clon.status, 0, clon.stderr);
    assert.ok(!fs.existsSync(path.join(repo, "backend", "node_modules")), "la copia no trae dependencias");

    for (const parte of ["backend", "frontend"]) {
      const r = paso(`npm ci (${parte})`, npm, ["ci", "--no-audit", "--no-fund"], { cwd: path.join(repo, parte) });
      if (r.status !== 0 && sinRed(r)) return t.skip("BLOQUEADO: sin acceso a Internet para descargar paquetes npm");
      assert.equal(r.status, 0, `npm ci en ${parte}: ${r.stderr.slice(-600)}`);
    }

    const venv = path.join(dir, "venv");
    const v = paso("python -m venv", config.python, ["-m", "venv", venv]);
    assert.equal(v.status, 0, v.stderr);
    python = path.join(venv, process.platform === "win32" ? "Scripts/python.exe" : "bin/python");
    const pip = paso("pip install -r adaptive-engine/requirements.txt", python, ["-m", "pip", "install", "-q", "-r", path.join(repo, "adaptive-engine", "requirements.txt")]);
    if (pip.status !== 0 && sinRed(pip)) return t.skip("BLOQUEADO: sin acceso a Internet para descargar paquetes de Python");
    assert.equal(pip.status, 0, pip.stderr.slice(-600));
    const motor = paso("pruebas del motor en el entorno nuevo", python, ["-m", "unittest", "discover", "-s", "tests"], { cwd: path.join(repo, "adaptive-engine") });
    assert.equal(motor.status, 0, `${motor.stdout}${motor.stderr}`.slice(-600));

    // Base de datos nueva con los archivos SQL de la copia limpia.
    const bd = paso("preparar_bd con la carpeta database/ de la copia", process.execPath, [path.join(TESTS_DIR, "scripts", "preparar_bd.mjs")], {
      env: { ...process.env, QA_DB_NAME: DB, QA_DATABASE_DIR: path.join(repo, "database") },
    });
    assert.equal(bd.status, 0, `${bd.stdout}${bd.stderr}`.slice(-800));
    assert.match(bd.stdout, /17 tablas, 1 vista\(s\), 94 funciones/);

    // Backend de la copia, como en producción.
    const puerto = await new Promise((res) => { const s = net.createServer().listen(0, () => { const p = s.address().port; s.close(() => res(p)); }); });
    backend = spawn(process.execPath, ["src/server.js"], {
      cwd: path.join(repo, "backend"),
      env: {
        ...process.env, PORT: String(puerto), DB_HOST: config.pgHost, DB_PORT: String(config.pgPort), DB_NAME: DB,
        DB_USER: config.appUser, DB_PASSWORD: config.appPassword, JWT_SECRET: config.jwtSecret, PYTHON_EXECUTABLE: python,
      },
      stdio: ["ignore", "pipe", "pipe"],
    });
    backend.stdout.on("data", (c) => { salidaBackend += c; });
    backend.stderr.on("data", (c) => { salidaBackend += c; });
    for (let i = 0; i < 100 && !/Servidor corriendo/.test(salidaBackend); i++) await new Promise((r) => setTimeout(r, 100));
    assert.match(salidaBackend, /Servidor corriendo/, salidaBackend);

    const base = `http://127.0.0.1:${puerto}/api`;
    const pedir = async (method, ruta, { token, body } = {}) => {
      const r = await fetch(`${base}${ruta}`, { method, headers: { "Content-Type": "application/json", ...(token ? { Authorization: `Bearer ${token}` } : {}) }, body: body && JSON.stringify(body) });
      return { status: r.status, data: await r.json().catch(() => null) };
    };
    assert.equal((await pedir("GET", "/health")).status, 200);
    const login = await pedir("POST", "/auth/login", { body: { email: config.demoEmail, password: config.demoPassword } });
    assert.equal(login.status, 200, JSON.stringify(login.data));
    const cursos = await pedir("GET", "/mis-cursos", { token: login.data.token });
    assert.equal(cursos.status, 200);
    assert.ok(cursos.data.data.some((c) => c.codigo === "DEMO-SQL-007"));
    const rec = await pedir("POST", `/students/${login.data.user.id}/recommendation`, { token: login.data.token, body: { topic: "SQL SELECT" } });
    assert.equal(rec.status, 200, JSON.stringify(rec.data));
    assert.equal(rec.data.recommendation.accion, "increase_difficulty", "el motor del entorno nuevo responde");
    log.push(`### prueba de humo\nsalud 200 · login 200 · ${cursos.data.data.length} cursos · recomendación ${rec.data.recommendation.accion}`);
  });

  test("CP-INS-03 el frontend de la copia limpia compila para producción", (t) => {
    if (!repo || !fs.existsSync(path.join(repo, "frontend", "node_modules"))) return t.skip("BLOQUEADO: no se instalaron las dependencias del frontend (ver CP-INS-01)");
    const r = paso("npm run build (frontend)", npm, ["run", "build"], { cwd: path.join(repo, "frontend") });
    assert.equal(r.status, 0, `${r.stdout}${r.stderr}`.slice(-1200));
    assert.ok(fs.existsSync(path.join(repo, "frontend", "dist", "index.html")));
  });
});
