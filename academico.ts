// Conector con el sistema académico (RF25): importación y exportación en CSV
export interface Estudiante {
  matricula: string;
  nombre: string;
  correo: string;
}
export interface Rechazo {
  linea: number;
  motivo: string;
}

// Separa una línea CSV respetando comillas ("Pérez, Ana" y "" como comilla escapada)
function partirLinea(linea: string): string[] {
  const celdas: string[] = [];
  let actual = "";
  let entreComillas = false;
  for (let i = 0; i < linea.length; i++) {
    const c = linea[i];
    if (c === '"' && entreComillas && linea[i + 1] === '"') {
      actual += '"';
      i++;
    } else if (c === '"') entreComillas = !entreComillas;
    else if (c === "," && !entreComillas) {
      celdas.push(actual);
      actual = "";
    } else actual += c;
  }
  celdas.push(actual);
  return celdas;
}

// Protege comas, comillas y fórmulas de hoja de cálculo (=, +, -, @) al exportar
const celda = (valor: string): string => {
  const t = /^[=+\-@]/.test(valor) ? `'${valor}` : valor;
  return /[",\n]/.test(t) ? `"${t.replace(/"/g, '""')}"` : t;
};

const CORREO = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Formato esperado: matricula,nombre,correo (con encabezado)
export function importarEstudiantes(csv: string) {
  const lineas = csv.split(/\r?\n/).filter((l) => l.trim() !== "");
  const validos: Estudiante[] = [];
  const rechazados: Rechazo[] = [];
  const vistos = new Set<string>();
  lineas.slice(1).forEach((l, i) => {
    const linea = i + 2;
    const [matricula, nombre, correo] = partirLinea(l).map((x) => x.trim());
    if (!matricula || !nombre || !correo)
      return void rechazados.push({ linea, motivo: "Campos vacíos" });
    if (!CORREO.test(correo)) return void rechazados.push({ linea, motivo: "Correo inválido" });
    if (vistos.has(matricula) || vistos.has(correo.toLowerCase()))
      return void rechazados.push({ linea, motivo: "Duplicado" });
    vistos.add(matricula);
    vistos.add(correo.toLowerCase());
    validos.push({ matricula, nombre, correo });
  });
  return { validos, rechazados };
}

export function exportarNotas(filas: { matricula: string; nombre: string; nota: number }[]) {
  const cuerpo = filas.map((f) => `${celda(f.matricula)},${celda(f.nombre)},${f.nota.toFixed(2)}`);
  return ["matricula,nombre,nota_final", ...cuerpo].join("\n");
}
