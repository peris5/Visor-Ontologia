import { generarBD } from "./generar_bd.mjs";
import { derivarParejas, Grafo, calcular, seleccionar, CONFIG } from "../prototipo_relevancia_v4.mjs";
const bd = generarBD({ semilla: Number(process.argv[2] || 7), creadores: 2000, personas: 1500, expoPequenas: 700, expoMedianas: 150, salones: 60, eventos: 250 });
const obrasDeExpo = new Map(), exposDe = new Map();
for (const it of bd.intermediarios) { if (it.tipo !== "Exposition" || it.participantes.length > 200) continue; const o = []; for (const p of it.participantes) { if (p.rol === "obra") o.push(p.id); if (p.rol === "expositor") { if (!exposDe.has(p.id)) exposDe.set(p.id, []); exposDe.get(p.id).push(it.id); } } obrasDeExpo.set(it.id, o); }
for (const clave of ["v3", "v4"]) {
  const cfg = CONFIG[clave];
  const g = new Grafo(bd.entidades, derivarParejas(bd.entidades, bd.intermediarios, cfg), cfg);
  const azar = (function () { let a = 12345; return function () { a = (a * 1103515245 + 12345) % 2147483648; return a / 2147483648; }; })();
  const porFama = bd.creadores.slice().sort(function (a, b) { return bd.info[b].fama - bd.info[a].fama; });
  const cs = new Set(porFama.slice(0, 25)); while (cs.size < 325) cs.add(bd.creadores[Math.floor(azar() * bd.creadores.length)]);
  const m = { mT: 0, mD: 0, aT: 0, aD: 0, eT: 0, eD: 0, fT: 0, fD: 0, xT: 0, xD: 0, cT: 0, cD: 0, cS: [], amT: 0, amD: 0, vac: 0, t: [] };
  for (const c of cs) {
    const t0 = process.hrtime.bigint(); const res = calcular(g, c); m.t.push(Number(process.hrtime.bigint() - t0) / 1e6); const sel = new Set(seleccionar(res, bd.entidades, cfg));
    const ms = bd.verdad.maestros.get(c) || []; const esM = new Set();
    for (const mm of ms) { esM.add(mm.id); m.mT++; if (sel.has(mm.id)) m.mD++; for (const o of bd.verdad.obras.get(mm.id) || []) { if (bd.info[o].anio <= mm.periodo.hasta + 5) { m.eT++; if (sel.has(o)) m.eD++; } } }
    for (const a of bd.verdad.alumnos.get(c) || []) { m.aT++; if (sel.has(a)) m.aD++; }
    for (const a of bd.verdad.amigos.get(c) || []) { if (bd.entidades[a] === "Creator") { m.amT++; if (sel.has(a)) m.amD++; } if (esM.has(a)) continue; for (const o of bd.verdad.obras.get(a) || []) { if (g.evidencia(c, o) !== null) continue; m.fT++; if (sel.has(o)) m.fD++; } }
    const vistas = new Set();
    for (const ex of exposDe.get(c) || []) for (const o of obrasDeExpo.get(ex)) { const au = bd.verdad.autorDe.get(o); if (au === c || esM.has(au) || vistas.has(o)) continue; vistas.add(o); m.xT++; if (sel.has(o)) m.xD++; }
    for (const x of g.vecinoDe(c)) { const cl = bd.entidades[x]; if (cl !== "Creator" && cl !== "Person") continue; const e = g.evidencia(c, x); if (e.declarada) continue; m.cT++; const r = res.get(x); m.cS.push(r.S); if (sel.has(x)) m.cD++; }
  }
  const p = function (a, b) { return (100 * a / b).toFixed(1) + " %"; };
  m.cS.sort(function (a, b) { return a - b; }); m.t.sort(function (a, b) { return a - b; });
  console.log(CONFIG[clave].nombre + ": maestros " + p(m.mD, m.mT) + " · alumnos " + p(m.aD, m.aT) + " · amigos artistas " + p(m.amD, m.amT) + " · obra maestro época " + p(m.eD, m.eT)
    + " · obras de amigos " + p(m.fD, m.fT) + " · obras coexpuestas " + p(m.xD, m.xT) + " · personas solo coincidencias dentro " + p(m.cD, m.cT) + " de " + m.cT + " (S p99 " + m.cS[Math.floor(m.cS.length * 0.99)].toFixed(2) + ", máx " + m.cS[m.cS.length - 1].toFixed(2) + ") · tiempo mediana " + m.t[Math.floor(m.t.length / 2)].toFixed(0) + " ms, máx " + m.t[m.t.length - 1].toFixed(0) + " ms");
}
