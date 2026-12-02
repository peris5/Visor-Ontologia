# Informe del laboratorio de relevancia

- Fecha: 26/11/2026, 13:10:31
- Datos: simuladaGrande (puerto 8002), con credibilidad simulada y registros falsos; maxParticipantesIntermediario 10, maxParticipantesEvidencia 200
- Muestra: 325 entidades (325 creadores) de las 25643 que hay, semilla 7, umbral 0.3
- Los valores de la configuración son una propuesta pendiente de validar.

## Propiedades

|  |  | Propiedad | Detalle |
|---|---|---|---|
| ✔ | P0 | El cálculo rápido da lo mismo que la fórmula | diferencia máxima 0.0e+0 |
| ✔ | P1 | Añadir una relación no baja a nadie |  |
| ✔ | P2 | Ningún directo baja de su propia evidencia |  |
| ✔ | P3 | Un deducido sin evidencia propia no supera a su mejor padre |  |
| ✔ | P4 | Cuatro tipos de vínculo pesan más que diez exposiciones | 10 exposiciones 0.627 · 4 tipos 0.943 |
| ✔ | P5 | El compañero de un taller pequeño pesa más que el de una academia de 300 | taller 0.118 · academia 0.051 |
| ✔ | P6 | El maestro pesa más para la alumna que la alumna para el maestro | Joaquín desde Ana 0.950 · Ana desde Joaquín 0.600 |
| ✔ | P7 | La obra de la época de la mentoría pesa más que una 35 años posterior | Paseo 0.532 · Tardía 0.160 |
| ✔ | P8 | Entra «Paseo» y no Pedro | Paseo 0.532 · Pedro 0.093 |
| ✔ | P9 | Dos nodos en la misma situación reciben lo mismo | círculo de 25: de 0.031 a 0.031 |
| ✔ | P10 | Más evidencia nunca baja, tampoco al pasar a directo | Pedro: 0.093 → 0.117 → 0.127 → 0.127 → 0.127 → 0.145 |
| ✔ | P11 | Los coexpositores del maestro no rebajan su obra | Paseo con 400 coexpositores 0.32 · sin ellos 0.32 |
| ✔ | P12 | Las obras propias no tapan a las personas | 200 obras propias: maestro sí, alumnas 12/12 |
| ✔ | P13 | Coexponer no es una relación declarada | certeza Huerta–Marina 0.08 · Huerta–Galería 1.00 |
| ✔ | P14 | Las obras y el lugar no diluyen a las personas | exponer juntas 0.14 y 0.14 · mentoría 0.95 y 0.95 |
| ✔ | P15 | El mismo evento registrado dos veces cuenta una | una vez 0.140 · duplicado 0.140 · otro día 0.200 |
| ✔ | P16 | Pocos registrados no hacen íntimo un evento | 2 registrados: fuerza 0.140, certeza 0.080 · 100 registrados: fuerza 0.014 |
| ✔ | P17 | STUDENT_OF y Apprenticeship cuentan como la mentoría | Joaquín 0.950 y 0.950 · Paseo 0.532 y 0.532 (mentoría: 0.950 y 0.532) |
| ✔ | P18 | En un empate entran las obras con más relaciones | de 200 obras con S = 1 entran 50; de las 50 más documentadas, 50 |
| ✔ | P19 | Sin credibilidades, o todas a 1, da lo mismo que la v4 | diferencia máxima 0.0e+0 |
| ✔ | P20 | Lo poco creíble cuenta según su credibilidad | κ = 1 / 0,6 / 0,3 → Joaquín 0.950 / 0.570 / 0.285 · Paseo 0.532 / 0.319 / 0.160 · opacidad de Joaquín con κ 0,3: 0.475 |
| ✔ | P21 | Un rumor no se vuelve seguro por otra relación segura | amistad 0.500 · amistad + mentoría κ 0,3 0.642 · amistad + mentoría segura 0.975 |
| ✔ | P22 | Subir una credibilidad o añadir un dato dudoso no baja a nadie | 3279 valores comparados, ninguno baja |
| ✔ | P23 | Un evento duplicado usa la mayor credibilidad | registro de 0,8 solo 0.112 · con otro de 0,4 0.112 (en otro orden 0.112) |

## Robustez

Combinaciones de λ y δ: 12. Fallos: 0.


## Medición

| Medida | Hay | Entran | % | S mediana | S máxima | Esperado |  |
|---|---|---|---|---|---|---|---|
| Maestros dentro | 328 | 249 | 75,9 % | 0,545 | 0,892 | ≥ 95 % | ✘ |
| Alumnos dentro | 593 | 331 | 55,8 % | 0,359 | 0,975 | ≥ 90 % | ✘ |
| Obras propias dentro | 8336 | 3938 | 47,2 % | 0,950 | 0,974 |  |  |
| Obras del maestro de su época | 18477 | 406 | 2,2 % | 0,092 | 0,532 | S mediana mayor que la de las muy posteriores | ✔ |
| Obras del maestro muy posteriores | 8957 | 4 | 0,0 % | 0,028 | 0,346 |  |  |
| Obras del maestro sin fecha | 4642 | 164 | 3,5 % | 0,140 | 0,532 |  |  |
| Obras de amigos | 41596 | 11 | 0,0 % | 0,017 | 0,476 | ≤ 1 % | ✔ |
| Cónyuges no artistas de amigos | 968 | 0 | 0,0 % | 0,008 | 0,068 | ≤ 0 % | ✔ |
| Compañeros solo por una organización grande | 114051 | 0 | 0,0 % | 0,020 | 0,215 | ≤ 1 % | ✔ |
| Obras coexpuestas de otros autores | 12824 | 16 | 0,1 % | 0,050 | 0,474 |  |  |
| Personas solo por coincidencias | 29876 | 831 | 2,8 % | 0,062 | 0,967 |  |  |
| Maestros ciertos dentro | 182 | 159 | 87,4 % | 0,687 | 0,892 |  |  |
| Alumnos ciertos dentro | 254 | 204 | 80,3 % | 0,465 | 0,975 |  |  |
| Amigos artistas ciertos dentro | 936 | 352 | 37,6 % | 0,269 | 0,977 |  |  |
| Maestros FALSOS dentro | 146 | 90 | 61,6 % | 0,475 | 0,873 |  |  |
| Obras de maestros falsos dentro | 11659 | 43 | 0,4 % | 0,070 | 0,441 |  |  |
| Amigos FALSOS dentro | 1562 | 192 | 12,3 % | 0,164 | 0,967 |  |  |
| Atribuciones FALSAS dentro | 1109 | 356 | 32,1 % | 0,700 | 0,959 |  |  |
| De los maestros que entran, los ciertos | 249 | 159 | 63,9 % | – | – |  |  |
| De los amigos que entran, los ciertos | 544 | 352 | 64,7 % | – | – |  |  |

| Tamaño |  |
|---|---|
| Centrales medidas | 325 |
| Directos (mediana / p95 / máximo) | 24 / 149 / 1000 |
| Candidatos (mediana / p95 / máximo) | 2232 / 4271 / 7693 |
| Nodos dibujados, sin la central (mediana / p95 / máximo) | 20 / 113 / 149 |
| Tiempo de cálculo en ms (mediana / p95 / máximo) | 42,2 / 132,7 / 280,7 |
| Centrales que llenan el máximo | 5 de 325 |
| Centrales con el corte en un empate | 21 de 325 |
| Centrales sin ningún nodo | 0 de 325 |
| Centrales con menos de 3 nodos | 0 de 325 |
| K (credibilidad de lo que lo une) de lo dibujado: mediana / mínimo | 0,87 / 0,31 |
| Nodos dudosos dibujados (K < 0,5) | 108 de 9587 (1,1 %) |

| Clase | % de lo dibujado |
|---|---|
| OBRA_DE_ARTE | 47,5 % |
| PERSONA | 33,1 % |
| ORGANIZACION | 19,4 % |

| Origen | % de lo dibujado |
|---|---|
| DECLARADA | 76,4 % |
| DEDUCIDA | 23,3 % |
| COINCIDENCIAS | 0,3 % |

### Por qué entran

#### Maestros dentro (249): las 20 de más S

| Central | Entra | Clase | S | R | C | K | Origen | Padres | Por qué |
|---|---|---|---|---|---|---|---|---|---|
| C1676 | C0658 | PERSONA | 0,892 | 0,892 | 1,000 | 0,91 | DECLARADA | TA10, MU20, H19175, C0916, C1015 | Mentoría (su maestro; credibilidad 0,85) · 1 exposición juntos |
| C1688 | C0054 | PERSONA | 0,882 | 0,882 | 1,000 | 0,91 | DECLARADA | TA02, MU04, C0162, C0693 | Mentoría (su maestro; credibilidad 0,85) · 1 exposición juntos |
| C1692 | C0014 | PERSONA | 0,875 | 0,875 | 1,000 | 0,90 | DECLARADA | TA10, GA04, MU14, MU13 | Mentoría (su maestro; credibilidad 0,85) |
| C0061 | C0850 | PERSONA | 0,873 | 0,873 | 1,000 | 0,90 | DECLARADA | TA23, MU13, C0051, CI01 | Mentoría (su maestro; credibilidad 0,85) |
| C0386 | C0003 | PERSONA | 0,873 | 0,873 | 1,000 | 0,89 | DECLARADA | C1028, MU01, AC01, H16170, C0764, y 1 más | Mentoría (su maestro; credibilidad 0,85) · 1 exposición juntos |
| C0537 | C0001 | PERSONA | 0,872 | 0,872 | 1,000 | 0,89 | DECLARADA | TA36, H08117, MU12, MU11, C1658 | Mentoría (su maestro; credibilidad 0,85) |
| C0956 | C0098 | PERSONA | 0,870 | 0,870 | 1,000 | 0,90 | DECLARADA | TA10, MU13, C0019, C1091 | Mentoría (su maestro; credibilidad 0,85) |
| C0530 | C0032 | PERSONA | 0,870 | 0,870 | 1,000 | 0,90 | DECLARADA | TA30, GA07, C0006, P0030 | Mentoría (su maestro; credibilidad 0,85) |
| C0485 | C0031 | PERSONA | 0,865 | 0,865 | 1,000 | 0,89 | DECLARADA | TA16, GA04, C0020, C0024, C1260 | Mentoría (su maestro; credibilidad 0,85) |
| C0533 | C1021 | PERSONA | 0,864 | 0,864 | 1,000 | 0,89 | DECLARADA | TA04, CI05, CI20, C1679 | Mentoría (su maestro; credibilidad 0,85) |
| C1527 | C0042 | PERSONA | 0,863 | 0,863 | 1,000 | 0,89 | DECLARADA | TA40, GA37 | Mentoría (su maestro; credibilidad 0,85) |
| C0976 | C0479 | PERSONA | 0,862 | 0,862 | 1,000 | 0,89 | DECLARADA | TA02, MU06 | Mentoría (su maestro; credibilidad 0,85) |
| C0156 | C0315 | PERSONA | 0,862 | 0,862 | 1,000 | 0,89 | DECLARADA | TA25, MU13, C1982, C0930 | Mentoría (su maestro; credibilidad 0,85) |
| C0402 | C1111 | PERSONA | 0,861 | 0,861 | 1,000 | 0,89 | DECLARADA | TA28, MU18, C1526 | Mentoría (su maestro; credibilidad 0,85) |
| C1521 | C0554 | PERSONA | 0,861 | 0,861 | 1,000 | 0,89 | DECLARADA | TA20, MU10 | Mentoría (su maestro; credibilidad 0,85) |
| C1967 | C0705 | PERSONA | 0,860 | 0,860 | 1,000 | 0,89 | DECLARADA | TA27 | Mentoría (su maestro; credibilidad 0,85) |
| C1554 | C0055 | PERSONA | 0,860 | 0,860 | 1,000 | 0,89 | DECLARADA | TA22 | Mentoría (su maestro; credibilidad 0,85) |
| C0432 | C0902 | PERSONA | 0,860 | 0,860 | 1,000 | 0,89 | DECLARADA | TA04, AC03, CI17 | Mentoría (su maestro; credibilidad 0,85) |
| C1205 | C1528 | PERSONA | 0,859 | 0,859 | 1,000 | 0,89 | DECLARADA | TA07 | Mentoría (su maestro; credibilidad 0,85) |
| C0435 | C1686 | PERSONA | 0,859 | 0,859 | 1,000 | 0,89 | DECLARADA | TA32, MU13 | Mentoría (su maestro; credibilidad 0,85) |

#### Maestros dentro: los que se quedan fuera (79)

| Central | Fuera | S | K | Puesto en el orden | ¿La central llena el máximo? |
|---|---|---|---|---|---|
| C0245 | C1015 | 0,298 | 0,31 | 44 | no |
| C0514 | C0001 | 0,296 | 0,31 | 7 | no |
| C0009 | C0015 | 0,294 | 0,31 | 142 | no |
| C1611 | C0072 | 0,291 | 0,30 | 22 | no |
| C1248 | C1758 | 0,290 | 0,30 | 11 | no |
| C0724 | C0023 | 0,289 | 0,30 | 13 | no |
| C0144 | C0001 | 0,289 | 0,30 | 33 | no |
| C0010 | C0447 | 0,287 | 0,30 | 149 | no |
| C1040 | C0116 | 0,285 | 0,30 | 21 | no |
| C0474 | C0023 | 0,285 | 0,30 | 28 | no |
| C0692 | C0078 | 0,284 | 0,29 | 16 | no |
| C0278 | C0011 | 0,284 | 0,30 | 36 | no |
| C0520 | C1108 | 0,284 | 0,30 | 35 | no |
| C1040 | C0010 | 0,283 | 0,30 | 22 | no |
| C0085 | C0003 | 0,283 | 0,30 | 57 | no |
| C0553 | C0760 | 0,280 | 0,29 | 15 | no |
| C0514 | C0005 | 0,277 | 0,29 | 8 | no |
| C0177 | C0960 | 0,275 | 0,29 | 30 | no |
| C1317 | C1059 | 0,274 | 0,29 | 16 | no |
| C0402 | C0150 | 0,272 | 0,29 | 32 | no |

#### Alumnos dentro (331): las 20 de más S

| Central | Entra | Clase | S | R | C | K | Origen | Padres | Por qué |
|---|---|---|---|---|---|---|---|---|---|
| C0005 | C0562 | PERSONA | 0,975 | 0,975 | 1,000 | 0,98 | DECLARADA | C0039, H14497, C0935, C0105, MU08, y 11 más | Pintura (credibilidad 0,95), Mentoría (su aprendiz; credibilidad 0,25) |
| C0001 | C0748 | PERSONA | 0,708 | 0,708 | 1,000 | 0,81 | DECLARADA | TA36, H16054, H20864, C1966, GA28, y 14 más | Mentoría (su aprendiz; credibilidad 0,70) · 1 exposición juntos |
| C0001 | C0310 | PERSONA | 0,686 | 0,686 | 1,000 | 0,86 | DECLARADA | TA36, C1993, C1449, C0010, MU03, y 5 más | Mentoría (su aprendiz; credibilidad 0,85) |
| C0003 | C0386 | PERSONA | 0,681 | 0,681 | 1,000 | 0,83 | DECLARADA | C1638, H03507, C1028, MU01, C0892, y 18 más | Mentoría (su aprendiz; credibilidad 0,85) · 1 exposición juntos |
| C0001 | C0537 | PERSONA | 0,664 | 0,664 | 1,000 | 0,82 | DECLARADA | TA36, H08117, MU12, C1966, MU11, y 13 más | Mentoría (su aprendiz; credibilidad 0,85) |
| C0018 | C0793 | PERSONA | 0,658 | 0,658 | 1,000 | 0,86 | DECLARADA | TA11, MU06, MU10, C1237, C0005, y 7 más | Mentoría (su aprendiz; credibilidad 0,85) |
| C0004 | C0007 | PERSONA | 0,650 | 0,650 | 1,000 | 0,79 | DECLARADA | H17415, GA19, GA37, C1796, C1185, y 1 más | Mentoría (su aprendiz; credibilidad 0,50) · 2 exposiciones juntos |
| C0001 | C0188 | PERSONA | 0,645 | 0,645 | 1,000 | 0,86 | DECLARADA | MU11, C0026, C0278, C0164, C0147, y 7 más | Mentoría (su aprendiz; credibilidad 0,85) |
| C0011 | C0292 | PERSONA | 0,645 | 0,645 | 1,000 | 0,81 | DECLARADA | TA10, MU21, MU22, MU13, C1023, y 5 más | Mentoría (su aprendiz; credibilidad 0,70) · 2 exposiciones juntos |
| C0098 | C0393 | PERSONA | 0,644 | 0,644 | 1,000 | 0,81 | DECLARADA | TA10, H21706, MU14, C0409, C0956, y 1 más | Mentoría (su aprendiz; credibilidad 0,85) |
| C0019 | C0661 | PERSONA | 0,643 | 0,643 | 1,000 | 0,79 | DECLARADA | H01335, TA01, C0709, C0176, C0255, y 2 más | Mentoría (su aprendiz; credibilidad 0,70) |
| C0003 | C0020 | PERSONA | 0,641 | 0,641 | 1,000 | 0,73 | DECLARADA | C0790, C1004, C1600, C1826, MU13, y 16 más | Mentoría (su aprendiz; credibilidad 0,50) |
| C0001 | C1127 | PERSONA | 0,637 | 0,637 | 1,000 | 0,78 | DECLARADA | TA36, GA11, C0461, C0261, C1966, y 9 más | Mentoría (su aprendiz; credibilidad 0,70) |
| C0018 | C0105 | PERSONA | 0,635 | 0,635 | 1,000 | 0,85 | DECLARADA | TA11, C0005, MU10, C0093, C0793, y 2 más | Mentoría (su aprendiz; credibilidad 0,85) |
| C0005 | C0397 | PERSONA | 0,635 | 0,635 | 1,000 | 0,81 | DECLARADA | MU08, MU14, C0001, C0481, C0983, y 2 más | Mentoría (su aprendiz; credibilidad 0,85) · 1 exposición juntos |
| C0003 | C1961 | PERSONA | 0,631 | 0,631 | 1,000 | 0,85 | DECLARADA | TA14, GA40 | Mentoría (su aprendiz; credibilidad 0,85) |
| C0019 | C0255 | PERSONA | 0,629 | 0,629 | 1,000 | 0,86 | DECLARADA | TA01, MU14, C0377, C0176, C0661, y 2 más | Mentoría (su aprendiz; credibilidad 0,85) |
| C0005 | C0220 | PERSONA | 0,628 | 0,628 | 1,000 | 0,87 | DECLARADA | TA13, MU22, AC02, H17542, C0703, y 1 más | Mentoría (su aprendiz; credibilidad 0,85) · 1 exposición juntos |
| C0003 | C0656 | PERSONA | 0,624 | 0,624 | 1,000 | 0,75 | DECLARADA | H04164, C1680 | Mentoría (su aprendiz; credibilidad 0,85) |
| C1548 | C0715 | PERSONA | 0,622 | 0,622 | 1,000 | 0,84 | DECLARADA | TA23, AC03, C0003 | Mentoría (su aprendiz; credibilidad 0,85) |

#### Alumnos dentro: los que se quedan fuera (262)

| Central | Fuera | S | K | Puesto en el orden | ¿La central llena el máximo? |
|---|---|---|---|---|---|
| C0001 | C0293 | 0,586 | 0,76 | 151 | sí |
| C0001 | C1550 | 0,576 | 0,77 | 153 | sí |
| C0001 | C1416 | 0,569 | 0,68 | 154 | sí |
| C0001 | C0673 | 0,557 | 0,77 | 159 | sí |
| C0001 | C1495 | 0,550 | 0,76 | 162 | sí |
| C0001 | C1649 | 0,550 | 0,82 | 163 | sí |
| C0001 | C0944 | 0,540 | 0,80 | 165 | sí |
| C0001 | C0948 | 0,540 | 0,72 | 167 | sí |
| C0001 | C1477 | 0,521 | 0,84 | 177 | sí |
| C0001 | C0545 | 0,507 | 0,64 | 184 | sí |
| C0001 | C0094 | 0,501 | 0,65 | 189 | sí |
| C0001 | C0298 | 0,491 | 0,71 | 196 | sí |
| C0001 | C0109 | 0,478 | 0,69 | 202 | sí |
| C0001 | C0392 | 0,474 | 0,65 | 206 | sí |
| C0001 | C1286 | 0,472 | 0,70 | 207 | sí |
| C0001 | C0214 | 0,471 | 0,59 | 208 | sí |
| C0001 | C1365 | 0,470 | 0,71 | 210 | sí |
| C0001 | C0335 | 0,467 | 0,69 | 212 | sí |
| C0001 | C1821 | 0,464 | 0,68 | 215 | sí |
| C0001 | C0043 | 0,459 | 0,56 | 218 | sí |

#### Obras propias dentro (3938): las 20 de más S

| Central | Entra | Clase | S | R | C | K | Origen | Padres | Por qué |
|---|---|---|---|---|---|---|---|---|---|
| C0768 | H05123 | OBRA_DE_ARTE | 0,974 | 0,974 | 1,000 | 0,97 | DECLARADA | H06030, H14840, GA08, GA17, MU11 | Pintura (credibilidad 0,95) · 4 exposiciones juntos |
| C1123 | H13348 | OBRA_DE_ARTE | 0,971 | 0,971 | 1,000 | 0,97 | DECLARADA | H01339, H00414, GA31, GA39 | Pintura (credibilidad 0,95) · 2 exposiciones juntos |
| C0942 | H20952 | OBRA_DE_ARTE | 0,971 | 0,971 | 1,000 | 0,97 | DECLARADA | H06930, GA19, H09199, GA08 | Pintura (credibilidad 0,95) · 4 exposiciones juntos |
| C1944 | H09629 | OBRA_DE_ARTE | 0,970 | 0,970 | 1,000 | 0,97 | DECLARADA | H21329, GA34, GA27, MU25 | Creación (credibilidad 0,95) · 4 exposiciones juntos |
| C1111 | H02412 | OBRA_DE_ARTE | 0,970 | 0,970 | 1,000 | 0,97 | DECLARADA | H12517, GA06, MU03, GA03, C0003 | Pintura (credibilidad 0,95) · 3 exposiciones juntos |
| C1167 | H00456 | OBRA_DE_ARTE | 0,970 | 0,970 | 1,000 | 0,97 | DECLARADA | H00849, H03763, GA24, GA03 | Pintura (credibilidad 0,95) · 2 exposiciones juntos |
| C0660 | H19594 | OBRA_DE_ARTE | 0,969 | 0,969 | 1,000 | 0,97 | DECLARADA | H11947, H04683, GA37 | Pintura (credibilidad 0,95) · 2 exposiciones juntos |
| C0723 | H10352 | OBRA_DE_ARTE | 0,969 | 0,969 | 1,000 | 0,97 | DECLARADA | H03954, GA10, GA35 | Creación (credibilidad 0,95) · 3 exposiciones juntos |
| C1544 | H11752 | OBRA_DE_ARTE | 0,969 | 0,969 | 1,000 | 0,97 | DECLARADA | H19920, GA23, MU09 | Pintura (credibilidad 0,95) · 3 exposiciones juntos |
| C1961 | H21756 | OBRA_DE_ARTE | 0,968 | 0,968 | 1,000 | 0,97 | DECLARADA | H13673, GA40, GA22 | Pintura (credibilidad 0,95) · 3 exposiciones juntos |
| C0825 | H08388 | OBRA_DE_ARTE | 0,968 | 0,968 | 1,000 | 0,97 | DECLARADA | GA28, MU12, H16486, MU05, GA18, y 4 más | Pintura (credibilidad 0,95) · 5 exposiciones juntos |
| C0544 | H18874 | OBRA_DE_ARTE | 0,968 | 0,968 | 1,000 | 0,97 | DECLARADA | H14152, GA36, H08283 | Creación (credibilidad 0,95) · 3 exposiciones juntos |
| C0960 | H19972 | OBRA_DE_ARTE | 0,967 | 0,967 | 1,000 | 0,97 | DECLARADA | H12869, GA21, GA30 | Pintura (credibilidad 0,95) · 2 exposiciones juntos |
| C0611 | H13519 | OBRA_DE_ARTE | 0,967 | 0,967 | 1,000 | 0,97 | DECLARADA | H00234, GA06, H20094 | Diseño (credibilidad 0,95) · 2 exposiciones juntos |
| C1077 | H10686 | OBRA_DE_ARTE | 0,967 | 0,967 | 1,000 | 0,97 | DECLARADA | MU01, MU16, MU21, MU14 | Pintura (credibilidad 0,95) · 5 exposiciones juntos |
| C1357 | H21353 | OBRA_DE_ARTE | 0,967 | 0,967 | 1,000 | 0,97 | DECLARADA | H04963, GA01, MU10, MU13 | Pintura (credibilidad 0,95) · 2 exposiciones juntos |
| C1107 | H09870 | OBRA_DE_ARTE | 0,967 | 0,967 | 1,000 | 0,97 | DECLARADA | H07964, GA26, GA32 | Pintura (credibilidad 0,95) · 2 exposiciones juntos |
| C1315 | H16685 | OBRA_DE_ARTE | 0,966 | 0,966 | 1,000 | 0,97 | DECLARADA | H19068, GA10, GA12 | Creación (credibilidad 0,95) · 3 exposiciones juntos |
| C0960 | H12471 | OBRA_DE_ARTE | 0,966 | 0,966 | 1,000 | 0,97 | DECLARADA | H15109, GA28, GA21 | Pintura (credibilidad 0,95) · 2 exposiciones juntos |
| C1118 | H07111 | OBRA_DE_ARTE | 0,966 | 0,966 | 1,000 | 0,97 | DECLARADA | H19948, GA35, MU18 | Pintura (credibilidad 0,95) · 3 exposiciones juntos |

#### Obras del maestro de su época (406): las 20 de más S

| Central | Entra | Clase | S | R | C | K | Origen | Padres | Por qué |
|---|---|---|---|---|---|---|---|---|---|
| C0377 | H17712 | OBRA_DE_ARTE | 0,532 | 0,585 | 0,910 | 0,76 | DEDUCIDA | C0850, GA24 | Pintura de C0850 (su maestro) · Exposición de GA24 (Exposición) |
| C1680 | H09602 | OBRA_DE_ARTE | 0,495 | 0,544 | 0,910 | 0,75 | DEDUCIDA | C0028, C0341 | Creación de C0028 (su maestro) · Diseño de C0341 (Diseño) |
| C0094 | H10279 | OBRA_DE_ARTE | 0,478 | 0,525 | 0,910 | 0,68 | DEDUCIDA | C0653, GA26 | Diseño de C0653 (su maestro) · Exposición de GA26 (Fundación) |
| C0272 | H07613 | OBRA_DE_ARTE | 0,476 | 0,523 | 0,910 | 0,80 | DEDUCIDA | C0015, C0005 | Creación de C0015 (su maestro) · Pintura de C0005 (Amistad) |
| C1302 | H02272 | OBRA_DE_ARTE | 0,470 | 0,517 | 0,910 | 0,67 | DEDUCIDA | C0876, MU13 | Pintura de C0876 (su maestro) · Exposición de MU13 (Exposición) |
| C1688 | H19637 | OBRA_DE_ARTE | 0,451 | 0,492 | 0,915 | 0,85 | DEDUCIDA | C0054, MU04, C0162 | Diseño de C0054 (su maestro) · Exposición de MU04 (Exposición) · Exposición de C0162 (Amistad) · Coinciden en 1 exposición |
| C1688 | H09584 | OBRA_DE_ARTE | 0,445 | 0,628 | 0,709 | 0,81 | DEDUCIDA | C0054, C0187 | Creación de C0054 (su maestro) · Exposición de C0187 (Amistad) |
| C1916 | H16879 | OBRA_DE_ARTE | 0,441 | 0,485 | 0,910 | 0,74 | DEDUCIDA | C0472, MU13 | Creación de C0472 (su maestro) · Exposición de MU13 (Exposición) |
| C0094 | H01801 | OBRA_DE_ARTE | 0,439 | 0,483 | 0,910 | 0,63 | DEDUCIDA | C0653, GA26 | Diseño de C0653 (su maestro) · Exposición de GA26 (Fundación) |
| C0386 | H21025 | OBRA_DE_ARTE | 0,435 | 0,621 | 0,700 | 0,81 | DEDUCIDA | C0285 | Pintura de C0285 (su maestro) |
| C0533 | H05192 | OBRA_DE_ARTE | 0,434 | 0,618 | 0,702 | 0,81 | DEDUCIDA | C1021, C1679 | Creación de C1021 (su maestro) · Exposición de C1679 (Amistad) |
| C0432 | H17005 | OBRA_DE_ARTE | 0,434 | 0,620 | 0,700 | 0,82 | DEDUCIDA | C0902 | Pintura de C0902 (su maestro) |
| C1943 | H08822 | OBRA_DE_ARTE | 0,434 | 0,620 | 0,700 | 0,82 | DEDUCIDA | C0190 | Diseño de C0190 (su maestro) |
| C0870 | H16201 | OBRA_DE_ARTE | 0,433 | 0,619 | 0,700 | 0,81 | DEDUCIDA | C0203 | Pintura de C0203 (su maestro) |
| C1226 | H13519 | OBRA_DE_ARTE | 0,433 | 0,619 | 0,700 | 0,81 | DEDUCIDA | C0611 | Diseño de C0611 (su maestro) |
| C1943 | H12289 | OBRA_DE_ARTE | 0,433 | 0,619 | 0,700 | 0,81 | DEDUCIDA | C0190 | Diseño de C0190 (su maestro) |
| C1223 | H01838 | OBRA_DE_ARTE | 0,433 | 0,619 | 0,700 | 0,81 | DEDUCIDA | C0819 | Pintura de C0819 (su maestro) |
| C0976 | H14753 | OBRA_DE_ARTE | 0,433 | 0,619 | 0,700 | 0,81 | DEDUCIDA | C0479 | Pintura de C0479 (su maestro) |
| C0236 | H08297 | OBRA_DE_ARTE | 0,433 | 0,619 | 0,700 | 0,81 | DEDUCIDA | C0747 | Pintura de C0747 (su maestro) |
| C0094 | H16153 | OBRA_DE_ARTE | 0,433 | 0,476 | 0,910 | 0,62 | DEDUCIDA | C0653, GA26 | Diseño de C0653 (su maestro) · Exposición de GA26 (Fundación) |

#### Obras del maestro muy posteriores (4)

| Central | Entra | Clase | S | R | C | K | Origen | Padres | Por qué |
|---|---|---|---|---|---|---|---|---|---|
| C0458 | H02186 | OBRA_DE_ARTE | 0,346 | 0,374 | 0,926 | 0,83 | DEDUCIDA | H14400, H07994, GA33, C0004 | Exposición de H14400 (Pintura) · Exposición de H07994 (Pintura) · Exposición de GA33 (Exposición) · Creación de C0004 (su maestro) · Coinciden en 1 exposición |
| C1485 | H12786 | OBRA_DE_ARTE | 0,312 | 0,343 | 0,910 | 0,62 | DEDUCIDA | C1477, C0002 | Creación de C1477 (Colaboración) · Creación de C0002 (su maestro) |
| C1680 | H04164 | OBRA_DE_ARTE | 0,312 | 0,343 | 0,910 | 0,62 | DEDUCIDA | C0656, C0003 | Diseño de C0656 (Colaboración) · Creación de C0003 (su maestro) |
| C1676 | H13098 | OBRA_DE_ARTE | 0,306 | 0,333 | 0,918 | 0,83 | DEDUCIDA | C0658, MU20, H19175, C0916 | Diseño de C0658 (su maestro) · Exposición de MU20 (Exposición) · Exposición de H19175 (Pintura) · Exposición de C0916 (Pintura) · Coinciden en 1 exposición |

#### Obras del maestro sin fecha (164): las 20 de más S

| Central | Entra | Clase | S | R | C | K | Origen | Padres | Por qué |
|---|---|---|---|---|---|---|---|---|---|
| C0386 | H03818 | OBRA_DE_ARTE | 0,532 | 0,583 | 0,913 | 0,74 | DEDUCIDA | C0285, MU01, H16170, C0003 | Pintura de C0285 (su maestro) · Exposición de MU01 (Exposición) · Exposición de H16170 (Pintura) · Exposición de C0003 (su maestro) · Coinciden en 1 exposición |
| C0453 | H07356 | OBRA_DE_ARTE | 0,530 | 0,582 | 0,910 | 0,82 | DEDUCIDA | C0020, C0014 | Creación de C0020 (su maestro) · Pintura de C0014 (Pintura) |
| C1521 | H06230 | OBRA_DE_ARTE | 0,510 | 0,561 | 0,910 | 0,80 | DEDUCIDA | C0554, MU10 | Pintura de C0554 (su maestro) · Exposición de MU10 (Exposición) |
| C1804 | H13794 | OBRA_DE_ARTE | 0,476 | 0,522 | 0,911 | 0,68 | DEDUCIDA | C0832, MU18, C0086 | Diseño de C0832 (su maestro) · Exposición de MU18 (Exposición) · Exposición de C0086 (su maestro) |
| C1943 | H21111 | OBRA_DE_ARTE | 0,434 | 0,620 | 0,700 | 0,82 | DEDUCIDA | C0190 | Diseño de C0190 (su maestro) |
| C0402 | H12517 | OBRA_DE_ARTE | 0,434 | 0,619 | 0,700 | 0,81 | DEDUCIDA | C1111 | Pintura de C1111 (su maestro) |
| C1782 | H09050 | OBRA_DE_ARTE | 0,433 | 0,619 | 0,700 | 0,81 | DEDUCIDA | C1265 | Pintura de C1265 (su maestro) |
| C1226 | H09946 | OBRA_DE_ARTE | 0,432 | 0,618 | 0,700 | 0,81 | DEDUCIDA | C0611 | Diseño de C0611 (su maestro) |
| C1354 | H20972 | OBRA_DE_ARTE | 0,432 | 0,617 | 0,700 | 0,81 | DEDUCIDA | C1668 | Pintura de C1668 (su maestro) |
| C0477 | H00985 | OBRA_DE_ARTE | 0,431 | 0,616 | 0,700 | 0,81 | DEDUCIDA | C0781 | Pintura de C0781 (su maestro) |
| C1354 | H08709 | OBRA_DE_ARTE | 0,431 | 0,616 | 0,700 | 0,81 | DEDUCIDA | C1668 | Pintura de C1668 (su maestro) |
| C0341 | H03535 | OBRA_DE_ARTE | 0,430 | 0,614 | 0,700 | 0,81 | DEDUCIDA | C0471 | Pintura de C0471 (su maestro) |
| C1063 | H06955 | OBRA_DE_ARTE | 0,430 | 0,614 | 0,700 | 0,81 | DEDUCIDA | C1243 | Diseño de C1243 (su maestro) |
| C1705 | H07573 | OBRA_DE_ARTE | 0,430 | 0,614 | 0,700 | 0,81 | DEDUCIDA | C0797 | Creación de C0797 (su maestro) |
| C0477 | H00599 | OBRA_DE_ARTE | 0,430 | 0,614 | 0,700 | 0,81 | DEDUCIDA | C0781 | Pintura de C0781 (su maestro) |
| C0477 | H12348 | OBRA_DE_ARTE | 0,430 | 0,614 | 0,700 | 0,81 | DEDUCIDA | C0781 | Pintura de C0781 (su maestro) |
| C1545 | H10495 | OBRA_DE_ARTE | 0,430 | 0,614 | 0,700 | 0,81 | DEDUCIDA | C0714 | Diseño de C0714 (su maestro) |
| C1545 | H14233 | OBRA_DE_ARTE | 0,430 | 0,614 | 0,700 | 0,81 | DEDUCIDA | C0714 | Diseño de C0714 (su maestro) |
| C0320 | H10691 | OBRA_DE_ARTE | 0,430 | 0,614 | 0,700 | 0,81 | DEDUCIDA | C0404 | Diseño de C0404 (su maestro) |
| C1205 | H05064 | OBRA_DE_ARTE | 0,430 | 0,614 | 0,700 | 0,81 | DEDUCIDA | C1528 | Pintura de C1528 (su maestro) |

#### Obras de amigos (11)

| Central | Entra | Clase | S | R | C | K | Origen | Padres | Por qué |
|---|---|---|---|---|---|---|---|---|---|
| C0272 | H07613 | OBRA_DE_ARTE | 0,476 | 0,523 | 0,910 | 0,80 | DEDUCIDA | C0015, C0005 | Creación de C0015 (su maestro) · Pintura de C0005 (Amistad) |
| C0455 | H00767 | OBRA_DE_ARTE | 0,377 | 0,414 | 0,910 | 0,53 | DEDUCIDA | C0511, C1474 | Creación de C0511 (su maestro) · Diseño de C1474 (Amistad) |
| C0453 | H05876 | OBRA_DE_ARTE | 0,365 | 0,401 | 0,910 | 0,59 | DEDUCIDA | C0020, C0427 | Creación de C0020 (su maestro) · Diseño de C0427 (Amistad) |
| C1190 | H06685 | OBRA_DE_ARTE | 0,315 | 0,449 | 0,700 | 0,80 | DEDUCIDA | C0158 | Creación de C0158 (Colaboración, Amistad) |
| C0976 | H12440 | OBRA_DE_ARTE | 0,309 | 0,441 | 0,700 | 0,79 | DEDUCIDA | C1607 | Creación de C1607 (Colaboración, Amistad) |
| C0244 | H02688 | OBRA_DE_ARTE | 0,309 | 0,339 | 0,910 | 0,43 | DEDUCIDA | C0131, C0564 | Creación de C0131 (su maestro) · Pintura de C0564 (Amistad) |
| C1922 | H02336 | OBRA_DE_ARTE | 0,308 | 0,440 | 0,700 | 0,79 | DEDUCIDA | C0556 | Pintura de C0556 (Colaboración, Amistad) |
| C1922 | H21531 | OBRA_DE_ARTE | 0,308 | 0,440 | 0,700 | 0,79 | DEDUCIDA | C0556 | Pintura de C0556 (Colaboración, Amistad) |
| C1922 | H06447 | OBRA_DE_ARTE | 0,308 | 0,440 | 0,700 | 0,79 | DEDUCIDA | C0556 | Pintura de C0556 (Colaboración, Amistad) |
| C1922 | H19511 | OBRA_DE_ARTE | 0,307 | 0,439 | 0,700 | 0,78 | DEDUCIDA | C0556 | Pintura de C0556 (Colaboración, Amistad) |
| C1922 | H08059 | OBRA_DE_ARTE | 0,307 | 0,439 | 0,700 | 0,78 | DEDUCIDA | C0556 | Creación de C0556 (Colaboración, Amistad) |

#### Obras coexpuestas de otros autores (16)

| Central | Entra | Clase | S | R | C | K | Origen | Padres | Por qué |
|---|---|---|---|---|---|---|---|---|---|
| C0341 | H09921 | OBRA_DE_ARTE | 0,464 | 0,502 | 0,924 | 0,76 | DEDUCIDA | C0148, H09602, H18214, GA35 | Creación de C0148 (Colaboración) · Exposición de H09602 (Diseño) · Exposición de H18214 (Diseño) · Exposición de GA35 (Exposición) · Coinciden en 1 exposición |
| C0729 | H08885 | OBRA_DE_ARTE | 0,401 | 0,433 | 0,926 | 0,94 | DEDUCIDA | C0005, H19377, H20829, GA01 | Pintura de C0005 (Pintura) · Exposición de H19377 (Pintura) · Exposición de H20829 (Pintura) · Exposición de GA01 (Exposición) · Coinciden en 1 exposición |
| C1875 | H04134 | OBRA_DE_ARTE | 0,377 | 0,414 | 0,912 | 0,78 | DEDUCIDA | C0905, MU10, H00825, C0244, C1240 | Pintura de C0905 (Colaboración) · Exposición de MU10 (Exposición) · Exposición de H00825 (Creación) · Exposición de C0244 (Amistad) · Exposición de C1240 (Amistad) · … · Coinciden en 1 exposición |
| C1676 | H20654 | OBRA_DE_ARTE | 0,366 | 0,399 | 0,918 | 0,88 | DEDUCIDA | C0916, MU20, H19175, C0658 | Pintura de C0916 (Pintura) · Exposición de MU20 (Exposición) · Exposición de H19175 (Pintura) · Exposición de C0658 (su maestro) · Coinciden en 1 exposición |
| C0810 | H15597 | OBRA_DE_ARTE | 0,365 | 0,401 | 0,911 | 0,75 | DEDUCIDA | C0166, MU13 | Creación de C0166 (Colaboración) · Exposición de MU13 (Exposición) · Coinciden en 1 exposición |
| C0905 | H00825 | OBRA_DE_ARTE | 0,351 | 0,385 | 0,912 | 0,70 | DEDUCIDA | C1875, MU10, H04134, C0481 | Creación de C1875 (Colaboración) · Exposición de MU10 (Exposición) · Exposición de H04134 (Pintura) · Exposición de C0481 (Amistad) · Coinciden en 1 exposición |
| C0729 | H03743 | OBRA_DE_ARTE | 0,346 | 0,375 | 0,923 | 0,93 | DEDUCIDA | C0005, H05366, H18306, GA01 | Pintura de C0005 (Pintura) · Exposición de H05366 (Pintura) · Exposición de H18306 (Pintura) · Exposición de GA01 (Exposición) · Coinciden en 1 exposición |
| C0272 | H04701 | OBRA_DE_ARTE | 0,342 | 0,370 | 0,926 | 0,92 | DEDUCIDA | H13178, H06067, GA05, MU14 | Exposición de H13178 (Pintura) · Exposición de H06067 (Pintura) · Exposición de GA05 (Exposición) · Exposición de MU14 (Exposición) · Coinciden en 1 exposición |
| C0072 | H05524 | OBRA_DE_ARTE | 0,331 | 0,361 | 0,917 | 0,64 | DEDUCIDA | C0835, MU05 | Creación de C0835 (Colaboración) · Exposición de MU05 (Exposición) · Coinciden en 1 exposición |
| C1693 | H17308 | OBRA_DE_ARTE | 0,326 | 0,352 | 0,927 | 0,87 | DEDUCIDA | H02010, H18562, GA02, GA33, C0896 | Exposición de H02010 (Pintura) · Exposición de H18562 (Pintura) · Exposición de GA02 (Exposición) · Exposición de GA33 (Exposición) · Exposición de C0896 (su aprendiz) · … · Coinciden en 1 exposición |
| C0976 | H05488 | OBRA_DE_ARTE | 0,325 | 0,356 | 0,911 | 0,73 | DEDUCIDA | C0416, MU18, C0687 | Creación de C0416 (Colaboración) · Exposición de MU18 (Exposición) · Exposición de C0687 (Amistad) · Coinciden en 1 exposición |
| C0133 | H12371 | OBRA_DE_ARTE | 0,321 | 0,347 | 0,926 | 0,84 | DEDUCIDA | H12941, GA35, H13708, C0180 | Exposición de H12941 (Pintura) · Exposición de GA35 (Exposición) · Exposición de H13708 (Pintura) · Pintura de C0180 (Amistad) · Coinciden en 1 exposición |
| C1111 | H14199 | OBRA_DE_ARTE | 0,308 | 0,332 | 0,926 | 0,90 | DEDUCIDA | H12517, H02412, GA03, C0003 | Exposición de H12517 (Pintura) · Exposición de H02412 (Pintura) · Exposición de GA03 (Exposición) · Creación de C0003 (Amistad) · Coinciden en 1 exposición |
| C1302 | H12209 | OBRA_DE_ARTE | 0,306 | 0,331 | 0,927 | 0,89 | DEDUCIDA | H20026, H14869, GA16, MU13, C0876 | Exposición de H20026 (Pintura) · Exposición de H14869 (Pintura) · Exposición de GA16 (Exposición) · Exposición de MU13 (Exposición) · Exposición de C0876 (su maestro) · … · Coinciden en 1 exposición |
| C0551 | H00835 | OBRA_DE_ARTE | 0,303 | 0,328 | 0,922 | 0,91 | DEDUCIDA | C0002, H03207, GA22 | Creación de C0002 (Creación) · Exposición de H03207 (Pintura) · Exposición de GA22 (Exposición) · Coinciden en 1 exposición |
| C0386 | H10151 | OBRA_DE_ARTE | 0,301 | 0,327 | 0,922 | 0,82 | DEDUCIDA | H06641, C0882, GA38 | Exposición de H06641 (Pintura) · Creación de C0882 (Amistad) · Exposición de GA38 (Exposición) · Coinciden en 1 exposición |

#### Personas solo por coincidencias (831): las 20 de más S

| Central | Entra | Clase | S | R | C | K | Origen | Padres | Por qué |
|---|---|---|---|---|---|---|---|---|---|
| C0002 | C0001 | PERSONA | 0,967 | 0,967 | 1,000 | 0,97 | DEDUCIDA | H02101, H18478, C0188, H09446, H19281, y 24 más | Pintura de H02101 (Creación) · Creación de H18478 (Creación) · Mentoría de C0188 (Creación) · Pintura de H09446 (Creación) · Pintura de H19281 (Creación) · … · Coinciden en 1 evento |
| C0001 | C0002 | PERSONA | 0,950 | 0,950 | 1,000 | 0,96 | DEDUCIDA | C0079, H02101, H18478, H15745, H09446, y 24 más | Creación de C0079 (Colaboración) · Creación de H02101 (Pintura) · Creación de H18478 (Creación) · Creación de H15745 (Creación) · Creación de H09446 (Pintura) · … · Coinciden en 1 evento |
| C0001 | C0031 | PERSONA | 0,801 | 0,802 | 1,000 | 0,93 | DEDUCIDA | C0652, C0915, H06660, H01731, C0010, y 15 más | Pintura de C0652 (Creación) · Pintura de C0915 (Pintura) · Creación de H06660 (Creación) · Exposición de H01731 (Pintura) · Pintura de C0010 (Pintura) · … · Coinciden en 2 exposiciones |
| C0009 | C0005 | PERSONA | 0,788 | 0,788 | 1,000 | 0,84 | DEDUCIDA | C0781, H18003, H16079, C0935, H02016, y 10 más | Pintura de C0781 (Colaboración) · Pintura de H18003 (Creación) · Pintura de H16079 (Creación) · Pintura de C0935 (Pintura) · Pintura de H02016 (Creación) · … · Coinciden en 1 evento |
| C0010 | C0022 | PERSONA | 0,787 | 0,787 | 1,000 | 0,88 | DEDUCIDA | C0180, C0251, H12063, H12941, GA23, y 9 más | Creación de C0180 (Pintura, Amistad) · Creación de C0251 (Pintura) · Creación de H12063 (Pintura) · Exposición de H12941 (Creación) · Exposición de GA23 (Exposición) · … · Coinciden en 2 eventos |
| C0001 | C0052 | PERSONA | 0,776 | 0,776 | 1,000 | 0,87 | DEDUCIDA | H21998, H07117, TA36, H01021, C0933, y 21 más | Pintura de H21998 (Creación) · Creación de H07117 (Pintura) · Mentoría de TA36 (Mentoría) · Creación de H01021 (Pintura) · Exposición de C0933 (Pintura) · … · Coinciden en 1 exposición |
| C0022 | C0010 | PERSONA | 0,747 | 0,747 | 1,000 | 0,86 | DEDUCIDA | C0251, C0180, H12063, H00441, GA23, y 12 más | Pintura de C0251 (Creación) · Pintura de C0180 (Creación) · Pintura de H12063 (Creación) · Exposición de H00441 (Creación) · Exposición de GA23 (Exposición) · … · Coinciden en 2 eventos |
| C0005 | C0009 | PERSONA | 0,735 | 0,735 | 1,000 | 0,80 | DEDUCIDA | H18003, H16079, C0935, C0781, H02016, y 12 más | Creación de H18003 (Pintura) · Creación de H16079 (Pintura) · Pintura de C0935 (Pintura) · Colaboración de C0781 (Pintura) · Creación de H02016 (Pintura) · … · Coinciden en 1 evento |
| C0002 | C0007 | PERSONA | 0,712 | 0,712 | 1,000 | 0,76 | DEDUCIDA | H09978, H13747, H01499, H17241, GA37, y 7 más | Diseño de H09978 (Creación) · Creación de H13747 (Creación) · Exposición de H01499 (Creación) · Exposición de H17241 (Creación) · Exposición de GA37 (Exposición) · … · Coinciden en 3 exposiciones |
| C0320 | C0012 | PERSONA | 0,706 | 0,707 | 0,998 | 0,85 | DEDUCIDA | C0404, MU23, MU10, C1949, CI16, y 2 más | Diseño de C0404 (su maestro) · Exposición de MU23 (Exposición) · Exposición de MU10 (Exposición) · Exposición de C1949 (Amistad) · Evento de CI16 (Evento) · … · Coinciden en 2 eventos |
| C0022 | C0052 | PERSONA | 0,695 | 0,696 | 0,999 | 0,88 | COINCIDENCIAS | H16895, C0008, H18467, MU03, H01589, y 6 más | Coinciden en 5 exposiciones · además, a través de H16895 (Creación (credibilidad 0,95)) |
| C0008 | C0002 | PERSONA | 0,655 | 0,655 | 1,000 | 0,82 | DEDUCIDA | H10459, C0392, C0007, C0017, H17090, y 13 más | Creación de H10459 (Diseño) · Matrimonio de C0392 (Colaboración) · Exposición de C0007 (Diseño) · Exposición de C0017 (Diseño) · Creación de H17090 (Creación) · … · Coinciden en 2 exposiciones |
| C0002 | C0008 | PERSONA | 0,651 | 0,651 | 1,000 | 0,82 | DEDUCIDA | H10459, C0392, H07576, H17090, C0996, y 12 más | Diseño de H10459 (Creación) · Colaboración de C0392 (Matrimonio) · Exposición de H07576 (Creación) · Creación de H17090 (Creación) · Exposición de C0996 (Creación) · … · Coinciden en 2 exposiciones |
| C0002 | C0017 | PERSONA | 0,649 | 0,650 | 0,998 | 0,83 | DEDUCIDA | H12247, H14127, H15272, GA24, C0106, y 5 más | Creación de H12247 (Creación) · Diseño de H14127 (Creación) · Exposición de H15272 (Creación) · Exposición de GA24 (Exposición) · Diseño de C0106 (Creación) · … · Coinciden en 2 exposiciones |
| C0005 | C0069 | PERSONA | 0,634 | 0,634 | 1,000 | 0,93 | DEDUCIDA | C0039, C0001, GA01, H03743, C0395, y 13 más | Diseño de C0039 (Pintura) · Pintura de C0001 (Pintura) · Exposición de GA01 (Exposición) · Exposición de H03743 (Pintura) · Exposición de C0395 (Pintura) · … · Coinciden en 2 exposiciones |
| C0386 | C0263 | PERSONA | 0,628 | 0,646 | 0,973 | 0,82 | DEDUCIDA | C0764, MU14, MU18 | Pintura de C0764 (su maestro) · Exposición de MU14 (Exposición) · Exposición de MU18 (Exposición) · Coinciden en 1 exposición |
| C0022 | C0260 | PERSONA | 0,622 | 0,626 | 0,993 | 0,88 | DEDUCIDA | C0577, C0013, AC02, C0899, C1622, y 3 más | Diseño de C0577 (Colaboración) · Diseño de C0013 (Creación) · Empleo de AC02 (Empleo) · Exposición de C0899 (Creación) · Exposición de C1622 (Diseño) · … · Coinciden en 1 evento |
| C0629 | C0002 | PERSONA | 0,620 | 0,621 | 0,998 | 0,83 | DEDUCIDA | H13566, H18831, H05879, H13386, GA24, y 5 más | Creación de H13566 (Pintura) · Creación de H18831 (Creación) · Exposición de H05879 (Pintura) · Exposición de H13386 (Pintura) · Exposición de GA24 (Exposición) · … · Coinciden en 1 exposición |
| C0016 | C0005 | PERSONA | 0,618 | 0,621 | 0,996 | 0,84 | DEDUCIDA | C0781, MU10, C0424, MU14, C0189, y 7 más | Pintura de C0781 (Colaboración) · Exposición de MU10 (Exposición) · Exposición de C0424 (Pintura) · Exposición de MU14 (Exposición) · Exposición de C0189 (Pintura) · … · Coinciden en 3 exposiciones |
| C0010 | C0670 | PERSONA | 0,616 | 0,629 | 0,979 | 0,89 | DEDUCIDA | C1764, H02692, MU06, H08437, MU11 | Diseño de C1764 (Colaboración) · Exposición de H02692 (Pintura) · Exposición de MU06 (Exposición) · Exposición de H08437 (Pintura) · Exposición de MU11 (Exposición) · … · Coinciden en 2 exposiciones |

#### Maestros ciertos dentro (159): las 20 de más S

| Central | Entra | Clase | S | R | C | K | Origen | Padres | Por qué |
|---|---|---|---|---|---|---|---|---|---|
| C1676 | C0658 | PERSONA | 0,892 | 0,892 | 1,000 | 0,91 | DECLARADA | TA10, MU20, H19175, C0916, C1015 | Mentoría (su maestro; credibilidad 0,85) · 1 exposición juntos |
| C1688 | C0054 | PERSONA | 0,882 | 0,882 | 1,000 | 0,91 | DECLARADA | TA02, MU04, C0162, C0693 | Mentoría (su maestro; credibilidad 0,85) · 1 exposición juntos |
| C1692 | C0014 | PERSONA | 0,875 | 0,875 | 1,000 | 0,90 | DECLARADA | TA10, GA04, MU14, MU13 | Mentoría (su maestro; credibilidad 0,85) |
| C0061 | C0850 | PERSONA | 0,873 | 0,873 | 1,000 | 0,90 | DECLARADA | TA23, MU13, C0051, CI01 | Mentoría (su maestro; credibilidad 0,85) |
| C0537 | C0001 | PERSONA | 0,872 | 0,872 | 1,000 | 0,89 | DECLARADA | TA36, H08117, MU12, MU11, C1658 | Mentoría (su maestro; credibilidad 0,85) |
| C0956 | C0098 | PERSONA | 0,870 | 0,870 | 1,000 | 0,90 | DECLARADA | TA10, MU13, C0019, C1091 | Mentoría (su maestro; credibilidad 0,85) |
| C0530 | C0032 | PERSONA | 0,870 | 0,870 | 1,000 | 0,90 | DECLARADA | TA30, GA07, C0006, P0030 | Mentoría (su maestro; credibilidad 0,85) |
| C0485 | C0031 | PERSONA | 0,865 | 0,865 | 1,000 | 0,89 | DECLARADA | TA16, GA04, C0020, C0024, C1260 | Mentoría (su maestro; credibilidad 0,85) |
| C0533 | C1021 | PERSONA | 0,864 | 0,864 | 1,000 | 0,89 | DECLARADA | TA04, CI05, CI20, C1679 | Mentoría (su maestro; credibilidad 0,85) |
| C1527 | C0042 | PERSONA | 0,863 | 0,863 | 1,000 | 0,89 | DECLARADA | TA40, GA37 | Mentoría (su maestro; credibilidad 0,85) |
| C0976 | C0479 | PERSONA | 0,862 | 0,862 | 1,000 | 0,89 | DECLARADA | TA02, MU06 | Mentoría (su maestro; credibilidad 0,85) |
| C0156 | C0315 | PERSONA | 0,862 | 0,862 | 1,000 | 0,89 | DECLARADA | TA25, MU13, C1982, C0930 | Mentoría (su maestro; credibilidad 0,85) |
| C0402 | C1111 | PERSONA | 0,861 | 0,861 | 1,000 | 0,89 | DECLARADA | TA28, MU18, C1526 | Mentoría (su maestro; credibilidad 0,85) |
| C1521 | C0554 | PERSONA | 0,861 | 0,861 | 1,000 | 0,89 | DECLARADA | TA20, MU10 | Mentoría (su maestro; credibilidad 0,85) |
| C1967 | C0705 | PERSONA | 0,860 | 0,860 | 1,000 | 0,89 | DECLARADA | TA27 | Mentoría (su maestro; credibilidad 0,85) |
| C1554 | C0055 | PERSONA | 0,860 | 0,860 | 1,000 | 0,89 | DECLARADA | TA22 | Mentoría (su maestro; credibilidad 0,85) |
| C0432 | C0902 | PERSONA | 0,860 | 0,860 | 1,000 | 0,89 | DECLARADA | TA04, AC03, CI17 | Mentoría (su maestro; credibilidad 0,85) |
| C1205 | C1528 | PERSONA | 0,859 | 0,859 | 1,000 | 0,89 | DECLARADA | TA07 | Mentoría (su maestro; credibilidad 0,85) |
| C0435 | C1686 | PERSONA | 0,859 | 0,859 | 1,000 | 0,89 | DECLARADA | TA32, MU13 | Mentoría (su maestro; credibilidad 0,85) |
| C0433 | C1087 | PERSONA | 0,858 | 0,858 | 1,000 | 0,89 | DECLARADA | TA03 | Mentoría (su maestro; credibilidad 0,85) |

#### Maestros ciertos dentro: los que se quedan fuera (23)

| Central | Fuera | S | K | Puesto en el orden | ¿La central llena el máximo? |
|---|---|---|---|---|---|
| C0245 | C1015 | 0,298 | 0,31 | 44 | no |
| C1611 | C0072 | 0,291 | 0,30 | 22 | no |
| C0724 | C0023 | 0,289 | 0,30 | 13 | no |
| C0010 | C0447 | 0,287 | 0,30 | 149 | no |
| C0692 | C0078 | 0,284 | 0,29 | 16 | no |
| C0514 | C0005 | 0,277 | 0,29 | 8 | no |
| C1388 | C1448 | 0,271 | 0,28 | 16 | no |
| C0785 | C0036 | 0,271 | 0,28 | 17 | no |
| C0520 | C0204 | 0,270 | 0,28 | 36 | no |
| C1129 | C0668 | 0,268 | 0,28 | 23 | no |
| C1617 | C0201 | 0,267 | 0,28 | 18 | no |
| C1147 | C1576 | 0,265 | 0,27 | 19 | no |
| C1283 | C0607 | 0,256 | 0,26 | 12 | no |
| C0272 | C0332 | 0,254 | 0,27 | 68 | no |
| C1414 | C1967 | 0,253 | 0,26 | 20 | no |
| C1357 | C0524 | 0,246 | 0,26 | 32 | no |
| C0523 | C0071 | 0,240 | 0,25 | 47 | no |
| C0274 | C1158 | 0,238 | 0,25 | 34 | no |
| C0723 | C1660 | 0,238 | 0,25 | 32 | no |
| C0779 | C0071 | 0,238 | 0,25 | 21 | no |

#### Alumnos ciertos dentro (204): las 20 de más S

| Central | Entra | Clase | S | R | C | K | Origen | Padres | Por qué |
|---|---|---|---|---|---|---|---|---|---|
| C0005 | C0562 | PERSONA | 0,975 | 0,975 | 1,000 | 0,98 | DECLARADA | C0039, H14497, C0935, C0105, MU08, y 11 más | Pintura (credibilidad 0,95), Mentoría (su aprendiz; credibilidad 0,25) |
| C0001 | C0748 | PERSONA | 0,708 | 0,708 | 1,000 | 0,81 | DECLARADA | TA36, H16054, H20864, C1966, GA28, y 14 más | Mentoría (su aprendiz; credibilidad 0,70) · 1 exposición juntos |
| C0001 | C0310 | PERSONA | 0,686 | 0,686 | 1,000 | 0,86 | DECLARADA | TA36, C1993, C1449, C0010, MU03, y 5 más | Mentoría (su aprendiz; credibilidad 0,85) |
| C0001 | C0537 | PERSONA | 0,664 | 0,664 | 1,000 | 0,82 | DECLARADA | TA36, H08117, MU12, C1966, MU11, y 13 más | Mentoría (su aprendiz; credibilidad 0,85) |
| C0018 | C0793 | PERSONA | 0,658 | 0,658 | 1,000 | 0,86 | DECLARADA | TA11, MU06, MU10, C1237, C0005, y 7 más | Mentoría (su aprendiz; credibilidad 0,85) |
| C0011 | C0292 | PERSONA | 0,645 | 0,645 | 1,000 | 0,81 | DECLARADA | TA10, MU21, MU22, MU13, C1023, y 5 más | Mentoría (su aprendiz; credibilidad 0,70) · 2 exposiciones juntos |
| C0098 | C0393 | PERSONA | 0,644 | 0,644 | 1,000 | 0,81 | DECLARADA | TA10, H21706, MU14, C0409, C0956, y 1 más | Mentoría (su aprendiz; credibilidad 0,85) |
| C0019 | C0661 | PERSONA | 0,643 | 0,643 | 1,000 | 0,79 | DECLARADA | H01335, TA01, C0709, C0176, C0255, y 2 más | Mentoría (su aprendiz; credibilidad 0,70) |
| C0018 | C0105 | PERSONA | 0,635 | 0,635 | 1,000 | 0,85 | DECLARADA | TA11, C0005, MU10, C0093, C0793, y 2 más | Mentoría (su aprendiz; credibilidad 0,85) |
| C0019 | C0255 | PERSONA | 0,629 | 0,629 | 1,000 | 0,86 | DECLARADA | TA01, MU14, C0377, C0176, C0661, y 2 más | Mentoría (su aprendiz; credibilidad 0,85) |
| C0005 | C0220 | PERSONA | 0,628 | 0,628 | 1,000 | 0,87 | DECLARADA | TA13, MU22, AC02, H17542, C0703, y 1 más | Mentoría (su aprendiz; credibilidad 0,85) · 1 exposición juntos |
| C1548 | C0715 | PERSONA | 0,622 | 0,622 | 1,000 | 0,84 | DECLARADA | TA23, AC03, C0003 | Mentoría (su aprendiz; credibilidad 0,85) |
| C0003 | C0636 | PERSONA | 0,621 | 0,621 | 1,000 | 0,83 | DECLARADA | TA14, C1565, AC01, C1907, C1811, y 2 más | Mentoría (su aprendiz; credibilidad 0,85) |
| C0098 | C0956 | PERSONA | 0,620 | 0,620 | 1,000 | 0,87 | DECLARADA | TA10, MU13, C0409, C0825, C0393 | Mentoría (su aprendiz; credibilidad 0,85) |
| C1676 | C0182 | PERSONA | 0,620 | 0,620 | 1,000 | 0,86 | DECLARADA | TA07, MU13, MU17, C1342, C1594, y 1 más | Mentoría (su aprendiz; credibilidad 0,85) |
| C0004 | C0963 | PERSONA | 0,618 | 0,618 | 1,000 | 0,87 | DECLARADA | TA37, C0194, H13669, AC01, C0094 | Mentoría (su aprendiz; credibilidad 0,85) |
| C0003 | C1028 | PERSONA | 0,616 | 0,616 | 1,000 | 0,82 | DECLARADA | MU19, C0443, C0386, MU13, C0143, y 3 más | Mentoría (su aprendiz; credibilidad 0,85) |
| C0004 | C0458 | PERSONA | 0,614 | 0,614 | 1,000 | 0,74 | DECLARADA | H02186, TA37, GA33, C0052, GA17, y 3 más | Mentoría (su aprendiz; credibilidad 0,50) · 1 exposición juntos |
| C0263 | C0408 | PERSONA | 0,613 | 0,613 | 1,000 | 0,87 | DECLARADA | TA33, MU13, C1101 | Mentoría (su aprendiz; credibilidad 0,85) |
| C0003 | C0557 | PERSONA | 0,612 | 0,612 | 1,000 | 0,86 | DECLARADA | TA14, MU13, C0059, C0969, C0439, y 9 más | Mentoría (su aprendiz; credibilidad 0,85) |

#### Alumnos ciertos dentro: los que se quedan fuera (50)

| Central | Fuera | S | K | Puesto en el orden | ¿La central llena el máximo? |
|---|---|---|---|---|---|
| C0001 | C0293 | 0,586 | 0,76 | 151 | sí |
| C0001 | C1649 | 0,550 | 0,82 | 163 | sí |
| C0001 | C0944 | 0,540 | 0,80 | 165 | sí |
| C0001 | C0545 | 0,507 | 0,64 | 184 | sí |
| C0001 | C0109 | 0,478 | 0,69 | 202 | sí |
| C0001 | C1821 | 0,464 | 0,68 | 215 | sí |
| C0003 | C1582 | 0,437 | 0,71 | 152 | sí |
| C0001 | C0814 | 0,420 | 0,70 | 251 | sí |
| C0001 | C1456 | 0,398 | 0,55 | 269 | sí |
| C0002 | C1819 | 0,366 | 0,52 | 164 | sí |
| C0003 | C0446 | 0,360 | 0,53 | 201 | sí |
| C0005 | C0376 | 0,331 | 0,51 | 190 | sí |
| C0001 | C0934 | 0,320 | 0,52 | 353 | sí |
| C0005 | C0691 | 0,301 | 0,50 | 215 | sí |
| C0005 | C0983 | 0,254 | 0,36 | 277 | sí |
| C0001 | C0185 | 0,251 | 0,35 | 467 | sí |
| C0098 | C0138 | 0,230 | 0,32 | 108 | no |
| C0098 | C0418 | 0,228 | 0,32 | 112 | no |
| C0005 | C0514 | 0,219 | 0,30 | 339 | sí |
| C0003 | C0329 | 0,219 | 0,31 | 375 | sí |

#### Amigos artistas ciertos dentro (352): las 20 de más S

| Central | Entra | Clase | S | R | C | K | Origen | Padres | Por qué |
|---|---|---|---|---|---|---|---|---|---|
| C0001 | C0461 | PERSONA | 0,977 | 0,977 | 1,000 | 0,98 | DECLARADA | H02014, C1416, C0082, GA16, C1127, y 12 más | Pintura (credibilidad 0,95), Amistad (credibilidad 0,70) |
| C0004 | C0194 | PERSONA | 0,977 | 0,977 | 1,000 | 0,98 | DECLARADA | H13669, C0306, C0052, C0782, C1999, y 6 más | Creación (credibilidad 0,95), Amistad (credibilidad 0,70) |
| C0021 | C0041 | PERSONA | 0,975 | 0,975 | 1,000 | 0,98 | DECLARADA | H03944, GA25, C0149, C0847, C0374, y 8 más | Creación (credibilidad 0,95), Amistad (credibilidad 0,25) · 2 exposiciones juntos |
| C0001 | C0822 | PERSONA | 0,972 | 0,972 | 1,000 | 0,97 | DECLARADA | H08542, MU02, H06457, C0097, C0181, y 3 más | Pintura (credibilidad 0,95), Amistad (credibilidad 0,25) · 1 exposición juntos |
| C0004 | C0306 | PERSONA | 0,969 | 0,969 | 1,000 | 0,97 | DECLARADA | H00890, C0194, C0052, C0010, C1999, y 1 más | Creación (credibilidad 0,95), Amistad (credibilidad 0,25) |
| C0016 | C0045 | PERSONA | 0,965 | 0,965 | 1,000 | 0,97 | DECLARADA | H15003, MU10, MU13, C1541, C1483, y 1 más | Pintura (credibilidad 0,95), Amistad (credibilidad 0,25) |
| C0011 | C1916 | PERSONA | 0,964 | 0,964 | 1,000 | 0,96 | DECLARADA | H02561, MU13, C0341, C1141, C1038 | Pintura (credibilidad 0,95), Amistad (credibilidad 0,25) |
| C1916 | C0011 | PERSONA | 0,963 | 0,963 | 1,000 | 0,96 | DECLARADA | H02561, MU13 | Pintura (credibilidad 0,95), Amistad (credibilidad 0,25) |
| C1129 | C0957 | PERSONA | 0,962 | 0,962 | 1,000 | 0,96 | DECLARADA | H07523 | Pintura (credibilidad 0,95), Amistad (credibilidad 0,25) |
| C0002 | C0079 | PERSONA | 0,901 | 0,901 | 1,000 | 0,90 | DECLARADA | H10943, C0571 | Creación (credibilidad 0,85), Amistad (credibilidad 0,50) |
| C1190 | C0158 | PERSONA | 0,825 | 0,825 | 1,000 | 0,89 | DECLARADA | MU13, CI06, C1732 | Colaboración (credibilidad 0,85), Amistad (credibilidad 0,70) |
| C0976 | C1607 | PERSONA | 0,795 | 0,795 | 1,000 | 0,85 | DECLARADA | C0064 | Colaboración (credibilidad 0,85), Amistad (credibilidad 0,50) |
| C0001 | C0027 | PERSONA | 0,725 | 0,725 | 1,000 | 0,79 | DEDUCIDA | H06986, H16217, C1482, C1059, C1365, y 11 más | Creación de H06986 (Pintura) · Creación de H16217 (Pintura) · Colaboración de C1482 (Pintura) · Exposición de C1059 (Pintura) · Amistad de C1365 (su aprendiz) · … · Amistad (credibilidad 0,25) |
| C0003 | C0041 | PERSONA | 0,720 | 0,720 | 1,000 | 0,78 | DECLARADA | H11727, C1826, H11264, H10140, C0073, y 11 más | Amistad (credibilidad 0,70) |
| C0001 | C0033 | PERSONA | 0,715 | 0,715 | 1,000 | 0,84 | DECLARADA | GA28, C1649, C1966, C0079, C0097, y 32 más | Amistad (credibilidad 0,70) · 1 exposición juntos |
| C1861 | C1109 | PERSONA | 0,701 | 0,701 | 1,000 | 0,76 | DECLARADA | C1392, C0558 | Colaboración (credibilidad 0,70), Amistad (credibilidad 0,50) |
| C0001 | C0867 | PERSONA | 0,641 | 0,641 | 1,000 | 0,80 | DECLARADA | C0069, H02096, GA04, GA11, C0390, y 1 más | Amistad (credibilidad 0,70) · 1 exposición juntos |
| C0003 | C1111 | PERSONA | 0,627 | 0,627 | 1,000 | 0,80 | DECLARADA | H13408, H14199, GA03, C0352, C0969, y 8 más | Amistad (credibilidad 0,50) · 1 exposición juntos |
| C1111 | C0003 | PERSONA | 0,627 | 0,627 | 1,000 | 0,81 | DECLARADA | H13408, H12517, H02412, GA03, C1973 | Amistad (credibilidad 0,50) · 1 exposición juntos |
| C0001 | C0083 | PERSONA | 0,626 | 0,626 | 1,000 | 0,81 | DECLARADA | H19083, C1331, C0026, C0010, MU11, y 12 más | Amistad (credibilidad 0,70) |

#### Maestros FALSOS dentro (90): las 20 de más S

| Central | Entra | Clase | S | R | C | K | Origen | Padres | Por qué |
|---|---|---|---|---|---|---|---|---|---|
| C0386 | C0003 | PERSONA | 0,873 | 0,873 | 1,000 | 0,89 | DECLARADA | C1028, MU01, AC01, H16170, C0764, y 1 más | Mentoría (su maestro; credibilidad 0,85) · 1 exposición juntos |
| C1961 | C0003 | PERSONA | 0,855 | 0,855 | 1,000 | 0,88 | DECLARADA | TA14, GA40, C0182 | Mentoría (su maestro; credibilidad 0,85) |
| C0272 | C0015 | PERSONA | 0,833 | 0,833 | 1,000 | 0,86 | DECLARADA | TA15, MU14, MU11, C1470 | Mentoría (su maestro; credibilidad 0,85) |
| C1063 | C1243 | PERSONA | 0,817 | 0,817 | 1,000 | 0,86 | DECLARADA | MU02 | Mentoría (su maestro; credibilidad 0,85) |
| C0892 | C0003 | PERSONA | 0,816 | 0,816 | 1,000 | 0,85 | DECLARADA | C0015, CI13 | Mentoría (su maestro; credibilidad 0,85) |
| C1916 | C0472 | PERSONA | 0,815 | 0,815 | 1,000 | 0,86 | DECLARADA | MU13 | Mentoría (su maestro; credibilidad 0,85) |
| C1492 | C0014 | PERSONA | 0,813 | 0,813 | 1,000 | 0,85 | DECLARADA | MU13 | Mentoría (su maestro; credibilidad 0,85) |
| C1984 | C0108 | PERSONA | 0,807 | 0,807 | 1,000 | 0,85 | DECLARADA |  | Mentoría (su maestro; credibilidad 0,85) |
| C1545 | C0714 | PERSONA | 0,807 | 0,807 | 1,000 | 0,85 | DECLARADA |  | Mentoría (su maestro; credibilidad 0,85) |
| C0432 | C1533 | PERSONA | 0,807 | 0,807 | 1,000 | 0,85 | DECLARADA |  | Mentoría (su maestro; credibilidad 0,85) |
| C0005 | C0018 | PERSONA | 0,788 | 0,788 | 1,000 | 0,80 | DECLARADA | C0105, C0729, C0395, MU10, C0514 | Mentoría (su maestro; credibilidad 0,70) |
| C1495 | C0001 | PERSONA | 0,777 | 0,777 | 1,000 | 0,80 | DECLARADA | C0227 | Mentoría (su maestro; credibilidad 0,70) |
| C0094 | C0001 | PERSONA | 0,770 | 0,770 | 1,000 | 0,78 | DECLARADA | C0653, C1456, C0043, MU03, C1309, y 1 más | Mentoría (su maestro; credibilidad 0,50) |
| C0283 | C0014 | PERSONA | 0,742 | 0,742 | 1,000 | 0,77 | DECLARADA | C0783 | Mentoría (su maestro; credibilidad 0,70) |
| C0377 | C0019 | PERSONA | 0,722 | 0,722 | 1,000 | 0,75 | DECLARADA | C0255, GA24, C0913, C0850, C0709, y 1 más | Mentoría (su maestro; credibilidad 0,70) |
| C0020 | C0003 | PERSONA | 0,719 | 0,719 | 1,000 | 0,73 | DECLARADA | C0790, C1826, C1004, C1647, MU13, y 3 más | Mentoría (su maestro; credibilidad 0,50) |
| C0245 | C0107 | PERSONA | 0,710 | 0,710 | 1,000 | 0,74 | DECLARADA | MU13, MU05, C0175, CI13, C0606, y 2 más | Mentoría (su maestro; credibilidad 0,70) · 2 eventos juntos |
| C1960 | C0003 | PERSONA | 0,695 | 0,695 | 1,000 | 0,73 | DECLARADA | C0090, AC01, C0921, C0033, C1889 | Mentoría (su maestro; credibilidad 0,70) |
| C0520 | C0003 | PERSONA | 0,686 | 0,686 | 1,000 | 0,72 | DECLARADA | MU13, AC01, C1108, C1383, C0119 | Mentoría (su maestro; credibilidad 0,70) |
| C0464 | C0036 | PERSONA | 0,681 | 0,681 | 1,000 | 0,71 | DECLARADA | MU10, C0165, CI14, C0516 | Mentoría (su maestro; credibilidad 0,70) |

#### Obras de maestros falsos dentro (43): las 20 de más S

| Central | Entra | Clase | S | R | C | K | Origen | Padres | Por qué |
|---|---|---|---|---|---|---|---|---|---|
| C1916 | H16879 | OBRA_DE_ARTE | 0,441 | 0,485 | 0,910 | 0,74 | DEDUCIDA | C0472, MU13 | Creación de C0472 (su maestro) · Exposición de MU13 (Exposición) |
| C0386 | H14836 | OBRA_DE_ARTE | 0,432 | 0,475 | 0,910 | 0,85 | DEDUCIDA | C0003, MU14 | Pintura de C0003 (su maestro) · Exposición de MU14 (Exposición) |
| C1545 | H06704 | OBRA_DE_ARTE | 0,431 | 0,616 | 0,700 | 0,81 | DEDUCIDA | C0714 | Diseño de C0714 (su maestro) |
| C1545 | H02807 | OBRA_DE_ARTE | 0,430 | 0,614 | 0,700 | 0,81 | DEDUCIDA | C0714 | Diseño de C0714 (su maestro) |
| C1545 | H09055 | OBRA_DE_ARTE | 0,430 | 0,614 | 0,700 | 0,81 | DEDUCIDA | C0714 | Diseño de C0714 (su maestro) |
| C0432 | H06065 | OBRA_DE_ARTE | 0,430 | 0,614 | 0,700 | 0,81 | DEDUCIDA | C1533 | Pintura de C1533 (su maestro) |
| C0432 | H08446 | OBRA_DE_ARTE | 0,430 | 0,614 | 0,700 | 0,81 | DEDUCIDA | C1533 | Pintura de C1533 (su maestro) |
| C0094 | H11866 | OBRA_DE_ARTE | 0,428 | 0,440 | 0,973 | 0,67 | DEDUCIDA | C0653, C0001, GA26 | Pintura de C0653 (su maestro) · Pintura de C0001 (su maestro) · Exposición de GA26 (Fundación) |
| C0094 | H08952 | OBRA_DE_ARTE | 0,411 | 0,452 | 0,910 | 0,70 | DEDUCIDA | C1524, C0001 | Creación de C1524 (Colaboración) · Pintura de C0001 (su maestro) |
| C1495 | H10034 | OBRA_DE_ARTE | 0,382 | 0,420 | 0,910 | 0,52 | DEDUCIDA | C0001, C0227 | Creación de C0001 (su maestro) · Pintura de C0227 (su maestro) |
| C0272 | H19411 | OBRA_DE_ARTE | 0,370 | 0,406 | 0,910 | 0,81 | DEDUCIDA | C0015, MU11 | Pintura de C0015 (su maestro) · Exposición de MU11 (Exposición) |
| C1916 | H18285 | OBRA_DE_ARTE | 0,365 | 0,522 | 0,700 | 0,81 | DEDUCIDA | C0472 | Creación de C0472 (su maestro) |
| C0245 | H14648 | OBRA_DE_ARTE | 0,365 | 0,400 | 0,912 | 0,68 | DEDUCIDA | C0107, MU05, C1617 | Creación de C0107 (su maestro) · Exposición de MU05 (Exposición) · Exposición de C1617 (Amistad) · Coinciden en 1 exposición |
| C1916 | H09811 | OBRA_DE_ARTE | 0,363 | 0,518 | 0,700 | 0,81 | DEDUCIDA | C0472 | Creación de C0472 (su maestro) |
| C1916 | H11643 | OBRA_DE_ARTE | 0,363 | 0,518 | 0,700 | 0,81 | DEDUCIDA | C0472 | Creación de C0472 (su maestro) |
| C1916 | H11840 | OBRA_DE_ARTE | 0,363 | 0,518 | 0,700 | 0,81 | DEDUCIDA | C0472 | Creación de C0472 (su maestro) |
| C1916 | H12308 | OBRA_DE_ARTE | 0,363 | 0,518 | 0,700 | 0,81 | DEDUCIDA | C0472 | Creación de C0472 (su maestro) |
| C1916 | H18128 | OBRA_DE_ARTE | 0,363 | 0,518 | 0,700 | 0,81 | DEDUCIDA | C0472 | Creación de C0472 (su maestro) |
| C1916 | H19086 | OBRA_DE_ARTE | 0,363 | 0,518 | 0,700 | 0,81 | DEDUCIDA | C0472 | Creación de C0472 (su maestro) |
| C0272 | H21390 | OBRA_DE_ARTE | 0,362 | 0,397 | 0,910 | 0,79 | DEDUCIDA | C0015, MU11 | Pintura de C0015 (su maestro) · Exposición de MU11 (Exposición) |

#### Amigos FALSOS dentro (192): las 20 de más S

| Central | Entra | Clase | S | R | C | K | Origen | Padres | Por qué |
|---|---|---|---|---|---|---|---|---|---|
| C0227 | C0390 | PERSONA | 0,967 | 0,967 | 1,000 | 0,97 | DECLARADA | H08667, P1445 | Pintura (credibilidad 0,95), Amistad (credibilidad 0,50) |
| C0010 | C0180 | PERSONA | 0,967 | 0,967 | 1,000 | 0,97 | DECLARADA | H00821, H12941, MU11, C0634, C0742, y 6 más | Pintura (credibilidad 0,95), Amistad (credibilidad 0,25) |
| C1922 | C0556 | PERSONA | 0,802 | 0,802 | 1,000 | 0,85 | DECLARADA | TA29, C0134, CI02 | Colaboración (credibilidad 0,85), Amistad (credibilidad 0,50) |
| C1622 | C0817 | PERSONA | 0,708 | 0,708 | 1,000 | 0,76 | DECLARADA | CI15 | Fundación (credibilidad 0,70), Amistad (credibilidad 0,50) |
| C0018 | C0095 | PERSONA | 0,652 | 0,652 | 1,000 | 0,76 | DECLARADA | C0070, H11360, H08230, GA17, C1576, y 1 más | Amistad (credibilidad 0,25) · 1 exposición juntos |
| C0004 | C0601 | PERSONA | 0,513 | 0,513 | 1,000 | 0,76 | DECLARADA | TA29, C0010, AC01, C1150 | Amistad (credibilidad 0,70) |
| C0969 | C0845 | PERSONA | 0,503 | 0,503 | 1,000 | 0,75 | DECLARADA | C0003, C0152 | Amistad (credibilidad 0,70) |
| C0006 | C0911 | PERSONA | 0,500 | 0,500 | 1,000 | 0,72 | DECLARADA | GA16, H11039, H19150, C0570, C0162 | Amistad (credibilidad 0,70) · 1 exposición juntos |
| C1690 | C1648 | PERSONA | 0,499 | 0,499 | 1,000 | 0,66 | DECLARADA | C1116 | Matrimonio (credibilidad 0,85), Amistad (credibilidad 0,25) |
| C0085 | C0088 | PERSONA | 0,495 | 0,495 | 1,000 | 0,75 | DECLARADA | C1987, C0101, CI15, CI05 | Amistad (credibilidad 0,70) |
| C0018 | C0059 | PERSONA | 0,489 | 0,489 | 1,000 | 0,63 | DECLARADA | MU25, C1030, H15573, MU10, C1655, y 10 más | Amistad (credibilidad 0,25) · 2 exposiciones juntos |
| C0005 | C0067 | PERSONA | 0,488 | 0,488 | 1,000 | 0,58 | DECLARADA | H18808, C0001, H07167, GA33, AC02, y 7 más | Amistad (credibilidad 0,25) |
| C1517 | C1915 | PERSONA | 0,485 | 0,485 | 1,000 | 0,79 | DECLARADA | MU13, H21035 | Amistad (credibilidad 0,70) · 1 exposición juntos |
| C1960 | C0090 | PERSONA | 0,480 | 0,480 | 1,000 | 0,74 | DECLARADA | C0003 | Amistad (credibilidad 0,70) |
| C0348 | C0973 | PERSONA | 0,471 | 0,471 | 1,000 | 0,69 | DECLARADA | C0555, TA27, C0916 | Amistad (credibilidad 0,50) |
| C1517 | C1151 | PERSONA | 0,464 | 0,464 | 1,000 | 0,78 | DECLARADA | MU13 | Amistad (credibilidad 0,70) · 1 exposición juntos |
| C0911 | C0006 | PERSONA | 0,463 | 0,463 | 1,000 | 0,72 | DECLARADA | GA16, H02813, C0496, C0134, P0347, y 2 más | Amistad (credibilidad 0,70) · 1 exposición juntos |
| C0020 | C0930 | PERSONA | 0,463 | 0,463 | 1,000 | 0,71 | DECLARADA | MU14, AC03, C1684, H18485, C1152 | Amistad (credibilidad 0,70) · 1 exposición juntos |
| C0021 | C0175 | PERSONA | 0,459 | 0,459 | 1,000 | 0,58 | DECLARADA | TA13, MU22, C0041, CI13, C0539, y 10 más | Amistad (credibilidad 0,50) |
| C0008 | C1207 | PERSONA | 0,459 | 0,459 | 1,000 | 0,58 | DECLARADA | C0052, C0007, C0273, C0013, MU18, y 4 más | Amistad (credibilidad 0,25) · 1 exposición juntos |

#### Atribuciones FALSAS dentro (356): las 20 de más S

| Central | Entra | Clase | S | R | C | K | Origen | Padres | Por qué |
|---|---|---|---|---|---|---|---|---|---|
| C0018 | H06270 | OBRA_DE_ARTE | 0,959 | 0,959 | 1,000 | 0,96 | DECLARADA | MU06 | Creación (credibilidad 0,95) · 1 exposición juntos |
| C0001 | H19042 | OBRA_DE_ARTE | 0,957 | 0,957 | 1,000 | 0,96 | DECLARADA | GA04 | Creación (credibilidad 0,95) · 1 exposición juntos |
| C0004 | H06729 | OBRA_DE_ARTE | 0,957 | 0,957 | 1,000 | 0,96 | DECLARADA | C0010 | Creación (credibilidad 0,95) |
| C0020 | H07356 | OBRA_DE_ARTE | 0,956 | 0,956 | 1,000 | 0,96 | DECLARADA | C0014 | Creación (credibilidad 0,95) |
| C0001 | H06660 | OBRA_DE_ARTE | 0,956 | 0,956 | 1,000 | 0,96 | DECLARADA | C0005 | Creación (credibilidad 0,95) |
| C0001 | H03819 | OBRA_DE_ARTE | 0,956 | 0,956 | 1,000 | 0,96 | DECLARADA | C0005 | Creación (credibilidad 0,95) |
| C0010 | H00589 | OBRA_DE_ARTE | 0,954 | 0,954 | 1,000 | 0,95 | DECLARADA | C0001 | Creación (credibilidad 0,95) |
| C0005 | H09972 | OBRA_DE_ARTE | 0,953 | 0,953 | 1,000 | 0,95 | DECLARADA | C0021 | Creación (credibilidad 0,95) |
| C0458 | H03999 | OBRA_DE_ARTE | 0,953 | 0,953 | 1,000 | 0,95 | DECLARADA | GA34, C0999 | Creación (credibilidad 0,95) |
| C0002 | H00835 | OBRA_DE_ARTE | 0,953 | 0,953 | 1,000 | 0,95 | DECLARADA | C0551 | Creación (credibilidad 0,95) |
| C0002 | H14127 | OBRA_DE_ARTE | 0,953 | 0,953 | 1,000 | 0,95 | DECLARADA | C0366 | Creación (credibilidad 0,95) |
| C0004 | H17415 | OBRA_DE_ARTE | 0,952 | 0,952 | 1,000 | 0,95 | DECLARADA | C0007 | Creación (credibilidad 0,95) |
| C0435 | H14236 | OBRA_DE_ARTE | 0,952 | 0,952 | 1,000 | 0,95 | DECLARADA | C1996 | Creación (credibilidad 0,95) |
| C0022 | H17762 | OBRA_DE_ARTE | 0,952 | 0,952 | 1,000 | 0,95 | DECLARADA | GA35 | Creación (credibilidad 0,95) |
| C0010 | H12941 | OBRA_DE_ARTE | 0,952 | 0,952 | 1,000 | 0,95 | DECLARADA | C0180 | Creación (credibilidad 0,95) |
| C1111 | H13408 | OBRA_DE_ARTE | 0,952 | 0,952 | 1,000 | 0,95 | DECLARADA | C0003 | Creación (credibilidad 0,95) |
| C0049 | H01320 | OBRA_DE_ARTE | 0,951 | 0,951 | 1,000 | 0,95 | DECLARADA | MU01 | Creación (credibilidad 0,95) |
| C1544 | H08321 | OBRA_DE_ARTE | 0,951 | 0,951 | 1,000 | 0,95 | DECLARADA | C0219 | Creación (credibilidad 0,95) |
| C0002 | H05818 | OBRA_DE_ARTE | 0,951 | 0,951 | 1,000 | 0,95 | DECLARADA | MU10 | Creación (credibilidad 0,95) |
| C0069 | H03694 | OBRA_DE_ARTE | 0,951 | 0,951 | 1,000 | 0,95 | DECLARADA | C0418 | Creación (credibilidad 0,95) |


## Monotonía

| Penalización por grado | Centrales | Valores de S comparados | Bajan | Mayor bajada |
|---|---|---|---|---|
| activada | 60 | 199591 | 0 | 0,0000 |
| desactivada | 60 | 199591 | 0 | 0,0000 |

## Comparación: usarCredibilidad false (primera) frente a true (segunda), umbral 0,3

|  | Primera | Segunda | Diferencia |
|---|---|---|---|
| P0 El cálculo rápido da lo mismo que la fórmula | ✔ diferencia máxima 0.0e+0 | ✔ diferencia máxima 0.0e+0 |  |
| P1 Añadir una relación no baja a nadie | ✔  | ✔  |  |
| P2 Ningún directo baja de su propia evidencia | ✔  | ✔  |  |
| P3 Un deducido sin evidencia propia no supera a su mejor padre | ✔  | ✔  |  |
| P4 Cuatro tipos de vínculo pesan más que diez exposiciones | ✔ 10 exposiciones 0.627 · 4 tipos 0.943 | ✔ 10 exposiciones 0.627 · 4 tipos 0.943 |  |
| P5 El compañero de un taller pequeño pesa más que el de una academia de 300 | ✔ taller 0.118 · academia 0.051 | ✔ taller 0.118 · academia 0.051 |  |
| P6 El maestro pesa más para la alumna que la alumna para el maestro | ✔ Joaquín desde Ana 0.950 · Ana desde Joaquín 0.600 | ✔ Joaquín desde Ana 0.950 · Ana desde Joaquín 0.600 |  |
| P7 La obra de la época de la mentoría pesa más que una 35 años posterior | ✔ Paseo 0.532 · Tardía 0.160 | ✔ Paseo 0.532 · Tardía 0.160 |  |
| P8 Entra «Paseo» y no Pedro | ✔ Paseo 0.532 · Pedro 0.093 | ✔ Paseo 0.532 · Pedro 0.093 |  |
| P9 Dos nodos en la misma situación reciben lo mismo | ✔ círculo de 25: de 0.031 a 0.031 | ✔ círculo de 25: de 0.031 a 0.031 |  |
| P10 Más evidencia nunca baja, tampoco al pasar a directo | ✔ Pedro: 0.093 → 0.117 → 0.127 → 0.127 → 0.127 → 0.145 | ✔ Pedro: 0.093 → 0.117 → 0.127 → 0.127 → 0.127 → 0.145 |  |
| P11 Los coexpositores del maestro no rebajan su obra | ✔ Paseo con 400 coexpositores 0.32 · sin ellos 0.32 | ✔ Paseo con 400 coexpositores 0.32 · sin ellos 0.32 |  |
| P12 Las obras propias no tapan a las personas | ✔ 200 obras propias: maestro sí, alumnas 12/12 | ✔ 200 obras propias: maestro sí, alumnas 12/12 |  |
| P13 Coexponer no es una relación declarada | ✔ certeza Huerta–Marina 0.08 · Huerta–Galería 1.00 | ✔ certeza Huerta–Marina 0.08 · Huerta–Galería 1.00 |  |
| P14 Las obras y el lugar no diluyen a las personas | ✔ exponer juntas 0.14 y 0.14 · mentoría 0.95 y 0.95 | ✔ exponer juntas 0.14 y 0.14 · mentoría 0.95 y 0.95 |  |
| P15 El mismo evento registrado dos veces cuenta una | ✔ una vez 0.140 · duplicado 0.140 · otro día 0.200 | ✔ una vez 0.140 · duplicado 0.140 · otro día 0.200 |  |
| P16 Pocos registrados no hacen íntimo un evento | ✔ 2 registrados: fuerza 0.140, certeza 0.080 · 100 registrados: fuerza 0.014 | ✔ 2 registrados: fuerza 0.140, certeza 0.080 · 100 registrados: fuerza 0.014 |  |
| P17 STUDENT_OF y Apprenticeship cuentan como la mentoría | ✔ Joaquín 0.950 y 0.950 · Paseo 0.532 y 0.532 (mentoría: 0.950 y 0.532) | ✔ Joaquín 0.950 y 0.950 · Paseo 0.532 y 0.532 (mentoría: 0.950 y 0.532) |  |
| P18 En un empate entran las obras con más relaciones | ✔ de 200 obras con S = 1 entran 50; de las 50 más documentadas, 50 | ✔ de 200 obras con S = 1 entran 50; de las 50 más documentadas, 50 |  |
| P19 Sin credibilidades, o todas a 1, da lo mismo que la v4 | ✔ diferencia máxima 0.0e+0 | ✔ diferencia máxima 0.0e+0 |  |
| P20 Lo poco creíble cuenta según su credibilidad | ✘ κ = 1 / 0,6 / 0,3 → Joaquín 0.950 / 0.950 / 0.950 · Paseo 0.532 / 0.532 / 0.532 · opacidad de Joaquín con κ 0,3: 1.000 | ✔ κ = 1 / 0,6 / 0,3 → Joaquín 0.950 / 0.570 / 0.285 · Paseo 0.532 / 0.319 / 0.160 · opacidad de Joaquín con κ 0,3: 0.475 | cambia |
| P21 Un rumor no se vuelve seguro por otra relación segura | ✘ amistad 0.500 · amistad + mentoría κ 0,3 0.975 · amistad + mentoría segura 0.975 | ✔ amistad 0.500 · amistad + mentoría κ 0,3 0.642 · amistad + mentoría segura 0.975 | cambia |
| P22 Subir una credibilidad o añadir un dato dudoso no baja a nadie | ✔ 3300 valores comparados, ninguno baja | ✔ 3279 valores comparados, ninguno baja |  |
| P23 Un evento duplicado usa la mayor credibilidad | ✔ registro de 0,8 solo 0.140 · con otro de 0,4 0.140 (en otro orden 0.140) | ✔ registro de 0,8 solo 0.112 · con otro de 0,4 0.112 (en otro orden 0.112) |  |
| Maestros dentro | 100,0 % (S mediana 0,954) ✔ | 75,9 % (S mediana 0,545) ✘ | -24,1 puntos |
| Alumnos dentro | 80,3 % (S mediana 0,641) ✘ | 55,8 % (S mediana 0,359) ✘ | -24,5 puntos |
| Obras propias dentro | 50,7 % (S mediana 1,000)  | 47,2 % (S mediana 0,950)  | -3,4 puntos |
| Obras del maestro de su época | 16,5 % (S mediana 0,211) ✔ | 2,2 % (S mediana 0,092) ✔ | -14,3 puntos |
| Obras del maestro muy posteriores | 0,0 % (S mediana 0,068)  | 0,0 % (S mediana 0,028)  |  |
| Obras del maestro sin fecha | 12,8 % (S mediana 0,211)  | 3,5 % (S mediana 0,140)  | -9,2 puntos |
| Obras de amigos | 0,1 % (S mediana 0,054) ✔ | 0,0 % (S mediana 0,017) ✔ | -0,1 puntos |
| Cónyuges no artistas de amigos | 0,0 % (S mediana 0,033) ✔ | 0,0 % (S mediana 0,008) ✔ |  |
| Compañeros solo por una organización grande | 0,0 % (S mediana 0,033) ✔ | 0,0 % (S mediana 0,020) ✔ |  |
| Obras coexpuestas de otros autores | 0,4 % (S mediana 0,060)  | 0,1 % (S mediana 0,050)  | -0,3 puntos |
| Personas solo por coincidencias | 6,7 % (S mediana 0,091)  | 2,8 % (S mediana 0,062)  | -3,9 puntos |
| Maestros ciertos dentro | 100,0 % (S mediana 0,959)  | 87,4 % (S mediana 0,687)  | -12,6 puntos |
| Alumnos ciertos dentro | 91,3 % (S mediana 0,673)  | 80,3 % (S mediana 0,465)  | -11,0 puntos |
| Amigos artistas ciertos dentro | 96,2 % (S mediana 0,530)  | 37,6 % (S mediana 0,269)  | -58,5 puntos |
| Maestros FALSOS dentro | 100,0 % (S mediana 0,952)  | 61,6 % (S mediana 0,475)  | -38,4 puntos |
| Obras de maestros falsos dentro | 6,7 % (S mediana 0,211)  | 0,4 % (S mediana 0,070)  | -6,3 puntos |
| Amigos FALSOS dentro | 99,6 % (S mediana 0,507)  | 12,3 % (S mediana 0,164)  | -87,3 puntos |
| Atribuciones FALSAS dentro | 76,9 % (S mediana 1,000)  | 32,1 % (S mediana 0,700)  | -44,8 puntos |
| De los maestros que entran, los ciertos | 55,5 % (S mediana –)  | 63,9 % (S mediana –)  | +8,4 puntos |
| De los amigos que entran, los ciertos | 36,6 % (S mediana –)  | 64,7 % (S mediana –)  | +28,1 puntos |
| Centrales medidas | 325 | 325 |  |
| Directos (mediana / p95 / máximo) | 24 / 151 / 1000 | 24 / 149 / 1000 | cambia |
| Candidatos (mediana / p95 / máximo) | 2232 / 4289 / 7179 | 2232 / 4271 / 7693 | cambia |
| Nodos dibujados, sin la central (mediana / p95 / máximo) | 54 / 149 / 149 | 20 / 113 / 149 | cambia |
| Tiempo de cálculo en ms (mediana / p95 / máximo) | 43,2 / 120,8 / 227,0 | 48,3 / 157,8 / 294,5 |  |
| Centrales que llenan el máximo | 23 de 325 | 5 de 325 | cambia |
| Centrales con el corte en un empate | 69 de 325 | 21 de 325 | cambia |
| Centrales sin ningún nodo | 0 de 325 | 0 de 325 |  |
| Centrales con menos de 3 nodos | 0 de 325 | 0 de 325 |  |
| K (credibilidad de lo que lo une) de lo dibujado: mediana / mínimo | 1,00 / 1,00 | 0,87 / 0,31 | cambia |
| Nodos dudosos dibujados (K < 0,5) | 0 de 19802 (0,0 %) | 108 de 9587 (1,1 %) | cambia |

Segunda configuración:

```json
{
  "perfil": "artistico",
  "estrategiaNodos": "tresCapas",
  "pesosRelevancia": {
    "Creation": 1,
    "Mentorship": 0.95,
    "coworking": 0.85,
    "Fund": 0.85,
    "Exposition": 0.7,
    "Employement": 0.65,
    "Professional": 0.6,
    "Work": 0.6,
    "Friendship": 0.5,
    "Marriage": 0.5,
    "Related": 0.45,
    "Filiation": 0.45,
    "Wedding": 0.2,
    "Event": 0.3
  },
  "pesoPorDefecto": 0.4,
  "pesosPorRol": {
    "Mentorship.maestro": 0.95,
    "Mentorship.aprendiz": 0.6
  },
  "rolesEquivalentes": {
    "maestro": [
      "maestro",
      "maestra",
      "mestre",
      "mestra",
      "teacher",
      "master"
    ],
    "aprendiz": [
      "aprendiz",
      "alumno",
      "alumna",
      "discípulo",
      "discípula",
      "deixeble",
      "student",
      "apprentice"
    ]
  },
  "tiposEquivalentes": {
    "STUDENT_OF": "Mentorship",
    "Apprenticeship": "Mentorship"
  },
  "rolesPorDireccion": {
    "STUDENT_OF": {
      "origen": "aprendiz",
      "destino": "maestro"
    }
  },
  "betaParticipantes": 1,
  "factorTiempoMinimo": 1,
  "tauTiempoAnios": 25,
  "factorTiempoSinFecha": 1,
  "tiposSinTiempo": [
    "Creation",
    "Mentorship",
    "Related"
  ],
  "tablaTransferencia": {
    "Mentorship:maestro>Creation": 0.8,
    "Mentorship:aprendiz>Creation": 0.5,
    "Mentorship:maestro>Mentorship": 0.6,
    "Mentorship:aprendiz>Mentorship": 0.3,
    "Mentorship>Creation": 0.8,
    "Mentorship>Mentorship": 0.6,
    "Creation>Exposition": 0.8,
    "coworking>Creation": 0.6,
    "Marriage>Creation": 0.5,
    "Employement>Employement": 0.5,
    "Exposition>Creation": 0.4,
    "Friendship>Friendship": 0.4,
    "Exposition>Exposition": 0.3,
    "Friendship>Marriage": 0.3,
    "Friendship>Creation": 0.2
  },
  "transferenciaPorDefecto": 0.3,
  "factorEntidad": {
    "Creator": 1,
    "HeritageItem": 1,
    "Organization": 0.8,
    "Person": 0.6
  },
  "tiposCoincidencia": [
    "Exposition",
    "Work",
    "Wedding",
    "Event"
  ],
  "probabilidadCoincidencia": 0.4,
  "lambda": 0.5,
  "delta": 0.7,
  "gradoReferencia": 10,
  "paresTemporales": {
    "Mentorship>Creation": "antesODurante",
    "Mentorship>Mentorship": "solapa",
    "Employement>Employement": "solapa",
    "Friendship>Marriage": "solapa"
  },
  "margenAnios": 5,
  "factorFueraDeTiempo": 0.3,
  "transferenciaSinFecha": 1,
  "umbralDirecto": 0.05,
  "maxDirectos": 1000,
  "penalizacionPorTipo": true,
  "contarSoloPersonas": true,
  "coincidenciaSalvoLugar": true,
  "relacionesLugar": [
    "OCURRED_AT"
  ],
  "cuotasPorClase": {
    "OBRA_DE_ARTE": 50
  },
  "topeCoincidencia": 0.2,
  "lugarSinReparto": true,
  "usarCredibilidad": true,
  "credibilidadPorDefecto": 1,
  "desempateRelaciones": true,
  "mostrarDeducidosPorDefecto": true,
  "opacidadMinima": 0.25
}
```

## Tipos y datos

### Tipos de relación

Los resaltados reciben pesoPorDefecto: habría que darles un peso en pesosRelevancia.

| Tipo | Relaciones | Peso | De dónde sale |  |
|---|---|---|---|---|
| Exposition | 146890 | 0,70 | exacto |  |
| Wedding | 31658 | 0,20 | exacto |  |
| Paint | 14451 | 1,00 | heredado de Creation |  |
| Event | 12878 | 0,30 | exacto |  |
| Friendship | 7755 | 0,50 | exacto |  |
| Creation | 7454 | 1,00 | exacto |  |
| Design | 3847 | 1,00 | heredado de Creation |  |
| Mentorship | 3124 | 0,95 | exacto |  |
| Employement | 1508 | 0,65 | exacto |  |
| Marriage | 809 | 0,50 | exacto |  |
| coworking | 600 | 0,85 | exacto |  |
| Filiation | 433 | 0,45 | exacto |  |
| Professional | 384 | 0,60 | exacto |  |
| Fund | 326 | 0,85 | exacto |  |
| Work | 141 | 0,60 | exacto |  |

### Roles sin equivalencia

Por tipo de relación, sin distinguir mayúsculas ni «/a». Solo importan en los tipos con pesos por rol o con claves con rol en la tabla T (Mentorship) y en los que heredan de ellos o les equivalen: los resaltados se añaden a rolesEquivalentes. Los demás no cambian nada.

| Tipo de relación | Roles (veces) | Importa |  |
|---|---|---|---|
| Exposition | expositor (189685) | no |  |
| Wedding | invitado (53423), contrayente (9893) | no |  |
| Event | asistente (23231) | no |  |
| Friendship | amigo (15510) | no |  |
| Paint | autor (13944), coautor (1052) | no |  |
| Creation | autor (7309), coautor (295) | no |  |
| Design | autor (3721), coautor (258) | no |  |
| Marriage | cónyuge (1618) | no |  |
| Employement | profesor (941), oficial (484), empleado (83) | no |  |
| coworking | colaborador (1200) | no |  |
| Filiation | hijo (433), progenitor (433) | no |  |
| Fund | fundador (453) | no |  |
| Professional | miembro (384) | no |  |
| Work | conservador (141) | no |  |

### Pares de tipos con transferenciaPorDefecto

Primer tramo > segundo tramo, de más a menos relevancia movida en total (suma de sus aportaciones). Los primeros son los que habría que añadir a tablaTransferencia.

| Par | Caminos | Fuerza que mueven |  |
|---|---|---|---|
| Paint>Paint | 13292 | 1569,1 |  |
| Creation>Creation | 5422 | 604,8 |  |
| Paint>Creation | 4360 | 515,9 |  |
| Friendship>Exposition | 235391 | 479,0 |  |
| Creation>Paint | 1679 | 273,7 |  |
| Design>Design | 2115 | 261,6 |  |
| Mentorship:maestro>Exposition | 39470 | 253,1 |  |
| Exposition>Work | 4075 | 173,7 |  |
| Friendship>Mentorship | 6858 | 167,6 |  |
| Mentorship:aprendiz>Exposition | 49531 | 160,8 |  |
| Paint>Design | 1156 | 159,1 |  |
| Paint>Mentorship | 1773 | 147,5 |  |
| coworking>Exposition | 20492 | 138,7 |  |
| Event>Event | 50027 | 132,4 |  |
| Design>Creation | 954 | 131,6 |  |
| Event>Professional | 6885 | 128,4 |  |
| Mentorship>Employement | 1746 | 127,7 |  |
| Paint>Friendship | 2505 | 127,6 |  |
| Mentorship:maestro>Friendship | 3178 | 95,7 |  |
| Design>Paint | 494 | 87,9 |  |
| Employement>Mentorship | 1808 | 84,1 |  |
| Fund>Exposition | 6063 | 83,9 |  |
| Creation>Design | 444 | 76,4 |  |
| Mentorship:aprendiz>Friendship | 4046 | 74,1 |  |
| Professional>Professional | 1018 | 70,6 |  |
| Professional>Event | 6330 | 65,8 |  |
| Friendship>coworking | 1603 | 63,5 |  |
| coworking>Friendship | 1708 | 63,0 |  |
| Exposition>Fund | 803 | 53,5 |  |
| coworking>Mentorship | 624 | 52,8 |  |
| Paint>coworking | 268 | 47,7 |  |
| Creation>Friendship | 858 | 44,2 |  |
| Mentorship:maestro>coworking | 422 | 43,0 |  |
| Creation>Mentorship | 484 | 41,2 |  |
| Friendship>Employement | 1787 | 40,9 |  |
| Fund>Paint | 397 | 40,0 |  |
| Friendship>Event | 23120 | 39,8 |  |
| Mentorship:maestro>Event | 7838 | 29,6 |  |
| Paint>Event | 4228 | 29,6 |  |
| Design>Friendship | 521 | 28,6 |  |
| Paint>Employement | 208 | 22,3 |  |
| Mentorship:aprendiz>coworking | 336 | 21,5 |  |
| Design>Mentorship | 178 | 21,2 |  |
| Marriage>Exposition | 4498 | 20,6 |  |
| Mentorship>Fund | 312 | 19,9 |  |
| Fund>Mentorship | 388 | 17,7 |  |
| Friendship>Wedding | 42318 | 17,5 |  |
| Exposition>Mentorship | 2052 | 17,2 |  |
| Mentorship:aprendiz>Employement | 405 | 15,6 |  |
| Paint>Marriage | 190 | 15,5 |  |
| Exposition>Friendship | 3512 | 15,3 |  |
| Friendship>Fund | 614 | 15,1 |  |
| Event>Paint | 3323 | 14,8 |  |
| coworking>coworking | 112 | 14,3 |  |
| coworking>Employement | 178 | 14,2 |  |
| Friendship>Professional | 512 | 14,1 |  |
| Mentorship:maestro>Employement | 218 | 14,1 |  |
| Creation>coworking | 75 | 13,9 |  |
| Design>coworking | 75 | 13,9 |  |
| coworking>Event | 2626 | 13,7 |  |
| Mentorship:aprendiz>Event | 4419 | 13,2 |  |
| Fund>Creation | 127 | 12,9 |  |
| Event>Fund | 782 | 12,6 |  |
| Creation>Event | 1612 | 11,3 |  |
| Friendship>Filiation | 702 | 10,8 |  |
| Fund>Event | 1555 | 10,6 |  |
| Mentorship:maestro>Marriage | 205 | 10,2 |  |
| Filiation>Paint | 111 | 10,2 |  |
| Fund>Professional | 199 | 9,8 |  |
| Fund>Employement | 212 | 9,7 |  |
| Marriage>Friendship | 428 | 9,4 |  |
| Fund>Friendship | 331 | 9,3 |  |
| Paint>Wedding | 4600 | 8,9 |  |
| Paint>Professional | 67 | 8,8 |  |
| Marriage>Mentorship | 148 | 7,9 |  |
| Mentorship:aprendiz>Marriage | 268 | 7,5 |  |
| Creation>Employement | 66 | 7,4 |  |
| Employement>Fund | 149 | 7,2 |  |
| Filiation>Exposition | 1398 | 7,2 |  |
| Filiation>Creation | 101 | 7,0 |  |
| Mentorship:maestro>Wedding | 6290 | 7,0 |  |
| Design>Event | 912 | 6,9 |  |
| coworking>Marriage | 115 | 6,9 |  |
| Paint>Fund | 60 | 6,8 |  |
| Professional>Fund | 116 | 6,8 |  |
| Event>Creation | 2149 | 6,6 |  |
| Paint>Filiation | 88 | 6,4 |  |
| Fund>Fund | 134 | 6,2 |  |
| Mentorship:aprendiz>Wedding | 8530 | 6,1 |  |
| Mentorship:maestro>Professional | 73 | 5,9 |  |
| Mentorship:aprendiz>Fund | 136 | 5,7 |  |
| Design>Employement | 49 | 5,6 |  |
| Event>Design | 1237 | 5,6 |  |
| Exposition>coworking | 357 | 5,5 |  |
| Mentorship:aprendiz>Professional | 107 | 5,1 |  |
| Filiation>Design | 62 | 4,6 |  |
| Mentorship:maestro>Filiation | 106 | 4,6 |  |
| coworking>Wedding | 3173 | 4,5 |  |
| Fund>Design | 28 | 4,4 |  |
| Exposition>Event | 5998 | 4,2 |  |
| coworking>Professional | 43 | 4,1 |  |
| Filiation>Friendship | 186 | 3,9 |  |
| Creation>Marriage | 44 | 3,9 |  |
| coworking>Fund | 41 | 3,9 |  |
| Marriage>Wedding | 7517 | 3,7 |  |
| Mentorship:aprendiz>Filiation | 148 | 3,6 |  |
| Event>Exposition | 11156 | 3,6 |  |
| Filiation>Mentorship | 62 | 3,1 |  |
| Marriage>coworking | 38 | 3,1 |  |
| coworking>Filiation | 58 | 2,9 |  |
| Marriage>Event | 989 | 2,7 |  |
| Mentorship:maestro>Fund | 34 | 2,6 |  |
| Marriage>Marriage | 91 | 2,6 |  |
| Fund>coworking | 27 | 2,6 |  |
| Marriage>Employement | 68 | 2,6 |  |
| Creation>Wedding | 1188 | 2,4 |  |
| Creation>Filiation | 33 | 2,4 |  |
| Exposition>Employement | 294 | 2,3 |  |
| Creation>Professional | 16 | 2,2 |  |
| Creation>Fund | 15 | 2,1 |  |
| Design>Marriage | 25 | 2,0 |  |
| Design>Wedding | 989 | 1,9 |  |
| Event>Mentorship | 587 | 1,7 |  |
| Marriage>Filiation | 58 | 1,6 |  |
| Design>Professional | 11 | 1,5 |  |
| Filiation>coworking | 19 | 1,5 |  |
| Filiation>Wedding | 3222 | 1,4 |  |
| Exposition>Marriage | 228 | 1,4 |  |
| Filiation>Employement | 39 | 1,3 |  |
| Filiation>Event | 531 | 1,3 |  |
| Marriage>Fund | 26 | 1,3 |  |
| Filiation>Marriage | 46 | 1,3 |  |
| Design>Filiation | 17 | 1,3 |  |
| Event>Friendship | 778 | 1,3 |  |
| Exposition>Wedding | 6399 | 1,1 |  |
| Wedding>Paint | 262 | 1,0 |  |
| Fund>Marriage | 21 | 0,9 |  |
| Design>Fund | 6 | 0,9 |  |
| Exposition>Professional | 80 | 0,8 |  |
| Marriage>Professional | 13 | 0,8 |  |
| Fund>Wedding | 540 | 0,6 |  |
| Exposition>Filiation | 102 | 0,6 |  |
| Wedding>Exposition | 3253 | 0,6 |  |
| Event>coworking | 92 | 0,6 |  |
| Filiation>Filiation | 19 | 0,5 |  |
| Wedding>Creation | 171 | 0,5 |  |
| Marriage>Work | 16 | 0,4 |  |
| Filiation>Professional | 6 | 0,3 |  |
| Fund>Filiation | 6 | 0,3 |  |
| Friendship>Work | 15 | 0,3 |  |
| Wedding>Friendship | 310 | 0,3 |  |
| Event>Employement | 60 | 0,2 |  |
| Wedding>Mentorship | 91 | 0,2 |  |
| Wedding>Design | 51 | 0,2 |  |
| Event>Marriage | 51 | 0,1 |  |
| Filiation>Fund | 3 | 0,1 |  |
| Wedding>Wedding | 5159 | 0,1 |  |
| Event>Wedding | 1500 | 0,1 |  |
| Wedding>coworking | 27 | 0,1 |  |
| Wedding>Event | 622 | 0,1 |  |
| Wedding>Employement | 47 | 0,1 |  |
| Wedding>Marriage | 65 | 0,1 |  |
| Event>Filiation | 27 | 0,1 |  |
| Filiation>Work | 2 | 0,0 |  |
| Wedding>Filiation | 37 | 0,0 |  |
| Wedding>Fund | 20 | 0,0 |  |
| Wedding>Professional | 9 | 0,0 |  |
| Wedding>Work | 9 | 0,0 |  |

### Pares temporales

En qué parte de sus caminos falta alguna fecha (y se usa transferenciaSinFecha).

| Par | Caminos | Sin alguna fecha |  |
|---|---|---|---|
| Employement>Employement | 47613 | 0,0 % |  |
| Mentorship>Creation | 40781 | 14,1 % |  |
| Mentorship>Mentorship | 8978 | 11,8 % |  |
| Friendship>Marriage | 1356 | 79,9 % |  |

### Relaciones «via»

Qué relación de la base de datos une cada extremo con su intermediario. Las de relacionesLugar (OCURRED_AT) marcan el lugar del evento.

| Relación | Veces |  |
|---|---|---|
| PARTICIPATES_IN | 303405 |  |
| IS_EXPOSED | 87399 |  |
| HAS_ROLE_IN | 26226 |  |
| PRODUCED | 24925 |  |
| OCURRED_AT | 22362 |  |
| CREATE | 199 |  |

### Intermediarios grandes



| Tipo | Qué pasa con ellos | Cuántos |  |
|---|---|---|---|
| Exposition | no dibujables (más de maxParticipantesIntermediario, en lo cargado) | 449 |  |
| Wedding | no dibujables (más de maxParticipantesIntermediario, en lo cargado) | 322 |  |
| Event | no dibujables (más de maxParticipantesIntermediario, en lo cargado) | 129 |  |
| Exposition | ignorados (más de maxParticipantesEvidencia, en toda la base de datos) | 3 | ⚠ |

### Eventos

Por cada tipo de tiposCoincidencia, en lo cargado. «En el tope»: sus coincidencias entre personas valen topeCoincidencia; «bajan»: tienen tantas personas registradas que valen menos. «Juntados»: los que el servidor ha unido por estar registrados varias veces.

| Tipo | Eventos | Personas registradas (mín / mediana / máx) | En el tope | Bajan | Sin lugar | Sin día | Juntados | Juntados en toda la BD |  |
|---|---|---|---|---|---|---|---|---|---|
| Exposition | 1980 | 1 / 3 / 253 | 1834 | 146 | 0 | 1919 | 61 | 61 |  |
| Wedding | 523 | 4 / 12 / 22 | 201 | 322 | 523 | 523 | 0 | 0 |  |
| Event | 300 | 3 / 9 / 14 | 193 | 107 | 0 | 287 | 13 | 13 |  |
| Work | 141 | 1 / 1 / 1 | 141 | 0 | 0 | 135 | 6 | 6 |  |

### Etiquetas de entidad

Con clase: la etiqueta o un padre suyo está en etiquetasEntidad. Con factor: está en factorEntidad.

| Etiqueta | Entidades | Con clase | Con factor |  |
|---|---|---|---|---|
| HeritageItem | 21071 | sí | sí |  |
| Person | 3478 | sí | sí |  |
| Creator | 2000 | sí | sí |  |
| Painter | 1394 | sí | sí |  |
| Designer | 314 | sí | sí |  |
| Organization | 143 | sí | sí |  |

### Credibilidad: de dónde sale

De 232258 relaciones. Una puede tenerla a la vez en el intermediario y en las participaciones: entonces se multiplican (E8).

| Dónde | Relaciones |  |
|---|---|---|
| En el intermediario (o en la relación directa) | 213238 |  |
| En sus fuentes (ExternalSource, la mayor) | 18636 |  |
| En alguna participación | 0 |  |
| Sin ninguna (se usa credibilidadPorDefecto) | 384 | ⚠ |

### Credibilidad: propiedades encontradas y valores no válidos

Las propiedades de credibilidad.propiedades (servidor/configuracion.json) que se han leído. Los valores resaltados no se entienden (ni número ni texto de valoresTexto): cuentan como sin credibilidad.

| Qué | Veces |  |
|---|---|---|
| propiedad «credibility» | 231874 |  |

### Credibilidad por tipo de relación

κ de cada relación (el producto de la del intermediario y las participaciones) y su histograma en 10 tramos.

| Tipo | Relaciones | Con credibilidad | Media de κ | 0,0–0,1 | 0,1–0,2 | 0,2–0,3 | 0,3–0,4 | 0,4–0,5 | 0,5–0,6 | 0,6–0,7 | 0,7–0,8 | 0,8–0,9 | 0,9–1,0 |  |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Exposition | 146890 | 146890 | 0,84 | 0 | 0 | 0 | 0 | 0 | 14858 | 0 | 37081 | 0 | 94951 |  |
| Wedding | 31658 | 31658 | 0,53 | 0 | 0 | 7354 | 0 | 0 | 11008 | 0 | 13296 | 0 | 0 |  |
| Paint | 14451 | 14451 | 0,89 | 0 | 0 | 454 | 0 | 0 | 0 | 0 | 1006 | 2897 | 10094 |  |
| Event | 12878 | 12878 | 0,52 | 0 | 0 | 3233 | 0 | 0 | 4380 | 0 | 5265 | 0 | 0 |  |
| Friendship | 7755 | 7755 | 0,39 | 0 | 0 | 4387 | 0 | 0 | 2324 | 0 | 1044 | 0 | 0 |  |
| Creation | 7454 | 7454 | 0,73 | 0 | 0 | 1880 | 0 | 0 | 0 | 0 | 839 | 1386 | 3349 |  |
| Design | 3847 | 3847 | 0,89 | 0 | 0 | 121 | 0 | 0 | 0 | 0 | 317 | 739 | 2670 |  |
| Mentorship | 3124 | 3124 | 0,59 | 0 | 0 | 772 | 0 | 0 | 677 | 0 | 698 | 977 | 0 |  |
| Employement | 1508 | 1508 | 0,76 | 0 | 0 | 0 | 0 | 0 | 168 | 0 | 464 | 876 | 0 |  |
| Marriage | 809 | 809 | 0,81 | 0 | 0 | 0 | 0 | 0 | 44 | 0 | 119 | 646 | 0 |  |
| coworking | 600 | 600 | 0,77 | 0 | 0 | 0 | 0 | 0 | 47 | 0 | 204 | 349 | 0 |  |
| Filiation | 433 | 433 | 0,81 | 0 | 0 | 0 | 0 | 0 | 25 | 0 | 67 | 341 | 0 |  |
| Professional | 384 | 0 | – | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |
| Fund | 326 | 326 | 0,79 | 0 | 0 | 0 | 0 | 0 | 35 | 0 | 56 | 235 | 0 |  |
| Work | 141 | 141 | 0,78 | 0 | 0 | 0 | 0 | 0 | 11 | 0 | 41 | 89 | 0 |  |

## Configuración

```json
{
  "perfil": "artistico",
  "estrategiaNodos": "tresCapas",
  "pesosRelevancia": {
    "Creation": 1,
    "Mentorship": 0.95,
    "coworking": 0.85,
    "Fund": 0.85,
    "Exposition": 0.7,
    "Employement": 0.65,
    "Professional": 0.6,
    "Work": 0.6,
    "Friendship": 0.5,
    "Marriage": 0.5,
    "Related": 0.45,
    "Filiation": 0.45,
    "Wedding": 0.2,
    "Event": 0.3
  },
  "pesoPorDefecto": 0.4,
  "pesosPorRol": {
    "Mentorship.maestro": 0.95,
    "Mentorship.aprendiz": 0.6
  },
  "rolesEquivalentes": {
    "maestro": [
      "maestro",
      "maestra",
      "mestre",
      "mestra",
      "teacher",
      "master"
    ],
    "aprendiz": [
      "aprendiz",
      "alumno",
      "alumna",
      "discípulo",
      "discípula",
      "deixeble",
      "student",
      "apprentice"
    ]
  },
  "tiposEquivalentes": {
    "STUDENT_OF": "Mentorship",
    "Apprenticeship": "Mentorship"
  },
  "rolesPorDireccion": {
    "STUDENT_OF": {
      "origen": "aprendiz",
      "destino": "maestro"
    }
  },
  "betaParticipantes": 1,
  "factorTiempoMinimo": 1,
  "tauTiempoAnios": 25,
  "factorTiempoSinFecha": 1,
  "tiposSinTiempo": [
    "Creation",
    "Mentorship",
    "Related"
  ],
  "tablaTransferencia": {
    "Mentorship:maestro>Creation": 0.8,
    "Mentorship:aprendiz>Creation": 0.5,
    "Mentorship:maestro>Mentorship": 0.6,
    "Mentorship:aprendiz>Mentorship": 0.3,
    "Mentorship>Creation": 0.8,
    "Mentorship>Mentorship": 0.6,
    "Creation>Exposition": 0.8,
    "coworking>Creation": 0.6,
    "Marriage>Creation": 0.5,
    "Employement>Employement": 0.5,
    "Exposition>Creation": 0.4,
    "Friendship>Friendship": 0.4,
    "Exposition>Exposition": 0.3,
    "Friendship>Marriage": 0.3,
    "Friendship>Creation": 0.2
  },
  "transferenciaPorDefecto": 0.3,
  "factorEntidad": {
    "Creator": 1,
    "HeritageItem": 1,
    "Organization": 0.8,
    "Person": 0.6
  },
  "tiposCoincidencia": [
    "Exposition",
    "Work",
    "Wedding",
    "Event"
  ],
  "probabilidadCoincidencia": 0.4,
  "lambda": 0.5,
  "delta": 0.7,
  "gradoReferencia": 10,
  "paresTemporales": {
    "Mentorship>Creation": "antesODurante",
    "Mentorship>Mentorship": "solapa",
    "Employement>Employement": "solapa",
    "Friendship>Marriage": "solapa"
  },
  "margenAnios": 5,
  "factorFueraDeTiempo": 0.3,
  "transferenciaSinFecha": 1,
  "umbralDirecto": 0.05,
  "maxDirectos": 1000,
  "penalizacionPorTipo": true,
  "contarSoloPersonas": true,
  "coincidenciaSalvoLugar": true,
  "relacionesLugar": [
    "OCURRED_AT"
  ],
  "cuotasPorClase": {
    "OBRA_DE_ARTE": 50
  },
  "topeCoincidencia": 0.2,
  "lugarSinReparto": true,
  "usarCredibilidad": true,
  "credibilidadPorDefecto": 1,
  "desempateRelaciones": true,
  "mostrarDeducidosPorDefecto": true,
  "opacidadMinima": 0.25
}
```

## Comparación: umbral 0,3 (primera) frente a 0,25 (segunda), con credibilidad

|  | Primera | Segunda | Diferencia |
|---|---|---|---|
| P0 El cálculo rápido da lo mismo que la fórmula | ✔ diferencia máxima 0.0e+0 | ✔ diferencia máxima 0.0e+0 |  |
| P1 Añadir una relación no baja a nadie | ✔  | ✔  |  |
| P2 Ningún directo baja de su propia evidencia | ✔  | ✔  |  |
| P3 Un deducido sin evidencia propia no supera a su mejor padre | ✔  | ✔  |  |
| P4 Cuatro tipos de vínculo pesan más que diez exposiciones | ✔ 10 exposiciones 0.627 · 4 tipos 0.943 | ✔ 10 exposiciones 0.627 · 4 tipos 0.943 |  |
| P5 El compañero de un taller pequeño pesa más que el de una academia de 300 | ✔ taller 0.118 · academia 0.051 | ✔ taller 0.118 · academia 0.051 |  |
| P6 El maestro pesa más para la alumna que la alumna para el maestro | ✔ Joaquín desde Ana 0.950 · Ana desde Joaquín 0.600 | ✔ Joaquín desde Ana 0.950 · Ana desde Joaquín 0.600 |  |
| P7 La obra de la época de la mentoría pesa más que una 35 años posterior | ✔ Paseo 0.532 · Tardía 0.160 | ✔ Paseo 0.532 · Tardía 0.160 |  |
| P8 Entra «Paseo» y no Pedro | ✔ Paseo 0.532 · Pedro 0.093 | ✔ Paseo 0.532 · Pedro 0.093 |  |
| P9 Dos nodos en la misma situación reciben lo mismo | ✔ círculo de 25: de 0.031 a 0.031 | ✔ círculo de 25: de 0.031 a 0.031 |  |
| P10 Más evidencia nunca baja, tampoco al pasar a directo | ✔ Pedro: 0.093 → 0.117 → 0.127 → 0.127 → 0.127 → 0.145 | ✔ Pedro: 0.093 → 0.117 → 0.127 → 0.127 → 0.127 → 0.145 |  |
| P11 Los coexpositores del maestro no rebajan su obra | ✔ Paseo con 400 coexpositores 0.32 · sin ellos 0.32 | ✔ Paseo con 400 coexpositores 0.32 · sin ellos 0.32 |  |
| P12 Las obras propias no tapan a las personas | ✔ 200 obras propias: maestro sí, alumnas 12/12 | ✔ 200 obras propias: maestro sí, alumnas 12/12 |  |
| P13 Coexponer no es una relación declarada | ✔ certeza Huerta–Marina 0.08 · Huerta–Galería 1.00 | ✔ certeza Huerta–Marina 0.08 · Huerta–Galería 1.00 |  |
| P14 Las obras y el lugar no diluyen a las personas | ✔ exponer juntas 0.14 y 0.14 · mentoría 0.95 y 0.95 | ✔ exponer juntas 0.14 y 0.14 · mentoría 0.95 y 0.95 |  |
| P15 El mismo evento registrado dos veces cuenta una | ✔ una vez 0.140 · duplicado 0.140 · otro día 0.200 | ✔ una vez 0.140 · duplicado 0.140 · otro día 0.200 |  |
| P16 Pocos registrados no hacen íntimo un evento | ✔ 2 registrados: fuerza 0.140, certeza 0.080 · 100 registrados: fuerza 0.014 | ✔ 2 registrados: fuerza 0.140, certeza 0.080 · 100 registrados: fuerza 0.014 |  |
| P17 STUDENT_OF y Apprenticeship cuentan como la mentoría | ✔ Joaquín 0.950 y 0.950 · Paseo 0.532 y 0.532 (mentoría: 0.950 y 0.532) | ✔ Joaquín 0.950 y 0.950 · Paseo 0.532 y 0.532 (mentoría: 0.950 y 0.532) |  |
| P18 En un empate entran las obras con más relaciones | ✔ de 200 obras con S = 1 entran 50; de las 50 más documentadas, 50 | ✔ de 200 obras con S = 1 entran 50; de las 50 más documentadas, 50 |  |
| P19 Sin credibilidades, o todas a 1, da lo mismo que la v4 | ✔ diferencia máxima 0.0e+0 | ✔ diferencia máxima 0.0e+0 |  |
| P20 Lo poco creíble cuenta según su credibilidad | ✔ κ = 1 / 0,6 / 0,3 → Joaquín 0.950 / 0.570 / 0.285 · Paseo 0.532 / 0.319 / 0.160 · opacidad de Joaquín con κ 0,3: 0.475 | ✔ κ = 1 / 0,6 / 0,3 → Joaquín 0.950 / 0.570 / 0.285 · Paseo 0.532 / 0.319 / 0.160 · opacidad de Joaquín con κ 0,3: 0.475 |  |
| P21 Un rumor no se vuelve seguro por otra relación segura | ✔ amistad 0.500 · amistad + mentoría κ 0,3 0.642 · amistad + mentoría segura 0.975 | ✔ amistad 0.500 · amistad + mentoría κ 0,3 0.642 · amistad + mentoría segura 0.975 |  |
| P22 Subir una credibilidad o añadir un dato dudoso no baja a nadie | ✔ 3279 valores comparados, ninguno baja | ✔ 3279 valores comparados, ninguno baja |  |
| P23 Un evento duplicado usa la mayor credibilidad | ✔ registro de 0,8 solo 0.112 · con otro de 0,4 0.112 (en otro orden 0.112) | ✔ registro de 0,8 solo 0.112 · con otro de 0,4 0.112 (en otro orden 0.112) |  |
| Maestros dentro | 75,9 % (S mediana 0,545) ✘ | 87,2 % (S mediana 0,545) ✘ | +11,3 puntos |
| Alumnos dentro | 55,8 % (S mediana 0,359) ✘ | 56,5 % (S mediana 0,359) ✘ | +0,7 puntos |
| Obras propias dentro | 47,2 % (S mediana 0,950)  | 47,5 % (S mediana 0,950)  | +0,2 puntos |
| Obras del maestro de su época | 2,2 % (S mediana 0,092) ✔ | 4,0 % (S mediana 0,092) ✔ | +1,8 puntos |
| Obras del maestro muy posteriores | 0,0 % (S mediana 0,028)  | 0,0 % (S mediana 0,028)  |  |
| Obras del maestro sin fecha | 3,5 % (S mediana 0,140)  | 7,1 % (S mediana 0,140)  | +3,5 puntos |
| Obras de amigos | 0,0 % (S mediana 0,017) ✔ | 0,0 % (S mediana 0,017) ✔ |  |
| Cónyuges no artistas de amigos | 0,0 % (S mediana 0,008) ✔ | 0,0 % (S mediana 0,008) ✔ |  |
| Compañeros solo por una organización grande | 0,0 % (S mediana 0,020) ✔ | 0,0 % (S mediana 0,020) ✔ |  |
| Obras coexpuestas de otros autores | 0,1 % (S mediana 0,050)  | 0,7 % (S mediana 0,050)  | +0,6 puntos |
| Personas solo por coincidencias | 2,8 % (S mediana 0,062)  | 5,3 % (S mediana 0,062)  | +2,5 puntos |
| Maestros ciertos dentro | 87,4 % (S mediana 0,687)  | 95,6 % (S mediana 0,687)  | +8,2 puntos |
| Alumnos ciertos dentro | 80,3 % (S mediana 0,465)  | 80,3 % (S mediana 0,465)  |  |
| Amigos artistas ciertos dentro | 37,6 % (S mediana 0,269)  | 55,6 % (S mediana 0,269)  | +17,9 puntos |
| Maestros FALSOS dentro | 61,6 % (S mediana 0,475)  | 76,7 % (S mediana 0,475)  | +15,1 puntos |
| Obras de maestros falsos dentro | 0,4 % (S mediana 0,070)  | 1,0 % (S mediana 0,070)  | +0,6 puntos |
| Amigos FALSOS dentro | 12,3 % (S mediana 0,164)  | 25,7 % (S mediana 0,164)  | +13,4 puntos |
| Atribuciones FALSAS dentro | 32,1 % (S mediana 0,700)  | 33,4 % (S mediana 0,700)  | +1,3 puntos |
| De los maestros que entran, los ciertos | 63,9 % (S mediana –)  | 60,8 % (S mediana –)  | -3,0 puntos |
| De los amigos que entran, los ciertos | 64,7 % (S mediana –)  | 56,5 % (S mediana –)  | -8,2 puntos |
| Centrales medidas | 325 | 325 |  |
| Directos (mediana / p95 / máximo) | 24 / 149 / 1000 | 24 / 149 / 1000 |  |
| Candidatos (mediana / p95 / máximo) | 2232 / 4271 / 7693 | 2232 / 4271 / 7693 |  |
| Nodos dibujados, sin la central (mediana / p95 / máximo) | 20 / 113 / 149 | 28 / 135 / 149 | cambia |
| Tiempo de cálculo en ms (mediana / p95 / máximo) | 50,4 / 166,4 / 326,1 | 51,3 / 148,8 / 332,3 |  |
| Centrales que llenan el máximo | 5 de 325 | 12 de 325 | cambia |
| Centrales con el corte en un empate | 21 de 325 | 26 de 325 | cambia |
| Centrales sin ningún nodo | 0 de 325 | 0 de 325 |  |
| Centrales con menos de 3 nodos | 0 de 325 | 0 de 325 |  |
| K (credibilidad de lo que lo une) de lo dibujado: mediana / mínimo | 0,87 / 0,31 | 0,85 / 0,25 | cambia |
| Nodos dudosos dibujados (K < 0,5) | 108 de 9587 (1,1 %) | 457 de 12387 (3,7 %) | cambia |

## Comparación: umbral 0,3 (primera) frente a 0,2 (segunda), con credibilidad

|  | Primera | Segunda | Diferencia |
|---|---|---|---|
| P0 El cálculo rápido da lo mismo que la fórmula | ✔ diferencia máxima 0.0e+0 | ✔ diferencia máxima 0.0e+0 |  |
| P1 Añadir una relación no baja a nadie | ✔  | ✔  |  |
| P2 Ningún directo baja de su propia evidencia | ✔  | ✔  |  |
| P3 Un deducido sin evidencia propia no supera a su mejor padre | ✔  | ✔  |  |
| P4 Cuatro tipos de vínculo pesan más que diez exposiciones | ✔ 10 exposiciones 0.627 · 4 tipos 0.943 | ✔ 10 exposiciones 0.627 · 4 tipos 0.943 |  |
| P5 El compañero de un taller pequeño pesa más que el de una academia de 300 | ✔ taller 0.118 · academia 0.051 | ✔ taller 0.118 · academia 0.051 |  |
| P6 El maestro pesa más para la alumna que la alumna para el maestro | ✔ Joaquín desde Ana 0.950 · Ana desde Joaquín 0.600 | ✔ Joaquín desde Ana 0.950 · Ana desde Joaquín 0.600 |  |
| P7 La obra de la época de la mentoría pesa más que una 35 años posterior | ✔ Paseo 0.532 · Tardía 0.160 | ✔ Paseo 0.532 · Tardía 0.160 |  |
| P8 Entra «Paseo» y no Pedro | ✔ Paseo 0.532 · Pedro 0.093 | ✔ Paseo 0.532 · Pedro 0.093 |  |
| P9 Dos nodos en la misma situación reciben lo mismo | ✔ círculo de 25: de 0.031 a 0.031 | ✔ círculo de 25: de 0.031 a 0.031 |  |
| P10 Más evidencia nunca baja, tampoco al pasar a directo | ✔ Pedro: 0.093 → 0.117 → 0.127 → 0.127 → 0.127 → 0.145 | ✔ Pedro: 0.093 → 0.117 → 0.127 → 0.127 → 0.127 → 0.145 |  |
| P11 Los coexpositores del maestro no rebajan su obra | ✔ Paseo con 400 coexpositores 0.32 · sin ellos 0.32 | ✔ Paseo con 400 coexpositores 0.32 · sin ellos 0.32 |  |
| P12 Las obras propias no tapan a las personas | ✔ 200 obras propias: maestro sí, alumnas 12/12 | ✔ 200 obras propias: maestro sí, alumnas 12/12 |  |
| P13 Coexponer no es una relación declarada | ✔ certeza Huerta–Marina 0.08 · Huerta–Galería 1.00 | ✔ certeza Huerta–Marina 0.08 · Huerta–Galería 1.00 |  |
| P14 Las obras y el lugar no diluyen a las personas | ✔ exponer juntas 0.14 y 0.14 · mentoría 0.95 y 0.95 | ✔ exponer juntas 0.14 y 0.14 · mentoría 0.95 y 0.95 |  |
| P15 El mismo evento registrado dos veces cuenta una | ✔ una vez 0.140 · duplicado 0.140 · otro día 0.200 | ✔ una vez 0.140 · duplicado 0.140 · otro día 0.200 |  |
| P16 Pocos registrados no hacen íntimo un evento | ✔ 2 registrados: fuerza 0.140, certeza 0.080 · 100 registrados: fuerza 0.014 | ✔ 2 registrados: fuerza 0.140, certeza 0.080 · 100 registrados: fuerza 0.014 |  |
| P17 STUDENT_OF y Apprenticeship cuentan como la mentoría | ✔ Joaquín 0.950 y 0.950 · Paseo 0.532 y 0.532 (mentoría: 0.950 y 0.532) | ✔ Joaquín 0.950 y 0.950 · Paseo 0.532 y 0.532 (mentoría: 0.950 y 0.532) |  |
| P18 En un empate entran las obras con más relaciones | ✔ de 200 obras con S = 1 entran 50; de las 50 más documentadas, 50 | ✔ de 200 obras con S = 1 entran 50; de las 50 más documentadas, 50 |  |
| P19 Sin credibilidades, o todas a 1, da lo mismo que la v4 | ✔ diferencia máxima 0.0e+0 | ✔ diferencia máxima 0.0e+0 |  |
| P20 Lo poco creíble cuenta según su credibilidad | ✔ κ = 1 / 0,6 / 0,3 → Joaquín 0.950 / 0.570 / 0.285 · Paseo 0.532 / 0.319 / 0.160 · opacidad de Joaquín con κ 0,3: 0.475 | ✔ κ = 1 / 0,6 / 0,3 → Joaquín 0.950 / 0.570 / 0.285 · Paseo 0.532 / 0.319 / 0.160 · opacidad de Joaquín con κ 0,3: 0.475 |  |
| P21 Un rumor no se vuelve seguro por otra relación segura | ✔ amistad 0.500 · amistad + mentoría κ 0,3 0.642 · amistad + mentoría segura 0.975 | ✔ amistad 0.500 · amistad + mentoría κ 0,3 0.642 · amistad + mentoría segura 0.975 |  |
| P22 Subir una credibilidad o añadir un dato dudoso no baja a nadie | ✔ 3279 valores comparados, ninguno baja | ✔ 3279 valores comparados, ninguno baja |  |
| P23 Un evento duplicado usa la mayor credibilidad | ✔ registro de 0,8 solo 0.112 · con otro de 0,4 0.112 (en otro orden 0.112) | ✔ registro de 0,8 solo 0.112 · con otro de 0,4 0.112 (en otro orden 0.112) |  |
| Maestros dentro | 75,9 % (S mediana 0,545) ✘ | 100,0 % (S mediana 0,545) ✔ | +24,1 puntos |
| Alumnos dentro | 55,8 % (S mediana 0,359) ✘ | 57,3 % (S mediana 0,359) ✘ | +1,5 puntos |
| Obras propias dentro | 47,2 % (S mediana 0,950)  | 50,5 % (S mediana 0,950)  | +3,2 puntos |
| Obras del maestro de su época | 2,2 % (S mediana 0,092) ✔ | 7,7 % (S mediana 0,092) ✔ | +5,5 puntos |
| Obras del maestro muy posteriores | 0,0 % (S mediana 0,028)  | 0,0 % (S mediana 0,028)  |  |
| Obras del maestro sin fecha | 3,5 % (S mediana 0,140)  | 11,7 % (S mediana 0,140)  | +8,2 puntos |
| Obras de amigos | 0,0 % (S mediana 0,017) ✔ | 0,1 % (S mediana 0,017) ✔ | +0,1 puntos |
| Cónyuges no artistas de amigos | 0,0 % (S mediana 0,008) ✔ | 0,0 % (S mediana 0,008) ✔ |  |
| Compañeros solo por una organización grande | 0,0 % (S mediana 0,020) ✔ | 0,0 % (S mediana 0,020) ✔ |  |
| Obras coexpuestas de otros autores | 0,1 % (S mediana 0,050)  | 2,3 % (S mediana 0,050)  | +2,2 puntos |
| Personas solo por coincidencias | 2,8 % (S mediana 0,062)  | 9,2 % (S mediana 0,062)  | +6,5 puntos |
| Maestros ciertos dentro | 87,4 % (S mediana 0,687)  | 100,0 % (S mediana 0,687)  | +12,6 puntos |
| Alumnos ciertos dentro | 80,3 % (S mediana 0,465)  | 81,1 % (S mediana 0,465)  | +0,8 puntos |
| Amigos artistas ciertos dentro | 37,6 % (S mediana 0,269)  | 64,9 % (S mediana 0,269)  | +27,2 puntos |
| Maestros FALSOS dentro | 61,6 % (S mediana 0,475)  | 100,0 % (S mediana 0,475)  | +38,4 puntos |
| Obras de maestros falsos dentro | 0,4 % (S mediana 0,070)  | 2,2 % (S mediana 0,070)  | +1,9 puntos |
| Amigos FALSOS dentro | 12,3 % (S mediana 0,164)  | 37,6 % (S mediana 0,164)  | +25,3 puntos |
| Atribuciones FALSAS dentro | 32,1 % (S mediana 0,700)  | 51,1 % (S mediana 0,700)  | +19,0 puntos |
| De los maestros que entran, los ciertos | 63,9 % (S mediana –)  | 55,5 % (S mediana –)  | -8,4 puntos |
| De los amigos que entran, los ciertos | 64,7 % (S mediana –)  | 50,8 % (S mediana –)  | -13,9 puntos |
| Centrales medidas | 325 | 325 |  |
| Directos (mediana / p95 / máximo) | 24 / 149 / 1000 | 24 / 149 / 1000 |  |
| Candidatos (mediana / p95 / máximo) | 2232 / 4271 / 7693 | 2232 / 4271 / 7693 |  |
| Nodos dibujados, sin la central (mediana / p95 / máximo) | 20 / 113 / 149 | 42 / 149 / 149 | cambia |
| Tiempo de cálculo en ms (mediana / p95 / máximo) | 47,1 / 149,9 / 386,0 | 50,0 / 150,2 / 310,6 |  |
| Centrales que llenan el máximo | 5 de 325 | 21 de 325 | cambia |
| Centrales con el corte en un empate | 21 de 325 | 40 de 325 | cambia |
| Centrales sin ningún nodo | 0 de 325 | 0 de 325 |  |
| Centrales con menos de 3 nodos | 0 de 325 | 0 de 325 |  |
| K (credibilidad de lo que lo une) de lo dibujado: mediana / mínimo | 0,87 / 0,31 | 0,81 / 0,25 | cambia |
| Nodos dudosos dibujados (K < 0,5) | 108 de 9587 (1,1 %) | 1101 de 16604 (6,6 %) | cambia |
