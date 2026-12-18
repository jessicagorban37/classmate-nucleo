import { test } from "node:test";
import assert from "node:assert/strict";
import { crearSesion, confirmar } from "../src/sesiones.ts";

test("PU16 no crea sesiones pasadas ni incompletas", () => {
  assert.throws(() => crearSesion(1, "Repaso", 5, "Aula 3", 10));
  assert.throws(() => crearSesion(1, "", 50, "Aula 3", 10));
});
test("PU17 cada estudiante confirma una sola vez y antes del inicio", () => {
  const s = crearSesion(1, "Repaso", 50, "Aula 3", 10);
  assert.equal(confirmar(s, 7, 20), true);
  assert.equal(confirmar(s, 7, 21), false);
  assert.equal(confirmar(s, 8, 60), false);
  assert.equal(s.confirmados.size, 1);
});
