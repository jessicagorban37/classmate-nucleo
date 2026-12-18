// Sesiones de estudio (RF24): agenda y confirmación de asistencia
export interface Sesion {
  id: number;
  tema: string;
  inicia: number;
  lugarOEnlace: string;
  confirmados: Set<number>;
}

export function crearSesion(
  id: number,
  tema: string,
  inicia: number,
  lugarOEnlace: string,
  ahora: number,
): Sesion {
  if (!tema.trim() || !lugarOEnlace.trim()) throw new Error("Faltan datos de la sesión");
  if (inicia <= ahora) throw new Error("La sesión debe ser en el futuro");
  return { id, tema, inicia, lugarOEnlace, confirmados: new Set() };
}

// Cada estudiante confirma una sola vez y solo antes de que empiece
export function confirmar(s: Sesion, estudianteId: number, ahora: number): boolean {
  if (ahora >= s.inicia || s.confirmados.has(estudianteId)) return false;
  s.confirmados.add(estudianteId);
  return true;
}
