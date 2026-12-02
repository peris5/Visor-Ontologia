import { EvidenciaPareja } from '../modelo/EvidenciaPareja.js';
import { RelevanciaCompuesta } from './RelevanciaCompuesta.js';
import { NormalizadorRoles } from './NormalizadorRoles.js';

/**
 * Capa 0 de la relevancia: la EVIDENCIA de cada pareja de entidades, VISTA
 * DESDE UNA DE ELLAS (es dirigida: calcular(A, B) y calcular(B, A) pueden
 * dar fuerzas distintas por el rol).
 *
 * Se juntan TODAS las relaciones y eventos que unen a dos entidades, se
 * dibujen o no (también las de los eventos grandes, dibujable = false):
 *
 *     r = peso(tipo, rol del otro) × reparto × f_t           (RelevanciaCompuesta)
 *     κ = credibilidad de la prueba                            (E8, ver abajo)
 *
 *     por tipo:  F_t = 1 − Π_k (1 − (r·κ)_k · λ^(k−1))         pruebas del tipo t, de mayor a menor r·κ
 *     total:     F = 1 − Π_tipos (1 − F_t)
 *     F°_t, F°:  lo mismo con r en lugar de r·κ (como si todo fuera cierto)
 *
 *     certeza:   C = 1 si hay alguna relación DECLARADA;
 *                si no, 1 − Π_k (1 − pCoincidencia · reparto_k)   sobre sus eventos
 *
 * CREDIBILIDAD (E8). Cada dato de la BD puede traer una credibilidad κ, la
 * probabilidad de que sea cierto. La de una prueba es el PRODUCTO de las que
 * haya: la del intermediario (o de la relación directa) y las de las
 * participaciones de los dos extremos, porque tienen que ser ciertas las
 * tres cosas (el evento ocurrió y los dos participaron). Si no hay ninguna,
 * credibilidadPorDefecto (1). Con usarCredibilidad = false, κ = 1 en todo y
 * el resultado es idéntico a la v4.
 *  - Multiplicar cada prueba por su credibilidad es el DESCUENTO de la lógica
 *    subjetiva de Jøsang (2016): una opinión que llega de una fuente se
 *    rebaja según la confianza en la fuente. También es el valor esperado en
 *    una base de datos probabilística de tuplas independientes (Suciu y
 *    otros, 2011), el modelo de los grafos de conocimiento inciertos, que dan
 *    a cada hecho una confianza igual a su probabilidad (Chen y otros, 2019).
 *  - La credibilidad va SOLO EN LA FUERZA, no en la certeza, porque R y C se
 *    combinan por separado en todos los caminos. Si estuviera en las dos,
 *    contaría dos veces (S bajaría con κ²). Si estuviera solo en C, una
 *    mentoría dudosa contaría entera en cuanto hubiera otra relación segura
 *    entre los dos (P21). Así, S no baja nunca al subir una credibilidad ni
 *    al añadir un dato dudoso (P22).
 *  - La certeza sigue diciendo lo de antes: si la BD declara la relación o la
 *    aplicación la supone. La duda de los datos se ve con K = R / R° en la
 *    opacidad (PropagacionDesdeDirectos).
 *
 * TIPOS EQUIVALENTES (E10). Un tipo con equivalente (STUDENT_OF y
 * Apprenticeship equivalen a Mentorship) cuenta como aquel al que equivale
 * al agrupar las pruebas: una STUDENT_OF y una Mentorship entre los mismos
 * son pruebas repetidas del MISMO tipo, no dos tipos distintos. El tipo que
 * se guarda (y que se enseña) es el de la primera prueba del grupo.
 *
 * El REPARTO es (2/n)^β, con el tope de las coincidencias y las demás reglas
 * de RepartoParticipantes, que decide también qué es coincidencia.
 *
 * MULTIPLEXIDAD: las pruebas repetidas del mismo tipo rinden cada vez
 * menos (λ, lambda; antes se llamaba rho y se sigue aceptando): diez
 * exposiciones juntos no son diez veces una. Los tipos
 * DISTINTOS se combinan sin descuento: ser amigos, compañeros de taller y
 * coexpositores dice más que repetir lo mismo.
 *
 * Fuerza y certeza se combinan como «o» de probabilidades («noisy-OR»): cada
 * prueba nueva solo puede subirlas, nunca pasan de 1, y dos pruebas débiles
 * suman más que una.
 *
 * ¿Coincidencia o declarada?
 *  - COINCIDENCIA: dos entidades unidas por un evento de tiposCoincidencia
 *    (dos pintores, o dos obras, en la misma exposición), salvo que una sea
 *    el lugar del evento. Coincidir no prueba que tengan relación: solo da
 *    una certeza parcial.
 *  - DECLARADA: todo lo demás (una Relationship, una relación directa, el
 *    autor y su obra en una Creation, la obra y el museo donde se expuso, los
 *    coautores de una obra...).
 *
 * También elige los NODOS DIRECTOS de una entidad central: los X con
 * F(c,X) × C(c,X) × factorEntidad(X) ≥ umbralDirecto (como mucho maxDirectos).
 */
export class CalculadorEvidencia {
  #estrategia;
  #tabla;
  #normalizador;
  #reparto;
  #probabilidadCoincidencia;
  #lambda;
  #usarCredibilidad;
  #credibilidadPorDefecto;
  #equivalencias;
  #umbralDirecto;
  #maxDirectos;

  /**
   * @param {RelevanciaCompuesta} estrategia - la relevancia de cada relación.
   * @param {Object} configuracion - la de public/relevancia.json:
   *   { probabilidadCoincidencia, lambda (o rho), rolesEquivalentes, rolesPorDireccion,
   *     usarCredibilidad, credibilidadPorDefecto, umbralDirecto, maxDirectos }
   * @param {TablaTransferencia} tabla - opcional: para el factorEntidad con
   *   que se eligen los directos (sin ella, 1).
   */
  constructor(estrategia, configuracion, tabla) {
    if (!(estrategia instanceof RelevanciaCompuesta)) {
      throw new Error("CalculadorEvidencia necesita una RelevanciaCompuesta.");
    }
    this.#estrategia = estrategia;
    this.#tabla = null;
    if (tabla !== undefined && tabla !== null) {
      this.#tabla = tabla;
    }
    this.#normalizador = new NormalizadorRoles(configuracion);
    this.#reparto = estrategia.getReparto();
    this.#probabilidadCoincidencia = CalculadorEvidencia.#entre0y1(configuracion.probabilidadCoincidencia,
      "probabilidadCoincidencia");
    this.#lambda = CalculadorEvidencia.#entre0y1(CalculadorEvidencia.leerLambda(configuracion), "lambda");
    this.#usarCredibilidad = configuracion.usarCredibilidad === true;
    this.#credibilidadPorDefecto = 1;
    if (configuracion.credibilidadPorDefecto !== undefined && configuracion.credibilidadPorDefecto !== null) {
      this.#credibilidadPorDefecto = CalculadorEvidencia.#entre0y1(configuracion.credibilidadPorDefecto,
        "credibilidadPorDefecto");
    }
    this.#equivalencias = estrategia.getEquivalencias();
    this.#umbralDirecto = CalculadorEvidencia.#entre0y1(configuracion.umbralDirecto, "umbralDirecto");
    this.#maxDirectos = 1000;
    if (Number.isInteger(configuracion.maxDirectos) && configuracion.maxDirectos > 0) {
      this.#maxDirectos = configuracion.maxDirectos;
    }
  }

  /**
   * @returns {RelevanciaCompuesta} la estrategia de las relaciones.
   */
  getEstrategia() {
    return this.#estrategia;
  }

  /**
   * @returns {NormalizadorRoles}
   */
  getNormalizador() {
    return this.#normalizador;
  }

  getUmbralDirecto() {
    return this.#umbralDirecto;
  }

  /**
   * λ de la configuración: lambda o, en una configuración guardada antes del
   * cambio de nombre, rho. undefined si no hay ninguno.
   *
   * @param {Object} configuracion
   */
  static leerLambda(configuracion) {
    if (configuracion.lambda !== undefined) {
      return configuracion.lambda;
    }
    return configuracion.rho;
  }

  /**
   * La credibilidad κ de una prueba (ver E8 en la explicación de la clase):
   * el producto de la del intermediario y las de las dos participaciones que
   * haya; credibilidadPorDefecto si no hay ninguna; 1 con usarCredibilidad = false.
   *
   * @param {Relacion} relacion
   * @returns {number} entre 0 y 1.
   */
  credibilidadDe(relacion) {
    if (!this.#usarCredibilidad) {
      return 1;
    }
    const partes = [relacion.getCredibilidad(), relacion.getCredibilidadParticipacion(relacion.getOrigen()),
      relacion.getCredibilidadParticipacion(relacion.getDestino())];
    let producto = 1;
    let hay = false;
    for (let i = 0; i < partes.length; i++) {
      if (partes[i] !== null) {
        producto = producto * partes[i];
        hay = true;
      }
    }
    if (!hay) {
      return this.#credibilidadPorDefecto;
    }
    return producto;
  }

  /**
   * El id con el que se agrupan las pruebas de un tipo: el del tipo al que
   * equivale, si tiene (E10), o el suyo.
   *
   * @param {TipoRelacion} tipo
   */
  idDeGrupo(tipo) {
    const equivalente = this.#equivalencias.getEquivalente(tipo);
    if (equivalente !== null) {
      return equivalente;
    }
    return tipo.getId();
  }

  getMaxDirectos() {
    return this.#maxDirectos;
  }

  /**
   * ¿Es una coincidencia (ver RepartoParticipantes)?
   */
  esCoincidencia(relacion) {
    return this.#reparto.esCoincidencia(relacion);
  }

  /**
   * La evidencia de «hacia» vista desde «desde», con todas las relaciones
   * entre las dos. Calcula (y guarda en cada relación) su relevancia r.
   *
   * @param {Entidad} desde
   * @param {Entidad} hacia
   * @param {Relacion[]} relaciones - todas entre esas dos entidades (al menos una).
   * @returns {EvidenciaPareja}
   */
  calcular(desde, hacia, relaciones) {
    if (relaciones.length === 0) {
      throw new Error("Para calcular la evidencia de una pareja hace falta al menos una relación.");
    }
    // id del tipo (o al que equivale) → { tipo, pruebas: [{ r, rk, relacion, rol, credibilidad }] }.
    const porTipo = new Map();
    let productoCerteza = 1;
    let hayDeclarada = false;
    let numeroEventos = 0;
    for (let i = 0; i < relaciones.length; i++) {
      const relacion = relaciones[i];
      const rol = this.#normalizador.rolDe(relacion, hacia);
      const r = this.#estrategia.calcularRelevanciaRelacion(relacion, rol);
      const credibilidad = this.credibilidadDe(relacion);
      const idTipo = this.idDeGrupo(relacion.getTipo());
      if (!porTipo.has(idTipo)) {
        porTipo.set(idTipo, { id: idTipo, tipo: relacion.getTipo(), pruebas: [] });
      }
      porTipo.get(idTipo).pruebas.push({ r: r, rk: r * credibilidad, relacion: relacion, rol: rol,
        credibilidad: credibilidad });
      if (this.esCoincidencia(relacion)) {
        numeroEventos = numeroEventos + 1;
        productoCerteza = productoCerteza * (1 - this.#probabilidadCoincidencia * this.#reparto.getFactor(relacion));
      } else {
        hayDeclarada = true;
      }
    }

    let productoFuerza = 1;
    let productoFuerzaSin = 1;
    const tipos = [];
    let principal = null;
    let mejorFuerza = -1;
    for (const grupo of porTipo.values()) {
      // Con credibilidad: las pruebas se ordenan por r·κ y rinden cada vez menos (λ).
      grupo.pruebas.sort(CalculadorEvidencia.#compararPruebas);
      const fuerzaTipo = this.#fuerzaDelTipo(grupo.pruebas, "rk");
      // Sin credibilidad (F°): el mismo cálculo con r, en su propio orden.
      const porR = grupo.pruebas.slice();
      porR.sort(CalculadorEvidencia.#compararPorR);
      const fuerzaTipoSin = this.#fuerzaDelTipo(porR, "r");
      productoFuerza = productoFuerza * (1 - fuerzaTipo);
      productoFuerzaSin = productoFuerzaSin * (1 - fuerzaTipoSin);
      const periodos = [];
      for (let k = 0; k < grupo.pruebas.length; k++) {
        periodos.push(RelevanciaCompuesta.aniosDe(grupo.pruebas[k].relacion));
      }
      tipos.push({ tipo: grupo.tipo, rol: grupo.pruebas[0].rol, fuerza: fuerzaTipo, fuerzaSinCredibilidad: fuerzaTipoSin,
        credibilidad: grupo.pruebas[0].credibilidad, periodos: periodos });
      // El principal, por la fuerza SIN credibilidad (como el prototipo). A
      // igual fuerza, el primer tipo por orden alfabético: el orden en que
      // llegan las relaciones depende de por dónde se haya navegado, y no
      // puede influir en el resultado.
      if (fuerzaTipoSin > mejorFuerza || (fuerzaTipoSin === mejorFuerza && grupo.id < principal.id)) {
        mejorFuerza = fuerzaTipoSin;
        principal = grupo;
      }
    }
    let certeza = 1 - productoCerteza;
    if (hayDeclarada) {
      certeza = 1;
    }
    return new EvidenciaPareja({
      desde: desde,
      hacia: hacia,
      fuerza: 1 - productoFuerza,
      fuerzaSinCredibilidad: 1 - productoFuerzaSin,
      certeza: certeza,
      tipos: tipos,
      tipoPrincipal: principal.tipo,
      rolPrincipal: principal.pruebas[0].rol,
      periodoPrincipal: RelevanciaCompuesta.aniosDe(principal.pruebas[0].relacion),
      declarada: hayDeclarada,
      numeroEventos: numeroEventos,
      relaciones: relaciones
    });
  }

  /**
   * La evidencia de cada vecino VISTA DESDE una entidad. Las relaciones
   * repetidas (mismo id) se cuentan una vez; las de la entidad consigo misma
   * no cuentan.
   *
   * Con esto RelevanciaNodosTresCapas forma la caché de evidencias de cada
   * cálculo, por pareja ORDENADA (idDesde → idHacia): la de B vista desde A y
   * la de A vista desde B pueden ser distintas. Es de un solo cálculo porque
   * f_t depende de la época de la central.
   *
   * @param {Entidad} entidad
   * @param {Relacion[]} relaciones - todas las suyas.
   * @returns {Map<string, EvidenciaPareja>} idHacia → evidencia.
   */
  calcularDesde(entidad, relaciones) {
    const porVecino = new Map();
    const vistas = new Set();
    for (let i = 0; i < relaciones.length; i++) {
      const relacion = relaciones[i];
      const otra = relacion.getOtroExtremo(entidad);
      if (!vistas.has(relacion.getId()) && otra.getId() !== entidad.getId()) {
        vistas.add(relacion.getId());
        if (!porVecino.has(otra.getId())) {
          porVecino.set(otra.getId(), { otra: otra, relaciones: [] });
        }
        porVecino.get(otra.getId()).relaciones.push(relacion);
      }
    }
    const evidencias = new Map();
    for (const [idOtra, pareja] of porVecino) {
      evidencias.set(idOtra, this.calcular(entidad, pareja.otra, pareja.relaciones));
    }
    return evidencias;
  }

  /**
   * La evidencia propia de un nodo con la central, como la mide la elección
   * de directos: F × C × factorEntidad(hacia).
   *
   * @param {EvidenciaPareja} evidencia - vista desde la central.
   */
  valorPropio(evidencia) {
    return evidencia.getValor() * this.#factorEntidad(evidencia.getHacia());
  }

  /**
   * Los nodos DIRECTOS de la central: los vecinos con F × C × factorEntidad ≥
   * umbralDirecto, de mayor a menor. Si hay más de maxDirectos, se queda
   * con los de más evidencia.
   *
   * Es lo primero que se calcula para una central, así que aquí se fija
   * también su ÉPOCA (RelevanciaCompuesta.setEpoca), con la que se calcula
   * el factor de tiempo de todas las relaciones que vengan después.
   *
   * @param {Entidad} central
   * @param {Relacion[]} relacionesDeLaCentral - TODAS las de la central.
   * @returns {Object} { directos: Entidad[], evidencias: Map<idOtra, EvidenciaPareja> (vistas desde
   *   la central), descartados: número }
   */
  elegirDirectos(central, relacionesDeLaCentral) {
    this.#estrategia.setEpoca(RelevanciaCompuesta.epocaDe(relacionesDeLaCentral));
    const evidencias = this.calcularDesde(central, relacionesDeLaCentral);
    const candidatos = [];
    for (const evidencia of evidencias.values()) {
      const valor = this.valorPropio(evidencia);
      if (valor >= this.#umbralDirecto) {
        candidatos.push({ entidad: evidencia.getHacia(), valor: valor });
      }
    }
    // De mayor a menor; a igual evidencia, por id (para que maxDirectos no
    // dependa del orden en que llegaron).
    candidatos.sort(function (a, b) {
      if (b.valor !== a.valor) {
        return b.valor - a.valor;
      }
      if (a.entidad.getId() < b.entidad.getId()) {
        return -1;
      }
      return 1;
    });
    const directos = [];
    for (let i = 0; i < candidatos.length && i < this.#maxDirectos; i++) {
      directos.push(candidatos[i].entidad);
    }
    return { directos: directos, evidencias: evidencias, descartados: candidatos.length - directos.length };
  }

  /**
   * Los tipos con alguna relación DECLARADA en palabras, de más a menos
   * fuerza y con el rol del otro si se conoce: «Mentoría (su maestro)»,
   * «Amistad», «Amistad, Empleo». "" si solo hay coincidencias. Si la prueba
   * más fuerte de un tipo tiene credibilidad menor que 1, lo dice: «Mentoría
   * (su maestro; credibilidad 0,30)» (RNF-23: no se da por cierto lo que no
   * lo es).
   *
   * @param {EvidenciaPareja} evidencia
   */
  textoDeclaradas(evidencia) {
    const declarados = this.#tiposDeclarados(evidencia);
    const nombres = [];
    for (let i = 0; i < declarados.length; i++) {
      let nombre = declarados[i].tipo.getNombre();
      const detalles = [];
      if (declarados[i].rol !== null) {
        detalles.push("su " + declarados[i].rol);
      }
      if (declarados[i].credibilidad < 1) {
        detalles.push("credibilidad " + CalculadorEvidencia.numero(declarados[i].credibilidad));
      }
      if (detalles.length > 0) {
        nombre = nombre + " (" + detalles.join("; ") + ")";
      }
      if (!nombres.includes(nombre)) {
        nombres.push(nombre);
      }
    }
    return nombres.join(", ");
  }

  /**
   * Lo que une a la central con un nodo directo, en pocas palabras, para
   * explicar un deducido («Creación de Joaquín Mestre (su maestro)»): por cada
   * tipo declarado, de más a menos fuerza, el rol del otro («su maestro») o,
   * si no tiene, el nombre del tipo («Amistad»). Se dicen TODOS («su maestro,
   * Colaboración») porque todos transmiten, y el más fuerte no es siempre el
   * que hace entrar al deducido: una obra del maestro muy posterior a la
   * mentoría puede entrar porque además colaboraban. Si solo hay
   * coincidencias, «coinciden en 3 exposiciones».
   *
   * @param {EvidenciaPareja} evidencia - el directo visto desde la central.
   */
  textoVinculo(evidencia) {
    const declarados = this.#tiposDeclarados(evidencia);
    if (declarados.length === 0) {
      return "coinciden en " + this.textoCoincidencias(evidencia);
    }
    const nombres = [];
    for (let i = 0; i < declarados.length; i++) {
      let nombre = declarados[i].tipo.getNombre();
      if (declarados[i].rol !== null) {
        nombre = "su " + declarados[i].rol;
      }
      if (!nombres.includes(nombre)) {
        nombres.push(nombre);
      }
    }
    return nombres.join(", ");
  }

  /**
   * Las coincidencias de una pareja en palabras: «3 exposiciones» si son
   * todas del mismo tipo, «3 eventos» si son de varios, «» si no hay.
   * Nunca dice que se conozcan (RNF-23): solo que coinciden.
   *
   * @param {EvidenciaPareja} evidencia
   */
  textoCoincidencias(evidencia) {
    const relaciones = evidencia.getRelaciones();
    let numero = 0;
    let tipo = null;
    let variosTipos = false;
    for (let i = 0; i < relaciones.length; i++) {
      if (this.esCoincidencia(relaciones[i])) {
        numero = numero + 1;
        if (tipo === null) {
          tipo = relaciones[i].getTipo();
        } else if (tipo.getId() !== relaciones[i].getTipo().getId()) {
          variosTipos = true;
        }
      }
    }
    if (numero === 0) {
      return "";
    }
    let nombre = "evento";
    if (!variosTipos) {
      nombre = tipo.getNombre().toLowerCase();
    }
    return CalculadorEvidencia.contar(numero, nombre);
  }

  /**
   * Un número entre 0 y 1 con dos decimales y coma: 0.3 → «0,30».
   */
  static numero(valor) {
    return valor.toFixed(2).replace(".", ",");
  }

  /**
   * «1 exposición», «3 exposiciones», «2 eventos», «4 bodas»: el número y el
   * nombre en singular o plural (reglas sencillas del castellano).
   */
  static contar(numero, nombreEnSingular) {
    if (numero === 1) {
      return "1 " + nombreEnSingular;
    }
    return numero + " " + CalculadorEvidencia.#plural(nombreEnSingular);
  }

  /**
   * Los tipos de la evidencia que tienen alguna relación declarada (no
   * coincidencia), de más a menos fuerza: [{ tipo, rol, fuerza }].
   */
  #tiposDeclarados(evidencia) {
    const conDeclarada = new Set();
    const relaciones = evidencia.getRelaciones();
    for (let i = 0; i < relaciones.length; i++) {
      if (!this.esCoincidencia(relaciones[i])) {
        conDeclarada.add(this.idDeGrupo(relaciones[i].getTipo()));
      }
    }
    const tipos = evidencia.getTipos();
    const declarados = [];
    for (let i = 0; i < tipos.length; i++) {
      if (conDeclarada.has(this.idDeGrupo(tipos[i].tipo))) {
        declarados.push(tipos[i]);
      }
    }
    declarados.sort(function (a, b) {
      return b.fuerza - a.fuerza;
    });
    return declarados;
  }

  /** El factor de entidad de la tabla, o 1 si no hay tabla. */
  #factorEntidad(entidad) {
    if (this.#tabla === null) {
      return 1;
    }
    return this.#tabla.getFactorEntidad(entidad);
  }

  /** Plural sencillo: «exposición» → «exposiciones», «evento» → «eventos», «mentor» → «mentores». */
  static #plural(palabra) {
    if (palabra.endsWith("ón")) {
      return palabra.substring(0, palabra.length - 2) + "ones";
    }
    const ultima = palabra.charAt(palabra.length - 1);
    if ("aeiouáéó".includes(ultima)) {
      return palabra + "s";
    }
    return palabra + "es";
  }

  /** 1 − Π_k (1 − valor_k · λ^(k−1)), con las pruebas ya ordenadas. */
  #fuerzaDelTipo(pruebas, campo) {
    let producto = 1;
    let atenuacion = 1;
    for (let k = 0; k < pruebas.length; k++) {
      producto = producto * (1 - pruebas[k][campo] * atenuacion);
      atenuacion = atenuacion * this.#lambda;
    }
    return 1 - producto;
  }

  /** De mayor a menor r·κ; a igual r·κ, por el id de la relación (el orden de llegada no influye). */
  static #compararPruebas(a, b) {
    if (b.rk !== a.rk) {
      return b.rk - a.rk;
    }
    if (a.relacion.getId() < b.relacion.getId()) {
      return -1;
    }
    return 1;
  }

  /** De mayor a menor r; a igual r, por el id de la relación. */
  static #compararPorR(a, b) {
    if (b.r !== a.r) {
      return b.r - a.r;
    }
    if (a.relacion.getId() < b.relacion.getId()) {
      return -1;
    }
    return 1;
  }

  static #entre0y1(valor, nombre) {
    if (typeof valor !== "number" || Number.isNaN(valor) || valor < 0 || valor > 1) {
      throw new Error("En public/relevancia.json, " + nombre + " debe ser un número entre 0 y 1.");
    }
    return valor;
  }
}
