// Módulo de calificaciones: validación y promedio
// RN03: las calificaciones van de 0 a 100
export function validarNota(nota: number): number {
  if (!Number.isFinite(nota) || nota < 0 || nota > 100) throw new Error("Nota fuera de rango");
  return nota;
}
// Promedio simple de las evaluaciones con nota
export function promedio(notas: number[]): number | null {
  if (notas.length === 0) return null;
  const suma = notas.map(validarNota).reduce((a, b) => a + b, 0);
  return Math.round((suma / notas.length) * 100) / 100;
}

// Las notas vacías no cuentan como cero: solo se promedian las evaluaciones con nota
export function promedioDe(notas: (number | null | undefined)[]): number | null {
  return promedio(notas.filter((n): n is number => typeof n === "number"));
}
