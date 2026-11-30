const AppError = require('../errors/AppError');
const { parseId } = require('../errors/helpers');
const { ROLE_VALUES } = require('../config/roles');
const service = require('../services/userAdminService');

const parseRole = (value) => {
  if (!ROLE_VALUES.includes(value)) {
    throw new AppError(400, `El rol debe ser uno de: ${ROLE_VALUES.join(', ')}`);
  }
  return value;
};

const list = async (req, res) => {
  const { activo, rol, busqueda } = req.query;
  let activoFiltro = null;
  if (activo !== undefined) {
    if (activo !== 'true' && activo !== 'false') throw new AppError(400, 'activo debe ser true o false');
    activoFiltro = activo === 'true';
  }
  const rolFiltro = rol !== undefined ? parseRole(rol) : null;
  const texto = typeof busqueda === 'string' && busqueda.trim() ? busqueda.trim() : null;
  if (texto && texto.length > 254) throw new AppError(400, 'La búsqueda es demasiado larga');

  const limite = req.query.limite ? Number(req.query.limite) : 50;
  const desplazamiento = req.query.desplazamiento ? Number(req.query.desplazamiento) : 0;
  if (!Number.isInteger(limite) || limite < 1 || limite > 100 ||
      !Number.isInteger(desplazamiento) || desplazamiento < 0) {
    throw new AppError(400, 'Paginación inválida');
  }
  const data = await service.list(req.user.id, {
    activo: activoFiltro, rol: rolFiltro, busqueda: texto, limite, desplazamiento
  });
  res.json({ success: true, data });
};

const getById = async (req, res) => {
  const data = await service.getById(req.user.id, parseId(req.params.id, 'usuario'));
  res.json({ success: true, data });
};

const create = async (req, res) => {
  const data = await service.create(req.user.id, req.body);
  res.status(201).json({ success: true, data });
};

const update = async (req, res) => {
  const data = await service.update(req.user.id, parseId(req.params.id, 'usuario'), req.body);
  res.json({ success: true, data });
};

const changeStatus = async (req, res) => {
  const data = await service.changeStatus(req.user.id, parseId(req.params.id, 'usuario'), req.body.activo);
  res.json({ success: true, data });
};

const assignRole = async (req, res) => {
  const data = await service.assignRole(req.user.id, parseId(req.params.id, 'usuario'), req.body.rol);
  res.json({ success: true, data });
};

const removeRole = async (req, res) => {
  const data = await service.removeRole(
    req.user.id, parseId(req.params.id, 'usuario'), parseRole(req.params.rol));
  res.json({ success: true, data });
};

const changeAcademicRole = async (req, res) => {
  const data = await service.changeAcademicRole(
    req.user.id, parseId(req.params.id, 'usuario'), req.body.rol);
  res.json({ success: true, data });
};

module.exports = { list, getById, create, update, changeStatus, assignRole, removeRole, changeAcademicRole };