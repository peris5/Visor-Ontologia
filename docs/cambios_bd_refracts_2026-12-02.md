# Diseño de REFRACTS del 02/12/2026: qué cambia y qué hay que tocar

> Compara `DISEÑObd_REFRACTS` del 02/12/2026 (export de arrows.app) con el del 12/11/2026 analizado en `analisis_bd_neo4j.md`. La regla genérica de relaciones derivadas y las fórmulas de la relevancia (v5) no cambian. Lo que cambia son nombres, dónde está la credibilidad, de dónde sale la fecha y algunos tipos nuevos, y todo eso se resuelve en la configuración y en la lectura del servidor.

## 1. Cambios de nombre

| Antes (12/11) | Ahora (02/12) | Dónde afecta |
|---|---|---|
| `Ubication` | `Location` | `etiquetasAuxiliares` |
| `Related` | `FamilyRelationship` | pesos, `tiposSinTiempo` |
| `coworking` | `Collaboration` | pesos, tabla T |
| `Fund` y `CREATE` (Fund → Organization) | `Founding` y `FOUNDED` | pesos |
| `Exposition` e `IS_EXPOSED` | `Exhibition` y `EXHIBITED` | pesos, tabla T, `tiposCoincidencia` |
| `Creation` con `PRODUCED` / `CREATE` | `Creation` con `CREATED` (hacia `Man-made`) | lectura del servidor |
| `OCURRED_AT` (Relationship/Event → Organization) | `HOSTED_BY` | **`relacionesLugar`** (E4, E6, E7) |
| `PROMPTED`, `TRIGGERED` | `CAUSED` | `relacionesIgnoradas` |
| `Period.from`, `Period.to` | `Period.startDate`, `Period.endDate` | lectura del periodo |
| `date` en `OCURRED_AT` y `TOOK_PLACE_AT` | ya no existe | la fecha exacta (E7) sale de `Period.startDate` |
| `Book.Editorial`, `Book.Published` | `Book.publisher`, `Book.published` | panel de fuentes |

## 2. Lo que desaparece

- **`Work`** (evento de trabajo). El empleo es `Employement`; para estudiar en un centro no hay tipo.
- **`Live`** (evento de residencia). Pasa a ser **`Residence`**, subtipo de `Relationship`.
- **`Paint` y `Design` como subtipos de `Creation`.** Ahora el tipo de obra va en la obra (taxonomía de `HeritageItem`, §3) y la creación es siempre `Creation`. Desaparecen las relaciones `Paint` y `Design` que el laboratorio enseñaba como «heredado de Creation».

## 3. Lo que es nuevo

**Tipos de relación e intermediarios:**
- `Relationship`: `Influence` (con `INFLUENCED` hacia una obra, con la propiedad **`rol`**, no `role`), `Residence`; `Professional`: `Engagement`, `Collaboration`.
- `Event`: `Divorce`, `BussinessTransaction`, `Critique` (con `CRITITIZED` hacia una obra), `Discovering` (con `DISCOVERED` hacia una obra), `Founding`, `Exhibition`.
- Relación directa entre entidades: `Document` —`REFERENCE`→ `HeritageItem` (un documento que trata de una obra).

**Subtipos de entidad:**
- `Person`: `Creator` (← `Painter`, `Designer`, **`Sculptor`**) y **`BussinnesMan`** (no es creador: factor 0,6).
- `Organization`: `Company`, `EducationalCenter`, `Association`.
- `HeritageItem`: `Man-made` (← `Artistic` ← `Painting`, `Sculpture`, `Drawing`; ← `Design` ← `Furniture`, `Toy`, `Poster`, `Light`, `Textile`; ← `Document`) y `Natural` (← `Organic`, `Inorganic`).

**Auxiliares:** `Material` (`MADE_OF_MATERIAL`, `CONSIST_OF_MATERIAL`) y `Technique` (`APPLIED_TECHNIQUE`). Van al detalle de la obra, no al grafo.

**Credibilidad:** `ExternalSource` tiene ahora **`reliability`**. Es la credibilidad que esperábamos, pero solo está en la **fuente**, no en el intermediario ni en la participación. `HAS_EXTERNAL_SOURCE` sale de `Relationship`, `Event`, `Person`, `Organization`, `HeritageItem` e `Image`.

## 4. Qué hay que cambiar en la aplicación

Casi todo es configuración, gracias a la regla genérica:

1. **`relacionesLugar: ["HOSTED_BY"]`**. Es lo más importante: sin esto, el museo de una exposición pasa a ser una coincidencia y las obras expuestas pierden su relación declarada con él.
2. **`tiposCoincidencia: ["Exhibition", "Wedding", "Event"]`**. `Work` desaparece; los eventos nuevos (`Divorce`, `BussinessTransaction`, `Critique`, `Discovering`, `Founding`) quedan como **declarados**, porque sus participantes intervienen directamente.
3. **Pesos y tabla T con los nombres nuevos** (§5).
4. **Etiquetas:** `Location`, `Material` y `Technique` como auxiliares; `CAUSED`, `MADE_OF_MATERIAL`, `CONSIST_OF_MATERIAL`, `APPLIED_TECHNIQUE`, `HAS_IMAGE`, `HAS_EXTERNAL_SOURCE`, `IS_IN`, `LOCATED_IN` y `LED_TO` como ignoradas; `tiposSinRelacion: ["Birth", "Death"]`.
5. **Periodo:** leer `startDate` y `endDate` (y aceptar `from`/`to` como alias). La fecha exacta para juntar eventos duplicados (E7) es `startDate` si tiene día.
6. **Rol:** leer `role` y, si no está, `rol` (lo usa `INFLUENCED`).
7. **Credibilidad:** `propiedades` debe incluir `reliability` (ya está en la lista del prompt v5) y `deFuentes: true`. Como solo está en la fuente, la credibilidad de una prueba es la de las fuentes de su intermediario (la mayor si hay varias). Las fuentes de las entidades no cuentan: dicen de dónde sale la ficha de la persona, no la relación.
8. **Nombres con espacios al final y erratas:** el export tiene `"Creation "`, `"Death "`, `"Friendship "`, `"Designer "`… y errores como `BussinnesMan`, `BussinessTransaction`, `CRITITIZED`, `rol`. El servidor debe recortar los espacios de etiquetas y tipos y usar los nombres tal cual en lo demás.
9. **`Light` y `Textile`** están unidas a `Design` por una relación sin tipo: seguramente es un `IS_A` que falta.

## 5. Pesos propuestos (pendientes del tutor)

| Tipo | Peso | Por qué |
|---|---|---|
| `Creation` | 1,00 | como antes |
| `Mentorship` (maestro / alumno) | 0,95 / 0,60 | como antes |
| `Collaboration` | 0,85 | era `coworking` |
| `Founding` | 0,85 | era `Fund` |
| `Influence` | **0,80** | nuevo: una influencia entre artistas es muy artística; quizá con pesos por rol, cuando se sepa qué roles lleva |
| `Exhibition` | 0,70 | era `Exposition` |
| `Employement` | 0,65 | como antes |
| `Professional`, y por herencia `Engagement` | 0,60 | `Engagement` hereda de `Professional` |
| `Discovering` | **0,60** | nuevo: quién descubrió una pieza |
| `Friendship`, `Marriage` | 0,50 | como antes |
| `BussinessTransaction` | **0,50** | nuevo: compraventa de una obra (procedencia) |
| `Critique` | **0,50** | nuevo: crítica de una obra |
| `FamilyRelationship`, `Filiation` | 0,45 | era `Related` |
| `Event` | 0,30 | como antes |
| `Wedding` | 0,20 | como antes |
| `Divorce` | **0,20** | nuevo: como la boda |
| `Residence`, `REFERENCE` | 0,40 (por defecto) | falta saber qué une `Residence` |

Tabla T: `Collaboration>Creation` 0,6 (era `coworking>Creation`), `Creation>Exhibition` 0,8, `Exhibition>Creation` 0,4, `Exhibition>Exhibition` 0,3. `tiposSinTiempo`: `Creation`, `Mentorship`, `FamilyRelationship`.

## 6. Comprobación

- **`prototipo_relevancia_v5_1.mjs`** (entregado en el chat del 02/12; en el repositorio, en `docs/`) es la v5 con los nombres nuevos: cumple **24/24** y da los mismos números que la v5. Solo cambia el detalle de P4 (4 tipos: 0,939 en vez de 0,943), porque su escenario usaba `Work` y ahora usa un `Event`.
- **Simulación grande** con el generador renombrado (`Exhibition`, `Collaboration`, `Founding`; los alumnos de academia como `Event` en el centro y los profesores como `Employement`), semilla 7:
  - **Sin credibilidades:** v4 = v5, maestros 100 %, alumnos 100 %, amigos 100 %, obra del maestro de su época 25,2 %.
  - **Con credibilidades y registros falsos, umbral 0,3:** de los amigos que entran son ciertos el 33,0 % con la v4 y el 65,0 % con la v5. Las obras de maestros falsos que entran bajan del 21,5 % al 1,2 %.

## 7. Preguntas para el tutor

1. **`reliability`:** ¿qué escala usa (0–1, 0–100, palabras)? ¿Se pondrá a mano por fuente o se calculará? ¿Qué credibilidad tiene un dato **sin fuente**? Hoy se cuenta como seguro (1). Con la credibilidad solo en las fuentes, todo lo que no tenga fuente contará como seguro.
2. **`isAutomated`:** ¿una fuente automática (API, *scraping*) debe valer menos si no tiene `reliability`?
3. **`Residence`:** ¿une a personas que vivieron juntas, a una persona con un lugar (`Location`) o a un artista con una institución (residencia artística)? Si es lo último, merece un peso propio.
4. **`Influence`:** ¿qué roles lleva (influyente / influido)? ¿Qué significa la obra unida por `INFLUENCED`: la que influyó o la que muestra la influencia?
5. **`Engagement`:** ¿es un encargo (mecenas y artista) o un contrato laboral?
6. **Estudiar en un centro:** con `EducationalCenter` y sin `Work`, ¿cómo se registra que alguien estudió en una academia?
7. **Obras naturales (`Natural`):** ¿deben transmitir igual que una obra hecha por alguien (factor 1) o menos?
8. Erratas para corregir en la BD: `BussinnesMan`, `BussinessTransaction`, `CRITITIZED`, `rol` en `INFLUENCED`, `Employement`, `OCURRED_DURING`, y la relación sin tipo de `Light` y `Textile`.
