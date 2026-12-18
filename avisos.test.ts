import { test } from "node:test";
import assert from "node:assert/strict";
import { tareasPorVencer, textoAviso } from "../src/avisos.ts";

const H = 3_600_000;
const tareas = [
  { id: 1, titulo: "Informe", vence: 10 * H },
  { id: 2, titulo: "Taller", vence: 30 * H },
  { id: 3, titulo: "Lectura", vence: 2 * H },
  { id: 4, titulo: "Vencida", vence: -1 * H },
];

test("PU10 avisa solo las tareas que vencen en 24 horas o menos", () => {
  assert.deepEqual(
    tareasPorVencer(tareas, 0).map((t) => t.id),
    [3, 1],
  );
});
test("PU11 no avisa tareas vencidas ni lejanas y permite cambiar el margen", () => {
  assert.equal(
    tareasPorVencer(tareas, 0).some((t) => t.id === 4 || t.id === 2),
    false,
  );
  assert.deepEqual(
    tareasPorVencer(tareas, 0, 48).map((t) => t.id),
    [3, 1, 2],
  );
});
test("PU12 redacta el aviso con las horas que faltan", () => {
  assert.equal(textoAviso(tareas[0], 0), 'La tarea "Informe" vence en 10 hora(s).');
});
