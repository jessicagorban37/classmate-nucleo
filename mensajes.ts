// Mensajes dentro de un curso (RF20, RN10)
import { validarTexto } from "./lenguaje.ts";

export interface Curso {
  profesorId: number;
  estudiantes: Set<number>;
}
const pertenece = (c: Curso, id: number) => c.profesorId === id || c.estudiantes.has(id);

// Solo se escriben entre sí el profesor y los estudiantes del mismo curso
export function enviarMensaje(c: Curso, de: number, para: number, texto: string) {
  if (de === para) throw new Error("No puedes escribirte a ti mismo");
  if (!pertenece(c, de) || !pertenece(c, para)) throw new Error("Fuera del curso");
  if (de !== c.profesorId && para !== c.profesorId)
    throw new Error("Los estudiantes escriben al profesor");
  return { de, para, texto: validarTexto(texto), curso: c.profesorId };
}
