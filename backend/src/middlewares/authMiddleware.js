const jwt = require('jsonwebtoken');
const config = require('../config/config');
const AppError = require('../errors/AppError');
const { PERMISSIONS } = require('../config/permissions');
const userModel = require('../models/userModel');

// Códigos SQL que significan "esta cuenta ya no tiene acceso":
// 42501 cuenta inactiva o sin roles activos, P0002 usuario inexistente.
const NO_ACCESS_CODES = ['42501', 'P0002'];

// Verifica el token y revalida en la base la cuenta y los roles ACTUALES.
// Así un token emitido antes de bloquear la cuenta o revocar un rol pierde
// acceso de inmediato. Encabezado: Authorization: Bearer <token>
const verifyToken = async (req, res, next) => {
  const header = req.headers.authorization || '';
  const [type, token] = header.split(' ');

  if (type !== 'Bearer' || !token) {
    throw new AppError(401, 'Token requerido');
  }

  let payload;
  try {
    payload = jwt.verify(token, config.jwtSecret); // { id, rol, iat, exp }
  } catch (err) {
    throw new AppError(401, 'Token inválido o expirado');
  }

  if (!Number.isInteger(payload.id) || payload.id <= 0) {
    throw new AppError(401, 'Token inválido o expirado');
  }

  let access;
  try {
    access = await userModel.findCurrentAccess(payload.id);
  } catch (err) {
    if (NO_ACCESS_CODES.includes(err.code)) {
      throw new AppError(401, 'La cuenta está inactiva o ya no tiene acceso');
    }
    throw err;
  }
  if (!access) {
    throw new AppError(401, 'La cuenta está inactiva o ya no tiene acceso');
  }

  // El rol sale de la base, no del token.
  req.user = {
    id: payload.id,
    rol: access.rol_principal,
    roles: access.roles_activos,
    iat: payload.iat,
    exp: payload.exp
  };
  next();
};

// Restringe por rol: requireRole(ROLES.DOCENTE, ROLES.ADMINISTRADOR)
const requireRole = (...roles) => (req, res, next) => {
  if (!req.user || !roles.includes(req.user.rol)) {
    throw new AppError(403, 'No tienes permiso para esta acción');
  }
  next();
};

// Restringe por permiso: requirePermission('students:list')
const requirePermission = (permission) => (req, res, next) => {
  const allowed = PERMISSIONS[permission];
  if (!allowed) {
    throw new Error(`Permiso no definido: ${permission}`);
  }
  if (!req.user || !allowed.includes(req.user.rol)) {
    throw new AppError(403, 'No tienes permiso para esta acción');
  }
  next();
};

module.exports = { verifyToken, requireRole, requirePermission };