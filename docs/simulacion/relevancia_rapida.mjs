// Misma fórmula única (V3) que calcularUnificado, recorriendo solo los vecinos de cada nodo directo
// en lugar de cruzar todos los candidatos con todos los directos. Da el mismo resultado.
// Opciones para los experimentos:
//   hubPorTipo: la penalización por grado cuenta solo los vecinos de y unidos por el tipo del segundo tramo
//   sinHub:     sin penalización por grado (para comprobar la monotonía exacta)
// Estilo: sin flechas, ternarios, ?., ??, map ni filter.

import { VARIANTES, PARAMETROS, noisyOr, transmision } from "./relevancia_v3_lib.mjs";

const V3 = VARIANTES.V3;

function gradoPorTipo(g, y, tipo) {
    if (g.cacheGradoTipo === undefined) { g.cacheGradoTipo = new Map(); }
    const clave = y + ">" + tipo;
    if (g.cacheGradoTipo.has(clave)) { return g.cacheGradoTipo.get(clave); }
    let n = 0;
    for (const x of g.vecinoDe(y)) {
        const pr = g.pruebas.get(g.clave(y, x));
        for (let i = 0; i < pr.length; i++) {
            if (pr[i].tipo === tipo) { n = n + 1; break; }
        }
    }
    g.cacheGradoTipo.set(clave, n);
    return n;
}

function factorHub(g, y, tipoSegundo, opciones) {
    if (opciones.sinHub) { return 1; }
    if (!opciones.hubPorTipo) { return g.factorHub(y); }
    const k0 = PARAMETROS.gradoReferencia;
    const f = Math.log(2 + k0) / Math.log(2 + gradoPorTipo(g, y, tipoSegundo));
    if (f < 1) { return f; }
    return 1;
}

export function calcularRapido(g, c, opciones) {
    const p = PARAMETROS;
    // Nodos directos.
    const directos = [];
    const esDirecto = new Set();
    for (const nodo of g.vecinoDe(c)) {
        const e = g.evidencia(c, nodo);
        if (e.fuerza * e.certeza * g.factorEntidad(nodo) >= p.umbralDirecto) {
            directos.push(nodo);
            esDirecto.add(nodo);
        }
    }
    // Lo que cada directo aporta a cada nodo, acumulado como producto de (1 − aportación).
    const restoR = new Map();
    const restoC = new Map();
    const padres = new Map();
    function acumular(x, aR, aC, y) {
        if (!restoR.has(x)) { restoR.set(x, 1); restoC.set(x, 1); padres.set(x, []); }
        restoR.set(x, restoR.get(x) * (1 - aR));
        restoC.set(x, restoC.get(x) * (1 - aC));
        if (y !== null) { padres.get(x).push(y); }
    }
    for (const x of g.vecinoDe(c)) {
        const e0 = g.evidencia(c, x);
        acumular(x, e0.fuerza * g.factorEntidad(x), e0.certeza, null);
    }
    for (let j = 0; j < directos.length; j++) {
        const y = directos[j];
        const ecy = g.evidencia(c, y);
        const fy = g.factorEntidad(y);
        for (const x of g.vecinoDe(y)) {
            if (x === c) { continue; }
            const e = g.evidencia(y, x);
            const tr = transmision(ecy, e, V3);
            const aR = fy * tr * e.fuerza * g.factorEntidad(x) * factorHub(g, y, e.tipo, opciones);
            const aC = ecy.certeza * e.certeza * p.delta;
            acumular(x, aR, aC, y);
        }
    }
    const resultados = new Map();
    for (const [x, rr] of restoR) {
        const r = 1 - rr;
        const cc = 1 - restoC.get(x);
        let origen = "deducida";
        let propia = 0;
        const e0 = g.evidencia(c, x);
        if (e0 !== null) { propia = e0.fuerza * g.factorEntidad(x) * e0.certeza; }
        if (esDirecto.has(x)) {
            origen = "coincidencias";
            if (e0.declarada) { origen = "declarada"; }
        }
        resultados.set(x, { S: r * cc, R: r, C: cc, origen: origen, padres: padres.get(x), propia: propia });
    }
    return { resultados: resultados, directos: directos };
}
