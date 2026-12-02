// Prototipo v5.1 de la relevancia artística (no es código de la aplicación).
//
// v5.1 (02/12/2026) = v5 con los nombres del diseño de REFRACTS del 02/12: Exhibition (antes Exposition),
// Collaboration (coworking), Founding (Fund), FamilyRelationship (Related), HOSTED_BY (HOSTED_BY). Work ya no
// existe: el escenario de P4 usa un Event genérico. Pesos propuestos para los tipos nuevos (Influence,
// BussinessTransaction, Critique, Discovering, Divorce), pendientes del tutor. Las fórmulas no cambian.
//
// v4 (claude/prototipo_relevancia_v4.mjs) añadió a la v3, tras la prueba con la BD simulada grande:
//   E1  la penalización por grado cuenta solo los vecinos de y unidos por el tipo del segundo tramo
//   E2  en las parejas de dos personas, p cuenta solo las personas del intermediario
//   E3  como mucho 50 obras entre los nodos dibujados (cuota por clase)
//   E4  en los eventos de tipo coincidencia, toda pareja es coincidencia salvo las del lugar del evento
//   E5  una coincidencia en un evento vale como mucho topeCoincidencia (0,2)
//   E6  lo que une con el lugar del evento no se reparte entre participantes
//   E7  dos eventos del mismo tipo, en el mismo lugar y el mismo día son el mismo: se juntan
// v5 añade:
//   E8  CREDIBILIDAD. Cada dato de la BD trae una credibilidad κ ∈ [0, 1]: la probabilidad de que sea cierto.
//       Cada prueba cuenta en proporción a su credibilidad: r·κ (descuento de Jøsang; valor esperado en una BD
//       probabilística de tuplas independientes). Con κ = 1 en todo, v5 da exactamente lo mismo que v4.
//       La certeza C no cambia (sigue diciendo si la BD lo declara o la aplicación lo supone). Para que la duda
//       se vea, cada nodo recibe también K = R / R°, la parte de su fuerza que viene de datos creíbles
//       (R° = la fuerza si todo fuera cierto), y la opacidad pasa a ser 0,25 + 0,75·C·K.
//   E9  desempate del corte (cuota o máximo) por número de relaciones de la entidad, antes que por id
//   E10 tipos equivalentes (STUDENT_OF y Apprenticeship cuentan como Mentorship) y roles por dirección
//       en las relaciones directas sin intermediario (STUDENT_OF: origen aprendiz, destino maestro)
//
// Ejecutar: node prototipo_relevancia_v5_1.mjs  →  debe decir «v5: 24/24» y «Todas cumplen».
// Estilo: sin flechas, ternarios, ?., ??, map, filter ni desestructuración.

// ---------- Perfil artístico ----------

const PESOS = {
    Creation: 1.00, Mentorship: 0.95, Collaboration: 0.85, Founding: 0.85, Influence: 0.80, Exhibition: 0.70,
    Employement: 0.65, Professional: 0.60, Discovering: 0.60, Friendship: 0.50, Marriage: 0.50,
    BussinessTransaction: 0.50, Critique: 0.50, FamilyRelationship: 0.45, Filiation: 0.45,
    Event: 0.30, Wedding: 0.20, Divorce: 0.20
};
const PESO_POR_DEFECTO = 0.40;

// Peso según el rol que tiene el OTRO extremo, visto desde quien mira.
const PESOS_ROL = { "Mentorship.maestro": 0.95, "Mentorship.aprendiz": 0.60 };

// Clave "tipo1[:rol1]>tipo2": tipo1 y rol1 = tramo central–y (rol de y); tipo2 = tramo y–x.
const TABLA_T = {
    "Mentorship:maestro>Creation": 0.8, "Mentorship:aprendiz>Creation": 0.5,
    "Mentorship:maestro>Mentorship": 0.6, "Mentorship:aprendiz>Mentorship": 0.3,
    "Mentorship>Creation": 0.8, "Mentorship>Mentorship": 0.6,
    "Creation>Exhibition": 0.8, "Collaboration>Creation": 0.6, "Marriage>Creation": 0.5,
    "Employement>Employement": 0.5, "Exhibition>Creation": 0.4, "Friendship>Friendship": 0.4,
    "Exhibition>Exhibition": 0.3, "Friendship>Marriage": 0.3, "Friendship>Creation": 0.2
};
const T_POR_DEFECTO = 0.3;

const PARES_TEMPORALES = {
    "Mentorship>Creation": "antesODurante",
    "Mentorship>Mentorship": "solapa",
    "Employement>Employement": "solapa",
    "Friendship>Marriage": "solapa"
};

// E10: un tipo equivalente usa el peso, los pesos por rol, la tabla T y los pares temporales del tipo al que equivale.
const TIPOS_EQUIVALENTES = { STUDENT_OF: "Mentorship", Apprenticeship: "Mentorship" };
// E10: en una relación directa (sin intermediario), el rol de cada extremo sale del sentido de la flecha.
const ROLES_POR_DIRECCION = { STUDENT_OF: { origen: "aprendiz", destino: "maestro" } };

const FACTOR_ENTIDAD = { Creator: 1.0, HeritageItem: 1.0, Organization: 0.8, Person: 0.6 };
const CLASES_PERSONA = ["Creator", "Person"];
const TIPOS_COINCIDENCIA = ["Exhibition", "Wedding", "Event"];
const ROL_LUGAR = "lugar";   // la entidad unida al intermediario por HOSTED_BY (antes HOSTED_BY)

export const PARAMETROS = {
    beta: 1,
    probabilidadCoincidencia: 0.4,
    umbralDirecto: 0.05,
    umbral: 0.3,
    maxNodos: 150,
    lambda: 0.5,            // rendimiento de las pruebas repetidas del mismo tipo
    delta: 0.7,             // descuento de la certeza por llegar a través de otro
    gradoReferencia: 10,    // desde este grado (del tipo del segundo tramo) se penaliza
    margenAnios: 5,
    factorFueraDeTiempo: 0.3,
    factorTiempoSinFecha: 1,
    maxParticipantesEvidencia: 200,
    topeCoincidencia: 0.2,  // lo máximo que vale una coincidencia en un evento (E5)
    credibilidadPorDefecto: 1   // la de un dato sin credibilidad en la BD (E8)
};

// Las configuraciones que se comparan. v3 y v4 = las anteriores; v5 = la propuesta.
export const CONFIG = {
    v3: { nombre: "v3", hubPorTipo: false, contarPersonas: false, coincidenciaSalvoLugar: false, cuotas: {},
          topeCoincidencia: false, lugarSinReparto: false, deduplicarEventos: false,
          credibilidad: false, desempateRelaciones: false, tiposEquivalentes: false },
    v4: { nombre: "v4", hubPorTipo: true, contarPersonas: true, coincidenciaSalvoLugar: true, cuotas: { HeritageItem: 50 },
          topeCoincidencia: true, lugarSinReparto: true, deduplicarEventos: true,
          credibilidad: false, desempateRelaciones: false, tiposEquivalentes: false },
    v5: { nombre: "v5", hubPorTipo: true, contarPersonas: true, coincidenciaSalvoLugar: true, cuotas: { HeritageItem: 50 },
          topeCoincidencia: true, lugarSinReparto: true, deduplicarEventos: true,
          credibilidad: true, desempateRelaciones: true, tiposEquivalentes: true }
};

// ---------- Utilidades ----------

export function noisyOr(valores) {
    let producto = 1;
    for (let i = 0; i < valores.length; i++) { producto = producto * (1 - valores[i]); }
    return 1 - producto;
}

function menor(x, y) {
    if (x < y) { return x; }
    return y;
}

function mayor(x, y) {
    if (x > y) { return x; }
    return y;
}

function esPersona(clase) {
    return CLASES_PERSONA.indexOf(clase) >= 0;
}

function tipoCanonico(tipo, config) {
    if (config.tiposEquivalentes && TIPOS_EQUIVALENTES[tipo] !== undefined) { return TIPOS_EQUIVALENTES[tipo]; }
    return tipo;
}

// κ que usa el cálculo. Sin la opción de credibilidad, todo vale 1 (como en v4).
function credibilidadDe(prueba, config) {
    if (!config.credibilidad) { return 1; }
    if (prueba.credibilidad === undefined || prueba.credibilidad === null) { return PARAMETROS.credibilidadPorDefecto; }
    return prueba.credibilidad;
}

function pesoPrueba(prueba, idOtro) {
    if (prueba.roles !== undefined && prueba.roles[idOtro] !== undefined) {
        const clave = prueba.tipo + "." + prueba.roles[idOtro];
        if (PESOS_ROL[clave] !== undefined) { return PESOS_ROL[clave]; }
    }
    if (PESOS[prueba.tipo] !== undefined) { return PESOS[prueba.tipo]; }
    return PESO_POR_DEFECTO;
}

function factorT(tipo1, rol1, tipo2) {
    if (rol1 !== null) {
        const conRol = tipo1 + ":" + rol1 + ">" + tipo2;
        if (TABLA_T[conRol] !== undefined) { return TABLA_T[conRol]; }
    }
    const sinRol = tipo1 + ">" + tipo2;
    if (TABLA_T[sinRol] !== undefined) { return TABLA_T[sinRol]; }
    return T_POR_DEFECTO;
}

function compatibilidad(modo, p1, p2) {
    if (p1 === null || p2 === null) { return PARAMETROS.factorTiempoSinFecha; }
    const m = PARAMETROS.margenAnios;
    let compatible = false;
    if (modo === "antesODurante") {
        compatible = p2.desde <= p1.hasta + m;
    } else {
        compatible = p2.desde <= p1.hasta + m && p2.hasta >= p1.desde - m;
    }
    if (compatible) { return 1; }
    return PARAMETROS.factorFueraDeTiempo;
}

// τ de un tipo del primer tramo: el mejor valor entre todas sus pruebas.
function factorTiempoTipo(tipoPrimero, segundoTramo) {
    const modo = PARES_TEMPORALES[tipoPrimero.tipo + ">" + segundoTramo.tipo];
    if (modo === undefined) { return 1; }
    let mejor = 0;
    for (let k = 0; k < tipoPrimero.periodos.length; k++) {
        const valor = compatibilidad(modo, tipoPrimero.periodos[k], segundoTramo.periodo);
        if (valor > mejor) { mejor = valor; }
    }
    return mejor;
}

// Tr: lo que transmite el primer tramo (central–y) hacia un segundo tramo (y–x).
// conCredibilidad = false calcula la de R° (como si todos los datos fueran ciertos).
function transmision(primerTramo, segundoTramo, conCredibilidad) {
    const valores = [];
    for (let i = 0; i < primerTramo.tipos.length; i++) {
        const t = primerTramo.tipos[i];
        let fuerza = t.fuerza;
        if (!conCredibilidad) { fuerza = t.fuerzaSin; }
        valores.push(fuerza * factorT(t.tipo, t.rol, segundoTramo.tipo) * factorTiempoTipo(t, segundoTramo));
    }
    return noisyOr(valores);
}

// ---------- Regla genérica: de intermediarios a pruebas entre parejas ----------
// intermediario = { id, tipo, participantes: [{ id, rol, credibilidad? }], periodo: { desde, hasta, fecha? } | null,
//                   credibilidad? }
// El lugar del evento (HOSTED_BY) va como participante con rol "lugar".

// E7: dos eventos del mismo tipo, en el mismo lugar y en la misma fecha exacta (día) son el mismo evento
// registrado desde dos fuentes. Se juntan en uno con todos los participantes de los dos. Sin lugar o sin fecha
// exacta no se juntan: con solo el año, dos exposiciones distintas de la misma galería se confundirían.
function claveEvento(it) {
    if (TIPOS_COINCIDENCIA.indexOf(it.tipo) < 0 || it.periodo === null || it.periodo === undefined) { return null; }
    if (typeof it.periodo.fecha !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(it.periodo.fecha)) { return null; }
    let lugar = null;
    for (let k = 0; k < it.participantes.length; k++) {
        if (it.participantes[k].rol === ROL_LUGAR) { lugar = it.participantes[k].id; }
    }
    if (lugar === null) { return null; }
    return it.tipo + "|" + lugar + "|" + it.periodo.fecha;
}

function credibilidadRegistro(valor) {
    if (valor === undefined || valor === null) { return PARAMETROS.credibilidadPorDefecto; }
    return valor;
}

// E8 en E7: al juntar dos registros del mismo evento se queda la mayor credibilidad (del evento y de cada
// participante). No se combinan con noisy-OR porque los dos registros pueden venir de la misma fuente.
export function deduplicarEventos(intermediarios) {
    const resultado = [];
    const porClave = new Map();
    for (let i = 0; i < intermediarios.length; i++) {
        const it = intermediarios[i];
        const clave = claveEvento(it);
        if (clave === null) { resultado.push(it); continue; }
        if (!porClave.has(clave)) {
            const copia = { id: it.id, tipo: it.tipo, periodo: it.periodo, participantes: [], credibilidad: it.credibilidad };
            for (let k = 0; k < it.participantes.length; k++) {
                const p = it.participantes[k];
                copia.participantes.push({ id: p.id, rol: p.rol, credibilidad: p.credibilidad });
            }
            porClave.set(clave, copia);
            resultado.push(copia);
            continue;
        }
        const unido = porClave.get(clave);
        if (unido.credibilidad !== undefined || it.credibilidad !== undefined) {
            unido.credibilidad = mayor(credibilidadRegistro(unido.credibilidad), credibilidadRegistro(it.credibilidad));
        }
        for (let k = 0; k < it.participantes.length; k++) {
            const p = it.participantes[k];
            let ya = null;
            for (let q = 0; q < unido.participantes.length; q++) {
                if (unido.participantes[q].id === p.id) { ya = unido.participantes[q]; }
            }
            if (ya === null) {
                unido.participantes.push({ id: p.id, rol: p.rol, credibilidad: p.credibilidad });
            } else if (ya.credibilidad !== undefined || p.credibilidad !== undefined) {
                ya.credibilidad = mayor(credibilidadRegistro(ya.credibilidad), credibilidadRegistro(p.credibilidad));
            }
        }
    }
    return resultado;
}

// κ de una pareja de un intermediario: el evento ocurrió y los dos participaron (sucesos independientes),
// así que se multiplican las credibilidades que haya. Si no hay ninguna, queda sin definir (se usará la de defecto).
function credibilidadPareja(it, px, py) {
    let valor = 1;
    let hay = false;
    const partes = [it.credibilidad, px.credibilidad, py.credibilidad];
    for (let i = 0; i < partes.length; i++) {
        if (partes[i] !== undefined && partes[i] !== null) { valor = valor * partes[i]; hay = true; }
    }
    if (!hay) { return undefined; }
    return valor;
}

export function derivarParejas(entidades, intermediariosEnBruto, config) {
    const parejas = new Map();
    let intermediarios = intermediariosEnBruto;
    if (config.deduplicarEventos) { intermediarios = deduplicarEventos(intermediariosEnBruto); }
    for (let i = 0; i < intermediarios.length; i++) {
        const it = intermediarios[i];
        const n = it.participantes.length;
        if (n > PARAMETROS.maxParticipantesEvidencia) { continue; }
        let nPersonas = 0;
        for (let k = 0; k < n; k++) {
            if (esPersona(entidades[it.participantes[k].id])) { nPersonas = nPersonas + 1; }
        }
        const tipoCoincidencia = TIPOS_COINCIDENCIA.indexOf(it.tipo) >= 0;
        for (let x = 0; x < n; x++) {
            for (let y = x + 1; y < n; y++) {
                const px = it.participantes[x];
                const py = it.participantes[y];
                if (px.id === py.id) { continue; }
                const dosPersonas = esPersona(entidades[px.id]) && esPersona(entidades[py.id]);
                // E4: qué es coincidencia.
                let coincidencia = tipoCoincidencia && dosPersonas;
                if (config.coincidenciaSalvoLugar && tipoCoincidencia) {
                    coincidencia = px.rol !== ROL_LUGAR && py.rol !== ROL_LUGAR;
                }
                // E2: entre cuántos se reparte.
                let p = n;
                if (config.contarPersonas && dosPersonas) { p = nPersonas; }
                const roles = {};
                roles[px.id] = px.rol;
                roles[py.id] = py.rol;
                const prueba = { tipo: tipoCanonico(it.tipo, config), tipoOriginal: it.tipo, participantes: p, factorTiempo: 1,
                                 declarada: !coincidencia, conLugar: px.rol === ROL_LUGAR || py.rol === ROL_LUGAR,
                                 roles: roles, intermediario: it.id };
                const kappa = credibilidadPareja(it, px, py);
                if (kappa !== undefined) { prueba.credibilidad = kappa; }
                if (it.periodo !== null && it.periodo !== undefined) { prueba.periodo = it.periodo; }
                let clave = px.id + "|" + py.id;
                if (py.id < px.id) { clave = py.id + "|" + px.id; }
                if (!parejas.has(clave)) { parejas.set(clave, { a: px.id, b: py.id, pruebas: [] }); }
                parejas.get(clave).pruebas.push(prueba);
            }
        }
    }
    const lista = [];
    for (const par of parejas.values()) { lista.push(par); }
    return lista;
}

// E10: una relación directa entre dos entidades (sin intermediario), como (:Person)-[:STUDENT_OF]->(:Person).
// Con tipos equivalentes, cuenta como el tipo al que equivale y los roles salen del sentido de la flecha.
export function relacionDirecta(tipo, origen, destino, periodo, config, credibilidad) {
    const prueba = { tipo: tipoCanonico(tipo, config), tipoOriginal: tipo, participantes: 2, factorTiempo: 1, declarada: true };
    if (config.tiposEquivalentes && ROLES_POR_DIRECCION[tipo] !== undefined) {
        prueba.roles = {};
        prueba.roles[origen] = ROLES_POR_DIRECCION[tipo].origen;
        prueba.roles[destino] = ROLES_POR_DIRECCION[tipo].destino;
    }
    if (periodo !== undefined && periodo !== null) { prueba.periodo = periodo; }
    if (credibilidad !== undefined && credibilidad !== null) { prueba.credibilidad = credibilidad; }
    return prueba;
}

// (2/p)^β de la fórmula (3), con los cambios E5 y E6.
//   E6: lo que une con el lugar del evento no se reparte.
//   E5: en una coincidencia, los participantes registrados solo son un mínimo de los que hubo; la coincidencia
//       vale como mucho topeCoincidencia y menos si los registrados demuestran que el evento fue grande.
function factorReparto(prueba, config) {
    const reparto = Math.pow(2 / prueba.participantes, PARAMETROS.beta);
    if (config.lugarSinReparto && prueba.declarada && prueba.conLugar) { return 1; }
    if (config.topeCoincidencia && !prueba.declarada) { return menor(PARAMETROS.topeCoincidencia, reparto); }
    return reparto;
}

// ---------- Grafo y capa 0: evidencia dirigida (b visto desde a) ----------

export class Grafo {
    constructor(entidades, parejas, config) {
        this.entidades = entidades;
        this.config = config;
        this.pruebas = new Map();
        this.vecinos = new Map();
        this.cacheEvidencia = new Map();
        this.cacheGradoTipo = new Map();
        for (let i = 0; i < parejas.length; i++) {
            this.anadir(parejas[i].a, parejas[i].b, parejas[i].pruebas);
        }
    }

    anadir(a, b, pruebas) {
        let lista = this.pruebas.get(this.clave(a, b));
        if (lista === undefined) {
            lista = [];
            this.pruebas.set(this.clave(a, b), lista);
        }
        for (let i = 0; i < pruebas.length; i++) {
            let prueba = pruebas[i];
            // E10: las pruebas creadas a mano también pasan al tipo equivalente.
            const canonico = tipoCanonico(prueba.tipo, this.config);
            if (canonico !== prueba.tipo) {
                prueba = Object.assign({}, prueba);
                prueba.tipoOriginal = pruebas[i].tipo;
                prueba.tipo = canonico;
            }
            lista.push(prueba);
        }
        this.vecinoDe(a).add(b);
        this.vecinoDe(b).add(a);
        this.cacheEvidencia = new Map();
        this.cacheGradoTipo = new Map();
    }

    clave(a, b) {
        if (a < b) { return a + "|" + b; }
        return b + "|" + a;
    }

    vecinoDe(nodo) {
        if (!this.vecinos.has(nodo)) { this.vecinos.set(nodo, new Set()); }
        return this.vecinos.get(nodo);
    }

    grado(nodo) {
        return this.vecinoDe(nodo).size;
    }

    // Vecinos de y unidos por al menos una prueba del tipo dado.
    gradoPorTipo(y, tipo) {
        const clave = y + ">" + tipo;
        if (this.cacheGradoTipo.has(clave)) { return this.cacheGradoTipo.get(clave); }
        let n = 0;
        for (const x of this.vecinoDe(y)) {
            const pr = this.pruebas.get(this.clave(y, x));
            for (let i = 0; i < pr.length; i++) {
                if (pr[i].tipo === tipo) { n = n + 1; break; }
            }
        }
        this.cacheGradoTipo.set(clave, n);
        return n;
    }

    factorEntidad(nodo) {
        const clase = this.entidades[nodo];
        if (FACTOR_ENTIDAD[clase] !== undefined) { return FACTOR_ENTIDAD[clase]; }
        return 1;
    }

    // h(y): penalización de los nodos con muchas relaciones (Adamic-Adar). E1: con hubPorTipo,
    // solo cuentan las relaciones del mismo tipo que el segundo tramo (normalización por meta-camino).
    factorHub(y, tipoSegundo) {
        let grado = this.grado(y);
        if (this.config.hubPorTipo) { grado = this.gradoPorTipo(y, tipoSegundo); }
        const factor = Math.log(2 + PARAMETROS.gradoReferencia) / Math.log(2 + grado);
        return menor(1, factor);
    }

    // Evidencia de b vista desde a. Devuelve:
    //   fuerza    = F con credibilidad (fórmulas 3 y 4 con r·κ)
    //   fuerzaSin = F si todos los datos fueran ciertos (κ = 1), para calcular K = R / R°
    //   certeza   = C (fórmula 5), que no depende de κ
    //   tipos     = por cada tipo: fuerza, fuerzaSin, rol de b y periodos (para Tr y τ)
    evidencia(a, b) {
        const claveCache = a + ">" + b;
        if (this.cacheEvidencia.has(claveCache)) { return this.cacheEvidencia.get(claveCache); }
        const pruebas = this.pruebas.get(this.clave(a, b));
        if (pruebas === undefined) { return null; }
        const p = PARAMETROS;
        const porTipo = new Map();
        let productoCerteza = 1;
        let declarada = false;
        let credibilidadMinima = 1;
        for (let i = 0; i < pruebas.length; i++) {
            const prueba = pruebas[i];
            const factorParticipantes = factorReparto(prueba, this.config);
            const r = pesoPrueba(prueba, b) * factorParticipantes * prueba.factorTiempo;
            const kappa = credibilidadDe(prueba, this.config);
            if (kappa < credibilidadMinima) { credibilidadMinima = kappa; }
            if (!porTipo.has(prueba.tipo)) { porTipo.set(prueba.tipo, []); }
            porTipo.get(prueba.tipo).push({ r: r, rk: r * kappa, prueba: prueba });
            if (prueba.declarada) {
                declarada = true;
            } else {
                productoCerteza = productoCerteza * (1 - p.probabilidadCoincidencia * factorParticipantes);
            }
        }
        const fuerzas = [];
        const fuerzasSin = [];
        const tipos = [];
        let tipoPrincipal = null;
        let periodoPrincipal = null;
        let mejor = -1;
        for (const entrada of porTipo) {
            const tipo = entrada[0];
            const lista = entrada[1];
            // Con credibilidad: las pruebas se ordenan por r·κ y rinden cada vez menos (λ).
            lista.sort(function (x, y) { return y.rk - x.rk; });
            const valores = [];
            for (let k = 0; k < lista.length; k++) { valores.push(lista[k].rk * Math.pow(p.lambda, k)); }
            const fuerzaTipo = noisyOr(valores);
            // Sin credibilidad (R°): el mismo cálculo con r.
            const soloR = [];
            for (let k = 0; k < lista.length; k++) { soloR.push(lista[k].r); }
            soloR.sort(function (x, y) { return y - x; });
            const valoresSin = [];
            for (let k = 0; k < soloR.length; k++) { valoresSin.push(soloR[k] * Math.pow(p.lambda, k)); }
            const fuerzaTipoSin = noisyOr(valoresSin);
            fuerzas.push(fuerzaTipo);
            fuerzasSin.push(fuerzaTipoSin);
            let rolTipo = null;
            if (lista[0].prueba.roles !== undefined && lista[0].prueba.roles[b] !== undefined) {
                rolTipo = lista[0].prueba.roles[b];
            }
            const periodosTipo = [];
            for (let k = 0; k < lista.length; k++) {
                let per = null;
                if (lista[k].prueba.periodo !== undefined) { per = lista[k].prueba.periodo; }
                periodosTipo.push(per);
            }
            tipos.push({ tipo: tipo, rol: rolTipo, fuerza: fuerzaTipo, fuerzaSin: fuerzaTipoSin, periodos: periodosTipo });
            if (fuerzaTipoSin > mejor) {
                mejor = fuerzaTipoSin;
                tipoPrincipal = tipo;
                periodoPrincipal = null;
                if (lista[0].prueba.periodo !== undefined) { periodoPrincipal = lista[0].prueba.periodo; }
            }
        }
        let certeza = 1 - productoCerteza;
        if (declarada) { certeza = 1; }
        const resultado = { fuerza: noisyOr(fuerzas), fuerzaSin: noisyOr(fuerzasSin), certeza: certeza,
                            tipo: tipoPrincipal, tipos: tipos, periodo: periodoPrincipal, declarada: declarada,
                            credibilidadMinima: credibilidadMinima };
        this.cacheEvidencia.set(claveCache, resultado);
        return resultado;
    }
}

// ---------- Cálculo: fórmula única, recorriendo los vecinos de cada directo ----------

function nodosDirectos(g, c) {
    const directos = [];
    for (const nodo of g.vecinoDe(c)) {
        const e = g.evidencia(c, nodo);
        if (e.fuerza * e.certeza * g.factorEntidad(nodo) >= PARAMETROS.umbralDirecto) { directos.push(nodo); }
    }
    return directos;
}

// Aportación de un directo y a un nodo x: fuerza (con κ), fuerza sin κ (para R°) y certeza.
function aportacion(g, c, y, x) {
    const ecy = g.evidencia(c, y);
    const e = g.evidencia(y, x);
    const comun = g.factorEntidad(y) * g.factorEntidad(x) * g.factorHub(y, e.tipo);
    const fuerza = comun * transmision(ecy, e, true) * e.fuerza;
    const fuerzaSin = comun * transmision(ecy, e, false) * e.fuerzaSin;
    const certeza = ecy.certeza * e.certeza * PARAMETROS.delta;
    return { fuerza: fuerza, fuerzaSin: fuerzaSin, certeza: certeza };
}

export function calcular(g, c) {
    const directos = nodosDirectos(g, c);
    const esDirecto = new Set(directos);
    // Se acumula 1 − aportación (el producto del noisy-OR) para cada nodo que recibe algo.
    const restos = new Map();
    const padres = new Map();
    function acumular(x, a, y) {
        if (!restos.has(x)) { restos.set(x, { r: 1, rSin: 1, c: 1 }); padres.set(x, []); }
        const resto = restos.get(x);
        resto.r = resto.r * (1 - a.fuerza);
        resto.rSin = resto.rSin * (1 - a.fuerzaSin);
        resto.c = resto.c * (1 - a.certeza);
        if (y !== null) { padres.get(x).push(y); }
    }
    for (const x of g.vecinoDe(c)) {
        const e0 = g.evidencia(c, x);
        const fe = g.factorEntidad(x);
        acumular(x, { fuerza: e0.fuerza * fe, fuerzaSin: e0.fuerzaSin * fe, certeza: e0.certeza }, null);
    }
    for (let j = 0; j < directos.length; j++) {
        const y = directos[j];
        for (const x of g.vecinoDe(y)) {
            if (x === c) { continue; }
            acumular(x, aportacion(g, c, y, x), y);
        }
    }
    return empaquetar(g, c, esDirecto, restos, padres);
}

// La misma fórmula escrita tal cual (cada candidato contra todos los directos). Solo para comprobar.
export function calcularReferencia(g, c) {
    const directos = nodosDirectos(g, c);
    const esDirecto = new Set(directos);
    const candidatos = new Set();
    for (const n of g.vecinoDe(c)) { candidatos.add(n); }
    for (let i = 0; i < directos.length; i++) {
        for (const n of g.vecinoDe(directos[i])) { if (n !== c) { candidatos.add(n); } }
    }
    const restos = new Map();
    const padres = new Map();
    for (const x of candidatos) {
        const valoresR = [];
        const valoresRSin = [];
        const valoresC = [];
        const lista = [];
        const e0 = g.evidencia(c, x);
        if (e0 !== null) {
            valoresR.push(e0.fuerza * g.factorEntidad(x));
            valoresRSin.push(e0.fuerzaSin * g.factorEntidad(x));
            valoresC.push(e0.certeza);
        }
        for (let j = 0; j < directos.length; j++) {
            const y = directos[j];
            if (y === x || g.evidencia(y, x) === null) { continue; }
            const a = aportacion(g, c, y, x);
            valoresR.push(a.fuerza);
            valoresRSin.push(a.fuerzaSin);
            valoresC.push(a.certeza);
            lista.push(y);
        }
        restos.set(x, { r: 1 - noisyOr(valoresR), rSin: 1 - noisyOr(valoresRSin), c: 1 - noisyOr(valoresC) });
        padres.set(x, lista);
    }
    return empaquetar(g, c, esDirecto, restos, padres);
}

function empaquetar(g, c, esDirecto, restos, padres) {
    const resultados = new Map();
    for (const entrada of restos) {
        const x = entrada[0];
        const resto = entrada[1];
        const r = 1 - resto.r;
        const rSin = 1 - resto.rSin;
        const cc = 1 - resto.c;
        // K: la parte de la fuerza que viene de datos creíbles. Sin fuerza no hay nada que dudar.
        let k = 1;
        if (rSin > 1e-12) { k = menor(1, r / rSin); }
        const e0 = g.evidencia(c, x);
        let propia = 0;
        if (e0 !== null) { propia = e0.fuerza * g.factorEntidad(x) * e0.certeza; }
        let origen = "deducida";
        if (esDirecto.has(x)) {
            origen = "coincidencias";
            if (e0.declarada) { origen = "declarada"; }
        }
        resultados.set(x, { S: r * cc, R: r, C: cc, K: k, opacidad: 0.25 + 0.75 * cc * k,
                            origen: origen, padres: padres.get(x), propia: propia });
    }
    return resultados;
}

// ---------- Selección del subgrafo ----------
// Umbral, cuota por clase (E3) y máximo. Desempate: certeza mayor; con E9, más relaciones; y por último, identificador.

export function seleccionar(resultados, entidades, config, grafo) {
    const lista = [];
    for (const entrada of resultados) {
        const r = entrada[1];
        if (r.S >= PARAMETROS.umbral - 1e-9) {
            let relaciones = 0;
            if (grafo !== undefined && grafo !== null) { relaciones = grafo.grado(entrada[0]); }
            lista.push({ id: entrada[0], S: r.S, C: r.C, relaciones: relaciones });
        }
    }
    const porRelaciones = config.desempateRelaciones;
    lista.sort(function (x, y) {
        if (Math.abs(y.S - x.S) > 1e-12) { return y.S - x.S; }
        if (Math.abs(y.C - x.C) > 1e-12) { return y.C - x.C; }
        if (porRelaciones && y.relaciones !== x.relaciones) { return y.relaciones - x.relaciones; }
        if (x.id < y.id) { return -1; }
        return 1;
    });
    const elegidos = [];
    const porClase = {};
    for (let i = 0; i < lista.length && elegidos.length < PARAMETROS.maxNodos; i++) {
        const clase = entidades[lista[i].id];
        const cuota = config.cuotas[clase];
        if (porClase[clase] === undefined) { porClase[clase] = 0; }
        if (cuota !== undefined && porClase[clase] >= cuota) { continue; }
        porClase[clase] = porClase[clase] + 1;
        elegidos.push(lista[i].id);
    }
    return elegidos;
}

// ---------- Escenarios ----------

function rel(tipo, roles, periodo, credibilidad) {
    const prueba = { tipo: tipo, participantes: 2, factorTiempo: 1, declarada: true };
    if (roles !== undefined && roles !== null) { prueba.roles = roles; }
    if (periodo !== undefined && periodo !== null) { prueba.periodo = periodo; }
    if (credibilidad !== undefined && credibilidad !== null) { prueba.credibilidad = credibilidad; }
    return prueba;
}

function evento(tipo, participantes) {
    return { tipo: tipo, participantes: participantes, factorTiempo: 1, declarada: false };
}

function repetir(prueba, veces) {
    const lista = [];
    for (let i = 0; i < veces; i++) { lista.push(Object.assign({}, prueba)); }
    return lista;
}

function grafoDe(escenario, config) {
    return new Grafo(escenario.entidades, escenario.parejas, config);
}

function calcularEscenario(escenario, config) {
    return calcular(grafoDe(escenario, config), escenario.central);
}

const MENTORIA_ANA = { "Ana": "aprendiz", "Joaquín": "maestro" };

// Ejemplo de Ana Ferrer, con roles y periodos. kappaMentoria: credibilidad de la mentoría (sin definir = la de defecto).
export function escenarioAna(kappaMentoria) {
    const e = {
        central: "Ana",
        entidades: { Ana: "Creator", Luis: "Creator", Marta: "Creator", Pedro: "Person", Juan: "Creator",
                     "Joaquín": "Creator", Taller: "Organization", Museo: "Organization",
                     Retrato: "HeritageItem", Paseo: "HeritageItem", Huerta: "HeritageItem" },
        parejas: []
    };
    const luis = [rel("Friendship")];
    const expos = repetir(evento("Exhibition", 4), 5);
    for (let i = 0; i < expos.length; i++) { luis.push(expos[i]); }
    e.parejas.push({ a: "Ana", b: "Luis", pruebas: luis });
    e.parejas.push({ a: "Ana", b: "Marta", pruebas: [evento("Exhibition", 3), evento("Exhibition", 6), evento("Exhibition", 40)] });
    e.parejas.push({ a: "Ana", b: "Taller", pruebas: [rel("Employement")] });
    e.parejas.push({ a: "Ana", b: "Pedro", pruebas: [evento("Exhibition", 12)] });
    e.parejas.push({ a: "Ana", b: "Joaquín", pruebas: [rel("Mentorship", MENTORIA_ANA, { desde: 1900, hasta: 1910 }, kappaMentoria)] });
    e.parejas.push({ a: "Ana", b: "Huerta", pruebas: [rel("Creation")] });
    e.parejas.push({ a: "Luis", b: "Marta", pruebas: [rel("Friendship")] });
    e.parejas.push({ a: "Luis", b: "Pedro", pruebas: [rel("Marriage")] });
    e.parejas.push({ a: "Luis", b: "Retrato", pruebas: [rel("Creation")] });
    e.parejas.push({ a: "Taller", b: "Juan", pruebas: [rel("Employement")] });
    e.parejas.push({ a: "Joaquín", b: "Paseo", pruebas: [rel("Creation", null, { desde: 1905, hasta: 1905 })] });
    e.parejas.push({ a: "Huerta", b: "Museo", pruebas: [rel("Exhibition")] });
    return e;
}

function copiaSinPareja(escenario, a, b) {
    const copia = { central: escenario.central, entidades: escenario.entidades, parejas: [] };
    for (let i = 0; i < escenario.parejas.length; i++) {
        const par = escenario.parejas[i];
        const esLaQuitada = (par.a === a && par.b === b) || (par.a === b && par.b === a);
        if (!esLaQuitada) { copia.parejas.push(par); }
    }
    return copia;
}

// Copia profunda de las parejas (para cambiar credibilidades sin tocar el original).
function copiaProfunda(escenario) {
    const copia = { central: escenario.central, entidades: Object.assign({}, escenario.entidades), parejas: [] };
    for (let i = 0; i < escenario.parejas.length; i++) {
        const par = escenario.parejas[i];
        const pruebas = [];
        for (let k = 0; k < par.pruebas.length; k++) { pruebas.push(Object.assign({}, par.pruebas[k])); }
        copia.parejas.push({ a: par.a, b: par.b, pruebas: pruebas });
    }
    return copia;
}

function escenarioDiversidad() {
    const e = { central: "Ana", entidades: { Ana: "Creator", X: "Creator", Y: "Creator" }, parejas: [] };
    const x = [rel("Friendship")];
    const expos = repetir(evento("Exhibition", 4), 10);
    for (let i = 0; i < expos.length; i++) { x.push(expos[i]); }
    e.parejas.push({ a: "Ana", b: "X", pruebas: x });
    e.parejas.push({ a: "Ana", b: "Y", pruebas: [rel("Friendship"), evento("Exhibition", 4), rel("Collaboration"), evento("Event", 2)] });
    return e;
}

function escenarioHub() {
    const e = { central: "Ana", entidades: { Ana: "Creator", TallerPequeno: "Organization", Academia: "Organization",
                                             CompaneroTaller: "Creator", CompaneroAcademia: "Creator" }, parejas: [] };
    e.parejas.push({ a: "Ana", b: "TallerPequeno", pruebas: [rel("Employement")] });
    e.parejas.push({ a: "Ana", b: "Academia", pruebas: [rel("Employement")] });
    e.parejas.push({ a: "TallerPequeno", b: "CompaneroTaller", pruebas: [rel("Employement")] });
    for (let i = 0; i < 4; i++) {
        e.entidades["T" + i] = "Creator";
        e.parejas.push({ a: "TallerPequeno", b: "T" + i, pruebas: [rel("Employement")] });
    }
    e.parejas.push({ a: "Academia", b: "CompaneroAcademia", pruebas: [rel("Employement")] });
    for (let i = 0; i < 300; i++) {
        e.entidades["A" + i] = "Creator";
        e.parejas.push({ a: "Academia", b: "A" + i, pruebas: [rel("Employement")] });
    }
    return e;
}

function escenarioMaestro() {
    const e = escenarioAna();
    const copia = { central: "Joaquín", entidades: e.entidades, parejas: e.parejas.slice() };
    for (let i = 0; i < 39; i++) {
        copia.entidades["Alumno" + i] = "Creator";
        const roles = { "Joaquín": "maestro" };
        roles["Alumno" + i] = "aprendiz";
        copia.parejas.push({ a: "Joaquín", b: "Alumno" + i, pruebas: [rel("Mentorship", roles)] });
    }
    return copia;
}

function escenarioTiempo() {
    const e = escenarioAna();
    e.entidades["Tardía"] = "HeritageItem";
    e.parejas.push({ a: "Joaquín", b: "Tardía", pruebas: [rel("Creation", null, { desde: 1945, hasta: 1945 })] });
    return e;
}

function escenarioCirculo() {
    const e = { central: "Ana", entidades: { Ana: "Creator", "Joaquín": "Creator" }, parejas: [] };
    e.parejas.push({ a: "Ana", b: "Joaquín", pruebas: [rel("Mentorship", MENTORIA_ANA)] });
    for (let i = 0; i < 25; i++) {
        e.entidades["C" + i] = "Creator";
        e.parejas.push({ a: "Ana", b: "C" + i, pruebas: [evento("Exhibition", 6), evento("Exhibition", 8)] });
        for (let j = 0; j < i; j++) { e.parejas.push({ a: "C" + j, b: "C" + i, pruebas: [rel("Friendship")] }); }
    }
    return e;
}

// P11: Joaquín es un maestro prolífico: 60 obras y, si se pide, 400 personas con las que coincidió en exposiciones.
function escenarioMaestroProlifico(conCoexpositores) {
    const e = escenarioAna();
    for (let i = 0; i < 59; i++) {
        e.entidades["Obra" + i] = "HeritageItem";
        e.parejas.push({ a: "Joaquín", b: "Obra" + i, pruebas: [rel("Creation", null, { desde: 1930, hasta: 1930 })] });
    }
    if (conCoexpositores === false) { return e; }
    for (let i = 0; i < 400; i++) {
        e.entidades["Expositor" + i] = "Creator";
        e.parejas.push({ a: "Joaquín", b: "Expositor" + i, pruebas: [evento("Exhibition", 20)] });
    }
    return e;
}

// P12 y P18: Ana es muy prolífica (200 obras) y tiene 12 alumnas. Con documentadas = true, 50 de sus obras
// (Propia100 a Propia149) tienen dos relaciones más (se expusieron en dos colecciones).
function escenarioArtistaProlifica(documentadas) {
    const e = escenarioAna();
    for (let i = 0; i < 199; i++) {
        e.entidades["Propia" + i] = "HeritageItem";
        e.parejas.push({ a: "Ana", b: "Propia" + i, pruebas: [rel("Creation")] });
    }
    for (let i = 0; i < 12; i++) {
        e.entidades["Alumna" + i] = "Creator";
        const roles = { "Ana": "maestro" };
        roles["Alumna" + i] = "aprendiz";
        e.parejas.push({ a: "Ana", b: "Alumna" + i, pruebas: [rel("Mentorship", roles)] });
    }
    if (documentadas) {
        e.entidades.Coleccion1 = "Organization";
        e.entidades.Coleccion2 = "Organization";
        for (let i = 100; i < 150; i++) {
            e.parejas.push({ a: "Propia" + i, b: "Coleccion1", pruebas: [rel("Exhibition")] });
            e.parejas.push({ a: "Propia" + i, b: "Coleccion2", pruebas: [rel("Exhibition")] });
        }
    }
    return e;
}

// P13 y P14: una exposición en una galería con dos artistas, sus obras y el lugar, como en Neo4j.
const ENTIDADES_EXPO = { Ana: "Creator", Bea: "Creator", Huerta: "HeritageItem", Marina: "HeritageItem",
                         Faro: "HeritageItem", Galeria: "Organization", Taller: "Organization", "Joaquín": "Creator" };
function intermediariosExpo(conObrasYLugar) {
    const part = [{ id: "Ana", rol: "expositor" }, { id: "Bea", rol: "expositor" }];
    if (conObrasYLugar) {
        part.push({ id: "Huerta", rol: "obra" });
        part.push({ id: "Marina", rol: "obra" });
        part.push({ id: "Faro", rol: "obra" });
        part.push({ id: "Galeria", rol: ROL_LUGAR });
    }
    return [
        { id: "I1", tipo: "Creation", participantes: [{ id: "Ana", rol: "autor" }, { id: "Huerta", rol: "obra" }], periodo: null },
        { id: "I2", tipo: "Creation", participantes: [{ id: "Bea", rol: "autor" }, { id: "Marina", rol: "obra" }], periodo: null },
        { id: "I3", tipo: "Creation", participantes: [{ id: "Bea", rol: "autor" }, { id: "Faro", rol: "obra" }], periodo: null },
        { id: "I4", tipo: "Exhibition", participantes: part, periodo: { desde: 1920, hasta: 1920 } }
    ];
}
function intermediariosMentoria(conLugar) {
    const part = [{ id: "Joaquín", rol: "maestro" }, { id: "Ana", rol: "aprendiz" }];
    if (conLugar) { part.push({ id: "Taller", rol: ROL_LUGAR }); }
    return [{ id: "M1", tipo: "Mentorship", participantes: part, periodo: { desde: 1900, hasta: 1905 } }];
}

// P15 y P23: la misma exposición registrada desde dos fuentes (mismo tipo, lugar y día), una con Carla y otra sin ella.
// La otra fecha es del mismo año pero de otro día: es otra exposición y no se junta.
function intermediariosDuplicados(duplicado, otraFecha, kappa1, kappa2) {
    const lista = [{ id: "E1", tipo: "Exhibition", periodo: { desde: 1920, hasta: 1920, fecha: "1920-05-14" }, credibilidad: kappa1,
                     participantes: [{ id: "Ana", rol: "expositor" }, { id: "Bea", rol: "expositor" }, { id: "Carla", rol: "expositor" },
                                     { id: "Galeria", rol: ROL_LUGAR }] }];
    if (duplicado) {
        let fecha = "1920-05-14";
        if (otraFecha) { fecha = "1920-06-02"; }
        lista.push({ id: "E2", tipo: "Exhibition", periodo: { desde: 1920, hasta: 1920, fecha: fecha }, credibilidad: kappa2,
                     participantes: [{ id: "Ana", rol: "expositor" }, { id: "Bea", rol: "expositor" }, { id: "Galeria", rol: ROL_LUGAR }] });
    }
    return lista;
}

// P16: Ana y Bea en una exposición con solo ellas dos registradas, y en otra con 100 personas registradas.
function intermediariosTamano(registrados) {
    const part = [{ id: "Ana", rol: "expositor" }, { id: "Bea", rol: "expositor" }, { id: "Galeria", rol: ROL_LUGAR }];
    for (let i = 0; i < registrados - 2; i++) { part.push({ id: "Visitante" + i, rol: "expositor" }); }
    return [{ id: "E9", tipo: "Exhibition", periodo: { desde: 1930, hasta: 1930 }, participantes: part }];
}
function entidadesTamano() {
    const e = { Ana: "Creator", Bea: "Creator", Galeria: "Organization", Carla: "Creator" };
    for (let i = 0; i < 98; i++) { e["Visitante" + i] = "Creator"; }
    return e;
}

// P17: la mentoría de Ana registrada como relación directa STUDENT_OF o como intermediario Apprenticeship.
function escenarioAnaEquivalente(forma, config) {
    const base = escenarioAna();
    const e = copiaSinPareja(base, "Ana", "Joaquín");
    const periodo = { desde: 1900, hasta: 1910 };
    if (forma === "STUDENT_OF") {
        e.parejas.push({ a: "Ana", b: "Joaquín", pruebas: [relacionDirecta("STUDENT_OF", "Ana", "Joaquín", periodo, config)] });
        return e;
    }
    const intermediarios = [{ id: "AP1", tipo: "Apprenticeship", periodo: periodo,
                              participantes: [{ id: "Joaquín", rol: "maestro" }, { id: "Ana", rol: "aprendiz" }] }];
    const derivadas = derivarParejas(e.entidades, intermediarios, config);
    for (let i = 0; i < derivadas.length; i++) { e.parejas.push(derivadas[i]); }
    return e;
}

// Generador pseudoaleatorio con semilla (para P22, que siempre debe dar lo mismo).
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

// ---------- Propiedades ----------

const EPS = 0.000001;

function propiedades(config) {
    const salida = [];
    const base = calcularEscenario(escenarioAna(), config);

    // P0. El cálculo rápido coincide con la fórmula escrita tal cual (también con credibilidades).
    let maxDif = 0;
    const escenarios = [escenarioAna(), escenarioHub(), escenarioCirculo(), escenarioMaestroProlifico(true), escenarioAna(0.4)];
    for (let i = 0; i < escenarios.length; i++) {
        const g = grafoDe(escenarios[i], config);
        const rapido = calcular(g, escenarios[i].central);
        const literal = calcularReferencia(g, escenarios[i].central);
        for (const entrada of literal) {
            const r = entrada[1];
            const otro = rapido.get(entrada[0]);
            const dif = mayor(Math.abs(r.S - otro.S), Math.abs(r.K - otro.K));
            if (dif > maxDif) { maxDif = dif; }
        }
    }
    salida.push({ p: "P0 El cálculo rápido da lo mismo que la fórmula", ok: maxDif < 1e-12, detalle: "diferencia máxima " + maxDif.toExponential(1) });

    const sinVinculo = calcularEscenario(copiaSinPareja(escenarioAna(), "Luis", "Marta"), config);
    let monotona = true;
    let detalle = "";
    for (const entrada of sinVinculo) {
        const nodo = entrada[0];
        if (base.has(nodo) && base.get(nodo).S < entrada[1].S - EPS) {
            monotona = false;
            detalle = nodo + " baja de " + entrada[1].S.toFixed(2) + " a " + base.get(nodo).S.toFixed(2);
        }
    }
    salida.push({ p: "P1 Añadir una relación no baja a nadie", ok: monotona, detalle: detalle });

    let suelo = true;
    detalle = "";
    for (const entrada of base) {
        const r = entrada[1];
        if (r.origen !== "deducida" && r.S < r.propia - EPS) { suelo = false; detalle = entrada[0]; }
    }
    salida.push({ p: "P2 Nadie baja de su propia evidencia", ok: suelo, detalle: detalle });

    let techo = true;
    detalle = "";
    for (const entrada of base) {
        const r = entrada[1];
        if (r.origen === "deducida" && r.propia < EPS) {
            let mejorPadre = 0;
            for (let i = 0; i < r.padres.length; i++) {
                if (base.get(r.padres[i]).S > mejorPadre) { mejorPadre = base.get(r.padres[i]).S; }
            }
            if (r.S > mejorPadre + EPS) { techo = false; detalle = entrada[0]; }
        }
    }
    salida.push({ p: "P3 Lo deducido no supera a su padre", ok: techo, detalle: detalle });

    const div = calcularEscenario(escenarioDiversidad(), config);
    salida.push({ p: "P4 Variedad > repetición", ok: div.get("Y").S > div.get("X").S,
                  detalle: "10 expos " + div.get("X").S.toFixed(3) + " · 4 tipos " + div.get("Y").S.toFixed(3) });

    const hub = calcularEscenario(escenarioHub(), config);
    salida.push({ p: "P5 Penaliza intermediarios enormes", ok: hub.get("CompaneroTaller").S > hub.get("CompaneroAcademia").S + EPS,
                  detalle: "taller " + hub.get("CompaneroTaller").S.toFixed(3) + " · academia " + hub.get("CompaneroAcademia").S.toFixed(3) });

    const maestro = calcularEscenario(escenarioMaestro(), config);
    salida.push({ p: "P6 Maestro para alumna > alumna para maestro", ok: base.get("Joaquín").S > maestro.get("Ana").S + EPS,
                  detalle: "Joaquín desde Ana " + base.get("Joaquín").S.toFixed(3) + " · Ana desde Joaquín " + maestro.get("Ana").S.toFixed(3) });

    const tiempo = calcularEscenario(escenarioTiempo(), config);
    salida.push({ p: "P7 Respeta el orden en el tiempo", ok: tiempo.get("Paseo").S > tiempo.get("Tardía").S + EPS,
                  detalle: "Paseo " + tiempo.get("Paseo").S.toFixed(3) + " · Tardía " + tiempo.get("Tardía").S.toFixed(3) });

    const u = PARAMETROS.umbral;
    salida.push({ p: "P8 Entra «Paseo» y no Pedro", ok: base.get("Paseo").S > u && base.get("Pedro").S <= u,
                  detalle: "Paseo " + base.get("Paseo").S.toFixed(3) + " · Pedro " + base.get("Pedro").S.toFixed(3) });

    const circulo = calcularEscenario(escenarioCirculo(), config);
    let minimo = 2;
    let maximo = -1;
    for (let i = 0; i < 25; i++) {
        const valor = circulo.get("C" + i).S;
        if (valor < minimo) { minimo = valor; }
        if (valor > maximo) { maximo = valor; }
    }
    salida.push({ p: "P9 Iguales reciben lo mismo", ok: maximo - minimo < 0.001,
                  detalle: "círculo de 25: de " + minimo.toFixed(3) + " a " + maximo.toFixed(3) });

    const pasos = [[], [12], [8], [4], [3], [3, 4]];
    let anterior = -1;
    let crece = true;
    const valoresP = [];
    for (let i = 0; i < pasos.length; i++) {
        const esc = escenarioAna();
        for (let k = 0; k < esc.parejas.length; k++) {
            const par = esc.parejas[k];
            if (par.a === "Ana" && par.b === "Pedro") {
                const nuevas = [evento("Exhibition", 12)];
                for (let n = 0; n < pasos[i].length; n++) { nuevas.push(evento("Exhibition", pasos[i][n])); }
                par.pruebas = nuevas;
            }
        }
        const valor = calcularEscenario(esc, config).get("Pedro").S;
        valoresP.push(valor.toFixed(3));
        if (valor < anterior - EPS) { crece = false; }
        anterior = valor;
    }
    salida.push({ p: "P10 Más evidencia nunca baja", ok: crece, detalle: "Pedro: " + valoresP.join(" → ") });

    // P11. Con quién expuso el maestro no rebaja sus obras: solo cuenta cuántas obras tiene.
    const conExpo = calcularEscenario(escenarioMaestroProlifico(true), config).get("Paseo").S;
    const sinExpo = calcularEscenario(escenarioMaestroProlifico(false), config).get("Paseo").S;
    salida.push({ p: "P11 Los coexpositores del maestro no rebajan su obra", ok: Math.abs(conExpo - sinExpo) < EPS,
                  detalle: "Paseo con 400 coexpositores " + conExpo.toFixed(3) + " · sin ellos " + sinExpo.toFixed(3) });

    // P12. Las obras propias no desplazan al maestro ni a los alumnos.
    const escP = escenarioArtistaProlifica(false);
    const gP = grafoDe(escP, config);
    const elegidos = seleccionar(calcular(gP, escP.central), escP.entidades, config, gP);
    let alumnasDentro = 0;
    for (let i = 0; i < 12; i++) { if (elegidos.indexOf("Alumna" + i) >= 0) { alumnasDentro = alumnasDentro + 1; } }
    const maestroDentro = elegidos.indexOf("Joaquín") >= 0;
    salida.push({ p: "P12 Las obras propias no tapan a las personas", ok: maestroDentro && alumnasDentro === 12,
                  detalle: "200 obras propias: maestro " + maestroDentro + ", alumnas " + alumnasDentro + "/12" });

    // P13. Exponer en la misma sala no es una relación declarada entre las obras.
    const gExpo = new Grafo(ENTIDADES_EXPO, derivarParejas(ENTIDADES_EXPO, intermediariosExpo(true), config), config);
    const cObras = gExpo.evidencia("Huerta", "Marina").certeza;
    const cLugar = gExpo.evidencia("Huerta", "Galeria").certeza;
    salida.push({ p: "P13 Coexponer no es relación declarada", ok: cObras < 1 && cLugar === 1,
                  detalle: "certeza Huerta–Marina " + cObras.toFixed(2) + " · Huerta–Galería " + cLugar.toFixed(2) });

    // P14. Lo que une a dos personas no depende de cuántas obras o lugares tenga el intermediario.
    const gSolo = new Grafo(ENTIDADES_EXPO, derivarParejas(ENTIDADES_EXPO, intermediariosExpo(false), config), config);
    const fCon = gExpo.evidencia("Ana", "Bea").fuerza;
    const fSin = gSolo.evidencia("Ana", "Bea").fuerza;
    const gM1 = new Grafo(ENTIDADES_EXPO, derivarParejas(ENTIDADES_EXPO, intermediariosMentoria(true), config), config);
    const gM0 = new Grafo(ENTIDADES_EXPO, derivarParejas(ENTIDADES_EXPO, intermediariosMentoria(false), config), config);
    const mCon = gM1.evidencia("Ana", "Joaquín").fuerza;
    const mSin = gM0.evidencia("Ana", "Joaquín").fuerza;
    salida.push({ p: "P14 Obras y lugar no diluyen a las personas", ok: Math.abs(fCon - fSin) < EPS && Math.abs(mCon - mSin) < EPS,
                  detalle: "exponer juntas " + fCon.toFixed(2) + " vs " + fSin.toFixed(2) + " · mentoría " + mCon.toFixed(2) + " vs " + mSin.toFixed(2) });

    // P15. Un evento registrado dos veces cuenta una vez; dos eventos de fechas distintas, dos.
    const ent = entidadesTamano();
    const fUna = new Grafo(ent, derivarParejas(ent, intermediariosDuplicados(false, false), config), config).evidencia("Ana", "Bea").fuerza;
    const fDup = new Grafo(ent, derivarParejas(ent, intermediariosDuplicados(true, false), config), config).evidencia("Ana", "Bea").fuerza;
    const fDos = new Grafo(ent, derivarParejas(ent, intermediariosDuplicados(true, true), config), config).evidencia("Ana", "Bea").fuerza;
    salida.push({ p: "P15 El mismo evento registrado dos veces cuenta una", ok: Math.abs(fUna - fDup) < EPS && fDos > fUna + EPS,
                  detalle: "una vez " + fUna.toFixed(3) + " · duplicado " + fDup.toFixed(3) + " · otro día " + fDos.toFixed(3) });

    // P16. Pocos registrados no hacen íntimo un evento; muchos registrados sí lo hacen grande.
    const ePoco = new Grafo(ent, derivarParejas(ent, intermediariosTamano(2), config), config).evidencia("Ana", "Bea");
    const eMucho = new Grafo(ent, derivarParejas(ent, intermediariosTamano(100), config), config).evidencia("Ana", "Bea");
    const techoFuerza = PESOS.Exhibition * PARAMETROS.topeCoincidencia;
    salida.push({ p: "P16 Pocos registrados no hacen íntimo un evento", ok: ePoco.fuerza <= techoFuerza + EPS && eMucho.fuerza < ePoco.fuerza - EPS,
                  detalle: "2 registrados: fuerza " + ePoco.fuerza.toFixed(3) + ", certeza " + ePoco.certeza.toFixed(3)
                           + " · 100 registrados: fuerza " + eMucho.fuerza.toFixed(3) });

    // P17 (v5). STUDENT_OF (directa) y Apprenticeship (con intermediario) cuentan como la mentoría.
    const conStudent = calcularEscenario(escenarioAnaEquivalente("STUDENT_OF", config), config);
    const conAppr = calcularEscenario(escenarioAnaEquivalente("Apprenticeship", config), config);
    let okEquiv = true;
    const nodosEquiv = ["Joaquín", "Paseo"];
    for (let i = 0; i < nodosEquiv.length; i++) {
        const esperado = base.get(nodosEquiv[i]).S;
        if (Math.abs(conStudent.get(nodosEquiv[i]).S - esperado) > EPS) { okEquiv = false; }
        if (Math.abs(conAppr.get(nodosEquiv[i]).S - esperado) > EPS) { okEquiv = false; }
    }
    salida.push({ p: "P17 STUDENT_OF y Apprenticeship cuentan como mentoría", ok: okEquiv,
                  detalle: "Joaquín " + conStudent.get("Joaquín").S.toFixed(3) + " y " + conAppr.get("Joaquín").S.toFixed(3)
                           + " · Paseo " + conStudent.get("Paseo").S.toFixed(3) + " y " + conAppr.get("Paseo").S.toFixed(3)
                           + " (mentoría: " + base.get("Joaquín").S.toFixed(3) + " y " + base.get("Paseo").S.toFixed(3) + ")" });

    // P18 (v5). Si la cuota corta entre obras igual de relevantes, entran las más documentadas.
    const escD = escenarioArtistaProlifica(true);
    const gD = grafoDe(escD, config);
    const elegidosD = seleccionar(calcular(gD, escD.central), escD.entidades, config, gD);
    let documentadasDentro = 0;
    let obrasDentro = 0;
    for (let i = 0; i < elegidosD.length; i++) {
        if (escD.entidades[elegidosD[i]] === "HeritageItem") { obrasDentro = obrasDentro + 1; }
        const numero = Number(elegidosD[i].replace("Propia", ""));
        if (elegidosD[i].indexOf("Propia") === 0 && numero >= 100 && numero < 150) { documentadasDentro = documentadasDentro + 1; }
    }
    salida.push({ p: "P18 En un empate entran las obras con más relaciones", ok: documentadasDentro === 50,
                  detalle: "de 200 obras con S = 1 entran " + obrasDentro + "; de las 50 más documentadas, " + documentadasDentro });

    // P19 (v5). Con todas las credibilidades a 1 (o sin credibilidad), el resultado es el de v4.
    let difV4 = 0;
    const comparar = [escenarioAna(), escenarioHub(), escenarioCirculo(), escenarioMaestroProlifico(true), escenarioAna(1)];
    for (let i = 0; i < comparar.length; i++) {
        const r5 = calcularEscenario(comparar[i], config);
        const r4 = calcularEscenario(comparar[i], CONFIG.v4);
        for (const entrada of r4) {
            const dif = Math.abs(entrada[1].S - r5.get(entrada[0]).S);
            if (dif > difV4) { difV4 = dif; }
        }
    }
    salida.push({ p: "P19 Con credibilidad 1 da lo mismo que v4", ok: difV4 < 1e-12, detalle: "diferencia máxima " + difV4.toExponential(1) });

    // P20 (v5). Una relación declarada poco creíble cuenta según su credibilidad, y su duda llega a lo deducido.
    const kappas = [1, 0.6, 0.3];
    const valoresJ = [];
    const valoresP20 = [];
    let okProporcional = true;
    for (let i = 0; i < kappas.length; i++) {
        const res = calcularEscenario(escenarioAna(kappas[i]), config);
        valoresJ.push(res.get("Joaquín").S.toFixed(3));
        valoresP20.push(res.get("Paseo").S.toFixed(3));
        if (Math.abs(res.get("Joaquín").S - base.get("Joaquín").S * kappas[i]) > EPS) { okProporcional = false; }
        if (Math.abs(res.get("Paseo").S - base.get("Paseo").S * kappas[i]) > EPS) { okProporcional = false; }
        if (Math.abs(res.get("Joaquín").K - kappas[i]) > EPS || res.get("Joaquín").C !== 1) { okProporcional = false; }
    }
    const dudosa = calcularEscenario(escenarioAna(0.3), config);
    salida.push({ p: "P20 Lo poco creíble cuenta según su credibilidad", ok: okProporcional,
                  detalle: "κ = 1 / 0,6 / 0,3 → Joaquín " + valoresJ.join(" / ") + " · Paseo " + valoresP20.join(" / ")
                           + " · opacidad de Joaquín con κ 0,3: " + dudosa.get("Joaquín").opacidad.toFixed(3) });

    // P21 (v5). Un rumor no se vuelve seguro porque haya otra relación segura entre los mismos.
    const escR = copiaSinPareja(escenarioAna(), "Ana", "Joaquín");
    escR.parejas.push({ a: "Ana", b: "Joaquín", pruebas: [rel("Friendship"), rel("Mentorship", MENTORIA_ANA, { desde: 1900, hasta: 1910 }, 0.3)] });
    const escSeguro = copiaSinPareja(escenarioAna(), "Ana", "Joaquín");
    escSeguro.parejas.push({ a: "Ana", b: "Joaquín", pruebas: [rel("Friendship"), rel("Mentorship", MENTORIA_ANA, { desde: 1900, hasta: 1910 })] });
    const escAmigo = copiaSinPareja(escenarioAna(), "Ana", "Joaquín");
    escAmigo.parejas.push({ a: "Ana", b: "Joaquín", pruebas: [rel("Friendship")] });
    const sRumor = calcularEscenario(escR, config).get("Joaquín").S;
    const sSeguro = calcularEscenario(escSeguro, config).get("Joaquín").S;
    const sAmigo = calcularEscenario(escAmigo, config).get("Joaquín").S;
    salida.push({ p: "P21 Un rumor no se vuelve seguro por otra relación", ok: sRumor < sSeguro - 0.1 && sRumor > sAmigo + EPS,
                  detalle: "amistad " + sAmigo.toFixed(3) + " · amistad + mentoría κ 0,3 " + sRumor.toFixed(3)
                           + " · amistad + mentoría segura " + sSeguro.toFixed(3) });

    // P22 (v5). Subir una credibilidad o añadir un dato dudoso nunca baja a nadie (300 cambios al azar).
    const azar = crearAzar(2026);
    const nombres = Object.keys(escenarioAna().entidades);
    let okMonotona = true;
    let detalleMon = "";
    let comparaciones = 0;
    for (let prueba = 0; prueba < 300; prueba++) {
        const antes = copiaProfunda(escenarioAna());
        for (let i = 0; i < antes.parejas.length; i++) {
            for (let k = 0; k < antes.parejas[i].pruebas.length; k++) { antes.parejas[i].pruebas[k].credibilidad = 0.05 + 0.9 * azar(); }
        }
        const despues = copiaProfunda(antes);
        if (azar() < 0.5) {
            const par = despues.parejas[Math.floor(azar() * despues.parejas.length)];
            const pr = par.pruebas[Math.floor(azar() * par.pruebas.length)];
            pr.credibilidad = pr.credibilidad + (1 - pr.credibilidad) * azar();
        } else {
            const a = nombres[Math.floor(azar() * nombres.length)];
            let b = nombres[Math.floor(azar() * nombres.length)];
            if (b === a) { b = "Ana"; }
            if (b === a) { b = "Luis"; }
            despues.parejas.push({ a: a, b: b, pruebas: [rel("Friendship", null, null, 0.05 + 0.5 * azar())] });
        }
        const rAntes = calcularEscenario(antes, config);
        const rDespues = calcularEscenario(despues, config);
        for (const entrada of rAntes) {
            comparaciones = comparaciones + 1;
            const nuevo = rDespues.get(entrada[0]);
            if (nuevo === undefined || nuevo.S < entrada[1].S - EPS) {
                okMonotona = false;
                detalleMon = "baja " + entrada[0] + " en el cambio " + prueba;
            }
        }
    }
    if (okMonotona) { detalleMon = comparaciones + " valores comparados, ninguno baja"; }
    salida.push({ p: "P22 Más credibilidad nunca baja a nadie", ok: okMonotona, detalle: detalleMon });

    // P23 (v5). Al juntar los dos registros de un evento se queda la mayor credibilidad.
    const kUno = new Grafo(ent, derivarParejas(ent, intermediariosDuplicados(false, false, 0.8), config), config).evidencia("Ana", "Bea").fuerza;
    const kDup = new Grafo(ent, derivarParejas(ent, intermediariosDuplicados(true, false, 0.4, 0.8), config), config).evidencia("Ana", "Bea").fuerza;
    const kDupAl = new Grafo(ent, derivarParejas(ent, intermediariosDuplicados(true, false, 0.8, 0.4), config), config).evidencia("Ana", "Bea").fuerza;
    salida.push({ p: "P23 Un evento duplicado usa la mayor credibilidad", ok: Math.abs(kUno - kDup) < EPS && Math.abs(kDup - kDupAl) < EPS,
                  detalle: "registro de 0,8 solo " + kUno.toFixed(3) + " · con otro de 0,4 " + kDup.toFixed(3) + " (en otro orden " + kDupAl.toFixed(3) + ")" });
    return salida;
}

// ---------- Informe ----------

function contar(lista) {
    let n = 0;
    for (let i = 0; i < lista.length; i++) { if (lista[i].ok) { n = n + 1; } }
    return n;
}

function filaAna(nombre, r) {
    let marca = " ";
    if (r.S >= PARAMETROS.umbral - 1e-9) { marca = "*"; }
    return "  " + nombre.padEnd(9) + r.S.toFixed(3) + marca + "  (R " + r.R.toFixed(3) + " · C " + r.C.toFixed(3)
           + " · K " + r.K.toFixed(2) + " · opacidad " + r.opacidad.toFixed(2) + ")";
}

function informe() {
    console.log("=== Propiedades ===");
    const claves = ["v3", "v4", "v5"];
    for (let i = 0; i < claves.length; i++) {
        const lista = propiedades(CONFIG[claves[i]]);
        console.log("\n" + CONFIG[claves[i]].nombre + ": " + contar(lista) + "/" + lista.length);
        for (let j = 0; j < lista.length; j++) {
            let marca = "✘";
            if (lista[j].ok) { marca = "✔"; }
            console.log("  " + marca + " " + lista[j].p.padEnd(56) + lista[j].detalle);
        }
    }
    const orden = ["Huerta", "Joaquín", "Luis", "Paseo", "Taller", "Museo", "Marta", "Retrato", "Juan", "Pedro"];
    console.log("\n=== Ejemplo de Ana con v5 (sin credibilidades: igual que v4) ===");
    const res = calcularEscenario(escenarioAna(), CONFIG.v5);
    for (let i = 0; i < orden.length; i++) { console.log(filaAna(orden[i], res.get(orden[i]))); }
    console.log("\n=== Ana con v5 si la mentoría solo consta en una anécdota (κ = 0,3) ===");
    const dudosa = calcularEscenario(escenarioAna(0.3), CONFIG.v5);
    for (let i = 0; i < orden.length; i++) { console.log(filaAna(orden[i], dudosa.get(orden[i]))); }
    console.log("(* = supera el umbral " + PARAMETROS.umbral + ")");
}

function robustez() {
    console.log("\n=== Robustez de v5 al mover λ y δ ===");
    const original = { lambda: PARAMETROS.lambda, delta: PARAMETROS.delta };
    const lambdas = [0.3, 0.5, 0.7];
    const deltas = [0.4, 0.5, 0.7, 0.9];
    const fallos = [];
    let total = 0;
    for (let i = 0; i < lambdas.length; i++) {
        for (let j = 0; j < deltas.length; j++) {
            PARAMETROS.lambda = lambdas[i];
            PARAMETROS.delta = deltas[j];
            const lista = propiedades(CONFIG.v5);
            total = lista.length;
            for (let n = 0; n < lista.length; n++) {
                if (!lista[n].ok) { fallos.push(lista[n].p + " con λ=" + lambdas[i] + " δ=" + deltas[j]); }
            }
        }
    }
    PARAMETROS.lambda = original.lambda;
    PARAMETROS.delta = original.delta;
    console.log("Combinaciones probadas: " + lambdas.length * deltas.length);
    if (fallos.length === 0) { console.log("Todas cumplen las " + total + " propiedades."); }
    for (let i = 0; i < fallos.length; i++) { console.log("  " + fallos[i]); }
}

// Solo se ejecuta el informe si se llama directamente (no al importarlo desde la simulación).
if (process.argv[1] !== undefined && process.argv[1].indexOf("prototipo_relevancia_v5_1") >= 0) {
    informe();
    robustez();
}
