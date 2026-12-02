import { Entidad } from './Entidad.js';
import { OrigenRelevancia } from './OrigenRelevancia.js';

/**
 * La relevancia de UN nodo y de dónde sale (lo devuelve una
 * EstrategiaRelevanciaNodos). Tres números:
 *
 *  - fuerza (R): cuánto importaría la entidad si la relación fuera segura.
 *  - certeza (C): cuánto se sabe de verdad (1 con una relación declarada;
 *    menos si solo hay coincidencias en eventos o deducciones).
 *  - relevancia (S = R × C): decide quién entra en el subgrafo, el orden y
 *    la distancia al centro.
 *
 * Con la credibilidad de los datos (E8), R ya cuenta cada dato según lo
 * creíble que es. Además se guarda R°, la fuerza si todo fuera cierto, y
 * de ahí K = R / R° (credibilidad de lo que lo une): 1 si todo es creíble.
 * C y K deciden la opacidad (getOpacidad).
 *
 * Y además:
 *  - origen: un valor de OrigenRelevancia.
 *  - explicacion: textos para la etiqueta y el panel («Mentoría (su
 *    maestro)», «Coinciden en 3 exposiciones», «Creación de Joaquín Mestre
 *    (su maestro)»).
 *  - padres: los nodos directos que le transmiten algo, de más a menos
 *    aportación (también en los nodos que son directos).
 *  - evidenciaPropia: la del nodo con la central (F × C × factorEntidad).
 *  - transmisiones: id de cada padre → lo que le transmite en el cálculo.
 *    Con eso ConstructorSubgrafo da el peso de los muelles.
 *
 * Guarda también su Entidad (para crear el NodoRelevante sin buscarla).
 */
export class ResultadoRelevanciaNodo {
  #entidad;
  #relevancia;
  #fuerza;
  #fuerzaSinCredibilidad;
  #certeza;
  #origen;
  #explicacion;
  #generadorExplicacion;
  #padres;
  #evidenciaPropia;
  #transmisiones;

  /**
   * @param {Object} datos - { entidad, fuerza, fuerzaSinCredibilidad (si no se da, la fuerza), certeza, origen,
   *   explicacion,
   *   padres, evidenciaPropia, transmisiones (Map, opcional) }. La
   *   relevancia es fuerza × certeza; si solo se da «relevancia» (sin fuerza
   *   ni certeza), se toma fuerza = relevancia y certeza = 1.
   */
  constructor(datos) {
    if (!(datos.entidad instanceof Entidad)) {
      throw new Error("El resultado de relevancia necesita su entidad.");
    }
    if (!Object.prototype.hasOwnProperty.call(OrigenRelevancia, datos.origen)) {
      throw new Error("Origen de relevancia desconocido: " + datos.origen + ".");
    }
    this.#entidad = datos.entidad;
    if (typeof datos.fuerza === "number" && typeof datos.certeza === "number") {
      this.#fuerza = datos.fuerza;
      this.#certeza = datos.certeza;
      this.#relevancia = datos.fuerza * datos.certeza;
    } else {
      this.#fuerza = ResultadoRelevanciaNodo.#numero(datos.relevancia);
      this.#certeza = 1;
      this.#relevancia = this.#fuerza;
    }
    this.#fuerzaSinCredibilidad = this.#fuerza;
    if (typeof datos.fuerzaSinCredibilidad === "number" && !Number.isNaN(datos.fuerzaSinCredibilidad)) {
      this.#fuerzaSinCredibilidad = datos.fuerzaSinCredibilidad;
    }
    this.#origen = datos.origen;
    this.#explicacion = [];
    if (Array.isArray(datos.explicacion)) {
      for (let i = 0; i < datos.explicacion.length; i++) {
        this.#explicacion.push(datos.explicacion[i]);
      }
    }
    this.#generadorExplicacion = null;
    this.#padres = [];
    if (Array.isArray(datos.padres)) {
      for (let i = 0; i < datos.padres.length; i++) {
        if (datos.padres[i] instanceof Entidad) {
          this.#padres.push(datos.padres[i]);
        }
      }
    }
    this.#evidenciaPropia = ResultadoRelevanciaNodo.#numero(datos.evidenciaPropia);
    this.#transmisiones = new Map();
    if (datos.transmisiones instanceof Map) {
      for (const [id, peso] of datos.transmisiones) {
        this.#transmisiones.set(id, peso);
      }
    }
  }

  getEntidad() {
    return this.#entidad;
  }

  /**
   * @returns {number} S = R × C, entre 0 y 1.
   */
  getRelevancia() {
    return this.#relevancia;
  }

  /**
   * @returns {number} R, entre 0 y 1.
   */
  getFuerza() {
    return this.#fuerza;
  }

  /**
   * @returns {number} R°: la fuerza si todos los datos fueran ciertos.
   */
  getFuerzaSinCredibilidad() {
    return this.#fuerzaSinCredibilidad;
  }

  /**
   * @returns {number} C, entre 0 y 1.
   */
  getCerteza() {
    return this.#certeza;
  }

  /**
   * K = R / R°: la parte de la fuerza que viene de datos creíbles (1 si R° es 0
   * o si todo es creíble). Nunca pasa de 1.
   */
  getCredibilidad() {
    if (this.#fuerzaSinCredibilidad <= 1e-12) {
      return 1;
    }
    const k = this.#fuerza / this.#fuerzaSinCredibilidad;
    if (k > 1) {
      return 1;
    }
    return k;
  }

  /**
   * La opacidad del nodo: opacidadMinima + (1 − opacidadMinima) · C · K, de
   * forma continua. Lo declarado y creíble queda opaco; lo supuesto o dudoso,
   * más transparente.
   *
   * @param {number} opacidadMinima - entre 0 y 1.
   */
  getOpacidad(opacidadMinima) {
    return opacidadMinima + (1 - opacidadMinima) * this.#certeza * this.getCredibilidad();
  }

  /**
   * @returns {string} un valor de OrigenRelevancia.
   */
  getOrigen() {
    return this.#origen;
  }

  /**
   * Quién escribe la explicación. Se llama solo la primera vez que alguien
   * la pide: se calculan miles de nodos y solo se enseñan 150.
   *
   * @param {Function} generador - sin parámetros; devuelve la lista de textos.
   */
  setGeneradorExplicacion(generador) {
    this.#generadorExplicacion = generador;
  }

  /**
   * @returns {string[]} copia de los textos de la explicación.
   */
  getExplicacion() {
    if (this.#generadorExplicacion !== null) {
      this.#explicacion = this.#generadorExplicacion();
      this.#generadorExplicacion = null;
    }
    const copia = [];
    for (let i = 0; i < this.#explicacion.length; i++) {
      copia.push(this.#explicacion[i]);
    }
    return copia;
  }

  /**
   * La explicación en una línea: «Amistad · 5 exposiciones juntos».
   */
  getTextoExplicacion() {
    return this.getExplicacion().join(" · ");
  }

  /**
   * @returns {Entidad[]} copia de los directos que le transmiten, del que más aporta al que menos.
   */
  getPadres() {
    const copia = [];
    for (let i = 0; i < this.#padres.length; i++) {
      copia.push(this.#padres[i]);
    }
    return copia;
  }

  /**
   * @returns {Entidad|null} el padre que más aporta (o null si no tiene).
   */
  getPadre() {
    if (this.#padres.length === 0) {
      return null;
    }
    return this.#padres[0];
  }

  getEvidenciaPropia() {
    return this.#evidenciaPropia;
  }

  /**
   * @returns {Map<string, number>} copia de id del otro nodo → lo que transmite esa pareja.
   */
  getTransmisiones() {
    return new Map(this.#transmisiones);
  }

  esDeducido() {
    return this.#origen === OrigenRelevancia.DEDUCIDA;
  }

  /** El valor si es un número; si no, 0. */
  static #numero(valor) {
    if (typeof valor === "number" && !Number.isNaN(valor)) {
      return valor;
    }
    return 0;
  }
}
