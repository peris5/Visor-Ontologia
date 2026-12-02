// Comprueba la v5 con la BD simulada grande.
//   A. Sin credibilidades: la v5 debe dar exactamente lo mismo que la v4 en las 325 centrales.
//   B. Con credibilidades y registros falsos (credibilidad_bd.mjs): v4 (que no mira la credibilidad) frente a v5.
// Uso: node --max-old-space-size=6000 comprobar_v5.mjs [semilla]
// Estilo: sin flechas, ternarios, ?., ??, map ni filter.

import { generarBD } from "./generar_bd.mjs";
import { anadirCredibilidad } from "./credibilidad_bd.mjs";
import { derivarParejas, Grafo, calcular, seleccionar, CONFIG, PARAMETROS } from "../prototipo_relevancia_v5_1.mjs";

const SEMILLA = Number(process.argv[2] || 7);
const OPCIONES = { semilla: SEMILLA, creadores: 2000, personas: 1500, expoPequenas: 700, expoMedianas: 150, salones: 60, eventos: 250 };

function centrales(bd) {
    let a = 12345;
    function azar() { a = (a * 1103515245 + 12345) % 2147483648; return a / 2147483648; }
    const porFama = bd.creadores.slice();
    porFama.sort(function (x, y) { return bd.info[y].fama - bd.info[x].fama; });
    const cs = new Set(porFama.slice(0, 25));
    while (cs.size < 325) { cs.add(bd.creadores[Math.floor(azar() * bd.creadores.length)]); }
    return cs;
}

function pct(a, b) {
    if (b === 0) { return "–"; }
    return (100 * a / b).toFixed(1) + " %";
}

function obtener(mapa, clave) {
    const v = mapa.get(clave);
    if (v === undefined) { return []; }
    return v;
}

function medir(bd, cfg, falsos, guardar) {
    const g = new Grafo(bd.entidades, derivarParejas(bd.entidades, bd.intermediarios, cfg), cfg);
    const m = { maestrosT: 0, maestrosD: 0, alumnosT: 0, alumnosD: 0, amigosT: 0, amigosD: 0, epocaT: 0, epocaD: 0,
                fMaestrosT: 0, fMaestrosD: 0, fObrasT: 0, fObrasD: 0, fAmigosT: 0, fAmigosD: 0, fAtribT: 0, fAtribD: 0,
                nodos: [], tiempos: [], resultados: new Map() };
    const cs = centrales(bd);
    for (const c of cs) {
        const t0 = process.hrtime.bigint();
        const res = calcular(g, c);
        m.tiempos.push(Number(process.hrtime.bigint() - t0) / 1e6);
        if (guardar) { m.resultados.set(c, res); }
        const sel = new Set(seleccionar(res, bd.entidades, cfg, g));
        m.nodos.push(sel.size);
        const maestros = obtener(bd.verdad.maestros, c);
        for (let i = 0; i < maestros.length; i++) {
            m.maestrosT = m.maestrosT + 1;
            if (sel.has(maestros[i].id)) { m.maestrosD = m.maestrosD + 1; }
            const obras = obtener(bd.verdad.obras, maestros[i].id);
            for (let k = 0; k < obras.length; k++) {
                if (bd.info[obras[k]].anio <= maestros[i].periodo.hasta + 5) {
                    m.epocaT = m.epocaT + 1;
                    if (sel.has(obras[k])) { m.epocaD = m.epocaD + 1; }
                }
            }
        }
        const alumnos = obtener(bd.verdad.alumnos, c);
        for (let i = 0; i < alumnos.length; i++) {
            m.alumnosT = m.alumnosT + 1;
            if (sel.has(alumnos[i])) { m.alumnosD = m.alumnosD + 1; }
        }
        const amigos = obtener(bd.verdad.amigos, c);
        for (let i = 0; i < amigos.length; i++) {
            if (bd.entidades[amigos[i]] !== "Creator") { continue; }
            m.amigosT = m.amigosT + 1;
            if (sel.has(amigos[i])) { m.amigosD = m.amigosD + 1; }
        }
        if (falsos === null) { continue; }
        // Lo falso: solo cuenta si no es también cierto (un maestro falso que además es amigo de verdad, no).
        const ciertos = new Set();
        for (let i = 0; i < maestros.length; i++) { ciertos.add(maestros[i].id); }
        for (let i = 0; i < amigos.length; i++) { ciertos.add(amigos[i]); }
        for (let i = 0; i < alumnos.length; i++) { ciertos.add(alumnos[i]); }
        const fm = obtener(falsos.maestros, c);
        for (let i = 0; i < fm.length; i++) {
            if (ciertos.has(fm[i].id)) { continue; }
            m.fMaestrosT = m.fMaestrosT + 1;
            if (sel.has(fm[i].id)) { m.fMaestrosD = m.fMaestrosD + 1; }
            const obras = obtener(bd.verdad.obras, fm[i].id);
            for (let k = 0; k < obras.length; k++) {
                if (bd.info[obras[k]].anio <= fm[i].periodo.hasta + 5) {
                    m.fObrasT = m.fObrasT + 1;
                    if (sel.has(obras[k])) { m.fObrasD = m.fObrasD + 1; }
                }
            }
        }
        const fa = obtener(falsos.amigos, c);
        for (let i = 0; i < fa.length; i++) {
            if (ciertos.has(fa[i])) { continue; }
            m.fAmigosT = m.fAmigosT + 1;
            if (sel.has(fa[i])) { m.fAmigosD = m.fAmigosD + 1; }
        }
        const propias = new Set(obtener(bd.verdad.obras, c));
        const fo = obtener(falsos.atribuciones, c);
        for (let i = 0; i < fo.length; i++) {
            if (propias.has(fo[i])) { continue; }
            m.fAtribT = m.fAtribT + 1;
            if (sel.has(fo[i])) { m.fAtribD = m.fAtribD + 1; }
        }
    }
    m.nodos.sort(function (x, y) { return x - y; });
    m.tiempos.sort(function (x, y) { return x - y; });
    return m;
}

function mediana(lista) {
    return lista[Math.floor(lista.length / 2)];
}

function linea(nombre, m, conFalsos) {
    let texto = nombre + ": maestros " + pct(m.maestrosD, m.maestrosT) + " · alumnos " + pct(m.alumnosD, m.alumnosT)
        + " · amigos artistas " + pct(m.amigosD, m.amigosT) + " · obra del maestro de su época " + pct(m.epocaD, m.epocaT);
    if (conFalsos) {
        texto = texto + "\n      FALSOS dentro → maestros " + pct(m.fMaestrosD, m.fMaestrosT) + " (de " + m.fMaestrosT + ")"
            + " · obras de maestros falsos " + pct(m.fObrasD, m.fObrasT) + " (de " + m.fObrasT + ")"
            + " · amigos " + pct(m.fAmigosD, m.fAmigosT) + " (de " + m.fAmigosT + ")"
            + " · atribuciones " + pct(m.fAtribD, m.fAtribT) + " (de " + m.fAtribT + ")";
    }
    if (conFalsos) {
        const vM = m.maestrosD;
        const fM = m.fMaestrosD;
        const vA = m.amigosD;
        const fA = m.fAmigosD;
        texto = texto + "\n      de los que entran son ciertos → maestros " + pct(vM, vM + fM) + " (" + vM + " ciertos, " + fM + " falsos)"
            + " · amigos " + pct(vA, vA + fA) + " (" + vA + " ciertos, " + fA + " falsos)";
    }
    texto = texto + "\n      nodos dibujados (mediana) " + mediana(m.nodos) + " · tiempo mediana " + mediana(m.tiempos).toFixed(1)
        + " ms, máx " + m.tiempos[m.tiempos.length - 1].toFixed(0) + " ms";
    return texto;
}

console.log("Semilla " + SEMILLA);

// A. Sin credibilidades.
const bdA = generarBD(OPCIONES);
const a4 = medir(bdA, CONFIG.v4, null, true);
const a5 = medir(bdA, CONFIG.v5, null, true);
let difMax = 0;
let comparados = 0;
for (const entrada of a4.resultados) {
    const r5 = a5.resultados.get(entrada[0]);
    for (const nodo of entrada[1]) {
        comparados = comparados + 1;
        const dif = Math.abs(nodo[1].S - r5.get(nodo[0]).S);
        if (dif > difMax) { difMax = dif; }
    }
}
console.log("\nA. Sin credibilidades: " + comparados + " valores de S comparados entre v4 y v5, diferencia máxima " + difMax.toExponential(1));
console.log(linea("   v4", a4, false));
console.log(linea("   v5", a5, false));

// B. Con credibilidades y registros falsos.
const bdB = generarBD(OPCIONES);
const cred = anadirCredibilidad(bdB, SEMILLA + 1000);
console.log("\nB. Con credibilidades y registros falsos: " + cred.falsos.cuantos.Mentorship + " mentorías, "
    + cred.falsos.cuantos.Friendship + " amistades y " + cred.falsos.cuantos.Creation + " atribuciones falsas");
a4.resultados = null;
a5.resultados = null;
const b4 = medir(bdB, CONFIG.v4, cred.falsos, false);
const b5 = medir(bdB, CONFIG.v5, cred.falsos, false);
console.log(linea("   v4 (no mira la credibilidad)", b4, true));
console.log(linea("   v5", b5, true));

// C. La v5 con umbrales más bajos (el usuario puede moverlo con el deslizador).
const umbrales = [0.25, 0.2];
for (let i = 0; i < umbrales.length; i++) {
    PARAMETROS.umbral = umbrales[i];
    console.log(linea("   v5 con umbral " + umbrales[i], medir(bdB, CONFIG.v5, cred.falsos, false), true));
}
PARAMETROS.umbral = 0.3;
