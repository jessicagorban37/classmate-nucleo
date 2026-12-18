// Módulo de códigos de verificación
import { createHash, timingSafeEqual } from "node:crypto";

export interface Codigo {
  hash: string;
  expira: number;
  intentos: number;
  usado: boolean;
}

const hashear = (valor: string) => createHash("sha256").update(valor).digest();

// El código nunca se guarda en texto plano
export const crearCodigo = (valor: string, ahora: number): Codigo => ({
  hash: hashear(valor).toString("hex"),
  expira: ahora + 10 * 60_000,
  intentos: 0,
  usado: false,
});

// RN07: vence en 10 minutos, admite 5 intentos y se usa una sola vez
export function verificar(c: Codigo, valor: string, ahora: number): boolean {
  if (c.usado || ahora > c.expira || c.intentos >= 5) return false;
  c.intentos++;
  c.usado = timingSafeEqual(hashear(valor), Buffer.from(c.hash, "hex"));
  return c.usado;
}
