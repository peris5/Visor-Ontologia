/**
 * Cómo se dibuja el grafo:
 *
 *  - TRES_D: la escena 3D (EscenaGrafo), que se puede girar.
 *  - DOS_D:  un plano (EscenaGrafo2D), más fácil de leer y en el que se
 *            pueden arrastrar los nodos.
 *
 * Las dos dibujan el MISMO subgrafo (la relevancia no cambia): solo cambia
 * el dibujo. Object.freeze impide añadir o cambiar valores después.
 */
export const ModoVista = Object.freeze({
  TRES_D: "3D",
  DOS_D: "2D"
});
