"""Configuracion: los ajustes del servidor (servidor/configuracion.json)."""
import json
import math
from pathlib import Path
from typing import Any


class Configuracion:
    """Lee los ajustes del servidor (el archivo servidor/configuracion.json).

    Los ajustes sencillos (umbral, máximos, entidad inicial...) tienen un
    valor por defecto si faltan o no son válidos. Los que describen la base
    de datos (clasificación de etiquetas, límites, nombres de los tipos...) no
    se pueden inventar: comprobar() los revisa al arrancar y, si falta
    alguno, el servidor no arranca y dice cuál falta.

    IMPORTANTE: el usuario y la contraseña de la base de datos real NO irán en configuracion.json (que se sube a Git), sino en
    variables de entorno (por ejemplo, en un archivo .env que Git ignora).
    """

    # Papeles que puede tener un nodo auxiliar (ver papelesAuxiliares).
    PAPELES_AUXILIARES = ["periodo", "lugar", "imagen", "fuente", "material", "tecnica"]

    ORIGEN_POR_DEFECTO = "simulado"
    ORIGEN_SIMULADA_GRANDE = "simuladaGrande"
    URL_POR_DEFECTO = ""
    UMBRAL_POR_DEFECTO = 0.3
    MAX_NODOS_POR_DEFECTO = 150
    NODOS_OBJETIVO_POR_DEFECTO = 100
    ENTIDAD_INICIAL_POR_DEFECTO = ""

    def __init__(self) -> None:
        # Mientras no se llame a cargar, todos los getters dan el valor por defecto.
        self.__datos: dict[str, Any] = {}

    def cargar(self, datos: Any) -> None:
        """datos: normalmente el contenido de servidor/configuracion.json."""
        if not isinstance(datos, dict):
            raise ValueError("La configuración debe ser un objeto (revisa servidor/configuracion.json).")
        self.__datos = datos

    def cargar_archivo(self, ruta: Path) -> None:
        """Lee un archivo JSON y lo carga. Lanza un error si no existe o no
        es un JSON válido.
        """
        with open(ruta, encoding="utf-8") as archivo:
            datos = json.load(archivo)
        self.cargar(datos)

    def comprobar(self) -> None:
        """Comprueba que están todos los ajustes que describen la base de
        datos. Si falta alguno o no tiene
        la forma esperada, lanza ValueError con la lista de problemas.
        """
        problemas: list[str] = []
        self.__comprobar_diccionario("etiquetasEntidad", problemas)
        self.__comprobar_lista("etiquetasAuxiliares", problemas)
        self.__comprobar_diccionario("papelesAuxiliares", problemas)
        self.__comprobar_lista("tiposSinRelacion", problemas)
        self.__comprobar_lista("relacionesIgnoradas", problemas)
        self.__comprobar_lista("tiposCoincidencia", problemas)
        self.__comprobar_lista("relacionesLugar", problemas)
        self.__comprobar_lista("etiquetasCreador", problemas)
        self.__comprobar_entero_positivo("maxParticipantesIntermediario", problemas)
        self.__comprobar_entero_positivo("maxParticipantesEvidencia", problemas)
        self.__comprobar_texto("idioma", problemas)
        self.__comprobar_diccionario("nombresTipos", problemas)
        self.__comprobar_credibilidad(problemas)

        # Estas dos solo se pueden mirar si lo anterior está bien.
        if len(problemas) == 0:
            self.__comprobar_papeles(problemas)
            self.__comprobar_limites_de_participantes(problemas)
        if len(problemas) > 0:
            raise ValueError("La configuración (servidor/configuracion.json) no está completa: "
                             + "; ".join(problemas) + ".")

    def get_origen_datos(self) -> str:
        """"simulado", "simuladaGrande" o el origen indicado."""
        return self.__leer_texto("origenDatos", Configuracion.ORIGEN_POR_DEFECTO)

    def cambiar_origen_datos(self, origen: str) -> None:
        """Usa otro origen de datos sin tocar el archivo (lo hace app.py si
        existe la variable de entorno VISOR_ORIGEN_DATOS).
        """
        # Una copia: no se cambia el diccionario que se recibió en cargar.
        self.__datos = dict(self.__datos)
        self.__datos["origenDatos"] = origen

    def get_url_servicio(self) -> str:
        """Dirección del servicio de la BD real."""
        return self.__leer_texto("urlServicio", Configuracion.URL_POR_DEFECTO)

    def get_umbral_por_defecto(self) -> float:
        """Umbral entre 0 y 1 (0.3 si falta o no es válido)."""
        umbral = self.__datos.get("umbralPorDefecto")
        if not Configuracion.__es_numero_entre_0_y_1(umbral):
            return Configuracion.UMBRAL_POR_DEFECTO
        return umbral

    def get_max_nodos(self) -> int:
        """Número entero mayor que 0 (150 si falta o no es válido)."""
        maximo = self.__datos.get("maxNodos")
        if not isinstance(maximo, int) or isinstance(maximo, bool) or maximo < 1:
            return Configuracion.MAX_NODOS_POR_DEFECTO
        return maximo

    def get_nodos_objetivo(self) -> int:
        """Cuántos nodos, más o menos, se quieren ver al cargar una entidad
        (100 si falta o no es válido). El navegador elige el umbral inicial
        de cada entidad para acercarse a este número.
        """
        objetivo = self.__datos.get("nodosObjetivo")
        if not isinstance(objetivo, int) or isinstance(objetivo, bool) or objetivo < 1:
            return Configuracion.NODOS_OBJETIVO_POR_DEFECTO
        return objetivo

    def get_entidad_inicial(self) -> str:
        """Id de la entidad que se muestra al empezar ("" si no hay). Con los
        datos simulados grandes es la de simulacionGrande.
        """
        if self.get_origen_datos() == Configuracion.ORIGEN_SIMULADA_GRANDE:
            inicial = self.get_simulacion_grande().get("entidadInicial")
            if isinstance(inicial, str):
                return inicial
        return self.__leer_texto("entidadInicial", Configuracion.ENTIDAD_INICIAL_POR_DEFECTO)

    def get_deduplicar_eventos(self) -> bool:
        """¿Se juntan los registros repetidos del mismo evento? (True si falta)"""
        return self.__datos.get("deduplicarEventos", True) is True

    def get_credibilidad(self) -> dict[str, Any]:
        """El bloque "credibilidad" (E8): de dónde y cómo se lee la
        credibilidad de cada dato ({} si falta: se usan los valores por defecto
        de NormalizadorCredibilidad, con deFuentes = True y combinarFuentes =
        "maximo").
        """
        valor = self.__datos.get("credibilidad")
        if not isinstance(valor, dict):
            return {}
        return valor

    def get_credibilidad_de_fuentes(self) -> bool:
        """¿Si el intermediario no tiene credibilidad, se busca en sus
        fuentes (ExternalSource)? (True si falta)
        """
        return self.get_credibilidad().get("deFuentes", True) is True

    def get_credibilidad_simulada(self) -> bool:
        """¿Los datos simulados grandes llevan credibilidades y registros
        falsos? (simulacionGrande.credibilidadSimulada; False si falta)
        """
        return self.get_simulacion_grande().get("credibilidadSimulada", False) is True

    def cambiar_credibilidad_simulada(self, activada: bool) -> None:
        """Activa o quita la credibilidad simulada sin tocar el archivo (lo
        hace app.py si existe la variable VISOR_CREDIBILIDAD_SIMULADA).
        """
        self.__datos = dict(self.__datos)
        simulacion = dict(self.get_simulacion_grande())
        simulacion["credibilidadSimulada"] = activada
        self.__datos["simulacionGrande"] = simulacion

    def get_simulacion_grande(self) -> dict[str, Any]:
        """Semilla y tamaños de los datos simulados grandes ({} si faltan: el
        generador usa los suyos).
        """
        valor = self.__datos.get("simulacionGrande")
        if not isinstance(valor, dict):
            return {}
        return valor

    # Los siguientes solo se pueden usar después de comprobar().

    def get_idioma(self) -> str:
        """Idioma en que se muestran los nombres ("es", "ca" o "en")."""
        return self.__datos["idioma"]

    def get_etiquetas_entidad(self) -> dict[str, str]:
        """Etiqueta de Neo4j → TipoEntidad ("Person" → "PERSONA")."""
        return self.__datos["etiquetasEntidad"]

    def get_etiquetas_auxiliares(self) -> list[str]:
        """Etiquetas de los nodos auxiliares (periodo, lugar, imagen, fuente)."""
        return self.__datos["etiquetasAuxiliares"]

    def get_nombres_antiguos(self) -> list[str]:
        """Nombres de diseños anteriores de la BD que el laboratorio cuenta si
        aparecen ([] si falta).
        """
        nombres = self.__datos.get("nombresAntiguos", [])
        if not isinstance(nombres, list):
            return []
        return nombres

    def get_papeles_auxiliares(self) -> dict[str, str]:
        """Etiqueta auxiliar → su papel ("Period" → "periodo")."""
        return self.__datos["papelesAuxiliares"]

    def get_tipos_sin_relacion(self) -> list[str]:
        """Intermediarios que no crean relaciones (nacimiento, muerte, residencia)."""
        return self.__datos["tiposSinRelacion"]

    def get_relaciones_ignoradas(self) -> list[str]:
        """Tipos de relación de Neo4j que no cuentan para derivar relaciones."""
        return self.__datos["relacionesIgnoradas"]

    def get_tipos_coincidencia(self) -> list[str]:
        """Tipos exactos de evento que pueden estar registrados varias veces
        (los mismos que en public/relevancia.json).
        """
        return self.__datos["tiposCoincidencia"]

    def get_relaciones_lugar(self) -> list[str]:
        """Relaciones de Neo4j que unen un intermediario con el lugar donde
        ocurrió (las mismas que en public/relevancia.json).
        """
        return self.__datos["relacionesLugar"]

    def get_etiquetas_creador(self) -> list[str]:
        """Etiquetas de quien crea obras (para elegir la muestra del laboratorio)."""
        return self.__datos["etiquetasCreador"]

    def get_max_participantes_intermediario(self) -> int:
        """Un intermediario con más entidades que esto da relaciones que NO se
        dibujan (dibujable: false), aunque cuentan como evidencia.
        """
        return self.__datos["maxParticipantesIntermediario"]

    def get_max_participantes_evidencia(self) -> int:
        """Un intermediario con más entidades que esto se ignora del todo (sus
        relaciones ni se dibujan ni cuentan como evidencia).
        """
        return self.__datos["maxParticipantesEvidencia"]

    def get_nombres_tipos(self) -> dict[str, str]:
        """Tipo → nombre en castellano ("Marriage" → "Matrimonio")."""
        return self.__datos["nombresTipos"]

    def __leer_texto(self, nombre_del_campo: str, valor_por_defecto: str) -> str:
        """(Privado) Lee un campo de texto; si no es un texto, devuelve el
        valor por defecto.
        """
        valor = self.__datos.get(nombre_del_campo)
        if not isinstance(valor, str):
            return valor_por_defecto
        return valor

    def __comprobar_diccionario(self, nombre: str, problemas: list[str]) -> None:
        """(Privado) El ajuste tiene que ser un objeto con algún elemento."""
        valor = self.__datos.get(nombre)
        if not isinstance(valor, dict) or len(valor) == 0:
            problemas.append("falta '" + nombre + "' (un objeto)")

    def __comprobar_lista(self, nombre: str, problemas: list[str]) -> None:
        """(Privado) El ajuste tiene que ser una lista de textos."""
        valor = self.__datos.get(nombre)
        if not isinstance(valor, list):
            problemas.append("falta '" + nombre + "' (una lista)")
            return
        for elemento in valor:
            if not isinstance(elemento, str):
                problemas.append("'" + nombre + "' solo puede tener textos")
                return

    def __comprobar_entero_positivo(self, nombre: str, problemas: list[str]) -> None:
        """(Privado) El ajuste tiene que ser un número entero mayor que 0."""
        valor = self.__datos.get(nombre)
        if not isinstance(valor, int) or isinstance(valor, bool) or valor < 1:
            problemas.append("falta '" + nombre + "' (un número entero mayor que 0)")

    def __comprobar_texto(self, nombre: str, problemas: list[str]) -> None:
        """(Privado) El ajuste tiene que ser un texto no vacío."""
        valor = self.__datos.get(nombre)
        if not isinstance(valor, str) or valor == "":
            problemas.append("falta '" + nombre + "' (un texto)")

    def __comprobar_credibilidad(self, problemas: list[str]) -> None:
        """(Privado) El bloque "credibilidad" es opcional; si está, tiene
        que tener la forma esperada.
        """
        if "credibilidad" not in self.__datos:
            return
        bloque = self.__datos["credibilidad"]
        if not isinstance(bloque, dict):
            problemas.append("'credibilidad' debe ser un objeto")
            return
        propiedades = bloque.get("propiedades", [])
        if not isinstance(propiedades, list) or len(propiedades) == 0:
            problemas.append("'credibilidad.propiedades' debe ser una lista de textos")
        else:
            for propiedad in propiedades:
                if not isinstance(propiedad, str) or propiedad == "":
                    problemas.append("'credibilidad.propiedades' solo puede tener textos")
                    break
        if bloque.get("escala", "auto") not in ["auto", "unidad"]:
            problemas.append("'credibilidad.escala' debe ser \"auto\" o \"unidad\"")
        if bloque.get("combinarFuentes", "maximo") != "maximo":
            problemas.append("'credibilidad.combinarFuentes' solo puede ser \"maximo\"")
        valores = bloque.get("valoresTexto", {})
        if not isinstance(valores, dict):
            problemas.append("'credibilidad.valoresTexto' debe ser un objeto")
        else:
            for texto in valores:
                if not Configuracion.__es_numero_entre_0_y_1(valores[texto]):
                    problemas.append("'credibilidad.valoresTexto." + texto + "' debe ser un número entre 0 y 1")

    def __comprobar_papeles(self, problemas: list[str]) -> None:
        """(Privado) Cada auxiliar de papelesAuxiliares está en
        etiquetasAuxiliares y tiene un papel conocido, y cada papel tiene
        alguna etiqueta.
        """
        papeles = self.__datos["papelesAuxiliares"]
        auxiliares = self.__datos["etiquetasAuxiliares"]
        for etiqueta in papeles:
            if etiqueta not in auxiliares:
                problemas.append("'" + etiqueta + "' está en papelesAuxiliares pero no en etiquetasAuxiliares")
            if papeles[etiqueta] not in Configuracion.PAPELES_AUXILIARES:
                problemas.append("el papel '" + str(papeles[etiqueta]) + "' no existe")
        for papel in Configuracion.PAPELES_AUXILIARES:
            encontrado = False
            for etiqueta in papeles:
                if papeles[etiqueta] == papel:
                    encontrado = True
            if not encontrado:
                problemas.append("ninguna etiqueta tiene el papel '" + papel + "' en papelesAuxiliares")

    def __comprobar_limites_de_participantes(self, problemas: list[str]) -> None:
        """(Privado) maxParticipantesEvidencia no puede ser menor que
        maxParticipantesIntermediario (lo que se dibuja también es evidencia).
        """
        if self.__datos["maxParticipantesEvidencia"] < self.__datos["maxParticipantesIntermediario"]:
            problemas.append("'maxParticipantesEvidencia' no puede ser menor que 'maxParticipantesIntermediario'")

    @staticmethod
    def __es_numero_entre_0_y_1(valor: Any) -> bool:
        """(Privado) ¿Es un número (no bool, no NaN) entre 0 y 1?
        (bool es un tipo de int en Python; lo excluimos a propósito.)
        """
        if not isinstance(valor, (int, float)) or isinstance(valor, bool):
            return False
        if math.isnan(valor):
            return False
        return valor >= 0 and valor <= 1
