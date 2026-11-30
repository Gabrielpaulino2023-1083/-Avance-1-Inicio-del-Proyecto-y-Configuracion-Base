import {
  esAdministrador,
  type RolUsuario,
  type UsuarioAdmin,
} from "../types/userAdmin";
import { request, USE_MOCK } from "./http";

// La pantalla se muestra con datos simulados o, con la API real, cuando se
// activa VITE_ENABLE_USER_ADMIN=true (el backend debe tener las rutas
// /api/admin/usuarios y la base la migración 011).
export const USER_ADMIN_ENABLED =
  USE_MOCK || import.meta.env.VITE_ENABLE_USER_ADMIN === "true";

// ---------- Simulación (localStorage) ----------

// v2: la forma del usuario cambió (rolesActivos en lugar de un solo rol).
const STORAGE_KEY = "adaptativo.usuarios.v2";
const wait = (ms = 350) => new Promise((resolve) => setTimeout(resolve, ms));
const now = () => new Date().toISOString();

const PRIORIDAD: RolUsuario[] = ["ADMINISTRADOR", "DOCENTE", "ESTUDIANTE"];
const principal = (roles: RolUsuario[]) =>
  PRIORIDAD.find((r) => roles.includes(r)) ?? null;

function usuario(
  id: number,
  nombre: string,
  apellido: string,
  email: string,
  roles: RolUsuario[],
  activo = true
): UsuarioAdmin {
  return {
    id,
    nombre,
    apellido,
    email,
    activo,
    creadoEn: now(),
    rolesActivos: roles,
    rolPrincipal: principal(roles),
  };
}

function seed(): UsuarioAdmin[] {
  return [
    usuario(1, "Estudiante", "", "estudiante@example.com", ["ESTUDIANTE"]),
    usuario(2, "Docente", "", "docente@example.com", ["DOCENTE"]),
    usuario(3, "Administrador", "", "administrador@example.com", ["ADMINISTRADOR"]),
    usuario(4, "Ana", "Pérez", "ana.perez@example.com", ["ESTUDIANTE"]),
    usuario(5, "Luis", "Gómez", "luis.gomez@example.com", ["ESTUDIANTE"], false),
    usuario(6, "Marta", "Díaz", "marta.diaz@example.com", ["DOCENTE"]),
  ];
}

function load(): UsuarioAdmin[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw) as UsuarioAdmin[];
  } catch {
    /* si el almacenamiento falla, se usan los datos de ejemplo */
  }
  return seed();
}

function save(users: UsuarioAdmin[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
  } catch {
    /* sin almacenamiento: los cambios duran mientras la página esté abierta */
  }
}

const activeAdmins = (users: UsuarioAdmin[]) =>
  users.filter((u) => esAdministrador(u) && u.activo).length;

const SELF_ERROR =
  "No puedes cambiar tu propio estado o roles desde la administración de usuarios.";
const LAST_ADMIN_ERROR =
  "La operación no es válida: debe conservarse al menos un administrador activo.";

// Mismas reglas que el backend: nadie cambia su propio estado o roles,
// siempre queda un administrador activo y ESTUDIANTE y DOCENTE no coexisten.
async function mockUpdate(
  id: number,
  actorId: number,
  change: (target: UsuarioAdmin, users: UsuarioAdmin[]) => RolUsuario[] | boolean
): Promise<UsuarioAdmin> {
  await wait();
  const users = load();
  const index = users.findIndex((u) => u.id === id);
  if (index < 0) throw new Error("El usuario no existe.");
  const target = users[index];
  if (target.id === actorId) throw new Error(SELF_ERROR);

  const result = change(target, users);
  const next =
    typeof result === "boolean"
      ? { ...target, activo: result }
      : { ...target, rolesActivos: result, rolPrincipal: principal(result) };

  users[index] = next;
  if (activeAdmins(users) < 1) throw new Error(LAST_ADMIN_ERROR);
  save(users);
  return next;
}

async function mockList(): Promise<UsuarioAdmin[]> {
  await wait();
  return load();
}

// ---------- API real ----------

interface Wrapped<T> {
  success: boolean;
  data: T;
}

// El backend no devuelve el total: se piden páginas de 100 hasta que llegue
// una con menos de 100 (esa es la última).
const PAGE = 100;
const MAX_PAGES = 20;

// ---------- Funciones públicas ----------

export async function listUsuarios(token: string | null): Promise<UsuarioAdmin[]> {
  if (USE_MOCK) return mockList();
  const all: UsuarioAdmin[] = [];
  for (let page = 0; page < MAX_PAGES; page++) {
    const res = await request<Wrapped<UsuarioAdmin[]>>(
      `/admin/usuarios?limite=${PAGE}&desplazamiento=${page * PAGE}`,
      { token }
    );
    all.push(...res.data);
    if (res.data.length < PAGE) break;
  }
  return all;
}

// Cambia entre ESTUDIANTE y DOCENTE; conserva ADMINISTRADOR si lo tiene.
// actorId solo lo usa la simulación; con la API real el backend toma al
// administrador del token.
export async function changeRolAcademico(
  token: string | null,
  id: number,
  rol: "ESTUDIANTE" | "DOCENTE",
  actorId: number
): Promise<UsuarioAdmin> {
  if (USE_MOCK) {
    return mockUpdate(id, actorId, (target) => [
      ...target.rolesActivos.filter((r) => r === "ADMINISTRADOR"),
      rol,
    ]);
  }
  const res = await request<Wrapped<UsuarioAdmin>>(
    `/admin/usuarios/${id}/rol-academico`,
    { method: "PUT", body: { rol }, token }
  );
  return res.data;
}

// Agrega o quita el rol ADMINISTRADOR sin tocar el rol académico.
export async function setAdministrador(
  token: string | null,
  id: number,
  esAdmin: boolean,
  actorId: number
): Promise<UsuarioAdmin> {
  if (USE_MOCK) {
    return mockUpdate(id, actorId, (target) =>
      esAdmin
        ? [...target.rolesActivos.filter((r) => r !== "ADMINISTRADOR"), "ADMINISTRADOR"]
        : target.rolesActivos.filter((r) => r !== "ADMINISTRADOR")
    );
  }
  const res = esAdmin
    ? await request<Wrapped<UsuarioAdmin>>(`/admin/usuarios/${id}/roles`, {
        method: "POST",
        body: { rol: "ADMINISTRADOR" },
        token,
      })
    : await request<Wrapped<UsuarioAdmin>>(
        `/admin/usuarios/${id}/roles/ADMINISTRADOR`,
        { method: "DELETE", token }
      );
  return res.data;
}

export async function changeUsuarioActivo(
  token: string | null,
  id: number,
  activo: boolean,
  actorId: number
): Promise<UsuarioAdmin> {
  if (USE_MOCK) return mockUpdate(id, actorId, () => activo);
  const res = await request<Wrapped<UsuarioAdmin>>(`/admin/usuarios/${id}/estado`, {
    method: "PATCH",
    body: { activo },
    token,
  });
  return res.data;
}