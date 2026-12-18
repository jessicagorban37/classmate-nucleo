// Recorrido de RF21: aviso antes de que venza una tarea, con envío correcto y con falla
import { test } from "node:test";
import assert from "node:assert/strict";
import { avisosPendientes, enviarAvisos, type Tarea } from "../src/avisos.ts";

const HORA = 3_600_000;
const tarea: Tarea = { id: 1, titulo: "Informe 2", vence: 100 * HORA };

test("PU28 avisa solo a quienes no entregaron", () => {
  const p = avisosPendientes([tarea], [1, 2, 3], new Set(["1|2"]), new Set(), 80 * HORA);
  assert.deepEqual(
    p.map((d) => d.inscripcion),
    [1, 3],
  );
  assert.match(p[0].texto, /Informe 2/);
});
test("PU29 no avisa si faltan más de 24 horas ni si la tarea venció", () => {
  assert.equal(avisosPendientes([tarea], [1], new Set(), new Set(), 70 * HORA).length, 0);
  assert.equal(avisosPendientes([tarea], [1], new Set(), new Set(), 101 * HORA).length, 0);
});
test("PU30 el envío correcto no se repite", () => {
  const enviados = new Set<string>();
  const ronda1 = avisosPendientes([tarea], [1, 2], new Set(), enviados, 80 * HORA);
  assert.deepEqual(
    enviarAvisos(ronda1, enviados, () => true),
    { correctos: 2, fallidos: 0 },
  );
  assert.equal(avisosPendientes([tarea], [1, 2], new Set(), enviados, 81 * HORA).length, 0);
});
test("PU31 si el envío falla, se reintenta en la siguiente ronda", () => {
  const enviados = new Set<string>();
  const ronda1 = avisosPendientes([tarea], [1, 2], new Set(), enviados, 80 * HORA);
  const r = enviarAvisos(ronda1, enviados, (d) => d.inscripcion !== 2);
  assert.deepEqual(r, { correctos: 1, fallidos: 1 });
  const ronda2 = avisosPendientes([tarea], [1, 2], new Set(), enviados, 81 * HORA);
  assert.deepEqual(
    ronda2.map((d) => d.inscripcion),
    [2],
  );
});
