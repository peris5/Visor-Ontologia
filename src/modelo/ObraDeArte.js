import { Entidad } from './Entidad.js';
import { TipoEntidad } from './TipoEntidad.js';

/**
 * Un bien patrimonial (:HeritageItem). La creación no es un campo: es un
 * evento (Creation, con CREATED) que la une con su autor. Qué clase de obra
 * es (Painting, Sculpture, Furniture...) va en sus etiquetas, y los
 * materiales y técnicas, en nodos Material y Technique (se ven en el detalle).
 */
export class ObraDeArte extends Entidad {
  #dimensiones;

  constructor(datos) {
    super(datos);
    let propiedades = {};
    if (datos.propiedades !== undefined && datos.propiedades !== null) {
      propiedades = datos.propiedades;
    }
    this.#dimensiones = Entidad._textoOVacio(propiedades.dimensions);
  }

  getTipo() {
    return TipoEntidad.OBRA_DE_ARTE;
  }

  /** Por ejemplo "120 × 90 cm" ("" si no las tiene). */
  getDimensiones() {
    return this.#dimensiones;
  }

  /** Las dimensiones (si las tiene) y las propiedades desconocidas. */
  getAtributos() {
    const atributos = new Map();
    this._anadirSiNoVacio(atributos, "dimensiones", this.#dimensiones);
    const desconocidas = super.getAtributos();
    for (const clave of desconocidas.keys()) {
      atributos.set(clave, desconocidas.get(clave));
    }
    return atributos;
  }

  /** dimensions ya se muestra como «dimensiones», no tal cual. */
  _propiedadesConocidas() {
    const conocidas = super._propiedadesConocidas();
    conocidas.push("dimensions");
    return conocidas;
  }
}
