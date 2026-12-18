// Filtro de lenguaje (RN06): tareas, planificaciones y mensajes
const PROHIBIDAS = ["mierda", "carajo", "puta", "pendejo", "coño", "idiota"];

const normalizar = (t: string) =>
  t
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase();

export function tieneLenguajeObsceno(texto: string): boolean {
  const palabras = normalizar(texto).split(/[^a-zñ]+/);
  const prohibidas = PROHIBIDAS.map(normalizar);
  return palabras.some((p) => prohibidas.includes(p));
}

export function validarTexto(texto: string, maximo = 1000): string {
  if (!texto.trim()) throw new Error("El texto está vacío");
  if (texto.length > maximo) throw new Error("El texto es demasiado largo");
  if (tieneLenguajeObsceno(texto)) throw new Error("Lenguaje no permitido");
  return texto.trim();
}
