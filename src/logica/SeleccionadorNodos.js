/**
 * Qué nodos pueden entrar en el subgrafo y en qué orden (E3 y E9). Lo usan
 * ConstructorSubgrafo (que aplica después el umbral y el máximo) y
 * GestorSubgrafos (para elegir el umbral inicial con los mismos nodos).
 *
 *  - ORDEN: relevancia S de mayor a menor; a igualdad, certeza C de mayor a
 *    menor; a igualdad (con desempateRelaciones, E9), NÚMERO DE RELACIONES de
 *    la entidad (entidades distintas unidas a ella en la caché, como el
 *    grado del prototipo), de más a menos; y por último, por id. Así el corte
 *    de los 150 no depende del orden en que llegan los datos y, si un autor
 *    tiene más de 50 obras con S = 1, entran las más documentadas y no las de
 *    id más bajo. (Dos S se consideran iguales si se diferencian en menos de
 *    1e-12, que es error de redondeo.)
 *  - CUOTAS POR CLASE (cuotasPorClase): como mucho N nodos de cada clase de
 *    entidad, por ejemplo { "OBRA_DE_ARTE": 50 }. Una obra propia vale 1, más
 *    que el maestro (0,95): en los artistas prolíficos las 150 plazas se
 *    llenaban de obras (eran el 69 % de lo dibujado) y solo entraba el 61 %
 *    de los alumnos. Se recorre la lista ya ordenada y se salta un nodo cuya
 *    clase ya llegó a su cuota: se quedan las obras de más S. La central no
 *    cuenta. Sin cuotas ({}) se comporta como la v3.
 */
export class SeleccionadorNodos {
  static TOLERANCIA = 1e-12;

  #cuotas;
  #desempateRelaciones;

  /**
   * @param {Object} cuotasPorClase - opcional: TipoEntidad → máximo de nodos.
   * @param {boolean} desempateRelaciones - opcional (false): desempatar por número de relaciones (E9).
   */
  constructor(cuotasPorClase, desempateRelaciones) {
    this.#cuotas = new Map();
    if (cuotasPorClase !== undefined && cuotasPorClase !== null) {
      for (const clase of Object.keys(cuotasPorClase)) {
        const cuota = cuotasPorClase[clase];
        if (!Number.isInteger(cuota) || cuota < 0) {
          throw new Error("En public/relevancia.json, cuotasPorClase debe tener números enteros (" + clase + ").");
        }
        this.#cuotas.set(clase, cuota);
      }
    }
    this.#desempateRelaciones = desempateRelaciones === true;
  }

  /**
   * Los nodos que pueden entrar, ya ordenados y con las cuotas aplicadas, sin
   * la central. Los deducidos, si no se muestran, se quitan ANTES de aplicar
   * las cuotas, para que su sitio lo ocupen otros.
   *
   * Aplicar después un umbral y un máximo da lo mismo que aplicarlos a la
   * vez: la cuota solo mira a los nodos que van delante.
   *
   * @param {Map<string, ResultadoRelevanciaNodo>} resultados
   * @param {string} idCentral
   * @param {boolean} mostrarDeducidos
   * @param {RepositorioVecindario} repositorio - opcional: de dónde se cuentan las
   *   relaciones de cada entidad para el desempate (sin él, no se desempata así).
   * @returns {ResultadoRelevanciaNodo[]}
   */
  elegibles(resultados, idCentral, mostrarDeducidos, repositorio) {
    return this.elegir(resultados, idCentral, mostrarDeducidos, repositorio).elegibles;
  }

  /**
   * Como elegibles, pero dice también qué ha dejado fuera la cuota (para el
   * laboratorio: un corte de la cuota entre nodos iguales es un empate).
   *
   * @returns {Object} { elegibles: ResultadoRelevanciaNodo[], fueraPorCuota: [{ resultado, ultimoDentro }] },
   *   con ultimoDentro = el último de su clase que sí entró.
   */
  elegir(resultados, idCentral, mostrarDeducidos, repositorio) {
    const ordenados = [];
    for (const [id, resultado] of resultados) {
      const seMuestra = mostrarDeducidos || !resultado.esDeducido();
      if (id !== idCentral && seMuestra) {
        ordenados.push(resultado);
      }
    }
    const relaciones = this.#contarRelaciones(ordenados, repositorio);
    ordenados.sort(function (a, b) {
      return SeleccionadorNodos.comparar(a, b, relaciones);
    });
    const porClase = new Map();
    const ultimoDeClase = new Map();
    const lista = [];
    const fuera = [];
    for (let i = 0; i < ordenados.length; i++) {
      const clase = ordenados[i].getEntidad().getTipo();
      let puestos = 0;
      if (porClase.has(clase)) {
        puestos = porClase.get(clase);
      }
      const llena = this.#cuotas.has(clase) && puestos >= this.#cuotas.get(clase);
      if (llena) {
        let ultimo = null;
        if (ultimoDeClase.has(clase)) {
          ultimo = ultimoDeClase.get(clase);
        }
        fuera.push({ resultado: ordenados[i], ultimoDentro: ultimo });
      } else {
        porClase.set(clase, puestos + 1);
        ultimoDeClase.set(clase, ordenados[i]);
        lista.push(ordenados[i]);
      }
    }
    return { elegibles: lista, fueraPorCuota: fuera };
  }

  /**
   * ¿Dos nodos están empatados en el orden (misma S y misma C)? El desempate
   * por relaciones o por id ya no dice nada de la relevancia.
   */
  static empatados(a, b) {
    return Math.abs(b.getRelevancia() - a.getRelevancia()) <= SeleccionadorNodos.TOLERANCIA &&
      Math.abs(b.getCerteza() - a.getCerteza()) <= SeleccionadorNodos.TOLERANCIA;
  }

  /**
   * Para ordenar: S de mayor a menor, después C de mayor a menor, después
   * número de relaciones (si se da) y después id.
   *
   * @param {Map<string, number>} relaciones - opcional: id → número de relaciones.
   */
  static comparar(a, b, relaciones) {
    if (Math.abs(b.getRelevancia() - a.getRelevancia()) > SeleccionadorNodos.TOLERANCIA) {
      return b.getRelevancia() - a.getRelevancia();
    }
    if (Math.abs(b.getCerteza() - a.getCerteza()) > SeleccionadorNodos.TOLERANCIA) {
      return b.getCerteza() - a.getCerteza();
    }
    const idA = a.getEntidad().getId();
    const idB = b.getEntidad().getId();
    if (relaciones !== undefined && relaciones !== null && relaciones.get(idA) !== relaciones.get(idB)) {
      return relaciones.get(idB) - relaciones.get(idA);
    }
    if (idA < idB) {
      return -1;
    }
    return 1;
  }

  /** id → entidades distintas unidas a ella en la caché, o null si no se desempata por relaciones. */
  #contarRelaciones(resultados, repositorio) {
    if (!this.#desempateRelaciones || repositorio === undefined || repositorio === null) {
      return null;
    }
    const numeros = new Map();
    for (let i = 0; i < resultados.length; i++) {
      const entidad = resultados[i].getEntidad();
      const otras = new Set();
      const lista = repositorio.relacionesDe(entidad.getId());
      for (let k = 0; k < lista.length; k++) {
        const otra = lista[k].getOtroExtremo(entidad).getId();
        if (otra !== entidad.getId()) {
          otras.add(otra);
        }
      }
      numeros.set(entidad.getId(), otras.size);
    }
    return numeros;
  }
}
