// Módulo de permisos por rol
export interface Usuario {
  id: number;
  rol: "profesor" | "estudiante";
}
// RN01: el profesor solo accede a sus cursos
export const puedeEditarCurso = (u: Usuario, profesorId: number) =>
  u.rol === "profesor" && u.id === profesorId;
// RN02: el estudiante solo ve su información
export const puedeVerNotas = (u: Usuario, estudianteId: number, profesorId: number) =>
  u.id === estudianteId || puedeEditarCurso(u, profesorId);
