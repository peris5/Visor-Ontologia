import { prueba, comprobar, comprobarIgual } from './miniPruebas.js';
import { SimulacionPlana } from '../src/vista2d/SimulacionPlana.js';
import { EscenaGrafo2D } from '../src/vista2d/EscenaGrafo2D.js';
import { ConmutadorEscenas } from '../src/vista2d/ConmutadorEscenas.js';
import { ModoVista } from '../src/vista2d/ModoVista.js';
import { ModoDisposicion } from '../src/vista3d/ModoDisposicion.js';
import { ControlVista } from '../src/interfaz/ControlVista.js';
import { Persona } from '../src/modelo/Persona.js';
import { ObraDeArte } from '../src/modelo/ObraDeArte.js';
import { TipoRelacion } from '../src/modelo/TipoRelacion.js';
import { Relacion } from '../src/modelo/Relacion.js';
import { NodoRelevante } from '../src/modelo/NodoRelevante.js';
import { Subgrafo } from '../src/modelo/Subgrafo.js';

/*
 * Pruebas de la vista 2D (src/vista2d/): SimulacionPlana, EscenaGrafo2D,
 * ConmutadorEscenas y ControlVista (src/interfaz/).
 */

/**
 * Central C con A (muy unida, 0,9) y B (poco, 0,2), y una obra O de A.
 */
function crearSubgrafo(idCentral) {
  const tipo = new TipoRelacion("t", "T", "#ffffff");
  const otro = new TipoRelacion("u", "U", "#ff0000");
  const central = new Persona({ id: idCentral });
  const subgrafo = new Subgrafo(central, 0.1);
  const entidades = new Map();
  entidades.set(idCentral, central);
  const datos = [["A", Persona, 0.9], ["B", Persona, 0.2], ["O", ObraDeArte, 0.5]];
  for (let i = 0; i < datos.length; i++) {
    const Clase = datos[i][1];
    const entidad = new Clase({ id: datos[i][0] });
    entidades.set(datos[i][0], entidad);
    subgrafo.agregarNodo(new NodoRelevante(entidad, datos[i][2], 1));
  }
  const relaciones = [[idCentral, "A", 0.9, tipo], [idCentral, "B", 0.2, tipo], ["A", "O", 0.5, tipo], ["A", "O", 0.5, otro]];
  for (let i = 0; i < relaciones.length; i++) {
    const fila = relaciones[i];
    subgrafo.agregarRelacion(new Relacion("r" + i, entidades.get(fila[0]), entidades.get(fila[1]), fila[3], fila[2]));
  }
  return subgrafo;
}

function simular(simulacion, pasos) {
  for (let i = 0; i < pasos; i++) {
    simulacion.paso();
  }
}

function distancia(p, q) {
  return Math.sqrt((p.x - q.x) * (p.x - q.x) + (p.y - q.y) * (p.y - q.y));
}

prueba("SimulacionPlana: la central se queda en el origen y la simulación se para", function () {
  const simulacion = new SimulacionPlana();
  simulacion.iniciar(crearSubgrafo("C"), null);
  comprobar(simulacion.estaActiva(), "al empezar está activa");
  simular(simulacion, 2000);
  comprobar(!simulacion.estaActiva(), "al final se para");
  const central = simulacion.getPosicion("C");
  comprobarIgual(central.x + "," + central.y, "0,0", "la central, en el origen");
  comprobarIgual(simulacion.getPosicion("X"), null, "un id que no está");
});

prueba("SimulacionPlana: es determinista y la pareja que más transmite queda más cerca", function () {
  const una = new SimulacionPlana();
  const otra = new SimulacionPlana();
  una.iniciar(crearSubgrafo("C"), null);
  otra.iniciar(crearSubgrafo("C"), null);
  simular(una, 600);
  simular(otra, 600);
  comprobarIgual(JSON.stringify(una.getPosicion("A")), JSON.stringify(otra.getPosicion("A")), "las dos, igual");
  const origen = { x: 0, y: 0 };
  comprobar(distancia(una.getPosicion("A"), origen) < distancia(una.getPosicion("B"), origen),
    "A (0,9) más cerca de la central que B (0,2)");
});

/** ¿Está p a la distancia de su relevancia s (con la fórmula de la simulación)? */
function aSuDistancia(simulacion, p, s) {
  return Math.abs(distancia(p, { x: 0, y: 0 }) - simulacion.distanciaSegunRelevancia(s)) < 1e-6;
}

prueba("SimulacionPlana: la distancia a la central es la de la relevancia, como en 3D, también por grupos", function () {
  const simulacion = new SimulacionPlana();
  comprobarIgual(simulacion.distanciaSegunRelevancia(1), 60, "S = 1, lo más cerca");
  comprobarIgual(simulacion.distanciaSegunRelevancia(0), 460, "S = 0, lo más lejos");
  simulacion.iniciar(crearSubgrafo("C"), null);
  const relevancias = { A: 0.9, B: 0.2, O: 0.5 };
  for (const id in relevancias) {
    comprobar(aSuDistancia(simulacion, simulacion.getPosicion(id), relevancias[id]), id + " al empezar");
  }
  simular(simulacion, 300);
  for (const id in relevancias) {
    comprobar(aSuDistancia(simulacion, simulacion.getPosicion(id), relevancias[id]), id + " con las fuerzas");
  }
  const grupos = new Map();
  grupos.set("A", 0);
  grupos.set("B", 0);
  grupos.set("O", 1);
  simulacion.setGrupos(grupos);
  simular(simulacion, 300);
  for (const id in relevancias) {
    comprobar(aSuDistancia(simulacion, simulacion.getPosicion(id), relevancias[id]), id + " por grupos");
  }
});

prueba("SimulacionPlana: al cambiar de subgrafo, lo que ya estaba conserva su dirección respecto a la nueva central", function () {
  const simulacion = new SimulacionPlana();
  const previas = new Map();
  previas.set("C", { x: 100, y: 50 });
  previas.set("A", { x: 130, y: 90 });
  simulacion.iniciar(crearSubgrafo("C"), previas);
  // Trasladado, (30, 40): misma dirección, (0,6; 0,8), a la distancia de S = 0,9 (100 px).
  const a = simulacion.getPosicion("A");
  comprobar(Math.abs(a.x - 60) < 1e-9 && Math.abs(a.y - 80) < 1e-9, "trasladado y a su distancia: " + JSON.stringify(a));
  comprobarIgual(JSON.stringify(simulacion.getPosicion("C")), JSON.stringify({ x: 0, y: 0 }), "la central, al origen");
});

prueba("SimulacionPlana: arrastrar un nodo lo gira hasta el puntero sin cambiar su distancia; la central no se arrastra", function () {
  const simulacion = new SimulacionPlana();
  simulacion.iniciar(crearSubgrafo("C"), null);
  simular(simulacion, 2000);
  simulacion.arrastrar("B", 300, -400);
  comprobar(simulacion.estaActiva(), "se reactiva");
  simular(simulacion, 5);
  const b = simulacion.getPosicion("B");
  // Dirección del puntero, (0,6; −0,8), a la distancia de S = 0,2 (380 px).
  comprobar(Math.abs(b.x - 228) < 1e-9 && Math.abs(b.y + 304) < 1e-9, "quieto en la dirección del puntero: " + JSON.stringify(b));
  simulacion.soltar("B");
  simular(simulacion, 5);
  comprobar(aSuDistancia(simulacion, simulacion.getPosicion("B"), 0.2), "al soltarlo sigue a su distancia");
  simulacion.arrastrar("C", 50, 50);
  comprobarIgual(JSON.stringify(simulacion.getPosicion("C")), JSON.stringify({ x: 0, y: 0 }), "la central no");
});

prueba("EscenaGrafo2D: distancia de un punto a un segmento", function () {
  comprobarIgual(EscenaGrafo2D.distanciaASegmento(5, 3, 0, 0, 10, 0), 3, "encima del segmento");
  comprobarIgual(EscenaGrafo2D.distanciaASegmento(13, 4, 0, 0, 10, 0), 5, "más allá del extremo");
  comprobarIgual(EscenaGrafo2D.distanciaASegmento(3, 4, 0, 0, 0, 0), 5, "segmento de longitud 0");
});

prueba("EscenaGrafo2D: dibuja un subgrafo, cuenta las relaciones que se ven y aplica el filtro", function () {
  const contenedor = document.createElement("div");
  contenedor.style.cssText = "position:absolute;left:-2000px;width:400px;height:300px";
  document.body.appendChild(contenedor);
  const escena = new EscenaGrafo2D();
  escena.inicializar(contenedor, null);
  comprobar(contenedor.querySelector("canvas") !== null, "crea el lienzo");
  escena.mostrarSubgrafo(crearSubgrafo("C"));
  let total = 0;
  for (const cantidad of escena.getRelacionesVisiblesPorTipo().values()) {
    total = total + cantidad;
  }
  comprobarIgual(total, 4, "las cuatro relaciones");
  escena.aplicarFiltro({
    esVisibleNodo: function () {
      return true;
    },
    esVisibleRelacion: function (relacion) {
      return relacion.getTipo().getId() !== "u";
    }
  });
  comprobarIgual(escena.getRelacionesVisiblesPorTipo().size, 1, "sin las del tipo oculto");
  escena.setModoDisposicion(ModoDisposicion.POR_GRUPOS);
  comprobarIgual(escena.getModoDisposicion(), ModoDisposicion.POR_GRUPOS, "modo");
  comprobarIgual(escena.getNumeroGrupos(), 0, "ningún grupo de 5 o más");
  escena.pausar();
  document.body.removeChild(contenedor);
});

/** Doble de una escena: apunta lo que se le pide. */
function escenaFalsa() {
  return {
    llamadas: [],
    pausar: function () {
      this.llamadas.push("pausar");
    },
    reanudar: function () {
      this.llamadas.push("reanudar");
    },
    mostrarSubgrafo: function (subgrafo) {
      this.llamadas.push("mostrar " + subgrafo.getEntidadCentral().getId());
    },
    aplicarFiltro: function () {
      this.llamadas.push("filtro");
    },
    resaltarNodo: function (id) {
      this.llamadas.push("nodo " + id);
    },
    resaltarRelacion: function (id) {
      this.llamadas.push("relacion " + id);
    },
    setModoDisposicion: function (modo) {
      this.llamadas.push("modo " + modo);
    },
    restablecerCamara: function () {
      this.llamadas.push("camara");
    },
    estaEstabilizado: function () {
      return true;
    },
    getNumeroGrupos: function () {
      return 0;
    },
    getRelacionesVisiblesPorTipo: function () {
      return new Map();
    }
  };
}

prueba("ConmutadorEscenas: solo se ve (y dibuja) la vista elegida, y la nueva muestra lo mismo que la anterior", function () {
  const tres = escenaFalsa();
  const dos = escenaFalsa();
  const contenedorTres = { hidden: false };
  const contenedorDos = { hidden: false };
  const conmutador = new ConmutadorEscenas(tres, contenedorTres, dos, contenedorDos, ModoVista.TRES_D);
  comprobarIgual(conmutador.getVista(), ModoVista.TRES_D, "empieza en 3D");
  comprobarIgual(contenedorDos.hidden + "," + contenedorTres.hidden, "true,false", "solo se ve la 3D");
  comprobarIgual(dos.llamadas.join("|"), "pausar", "la 2D, parada");

  conmutador.mostrarSubgrafo(crearSubgrafo("C"));
  conmutador.aplicarFiltro({});
  conmutador.setModoDisposicion(ModoDisposicion.POR_GRUPOS);
  conmutador.resaltarRelacion("r2");
  comprobarIgual(dos.llamadas.join("|"), "pausar", "a la 2D no le llega nada mientras no se ve");

  dos.llamadas = [];
  tres.llamadas = [];
  conmutador.setVista(ModoVista.DOS_D);
  comprobarIgual(contenedorDos.hidden + "," + contenedorTres.hidden, "false,true", "ahora solo se ve la 2D");
  comprobarIgual(tres.llamadas.join("|"), "pausar", "la 3D se para");
  comprobarIgual(dos.llamadas.join("|"), "reanudar|modo POR_GRUPOS|mostrar C|filtro|relacion r2",
    "la 2D recibe el modo, el subgrafo, el filtro y lo resaltado");

  dos.llamadas = [];
  conmutador.setVista(ModoVista.DOS_D);
  comprobarIgual(dos.llamadas.length, 0, "elegir la misma no hace nada");
  conmutador.restablecerCamara();
  comprobarIgual(dos.llamadas.join("|"), "camara", "pasa las llamadas a la que se ve");
  comprobarIgual(conmutador.getModoDisposicion(), ModoDisposicion.POR_GRUPOS, "se acuerda del modo");

  let error = "";
  try {
    conmutador.setVista("4D");
  } catch (e) {
    error = e.message;
  }
  comprobar(error.indexOf("4D") >= 0, "una vista desconocida da error: " + error);
});

prueba("ControlVista: marca la vista elegida y avisa al controlador", function () {
  const elegidas = [];
  const controlador = {
    cambiarVista: function (vista) {
      elegidas.push(vista);
    }
  };
  const control = new ControlVista(controlador);
  const padre = document.createElement("div");
  control.montar(padre);
  const botones = padre.querySelectorAll("button");
  comprobarIgual(botones.length, 2, "3D y 2D");
  comprobarIgual(botones[0].getAttribute("aria-pressed"), "true", "al empezar, 3D");
  botones[1].click();
  comprobarIgual(elegidas.join(","), "2D", "avisa al controlador");
  comprobarIgual(botones[1].getAttribute("aria-pressed") + "," + botones[0].getAttribute("aria-pressed"), "true,false",
    "marca la 2D");
  control.setVista(ModoVista.TRES_D);
  comprobarIgual(control.getVista(), ModoVista.TRES_D, "setVista no avisa");
  comprobarIgual(elegidas.length, 1, "sigue habiendo un aviso");
});
