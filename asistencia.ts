// Módulo de asistencia
export type Estado = "presente" | "ausente";

function fechaValida(fecha: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(fecha)) return false;
  const d = new Date(`${fecha}T00:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().startsWith(fecha);
}

// RN04: un registro por inscripción y fecha; si ya existe, se corrige
export function registrar(
  libro: Map<string, Estado>,
  inscripcion: number,
  fecha: string,
  estado: Estado,
) {
  if (!fechaValida(fecha)) throw new Error("Fecha inválida");
  libro.set(`${inscripcion}|${fecha}`, estado);
  return libro;
}
