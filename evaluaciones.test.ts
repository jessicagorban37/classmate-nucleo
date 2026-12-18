import { test } from "node:test";
import assert from "node:assert/strict";
import { enviarCuestionario, type Examen, type Intentos } from "../src/cuestionario.ts";
import { entregar, revisar, type Entrega } from "../src/entregas.ts";

const examen: Examen = {
  id: 1,
  abre: 1000,
  cierra: 2000,
  preguntas: [
    { id: 1, tipo: "cerrada", correcta: "B", puntos: 5 },
    { id: 2, tipo: "cerrada", correcta: "C", puntos: 5 },
    { id: 3, tipo: "abierta", puntos: 10 },
  ],
};

test("PU22 califica solo las preguntas cerradas", () => {
  const r = enviarCuestionario(examen, new Map(), 1, { 1: "b", 2: "A", 3: "texto" }, 1500);
  assert.equal(r.notaCerradas, 50);
  assert.equal(r.abiertasPorRevisar, 1);
});
test("PU23 permite un solo intento", () => {
  const intentos: Intentos = new Map();
  enviarCuestionario(examen, intentos, 1, { 1: "B" }, 1500);
  assert.throws(() => enviarCuestionario(examen, intentos, 1, { 1: "B" }, 1600));
  assert.doesNotThrow(() => enviarCuestionario(examen, intentos, 2, { 1: "B" }, 1600));
});
test("PU24 rechaza respuestas fuera del plazo", () => {
  assert.throws(() => enviarCuestionario(examen, new Map(), 1, {}, 999));
  assert.throws(() => enviarCuestionario(examen, new Map(), 1, {}, 2001));
});
test("PU25 acepta la entrega a tiempo y permite reemplazarla", () => {
  const m = new Map<string, Entrega>();
  entregar(5000, m, 1, 7, { nombre: "a.pdf", tamano: 100 }, 4000);
  entregar(5000, m, 1, 7, { nombre: "b.pdf", tamano: 100 }, 4500);
  assert.equal(m.size, 1);
  assert.equal(m.get("1|7")?.archivo.nombre, "b.pdf");
});
test("PU26 rechaza entregas tardías o con archivo inválido", () => {
  const m = new Map<string, Entrega>();
  assert.throws(() => entregar(5000, m, 1, 7, { nombre: "a.pdf", tamano: 1 }, 5001));
  assert.throws(() => entregar(5000, m, 1, 7, { nombre: "a.exe", tamano: 1 }, 4000));
  assert.equal(m.size, 0);
});
test("PU27 el profesor registra nota y comentario", () => {
  const m = new Map<string, Entrega>();
  const e = entregar(5000, m, 1, 7, { nombre: "a.pdf", tamano: 1 }, 4000);
  revisar(e, 88, "Buen trabajo");
  assert.equal(e.nota, 88);
  assert.throws(() => revisar(e, 101));
  assert.throws(() => revisar(e, 90, "eres un idiota"));
});
