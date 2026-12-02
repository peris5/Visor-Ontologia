"""SimuladorCredibilidad: credibilidades y registros falsos en la BD simulada grande."""
import random
from typing import Any

from servidor.simulacion.constructor_grafo import ConstructorGrafo


class SimuladorCredibilidad:
    """Añade CREDIBILIDAD (E8) a los datos simulados grandes y mete registros
    FALSOS, para que el laboratorio compruebe si la relevancia los filtra.
    Sigue docs/simulacion/credibilidad_bd.mjs. Los supuestos son inventados:

     - Cada registro (cada intermediario) viene de una FUENTE, y su
       credibilidad es la de la fuente: catálogo 0,95; archivo 0,85; prensa
       0,7; testimonio 0,5; anécdota 0,25. De qué fuentes sale cada tipo lo
       dicen las MEZCLAS (las obras, casi siempre de un catálogo; las
       amistades, de testimonios y anécdotas).
     - Como en el diseño de REFRACTS del 02/12/2026, la credibilidad está
       SOLO en las fuentes: cada intermediario tiene una ExternalSource
       (HAS_EXTERNAL_SOURCE) con la propiedad reliability. Las fuentes se
       reutilizan, como en la realidad (un mismo libro es fuente de muchos
       datos): hay FUENTES_POR_CLASE de cada clase.
     - La credibilidad está bien calibrada: de los registros con κ = 0,25,
       uno de cada cuatro es cierto. Por eso, por cada registro cierto de una
       fuente con credibilidad κ se añaden (1 − κ)/κ registros FALSOS de esa
       misma fuente, en mentorías, amistades y atribuciones de obras.
     - Los falsos se parecen a los ciertos: las mentorías y las atribuciones
       falsas prefieren a los artistas famosos (el «fue alumno de Sorolla» de
       las anécdotas), con edades y fechas posibles. Llevan la propiedad
       falsoSimulado = true, que solo usa el laboratorio.

    Usa su propio generador de números al azar: el resto de la BD sale igual
    con credibilidad simulada que sin ella.
    """

    FUENTES = {"catalogo": 0.95, "archivo": 0.85, "prensa": 0.7, "testimonio": 0.5, "anecdota": 0.25}
    MEZCLAS = {
        "Creation": {"catalogo": 0.70, "archivo": 0.20, "prensa": 0.07, "anecdota": 0.03},
        "Mentorship": {"archivo": 0.40, "prensa": 0.25, "testimonio": 0.20, "anecdota": 0.15},
        "Friendship": {"prensa": 0.25, "testimonio": 0.40, "anecdota": 0.35},
        "Marriage": {"archivo": 0.80, "prensa": 0.15, "testimonio": 0.05},
        "Filiation": {"archivo": 0.80, "prensa": 0.15, "testimonio": 0.05},
        "Collaboration": {"archivo": 0.60, "prensa": 0.30, "testimonio": 0.10},
        "Employement": {"archivo": 0.60, "prensa": 0.30, "testimonio": 0.10},
        "Founding": {"archivo": 0.60, "prensa": 0.30, "testimonio": 0.10},
        "Exhibition": {"catalogo": 0.60, "prensa": 0.30, "testimonio": 0.10},
        "Event": {"prensa": 0.40, "testimonio": 0.35, "anecdota": 0.25},
        "Wedding": {"prensa": 0.40, "testimonio": 0.35, "anecdota": 0.25},
    }
    TIPOS_CON_FALSOS = ["Mentorship", "Friendship", "Creation"]
    PROPIEDAD = "reliability"
    # La subclase de ExternalSource de cada clase de fuente (Book, API, Web).
    ETIQUETA_DE_FUENTE = {"catalogo": "Book", "archivo": "API", "prensa": "Web", "testimonio": "Book",
                          "anecdota": "Web"}
    FUENTES_POR_CLASE = 25
    DESFASE_SEMILLA = 1000

    def __init__(self, grafo: ConstructorGrafo, semilla: int, creadores: list[str], nacimiento: dict[str, int],
                 fama: dict[str, float], obras: dict[str, dict[str, Any]]) -> None:
        """obras: id → {"autor", "anio" (o None)}."""
        self.__grafo = grafo
        self.__azar = random.Random(semilla + SimuladorCredibilidad.DESFASE_SEMILLA)
        self.__creadores = creadores
        self.__nacimiento = nacimiento
        self.__fama = fama
        self.__obras = obras
        self.__ids_obras = list(obras)
        # Las fuentes de cada clase, creadas la primera vez que hacen falta.
        self.__fuentes: dict[str, list[str]] = {}
        self.__por_anio: dict[int, list[str]] = {}
        for creador in creadores:
            if nacimiento[creador] not in self.__por_anio:
                self.__por_anio[nacimiento[creador]] = []
            self.__por_anio[nacimiento[creador]].append(creador)

    def aplicar(self) -> dict[str, Any]:
        """Pone las credibilidades y añade los falsos. Devuelve cuántos
        registros ciertos hay de cada tipo y fuente y cuántos falsos se han
        añadido de cada tipo.
        """
        ciertos = self.__credibilidad_de_los_ciertos()
        falsos: dict[str, int] = {}
        numero = 0
        for tipo in SimuladorCredibilidad.TIPOS_CON_FALSOS:
            falsos[tipo] = 0
            for fuente in SimuladorCredibilidad.FUENTES:
                kappa = SimuladorCredibilidad.FUENTES[fuente]
                cuantos = round(ciertos.get(tipo, {}).get(fuente, 0) * (1 - kappa) / kappa)
                for _ in range(cuantos):
                    numero = numero + 1
                    if self.__falso(tipo, kappa):
                        falsos[tipo] = falsos[tipo] + 1
        return {"ciertos": ciertos, "falsos": falsos}

    # ───────────── Privados ─────────────

    def __credibilidad_de_los_ciertos(self) -> dict[str, dict[str, int]]:
        """(Privado) Una fuente y su credibilidad para cada intermediario."""
        ciertos: dict[str, dict[str, int]] = {}
        for nodo in list(self.__grafo.get_nodos()):
            tipo = SimuladorCredibilidad.__tipo_de(nodo["etiquetas"])
            if tipo is None:
                continue
            fuente = self.__elegir_fuente(SimuladorCredibilidad.MEZCLAS[tipo])
            self.__citar(nodo["id"], fuente)
            if tipo not in ciertos:
                ciertos[tipo] = {}
            ciertos[tipo][fuente] = ciertos[tipo].get(fuente, 0) + 1
        return ciertos

    def __falso(self, tipo: str, kappa: float) -> bool:
        """(Privado) Un registro falso de ese tipo; False si no se ha podido crear."""
        if tipo == "Mentorship":
            alumno = self.__azar.choice(self.__creadores)
            nacimiento = self.__nacimiento[alumno]
            maestro = self.__por_fama(nacimiento - 45, nacimiento - 15, alumno, 1.5)
            if maestro is None:
                return False
            desde = nacimiento + self.__azar.randint(14, 19)
            id_nodo = self.__grafo.intermediario(["Relationship", "Mentorship"], [(maestro, "maestro"), (alumno, "aprendiz")],
                                                 (desde, desde + self.__azar.randint(3, 6)), None, None)
        elif tipo == "Friendship":
            uno = self.__azar.choice(self.__creadores)
            otro = self.__por_fama(self.__nacimiento[uno] - 12, self.__nacimiento[uno] + 12, uno, 0)
            if otro is None:
                return False
            id_nodo = self.__grafo.intermediario(["Relationship", "Friendship"], [(uno, "amigo"), (otro, "amigo")],
                                                 None, None, None)
        else:
            obra = self.__azar.choice(self.__ids_obras)
            anio = self.__obras[obra]["anio"]
            if anio is None:
                return False
            autor = self.__por_fama(anio - 80, anio - 18, self.__obras[obra]["autor"], 1)
            if autor is None:
                return False
            id_nodo = self.__grafo.intermediario(["Event", "Creation"], [(autor, "autor")], (anio, anio), None, None)
            self.__grafo.relacion("CREATED", id_nodo, obra, {})
        self.__citar(id_nodo, SimuladorCredibilidad.__clase_de(kappa))
        self.__grafo.propiedades_de(id_nodo)["falsoSimulado"] = True
        return True

    def __citar(self, id_nodo: str, clase: str) -> None:
        """(Privado) Une el intermediario a una fuente de esa clase, al azar
        entre las FUENTES_POR_CLASE que hay (se crean la primera vez).
        """
        if clase not in self.__fuentes:
            self.__fuentes[clase] = []
            etiqueta = SimuladorCredibilidad.ETIQUETA_DE_FUENTE[clase]
            for indice in range(SimuladorCredibilidad.FUENTES_POR_CLASE):
                codigo = "F" + clase[0:3].upper() + str(indice + 1).rjust(2, "0")
                self.__fuentes[clase].append(self.__grafo.nodo(codigo, ["ExternalSource", etiqueta], {
                    "name": codigo, "sourceType": clase, "isAutomated": etiqueta == "API",
                    SimuladorCredibilidad.PROPIEDAD: SimuladorCredibilidad.FUENTES[clase]}))
        self.__grafo.relacion("HAS_EXTERNAL_SOURCE", id_nodo, self.__azar.choice(self.__fuentes[clase]), {})

    @staticmethod
    def __clase_de(kappa: float) -> str:
        """(Privado) La clase de fuente con esa credibilidad."""
        for clase in SimuladorCredibilidad.FUENTES:
            if SimuladorCredibilidad.FUENTES[clase] == kappa:
                return clase
        raise ValueError("No hay ninguna fuente con credibilidad " + str(kappa))

    def __por_fama(self, desde: int, hasta: int, distinto_de: str, exponente: float) -> str | None:
        """(Privado) Un creador nacido entre esos años, con probabilidad
        proporcional a fama^exponente (0: todos igual); None si no hay.
        """
        candidatos: list[str] = []
        pesos: list[float] = []
        for anio in range(desde, hasta + 1):
            for creador in self.__por_anio.get(anio, []):
                if creador != distinto_de:
                    candidatos.append(creador)
                    pesos.append(self.__fama[creador] ** exponente)
        if len(candidatos) == 0:
            return None
        return self.__azar.choices(candidatos, weights=pesos)[0]

    def __elegir_fuente(self, mezcla: dict[str, float]) -> str:
        """(Privado) Una fuente de la mezcla, con sus probabilidades."""
        fuentes: list[str] = []
        pesos: list[float] = []
        for fuente in mezcla:
            fuentes.append(fuente)
            pesos.append(mezcla[fuente])
        return self.__azar.choices(fuentes, weights=pesos)[0]

    @staticmethod
    def __tipo_de(etiquetas: list[str]) -> str | None:
        """(Privado) El tipo de MEZCLAS de un intermediario (el más específico
        que esté), o None si no es un intermediario con mezcla.
        """
        if len(etiquetas) == 0 or etiquetas[0] not in ["Relationship", "Event"]:
            return None
        for indice in range(len(etiquetas) - 1, -1, -1):
            if etiquetas[indice] in SimuladorCredibilidad.MEZCLAS:
                return etiquetas[indice]
        return None
