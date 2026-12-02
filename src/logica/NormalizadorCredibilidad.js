/**
 * Convierte la credibilidad de un dato, tal y como venga de la base de
 * datos, en un número entre 0 y 1 (E8). Es la misma regla que aplica el
 * servidor (servidor/logica/normalizador_credibilidad.py); el navegador la
 * vuelve a aplicar a lo que recibe para no fiarse de un origen de datos que
 * mande el valor en bruto.
 *
 *  - un número entre 0 y 1: tal cual;
 *  - con escala "auto", un número mayor que 1 y hasta 100: se divide entre
 *    100 (70 → 0,7);
 *  - un texto: se busca en valoresTexto, sin distinguir mayúsculas ni tildes
 *    («Alta» → 0,9); un texto con un número («0,7», «70») se lee como número;
 *  - cualquier otra cosa: null (no válida).
 */
export class NormalizadorCredibilidad {
  static VALORES_TEXTO_POR_DEFECTO = { alta: 0.9, media: 0.6, baja: 0.3 };

  #escalaAuto;
  #valoresTexto;

  /**
   * @param {Object} configuracion - opcional: { escala: "auto" | "unidad", valoresTexto: { texto: número } }
   */
  constructor(configuracion) {
    let datos = {};
    if (configuracion !== undefined && configuracion !== null) {
      datos = configuracion;
    }
    this.#escalaAuto = datos.escala !== "unidad";
    let valores = NormalizadorCredibilidad.VALORES_TEXTO_POR_DEFECTO;
    if (datos.valoresTexto !== undefined && datos.valoresTexto !== null) {
      valores = datos.valoresTexto;
    }
    this.#valoresTexto = new Map();
    for (const clave of Object.keys(valores)) {
      this.#valoresTexto.set(NormalizadorCredibilidad.limpiar(clave), valores[clave]);
    }
  }

  /**
   * @param {*} valor - como venga de la base de datos.
   * @returns {number|null} entre 0 y 1, o null si no se entiende.
   */
  normalizar(valor) {
    if (typeof valor === "number") {
      return this.#deNumero(valor);
    }
    if (typeof valor !== "string") {
      return null;
    }
    const limpio = NormalizadorCredibilidad.limpiar(valor);
    if (this.#valoresTexto.has(limpio)) {
      return this.#deNumero(this.#valoresTexto.get(limpio));
    }
    if (/^\d+([.,]\d+)?$/.test(limpio)) {
      return this.#deNumero(Number(limpio.replace(",", ".")));
    }
    return null;
  }

  /** En minúsculas, sin tildes y sin espacios a los lados. */
  static limpiar(texto) {
    return String(texto).trim().toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  }

  #deNumero(numero) {
    if (typeof numero !== "number" || !Number.isFinite(numero) || numero < 0) {
      return null;
    }
    if (numero <= 1) {
      return numero;
    }
    if (this.#escalaAuto && numero <= 100) {
      return numero / 100;
    }
    return null;
  }
}
