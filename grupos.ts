// Grupos por carrera o licenciatura (RF18)
export interface CursoGrupo {
  id: number;
  nombre: string;
  carrera: string;
}

export function agruparPorCarrera(cursos: CursoGrupo[]): Map<string, number[]> {
  const grupos = new Map<string, number[]>();
  for (const c of cursos) {
    const clave = c.carrera.trim();
    if (!clave) throw new Error("El curso no tiene carrera");
    grupos.set(clave, [...(grupos.get(clave) ?? []), c.id]);
  }
  return grupos;
}
