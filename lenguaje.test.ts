import { test } from "node:test";
import assert from "node:assert/strict";
import { tieneLenguajeObsceno, validarTexto } from "../src/lenguaje.ts";
import { validarArchivo, MAXIMO_BYTES } from "../src/archivos.ts";

test("PU18 detecta lenguaje obsceno con mayúsculas y tildes", () => {
  assert.equal(tieneLenguajeObsceno("Qué COÑO es esto"), true);
  assert.equal(tieneLenguajeObsceno("Entrega del proyecto final"), false);
});
test("PU19 rechaza textos vacíos, largos u obscenos", () => {
  assert.throws(() => validarTexto("   "));
  assert.throws(() => validarTexto("a".repeat(1001)));
  assert.throws(() => validarTexto("eres un IDIOTA"));
  assert.equal(validarTexto("  Hola  "), "Hola");
});
test("PU20 acepta solo formatos permitidos", () => {
  assert.equal(validarArchivo({ nombre: "Tarea.PDF", tamano: 1000 }).nombre, "Tarea.PDF");
  assert.throws(() => validarArchivo({ nombre: "virus.exe", tamano: 1000 }));
  assert.throws(() => validarArchivo({ nombre: "sinextension", tamano: 1000 }));
});
test("PU21 limita el tamaño a 10 MB", () => {
  assert.doesNotThrow(() => validarArchivo({ nombre: "a.png", tamano: MAXIMO_BYTES }));
  assert.throws(() => validarArchivo({ nombre: "a.png", tamano: MAXIMO_BYTES + 1 }));
  assert.throws(() => validarArchivo({ nombre: "a.png", tamano: 0 }));
});
