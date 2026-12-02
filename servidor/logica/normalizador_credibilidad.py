"""NormalizadorCredibilidad: la credibilidad de un dato, entre 0 y 1."""
import re
import unicodedata
from typing import Any


class NormalizadorCredibilidad:
    """Lee la CREDIBILIDAD de un dato de la base de datos (E8): la
    probabilidad de que sea cierto. Todavía no se sabe cómo se llamará la
    propiedad en REFRACTS ni en qué forma vendrá, así que todo es
    configurable (bloque "credibilidad" de servidor/configuracion.json):

      - propiedades: los nombres que se buscan, en orden; se usa el primero
        que exista;
      - escala: "auto" (un número mayor que 1 y hasta 100 se divide entre
        100: 70 → 0,7) o "unidad" (solo de 0 a 1);
      - valoresTexto: los textos que se entienden («alta» → 0,9), sin
        distinguir mayúsculas ni tildes.

    Cualquier otra cosa no es válida: se devuelve None y se apunta como no
    válida (el laboratorio enseña cuántas hay y ejemplos).

    Solo LEE: no escribe nada en la base de datos (RNF-11).
    """

    PROPIEDADES_POR_DEFECTO = ["credibility", "credibilidad", "confidence", "reliability"]
    VALORES_TEXTO_POR_DEFECTO = {"alta": 0.9, "media": 0.6, "baja": 0.3}
    NUMERO_EN_TEXTO = re.compile(r"\d+([.,]\d+)?")

    def __init__(self, configuracion: dict[str, Any]) -> None:
        """configuracion: el bloque "credibilidad" (puede faltar cualquier campo)."""
        self.__propiedades = list(NormalizadorCredibilidad.PROPIEDADES_POR_DEFECTO)
        propiedades = configuracion.get("propiedades")
        if isinstance(propiedades, list):
            self.__propiedades = []
            for propiedad in propiedades:
                if isinstance(propiedad, str):
                    self.__propiedades.append(propiedad)
        self.__escala_auto = configuracion.get("escala", "auto") != "unidad"
        valores = configuracion.get("valoresTexto")
        if not isinstance(valores, dict):
            valores = NormalizadorCredibilidad.VALORES_TEXTO_POR_DEFECTO
        self.__valores_texto: dict[str, float] = {}
        for texto in valores:
            self.__valores_texto[NormalizadorCredibilidad.limpiar(texto)] = valores[texto]

    def get_propiedades(self) -> list[str]:
        """Los nombres de propiedad que se buscan."""
        return list(self.__propiedades)

    def normalizar(self, valor: Any) -> float | None:
        """El valor entre 0 y 1, o None si no se entiende."""
        if isinstance(valor, bool):
            return None
        if isinstance(valor, (int, float)):
            return self.__de_numero(float(valor))
        if not isinstance(valor, str):
            return None
        limpio = NormalizadorCredibilidad.limpiar(valor)
        if limpio in self.__valores_texto:
            return self.__de_numero(float(self.__valores_texto[limpio]))
        if NormalizadorCredibilidad.NUMERO_EN_TEXTO.fullmatch(limpio) is not None:
            return self.__de_numero(float(limpio.replace(",", ".")))
        return None

    def leer(self, propiedades: dict[str, Any]) -> dict[str, Any]:
        """Busca la credibilidad en unas propiedades (de un nodo o de una
        relación): { "valor": número o None, "propiedad": la que se ha leído o
        None, "noValida": el valor en bruto si había uno que no se entiende }.
        """
        for propiedad in self.__propiedades:
            if propiedad in propiedades and propiedades[propiedad] is not None:
                valor = self.normalizar(propiedades[propiedad])
                if valor is None:
                    return {"valor": None, "propiedad": propiedad, "noValida": str(propiedades[propiedad])}
                return {"valor": valor, "propiedad": propiedad, "noValida": None}
        return {"valor": None, "propiedad": None, "noValida": None}

    @staticmethod
    def limpiar(texto: Any) -> str:
        """En minúsculas, sin tildes y sin espacios a los lados."""
        descompuesto = unicodedata.normalize("NFD", str(texto).strip().lower())
        resultado = ""
        for letra in descompuesto:
            if unicodedata.category(letra) != "Mn":
                resultado = resultado + letra
        return resultado

    def __de_numero(self, numero: float) -> float | None:
        """(Privado) El número si está entre 0 y 1 (o entre 1 y 100 con escala auto)."""
        if numero != numero or numero < 0:
            return None
        if numero <= 1:
            return numero
        if self.__escala_auto and numero <= 100:
            return numero / 100
        return None
