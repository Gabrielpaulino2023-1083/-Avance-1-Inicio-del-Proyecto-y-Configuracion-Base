const pool = require('../config/db');

// Cada función SQL de la 011 es atómica. Los casts explícitos evitan
// ambigüedad de tipos cuando se envía NULL.
const q = async (text, params) => (await pool.query(text, params)).rows;

const list = (actor, { activo, rol, busqueda, limite, desplazamiento }) =>
  q('SELECT * FROM public.listar_usuarios_admin($1::INTEGER,$2::BOOLEAN,$3::TEXT,$4::TEXT,$5::INTEGER,$6::INTEGER)',
    [actor, activo ?? null, rol ?? null, busqueda ?? null, limite, desplazamiento]);

const getById = async (actor, id) =>
  (await q('SELECT * FROM public.obtener_usuario($1::INTEGER,$2::INTEGER)', [actor, id]))[0];

const create = async (actor, { nombre, apellido, email, passwordHash, rol }) =>
  (await q('SELECT * FROM public.crear_usuario_admin($1::INTEGER,$2::TEXT,$3::TEXT,$4::TEXT,$5::TEXT,$6::TEXT)',
    [actor, nombre, apellido, email, passwordHash, rol]))[0];

const update = async (actor, id, { nombre, apellido, email }) =>
  (await q('SELECT * FROM public.actualizar_usuario_admin($1::INTEGER,$2::INTEGER,$3::TEXT,$4::TEXT,$5::TEXT)',
    [actor, id, nombre, apellido, email]))[0];

const setStatus = async (actor, id, activo) =>
  (await q('SELECT * FROM public.cambiar_estado_usuario_admin($1::INTEGER,$2::INTEGER,$3::BOOLEAN)',
    [actor, id, activo]))[0];

const assignRole = async (actor, id, rol) =>
  (await q('SELECT * FROM public.asignar_rol_usuario($1::INTEGER,$2::INTEGER,$3::TEXT)',
    [actor, id, rol]))[0];

const removeRole = async (actor, id, rol) =>
  (await q('SELECT * FROM public.desactivar_rol_usuario($1::INTEGER,$2::INTEGER,$3::TEXT)',
    [actor, id, rol]))[0];

const changeAcademicRole = async (actor, id, rol) =>
  (await q('SELECT * FROM public.cambiar_rol_academico($1::INTEGER,$2::INTEGER,$3::TEXT)',
    [actor, id, rol]))[0];

module.exports = { list, getById, create, update, setStatus, assignRole, removeRole, changeAcademicRole };