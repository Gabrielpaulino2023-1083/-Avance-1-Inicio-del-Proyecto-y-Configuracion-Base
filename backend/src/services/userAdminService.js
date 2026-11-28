const bcrypt = require('bcryptjs');
const AppError = require('../errors/AppError');
const model = require('../models/userAdminModel');
const { toUserSummary } = require('../dtos/userAdmin.dto');

// SQLSTATE de las funciones de la 011 -> HTTP. No se expone el texto interno de SQL.
const mapDbError = (err) => {
  switch (err.code) {
    case '42501': throw new AppError(403, 'No tienes permiso para administrar usuarios');
    case '22023': throw new AppError(400, 'Datos inválidos');
    case 'P0002': throw new AppError(404, 'El usuario no existe');
    case '23505': throw new AppError(409, 'Ya existe un usuario con ese email');
    case '55000': throw new AppError(409,
      'La operación no es válida para el estado actual de la cuenta o de sus roles ' +
      '(por ejemplo: debe conservarse al menos un administrador, o ESTUDIANTE y DOCENTE no pueden coexistir)');
    default: throw err;
  }
};

const run = async (fn) => {
  try { return await fn(); } catch (err) { return mapDbError(err); }
};

// Política de la API (la base de datos NO la impone): un administrador no
// cambia su propio estado ni sus propios roles desde este módulo.
const forbidSelf = (actorId, targetId) => {
  if (actorId === targetId) {
    throw new AppError(403, 'No puedes cambiar tu propio estado o roles desde la administración de usuarios');
  }
};

const list = (actor, filters) =>
  run(async () => (await model.list(actor, filters)).map(toUserSummary));

const getById = (actor, id) =>
  run(async () => toUserSummary(await model.getById(actor, id)));

const create = async (actor, { nombre, apellido, email, password, rol }) => {
  // bcrypt ANTES de abrir la llamada SQL: la 011 toma un candado global de usuarios.
  const passwordHash = await bcrypt.hash(password, 10);
  return run(async () =>
    toUserSummary(await model.create(actor, { nombre, apellido, email, passwordHash, rol })));
};

const update = (actor, id, data) =>
  run(async () => toUserSummary(await model.update(actor, id, data)));

const changeStatus = (actor, id, activo) => {
  forbidSelf(actor, id);
  return run(async () => toUserSummary(await model.setStatus(actor, id, activo)));
};

const assignRole = (actor, id, rol) => {
  forbidSelf(actor, id);
  return run(async () => toUserSummary(await model.assignRole(actor, id, rol)));
};

const removeRole = (actor, id, rol) => {
  forbidSelf(actor, id);
  return run(async () => toUserSummary(await model.removeRole(actor, id, rol)));
};

const changeAcademicRole = (actor, id, rol) => {
  forbidSelf(actor, id);
  return run(async () => toUserSummary(await model.changeAcademicRole(actor, id, rol)));
};

module.exports = { list, getById, create, update, changeStatus, assignRole, removeRole, changeAcademicRole };