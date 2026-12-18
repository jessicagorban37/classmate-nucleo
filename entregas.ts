// Entrega y revisión de tareas (RF16, RF17, RF22)
import { validarArchivo, type Archivo } from "./archivos.ts";
import { validarNota } from "./notas.ts";
import { validarTexto } from "./lenguaje.ts";

export interface Entrega {
  tareaId: number;
  inscripcion: number;
  archivo: Archivo;
  enviada: number;
  nota?: number;
  comentario?: string;
}

// Se puede reemplazar el archivo mientras no venza el plazo
export function entregar(
  vence: number,
  entregas: Map<string, Entrega>,
  tareaId: number,
  inscripcion: number,
  archivo: Archivo,
  ahora: number,
): Entrega {
  if (ahora > vence) throw new Error("La tarea ya venció");
  const e: Entrega = { tareaId, inscripcion, archivo: validarArchivo(archivo), enviada: ahora };
  entregas.set(`${tareaId}|${inscripcion}`, e);
  return e;
}

export function revisar(e: Entrega, nota: number, comentario = ""): Entrega {
  e.nota = validarNota(nota);
  e.comentario = comentario ? validarTexto(comentario) : "";
  return e;
}
