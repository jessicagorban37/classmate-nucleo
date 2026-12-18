// Exámenes y cuestionarios (RF14, RF15, RN08): un solo intento dentro del plazo
export interface Pregunta {
  id: number;
  tipo: "cerrada" | "abierta";
  correcta?: string;
  puntos: number;
}
export interface Examen {
  id: number;
  abre: number;
  cierra: number;
  preguntas: Pregunta[];
}
export type Intentos = Map<string, Record<number, string>>;

export function enviarCuestionario(
  ex: Examen,
  intentos: Intentos,
  inscripcion: number,
  respuestas: Record<number, string>,
  ahora: number,
) {
  if (ahora < ex.abre || ahora > ex.cierra) throw new Error("Fuera del plazo");
  const clave = `${ex.id}|${inscripcion}`;
  if (intentos.has(clave)) throw new Error("Ya respondiste este cuestionario");
  intentos.set(clave, respuestas);
  const cerradas = ex.preguntas.filter((p) => p.tipo === "cerrada");
  const total = cerradas.reduce((s, p) => s + p.puntos, 0);
  const logrado = cerradas
    .filter((p) => respuestas[p.id]?.trim().toLowerCase() === p.correcta?.toLowerCase())
    .reduce((s, p) => s + p.puntos, 0);
  return {
    notaCerradas: total === 0 ? null : Math.round((logrado / total) * 10000) / 100,
    abiertasPorRevisar: ex.preguntas.length - cerradas.length,
  };
}
