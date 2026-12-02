import { prueba, comprobar, comprobarIgual } from './miniPruebas.js';
import { PropiedadesRelevancia } from '../src/laboratorio/PropiedadesRelevancia.js';
import { configuracionEscenario, configuracionV3 } from './escenarioPrototipo.js';
import { CONFIGURACION_RELEVANCIA } from './utilidadesPruebas.js';

/*
 * Las propiedades P0–P23 de la relevancia, las mismas que comprueba
 * propiedades() de docs/prototipo_relevancia_v5.mjs. Están en
 * src/laboratorio/PropiedadesRelevancia.js (las usa también el laboratorio).
 */

/** La lista de propiedades como un mapa clave → { ok, detalle }. */
function porClave(lista) {
  const mapa = new Map();
  for (let i = 0; i < lista.length; i++) {
    mapa.set(lista[i].clave, lista[i]);
  }
  return mapa;
}

const CON_LA_V5 = new PropiedadesRelevancia(configuracionEscenario(), true).comprobar();
for (let i = 0; i < CON_LA_V5.length; i++) {
  const propiedad = CON_LA_V5[i];
  prueba("Propiedades: " + propiedad.clave + ", " + propiedad.nombre, function () {
    comprobar(propiedad.ok, propiedad.detalle);
  });
}

prueba("Propiedades: son 24 y se cumplen también con los valores de public/relevancia.json", function () {
  comprobarIgual(CON_LA_V5.length, 24, "P0 a P23");
  const lista = new PropiedadesRelevancia(CONFIGURACION_RELEVANCIA, true).comprobar();
  for (let i = 0; i < lista.length; i++) {
    comprobar(lista[i].ok, lista[i].clave + ": " + lista[i].detalle);
  }
});

prueba("Propiedades: P4 da lo del prototipo v5.1 (su escenario usa un Event en lugar de Work)", function () {
  comprobarIgual(porClave(CON_LA_V5).get("P4").detalle, "10 exposiciones 0.627 · 4 tipos 0.939", "P4");
});

prueba("Propiedades: los números de P11 a P16 son los del prototipo", function () {
  const mapa = porClave(CON_LA_V5);
  comprobarIgual(mapa.get("P11").detalle, "Paseo con 400 coexpositores 0.32 · sin ellos 0.32", "P11");
  comprobarIgual(mapa.get("P12").detalle, "200 obras propias: maestro sí, alumnas 12/12", "P12");
  comprobarIgual(mapa.get("P13").detalle, "certeza Huerta–Marina 0.08 · Huerta–Galería 1.00", "P13");
  comprobarIgual(mapa.get("P14").detalle, "exponer juntas 0.14 y 0.14 · mentoría 0.95 y 0.95", "P14");
  comprobarIgual(mapa.get("P15").detalle, "una vez 0.140 · duplicado 0.140 · otro día 0.200", "P15");
  comprobarIgual(mapa.get("P16").detalle, "2 registrados: fuerza 0.140, certeza 0.080 · 100 registrados: fuerza 0.014",
    "P16");
});

prueba("Propiedades: todas se siguen cumpliendo con λ ∈ {0,3; 0,5; 0,7} y δ ∈ {0,4; 0,5; 0,7; 0,9}", function () {
  const resultado = new PropiedadesRelevancia(configuracionEscenario(), true).robustez();
  comprobarIgual(resultado.combinaciones, 12, "combinaciones");
  for (let i = 0; i < resultado.fallos.length; i++) {
    const fallo = resultado.fallos[i];
    comprobar(false, fallo.clave + " falla con λ = " + fallo.lambda + " y δ = " + fallo.delta + ": " + fallo.detalle);
  }
});

prueba("Propiedades: con los cambios de la v4 apagados, P0–P10 pasan y P11–P16 fallan (como en la v3)", function () {
  const mapa = porClave(new PropiedadesRelevancia(configuracionV3(), false).comprobar());
  for (let i = 0; i <= 16; i++) {
    const propiedad = mapa.get("P" + i);
    comprobarIgual(propiedad.ok, i <= 10, "P" + i + " (" + propiedad.detalle + ")");
  }
  comprobarIgual(mapa.get("P11").detalle, "Paseo con 400 coexpositores 0.22 · sin ellos 0.32", "P11 baja, como en la v3");
});

prueba("Propiedades: los números de P17 a P23 son los del prototipo v5", function () {
  const mapa = porClave(CON_LA_V5);
  comprobarIgual(mapa.get("P17").detalle, "Joaquín 0.950 y 0.950 · Paseo 0.532 y 0.532 (mentoría: 0.950 y 0.532)", "P17");
  comprobarIgual(mapa.get("P18").detalle, "de 200 obras con S = 1 entran 50; de las 50 más documentadas, 50", "P18");
  comprobarIgual(mapa.get("P19").detalle, "diferencia máxima 0.0e+0", "P19");
  comprobarIgual(mapa.get("P20").detalle, "κ = 1 / 0,6 / 0,3 → Joaquín 0.950 / 0.570 / 0.285 · Paseo 0.532 / 0.319 / " +
    "0.160 · opacidad de Joaquín con κ 0,3: 0.475", "P20");
  comprobarIgual(mapa.get("P21").detalle, "amistad 0.500 · amistad + mentoría κ 0,3 0.642 · amistad + mentoría segura 0.975",
    "P21");
  comprobar(mapa.get("P22").detalle.indexOf("ninguno baja") > 0, "P22: " + mapa.get("P22").detalle);
  comprobarIgual(mapa.get("P23").detalle, "registro de 0,8 solo 0.112 · con otro de 0,4 0.112 (en otro orden 0.112)", "P23");
});
