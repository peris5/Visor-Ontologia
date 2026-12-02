"""Pruebas de la credibilidad de los datos (E8) en el servidor: de dónde se
lee, cómo se normaliza, la deduplicación, falsoSimulado y el límite de
participantes (§5.4).
"""
import asyncio
from typing import Any

from servidor.datos.repositorio_simulado import RepositorioSimulado
from servidor.logica.configuracion import Configuracion
from servidor.logica.normalizador_credibilidad import NormalizadorCredibilidad
from servidor.simulacion.generador_bd_grande import GeneradorBDGrande
from servidor.tests.utilidades import cargar_configuracion


def nodo(id_nodo: str, etiquetas: list[str], propiedades: dict[str, Any]) -> dict[str, Any]:
    return {"id": id_nodo, "etiquetas": etiquetas, "propiedades": propiedades}


def relacion(id_relacion: str, tipo: str, desde: str, hasta: str, propiedades: dict[str, Any]) -> dict[str, Any]:
    return {"id": id_relacion, "tipo": tipo, "desde": desde, "hasta": hasta, "propiedades": propiedades}


def grafo(nodos: list[dict[str, Any]], relaciones: list[dict[str, Any]]) -> dict[str, Any]:
    return {"jerarquia": {"Mentorship": "Relationship", "Friendship": "Relationship", "Exhibition": "Event",
                          "Creator": "Person"},
            "nodos": nodos, "relaciones": relaciones}


def relaciones_de(datos: dict[str, Any], id_entidad: str, configuracion: Configuracion | None = None) -> list[dict[str, Any]]:
    if configuracion is None:
        configuracion = cargar_configuracion()
    repositorio = RepositorioSimulado(datos, 0, configuracion)
    return asyncio.run(repositorio.obtener_relaciones([id_entidad]))["relaciones"]


def entre(relaciones: list[dict[str, Any]], uno: str, otro: str) -> dict[str, Any]:
    for derivada in relaciones:
        if {derivada["origen"], derivada["destino"]} == {uno, otro}:
            return derivada
    raise AssertionError("no hay relación entre " + uno + " y " + otro)


PERSONAS = [nodo("ana", ["Person", "Creator"], {"name": "Ana"}), nodo("bea", ["Person"], {"name": "Bea"})]


def test_normalizador() -> None:
    normalizador = NormalizadorCredibilidad({})
    assert normalizador.normalizar(0.7) == 0.7
    assert normalizador.normalizar(70) == 0.7
    assert normalizador.normalizar("Alta") == 0.9
    assert normalizador.normalizar(" bája ") == 0.3
    assert normalizador.normalizar("x") is None
    assert normalizador.normalizar(150) is None
    assert normalizador.normalizar(True) is None
    assert NormalizadorCredibilidad({"escala": "unidad"}).normalizar(70) is None
    leida = normalizador.leer({"confidence": "rara", "name": "X"})
    assert leida == {"valor": None, "propiedad": "confidence", "noValida": "rara"}
    assert normalizador.leer({"credibility": 0.4, "confidence": 0.9})["valor"] == 0.4


def test_del_intermediario_y_de_cada_participacion() -> None:
    datos = grafo(PERSONAS + [nodo("m", ["Relationship", "Mentorship"], {"credibility": 0.8})], [
        relacion("r1", "HAS_ROLE_IN", "ana", "m", {"role": "aprendiz", "credibility": 0.5}),
        relacion("r2", "HAS_ROLE_IN", "bea", "m", {"role": "maestra"})])
    derivada = entre(relaciones_de(datos, "ana"), "ana", "bea")
    assert derivada["credibilidad"] == 0.8
    assert derivada["credibilidadOrigen"] == "dato"
    assert derivada["credibilidadPropiedad"] == "credibility"
    assert derivada["credibilidadParticipacion"] == {"ana": 0.5, "bea": None}
    assert "falsoSimulado" not in derivada


def test_de_las_fuentes_la_mayor_y_sin_nada_none() -> None:
    datos = grafo(PERSONAS + [nodo("m", ["Relationship", "Friendship"], {}),
                              nodo("f1", ["ExternalSource"], {"name": "F1", "credibility": "media"}),
                              nodo("f2", ["ExternalSource"], {"name": "F2"}),
                              nodo("sin", ["Relationship", "Friendship"], {})], [
        relacion("r1", "HAS_ROLE_IN", "ana", "m", {}), relacion("r2", "HAS_ROLE_IN", "bea", "m", {}),
        relacion("r3", "HAS_EXTERNAL_SOURCE", "m", "f1", {}),
        relacion("r4", "HAS_EXTERNAL_SOURCE", "m", "f2", {"credibility": 85}),
        relacion("r5", "HAS_ROLE_IN", "ana", "sin", {}), relacion("r6", "HAS_ROLE_IN", "bea", "sin", {})])
    relaciones = relaciones_de(datos, "ana")
    con_fuentes = None
    for derivada in relaciones:
        if derivada["idIntermedio"] == "m":
            con_fuentes = derivada
    assert con_fuentes is not None
    assert con_fuentes["credibilidad"] == 0.85
    assert con_fuentes["credibilidadOrigen"] == "fuente"
    for derivada in relaciones:
        if derivada["idIntermedio"] == "sin":
            assert derivada["credibilidad"] is None
            assert derivada["credibilidadOrigen"] is None


def test_sin_de_fuentes_no_se_mira_en_las_fuentes() -> None:
    datos = grafo(PERSONAS + [nodo("m", ["Relationship", "Friendship"], {}),
                              nodo("f1", ["ExternalSource"], {"name": "F1", "credibility": 0.7})], [
        relacion("r1", "HAS_ROLE_IN", "ana", "m", {}), relacion("r2", "HAS_ROLE_IN", "bea", "m", {}),
        relacion("r3", "HAS_EXTERNAL_SOURCE", "m", "f1", {})])
    configuracion = Configuracion()
    datos_configuracion = dict(cargar_configuracion_en_bruto())
    datos_configuracion["credibilidad"] = dict(datos_configuracion["credibilidad"])
    datos_configuracion["credibilidad"]["deFuentes"] = False
    configuracion.cargar(datos_configuracion)
    configuracion.comprobar()
    assert entre(relaciones_de(datos, "ana", configuracion), "ana", "bea")["credibilidad"] is None


def cargar_configuracion_en_bruto() -> dict[str, Any]:
    import json
    from servidor.tests.utilidades import ARCHIVO_CONFIGURACION
    with open(ARCHIVO_CONFIGURACION, encoding="utf-8") as archivo:
        return json.load(archivo)


def test_reliability_de_las_fuentes_del_intermediario_la_mayor() -> None:
    # Diseño del 02/12: la credibilidad es ExternalSource.reliability. Con dos
    # fuentes, la mayor; las fuentes de las ENTIDADES no cuentan.
    datos = grafo(PERSONAS + [nodo("m", ["Relationship", "Friendship"], {}),
                              nodo("libro", ["ExternalSource", "Book"], {"name": "Libro", "reliability": 0.6}),
                              nodo("web", ["ExternalSource", "Web"], {"name": "Web", "reliability": 0.3}),
                              nodo("catalogo", ["ExternalSource", "Book"], {"name": "Catálogo", "reliability": 0.95})], [
        relacion("r1", "HAS_ROLE_IN", "ana", "m", {}), relacion("r2", "HAS_ROLE_IN", "bea", "m", {}),
        relacion("r3", "HAS_EXTERNAL_SOURCE", "m", "libro", {}),
        relacion("r4", "HAS_EXTERNAL_SOURCE", "m", "web", {}),
        relacion("r5", "HAS_EXTERNAL_SOURCE", "ana", "catalogo", {})])
    derivada = entre(relaciones_de(datos, "ana"), "ana", "bea")
    assert derivada["credibilidad"] == 0.6
    assert derivada["credibilidadOrigen"] == "fuente"
    assert derivada["credibilidadPropiedad"] == "reliability"


def test_sin_fuente_o_sin_reliability_no_hay_credibilidad() -> None:
    # El navegador usará entonces credibilidadPorDefecto (1).
    datos = grafo(PERSONAS + [nodo("m", ["Relationship", "Friendship"], {}),
                              nodo("web", ["ExternalSource", "Web"], {"name": "Web"}),
                              nodo("sin", ["Relationship", "Mentorship"], {})], [
        relacion("r1", "HAS_ROLE_IN", "ana", "m", {}), relacion("r2", "HAS_ROLE_IN", "bea", "m", {}),
        relacion("r3", "HAS_EXTERNAL_SOURCE", "m", "web", {}),
        relacion("r4", "HAS_ROLE_IN", "ana", "sin", {}), relacion("r5", "HAS_ROLE_IN", "bea", "sin", {})])
    for derivada in relaciones_de(datos, "ana"):
        assert derivada["credibilidad"] is None


def test_un_valor_que_no_se_entiende_llega_como_no_valido() -> None:
    datos = grafo(PERSONAS + [nodo("m", ["Relationship", "Friendship"], {"credibility": "quizá"})], [
        relacion("r1", "HAS_ROLE_IN", "ana", "m", {}), relacion("r2", "HAS_ROLE_IN", "bea", "m", {})])
    derivada = entre(relaciones_de(datos, "ana"), "ana", "bea")
    assert derivada["credibilidad"] is None
    assert derivada["credibilidadNoValida"] == "quizá"


def test_relacion_directa_con_credibilidad() -> None:
    datos = grafo(PERSONAS, [relacion("d1", "STUDENT_OF", "ana", "bea", {"credibility": 0.3})])
    derivada = entre(relaciones_de(datos, "ana"), "ana", "bea")
    assert derivada["credibilidad"] == 0.3
    assert derivada["credibilidadOrigen"] == "dato"
    assert derivada["credibilidadParticipacion"] == {}


def test_al_juntar_un_evento_repetido_se_queda_la_mayor() -> None:
    nodos = PERSONAS + [nodo("galeria", ["Organization"], {"name_es": "Galería"}),
                        nodo("e1", ["Event", "Exhibition"], {"credibility": 0.4}),
                        nodo("e2", ["Event", "Exhibition"], {"credibility": 0.8}),
                        nodo("dia", ["Period"], {"startDate": "1920-05-14"})]
    relaciones = []
    for evento in ["e1", "e2"]:
        relaciones.append(relacion(evento + "a", "PARTICIPATES_IN", "ana", evento, {"credibility": 0.5}))
        relaciones.append(relacion(evento + "b", "PARTICIPATES_IN", "bea", evento, {}))
        relaciones.append(relacion(evento + "g", "HOSTED_BY", evento, "galeria", {}))
        relaciones.append(relacion(evento + "p", "OCURRED_DURING", evento, "dia", {}))
    relaciones[0]["propiedades"]["credibility"] = 0.9
    derivada = entre(relaciones_de(grafo(nodos, relaciones), "ana"), "ana", "bea")
    assert derivada["idsIntermediarios"] == ["e1", "e2"]
    assert derivada["credibilidad"] == 0.8
    assert derivada["credibilidadParticipacion"]["ana"] == 0.9


def test_falso_simulado_solo_en_simulada_grande() -> None:
    datos = grafo(PERSONAS + [nodo("m", ["Relationship", "Friendship"], {"credibility": 0.25, "falsoSimulado": True})], [
        relacion("r1", "HAS_ROLE_IN", "ana", "m", {}), relacion("r2", "HAS_ROLE_IN", "bea", "m", {})])
    assert "falsoSimulado" not in entre(relaciones_de(datos, "ana"), "ana", "bea")
    grande = cargar_configuracion()
    grande.cambiar_origen_datos(Configuracion.ORIGEN_SIMULADA_GRANDE)
    assert entre(relaciones_de(datos, "ana", grande), "ana", "bea")["falsoSimulado"] is True


def test_por_encima_del_limite_solo_se_quitan_las_coincidencias() -> None:
    # Una exposición con 201 personas, una obra expuesta y la galería: más de
    # maxParticipantesEvidencia (200). Se quitan las parejas de coincidencia
    # (persona–persona, persona–obra) y quedan las que incluyen el lugar.
    nodos = [nodo("galeria", ["Organization"], {"name_es": "Galería"}), nodo("obra", ["HeritageItem"], {"name_es": "Obra"}),
             nodo("gran", ["Event", "Exhibition"], {})]
    relaciones = [relacion("g", "HOSTED_BY", "gran", "galeria", {}), relacion("o", "EXHIBITED", "gran", "obra", {})]
    for indice in range(201):
        nodos.append(nodo("p" + str(indice), ["Person"], {"name": "P" + str(indice)}))
        relaciones.append(relacion("r" + str(indice), "PARTICIPATES_IN", "p" + str(indice), "gran", {}))
    datos = grafo(nodos, relaciones)
    de_una_persona = relaciones_de(datos, "p0")
    assert len(de_una_persona) == 1
    assert de_una_persona[0]["destino"] == "galeria" or de_una_persona[0]["origen"] == "galeria"
    assert de_una_persona[0]["dibujable"] is False
    assert de_una_persona[0]["participantes"] == 203
    de_la_obra = relaciones_de(datos, "obra")
    assert len(de_la_obra) == 1
    assert de_la_obra[0]["via"]["galeria"] == "HOSTED_BY"
    assert len(relaciones_de(datos, "galeria")) == 202


def test_credibilidad_simulada_con_la_misma_semilla_da_el_mismo_grafo() -> None:
    parametros = {"semilla": 11, "creadores": 120, "personas": 80, "obras": 900, "talleres": 6, "museos": 4, "galerias": 5,
                  "circulos": 3, "empresas": 2, "exposicionesPequenas": 60, "exposicionesMedianas": 10, "salones": 2,
                  "tertulias": 10, "credibilidadSimulada": True}
    primero = GeneradorBDGrande(parametros).generar()
    segundo = GeneradorBDGrande(parametros).generar()
    assert primero == segundo
    falsos = 0
    en_fuentes = 0
    con_credibilidad = 0
    for elemento in primero["nodos"]:
        if elemento["propiedades"].get("falsoSimulado") is True:
            falsos = falsos + 1
        if "ExternalSource" in elemento["etiquetas"]:
            en_fuentes = en_fuentes + 1
        if "ExternalSource" in elemento["etiquetas"] and "reliability" in elemento["propiedades"]:
            con_credibilidad = con_credibilidad + 1
        # Como en el diseño del 02/12, la credibilidad está SOLO en las fuentes.
        assert "credibility" not in elemento["propiedades"]
    assert falsos > 0
    assert en_fuentes > 0
    assert con_credibilidad > 0
    # Sin credibilidad simulada, el resto del grafo es el mismo (la credibilidad
    # usa su propio azar y lo suyo se añade al final).
    parametros["credibilidadSimulada"] = False
    sin = GeneradorBDGrande(parametros).generar()
    assert len(sin["nodos"]) < len(primero["nodos"])
    for indice in range(len(sin["nodos"])):
        elemento = sin["nodos"][indice]
        con = primero["nodos"][indice]
        propiedades = dict(con["propiedades"])
        propiedades.pop("credibility", None)
        assert "credibility" not in elemento["propiedades"]
        assert elemento["id"] == con["id"] and elemento["etiquetas"] == con["etiquetas"]
        assert elemento["propiedades"] == propiedades
