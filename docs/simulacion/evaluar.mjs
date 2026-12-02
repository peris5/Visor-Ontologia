// Prueba la relevancia artística v3 sobre la BD simulada grande y comprueba si el resultado tiene sentido.
// También prueba cuatro cambios posibles (experimentos) y la monotonía a gran escala.
// Ejecutar: node --max-old-space-size=6000 evaluar.mjs [semilla]
// Estilo: sin flechas, ternarios, ?., ??, map ni filter.

import { generarBD, derivarParejas } from "./generar_bd.mjs";
import { Grafo, VARIANTES, PARAMETROS, calcularEnGrafo } from "./relevancia_v3_lib.mjs";
import { calcularRapido } from "./relevancia_rapida.mjs";

const UMBRAL = 0.3;
const MAX_NODOS = 150;
const CUOTA_OBRAS = 50;

let semilla = 7;
if (process.argv.length > 2) { semilla = Number(process.argv[2]); }
const OPCIONES = { semilla: semilla, creadores: 2000, personas: 1500, expoPequenas: 700, expoMedianas: 150,
                   salones: 60, eventos: 250 };

// ---------- Utilidades ----------

function ordenada(xs) { return xs.slice().sort(function (a, b) { return a - b; }); }
function mediana(xs) { if (xs.length === 0) { return NaN; } return ordenada(xs)[Math.floor(xs.length / 2)]; }
function percentil(xs, p) {
    if (xs.length === 0) { return NaN; }
    const c = ordenada(xs);
    return c[Math.min(c.length - 1, Math.floor(c.length * p))];
}
function pct(a, b) { if (b === 0) { return "n/a"; } return (100 * a / b).toFixed(1) + " %"; }
function f2(x) { return x.toFixed(2); }
function valorS(res, id) { const r = res.get(id); if (r === undefined) { return 0; } return r.S; }

// Selección normal: umbral y máximo.
function seleccionNormal(res, entidades) {
    return seleccionar(res, entidades, MAX_NODOS + 1);
}
// Selección con cuota: como mucho CUOTA_OBRAS obras; el resto de plazas para lo demás.
function seleccionConCuota(res, entidades) {
    return seleccionar(res, entidades, CUOTA_OBRAS);
}
function seleccionar(res, entidades, maxObras) {
    const lista = [];
    for (const [id, r] of res) { if (r.S >= UMBRAL - 1e-9) { lista.push({ id: id, S: r.S }); } }
    lista.sort(function (x, y) { return y.S - x.S; });
    const elegidos = new Set();
    const desplazados = [];
    let obras = 0;
    let corteEnEmpate = false;
    for (let i = 0; i < lista.length; i++) {
        const esObra = entidades[lista[i].id] === "HeritageItem";
        if (elegidos.size < MAX_NODOS && (!esObra || obras < maxObras)) {
            elegidos.add(lista[i].id);
            if (esObra) { obras = obras + 1; }
        } else {
            desplazados.push(lista[i].id);
        }
    }
    if (lista.length > MAX_NODOS && Math.abs(lista[MAX_NODOS - 1].S - lista[MAX_NODOS].S) < 1e-9) { corteEnEmpate = true; }
    return { elegidos: elegidos, porEncima: lista.length, desplazados: desplazados, corteEnEmpate: corteEnEmpate };
}

// ---------- Construcción ----------

function construir(opcionesDerivacion) {
    const t = Date.now();
    const bd = generarBD(OPCIONES);
    const derivada = derivarParejas(bd, opcionesDerivacion);
    const g = new Grafo(derivada.escenario, VARIANTES.V3);
    return { bd: bd, g: g, estadisticas: derivada.estadisticas, parejas: derivada.escenario.parejas.length, ms: Date.now() - t };
}

const base = construir({});
const bd = base.bd;
console.log("BD simulada (semilla " + semilla + "): " + Object.keys(bd.entidades).length + " entidades, "
            + bd.intermediarios.length + " intermediarios, " + base.parejas + " parejas derivadas, "
            + base.estadisticas.pruebas + " pruebas; " + base.estadisticas.ignoradosPorTamano
            + " intermediarios ignorados por pasar de 200 entidades (" + base.ms + " ms)");
const cuenta = {};
for (const id in bd.entidades) { cuenta[bd.entidades[id]] = (cuenta[bd.entidades[id]] || 0) + 1; }
console.log("  " + JSON.stringify(cuenta));

// Índices de exposiciones que cuentan como evidencia.
const obrasDeExpo = new Map();
const exposDeArtista = new Map();
for (let i = 0; i < bd.intermediarios.length; i++) {
    const it = bd.intermediarios[i];
    if (it.tipo !== "Exposition" || it.participantes.length > 200) { continue; }
    const obras = [];
    for (let k = 0; k < it.participantes.length; k++) {
        const p = it.participantes[k];
        if (p.rol === "obra") { obras.push(p.id); }
        if (p.rol === "expositor") {
            if (!exposDeArtista.has(p.id)) { exposDeArtista.set(p.id, []); }
            exposDeArtista.get(p.id).push(it.id);
        }
    }
    obrasDeExpo.set(it.id, obras);
}

// ---------- Entidades centrales ----------

const azarMuestra = (function () { let a = 12345; return function () { a = (a * 1103515245 + 12345) % 2147483648; return a / 2147483648; }; })();
const centrales = [];
const yaEn = new Set();
function anadirCentral(id) { if (!yaEn.has(id)) { yaEn.add(id); centrales.push(id); } }
const porFama = bd.creadores.slice().sort(function (a, b) { return bd.info[b].fama - bd.info[a].fama; });
for (let i = 0; i < 25; i++) { anadirCentral(porFama[i]); }
while (centrales.length < 325) { anadirCentral(bd.creadores[Math.floor(azarMuestra() * bd.creadores.length)]); }
const personasCentrales = [];
for (let i = 0; i < 40; i++) { personasCentrales.push(bd.personas[Math.floor(azarMuestra() * bd.personas.length)]); }

// ---------- Evaluación de una configuración ----------

function evaluar(g, calc, seleccion) {
    const m = {
        tiempos: [], directos: [], candidatos: [], porEncima: [], llenos: 0, empates: 0,
        maestrosTotal: 0, maestrosDentro: 0, maestrosS: [], maestrosPorMaximo: 0,
        alumnosTotal: 0, alumnosDentro: 0, alumnosPorMaximo: 0,
        obrasPropiasTotal: 0, obrasPropiasDentro: 0,
        epocaS: [], epocaDentro: 0, posteriorS: [], posteriorDentro: 0,
        diagGradoMaestro: [], diagHub: [], diagFuerzaMentoria: [],
        amigoObraS: [], amigoObraDentro: 0, conyAmigoS: [], conyAmigoDentro: 0,
        academiaS: [], academiaDentro: 0, coexpS: [], coexpDentro: 0, coexpEjemplos: [],
        conyugePropioS: [], coincS: [], coincDentro: 0,
        comp: { Creator: 0, Person: 0, Organization: 0, HeritageItem: 0 }, obrasProporcion: [],
        desplazados: 0, desplazadosNoObra: 0, personasVacias: 0, personasPocas: 0, personasNodos: []
    };
    for (let n = 0; n < centrales.length; n++) {
        const c = centrales[n];
        const t0 = process.hrtime.bigint();
        const salida = calc(g, c);
        m.tiempos.push(Number(process.hrtime.bigint() - t0) / 1e6);
        const res = salida.resultados;
        m.directos.push(salida.directos.length);
        m.candidatos.push(res.size);
        const sel = seleccion(res, bd.entidades);
        m.porEncima.push(sel.porEncima);
        if (sel.porEncima > MAX_NODOS) { m.llenos = m.llenos + 1; }
        if (sel.corteEnEmpate) { m.empates = m.empates + 1; }
        let obrasSel = 0;
        for (const id of sel.elegidos) {
            m.comp[bd.entidades[id]] = m.comp[bd.entidades[id]] + 1;
            if (bd.entidades[id] === "HeritageItem") { obrasSel = obrasSel + 1; }
        }
        if (sel.elegidos.size > 0) { m.obrasProporcion.push(obrasSel / sel.elegidos.size); }
        for (let i = 0; i < sel.desplazados.length; i++) {
            m.desplazados = m.desplazados + 1;
            if (bd.entidades[sel.desplazados[i]] !== "HeritageItem") { m.desplazadosNoObra = m.desplazadosNoObra + 1; }
        }
        const porEncimaSet = new Set();
        for (const [id, r] of res) { if (r.S >= UMBRAL - 1e-9) { porEncimaSet.add(id); } }

        // Maestros y sus obras.
        const maestros = bd.verdad.maestros.get(c);
        const esMaestro = new Set();
        const vistas = new Set();
        if (maestros !== undefined) {
            for (let i = 0; i < maestros.length; i++) {
                const mm = maestros[i].id;
                esMaestro.add(mm);
                m.maestrosTotal = m.maestrosTotal + 1;
                m.maestrosS.push(valorS(res, mm));
                if (sel.elegidos.has(mm)) { m.maestrosDentro = m.maestrosDentro + 1; }
                else if (porEncimaSet.has(mm)) { m.maestrosPorMaximo = m.maestrosPorMaximo + 1; }
                m.diagGradoMaestro.push(g.grado(mm));
                m.diagHub.push(g.factorHub(mm));
                m.diagFuerzaMentoria.push(g.evidencia(c, mm).fuerza);
                const obras = bd.verdad.obras.get(mm);
                if (obras === undefined) { continue; }
                const hasta = maestros[i].periodo.hasta;
                for (let k = 0; k < obras.length; k++) {
                    const o = obras[k];
                    if (vistas.has(o)) { continue; }
                    vistas.add(o);
                    const s = valorS(res, o);
                    if (bd.info[o].anio <= hasta + PARAMETROS.margenAnios) {
                        m.epocaS.push(s);
                        if (sel.elegidos.has(o)) { m.epocaDentro = m.epocaDentro + 1; }
                    } else {
                        m.posteriorS.push(s);
                        if (sel.elegidos.has(o)) { m.posteriorDentro = m.posteriorDentro + 1; }
                    }
                }
            }
        }
        // Alumnos.
        const alumnos = bd.verdad.alumnos.get(c);
        if (alumnos !== undefined) {
            for (let i = 0; i < alumnos.length; i++) {
                m.alumnosTotal = m.alumnosTotal + 1;
                if (sel.elegidos.has(alumnos[i])) { m.alumnosDentro = m.alumnosDentro + 1; }
                else if (porEncimaSet.has(alumnos[i])) { m.alumnosPorMaximo = m.alumnosPorMaximo + 1; }
            }
        }
        // Obras propias.
        const propias = bd.verdad.obras.get(c);
        if (propias !== undefined) {
            for (let i = 0; i < propias.length; i++) {
                m.obrasPropiasTotal = m.obrasPropiasTotal + 1;
                if (sel.elegidos.has(propias[i])) { m.obrasPropiasDentro = m.obrasPropiasDentro + 1; }
            }
        }
        // Amigos: sus obras y sus cónyuges no artistas, sin relación propia con la central.
        const amigos = bd.verdad.amigos.get(c);
        if (amigos !== undefined) {
            for (let i = 0; i < amigos.length; i++) {
                const a = amigos[i];
                if (esMaestro.has(a)) { continue; }
                const obras = bd.verdad.obras.get(a);
                if (obras !== undefined) {
                    for (let k = 0; k < obras.length; k++) {
                        if (g.evidencia(c, obras[k]) !== null) { continue; }
                        m.amigoObraS.push(valorS(res, obras[k]));
                        if (sel.elegidos.has(obras[k])) { m.amigoObraDentro = m.amigoObraDentro + 1; }
                    }
                }
                const cy = bd.verdad.conyuge.get(a);
                if (cy !== undefined && cy !== c && bd.entidades[cy] === "Person" && g.evidencia(c, cy) === null) {
                    m.conyAmigoS.push(valorS(res, cy));
                    if (sel.elegidos.has(cy)) { m.conyAmigoDentro = m.conyAmigoDentro + 1; }
                }
            }
        }
        const cyp = bd.verdad.conyuge.get(c);
        if (cyp !== undefined) { m.conyugePropioS.push(valorS(res, cyp)); }
        // Compañeros de academia que solo comparten la academia.
        const ac = bd.verdad.academia.get(c);
        if (ac !== undefined) {
            for (const [otro, ac2] of bd.verdad.academia) {
                if (otro === c || ac2 !== ac || g.evidencia(c, otro) !== null) { continue; }
                m.academiaS.push(valorS(res, otro));
                if (sel.elegidos.has(otro)) { m.academiaDentro = m.academiaDentro + 1; }
            }
        }
        // Obras ajenas expuestas junto a las suyas (ni suyas ni del maestro).
        const expos = exposDeArtista.get(c);
        if (expos !== undefined) {
            const vistasExpo = new Set();
            for (let i = 0; i < expos.length; i++) {
                const obras = obrasDeExpo.get(expos[i]);
                for (let k = 0; k < obras.length; k++) {
                    const o = obras[k];
                    const autor = bd.verdad.autorDe.get(o);
                    if (autor === c || esMaestro.has(autor) || vistasExpo.has(o)) { continue; }
                    vistasExpo.add(o);
                    const s = valorS(res, o);
                    m.coexpS.push(s);
                    if (sel.elegidos.has(o)) {
                        m.coexpDentro = m.coexpDentro + 1;
                        if (m.coexpEjemplos.length < 3) { m.coexpEjemplos.push({ central: c, obra: o, autor: autor, r: res.get(o) }); }
                    }
                }
            }
        }
        // Personas unidas a la central solo por coincidencias.
        for (const x of g.vecinoDe(c)) {
            const cl = bd.entidades[x];
            if (cl !== "Creator" && cl !== "Person") { continue; }
            const e = g.evidencia(c, x);
            if (e.declarada) { continue; }
            m.coincS.push(valorS(res, x));
            if (sel.elegidos.has(x)) { m.coincDentro = m.coincDentro + 1; }
        }
    }
    // Personas no creadoras como entidad central.
    for (let i = 0; i < personasCentrales.length; i++) {
        const res = calc(g, personasCentrales[i]).resultados;
        const sel = seleccion(res, bd.entidades);
        m.personasNodos.push(sel.elegidos.size);
        if (sel.elegidos.size === 0) { m.personasVacias = m.personasVacias + 1; }
        if (sel.elegidos.size < 3) { m.personasPocas = m.personasPocas + 1; }
    }
    return m;
}

function filaResumen(nombre, m) {
    return [nombre,
        pct(m.maestrosDentro, m.maestrosTotal),
        pct(m.alumnosDentro, m.alumnosTotal),
        pct(m.epocaDentro, m.epocaS.length) + " (" + f2(mediana(m.epocaS)) + ")",
        pct(m.posteriorDentro, m.posteriorS.length),
        pct(m.amigoObraDentro, m.amigoObraS.length),
        pct(m.coexpDentro, m.coexpS.length),
        pct(m.coincDentro, m.coincS.length),
        pct(mediana(m.obrasProporcion), 1),
        String(m.desplazadosNoObra)];
}

function imprimirTabla(filas) {
    const cab = ["Config.", "Maestros", "Alumnos", "Obra maestro época (S med.)", "Obra maestro tardía",
                 "Obra amigo", "Obra coexpuesta", "Solo coincid.", "% obras subgrafo", "Personas desplazadas"];
    const todas = [cab];
    for (let i = 0; i < filas.length; i++) { todas.push(filas[i]); }
    const anchos = [];
    for (let j = 0; j < cab.length; j++) {
        let w = 0;
        for (let i = 0; i < todas.length; i++) { if (todas[i][j].length > w) { w = todas[i][j].length; } }
        anchos.push(w);
    }
    for (let i = 0; i < todas.length; i++) {
        let linea = "";
        for (let j = 0; j < cab.length; j++) { linea = linea + todas[i][j].padEnd(anchos[j] + 2); }
        console.log(linea);
    }
}

function calcBase(g, c) { return calcularRapido(g, c, {}); }
function calcHubTipo(g, c) { return calcularRapido(g, c, { hubPorTipo: true }); }

// ---------- 1. Configuración actual ----------

console.log("\n=== 1. Configuración actual (V3 tal cual) ===");
const mb = evaluar(base.g, calcBase, seleccionNormal);
console.log("Tiempo por entidad central (cálculo rápido): mediana " + f2(mediana(mb.tiempos)) + " ms, p95 "
            + f2(percentil(mb.tiempos, 0.95)) + " ms, máx " + f2(percentil(mb.tiempos, 1)) + " ms");
console.log("Nodos directos: mediana " + mediana(mb.directos) + ", p95 " + percentil(mb.directos, 0.95) + ", máx " + percentil(mb.directos, 1));
console.log("Candidatos: mediana " + mediana(mb.candidatos) + ", máx " + percentil(mb.candidatos, 1));
console.log("Nodos con S ≥ 0,3: mediana " + mediana(mb.porEncima) + ", p95 " + percentil(mb.porEncima, 0.95) + ", máx " + percentil(mb.porEncima, 1)
            + "; llenan el máximo de 150: " + mb.llenos + " de " + centrales.length + "; corte de los 150 en un empate: " + mb.empates);
let totalSel = 0;
for (const k in mb.comp) { totalSel = totalSel + mb.comp[k]; }
let comp = "Composición de lo dibujado:";
for (const k in mb.comp) { comp = comp + " " + k + " " + pct(mb.comp[k], totalSel); }
console.log(comp);
console.log("Maestros dentro " + pct(mb.maestrosDentro, mb.maestrosTotal) + " de " + mb.maestrosTotal + " (fuera por el máximo: " + mb.maestrosPorMaximo
            + "); S mediana " + f2(mediana(mb.maestrosS)) + ", mínima " + f2(percentil(mb.maestrosS, 0)));
console.log("Alumnos dentro " + pct(mb.alumnosDentro, mb.alumnosTotal) + " de " + mb.alumnosTotal + " (fuera por el máximo: " + mb.alumnosPorMaximo + ")");
console.log("Obras propias dentro " + pct(mb.obrasPropiasDentro, mb.obrasPropiasTotal) + " de " + mb.obrasPropiasTotal);
console.log("Obras del maestro de su época dentro " + pct(mb.epocaDentro, mb.epocaS.length) + " de " + mb.epocaS.length
            + "; S mediana " + f2(mediana(mb.epocaS)) + ", p90 " + f2(percentil(mb.epocaS, 0.9)));
console.log("   diagnóstico: grado del maestro mediana " + mediana(mb.diagGradoMaestro) + ", penalización h mediana " + f2(mediana(mb.diagHub))
            + ", fuerza de la mentoría mediana " + f2(mediana(mb.diagFuerzaMentoria)));
console.log("Obras del maestro muy posteriores dentro " + pct(mb.posteriorDentro, mb.posteriorS.length) + "; S mediana " + f2(mediana(mb.posteriorS)));
console.log("Obras de amigos dentro " + pct(mb.amigoObraDentro, mb.amigoObraS.length) + " de " + mb.amigoObraS.length + "; S p99 " + f2(percentil(mb.amigoObraS, 0.99)));
console.log("Cónyuges no artistas de amigos dentro " + pct(mb.conyAmigoDentro, mb.conyAmigoS.length) + " de " + mb.conyAmigoS.length + "; S máx " + f2(percentil(mb.conyAmigoS, 1)));
console.log("Compañeros de academia sin otro vínculo dentro " + pct(mb.academiaDentro, mb.academiaS.length) + " de " + mb.academiaS.length + "; S máx " + f2(percentil(mb.academiaS, 1)));
console.log("Obras ajenas expuestas con las suyas dentro " + pct(mb.coexpDentro, mb.coexpS.length) + " de " + mb.coexpS.length + "; S p99 " + f2(percentil(mb.coexpS, 0.99)));
for (let i = 0; i < mb.coexpEjemplos.length; i++) {
    const x = mb.coexpEjemplos[i];
    let padres = "";
    for (let k = 0; k < x.r.padres.length; k++) { padres = padres + x.r.padres[k] + "(" + bd.entidades[x.r.padres[k]] + ") "; }
    console.log("   ejemplo: " + x.central + " → " + x.obra + " de " + x.autor + ": S=" + f2(x.r.S) + " R=" + f2(x.r.R) + " C=" + f2(x.r.C) + " vía " + padres);
}
console.log("Cónyuge propio: S mediana " + f2(mediana(mb.conyugePropioS)) + ", mínima " + f2(percentil(mb.conyugePropioS, 0)));
console.log("Personas unidas solo por coincidencias: " + mb.coincS.length + "; dentro " + pct(mb.coincDentro, mb.coincS.length)
            + "; S p99 " + f2(percentil(mb.coincS, 0.99)) + ", máx " + f2(percentil(mb.coincS, 1)));
console.log("Personas no creadoras como central: nodos dibujados mediana " + mediana(mb.personasNodos) + "; sin ningún nodo "
            + mb.personasVacias + " de " + personasCentrales.length + "; con menos de 3: " + mb.personasPocas);

// Tiempo del cálculo original (recorre candidatos × directos) para comparar.
const tiemposLentos = [];
for (let i = 0; i < 60; i++) {
    const t0 = process.hrtime.bigint();
    calcularEnGrafo(base.g, centrales[i], "V3");
    tiemposLentos.push(Number(process.hrtime.bigint() - t0) / 1e6);
}
console.log("Tiempo del cálculo original (60 centrales, caché ya caliente): mediana " + f2(mediana(tiemposLentos)) + " ms, máx " + f2(percentil(tiemposLentos, 1)) + " ms");

// ---------- 2. Experimentos ----------

console.log("\n=== 2. Experimentos ===");
const filas = [filaResumen("Actual", mb)];
const e1 = evaluar(base.g, calcHubTipo, seleccionNormal);
filas.push(filaResumen("E1 hub por tipo", e1));
const personasG = construir({ contarPersonas: true });
const e2 = evaluar(personasG.g, calcBase, seleccionNormal);
filas.push(filaResumen("E2 p = personas", e2));
const e3 = evaluar(base.g, calcBase, seleccionConCuota);
filas.push(filaResumen("E3 cuota obras " + CUOTA_OBRAS, e3));
const e4 = evaluar(personasG.g, calcHubTipo, seleccionConCuota);
filas.push(filaResumen("E1+E2+E3", e4));
const lugarG = construir({ contarPersonas: true, coincidenciaSalvoLugar: true });
const e5 = evaluar(lugarG.g, calcHubTipo, seleccionConCuota);
filas.push(filaResumen("E1+E2+E3+E4", e5));
imprimirTabla(filas);
console.log("E1+E2+E3+E4: obras de amigos S p99 " + f2(percentil(e5.amigoObraS, 0.99)) + "; cónyuges de amigos dentro " + pct(e5.conyAmigoDentro, e5.conyAmigoS.length)
            + "; academia dentro " + pct(e5.academiaDentro, e5.academiaS.length) + "; obras coexpuestas S p99 " + f2(percentil(e5.coexpS, 0.99))
            + "; solo coincidencias S máx " + f2(percentil(e5.coincS, 1)) + "; obras propias dentro " + pct(e5.obrasPropiasDentro, e5.obrasPropiasTotal));
console.log("E1+E2+E3: obras de amigos S p99 " + f2(percentil(e4.amigoObraS, 0.99)) + "; cónyuges de amigos dentro " + pct(e4.conyAmigoDentro, e4.conyAmigoS.length)
            + "; academia dentro " + pct(e4.academiaDentro, e4.academiaS.length) + "; personas no creadoras sin nodos " + e4.personasVacias
            + "; solo coincidencias S máx " + f2(percentil(e4.coincS, 1)));

// ---------- 3. Monotonía a gran escala ----------

console.log("\n=== 3. Monotonía con datos grandes: añadir una relación nunca baja a nadie ===");
const TIPOS_PRUEBA = ["Friendship", "Mentorship", "Exposition", "Creation", "coworking", "Event", "Marriage"];
function quitarUltima(g, a, b, eraNueva) {
    const clave = g.clave(a, b);
    const lista = g.pruebas.get(clave);
    lista.pop();
    if (eraNueva) {
        g.pruebas.delete(clave);
        g.vecinoDe(a).delete(b);
        g.vecinoDe(b).delete(a);
    }
}
function limpiarCaches(g) { g.cacheEvidencia = new Map(); g.cacheGradoTipo = undefined; }
function probarMonotonia(g, opciones, intentos) {
    const r = { intentos: 0, bajadas: 0, bajadaMax: 0, nodosComparados: 0 };
    for (let k = 0; k < intentos; k++) {
        const c = centrales[(k * 7) % centrales.length];
        const antes = calcularRapido(g, c, opciones).resultados;
        // Una relación nueva entre dos nodos al azar de la zona de la central (o con la propia central).
        const zona = [];
        for (const id of antes.keys()) { zona.push(id); }
        zona.push(c);
        const a = zona[Math.floor(azarMuestra() * zona.length)];
        let b = zona[Math.floor(azarMuestra() * zona.length)];
        if (a === b) { b = c; }
        if (a === b) { continue; }
        const tipo = TIPOS_PRUEBA[Math.floor(azarMuestra() * TIPOS_PRUEBA.length)];
        const roles = {};
        roles[a] = "maestro";
        roles[b] = "aprendiz";
        const prueba = { tipo: tipo, participantes: 2 + Math.floor(azarMuestra() * 10), factorTiempo: 1,
                         declarada: azarMuestra() < 0.6, roles: roles };
        const eraNueva = !g.pruebas.has(g.clave(a, b));
        g.anadir(a, b, [prueba]);
        limpiarCaches(g);
        const despues = calcularRapido(g, c, opciones).resultados;
        for (const [id, va] of antes) {
            r.nodosComparados = r.nodosComparados + 1;
            const vd = despues.get(id);
            let sd = 0;
            if (vd !== undefined) { sd = vd.S; }
            if (sd < va.S - 1e-12) {
                r.bajadas = r.bajadas + 1;
                if (va.S - sd > r.bajadaMax) { r.bajadaMax = va.S - sd; }
            }
        }
        quitarUltima(g, a, b, eraNueva);
        limpiarCaches(g);
        r.intentos = r.intentos + 1;
    }
    return r;
}
const mSin = probarMonotonia(base.g, { sinHub: true }, 60);
console.log("Sin penalización por grado: " + mSin.intentos + " relaciones añadidas, " + mSin.nodosComparados + " valores comparados, "
            + mSin.bajadas + " bajadas");
const mCon = probarMonotonia(base.g, {}, 60);
console.log("Con penalización por grado (la excepción prevista): " + mCon.intentos + " relaciones añadidas, " + mCon.bajadas
            + " bajadas, la mayor de " + mCon.bajadaMax.toExponential(2));
