"""ConstructorGrafo: un grafo con la forma de Neo4j, nodo a nodo."""
from typing import Any


class ConstructorGrafo:
    """Va añadiendo nodos y relaciones con la misma forma que los datos de
    ejemplo (y que el diseño de REFRACTS del 02/12/2026): las entidades se unen
    a través de nodos Relationship y Event, con su Period (OCURRED_DURING,
    con startDate y endDate) y su lugar (HOSTED_BY).

    Los nodos Period se comparten: uno por cada par de años y uno por cada
    fecha exacta (la de los eventos registrados dos veces).
    """

    def __init__(self) -> None:
        self.__nodos: list[dict[str, Any]] = []
        self.__relaciones: list[dict[str, Any]] = []
        self.__periodos: dict[str, str] = {}
        self.__por_id: dict[str, dict[str, Any]] = {}

    def get_nodos(self) -> list[dict[str, Any]]:
        """Los nodos añadidos."""
        return self.__nodos

    def get_relaciones(self) -> list[dict[str, Any]]:
        """Las relaciones añadidas."""
        return self.__relaciones

    def nodo(self, id_nodo: str, etiquetas: list[str], propiedades: dict[str, Any]) -> str:
        """Añade un nodo y devuelve su id."""
        nodo = {"id": id_nodo, "etiquetas": etiquetas, "propiedades": propiedades}
        self.__nodos.append(nodo)
        self.__por_id[id_nodo] = nodo
        return id_nodo

    def propiedades_de(self, id_nodo: str) -> dict[str, Any]:
        """Las propiedades de un nodo ya añadido (se pueden cambiar)."""
        return self.__por_id[id_nodo]["propiedades"]

    def etiquetas_de(self, id_nodo: str) -> list[str]:
        """Las etiquetas de un nodo ya añadido (se pueden cambiar)."""
        return self.__por_id[id_nodo]["etiquetas"]

    def relacion(self, tipo: str, desde: str, hasta: str, propiedades: dict[str, Any]) -> None:
        """Añade una relación entre dos nodos."""
        self.__relaciones.append({"id": "r" + str(len(self.__relaciones) + 1), "tipo": tipo, "desde": desde,
                                  "hasta": hasta, "propiedades": propiedades})

    def intermediario(self, etiquetas: list[str], participantes: list[tuple[str, str]],
                      anios: tuple[int, int] | None, organizacion: str | None, fecha: str | None) -> str:
        """Un nodo Relationship o Event con sus personas (id, rol), su periodo
        (OCURRED_DURING) y la organización que lo acogió (HOSTED_BY). Con una
        fecha exacta (AAAA-MM-DD), el periodo empieza y acaba ese día. Devuelve
        su id. Los nombres son códigos: los eventos llevan su propio id.
        """
        id_nodo = "I" + str(len(self.__nodos) + 1).rjust(6, "0")
        tipo_de_union = "HAS_ROLE_IN"
        propiedades: dict[str, Any] = {}
        if etiquetas[0] == "Event":
            tipo_de_union = "PARTICIPATES_IN"
            propiedades = {"name_es": id_nodo}
        self.nodo(id_nodo, etiquetas, propiedades)
        for participante in participantes:
            self.relacion(tipo_de_union, participante[0], id_nodo, {"role": participante[1]})
        if fecha is not None and len(fecha) >= 10:
            self.relacion("OCURRED_DURING", id_nodo, self.__periodo(fecha, fecha), {})
        elif anios is not None:
            self.relacion("OCURRED_DURING", id_nodo, self.__periodo(str(anios[0]), str(anios[1])), {})
        if organizacion is not None:
            self.relacion("HOSTED_BY", id_nodo, organizacion, {})
        return id_nodo

    def __periodo(self, inicio: str, fin: str) -> str:
        """(Privado) El nodo Period de esas fechas (se crea la primera vez)."""
        clave = inicio + "_" + fin
        if clave not in self.__periodos:
            self.__periodos[clave] = self.nodo("T" + clave, ["Period"], {"startDate": inicio, "endDate": fin,
                                                                        "description": ""})
        return self.__periodos[clave]
