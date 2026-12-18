// Archivos permitidos (RN09): PDF, DOCX, PPTX, JPG y PNG de hasta 10 MB
export interface Archivo {
  nombre: string;
  tamano: number; // en bytes
}
export const MAXIMO_BYTES = 10 * 1024 * 1024;
const EXTENSIONES = ["pdf", "docx", "pptx", "jpg", "png"];

export function validarArchivo(a: Archivo): Archivo {
  const ext = a.nombre.split(".").pop()?.toLowerCase() ?? "";
  if (!a.nombre.includes(".") || !EXTENSIONES.includes(ext))
    throw new Error("Formato no permitido");
  if (a.tamano <= 0) throw new Error("El archivo está vacío");
  if (a.tamano > MAXIMO_BYTES) throw new Error("El archivo supera 10 MB");
  return a;
}
