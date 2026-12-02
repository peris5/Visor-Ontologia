// Añade credibilidad a la BD simulada (generar_bd.mjs) y mete registros FALSOS, para comprobar si la v5
// los filtra. Supuestos (inventados, para la prueba):
//   - Cada registro viene de una fuente; la credibilidad κ es la de la fuente y está bien calibrada:
//     de los registros con κ = 0,25, uno de cada cuatro es cierto.
//   - Por eso, por cada registro cierto de una fuente con credibilidad κ hay (1 − κ)/κ registros falsos
//     de esa misma fuente (en mentorías, amistades y atribuciones de obras, que es donde se inventa).
//   - Los falsos se parecen a los ciertos: las mentorías y las atribuciones falsas prefieren a los
//     artistas famosos (el «fue alumno de Sorolla» de las anécdotas), con edades y fechas posibles.
// Estilo: sin flechas, ternarios, ?., ??, map ni filter.

export const FUENTES = { catalogo: 0.95, archivo: 0.85, prensa: 0.7, testimonio: 0.5, anecdota: 0.25 };

// De qué fuentes salen los registros ciertos de cada tipo (probabilidades).
const MEZCLAS = {
    Creation:    { catalogo: 0.70, archivo: 0.20, prensa: 0.07, anecdota: 0.03 },
    Mentorship:  { archivo: 0.40, prensa: 0.25, testimonio: 0.20, anecdota: 0.15 },
    Friendship:  { prensa: 0.25, testimonio: 0.40, anecdota: 0.35 },
    Marriage:    { archivo: 0.80, prensa: 0.15, testimonio: 0.05 },
    Filiation:   { archivo: 0.80, prensa: 0.15, testimonio: 0.05 },
    Collaboration: { archivo: 0.60, prensa: 0.30, testimonio: 0.10 },
    Employement: { archivo: 0.60, prensa: 0.30, testimonio: 0.10 },
    Founding:    { archivo: 0.60, prensa: 0.30, testimonio: 0.10 },
    Exhibition:  { catalogo: 0.60, prensa: 0.30, testimonio: 0.10 },
    Event:       { prensa: 0.40, testimonio: 0.35, anecdota: 0.25 },
    Wedding:     { prensa: 0.40, testimonio: 0.35, anecdota: 0.25 }
};
const TIPOS_CON_FALSOS = ["Mentorship", "Friendship", "Creation"];

function crearAzar(semilla) {
    let a = semilla >>> 0;
    return function () {
        a = (a + 0x6D2B79F5) >>> 0;
        let t = a;
        t = Math.imul(t ^ (t >>> 15), t | 1);
        t = t ^ (t + Math.imul(t ^ (t >>> 7), t | 61));
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
}

export function anadirCredibilidad(bd, semilla) {
    const azar = crearAzar(semilla);
    function entero(a, b) { return a + Math.floor(azar() * (b - a + 1)); }
    function elegirFuente(mezcla) {
        let r = azar();
        let ultima = null;
        for (const fuente in mezcla) {
            ultima = fuente;
            r = r - mezcla[fuente];
            if (r <= 0) { return fuente; }
        }
        return ultima;
    }
    function elegirPonderado(lista, peso) {
        let total = 0;
        for (let i = 0; i < lista.length; i++) { total = total + peso(lista[i]); }
        let r = azar() * total;
        for (let i = 0; i < lista.length; i++) {
            r = r - peso(lista[i]);
            if (r <= 0) { return lista[i]; }
        }
        return lista[lista.length - 1];
    }
    function lista(mapa, clave) {
        if (!mapa.has(clave)) { mapa.set(clave, []); }
        return mapa.get(clave);
    }

    // 1. Credibilidad de los registros ciertos y cuántos hay de cada tipo y fuente.
    const ciertos = {};
    for (let i = 0; i < bd.intermediarios.length; i++) {
        const it = bd.intermediarios[i];
        const mezcla = MEZCLAS[it.tipo];
        if (mezcla === undefined) { continue; }
        const fuente = elegirFuente(mezcla);
        it.credibilidad = FUENTES[fuente];
        it.fuente = fuente;
        if (ciertos[it.tipo] === undefined) { ciertos[it.tipo] = {}; }
        if (ciertos[it.tipo][fuente] === undefined) { ciertos[it.tipo][fuente] = 0; }
        ciertos[it.tipo][fuente] = ciertos[it.tipo][fuente] + 1;
    }

    // 2. Registros falsos: (1 − κ)/κ por cada cierto de la misma fuente.
    const falsos = { maestros: new Map(), amigos: new Map(), atribuciones: new Map(), cuantos: {} };
    const info = bd.info;
    const creadores = bd.creadores;
    const obras = [];
    for (const id in bd.entidades) { if (bd.entidades[id] === "HeritageItem") { obras.push(id); } }
    let contador = 0;
    for (let t = 0; t < TIPOS_CON_FALSOS.length; t++) {
        const tipo = TIPOS_CON_FALSOS[t];
        falsos.cuantos[tipo] = 0;
        for (const fuente in ciertos[tipo]) {
            const kappa = FUENTES[fuente];
            const n = Math.round(ciertos[tipo][fuente] * (1 - kappa) / kappa);
            for (let k = 0; k < n; k++) {
                contador = contador + 1;
                const id = "F" + contador;
                if (tipo === "Mentorship") {
                    const alumno = creadores[Math.floor(azar() * creadores.length)];
                    const nac = info[alumno].nacimiento;
                    const posibles = [];
                    for (let q = 0; q < creadores.length; q++) {
                        const dif = nac - info[creadores[q]].nacimiento;
                        if (dif >= 15 && dif <= 45) { posibles.push(creadores[q]); }
                    }
                    if (posibles.length === 0) { continue; }
                    const maestro = elegirPonderado(posibles, function (x) { return Math.pow(info[x].fama, 1.5); });
                    const desde = nac + entero(14, 19);
                    const per = { desde: desde, hasta: desde + entero(3, 6) };
                    bd.intermediarios.push({ id: id, tipo: "Mentorship", periodo: per, credibilidad: kappa, fuente: fuente, falso: true,
                                             participantes: [{ id: maestro, rol: "maestro" }, { id: alumno, rol: "aprendiz" }] });
                    lista(falsos.maestros, alumno).push({ id: maestro, periodo: per });
                } else if (tipo === "Friendship") {
                    const a = creadores[Math.floor(azar() * creadores.length)];
                    let b = null;
                    let intentos = 0;
                    while (b === null && intentos < 200) {
                        intentos = intentos + 1;
                        const otro = creadores[Math.floor(azar() * creadores.length)];
                        if (otro !== a && Math.abs(info[otro].nacimiento - info[a].nacimiento) <= 12) { b = otro; }
                    }
                    if (b === null) { continue; }
                    bd.intermediarios.push({ id: id, tipo: "Friendship", periodo: null, credibilidad: kappa, fuente: fuente, falso: true,
                                             participantes: [{ id: a, rol: "amigo" }, { id: b, rol: "amigo" }] });
                    lista(falsos.amigos, a).push(b);
                    lista(falsos.amigos, b).push(a);
                } else {
                    const obra = obras[Math.floor(azar() * obras.length)];
                    const anio = info[obra].anio;
                    const activos = [];
                    for (let q = 0; q < creadores.length; q++) {
                        const c = creadores[q];
                        if (c !== info[obra].autor && anio >= info[c].nacimiento + 18 && anio <= info[c].nacimiento + 80) { activos.push(c); }
                    }
                    if (activos.length === 0) { continue; }
                    const autorFalso = elegirPonderado(activos, function (x) { return info[x].fama; });
                    bd.intermediarios.push({ id: id, tipo: "Creation", periodo: { desde: anio, hasta: anio }, credibilidad: kappa, fuente: fuente, falso: true,
                                             participantes: [{ id: autorFalso, rol: "autor" }, { id: obra, rol: "obra" }] });
                    lista(falsos.atribuciones, autorFalso).push(obra);
                }
                falsos.cuantos[tipo] = falsos.cuantos[tipo] + 1;
            }
        }
    }
    return { ciertos: ciertos, falsos: falsos };
}
