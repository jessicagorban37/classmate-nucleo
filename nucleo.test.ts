import { test } from "node:test";
import assert from "node:assert/strict";
import { validarNota, promedio, promedioDe } from "../src/notas.ts";
import { registrar, type Estado } from "../src/asistencia.ts";
import { puedeEditarCurso, puedeVerNotas } from "../src/permisos.ts";
import { crearCodigo, verificar } from "../src/codigo.ts";

test("PU01 acepta los límites 0 y 100", () => {
  assert.equal(validarNota(0), 0);
  assert.equal(validarNota(100), 100);
});
test("PU02 rechaza notas inválidas", () => {
  for (const n of [-1, 101, NaN]) assert.throws(() => validarNota(n));
});
test("PU03 calcula el promedio", () => {
  assert.equal(promedio([90, 78, 85]), 84.33);
  assert.equal(promedio([]), null);
});
test("PU04 no duplica asistencia", () => {
  const l = new Map<string, Estado>();
  registrar(l, 1, "2026-12-09", "ausente");
  registrar(l, 1, "2026-12-09", "presente");
  assert.equal(l.size, 1);
  assert.equal(l.get("1|2026-12-09"), "presente");
});
test("PU05 protege los cursos ajenos", () => {
  assert.equal(puedeEditarCurso({ id: 1, rol: "profesor" }, 1), true);
  assert.equal(puedeEditarCurso({ id: 2, rol: "profesor" }, 1), false);
});
test("PU06 protege las notas ajenas", () => {
  assert.equal(puedeVerNotas({ id: 5, rol: "estudiante" }, 5, 1), true);
  assert.equal(puedeVerNotas({ id: 6, rol: "estudiante" }, 5, 1), false);
});
test("PU07 el código se usa una vez", () => {
  const c = crearCodigo("123456", 0);
  assert.equal(verificar(c, "123456", 1), true);
  assert.equal(verificar(c, "123456", 2), false);
});
test("PU08 el código vence y limita intentos", () => {
  assert.equal(verificar(crearCodigo("1", 0), "1", 600_001), false);
  const c = crearCodigo("1", 0);
  for (let i = 0; i < 5; i++) verificar(c, "0", 1);
  assert.equal(verificar(c, "1", 1), false);
});

test("PU09 rechaza fechas de asistencia inválidas", () => {
  const l = new Map<string, Estado>();
  for (const f of ["2026-13-01", "2026-02-30", "09/12/2026", ""])
    assert.throws(() => registrar(l, 1, f, "presente"));
  assert.equal(l.size, 0);
});

test("PU39 el promedio ignora las notas vacías en vez de contarlas como cero", () => {
  assert.equal(promedioDe([90, null, 80, undefined]), 85);
  assert.equal(promedioDe([null]), null);
});
