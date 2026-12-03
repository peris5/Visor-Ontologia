/**
 * Simulación de fuerzas en el plano para la vista 2D (EscenaGrafo2D). No
 * usa el DOM ni el lienzo: trabaja con objetos { x, y } en píxeles de la
 * escena, así se puede probar sin navegador.
 *
 * Como en la vista 3D (SimulacionFuerzas), la DISTANCIA a la entidad
 * central es la relevancia S del nodo y nada la cambia:
 *        radio(S) = radioMinimo + radioVariable · (1 − S)
 * Después de cada paso, cada nodo se coloca de nuevo sobre la
 * circunferencia de su radio, en la dirección en que haya quedado: las
 * fuerzas solo pueden GIRARLO alrededor de la central, y también el usuario
 * al arrastrarlo. Así la distancia al centro se lee siempre como relevancia.
 *
 * Fuerzas de cada paso (deciden el ángulo de cada nodo):
 *  - repulsión entre todos los nodos (n ≤ 150, así que n² vale):
 *        f = repulsion / d²
 *  - un muelle por pareja (los muelles del subgrafo, que pone
 *    ConstructorSubgrafo con lo que transmite cada pareja; si no hay, uno por
 *    relación con peso 0,5). Cuanto más transmite la pareja, más corto:
 *        longitud = longitudBase − longitudVariable · peso
 *        f = rigidez · (d − longitud)
 *    Con la central no hay muelle: su distancia la fija el radio.
 *  - en el modo «Por grupos», una atracción hacia el centro de su grupo.
 *
 * La entidad central está fija en el origen. La «energía» empieza en 1 y
 * baja en cada paso: cuando pasa de energiaMinima, la simulación se para.
 */
export class SimulacionPlana {
  static PARAMETROS_POR_DEFECTO = Object.freeze({
    repulsion: 5000,
    rigidez: 0.02,
    longitudBase: 220,
    longitudVariable: 120,
    atraccionGrupo: 0.01,
    rozamiento: 0.6,
    enfriamiento: 0.993,
    energiaMinima: 0.005,
    // Los mismos que en 3D (6 y 40 unidades), en píxeles: S = 1 a 60 px y S = 0 a 460 px.
    radioMinimo: 60,
    radioVariable: 400
  });

  #parametros;
  // Nodos: { id, x, y, vx, vy, radio, fijo, arrastrado }.
  #nodos;
  #indicePorId;
  // Muelles: { a, b, peso } (a y b son posiciones en #nodos).
  #muelles;
  // id → número de grupo, o null (modo libre).
  #grupos;
  #energia;

  /**
   * @param {Object} [parametros] - opcional: sustituye algunos de PARAMETROS_POR_DEFECTO.
   */
  constructor(parametros) {
    this.#parametros = Object.assign({}, SimulacionPlana.PARAMETROS_POR_DEFECTO);
    if (parametros !== undefined && parametros !== null) {
      Object.assign(this.#parametros, parametros);
    }
    this.#nodos = [];
    this.#indicePorId = new Map();
    this.#muelles = [];
    this.#grupos = null;
    this.#energia = 0;
  }

  /**
   * La distancia a la central de un nodo con esa relevancia S (entre 0 y 1).
   * La misma fórmula que en 3D, en píxeles.
   */
  distanciaSegunRelevancia(relevancia) {
    let s = relevancia;
    if (typeof s !== "number" || Number.isNaN(s)) {
      s = 0;
    }
    s = Math.max(0, Math.min(1, s));
    return this.#parametros.radioMinimo + (1 - s) * this.#parametros.radioVariable;
  }

  /**
   * Prepara la simulación para un subgrafo.
   *
   * Los nodos que ya estaban (en posicionesPrevias) conservan su DIRECCIÓN
   * respecto a la nueva central (la posición se traslada para que la
   * central quede en el origen) y se colocan a la distancia de su nueva
   * relevancia: así, al navegar o al mover el umbral, el dibujo no gira de
   * golpe. Los nuevos se colocan en una espiral (ángulo áureo): la misma
   * entidad empieza siempre igual.
   *
   * @param {Subgrafo} subgrafo
   * @param {Map<string, {x:number, y:number}>|null} posicionesPrevias
   */
  iniciar(subgrafo, posicionesPrevias) {
    const idCentral = subgrafo.getEntidadCentral().getId();
    let origen = { x: 0, y: 0 };
    if (posicionesPrevias !== null && posicionesPrevias !== undefined && posicionesPrevias.has(idCentral)) {
      origen = posicionesPrevias.get(idCentral);
    }
    this.#nodos = [];
    this.#indicePorId = new Map();
    const nodos = subgrafo.getNodos();
    for (let i = 0; i < nodos.length; i++) {
      const id = nodos[i].getEntidad().getId();
      const nodo = { id: id, x: 0, y: 0, vx: 0, vy: 0, radio: 0, fijo: id === idCentral, arrastrado: false };
      if (!nodo.fijo) {
        nodo.radio = this.distanciaSegunRelevancia(nodos[i].getRelevancia());
        if (posicionesPrevias !== null && posicionesPrevias !== undefined && posicionesPrevias.has(id)) {
          nodo.x = posicionesPrevias.get(id).x - origen.x;
          nodo.y = posicionesPrevias.get(id).y - origen.y;
        }
        this.#recolocarEnSuRadio(nodo, i);
      }
      this.#indicePorId.set(id, this.#nodos.length);
      this.#nodos.push(nodo);
    }
    this.#crearMuelles(subgrafo);
    this.#grupos = null;
    this.#energia = 1;
  }

  /**
   * @param {Map<string, number>|null} grupos - id → número de grupo
   *   (DetectorComunidades), o null para el modo libre.
   */
  setGrupos(grupos) {
    this.#grupos = grupos;
    this.reactivar(1);
  }

  /** Vuelve a poner en marcha la simulación. Si ya tenía más energía, no la baja. */
  reactivar(energia) {
    this.#energia = Math.max(this.#energia, energia);
  }

  /** @returns {boolean} true mientras no se haya parado. */
  estaActiva() {
    return this.#energia >= this.#parametros.energiaMinima;
  }

  /** Avanza un paso (no hace nada si ya está parada). */
  paso() {
    if (!this.estaActiva()) {
      return;
    }
    this.#aplicarRepulsion();
    this.#aplicarMuelles();
    this.#mover();
    this.#energia = this.#energia * this.#parametros.enfriamiento;
  }

  /**
   * @returns {{x:number, y:number}|null} copia de su posición, o null si no está.
   */
  getPosicion(id) {
    if (!this.#indicePorId.has(id)) {
      return null;
    }
    const nodo = this.#nodos[this.#indicePorId.get(id)];
    return { x: nodo.x, y: nodo.y };
  }

  /** @returns {Map<string, {x:number, y:number}>} copia de todas las posiciones. */
  getPosiciones() {
    const posiciones = new Map();
    for (let i = 0; i < this.#nodos.length; i++) {
      posiciones.set(this.#nodos[i].id, { x: this.#nodos[i].x, y: this.#nodos[i].y });
    }
    return posiciones;
  }

  /**
   * El usuario arrastra un nodo: gira alrededor de la central hasta la
   * dirección del puntero y se queda ahí hasta que lo suelte. Su distancia
   * a la central no cambia, porque es su relevancia. La central no se mueve.
   */
  arrastrar(id, x, y) {
    if (!this.#indicePorId.has(id)) {
      return;
    }
    const indice = this.#indicePorId.get(id);
    const nodo = this.#nodos[indice];
    if (nodo.fijo) {
      return;
    }
    nodo.arrastrado = true;
    if (x !== 0 || y !== 0) {
      nodo.x = x;
      nodo.y = y;
    }
    this.#recolocarEnSuRadio(nodo, indice);
    nodo.vx = 0;
    nodo.vy = 0;
    this.reactivar(0.3);
  }

  /** El usuario suelta el nodo: vuelve a moverse (girar) con las fuerzas. */
  soltar(id) {
    if (this.#indicePorId.has(id)) {
      this.#nodos[this.#indicePorId.get(id)].arrastrado = false;
    }
  }

  /** Un muelle por pareja: los del subgrafo o, si no trae, uno por relación. */
  #crearMuelles(subgrafo) {
    this.#muelles = [];
    const muelles = subgrafo.getMuelles();
    if (Array.isArray(muelles) && muelles.length > 0) {
      for (let i = 0; i < muelles.length; i++) {
        this.#anadirMuelle(muelles[i].nodoA.getEntidad().getId(), muelles[i].nodoB.getEntidad().getId(),
          muelles[i].peso);
      }
      return;
    }
    const relaciones = subgrafo.getRelaciones();
    for (let i = 0; i < relaciones.length; i++) {
      this.#anadirMuelle(relaciones[i].getOrigen().getId(), relaciones[i].getDestino().getId(), 0.5);
    }
  }

  #anadirMuelle(idA, idB, peso) {
    if (!this.#indicePorId.has(idA) || !this.#indicePorId.has(idB)) {
      return;
    }
    const a = this.#indicePorId.get(idA);
    const b = this.#indicePorId.get(idB);
    // Con la central no hay muelle: la distancia la fija el radio.
    if (this.#nodos[a].fijo || this.#nodos[b].fijo) {
      return;
    }
    this.#muelles.push({ a: a, b: b, peso: peso });
  }

  #aplicarRepulsion() {
    for (let i = 0; i < this.#nodos.length; i++) {
      for (let j = i + 1; j < this.#nodos.length; j++) {
        const a = this.#nodos[i];
        const b = this.#nodos[j];
        let dx = b.x - a.x;
        let dy = b.y - a.y;
        let d2 = dx * dx + dy * dy;
        if (d2 < 1) {
          // Encima uno de otro: se separan en una dirección fija (según sus
          // posiciones en la lista), para que el resultado no dependa del azar.
          dx = Math.cos(i + j);
          dy = Math.sin(i + j);
          d2 = 1;
        }
        const d = Math.sqrt(d2);
        const fuerza = this.#parametros.repulsion / d2;
        a.vx = a.vx - fuerza * dx / d;
        a.vy = a.vy - fuerza * dy / d;
        b.vx = b.vx + fuerza * dx / d;
        b.vy = b.vy + fuerza * dy / d;
      }
    }
  }

  #aplicarMuelles() {
    for (let i = 0; i < this.#muelles.length; i++) {
      const a = this.#nodos[this.#muelles[i].a];
      const b = this.#nodos[this.#muelles[i].b];
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const d = Math.max(1, Math.sqrt(dx * dx + dy * dy));
      const longitud = this.#parametros.longitudBase - this.#parametros.longitudVariable * this.#muelles[i].peso;
      const fuerza = this.#parametros.rigidez * (d - longitud);
      a.vx = a.vx + fuerza * dx / d;
      a.vy = a.vy + fuerza * dy / d;
      b.vx = b.vx - fuerza * dx / d;
      b.vy = b.vy - fuerza * dy / d;
    }
  }

  /**
   * Atracción al grupo, rozamiento y avance; después, cada nodo vuelve a su
   * radio. La central vuelve al origen.
   */
  #mover() {
    const centros = this.#centrosDeGrupo();
    for (let i = 0; i < this.#nodos.length; i++) {
      const nodo = this.#nodos[i];
      if (nodo.fijo) {
        nodo.x = 0;
        nodo.y = 0;
      }
      if (nodo.fijo || nodo.arrastrado) {
        nodo.vx = 0;
        nodo.vy = 0;
        continue;
      }
      let ax = 0;
      let ay = 0;
      if (centros !== null && this.#grupos.has(nodo.id)) {
        const centro = centros.get(this.#grupos.get(nodo.id));
        ax = (centro.x - nodo.x) * this.#parametros.atraccionGrupo;
        ay = (centro.y - nodo.y) * this.#parametros.atraccionGrupo;
      }
      nodo.vx = (nodo.vx + ax) * this.#parametros.rozamiento * this.#energia;
      nodo.vy = (nodo.vy + ay) * this.#parametros.rozamiento * this.#energia;
      nodo.x = nodo.x + nodo.vx;
      nodo.y = nodo.y + nodo.vy;
      this.#recolocarEnSuRadio(nodo, i);
    }
  }

  /**
   * Lleva el nodo a la circunferencia de su radio, en la dirección en que
   * esté. Si está justo en el origen (no tiene dirección), toma la de la
   * espiral de ángulo áureo según su posición en la lista.
   */
  #recolocarEnSuRadio(nodo, indice) {
    let longitud = Math.sqrt(nodo.x * nodo.x + nodo.y * nodo.y);
    if (longitud === 0) {
      const anguloAureo = Math.PI * (3 - Math.sqrt(5));
      nodo.x = Math.cos(indice * anguloAureo);
      nodo.y = Math.sin(indice * anguloAureo);
      longitud = 1;
    }
    nodo.x = nodo.x * nodo.radio / longitud;
    nodo.y = nodo.y * nodo.radio / longitud;
  }

  /** @returns {Map<number, {x, y}>|null} el centro de cada grupo, o null en el modo libre. */
  #centrosDeGrupo() {
    if (this.#grupos === null) {
      return null;
    }
    const sumas = new Map();
    for (let i = 0; i < this.#nodos.length; i++) {
      const nodo = this.#nodos[i];
      if (!this.#grupos.has(nodo.id)) {
        continue;
      }
      const grupo = this.#grupos.get(nodo.id);
      if (!sumas.has(grupo)) {
        sumas.set(grupo, { x: 0, y: 0, n: 0 });
      }
      const suma = sumas.get(grupo);
      suma.x = suma.x + nodo.x;
      suma.y = suma.y + nodo.y;
      suma.n = suma.n + 1;
    }
    const centros = new Map();
    for (const grupo of sumas.keys()) {
      const suma = sumas.get(grupo);
      centros.set(grupo, { x: suma.x / suma.n, y: suma.y / suma.n });
    }
    return centros;
  }
}
