// Versión del 02/12/2026: nombres del diseño de REFRACTS del 02/12 (Exhibition, Collaboration, Founding, HOSTED_BY).
// Genera una base de datos simulada con la forma de REFRACTS (DISEÑObd_REFRACTS), mucho más grande
// que los datos de prueba, y aplica la regla genérica de relaciones derivadas (analisis_bd_neo4j.md §3).
// Todos los nombres son inventados (C0001 = creador, P0001 = persona no creadora, etc.).
// Devuelve:
//   - intermediarios: los nodos Relationship y Event con sus participantes (como en Neo4j)
//   - escenario: { entidades, parejas } en el formato del prototipo v3
//   - verdad: lo que sabemos por construcción (maestros, amigos, cónyuges, obras...) para comprobar
// Estilo: sin flechas, ternarios, ?., ??, map ni filter.

export const TIPOS_COINCIDENCIA = ["Exhibition", "Wedding", "Event"];
export const MAX_PARTICIPANTES_EVIDENCIA = 200;
export const MAX_PARTICIPANTES_DIBUJABLE = 10;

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

function relleno(n, ancho) {
    let s = String(n);
    while (s.length < ancho) { s = "0" + s; }
    return s;
}

export function generarBD(opciones) {
    const azar = crearAzar(opciones.semilla);
    const N_CREADORES = opciones.creadores;
    const N_PERSONAS = opciones.personas;

    function entero(a, b) { return a + Math.floor(azar() * (b - a + 1)); }
    function elegir(lista) { return lista[Math.floor(azar() * lista.length)]; }
    function si(p) { return azar() < p; }
    function poisson(media) {
        const limite = Math.exp(-media);
        let k = 0;
        let prod = azar();
        while (prod > limite) { k = k + 1; prod = prod * azar(); }
        return k;
    }
    // Elige de una lista con pesos (lista de ids, función de peso).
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

    const info = {};
    const entidades = {};
    const intermediarios = [];
    const verdad = {
        maestros: new Map(), alumnos: new Map(), amigos: new Map(), conyuge: new Map(),
        obras: new Map(), autorDe: new Map(), academia: new Map(), taller: new Map(),
        exposicionesDe: new Map()
    };
    function lista(mapa, clave) {
        if (!mapa.has(clave)) { mapa.set(clave, []); }
        return mapa.get(clave);
    }
    function nuevaEntidad(id, clase, datos) {
        entidades[id] = clase;
        datos.clase = clase;
        info[id] = datos;
    }
    let contador = 0;
    function intermediario(tipo, participantes, periodo) {
        contador = contador + 1;
        intermediarios.push({ id: "I" + contador, tipo: tipo, participantes: participantes, periodo: periodo });
    }
    function periodo(desde, hasta) { return { desde: desde, hasta: hasta }; }

    // ---- Entidades ----
    const creadores = [];
    for (let i = 1; i <= N_CREADORES; i++) {
        const id = "C" + relleno(i, 4);
        // Fama con cola larga (Pareto): unos pocos creadores tienen muchas obras y muchos alumnos.
        const fama = Math.min(80, Math.pow(1 / (1 - azar()), 1 / 1.3));
        let sub = "Painter";
        if (si(0.2)) { sub = "Designer"; }
        nuevaEntidad(id, "Creator", { nacimiento: entero(1820, 1920), fama: fama, sub: sub });
        creadores.push(id);
    }
    const personas = [];
    for (let i = 1; i <= N_PERSONAS; i++) {
        const id = "P" + relleno(i, 4);
        nuevaEntidad(id, "Person", { nacimiento: entero(1810, 1920) });
        personas.push(id);
    }
    const orgs = { academia: [], taller: [], museo: [], galeria: [], circulo: [], empresa: [] };
    const cuantas = { academia: 3, taller: 40, museo: 25, galeria: 40, circulo: 20, empresa: 15 };
    const prefijo = { academia: "A", taller: "T", museo: "M", galeria: "G", circulo: "K", empresa: "E" };
    for (const tipo in cuantas) {
        for (let i = 1; i <= cuantas[tipo]; i++) {
            const id = prefijo[tipo] + relleno(i, 2);
            nuevaEntidad(id, "Organization", { tipo: tipo, fundacion: entero(1800, 1920) });
            orgs[tipo].push(id);
        }
    }

    function activo(id, anio) {
        const n = info[id].nacimiento;
        return anio >= n + 18 && anio <= n + 80;
    }

    // ---- Fundación de organizaciones (Fund) ----
    const todasOrgs = [];
    for (const tipo in orgs) { for (let i = 0; i < orgs[tipo].length; i++) { todasOrgs.push(orgs[tipo][i]); } }
    for (let i = 0; i < todasOrgs.length; i++) {
        const org = todasOrgs[i];
        const f = info[org].fundacion;
        const n = entero(1, 3);
        const part = [{ id: org, rol: "fundada" }];
        for (let k = 0; k < n; k++) {
            let candidato = elegir(personas);
            if (si(0.4)) { candidato = elegir(creadores); }
            if (info[candidato].nacimiento < f - 20) { part.push({ id: candidato, rol: "fundador" }); }
        }
        if (part.length > 1) { intermediario("Founding", part, periodo(f, f)); }
    }

    // ---- Obras (Creation) ----
    let nObrasTotal = 0;
    for (let i = 0; i < creadores.length; i++) {
        const c = creadores[i];
        const n = Math.min(400, Math.round(2 + 3 * info[c].fama));
        for (let k = 0; k < n; k++) {
            nObrasTotal = nObrasTotal + 1;
            const obra = "H" + relleno(nObrasTotal, 5);
            const anio = Math.min(1965, entero(info[c].nacimiento + 18, info[c].nacimiento + 75));
            nuevaEntidad(obra, "HeritageItem", { anio: anio, autor: c });
            const part = [{ id: c, rol: "autor" }, { id: obra, rol: "obra" }];
            if (si(0.05)) {
                const coautor = elegir(creadores);
                if (coautor !== c && activo(coautor, anio)) { part.push({ id: coautor, rol: "autor" }); }
            }
            intermediario("Creation", part, periodo(anio, anio));
            lista(verdad.obras, c).push(obra);
            verdad.autorDe.set(obra, c);
        }
    }

    // ---- Academias: alumnos (Event genérico en el centro: REFRACTS no tiene un tipo para estudiar) y profesores (Employement) ----
    for (let i = 0; i < creadores.length; i++) {
        const c = creadores[i];
        if (si(0.7)) {
            // La primera academia es la grande.
            let ac = orgs.academia[0];
            if (si(0.35)) { ac = elegir(orgs.academia); }
            const desde = info[c].nacimiento + entero(15, 18);
            intermediario("Event", [{ id: c, rol: "alumno" }, { id: ac, rol: "lugar" }], periodo(desde, desde + 4));
            verdad.academia.set(c, ac);
        }
        if (info[c].fama > 8 && si(0.5)) {
            const desde = info[c].nacimiento + entero(30, 40);
            intermediario("Employement", [{ id: c, rol: "profesor" }, { id: elegir(orgs.academia), rol: "lugar" }],
                          periodo(desde, desde + entero(10, 25)));
        }
    }

    // ---- Talleres compartidos (coworking) ----
    for (let i = 0; i < orgs.taller.length; i++) {
        const t = orgs.taller[i];
        const grupos = entero(1, 4);
        for (let g = 0; g < grupos; g++) {
            const base = elegir(creadores);
            const n0 = info[base].nacimiento;
            const miembros = [base];
            const tam = entero(2, 6);
            let intentos = 0;
            while (miembros.length < tam && intentos < 500) {
                intentos = intentos + 1;
                const otro = elegir(creadores);
                if (Math.abs(info[otro].nacimiento - n0) <= 8 && miembros.indexOf(otro) < 0) { miembros.push(otro); }
            }
            if (miembros.length < 2) { continue; }
            const desde = n0 + entero(22, 35);
            const part = [{ id: t, rol: "lugar" }];
            for (let k = 0; k < miembros.length; k++) {
                part.push({ id: miembros[k], rol: "companero" });
                verdad.taller.set(miembros[k], t);
            }
            intermediario("Collaboration", part, periodo(desde, desde + entero(2, 10)));
        }
    }

    // ---- Mentoría ----
    for (let i = 0; i < creadores.length; i++) {
        const c = creadores[i];
        if (!si(0.65)) { continue; }
        const n = info[c].nacimiento;
        const posibles = [];
        for (let k = 0; k < creadores.length; k++) {
            const m = creadores[k];
            const dif = n - info[m].nacimiento;
            if (dif >= 15 && dif <= 45) { posibles.push(m); }
        }
        if (posibles.length === 0) { continue; }
        const cuantos = entero(1, 2);
        const elegidos = [];
        for (let k = 0; k < cuantos; k++) {
            const m = elegirPonderado(posibles, function (x) { return Math.pow(info[x].fama, 1.5); });
            if (elegidos.indexOf(m) >= 0) { continue; }
            elegidos.push(m);
            const desde = n + entero(14, 19);
            const per = periodo(desde, desde + entero(3, 6));
            const part = [{ id: m, rol: "maestro" }, { id: c, rol: "aprendiz" }];
            // La mitad de las mentorías dicen dónde ocurrieron (HOSTED_BY): el taller del maestro.
            if (si(0.5) && verdad.taller.has(m)) { part.push({ id: verdad.taller.get(m), rol: "lugar" }); }
            intermediario("Mentorship", part, per);
            lista(verdad.maestros, c).push({ id: m, periodo: per });
            lista(verdad.alumnos, m).push(c);
        }
    }

    // ---- Empleo (Employement): diseñadores en empresas ----
    for (let i = 0; i < creadores.length; i++) {
        const c = creadores[i];
        if (info[c].sub !== "Designer" || !si(0.6)) { continue; }
        const empresa = elegir(orgs.empresa);
        const jefe = elegir(personas);
        const desde = info[c].nacimiento + entero(22, 35);
        intermediario("Employement", [{ id: jefe, rol: "jefe" }, { id: c, rol: "empleado" }, { id: empresa, rol: "lugar" }],
                      periodo(desde, desde + entero(3, 20)));
    }

    // ---- Amistad ----
    const yaAmigos = new Set();
    function anadirAmistad(a, b) {
        if (a === b) { return; }
        let clave = a + "|" + b;
        if (b < a) { clave = b + "|" + a; }
        if (yaAmigos.has(clave)) { return; }
        yaAmigos.add(clave);
        let per = null;
        if (si(0.5)) {
            const d = Math.max(info[a].nacimiento, info[b].nacimiento) + entero(18, 30);
            per = periodo(d, d + entero(5, 40));
        }
        intermediario("Friendship", [{ id: a, rol: "amigo" }, { id: b, rol: "amigo" }], per);
        lista(verdad.amigos, a).push(b);
        lista(verdad.amigos, b).push(a);
    }
    for (let i = 0; i < creadores.length; i++) {
        const c = creadores[i];
        const n = poisson(1.2);
        for (let k = 0; k < n; k++) {
            if (si(0.25)) { anadirAmistad(c, elegir(personas)); continue; }
            let intentos = 0;
            while (intentos < 200) {
                intentos = intentos + 1;
                const otro = elegir(creadores);
                if (Math.abs(info[otro].nacimiento - info[c].nacimiento) <= 12) { anadirAmistad(c, otro); break; }
            }
        }
    }

    // ---- Matrimonio (Marriage) y boda (Wedding) ----
    const casados = new Set();
    for (let i = 0; i < creadores.length; i++) {
        const c = creadores[i];
        if (casados.has(c) || !si(0.6)) { continue; }
        let pareja = null;
        let intentos = 0;
        while (pareja === null && intentos < 200) {
            intentos = intentos + 1;
            let otro = elegir(personas);
            if (si(0.25)) { otro = elegir(creadores); }
            if (otro !== c && !casados.has(otro) && Math.abs(info[otro].nacimiento - info[c].nacimiento) <= 10) { pareja = otro; }
        }
        if (pareja === null) { continue; }
        casados.add(c);
        casados.add(pareja);
        const anio = Math.max(info[c].nacimiento, info[pareja].nacimiento) + entero(22, 32);
        intermediario("Marriage", [{ id: c, rol: "conyuge" }, { id: pareja, rol: "conyuge" }], periodo(anio, anio + entero(10, 50)));
        verdad.conyuge.set(c, pareja);
        verdad.conyuge.set(pareja, c);
        const boda = [{ id: c, rol: "contrayente" }, { id: pareja, rol: "contrayente" }];
        const invitados = entero(3, 25);
        const amigosC = lista(verdad.amigos, c);
        for (let k = 0; k < invitados; k++) {
            let inv = elegir(personas);
            if (amigosC.length > 0 && si(0.4)) { inv = elegir(amigosC); }
            let repetido = false;
            for (let q = 0; q < boda.length; q++) { if (boda[q].id === inv) { repetido = true; } }
            if (!repetido) { boda.push({ id: inv, rol: "invitado" }); }
        }
        intermediario("Wedding", boda, periodo(anio, anio));
    }

    // ---- Filiación ----
    for (let i = 0; i < creadores.length; i++) {
        const c = creadores[i];
        if (!si(0.3)) { continue; }
        let padre = null;
        let intentos = 0;
        while (padre === null && intentos < 300) {
            intentos = intentos + 1;
            let otro = elegir(personas);
            if (si(0.25)) { otro = elegir(creadores); }
            const dif = info[c].nacimiento - info[otro].nacimiento;
            if (dif >= 22 && dif <= 40) { padre = otro; }
        }
        if (padre !== null) {
            intermediario("Filiation", [{ id: padre, rol: "padre" }, { id: c, rol: "hijo" }],
                          periodo(info[c].nacimiento, info[c].nacimiento));
        }
    }

    // ---- Exposiciones ----
    function obrasHasta(c, anio, cuantas) {
        const todas = lista(verdad.obras, c);
        const validas = [];
        for (let i = 0; i < todas.length; i++) { if (info[todas[i]].anio <= anio) { validas.push(todas[i]); } }
        const elegidas = [];
        let intentos = 0;
        while (elegidas.length < cuantas && validas.length > 0 && intentos < 50) {
            intentos = intentos + 1;
            const o = elegir(validas);
            if (elegidas.indexOf(o) < 0) { elegidas.push(o); }
        }
        return elegidas;
    }
    function activosEn(anio) {
        const r = [];
        for (let i = 0; i < creadores.length; i++) { if (activo(creadores[i], anio)) { r.push(creadores[i]); } }
        return r;
    }
    function crearExposicion(lugar, anio, artistas, obrasPorArtista) {
        const part = [{ id: lugar, rol: "lugar" }];
        for (let i = 0; i < artistas.length; i++) {
            const obras = obrasHasta(artistas[i], anio, entero(obrasPorArtista[0], obrasPorArtista[1]));
            if (obras.length === 0) { continue; }
            part.push({ id: artistas[i], rol: "expositor" });
            lista(verdad.exposicionesDe, artistas[i]).push(part.length);
            for (let k = 0; k < obras.length; k++) { part.push({ id: obras[k], rol: "obra" }); }
        }
        if (si(0.3)) { part.push({ id: elegir(personas), rol: "organizador" }); }
        if (part.length > 2) { intermediario("Exhibition", part, periodo(anio, anio)); }
    }
    // Pequeñas, en galerías: el primer artista invita a gente de su entorno.
    for (let e = 0; e < opciones.expoPequenas; e++) {
        const anio = entero(1860, 1960);
        const activos = activosEn(anio);
        if (activos.length === 0) { continue; }
        const primero = elegir(activos);
        const artistas = [primero];
        const entorno = [];
        const am = lista(verdad.amigos, primero);
        for (let i = 0; i < am.length; i++) { if (entidades[am[i]] === "Creator" && activo(am[i], anio)) { entorno.push(am[i]); } }
        const al = lista(verdad.alumnos, primero);
        for (let i = 0; i < al.length; i++) { if (activo(al[i], anio)) { entorno.push(al[i]); } }
        const n = entero(1, 5);
        let intentos = 0;
        while (artistas.length < n && intentos < 30) {
            intentos = intentos + 1;
            let otro = elegir(activos);
            if (entorno.length > 0 && si(0.6)) { otro = elegir(entorno); }
            if (artistas.indexOf(otro) < 0) { artistas.push(otro); }
        }
        let lugar = elegir(orgs.galeria);
        if (si(0.3)) { lugar = elegir(orgs.museo); }
        crearExposicion(lugar, anio, artistas, [1, 4]);
    }
    // Colectivas medianas.
    for (let e = 0; e < opciones.expoMedianas; e++) {
        const anio = entero(1860, 1960);
        const activos = activosEn(anio);
        const n = entero(8, 30);
        const artistas = [];
        let intentos = 0;
        while (artistas.length < n && intentos < 200 && activos.length > 0) {
            intentos = intentos + 1;
            const otro = elegir(activos);
            if (artistas.indexOf(otro) < 0) { artistas.push(otro); }
        }
        let lugar = elegir(orgs.museo);
        if (si(0.4)) { lugar = elegir(orgs.circulo); }
        crearExposicion(lugar, anio, artistas, [1, 2]);
    }
    // Salones anuales: grandes, con preferencia por los famosos.
    for (let e = 0; e < opciones.salones; e++) {
        const anio = entero(1860, 1960);
        const activos = activosEn(anio);
        const n = entero(40, 120);
        const artistas = [];
        let intentos = 0;
        while (artistas.length < n && intentos < 1000 && activos.length > 0) {
            intentos = intentos + 1;
            const otro = elegirPonderado(activos, function (x) { return info[x].fama; });
            if (artistas.indexOf(otro) < 0) { artistas.push(otro); }
        }
        crearExposicion(elegir(orgs.academia), anio, artistas, [1, 2]);
    }

    // ---- Eventos genéricos (tertulias, homenajes, banquetes) ----
    for (let e = 0; e < opciones.eventos; e++) {
        const anio = entero(1860, 1960);
        const activos = activosEn(anio);
        const n = entero(8, 50);
        const part = [];
        const usados = new Set();
        if (si(0.5)) { part.push({ id: elegir(orgs.circulo), rol: "lugar" }); }
        let intentos = 0;
        while (part.length < n && intentos < 300) {
            intentos = intentos + 1;
            let p = elegir(personas);
            if (activos.length > 0 && si(0.6)) { p = elegir(activos); }
            if (!usados.has(p)) { usados.add(p); part.push({ id: p, rol: "asistente" }); }
        }
        intermediario("Event", part, periodo(anio, anio));
    }

    return { info: info, entidades: entidades, intermediarios: intermediarios, verdad: verdad,
             creadores: creadores, personas: personas, orgs: orgs };
}

// Regla genérica: cada intermediario une a cada pareja de sus entidades. Devuelve las parejas en
// el formato del prototipo, con el número de participantes, roles, periodo y si es declarada.
// opciones.contarPersonas: en las parejas de dos personas, p cuenta solo las personas del intermediario
// (no las obras expuestas ni el lugar). Es uno de los experimentos.
export function derivarParejas(bd, opciones) {
    let contarPersonas = false;
    if (opciones !== undefined && opciones.contarPersonas) { contarPersonas = true; }
    // opciones.coincidenciaSalvoLugar: en los eventos de tipo coincidencia, toda pareja es coincidencia salvo
    // las que incluyen el lugar del evento (la obra se expuso en ese museo, la persona trabajó allí).
    let salvoLugar = false;
    if (opciones !== undefined && opciones.coincidenciaSalvoLugar) { salvoLugar = true; }
    const parejas = new Map();
    const estadisticas = { intermediarios: 0, ignoradosPorTamano: 0, noDibujables: 0, pruebas: 0 };
    for (let i = 0; i < bd.intermediarios.length; i++) {
        const it = bd.intermediarios[i];
        const n = it.participantes.length;
        estadisticas.intermediarios = estadisticas.intermediarios + 1;
        if (n > MAX_PARTICIPANTES_EVIDENCIA) {
            estadisticas.ignoradosPorTamano = estadisticas.ignoradosPorTamano + 1;
            continue;
        }
        if (n > MAX_PARTICIPANTES_DIBUJABLE) { estadisticas.noDibujables = estadisticas.noDibujables + 1; }
        const esTipoCoincidencia = TIPOS_COINCIDENCIA.indexOf(it.tipo) >= 0;
        let nPersonas = 0;
        for (let x = 0; x < n; x++) {
            const cl = bd.entidades[it.participantes[x].id];
            if (cl === "Creator" || cl === "Person") { nPersonas = nPersonas + 1; }
        }
        for (let x = 0; x < n; x++) {
            for (let y = x + 1; y < n; y++) {
                const a = it.participantes[x].id;
                const b = it.participantes[y].id;
                if (a === b) { continue; }
                const ca = bd.entidades[a];
                const cb = bd.entidades[b];
                const ambasPersonas = (ca === "Creator" || ca === "Person") && (cb === "Creator" || cb === "Person");
                const roles = {};
                roles[a] = it.participantes[x].rol;
                roles[b] = it.participantes[y].rol;
                let pPrueba = n;
                if (contarPersonas && ambasPersonas) { pPrueba = nPersonas; }
                let esCoincidencia = esTipoCoincidencia && ambasPersonas;
                if (salvoLugar && esTipoCoincidencia) {
                    esCoincidencia = it.participantes[x].rol !== "lugar" && it.participantes[y].rol !== "lugar";
                }
                const prueba = { tipo: it.tipo, participantes: pPrueba, factorTiempo: 1,
                                 declarada: !esCoincidencia, roles: roles,
                                 intermediario: it.id };
                if (it.periodo !== null) { prueba.periodo = it.periodo; }
                let clave = a + "|" + b;
                if (b < a) { clave = b + "|" + a; }
                if (!parejas.has(clave)) { parejas.set(clave, { a: a, b: b, pruebas: [] }); }
                parejas.get(clave).pruebas.push(prueba);
                estadisticas.pruebas = estadisticas.pruebas + 1;
            }
        }
    }
    const listaParejas = [];
    for (const par of parejas.values()) { listaParejas.push(par); }
    return { escenario: { entidades: bd.entidades, parejas: listaParejas }, estadisticas: estadisticas };
}
