import { prueba, comprobar, comprobarIgual } from './miniPruebas.js';
import { NormalizadorCredibilidad } from '../src/logica/NormalizadorCredibilidad.js';
import { EscenariosPrueba } from '../src/laboratorio/EscenariosPrueba.js';
import { RepositorioVecindario } from '../src/datos/RepositorioVecindario.js';
import { ConstructorSubgrafo } from '../src/logica/ConstructorSubgrafo.js';
import { PanelInformacion } from '../src/interfaz/PanelInformacion.js';

/*
 * Pruebas de la credibilidad de los datos (E8): NormalizadorCredibilidad,
 * el producto de las credibilidades de una prueba, los textos y el ejemplo
 * de Ana con la mentoría poco creíble (κ = 0,3).
 */

function configuracion() {
  return EscenariosPrueba.conTiempoNeutro(EscenariosPrueba.configuracionPrototipo());
}

function cerca(valor, esperado, mensaje) {
  comprobar(Math.abs(valor - esperado) <= 0.005, mensaje + ": " + valor.toFixed(3) + " en lugar de " + esperado);
}

prueba("NormalizadorCredibilidad: 0,7 → 0,7; 70 → 0,7; «Alta» → 0,9; «x» → null", function () {
  const normalizador = new NormalizadorCredibilidad();
  comprobarIgual(normalizador.normalizar(0.7), 0.7, "un número entre 0 y 1, tal cual");
  comprobarIgual(normalizador.normalizar(70), 0.7, "hasta 100, entre 100");
  comprobarIgual(normalizador.normalizar("Alta"), 0.9, "un texto de valoresTexto");
  comprobarIgual(normalizador.normalizar(" MEDIA "), 0.6, "sin mayúsculas ni espacios");
  comprobarIgual(normalizador.normalizar("x"), null, "un texto que no se conoce");
  comprobarIgual(normalizador.normalizar(150), null, "más de 100");
  comprobarIgual(normalizador.normalizar(-0.2), null, "negativo");
  comprobarIgual(normalizador.normalizar(null), null, "nada");
  comprobarIgual(new NormalizadorCredibilidad({ escala: "unidad" }).normalizar(70), null, "sin escala automática");
  comprobarIgual(new NormalizadorCredibilidad({ valoresTexto: { dudosa: 0.2 } }).normalizar("Dudosa"), 0.2,
    "otros valoresTexto");
});

prueba("Credibilidad: la de una prueba es el producto de la del evento y las de las dos participaciones", function () {
  const entidades = { ana: ["Creator", "Ana"], bea: ["Creator", "Bea"], galeria: ["Organization", "Galería"] };
  const intermediarios = [{ id: "m1", tipo: "Mentorship", credibilidad: 0.8, participantes: [
    { id: "ana", via: "HAS_ROLE_IN", rol: "aprendiz", credibilidad: 0.5 },
    { id: "bea", via: "HAS_ROLE_IN", rol: "maestro", credibilidad: 0.9 }] }];
  const datos = EscenariosPrueba.derivarDatos(entidades, intermediarios, true);
  const cache = new RepositorioVecindario(datos, EscenariosPrueba.contexto());
  const calculador = EscenariosPrueba.piezas(configuracion()).calculador;
  const relacion = cache.relacionesDe("ana")[0];
  cerca(calculador.credibilidadDe(relacion), 0.8 * 0.5 * 0.9, "0,8 × 0,5 × 0,9");
  const evidencia = calculador.calcularDesde(cache.entidad("ana"), cache.relacionesDe("ana")).get("bea");
  cerca(evidencia.getFuerza(), 0.95 * 0.36, "F = r · κ");
  cerca(evidencia.getFuerzaSinCredibilidad(), 0.95, "F° = r");
  comprobarIgual(evidencia.getCerteza(), 1, "la certeza no cambia");
  const sinCredibilidad = configuracion();
  sinCredibilidad.usarCredibilidad = false;
  comprobarIgual(EscenariosPrueba.piezas(sinCredibilidad).calculador.credibilidadDe(relacion), 1,
    "con usarCredibilidad = false, κ = 1");
});

prueba("Credibilidad: sin ningún dato de credibilidad se usa credibilidadPorDefecto", function () {
  const datos = EscenariosPrueba.construirDatos(EscenariosPrueba.ana());
  const cache = new RepositorioVecindario(datos, EscenariosPrueba.contexto());
  const conDefecto = configuracion();
  conDefecto.credibilidadPorDefecto = 0.5;
  const calculador = EscenariosPrueba.piezas(conDefecto).calculador;
  comprobarIgual(calculador.credibilidadDe(cache.relacionesDe("ana")[0]), 0.5, "la de por defecto");
});

prueba("Credibilidad: Ana con la mentoría de κ = 0,3 (Joaquín y Paseo, como el prototipo)", async function () {
  const escenario = EscenariosPrueba.ana(0.3);
  const resultados = EscenariosPrueba.calcular(escenario, configuracion());
  const joaquin = resultados.get("joaquin");
  cerca(joaquin.getRelevancia(), 0.285, "Joaquín S");
  cerca(joaquin.getFuerza(), 0.285, "Joaquín R");
  cerca(joaquin.getCerteza(), 1, "Joaquín C");
  cerca(joaquin.getCredibilidad(), 0.3, "Joaquín K");
  cerca(joaquin.getOpacidad(0.25), 0.475, "opacidad de Joaquín");
  const paseo = resultados.get("paseo");
  cerca(paseo.getRelevancia(), 0.160, "Paseo S");
  cerca(paseo.getFuerza(), 0.228, "Paseo R");
  cerca(paseo.getCerteza(), 0.7, "Paseo C");
  cerca(paseo.getCredibilidad(), 0.3, "Paseo K");
  const sinTocar = EscenariosPrueba.calcular(EscenariosPrueba.ana(), configuracion());
  for (const [id, resultado] of sinTocar) {
    if (id !== "joaquin" && id !== "paseo") {
      cerca(resultados.get(id).getRelevancia(), resultado.getRelevancia(), id + " igual que en la v4");
    }
  }
  const cache = EscenariosPrueba.cache(escenario);
  const piezas = EscenariosPrueba.piezas(configuracion());
  const subgrafo = await new ConstructorSubgrafo(cache, piezas.estrategia, piezas.calculador, 0.3, 150, true,
    piezas.seleccionador).construir("ana");
  comprobar(!subgrafo.contieneEntidad("joaquin") && !subgrafo.contieneEntidad("paseo"), "con umbral 0,3 no entran");
  const conMenos = await new ConstructorSubgrafo(cache, piezas.estrategia, piezas.calculador, 0.15, 150, true,
    piezas.seleccionador).construir("ana");
  comprobar(conMenos.contieneEntidad("joaquin") && conMenos.contieneEntidad("paseo"), "con umbral 0,15 vuelven");
});

prueba("Credibilidad: la explicación dice «credibilidad 0,30» y el panel, la de lo que lo une", async function () {
  const escenario = EscenariosPrueba.ana(0.3);
  const resultados = EscenariosPrueba.calcular(escenario, configuracion());
  comprobarIgual(resultados.get("joaquin").getTextoExplicacion(), "Mentoría (su maestro; credibilidad 0,30)",
    "explicación");
  comprobarIgual(EscenariosPrueba.calcular(EscenariosPrueba.ana(), configuracion()).get("joaquin").getTextoExplicacion(),
    "Mentoría (su maestro)", "sin credibilidad no se dice nada");
  const cache = EscenariosPrueba.cache(escenario);
  const piezas = EscenariosPrueba.piezas(configuracion());
  const subgrafo = await new ConstructorSubgrafo(cache, piezas.estrategia, piezas.calculador, 0, 150, true,
    piezas.seleccionador).construir("ana");
  const panel = new PanelInformacion(null, EscenariosPrueba.contexto());
  const padre = document.createElement("div");
  panel.montar(padre);
  const nodo = subgrafo.getNodo("joaquin");
  panel.mostrarEntidad(nodo.getEntidad(), nodo, subgrafo);
  comprobar(padre.textContent.includes("Credibilidad de lo que lo une") && padre.textContent.includes("0,30"),
    "el panel lo dice");
  const huerta = subgrafo.getNodo("huerta");
  panel.mostrarEntidad(huerta.getEntidad(), huerta, subgrafo);
  comprobar(!padre.textContent.includes("Credibilidad de lo que lo une"), "si todo es creíble, no");
});
