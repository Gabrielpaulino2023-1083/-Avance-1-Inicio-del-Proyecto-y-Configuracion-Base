const pool = require('../config/db');
const AppError = require('../errors/AppError');

// Si un usuario tiene varios roles activos, se usa el de mayor jerarquía:
// ADMINISTRADOR > DOCENTE > ESTUDIANTE.
const ROLE_PRIORITY = `ORDER BY CASE r.codigo
                         WHEN 'ADMINISTRADOR' THEN 1
                         WHEN 'DOCENTE' THEN 2
                         ELSE 3
                       END`;

const findByEmail = async (email) => {
  const { rows } = await pool.query(
    `SELECT u.id, u.nombre, u.apellido, u.email, u.activo,
            u.password_hash AS "passwordHash", r.codigo AS rol
     FROM usuarios u
     JOIN usuario_roles ur ON ur.usuario_id = u.id AND ur.activo = TRUE
     JOIN roles r ON r.id = ur.rol_id
     WHERE lower(u.email) = lower($1)
     ${ROLE_PRIORITY}
     LIMIT 1`,
    [email]
  );
  return rows[0] || null;
};

const findById = async (id) => {
  const { rows } = await pool.query(
    `SELECT u.id, u.nombre, u.apellido, u.email, u.activo, r.codigo AS rol
     FROM usuarios u
     JOIN usuario_roles ur ON ur.usuario_id = u.id AND ur.activo = TRUE
     JOIN roles r ON r.id = ur.rol_id
     WHERE u.id = $1
     ${ROLE_PRIORITY}
     LIMIT 1`,
    [id]
  );
  return rows[0] || null;
};

// Estado ACTUAL de la cuenta y sus roles (migración 011).
// Lanza 42501 si la cuenta está inactiva o sin roles activos, y P0002 si no existe.
// Devuelve { id, activo, roles_activos: [...], rol_principal }.
const findCurrentAccess = async (id) => {
  const { rows } = await pool.query(
    'SELECT * FROM public.obtener_usuario($1, $1)',
    [id]
  );
  return rows[0] || null;
};

// Registro público: la función SQL fija el rol ESTUDIANTE y crea usuario y rol
// en una sola llamada atómica. El parámetro `rol` se mantiene solo por
// compatibilidad con authService y se rechaza si no es ESTUDIANTE.
const create = async ({ nombre, apellido, email, passwordHash, rol }) => {
  if (rol !== 'ESTUDIANTE') {
    throw new Error('El registro público solo puede crear usuarios ESTUDIANTE.');
  }
  try {
    const { rows } = await pool.query(
      'SELECT * FROM public.registrar_estudiante($1, $2, $3, $4)',
      [nombre, apellido, email, passwordHash]
    );
    const u = rows[0];
    return {
      id: u.id,
      nombre: u.nombre,
      apellido: u.apellido,
      email: u.email,
      rol: u.rol_principal
    };
  } catch (err) {
    // 22023: nombre, apellido o email no cumplen las reglas de la base
    if (err.code === '22023') {
      throw new AppError(400, 'Nombre, apellido o email inválidos');
    }
    throw err; // 23505 (email duplicado) lo traduce el errorHandler a 409
  }
};

module.exports = { findByEmail, findById, findCurrentAccess, create };