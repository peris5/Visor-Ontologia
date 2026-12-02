import { ComponenteUI, crear } from './ComponenteUI.js';
import { ModoVista } from '../vista2d/ModoVista.js';

/**
 * Dos botones para elegir cómo se dibuja el grafo (ModoVista): «3D» y «2D».
 * El elegido sale marcado (aria-pressed) y debajo hay una ayuda de una
 * línea. Las dos vistas muestran el mismo subgrafo.
 */
export class ControlVista extends ComponenteUI {
  // [vista, texto del botón, ayuda]
  static OPCIONES = Object.freeze([
    [ModoVista.TRES_D, "3D", "Arrastra para girar la escena."],
    [ModoVista.DOS_D, "2D", "En un plano: arrastra los nodos para colocarlos."]
  ]);

  #vista;
  #botones;
  #ayuda;

  constructor(controlador) {
    super(controlador, "div", "control-vista");
    this._elemento.setAttribute("role", "group");
    this._elemento.setAttribute("aria-label", "Vista del grafo");
    this.#vista = ModoVista.TRES_D;
    this.#botones = [];
    this.#ayuda = null;
  }

  /** Dibuja el título, los botones y la ayuda. */
  renderizar() {
    this._elemento.textContent = "";
    this.#botones = [];
    const fila = crear("div", { clase: "disposicion-botones" }, []);
    const controlVista = this;
    for (let i = 0; i < ControlVista.OPCIONES.length; i++) {
      const vista = ControlVista.OPCIONES[i][0];
      const boton = crear("button", {
        type: "button",
        "data-vista": vista,
        "aria-pressed": "false",
        texto: ControlVista.OPCIONES[i][1]
      }, []);
      // El navegador llama a la función desde fuera de la clase; por eso se
      // usa la variable controlVista y no "this".
      boton.addEventListener("click", function () {
        controlVista.#onElegir(vista);
      });
      this.#botones.push(boton);
      fila.appendChild(boton);
    }
    this.#ayuda = crear("span", { clase: "ayuda-disposicion" }, []);
    this._elemento.appendChild(crear("span", { clase: "etiqueta-disposicion", texto: "Vista" }, []));
    this._elemento.appendChild(fila);
    this._elemento.appendChild(this.#ayuda);
    this.setVista(this.#vista);
  }

  /**
   * Marca la vista elegida (sin avisar al controlador).
   *
   * @param {string} vista - un valor de ModoVista.
   */
  setVista(vista) {
    this.#vista = vista;
    for (let i = 0; i < this.#botones.length; i++) {
      this.#botones[i].setAttribute("aria-pressed", String(this.#botones[i].dataset.vista === vista));
    }
    if (this.#ayuda !== null) {
      this.#ayuda.textContent = ControlVista.#ayudaDe(vista);
    }
  }

  /** @returns {string} la vista marcada. */
  getVista() {
    return this.#vista;
  }

  #onElegir(vista) {
    this.setVista(vista);
    if (this._controlador !== null) {
      this._controlador.cambiarVista(vista);
    }
  }

  static #ayudaDe(vista) {
    for (let i = 0; i < ControlVista.OPCIONES.length; i++) {
      if (ControlVista.OPCIONES[i][0] === vista) {
        return ControlVista.OPCIONES[i][2];
      }
    }
    return "";
  }
}
