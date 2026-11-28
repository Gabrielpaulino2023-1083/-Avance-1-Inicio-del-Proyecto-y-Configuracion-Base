const { z } = require('zod');
const { ROLES, ROLE_VALUES } = require('../config/roles');

const texto50 = (campo) =>
  z.string({ message: `${campo} es obligatorio` })
    .trim()
    .min(1, `${campo} no puede estar vacío`)
    .max(50, `${campo} admite como máximo 50 caracteres`);

const email = z.string({ message: 'El email es obligatorio' })
  .trim()
  .toLowerCase()
  .max(254, 'El email admite como máximo 254 caracteres')
  .email('Email inválido');

const rolEnum = z.enum(ROLE_VALUES, {
  message: `El rol debe ser uno de: ${ROLE_VALUES.join(', ')}`
});

const rolAcademicoEnum = z.enum([ROLES.ESTUDIANTE, ROLES.DOCENTE], {
  message: 'El rol académico debe ser ESTUDIANTE o DOCENTE'
});

// .strict(): rechaza campos que el cliente nunca debe enviar
// (password_hash, asignado_por, actor, etc.).
const createUserDto = z.object({
  nombre: texto50('El nombre'),
  apellido: texto50('El apellido'),
  email,
  password: z.string({ message: 'La contraseña es obligatoria' })
    .min(8, 'La contraseña debe tener al menos 8 caracteres')
    .max(72, 'La contraseña admite como máximo 72 caracteres'),
  rol: rolEnum
}).strict();

const updateUserDto = z.object({
  nombre: texto50('El nombre'),
  apellido: texto50('El apellido'),
  email
}).strict();

const statusDto = z.object({
  activo: z.boolean({ message: 'activo debe ser true o false' })
}).strict();

const roleDto = z.object({ rol: rolEnum }).strict();

const academicRoleDto = z.object({ rol: rolAcademicoEnum }).strict();

const toIso = (d) => (d instanceof Date ? d.toISOString() : d ?? null);

// Ficha segura: nunca incluye password_hash (la función SQL tampoco lo devuelve).
const toUserSummary = (row) => ({
  id: row.id,
  nombre: row.nombre,
  apellido: row.apellido,
  email: row.email,
  activo: row.activo,
  creadoEn: toIso(row.creado_en),
  actualizadoEn: toIso(row.actualizado_en),
  rolesActivos: row.roles_activos ?? [],
  rolPrincipal: row.rol_principal ?? null
});

module.exports = {
  createUserDto, updateUserDto, statusDto, roleDto, academicRoleDto, toUserSummary
};