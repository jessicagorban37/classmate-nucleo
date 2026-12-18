// Demostración del recorrido de RF21: aviso antes de que venza una tarea
import { avisosPendientes, enviarAvisos } from "./avisos.ts";

const HORA = 3_600_000;
const ahora = Date.UTC(2026, 11, 17, 8, 0);
const tarea = { id: 1, titulo: "Informe 2", vence: ahora + 20 * HORA };
const enviados = new Set<string>();
const entregadas = new Set(["1|2"]); // el estudiante 2 ya entregó

const pendientes = avisosPendientes([tarea], [1, 2, 3], entregadas, enviados, ahora);
console.log(`Avisos a enviar: ${pendientes.length} (el estudiante 2 ya entregó)`);
const r1 = enviarAvisos(pendientes, enviados, (d) => d.inscripcion !== 3); // falla para el 3
console.log(`Ronda 1 -> correctos: ${r1.correctos}, fallidos: ${r1.fallidos}`);
const ronda2 = avisosPendientes([tarea], [1, 2, 3], entregadas, enviados, ahora + HORA);
const r2 = enviarAvisos(ronda2, enviados, () => true);
console.log(`Ronda 2 -> correctos: ${r2.correctos}, fallidos: ${r2.fallidos}`);
