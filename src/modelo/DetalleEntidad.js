/**
 * Lo que se muestra de una entidad al seleccionarla y que no hace falta para
 * dibujar el grafo, así que se pide aparte (GET /api/detalle/{id}): sus
 * eventos (nacimiento, defunción, residencia y los demás), sus imágenes, sus
 * fuentes externas, su ubicación y, en una obra, sus materiales y técnicas.
 */
export class DetalleEntidad {
  #idEntidad;
  #eventos;
  #imagenes;
  #fuentes;
  #ubicacion;
  #materiales;
  #tecnicas;

  /**
   * @param {Imagen[]} imagenes - ya ordenadas.
   * @param {string[]} ubicacion - nombres de los lugares, del más cercano
   *   al más amplio (ciudad, provincia, país).
   * @param {string[]} materiales - opcional: nombres de los materiales de una obra.
   * @param {string[]} tecnicas - opcional: nombres de las técnicas de una obra.
   */
  constructor(idEntidad, eventos, imagenes, fuentes, ubicacion, materiales, tecnicas) {
    this.#idEntidad = idEntidad;
    this.#eventos = DetalleEntidad.#copia(eventos);
    this.#imagenes = DetalleEntidad.#copia(imagenes);
    this.#fuentes = DetalleEntidad.#copia(fuentes);
    this.#ubicacion = DetalleEntidad.#copia(ubicacion);
    this.#materiales = DetalleEntidad.#copia(materiales);
    this.#tecnicas = DetalleEntidad.#copia(tecnicas);
  }

  getIdEntidad() {
    return this.#idEntidad;
  }

  getEventos() {
    return DetalleEntidad.#copia(this.#eventos);
  }

  getEventosDeTipo(tipo) {
    const resultado = [];
    for (let i = 0; i < this.#eventos.length; i++) {
      if (this.#eventos[i].getTipo() === tipo) {
        resultado.push(this.#eventos[i]);
      }
    }
    return resultado;
  }

  getImagenes() {
    return DetalleEntidad.#copia(this.#imagenes);
  }

  getFuentes() {
    return DetalleEntidad.#copia(this.#fuentes);
  }

  getUbicacion() {
    return DetalleEntidad.#copia(this.#ubicacion);
  }

  getMateriales() {
    return DetalleEntidad.#copia(this.#materiales);
  }

  getTecnicas() {
    return DetalleEntidad.#copia(this.#tecnicas);
  }

  /** Copia de una lista ([] si no lo es). */
  static #copia(lista) {
    const copia = [];
    if (Array.isArray(lista)) {
      for (let i = 0; i < lista.length; i++) {
        copia.push(lista[i]);
      }
    }
    return copia;
  }
}
