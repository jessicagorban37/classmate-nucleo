import { test } from "node:test";
import assert from "node:assert/strict";
import { importarEstudiantes, exportarNotas } from "../src/academico.ts";

const csv = [
  "matricula,nombre,correo",
  "2026-001,Ana Pérez,ana@uni.edu",
  "2026-002,Luis Gómez,luis@uni.edu",
  "2026-001,Ana Repetida,otra@uni.edu",
  "2026-003,Sin Correo,correo-malo",
  "2026-004,,x@uni.edu",
].join("\n");

test("PU13 importa los estudiantes válidos", () => {
  assert.deepEqual(
    importarEstudiantes(csv).validos.map((e) => e.matricula),
    ["2026-001", "2026-002"],
  );
});
test("PU14 rechaza duplicados, correos inválidos y campos vacíos con su línea", () => {
  assert.deepEqual(importarEstudiantes(csv).rechazados, [
    { linea: 4, motivo: "Duplicado" },
    { linea: 5, motivo: "Correo inválido" },
    { linea: 6, motivo: "Campos vacíos" },
  ]);
});
test("PU15 exporta las notas finales en CSV", () => {
  const out = exportarNotas([{ matricula: "2026-001", nombre: "Ana Pérez", nota: 88 }]);
  assert.equal(out, "matricula,nombre,nota_final\n2026-001,Ana Pérez,88.00");
});

test("PU37 importa nombres con coma entre comillas", () => {
  const csv =
    'matricula,nombre,correo\n2026-002,"Pérez, Ana",ana@uni.edu\n2026-003,"Luis ""Lucho"" Gómez",luis@uni.edu';
  const r = importarEstudiantes(csv);
  assert.equal(r.rechazados.length, 0);
  assert.equal(r.validos[0].nombre, "Pérez, Ana");
  assert.equal(r.validos[1].nombre, 'Luis "Lucho" Gómez');
});
test("PU38 la exportación protege comas, comillas y fórmulas", () => {
  const csv = exportarNotas([
    { matricula: "1", nombre: "Pérez, Ana", nota: 90 },
    { matricula: "2", nombre: "=SUMA(A1)", nota: 80 },
  ]);
  assert.equal(csv, 'matricula,nombre,nota_final\n1,"Pérez, Ana",90.00\n2,\'=SUMA(A1),80.00');
});
