import { generarBD, derivarParejas } from "./generar_bd.mjs";
import { Grafo, VARIANTES, calcularEnGrafo } from "./relevancia_v3_lib.mjs";
import { calcularRapido } from "./relevancia_rapida.mjs";
const bd = generarBD({ semilla: 7, creadores: 2000, personas: 1500, expoPequenas: 700, expoMedianas: 150, salones: 60, eventos: 250 });
const g = new Grafo(derivarParejas(bd).escenario, VARIANTES.V3);
let maxDif = 0, n = 0, tl = 0, tr = 0;
for (let i = 0; i < 40; i++) {
  const c = bd.creadores[i * 37];
  let t = Date.now(); const a = calcularEnGrafo(g, c, "V3"); tl += Date.now() - t;
  t = Date.now(); const b = calcularRapido(g, c, {}).resultados; tr += Date.now() - t;
  if (a.size !== b.size) console.log("tamaño distinto", c, a.size, b.size);
  for (const [k, v] of a) { const w = b.get(k); const d = Math.abs(v.S - w.S) + Math.abs(v.C - w.C); if (d > maxDif) maxDif = d; if (v.origen !== w.origen) console.log("origen", k); n++; }
}
console.log("nodos comparados", n, "máx diferencia", maxDif, "tiempo lento", tl, "ms, rápido", tr, "ms");
