import { SimulacionPlana } from './SimulacionPlana.js';
import { ModoDisposicion } from '../vista3d/ModoDisposicion.js';
import { NodoVisual } from '../vista3d/NodoVisual.js';
import { SelectorInteraccion } from '../vista3d/SelectorInteraccion.js';
import { DetectorComunidades } from '../logica/DetectorComunidades.js';
import { PaletaColores } from '../logica/PaletaColores.js';
import { TipoEntidad } from '../modelo/TipoEntidad.js';

/**
 * El grafo dibujado en un plano (lienzo 2D), como alternativa a la escena
 * 3D. Tiene los MISMOS métodos públicos que EscenaGrafo, así el controlador
 * no distingue una de otra (ConmutadorEscenas elige cuál se ve).
 *
 * Lo que se ve es lo mismo que en 3D: la misma forma y color por tipo de
 * entidad (círculo azul, cuadrado naranja, rombo verde), la misma opacidad
 * (certeza y credibilidad, NodoVisual.opacidadDe), las relaciones del color
 * de su tipo y discontinuas si no están declaradas, varias relaciones de
 * una pareja como curvas separadas, la DISTANCIA a la central según la
 * relevancia S (SimulacionPlana, la misma fórmula que en 3D) y el TAMAÑO
 * según la centralidad (con la raíz cuadrada de FabricaNodosVisuales).
 *
 * Con el ratón: clic en un nodo o una relación → su información; doble clic
 * en un nodo → navegar a él; arrastrar un nodo → girarlo alrededor de la
 * central (su distancia es su relevancia y no cambia); arrastrar el fondo
 * → desplazar; rueda → acercar o alejar. Mientras no se mueva la vista, el
 * encuadre se ajusta solo al grafo (como la cámara 3D).
 */
export class EscenaGrafo2D {
  static COLOR_FONDO = "#10141f";
  // Los mismos que NodoPersona, NodoOrganizacion y NodoObra.
  static COLORES = Object.freeze({
    PERSONA: "#4c8bf5",
    ORGANIZACION: "#f5a623",
    OBRA_DE_ARTE: "#2bb673"
  });
  static PIXELES_MAXIMOS_CLIC = 5;
  static MILISEGUNDOS_DOBLE_TOQUE = 300;
  static PASOS_POR_FOTOGRAMA = 2;
  static SUAVIDAD_ENCUADRE = 0.08;
  static SEPARACION_CURVAS = 22;
  static MIEMBROS_MINIMOS_MANCHA = 5;

  #contenedor;
  #lienzo;
  #contexto;
  #etiqueta;
  #controlador;
  #simulacion;
  #detector;
  #subgrafo;
  #idCentral;
  #modo;
  #grupos;
  #filtro;
  #resaltado;
  #escala;
  #desplazamiento;
  #vistaMovida;
  #pulsacion;
  #ultimoToque;
  #activa;

  constructor() {
    this.#contenedor = null;
    this.#lienzo = null;
    this.#contexto = null;
    this.#etiqueta = null;
    this.#controlador = null;
    this.#simulacion = new SimulacionPlana();
    this.#detector = new DetectorComunidades();
    this.#subgrafo = null;
    this.#idCentral = null;
    this.#modo = ModoDisposicion.LIBRE;
    this.#grupos = null;
    this.#filtro = null;
    this.#resaltado = null;
    this.#escala = 1;
    this.#desplazamiento = { x: 0, y: 0 };
    this.#vistaMovida = false;
    this.#pulsacion = null;
    this.#ultimoToque = { id: null, momento: 0 };
    this.#activa = false;
  }

  /**
   * Crea el lienzo y la etiqueta flotante dentro del contenedor y arranca
   * el bucle de dibujo.
   *
   * @param {HTMLElement} contenedor
   * @param {ControladorExploracion|null} controlador - recibe los clics (null: no se selecciona nada).
   */
  inicializar(contenedor, controlador) {
    this.#contenedor = contenedor;
    this.#controlador = controlador;
    this.#lienzo = document.createElement("canvas");
    this.#lienzo.className = "lienzo-2d";
    contenedor.appendChild(this.#lienzo);
    this.#contexto = this.#lienzo.getContext("2d");
    this.#etiqueta = document.createElement("div");
    this.#etiqueta.className = "etiqueta-flotante";
    this.#etiqueta.setAttribute("role", "tooltip");
    this.#etiqueta.hidden = true;
    contenedor.appendChild(this.#etiqueta);

    const escena = this;
    const observador = new ResizeObserver(function () {
      escena.#redimensionar();
    });
    observador.observe(contenedor);
    this.#redimensionar();
    this.#escucharPuntero();
    this.reanudar();
  }

  /** Para el bucle de dibujo (cuando se ve la vista 3D). */
  pausar() {
    this.#activa = false;
  }

  /** Vuelve a poner en marcha el bucle de dibujo. */
  reanudar() {
    if (this.#activa) {
      return;
    }
    this.#activa = true;
    const escena = this;
    const bucle = function () {
      if (!escena.#activa) {
        return;
      }
      escena.#animar();
      window.requestAnimationFrame(bucle);
    };
    window.requestAnimationFrame(bucle);
  }

  /** Dibuja un subgrafo nuevo. Los nodos que ya estaban conservan su sitio. */
  mostrarSubgrafo(subgrafo) {
    let previas = null;
    if (this.#subgrafo !== null) {
      previas = this.#simulacion.getPosiciones();
    }
    this.#subgrafo = subgrafo;
    this.#idCentral = subgrafo.getEntidadCentral().getId();
    this.#filtro = null;
    this.#simulacion.iniciar(subgrafo, previas);
    this.#aplicarModo();
    this.#ocultarEtiqueta();
    this.resaltarNodo(this.#idCentral);
    this.restablecerCamara();
  }

  /** @param {string} modo - un valor de ModoDisposicion. */
  setModoDisposicion(modo) {
    this.#modo = modo;
    if (this.#subgrafo !== null) {
      this.#aplicarModo();
    }
  }

  getModoDisposicion() {
    return this.#modo;
  }

  /** @returns {number} cuántos grupos con mancha (5 o más entidades) hay en «Por grupos». */
  getNumeroGrupos() {
    return this.#idsPorGrupo().length;
  }

  resaltarNodo(id) {
    this.#resaltado = { nodo: id, relacion: null };
  }

  resaltarRelacion(id) {
    this.#resaltado = { nodo: null, relacion: id };
  }

  /** Oculta o muestra nodos y relaciones según el filtro de la leyenda (siguen en la simulación). */
  aplicarFiltro(filtro) {
    this.#filtro = filtro;
  }

  /** Vuelve al encuadre automático (todo el grafo a la vista). */
  restablecerCamara() {
    this.#vistaMovida = false;
  }

  /** @returns {boolean} true cuando la simulación se ha parado. */
  estaEstabilizado() {
    return !this.#simulacion.estaActiva();
  }

  /** Cuántas relaciones se ven de cada tipo (para la leyenda). */
  getRelacionesVisiblesPorTipo() {
    const cantidadPorTipo = new Map();
    if (this.#subgrafo === null) {
      return cantidadPorTipo;
    }
    const relaciones = this.#subgrafo.getRelaciones();
    for (let i = 0; i < relaciones.length; i++) {
      if (this.#seVeRelacion(relaciones[i])) {
        const tipo = relaciones[i].getTipo();
        let cantidad = 0;
        if (cantidadPorTipo.has(tipo)) {
          cantidad = cantidadPorTipo.get(tipo);
        }
        cantidadPorTipo.set(tipo, cantidad + 1);
      }
    }
    return cantidadPorTipo;
  }

  /**
   * Distancia de un punto a un segmento (para saber si el puntero está
   * sobre una relación). Es pública para poder probarla.
   */
  static distanciaASegmento(px, py, ax, ay, bx, by) {
    const dx = bx - ax;
    const dy = by - ay;
    const longitud2 = dx * dx + dy * dy;
    let t = 0;
    if (longitud2 > 0) {
      t = ((px - ax) * dx + (py - ay) * dy) / longitud2;
      t = Math.max(0, Math.min(1, t));
    }
    const cx = ax + t * dx;
    const cy = ay + t * dy;
    return Math.sqrt((px - cx) * (px - cx) + (py - cy) * (py - cy));
  }

  // ───────────── Bucle y encuadre ─────────────

  #animar() {
    for (let i = 0; i < EscenaGrafo2D.PASOS_POR_FOTOGRAMA; i++) {
      this.#simulacion.paso();
    }
    if (!this.#vistaMovida) {
      this.#acercarAlEncuadre();
    }
    this.#dibujar();
  }

  /**
   * Acerca poco a poco la escala y el desplazamiento a los que encuadran el
   * grafo. Como en 3D, se usa la distancia al centro del nodo del percentil
   * 90, para que un solo nodo lejano no deje el resto diminuto.
   */
  #acercarAlEncuadre() {
    const caja = this.#tamano();
    if (this.#subgrafo === null || caja.ancho === 0) {
      return;
    }
    const distancias = [];
    const posiciones = this.#simulacion.getPosiciones();
    for (const posicion of posiciones.values()) {
      distancias.push(Math.sqrt(posicion.x * posicion.x + posicion.y * posicion.y));
    }
    distancias.sort(EscenaGrafo2D.#compararNumeros);
    let radio = 100;
    if (distancias.length > 0) {
      radio = Math.max(100, distancias[Math.ceil(distancias.length * 0.9) - 1]);
    }
    const objetivo = Math.max(0.2, Math.min(2.5, Math.min(caja.ancho, caja.alto) * 0.42 / radio));
    const suavidad = EscenaGrafo2D.SUAVIDAD_ENCUADRE;
    this.#escala = this.#escala + (objetivo - this.#escala) * suavidad;
    this.#desplazamiento.x = this.#desplazamiento.x * (1 - suavidad);
    this.#desplazamiento.y = this.#desplazamiento.y * (1 - suavidad);
  }

  #tamano() {
    if (this.#contenedor === null) {
      return { ancho: 0, alto: 0 };
    }
    return { ancho: this.#contenedor.clientWidth, alto: this.#contenedor.clientHeight };
  }

  #redimensionar() {
    const caja = this.#tamano();
    if (caja.ancho === 0 || caja.alto === 0) {
      return;
    }
    // En pantallas de mucha densidad se limita a 2, como en la vista 3D.
    let densidad = 1;
    if (typeof window.devicePixelRatio === "number") {
      densidad = Math.min(window.devicePixelRatio, 2);
    }
    this.#lienzo.width = Math.round(caja.ancho * densidad);
    this.#lienzo.height = Math.round(caja.alto * densidad);
    this.#lienzo.style.width = caja.ancho + "px";
    this.#lienzo.style.height = caja.alto + "px";
    this.#contexto.setTransform(densidad, 0, 0, densidad, 0, 0);
  }

  /** De coordenadas de la simulación a píxeles del lienzo. */
  #aPantalla(posicion) {
    const caja = this.#tamano();
    return {
      x: caja.ancho / 2 + this.#desplazamiento.x + posicion.x * this.#escala,
      y: caja.alto / 2 + this.#desplazamiento.y + posicion.y * this.#escala
    };
  }

  /** De píxeles del lienzo a coordenadas de la simulación. */
  #aEscena(x, y) {
    const caja = this.#tamano();
    return {
      x: (x - caja.ancho / 2 - this.#desplazamiento.x) / this.#escala,
      y: (y - caja.alto / 2 - this.#desplazamiento.y) / this.#escala
    };
  }

  // ───────────── Dibujo ─────────────

  #dibujar() {
    const caja = this.#tamano();
    const ctx = this.#contexto;
    ctx.fillStyle = EscenaGrafo2D.COLOR_FONDO;
    ctx.fillRect(0, 0, caja.ancho, caja.alto);
    if (this.#subgrafo === null) {
      return;
    }
    this.#dibujarManchas();
    this.#dibujarRelaciones();
    const nodos = this.#nodosVisiblesDeMenosAMas();
    for (let i = 0; i < nodos.length; i++) {
      this.#dibujarNodo(nodos[i]);
    }
    for (let i = 0; i < nodos.length; i++) {
      this.#dibujarNombre(nodos[i]);
    }
  }

  /** Los nodos que se ven, de menos a más relevantes (los más relevantes, encima). */
  #nodosVisiblesDeMenosAMas() {
    const visibles = [];
    const nodos = this.#subgrafo.getNodos();
    for (let i = 0; i < nodos.length; i++) {
      if (this.#seVeNodo(nodos[i])) {
        visibles.push(nodos[i]);
      }
    }
    visibles.sort(EscenaGrafo2D.#compararPorRelevancia);
    return visibles;
  }

  #seVeNodo(nodo) {
    if (this.#filtro === null) {
      return true;
    }
    return this.#filtro.esVisibleNodo(nodo, this.#idCentral);
  }

  #seVeRelacion(relacion) {
    if (this.#filtro === null) {
      return true;
    }
    return this.#filtro.esVisibleRelacion(relacion, this.#idCentral);
  }

  /**
   * Radio en píxeles: la central, fijo; los demás, según su centralidad,
   * como en 3D (la relevancia ya es la distancia a la central). La raíz
   * cuadrada estira las centralidades pequeñas, que son la mayoría.
   */
  #radio(nodo) {
    let centralidad = nodo.getCentralidad();
    if (typeof centralidad !== "number" || Number.isNaN(centralidad) || centralidad < 0) {
      centralidad = 0;
    }
    let base = 5 + 11 * Math.sqrt(Math.min(1, centralidad));
    if (nodo.getEntidad().getId() === this.#idCentral) {
      base = 16;
    }
    return base * Math.max(0.6, Math.min(1.4, this.#escala));
  }

  #estaResaltadoNodo(id) {
    if (this.#resaltado === null) {
      return false;
    }
    if (this.#resaltado.nodo === id) {
      return true;
    }
    if (this.#resaltado.relacion === null) {
      return false;
    }
    const relaciones = this.#subgrafo.getRelaciones();
    for (let i = 0; i < relaciones.length; i++) {
      if (relaciones[i].getId() === this.#resaltado.relacion) {
        return relaciones[i].getOrigen().getId() === id || relaciones[i].getDestino().getId() === id;
      }
    }
    return false;
  }

  #estaResaltadaRelacion(relacion) {
    if (this.#resaltado === null) {
      return false;
    }
    if (this.#resaltado.relacion !== null) {
      return this.#resaltado.relacion === relacion.getId();
    }
    return relacion.getOrigen().getId() === this.#resaltado.nodo || relacion.getDestino().getId() === this.#resaltado.nodo;
  }

  /**
   * Las relaciones que se ven, con su curva: las de una misma pareja se
   * separan (la primera recta si son impares; las demás, a cada lado).
   *
   * @returns {Object[]} [{ relacion, a, b, control }] en píxeles.
   */
  #trazos() {
    const porPar = new Map();
    const relaciones = this.#subgrafo.getRelaciones();
    for (let i = 0; i < relaciones.length; i++) {
      if (!this.#seVeRelacion(relaciones[i])) {
        continue;
      }
      const clave = relaciones[i].getClavePar();
      if (!porPar.has(clave)) {
        porPar.set(clave, []);
      }
      porPar.get(clave).push(relaciones[i]);
    }
    const trazos = [];
    for (const delPar of porPar.values()) {
      for (let indice = 0; indice < delPar.length; indice++) {
        const relacion = delPar[indice];
        const origen = this.#simulacion.getPosicion(relacion.getOrigen().getId());
        const destino = this.#simulacion.getPosicion(relacion.getDestino().getId());
        if (origen === null || destino === null) {
          continue;
        }
        const a = this.#aPantalla(origen);
        const b = this.#aPantalla(destino);
        const longitud = Math.max(1, Math.sqrt((b.x - a.x) * (b.x - a.x) + (b.y - a.y) * (b.y - a.y)));
        const desvio = (indice - (delPar.length - 1) / 2) * EscenaGrafo2D.SEPARACION_CURVAS;
        const control = {
          x: (a.x + b.x) / 2 - (b.y - a.y) / longitud * desvio,
          y: (a.y + b.y) / 2 + (b.x - a.x) / longitud * desvio
        };
        trazos.push({ relacion: relacion, a: a, b: b, control: control });
      }
    }
    return trazos;
  }

  #dibujarRelaciones() {
    const ctx = this.#contexto;
    const trazos = this.#trazos();
    for (let i = 0; i < trazos.length; i++) {
      const trazo = trazos[i];
      const relacion = trazo.relacion;
      const discontinua = this.#esDiscontinua(relacion);
      const resaltada = this.#estaResaltadaRelacion(relacion);
      ctx.save();
      ctx.strokeStyle = relacion.getTipo().getColor();
      ctx.lineWidth = 1.3;
      ctx.globalAlpha = 0.55;
      if (discontinua) {
        ctx.setLineDash([6, 5]);
        ctx.globalAlpha = 0.35;
      }
      if (resaltada) {
        ctx.lineWidth = 2.6;
        ctx.globalAlpha = 1;
      }
      ctx.beginPath();
      ctx.moveTo(trazo.a.x, trazo.a.y);
      ctx.quadraticCurveTo(trazo.control.x, trazo.control.y, trazo.b.x, trazo.b.y);
      ctx.stroke();
      ctx.restore();
    }
  }

  /** Discontinua: las aristas sintéticas y las de una pareja sin nada declarado (como en 3D). */
  #esDiscontinua(relacion) {
    if (relacion.esSintetica()) {
      return true;
    }
    const evidencia = this.#subgrafo.getEvidencia(relacion.getOrigen().getId(), relacion.getDestino().getId());
    return evidencia !== null && !evidencia.esDeclarada();
  }

  #dibujarNodo(nodo) {
    const id = nodo.getEntidad().getId();
    const posicion = this.#simulacion.getPosicion(id);
    if (posicion === null) {
      return;
    }
    const ctx = this.#contexto;
    const p = this.#aPantalla(posicion);
    const radio = this.#radio(nodo);
    const tipo = nodo.getEntidad().getTipo();
    ctx.save();
    ctx.globalAlpha = NodoVisual.opacidadDe(nodo);
    ctx.fillStyle = EscenaGrafo2D.#colorDe(tipo);
    ctx.strokeStyle = "rgba(255, 255, 255, 0.55)";
    ctx.lineWidth = 1;
    if (nodo.esDeducido()) {
      ctx.setLineDash([3, 2]);
    }
    if (this.#estaResaltadoNodo(id)) {
      ctx.globalAlpha = Math.max(ctx.globalAlpha, 0.85);
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 3;
    }
    EscenaGrafo2D.#trazarForma(ctx, tipo, p.x, p.y, radio);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  /**
   * El nombre, encima del nodo: el de la central, el del resaltado, los muy
   * relevantes o muy conectados y, al acercarse mucho, todos.
   */
  #dibujarNombre(nodo) {
    const id = nodo.getEntidad().getId();
    const conNombre = id === this.#idCentral || this.#estaResaltadoNodo(id) || nodo.getRelevancia() >= 0.45 ||
      nodo.getCentralidad() >= 0.5 || this.#escala >= 1.6;
    const posicion = this.#simulacion.getPosicion(id);
    if (!conNombre || posicion === null) {
      return;
    }
    const ctx = this.#contexto;
    const p = this.#aPantalla(posicion);
    const y = p.y - this.#radio(nodo) - 6;
    let texto = nodo.getEntidad().getNombre();
    if (texto.length > 30) {
      texto = texto.slice(0, 29) + "…";
    }
    ctx.save();
    ctx.font = "12px system-ui, sans-serif";
    if (id === this.#idCentral) {
      ctx.font = "bold 13px system-ui, sans-serif";
    }
    ctx.textAlign = "center";
    ctx.lineWidth = 3;
    ctx.strokeStyle = "rgba(16, 20, 31, 0.9)";
    ctx.fillStyle = "#e8ecf4";
    ctx.strokeText(texto, p.x, y);
    ctx.fillText(texto, p.x, y);
    ctx.restore();
  }

  /** En «Por grupos», un círculo de color transparente detrás de cada grupo de 5 o más (como las manchas en 3D). */
  #dibujarManchas() {
    const grupos = this.#idsPorGrupo();
    const ctx = this.#contexto;
    for (let i = 0; i < grupos.length; i++) {
      const puntos = [];
      let cx = 0;
      let cy = 0;
      for (let j = 0; j < grupos[i].ids.length; j++) {
        const posicion = this.#simulacion.getPosicion(grupos[i].ids[j]);
        if (posicion !== null) {
          const p = this.#aPantalla(posicion);
          puntos.push(p);
          cx = cx + p.x;
          cy = cy + p.y;
        }
      }
      if (puntos.length === 0) {
        continue;
      }
      cx = cx / puntos.length;
      cy = cy / puntos.length;
      let suma = 0;
      for (let j = 0; j < puntos.length; j++) {
        suma = suma + Math.sqrt((puntos[j].x - cx) * (puntos[j].x - cx) + (puntos[j].y - cy) * (puntos[j].y - cy));
      }
      ctx.save();
      ctx.globalAlpha = 0.12;
      ctx.fillStyle = PaletaColores.colorPara(grupos[i].numero);
      ctx.beginPath();
      ctx.arc(cx, cy, suma / puntos.length * 1.3 + 24, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  /** @returns {Object[]} [{ numero, ids }] de los grupos con 5 o más entidades (vacío en el modo libre). */
  #idsPorGrupo() {
    const lista = [];
    if (this.#grupos === null) {
      return lista;
    }
    const porNumero = new Map();
    for (const id of this.#grupos.keys()) {
      const numero = this.#grupos.get(id);
      if (!porNumero.has(numero)) {
        porNumero.set(numero, []);
      }
      porNumero.get(numero).push(id);
    }
    for (const numero of porNumero.keys()) {
      if (porNumero.get(numero).length >= EscenaGrafo2D.MIEMBROS_MINIMOS_MANCHA) {
        lista.push({ numero: numero, ids: porNumero.get(numero) });
      }
    }
    return lista;
  }

  #aplicarModo() {
    this.#grupos = null;
    if (this.#modo === ModoDisposicion.POR_GRUPOS) {
      this.#grupos = this.#detector.detectar(this.#subgrafo);
    }
    this.#simulacion.setGrupos(this.#grupos);
  }

  /** Círculo para personas, cuadrado para organizaciones y rombo para obras (no solo el color, RNF-26). */
  static #trazarForma(ctx, tipo, x, y, r) {
    ctx.beginPath();
    if (tipo === TipoEntidad.ORGANIZACION) {
      ctx.rect(x - r * 0.85, y - r * 0.85, r * 1.7, r * 1.7);
    } else if (tipo === TipoEntidad.OBRA_DE_ARTE) {
      ctx.moveTo(x, y - r * 1.15);
      ctx.lineTo(x + r * 1.15, y);
      ctx.lineTo(x, y + r * 1.15);
      ctx.lineTo(x - r * 1.15, y);
      ctx.closePath();
    } else {
      ctx.arc(x, y, r, 0, Math.PI * 2);
    }
  }

  static #colorDe(tipo) {
    if (Object.prototype.hasOwnProperty.call(EscenaGrafo2D.COLORES, tipo)) {
      return EscenaGrafo2D.COLORES[tipo];
    }
    return "#999999";
  }

  static #compararPorRelevancia(a, b) {
    return a.getRelevancia() - b.getRelevancia();
  }

  static #compararNumeros(a, b) {
    return a - b;
  }

  // ───────────── Puntero ─────────────

  /** El nodo (visible) debajo del punto, el más cercano; o null. */
  #nodoEn(x, y) {
    if (this.#subgrafo === null) {
      return null;
    }
    let mejor = null;
    let mejorDistancia = Infinity;
    const nodos = this.#subgrafo.getNodos();
    for (let i = 0; i < nodos.length; i++) {
      const posicion = this.#simulacion.getPosicion(nodos[i].getEntidad().getId());
      if (posicion === null || !this.#seVeNodo(nodos[i])) {
        continue;
      }
      const p = this.#aPantalla(posicion);
      const distancia = Math.sqrt((p.x - x) * (p.x - x) + (p.y - y) * (p.y - y));
      if (distancia <= this.#radio(nodos[i]) + 4 && distancia < mejorDistancia) {
        mejor = nodos[i];
        mejorDistancia = distancia;
      }
    }
    return mejor;
  }

  /** La relación (visible) a menos de 5 píxeles del punto; o null. La curva se mide como 8 tramos rectos. */
  #relacionEn(x, y) {
    if (this.#subgrafo === null) {
      return null;
    }
    const trazos = this.#trazos();
    let mejor = null;
    let mejorDistancia = 5;
    for (let i = 0; i < trazos.length; i++) {
      const t = trazos[i];
      let anterior = t.a;
      for (let k = 1; k <= 8; k++) {
        const u = k / 8;
        const punto = {
          x: (1 - u) * (1 - u) * t.a.x + 2 * (1 - u) * u * t.control.x + u * u * t.b.x,
          y: (1 - u) * (1 - u) * t.a.y + 2 * (1 - u) * u * t.control.y + u * u * t.b.y
        };
        const distancia = EscenaGrafo2D.distanciaASegmento(x, y, anterior.x, anterior.y, punto.x, punto.y);
        if (distancia <= mejorDistancia) {
          mejor = t.relacion;
          mejorDistancia = distancia;
        }
        anterior = punto;
      }
    }
    return mejor;
  }

  #posicionDelPuntero(evento) {
    const rectangulo = this.#lienzo.getBoundingClientRect();
    return { x: evento.clientX - rectangulo.left, y: evento.clientY - rectangulo.top };
  }

  #escucharPuntero() {
    const escena = this;
    this.#lienzo.addEventListener("pointerdown", function (evento) {
      escena.#onPulsar(evento);
    });
    this.#lienzo.addEventListener("pointermove", function (evento) {
      escena.#onMover(evento);
    });
    this.#lienzo.addEventListener("pointerup", function (evento) {
      escena.#onSoltar(evento);
    });
    this.#lienzo.addEventListener("pointerleave", function () {
      escena.#ocultarEtiqueta();
    });
    this.#lienzo.addEventListener("dblclick", function (evento) {
      const p = escena.#posicionDelPuntero(evento);
      const nodo = escena.#nodoEn(p.x, p.y);
      if (nodo !== null) {
        escena.#navegarA(nodo);
      }
    });
    this.#lienzo.addEventListener("wheel", function (evento) {
      evento.preventDefault();
      escena.#onRueda(evento);
    }, { passive: false });
  }

  #onPulsar(evento) {
    const p = this.#posicionDelPuntero(evento);
    this.#pulsacion = {
      x: p.x, y: p.y, nodo: this.#nodoEn(p.x, p.y), movido: false,
      desplazamiento: { x: this.#desplazamiento.x, y: this.#desplazamiento.y }
    };
    this.#lienzo.setPointerCapture(evento.pointerId);
    this.#ocultarEtiqueta();
  }

  #onMover(evento) {
    const p = this.#posicionDelPuntero(evento);
    if (this.#pulsacion === null) {
      this.#mostrarEtiquetaEn(p, evento);
      return;
    }
    const dx = p.x - this.#pulsacion.x;
    const dy = p.y - this.#pulsacion.y;
    if (Math.sqrt(dx * dx + dy * dy) > EscenaGrafo2D.PIXELES_MAXIMOS_CLIC) {
      this.#pulsacion.movido = true;
    }
    if (!this.#pulsacion.movido) {
      return;
    }
    const arrastraUnNodo = this.#pulsacion.nodo !== null &&
      this.#pulsacion.nodo.getEntidad().getId() !== this.#idCentral;
    if (arrastraUnNodo) {
      const enEscena = this.#aEscena(p.x, p.y);
      this.#simulacion.arrastrar(this.#pulsacion.nodo.getEntidad().getId(), enEscena.x, enEscena.y);
    } else {
      this.#vistaMovida = true;
      this.#desplazamiento.x = this.#pulsacion.desplazamiento.x + dx;
      this.#desplazamiento.y = this.#pulsacion.desplazamiento.y + dy;
    }
  }

  #onSoltar(evento) {
    const pulsacion = this.#pulsacion;
    this.#pulsacion = null;
    if (pulsacion === null) {
      return;
    }
    if (pulsacion.nodo !== null) {
      this.#simulacion.soltar(pulsacion.nodo.getEntidad().getId());
    }
    if (pulsacion.movido || this.#controlador === null) {
      return;
    }
    if (pulsacion.nodo !== null) {
      this.#controlador.seleccionarNodo(pulsacion.nodo);
      if (evento.pointerType === "touch") {
        this.#comprobarDobleToque(pulsacion.nodo);
      }
      return;
    }
    const relacion = this.#relacionEn(pulsacion.x, pulsacion.y);
    if (relacion !== null) {
      this.#controlador.seleccionarRelacion(relacion);
    }
  }

  /** La rueda acerca o aleja hacia donde está el puntero. */
  #onRueda(evento) {
    const p = this.#posicionDelPuntero(evento);
    const caja = this.#tamano();
    const nueva = Math.max(0.15, Math.min(6, this.#escala * Math.exp(-evento.deltaY * 0.0015)));
    const mx = p.x - caja.ancho / 2 - this.#desplazamiento.x;
    const my = p.y - caja.alto / 2 - this.#desplazamiento.y;
    this.#desplazamiento.x = this.#desplazamiento.x - mx * (nueva / this.#escala - 1);
    this.#desplazamiento.y = this.#desplazamiento.y - my * (nueva / this.#escala - 1);
    this.#escala = nueva;
    this.#vistaMovida = true;
  }

  /** En pantallas táctiles no siempre llega "dblclick": dos toques seguidos en el mismo nodo navegan a él. */
  #comprobarDobleToque(nodo) {
    const ahora = performance.now();
    const id = nodo.getEntidad().getId();
    if (this.#ultimoToque.id === id && ahora - this.#ultimoToque.momento < EscenaGrafo2D.MILISEGUNDOS_DOBLE_TOQUE) {
      this.#ultimoToque = { id: null, momento: 0 };
      this.#navegarA(nodo);
      return;
    }
    this.#ultimoToque = { id: id, momento: ahora };
  }

  #navegarA(nodo) {
    if (this.#controlador !== null && nodo.getEntidad().getId() !== this.#idCentral) {
      this.#controlador.navegarA(nodo.getEntidad().getId());
    }
  }

  /** La etiqueta flotante: los mismos textos que en 3D (SelectorInteraccion). */
  #mostrarEtiquetaEn(p, evento) {
    let texto = "";
    const nodo = this.#nodoEn(p.x, p.y);
    if (nodo !== null) {
      texto = SelectorInteraccion.textoDeNodo(nodo);
    } else {
      const relacion = this.#relacionEn(p.x, p.y);
      if (relacion !== null) {
        texto = SelectorInteraccion.textoDeRelacion(relacion);
      }
    }
    if (texto === "") {
      this.#ocultarEtiqueta();
      this.#lienzo.style.cursor = "";
      return;
    }
    this.#etiqueta.textContent = texto;
    this.#etiqueta.style.left = (p.x + 14) + "px";
    this.#etiqueta.style.top = (p.y + 14) + "px";
    this.#etiqueta.hidden = false;
    this.#lienzo.style.cursor = "pointer";
    if (evento.buttons !== 0) {
      this.#ocultarEtiqueta();
    }
  }

  #ocultarEtiqueta() {
    if (this.#etiqueta !== null) {
      this.#etiqueta.hidden = true;
    }
  }
}
