// Usuarios vistos por el administrador.
// Contrato del backend (GET /api/admin/usuarios): un usuario puede tener
// varios roles activos; rolPrincipal es el de mayor jerarquía.
export type RolUsuario = "ESTUDIANTE" | "DOCENTE" | "ADMINISTRADOR";

export const ROLES_USUARIO: RolUsuario[] = [
  "ESTUDIANTE",
  "DOCENTE",
  "ADMINISTRADOR",
];

export interface UsuarioAdmin {
  id: number;
  nombre: string;
  apellido: string;
  email: string;
  activo: boolean;
  creadoEn: string; // ISO
  rolesActivos: RolUsuario[];
  rolPrincipal: RolUsuario | null;
}

export const esAdministrador = (u: UsuarioAdmin) =>
  u.rolesActivos.includes("ADMINISTRADOR");

// El rol académico es ESTUDIANTE o DOCENTE (no pueden coexistir).
export const rolAcademico = (u: UsuarioAdmin): "ESTUDIANTE" | "DOCENTE" | null =>
  u.rolesActivos.includes("DOCENTE")
    ? "DOCENTE"
    : u.rolesActivos.includes("ESTUDIANTE")
      ? "ESTUDIANTE"
      : null;