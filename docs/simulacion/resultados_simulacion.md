# Prueba de la relevancia artística con una BD simulada grande (v3 y v4 el 25/11/2026; v5 el 26/11/2026)

## Qué se ha probado

- **BD simulada** con la forma de REFRACTS (`DISEÑObd_REFRACTS`): 2.000 creadores, 1.500 personas no creadoras, 143 organizaciones (3 academias, 40 talleres, 25 museos, 40 galerías, 20 círculos, 15 empresas) y unas 22.000 obras. Los nombres son códigos inventados (C0001, P0001, H00001...).
- **Intermediarios** (~32.000): Creation, Mentorship (roles maestro/aprendiz; la mitad con OCURRED_AT al taller del maestro), coworking, Employement, Friendship, Marriage, Wedding (con invitados), Filiation, Fund, Work (alumnos y profesores de academia) y Event (tertulias).
- **Exposiciones** (~900): pequeñas en galerías (1-5 artistas, sobre todo de su entorno), colectivas (8-30 artistas) y salones (40-120 artistas).
- **Fama con cola larga**: unos pocos artistas tienen más de 150 obras y muchos alumnos.
- **Relaciones derivadas** con la regla genérica (`analisis_bd_neo4j.md` §3): unas 850.000 parejas y 895.000 pruebas. Se ignoran los intermediarios de más de 200 entidades.
- **Cálculo:** el del prototipo v3 sin cambios (`calcularUnificado`), con 325 creadores centrales (los 25 más famosos y 300 al azar) y 40 personas no creadoras.
- **Repeticiones:** dos BD distintas (semillas 7 y 11). Las cifras de abajo son de la semilla 7; con la 11 salen las mismas conclusiones.

## Lo que funciona

| Comprobación | Resultado |
|---|---|
| Maestros dentro del grafo | 98,5 % (S mediana 0,95) |
| Obras de amigos dentro | 0 % de 6.340 (S p99 0,07) |
| Cónyuges no artistas de amigos dentro | 0 % |
| Compañeros de academia sin otro vínculo | 0 % de 157.309 (S máx. 0,24) |
| Obras del maestro de su época frente a muy posteriores | S mediana 0,18 frente a 0,05: el factor de tiempo ordena bien |
| Monotonía sin penalización por grado | 0 bajadas en 222.233 valores tras 60 relaciones añadidas |
| Monotonía con penalización por grado | 77 bajadas, la mayor de 0,00025 (la excepción prevista) |

## Problemas que aparecen a gran escala

1. **Las obras del maestro casi nunca entran.** Entra el 0,6 % de las de su época, con S mediana 0,18. El maestro famoso está unido a unas 1.000 entidades (sus obras y todos los que expusieron con él), así que la penalización por grado h vale 0,36: 0,95 × 0,8 × 0,36 × 0,7 ≈ 0,19. El caso «Paseo» del ejemplo pequeño no se reproduce.
2. **Las obras propias llenan el grafo.** Son el 69 % de lo dibujado, con S = 1, y desplazan a 392 personas por el máximo de 150. Solo entra el 61 % de los alumnos; en la semilla 11, el 28 %.
3. **p cuenta obras y lugar.** En una exposición pequeña con 3 artistas, 8 obras y la galería, p = 12, así que exponer juntos vale 0,7 × 2/12 = 0,12 y las coincidencias casi desaparecen. También rebaja las mentorías con OCURRED_AT, porque el taller cuenta como participante.
4. **Las obras de otros artistas expuestas junto a las tuyas cuentan como relación declarada (certeza 1),** porque no son una pareja de dos personas. Algunas entran por la suma de muchas obras propias coexpuestas.
5. **Las personas no creadoras como entidad central casi no muestran nada:** mediana de 1 nodo, y 7 de 40 se quedan vacías.
6. **Empates en el corte de los 150:** pasa en 5 de 325 entidades, que tienen decenas de obras con S = 1.
7. **Tiempo:** el cálculo del prototipo cruza todos los candidatos con todos los directos y tarda una mediana de 290 ms, con un máximo de 4,3 s. Recorriendo solo los vecinos de cada directo da exactamente los mismos valores (diferencia máxima de 4·10⁻¹⁶) con una mediana de 34 ms y un máximo de 1 s.

## Cambios probados

- **E1 · penalización por grado según el tipo:** h cuenta solo los vecinos de y unidos por el tipo del segundo tramo. Para la obra del maestro, cuántas obras tiene, no con cuánta gente expuso. Es la normalización por meta-camino de PathSim.
- **E2 · p = personas:** en las parejas de dos personas, p cuenta solo las personas del intermediario.
- **E3 · cuota de obras:** como mucho 50 obras entre los 150 nodos.
- **E4 · coincidencias salvo el lugar:** en los eventos de tipo coincidencia, toda pareja es coincidencia salvo las que incluyen el lugar del evento.

| Configuración | Maestros | Alumnos | Obra maestro época (S med.) | Obra maestro tardía | Obra amigo | Obra coexpuesta | Personas desplazadas |
|---|---|---|---|---|---|---|---|
| Actual | 98,5 % | 60,9 % | 0,6 % (0,18) | 0,1 % | 0,0 % | 0,4 % | 392 |
| E1 | 98,5 % | 60,5 % | 27,7 % (0,26) | 0,1 % | 0,0 % | 0,6 % | 463 |
| E2 | 98,5 % | 61,0 % | 0,6 % (0,18) | 0,1 % | 0,0 % | 0,7 % | 401 |
| E3 | 100 % | 100 % | 0,5 % (0,18) | 0,0 % | 0,0 % | 0,4 % | 0 |
| E1+E2+E3+E4 | 100 % | 100 % | 22,9 % (0,26) | 0,0 % | 0,0 % | 0,7 % | 4 |

Semilla 11 con E1+E2+E3+E4: maestros 100 %, alumnos 94 %, obra del maestro de su época 16 %, obra de amigos 0 %.

**Pendiente de probar:** un mínimo de nodos para las entidades que se quedan casi vacías, y un desempate por número de pruebas en el corte de los 150.

## Eventos: participantes registrados poco fiables (E5 a E7, añadido el mismo día)

En REFRACTS los eventos se registran desde fuentes muy distintas (anécdotas, vídeos, prensa…), así que los participantes registrados no dicen cuánta gente hubo. Se probaron cinco formas de tratar las coincidencias en eventos, con la semilla 7:

| Opción | Alumnos | Obra del maestro de su época | Personas solo por coincidencias dentro | P0 a P14 |
|---|---|---|---|---|
| 2/registrados (v4 anterior) | 100 % | 22,9 % | 1,1 % | 15/15 |
| Sin reparto | | | | falla P8 (Pedro 0,40) |
| Valor fijo 0,2 | 72,5 % | 24,5 % | 13,5 % | 15/15 |
| Valor fijo 0,4 | 22,4 % | 13,7 % | 30,3 % | 15/15 |
| Según lo concurrido del lugar (Pham y otros) | 22,2 % | 8,5 % | 29,1 % | 14/15 |
| **Tope: mín(0,2; 2/registrados)** | **100 %** | **25,2 %** | **1,9 %** | **15/15** |

Se eligió el tope (E5). Además:

- **E6:** lo que une con el lugar no se reparte.
- **E7:** los eventos del mismo tipo, lugar y día se juntan. Solo con fecha de día; con solo el año, en la BD simulada se habrían juntado 1.184 eventos distintos.

**Versión 4 final, 17/17 propiedades** (P15: duplicados; P16: pocos registrados no hacen íntimo un evento):

| Semilla | Maestros | Alumnos | Amigos artistas | Obra del maestro de su época | Obras de amigos | Obras coexpuestas | Solo coincidencias dentro | Tiempo (mediana) |
|---|---|---|---|---|---|---|---|---|
| 7 | 100 % | 100 % | 100 % | 25,2 % | 0 % | 0,5 % | 1,9 % | 38 ms |
| 11 | 100 % | 93,7 % | 99,6 % | 18,0 % | 0 % | 0,5 % | 2,2 % | 35 ms |

Ana con la v4 final: entran seis (Huerta 1,00; Joaquín 0,95; Luis 0,62; Paseo 0,53; Taller 0,52; Museo 0,31). Marta se queda fuera (0,23).

Script: `comprobar_v4_final.mjs [semilla]`.

## Credibilidad (v5, 26/11/2026)

Los datos de REFRACTS van a traer una **credibilidad** κ ∈ [0, 1]: la probabilidad de que el dato sea cierto. En la v5 cada prueba cuenta como r·κ (E8). La certeza C no cambia, y la duda se ve en la opacidad con K = R / R° (R° = la fuerza si todo fuera cierto). Además: desempate por número de relaciones (E9) y tipos equivalentes con roles por dirección (E10). El prototipo `prototipo_relevancia_v5.mjs` cumple **24/24 propiedades** (P0–P23) en las 12 combinaciones de λ y δ.

**A. Sin credibilidades, la v5 da exactamente lo mismo que la v4:** 1.413.279 valores de S comparados con la semilla 7 y 1.422.184 con la 11; diferencia máxima 0.

**B. Con credibilidades y registros falsos** (`credibilidad_bd.mjs`). Supuestos inventados: cada registro viene de una fuente (catálogo 0,95; archivo 0,85; prensa 0,7; testimonio 0,5; anécdota 0,25), la credibilidad está bien calibrada, y por cada registro cierto de una fuente con credibilidad κ hay (1 − κ)/κ falsos, en mentorías, amistades y atribuciones de obras. Las mentorías y atribuciones falsas prefieren a los artistas famosos. Con la semilla 7 salen 1.188 mentorías, 3.817 amistades y 4.280 atribuciones falsas.

| Semilla 7 | v4 (no mira κ) | v5, umbral 0,3 | v5, umbral 0,25 | v5, umbral 0,2 |
|---|---|---|---|---|
| Maestros ciertos dentro | 100 % | 87,5 % | 95,8 % | 99,6 % |
| Alumnos ciertos dentro | 94,1 % | 85,2 % | 85,8 % | 87,3 % |
| Amigos artistas ciertos dentro | 99,0 % | 47,6 % | 77,3 % | 80,2 % |
| Obra del maestro de su época | 20,1 % | 4,5 % | 8,7 % | 20,2 % |
| Maestros falsos dentro | 100 % | 62,4 % | 91,2 % | 100 % |
| Obras de maestros falsos dentro | 21,4 % | 1,3 % | 2,9 % | 6,7 % |
| Amigos falsos dentro | 99,0 % | 13,2 % | 33,5 % | 38,5 % |
| Atribuciones falsas dentro | 70,8 % | 34,1 % | 51,2 % | 51,2 % |
| De los maestros que entran, ciertos | 60,7 % | 68,5 % | 61,9 % | 60,6 % |
| De los amigos que entran, ciertos | 33,0 % | 64,0 % | 53,2 % | 50,6 % |
| Nodos dibujados (mediana) | 53 | 20 | 27 | 36 |

Con la semilla 11 el patrón es el mismo (umbral 0,3: amigos ciertos entre los que entran 33,0 % → 62,3 %; amigos falsos dentro 97,9 % → 15,0 %; obras de maestros falsos 13,6 % → 0,9 %).

Qué se ve:

- **Con el mismo umbral**, la v5 dibuja menos nodos y más fiables. S pasa a ser un valor esperado, así que todo lo dudoso baja.
- **Con umbral 0,2**, la v5 recupera casi todo lo cierto que dibujaba la v4 (maestros 99,6 % y 100 %; obra del maestro de su época 20,2 % frente a 20,1 % con la semilla 7, y 12,4 % frente a 14,1 % con la 11) con muchos menos datos falsos en amistades y obras de maestros falsos.
- **Las mentorías falsas de fuentes fiables siguen entrando**: con una credibilidad calibrada, un dato falso de un archivo (κ = 0,85) es indistinguible de uno cierto. Solo los separa que lo cierto suele tener más pruebas (exposiciones juntos, alumnos comunes), y eso ya lo suma el noisy-OR.
- **El umbral habrá que fijarlo con los datos reales.** Las fuentes, las credibilidades y la proporción de falsos de esta prueba son inventadas; el laboratorio de la aplicación mide la distribución real de κ.

Script: `comprobar_v5.mjs [semilla]` (unos 2 minutos por semilla); salidas en `salida_v5_semilla7.txt` y `salida_v5_semilla11.txt`.

## Cómo repetirlo

En `simulacion/`:

- `generar_bd.mjs`: la BD y la regla de derivación.
- `relevancia_rapida.mjs`: el cálculo v3 recorriendo vecinos, con las opciones de E1.
- `evaluar.mjs`: todo lo anterior. Se lanza con `node --max-old-space-size=6000 evaluar.mjs 7`, unos 3 minutos.
- `relevancia_v3_lib.mjs`: es `prototipo_relevancia_v3.mjs` sin las dos llamadas finales, exportando `PARAMETROS`, `Grafo`, `noisyOr`, `transmision` y una función `calcularEnGrafo(g, c, variante)`.
- `comprobar_v4_final.mjs`: la v4 (importa `../prototipo_relevancia_v4.mjs`).
- `credibilidad_bd.mjs`: añade credibilidades y registros falsos a la BD simulada.
- `comprobar_v5.mjs`: la v5 sin y con credibilidades (importa `../prototipo_relevancia_v5.mjs`). Se lanza con `node --max-old-space-size=7000 comprobar_v5.mjs 7`.

**Limitación:** las distribuciones de la simulación son inventadas. Sirven para ver la estructura del problema (hubs, artistas prolíficos, eventos grandes), no para fijar los pesos, que siguen pendientes de validar con el grupo.
