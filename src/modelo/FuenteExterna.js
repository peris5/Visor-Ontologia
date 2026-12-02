/**
 * De dónde sale un dato (nodo ExternalSource y sus subtipos: libro, API o
 * web). En el diseño de REFRACTS del 02/12/2026 un libro tiene editorial
 * (publisher) y fecha de publicación (published), y cualquier fuente puede
 * tener fiabilidad (reliability), que es la credibilidad de lo que cuenta.
 */
export class FuenteExterna {
  #nombre;
  #tipo;
  #url;
  #actualizada;
  #idExterno;
  #editorial;
  #publicada;
  #fiabilidad;

  /**
   * @param {Object} datos - { nombre, tipo (subtipo: "Book", "API", "Web"...),
   *   url, actualizada (fecha), idExterno, editorial, publicada, fiabilidad
   *   (tal y como está en la BD: un número o un texto; opcional) }
   */
  constructor(datos) {
    this.#nombre = FuenteExterna.#texto(datos.nombre);
    this.#tipo = FuenteExterna.#texto(datos.tipo);
    this.#url = FuenteExterna.#texto(datos.url);
    this.#actualizada = FuenteExterna.#texto(datos.actualizada);
    this.#idExterno = FuenteExterna.#texto(datos.idExterno);
    this.#editorial = FuenteExterna.#texto(datos.editorial);
    this.#publicada = FuenteExterna.#texto(datos.publicada);
    this.#fiabilidad = FuenteExterna.#texto(datos.fiabilidad);
  }

  getEditorial() {
    return this.#editorial;
  }

  /** Cuándo se publicó (un libro). */
  getPublicada() {
    return this.#publicada;
  }

  /** La fiabilidad en bruto, como texto ("" si no tiene). */
  getFiabilidad() {
    return this.#fiabilidad;
  }

  getNombre() {
    return this.#nombre;
  }

  getTipo() {
    return this.#tipo;
  }

  getUrl() {
    return this.#url;
  }

  getActualizada() {
    return this.#actualizada;
  }

  /** Identificador de la entidad en esa fuente. */
  getIdExterno() {
    return this.#idExterno;
  }

  static #texto(valor) {
    if (valor === undefined || valor === null) {
      return "";
    }
    return String(valor);
  }
}
