import { test } from "node:test";
import assert from "node:assert/strict";
import { enviarMensaje, type Curso } from "../src/mensajes.ts";
import { agruparPorCarrera } from "../src/grupos.ts";
import { promedio } from "../src/notas.ts";
import { exportarNotas } from "../src/academico.ts";

const curso: Curso = { profesorId: 1, estudiantes: new Set([10, 11]) };

test("PU32 el profesor y su estudiante se escriben dentro del curso", () => {
  assert.equal(enviarMensaje(curso, 1, 10, "Revisa la tarea").para, 10);
  assert.equal(enviarMensaje(curso, 10, 1, "Gracias").de, 10);
});
test("PU33 rechaza mensajes fuera del curso o entre estudiantes", () => {
  assert.throws(() => enviarMensaje(curso, 99, 1, "Hola"));
  assert.throws(() => enviarMensaje(curso, 10, 11, "Hola"));
  assert.throws(() => enviarMensaje(curso, 1, 1, "Hola"));
});
test("PU34 el filtro de lenguaje aplica a los mensajes", () => {
  assert.throws(() => enviarMensaje(curso, 1, 10, "mensaje con carajo"));
});
test("PU35 agrupa los cursos por carrera", () => {
  const g = agruparPorCarrera([
    { id: 1, nombre: "Cálculo", carrera: "Ingeniería" },
    { id: 2, nombre: "Física", carrera: "Ingeniería" },
    { id: 3, nombre: "Derecho civil", carrera: "Derecho" },
  ]);
  assert.deepEqual(g.get("Ingeniería"), [1, 2]);
  assert.deepEqual(g.get("Derecho"), [3]);
  assert.throws(() => agruparPorCarrera([{ id: 4, nombre: "X", carrera: " " }]));
});
test("PU36 las notas calculadas se exportan al sistema académico", () => {
  const nota = promedio([90, 78, 85]) as number;
  const csv = exportarNotas([{ matricula: "2026-001", nombre: "Ana Pérez", nota }]);
  assert.equal(csv, "matricula,nombre,nota_final\n2026-001,Ana Pérez,84.33");
});
