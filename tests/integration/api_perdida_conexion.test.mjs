// Pérdida de conexión entre el backend y PostgreSQL.
//
// El backend se ejecuta como un proceso aparte (node src/server.js, igual que en
// producción) y se conecta a PostgreSQL a través de un "cable" simulado: un proxy
// TCP de esta prueba. Así se puede, sin tocar el servicio de PostgreSQL:
//   • cortar el cable con conexiones abiertas (reinicio de la BD, caída de red),
//   • dejar la red "colgada" (los paquetes no llegan ni hay respuesta), y
//   • restablecer la conexión para ver si el backend se recupera solo.
// La salida del backend queda en evidencias/logs/backend_perdida_conexion.log.
import { test, describe, before, after } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import net from "node:net";
import path from "node:path";
import { spawn } from "node:child_process";
import { BACKEND_DIR, LOGS_DIR, config, checkDatabase, ensureDir } from "../config.mjs";

const dbProblem = await checkDatabase();
const BLOCKED = dbProblem ? `BLOQUEADO: ${dbProblem}` : false;

// ---------- proxy TCP: el "cable" entre el backend y PostgreSQL ----------
let modo = "normal"; // normal | colgado | rechazar
const sockets = new Set();
const proxy = net.createServer((cliente) => {
  sockets.add(cliente);
  cliente.on("close", () => sockets.delete(cliente));
  cliente.on("error", () => {});
  if (modo === "rechazar") return cliente.destroy();
  if (modo === "colgado") return; // acepta, pero nunca reenvía nada: red colgada
  const bd = net.connect(config.pgPort, config.pgHost);
  sockets.add(bd);
  bd.on("close", () => { sockets.delete(bd); cliente.destroy(); });
  bd.on("error", () => cliente.destroy());
  cliente.on("close", () => bd.destroy());
  cliente.pipe(bd).pipe(cliente);
});
const cortarCable = () => { for (const s of sockets) s.destroy(); };

// ---------- backend en un proceso aparte ----------
let backend;
let salida = "";
let base;
const puertoLibre = () => new Promise((resolve) => {
  const s = net.createServer().listen(0, () => { const p = s.address().port; s.close(() => resolve(p)); });
});
const vivo = () => backend.exitCode === null && backend.signalCode === null;

async function pedir(method, ruta, { token, body, timeoutMs = 15000 } = {}) {
  const t0 = Date.now();
  try {
    const r = await fetch(`${base}${ruta}`, {
      method,
      headers: { "Content-Type": "application/json", ...(token ? { Authorization: `Bearer ${token}` } : {}) },
      body: body ? JSON.stringify(body) : undefined,
      signal: AbortSignal.timeout(timeoutMs),
    });
    return { status: r.status, data: await r.json().catch(() => null), ms: Date.now() - t0 };
  } catch (e) {
    return { status: e.name === "TimeoutError" ? "SIN_RESPUESTA" : "CONEXION_RECHAZADA", error: e.message, ms: Date.now() - t0 };
  }
}
const login = () => pedir("POST", "/api/auth/login", { body: { email: config.demoEmail, password: config.demoPassword } });

let puerto;
async function arrancar() {
  salida += "\n[arrancando el backend]\n";
  backend = spawn(process.execPath, ["src/server.js"], {
    cwd: BACKEND_DIR,
    env: {
      ...process.env, NODE_ENV: "test", PORT: String(puerto),
      DB_HOST: "127.0.0.1", DB_PORT: String(proxy.address().port), DB_NAME: config.dbName,
      DB_USER: config.appUser, DB_PASSWORD: config.appPassword, JWT_SECRET: config.jwtSecret,
      PYTHON_EXECUTABLE: config.python, DB_CONNECT_TIMEOUT_MS: "5000",
    },
    stdio: ["ignore", "pipe", "pipe"],
  });
  const inicio = salida.length;
  backend.stdout.on("data", (c) => { salida += c; });
  backend.stderr.on("data", (c) => { salida += c; });
  backend.on("exit", (code, signal) => { salida += `\n[el proceso del backend terminó: código ${code}, señal ${signal}]\n`; });
  for (let i = 0; i < 100 && !/Servidor corriendo/.test(salida.slice(inicio)); i++) await new Promise((r) => setTimeout(r, 100));
  if (!/Servidor corriendo/.test(salida.slice(inicio))) throw new Error(`El backend no arrancó:\n${salida}`);
}
// Cada prueba empieza con el backend vivo y la red normal (si una prueba anterior lo tumbó, se reinicia).
async function preparar() {
  modo = "normal";
  if (!vivo()) await arrancar();
  const l = await login();
  assert.equal(l.status, 200, JSON.stringify(l));
  return l.data.token;
}
// El pool de pg cierra por sí solo las conexiones inactivas a los 10 s. Esperarlo
// aísla estas pruebas del corte de conexiones abiertas (CP-RED-01).
const esperarPoolVacio = () => new Promise((r) => setTimeout(r, 11000));
const ultimas = () => salida.split("\n").filter(Boolean).slice(-8).join("\n");

before(async () => {
  if (BLOCKED) return;
  await new Promise((r) => proxy.listen(0, "127.0.0.1", r));
  puerto = await puertoLibre();
  base = `http://127.0.0.1:${puerto}`;
  await arrancar();
});

after(async () => {
  if (BLOCKED) return;
  if (backend && vivo()) backend.kill();
  cortarCable();
  await new Promise((r) => proxy.close(r));
  ensureDir(LOGS_DIR);
  fs.writeFileSync(path.join(LOGS_DIR, "backend_perdida_conexion.log"), salida, "utf8");
});

describe("Pérdida de conexión con la base de datos", { skip: BLOCKED }, () => {
  test("CP-RED-01 se corta la conexión con PostgreSQL: el backend no se cae", async () => {
    const token = await preparar();
    assert.equal((await pedir("GET", "/api/mis-cursos", { token })).status, 200);
    // Corte del cable con conexiones abiertas en el pool (como un reinicio de PostgreSQL).
    cortarCable();
    await new Promise((r) => setTimeout(r, 1500));
    assert.ok(vivo(), `El proceso del backend terminó al perder la conexión:\n${ultimas()}`);
  });

  test("CP-RED-02 con la base caída la API responde un error controlado y rápido", async () => {
    const token = await preparar();
    await esperarPoolVacio();
    modo = "rechazar"; // PostgreSQL apagado: rechaza conexiones nuevas
    const r = vivo() ? await pedir("GET", "/api/mis-cursos", { token }) : { status: "BACKEND_CAIDO" };
    modo = "normal";
    assert.ok(vivo(), `el proceso del backend terminó:\n${ultimas()}`);
    assert.ok(typeof r.status === "number" && r.status >= 500, `respuesta: ${JSON.stringify(r)}`);
    assert.ok(r.ms < 10000, `tardó ${r.ms} ms`);
    assert.equal(r.data?.success, false);
    assert.ok(!/ECONNREFUSED|ECONNRESET|at \//.test(JSON.stringify(r.data)), "no filtra detalles internos");
  });

  test("CP-RED-03 red colgada (sin respuesta de la base): la API no se queda esperando", async () => {
    await preparar();
    await esperarPoolVacio();
    modo = "colgado"; // la red no contesta: ni acepta ni rechaza
    // Un login necesita la base: se espera un error en un tiempo razonable, no una espera infinita.
    const r = vivo() ? await login() : { status: "BACKEND_CAIDO" };
    modo = "normal";
    cortarCable();
    assert.notEqual(r.status, "BACKEND_CAIDO", `el proceso del backend terminó:\n${ultimas()}`);
    assert.notEqual(r.status, "SIN_RESPUESTA", `la petición quedó colgada ${r.ms} ms sin respuesta`);
    assert.ok(r.status >= 500, JSON.stringify(r));
  });

  test("CP-RED-04 al volver la conexión el backend se recupera sin reiniciarlo", async () => {
    const token = await preparar();
    const pid = backend.pid;
    cortarCable(); // corte breve
    await new Promise((r) => setTimeout(r, 500));
    let r = { status: "BACKEND_CAIDO" };
    for (let i = 0; i < 5 && vivo(); i++) { // el pool descarta las conexiones muertas y abre nuevas
      r = await pedir("GET", "/api/mis-cursos", { token });
      if (r.status === 200) break;
      await new Promise((res) => setTimeout(res, 500));
    }
    assert.ok(vivo() && backend.pid === pid, `hubo que reiniciar el backend:\n${ultimas()}`);
    assert.equal(r.status, 200, JSON.stringify(r));
  });
});
