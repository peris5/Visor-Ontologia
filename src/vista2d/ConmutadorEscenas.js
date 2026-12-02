import { ModoVista } from './ModoVista.js';
import { ModoDisposicion } from '../vista3d/ModoDisposicion.js';

/**
 * Deja elegir entre la escena 3D (EscenaGrafo) y la 2D (EscenaGrafo2D) sin
 * que el controlador lo note: tiene los mismos métodos que una escena y se
 * los pasa a la que se ve (patrón Proxy).
 *
 * Se acuerda de lo último que se le ha pedido (subgrafo, filtro, lo
 * resaltado y el modo de disposición) para que, al cambiar de vista, la
 * nueva muestre lo mismo. La que no se ve se oculta y deja de dibujar.
 */
export class ConmutadorEscenas {
  #escenas;
  #contenedores;
  #vista;
  #subgrafo;
  #filtro;
  #resaltado;
  #modo;

  /**
   * @param {Object} escena3d - EscenaGrafo, ya inicializada.
   * @param {HTMLElement} contenedor3d - donde dibuja.
   * @param {Object} escena2d - EscenaGrafo2D, ya inicializada.
   * @param {HTMLElement} contenedor2d - donde dibuja.
   * @param {string} vistaInicial - un valor de ModoVista.
   */
  constructor(escena3d, contenedor3d, escena2d, contenedor2d, vistaInicial) {
    this.#escenas = new Map();
    this.#escenas.set(ModoVista.TRES_D, escena3d);
    this.#escenas.set(ModoVista.DOS_D, escena2d);
    this.#contenedores = new Map();
    this.#contenedores.set(ModoVista.TRES_D, contenedor3d);
    this.#contenedores.set(ModoVista.DOS_D, contenedor2d);
    this.#subgrafo = null;
    this.#filtro = null;
    this.#resaltado = null;
    this.#modo = ModoDisposicion.LIBRE;
    this.#vista = null;
    this.setVista(vistaInicial);
  }

  /** @returns {string} la vista que se ve (ModoVista). */
  getVista() {
    return this.#vista;
  }

  /**
   * Cambia de vista: oculta y pausa la otra, enseña esta y le pasa lo que
   * se estaba viendo. Elegir la que ya se ve no hace nada.
   *
   * @param {string} vista - un valor de ModoVista.
   */
  setVista(vista) {
    if (!this.#escenas.has(vista)) {
      throw new Error("Vista desconocida: \"" + vista + "\" (debe ser un valor de ModoVista).");
    }
    if (vista === this.#vista) {
      return;
    }
    for (const otra of this.#escenas.keys()) {
      if (otra !== vista) {
        this.#contenedores.get(otra).hidden = true;
        this.#escenas.get(otra).pausar();
      }
    }
    this.#vista = vista;
    this.#contenedores.get(vista).hidden = false;
    const escena = this.#activa();
    escena.reanudar();
    escena.setModoDisposicion(this.#modo);
    if (this.#subgrafo !== null) {
      escena.mostrarSubgrafo(this.#subgrafo);
      if (this.#filtro !== null) {
        escena.aplicarFiltro(this.#filtro);
      }
      this.#volverAResaltar();
    }
  }

  mostrarSubgrafo(subgrafo) {
    this.#subgrafo = subgrafo;
    this.#resaltado = { tipo: "nodo", id: subgrafo.getEntidadCentral().getId() };
    this.#activa().mostrarSubgrafo(subgrafo);
  }

  aplicarFiltro(filtro) {
    this.#filtro = filtro;
    this.#activa().aplicarFiltro(filtro);
  }

  resaltarNodo(id) {
    this.#resaltado = { tipo: "nodo", id: id };
    this.#activa().resaltarNodo(id);
  }

  resaltarRelacion(id) {
    this.#resaltado = { tipo: "relacion", id: id };
    this.#activa().resaltarRelacion(id);
  }

  setModoDisposicion(modo) {
    this.#modo = modo;
    this.#activa().setModoDisposicion(modo);
  }

  getModoDisposicion() {
    return this.#modo;
  }

  getNumeroGrupos() {
    return this.#activa().getNumeroGrupos();
  }

  restablecerCamara() {
    this.#activa().restablecerCamara();
  }

  estaEstabilizado() {
    return this.#activa().estaEstabilizado();
  }

  getRelacionesVisiblesPorTipo() {
    return this.#activa().getRelacionesVisiblesPorTipo();
  }

  #activa() {
    return this.#escenas.get(this.#vista);
  }

  #volverAResaltar() {
    if (this.#resaltado === null) {
      return;
    }
    if (this.#resaltado.tipo === "relacion") {
      this.#activa().resaltarRelacion(this.#resaltado.id);
    } else {
      this.#activa().resaltarNodo(this.#resaltado.id);
    }
  }
}
