// Módulo de avisos (RF21): tareas que vencen pronto
export interface Tarea {
  id: number;
  titulo: string;
  vence: number; // marca de tiempo en milisegundos
}

const HORA = 3_600_000;

// RN11: se avisa cuando faltan 24 horas o menos y la tarea aún no venció
export function tareasPorVencer(tareas: Tarea[], ahora: number, horas = 24): Tarea[] {
  return tareas
    .filter((t) => t.vence > ahora && t.vence - ahora <= horas * HORA)
    .sort((a, b) => a.vence - b.vence);
}

export const textoAviso = (t: Tarea, ahora: number): string =>
  `La tarea "${t.titulo}" vence en ${Math.ceil((t.vence - ahora) / HORA)} hora(s).`;

// Estudiantes que todavía no entregaron y no recibieron el aviso de esa tarea
export interface Destino {
  tareaId: number;
  inscripcion: number;
  texto: string;
}

export function avisosPendientes(
  tareas: Tarea[],
  inscripciones: number[],
  entregadas: Set<string>,
  enviados: Set<string>,
  ahora: number,
): Destino[] {
  const salida: Destino[] = [];
  for (const t of tareasPorVencer(tareas, ahora)) {
    for (const i of inscripciones) {
      const clave = `${t.id}|${i}`;
      if (!entregadas.has(clave) && !enviados.has(clave))
        salida.push({ tareaId: t.id, inscripcion: i, texto: textoAviso(t, ahora) });
    }
  }
  return salida;
}

// Si el envío falla, el aviso no se marca como enviado y se reintenta en la siguiente ronda
export function enviarAvisos(
  pendientes: Destino[],
  enviados: Set<string>,
  enviar: (d: Destino) => boolean,
) {
  let correctos = 0;
  let fallidos = 0;
  for (const d of pendientes) {
    if (enviar(d)) {
      enviados.add(`${d.tareaId}|${d.inscripcion}`);
      correctos++;
    } else fallidos++;
  }
  return { correctos, fallidos };
}
