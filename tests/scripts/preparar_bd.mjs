// Crea desde cero la base de QA usando SOLO los archivos del repositorio,
// en el orden que indica database/README.md (sección 4):
//   001 → 002 → 003 → security/001 → 004 → … → 009 → 010 → 011 → seeds.
//
// NO se aplica security/002_cerrar_registro_directo.sql: según LEEME_011.md,
// solo se ejecuta cuando el backend ya registre con registrar_estudiante.
//
// Uso:  npm run preparar-bd
// Requiere psql en el PATH y la cuenta administrativa de tests/.env.test.
import { spawnSync } from "node:child_process";
import path from "node:path";
import fs from "node:fs";
import { config, DATABASE_DIR, requireFromBackend, LOGS_DIR, ensureDir } from "../config.mjs";

const bcrypt = requireFromBackend("bcryptjs");

if (!/_qa$/.test(config.dbName)) {
  console.error(`Por seguridad, QA_DB_NAME debe terminar en _qa (recibido: ${config.dbName}).`);
  process.exit(1);
}

const baseEnv = {
  ...process.env,
  PGHOST: config.pgHost,
  PGPORT: String(config.pgPort),
  PGUSER: config.adminUser,
  PGPASSWORD: config.adminPassword,
  PGCLIENTENCODING: "UTF8",
};

const log = [];

function psql(args, { input, db = config.dbName, label } = {}) {
  const result = spawnSync("psql", ["-X", "-v", "ON_ERROR_STOP=1", "-d", db, ...args], {
    env: baseEnv,
    input,
    encoding: "utf8",
  });
  log.push(`### ${label ?? args.join(" ")}\n${result.stdout ?? ""}${result.stderr ?? ""}`);
  if (result.error) {
    throw new Error(`No se pudo ejecutar psql: ${result.error.message}. ¿Está instalado y en el PATH?`);
  }
  if (result.status !== 0) {
    throw new Error(`Falló "${label}":\n${result.stderr}`);
  }
  return result.stdout;
}

const step = (msg) => console.log(`  • ${msg}`);

try {
  console.log(`Preparando la base de QA "${config.dbName}" en ${config.pgHost}:${config.pgPort}`);

  step("Recreando la base de datos de QA");
  psql(["-c", `DROP DATABASE IF EXISTS ${config.dbName} WITH (FORCE)`], { db: "postgres", label: "DROP DATABASE" });
  psql(["-c", `CREATE DATABASE ${config.dbName} ENCODING 'UTF8' TEMPLATE template0`], {
    db: "postgres",
    label: "CREATE DATABASE",
  });

  const files = [
    "migrations/001_estructura_academica_inicial.sql",
    "migrations/002_modulos_temas.sql",
    "migrations/003_actividades_intentos_respuestas.sql",
    "security/001_roles_permisos.sql",
    "migrations/004_inscripcion_estudiantes.sql",
    "migrations/005_crud_cursos.sql",
    "migrations/006_crud_modulos_temas.sql",
    "migrations/007_lectura_contenido_estudiantes.sql",
    "migrations/008_consultas_integracion.sql",
    "migrations/009_dificultad_candidatas.sql",
    "migrations/010_gestion_actividades_cuestionarios.sql",
    "migrations/011_usuarios_roles.sql",
    "seeds/datos_prueba.sql",
    "seeds/datos_prueba_modulos_temas.sql",
  ];
  for (const file of files) {
    step(`Aplicando database/${file}`);
    psql(["-f", path.join(DATABASE_DIR, file)], { label: file });
  }

  // Los seeds de cuentas demo piden el hash bcrypt con \prompt: se lo enviamos por la entrada estándar.
  const seedsConHash = [
    ["seeds/datos_prueba_actividades_intentos.sql", config.demoPassword, "estudiante demo"],
    ["seeds/datos_prueba_administrador.sql", config.adminDemoPassword, "administrador demo"],
    ["seeds/datos_prueba_docente.sql", config.teacherPassword, "docente demo"],
  ];
  for (const [file, password, quien] of seedsConHash) {
    step(`Aplicando database/${file} (${quien} con hash bcrypt real)`);
    psql(["-f", path.join(DATABASE_DIR, file)], { input: `${bcrypt.hashSync(password, 10)}\n`, label: file });
  }

  step("Aplicando database/seeds/datos_prueba_integracion_resultados.sql (curso DEMO-SQL-007)");
  psql(["-f", path.join(DATABASE_DIR, "seeds/datos_prueba_integracion_resultados.sql")], {
    label: "seeds/datos_prueba_integracion_resultados.sql",
  });

  step("Aplicando database/seeds/datos_prueba_dificultad_009.sql (dificultad de actividades)");
  psql(["-f", path.join(DATABASE_DIR, "seeds/datos_prueba_dificultad_009.sql")], {
    label: "seeds/datos_prueba_dificultad_009.sql",
  });

  step("Aplicando database/seeds/datos_prueba_gestion_cuestionarios_010.sql (curso DEMO-CUESTIONARIOS-010)");
  psql(["-f", path.join(DATABASE_DIR, "seeds/datos_prueba_gestion_cuestionarios_010.sql")], {
    label: "seeds/datos_prueba_gestion_cuestionarios_010.sql",
  });

  if (config.appUser !== config.adminUser) {
    step(`Asignando la contraseña de QA al rol ${config.appUser} (APP_DB_PASSWORD)`);
    const escaped = config.appPassword.replace(/'/g, "''");
    psql(["-c", `ALTER ROLE ${config.appUser} PASSWORD '${escaped}'`], { label: "ALTER ROLE (password oculto)" });
  }

  const counts = psql(
    [
      "-tAc",
      `SELECT (SELECT COUNT(*) FROM pg_tables WHERE schemaname='public') || ' tablas, ' ||
              (SELECT COUNT(*) FROM pg_views WHERE schemaname='public') || ' vista(s), ' ||
              (SELECT COUNT(*) FROM pg_proc p JOIN pg_namespace n ON n.oid=p.pronamespace WHERE n.nspname='public') || ' funciones, ' ||
              (SELECT COUNT(*) FROM usuarios) || ' usuarios'`,
    ],
    { label: "conteo de objetos" }
  ).trim();
  console.log(`\nBase de QA lista: ${counts}.`);
  console.log(`Cuentas demo: ${config.demoEmail}, ${config.adminDemoEmail}, ${config.teacherEmail}`);
} catch (error) {
  console.error(`\nERROR: ${error.message}`);
  process.exitCode = 1;
} finally {
  ensureDir(LOGS_DIR);
  fs.writeFileSync(path.join(LOGS_DIR, "preparar_bd.log"), log.join("\n\n"), "utf8");
}
