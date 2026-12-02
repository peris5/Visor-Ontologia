# Informe del laboratorio de relevancia

- Fecha: 2/12/2026, 22:18:02
- Datos: simuladaGrande (puerto 8001), con credibilidad simulada y registros falsos; maxParticipantesIntermediario 10, maxParticipantesEvidencia 200; usarCredibilidad true
- Muestra: 325 entidades (325 creadores) de las 25683 que hay, semilla 7, umbral 0.3
- Los valores de la configuración son una propuesta pendiente de validar.

## Propiedades

|  |  | Propiedad | Detalle |
|---|---|---|---|
| ✔ | P0 | El cálculo rápido da lo mismo que la fórmula | diferencia máxima 0.0e+0 |
| ✔ | P1 | Añadir una relación no baja a nadie |  |
| ✔ | P2 | Ningún directo baja de su propia evidencia |  |
| ✔ | P3 | Un deducido sin evidencia propia no supera a su mejor padre |  |
| ✔ | P4 | Cuatro tipos de vínculo pesan más que diez exposiciones | 10 exposiciones 0.627 · 4 tipos 0.939 |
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

## Medición

| Medida | Hay | Entran | % | S mediana | S máxima | Esperado |  |
|---|---|---|---|---|---|---|---|
| Maestros dentro | 324 | 252 | 77,8 % | 0,565 | 0,994 | ≥ 95 % | ✘ |
| Alumnos dentro | 649 | 400 | 61,6 % | 0,385 | 0,915 | ≥ 90 % | ✘ |
| Obras propias dentro | 8540 | 4101 | 48,0 % | 0,950 | 0,984 |  |  |
| Obras del maestro de su época | 14653 | 342 | 2,3 % | 0,118 | 0,573 | S mediana mayor que la de las muy posteriores | ✔ |
| Obras del maestro muy posteriores | 8720 | 6 | 0,1 % | 0,034 | 0,326 |  |  |
| Obras del maestro sin fecha | 2921 | 137 | 4,7 % | 0,150 | 0,487 |  |  |
| Obras de amigos | 41248 | 4 | 0,0 % | 0,015 | 0,531 | ≤ 1 % | ✔ |
| Cónyuges no artistas de amigos | 939 | 0 | 0,0 % | 0,008 | 0,071 | ≤ 0 % | ✔ |
| Compañeros solo por una organización grande | 110889 | 0 | 0,0 % | 0,022 | 0,233 | ≤ 1 % | ✔ |
| Obras coexpuestas de otros autores | 12612 | 32 | 0,3 % | 0,050 | 0,472 |  |  |
| Personas solo por coincidencias | 31118 | 877 | 2,8 % | 0,062 | 0,801 |  |  |
| Maestros ciertos dentro | 206 | 184 | 89,3 % | 0,688 | 0,994 |  |  |
| Alumnos ciertos dentro | 297 | 250 | 84,2 % | 0,485 | 0,755 |  |  |
| Amigos artistas ciertos dentro | 937 | 313 | 33,4 % | 0,254 | 0,974 |  |  |
| Maestros FALSOS dentro | 118 | 68 | 57,6 % | 0,475 | 0,941 |  |  |
| Obras de maestros falsos dentro | 6994 | 38 | 0,5 % | 0,100 | 0,531 |  |  |
| Amigos FALSOS dentro | 1525 | 173 | 11,3 % | 0,161 | 0,968 |  |  |
| Atribuciones FALSAS dentro | 1131 | 369 | 32,6 % | 0,700 | 0,960 |  |  |
| De los maestros que entran, los ciertos | 252 | 184 | 73,0 % | – | – |  |  |
| De los amigos que entran, los ciertos | 486 | 313 | 64,4 % | – | – |  |  |

| Tamaño |  |
|---|---|
| Centrales medidas | 325 |
| Directos (mediana / p95 / máximo) | 24 / 145 / 1000 |
| Candidatos (mediana / p95 / máximo) | 2151 / 4500 / 7164 |
| Nodos dibujados, sin la central (mediana / p95 / máximo) | 18 / 108 / 149 |
| Tiempo de cálculo en ms (mediana / p95 / máximo) | 17,8 / 56,8 / 149,7 |
| Centrales que llenan el máximo | 4 de 325 |
| Centrales con el corte en un empate | 23 de 325 |
| Centrales sin ningún nodo | 0 de 325 |
| Centrales con menos de 3 nodos | 2 de 325 |
| K (credibilidad de lo que lo une) de lo dibujado: mediana / mínimo | 0,88 / 0,32 |
| Nodos dudosos dibujados (K < 0,5) | 101 de 9665 (1,0 %) |

| Clase | % de lo dibujado |
|---|---|
| OBRA_DE_ARTE | 48,1 % |
| PERSONA | 33,3 % |
| ORGANIZACION | 18,6 % |

| Origen | % de lo dibujado |
|---|---|
| DECLARADA | 77,6 % |
| DEDUCIDA | 22,0 % |
| COINCIDENCIAS | 0,4 % |

### Por qué entran

#### Maestros dentro (252): las 20 de más S

| Central | Entra | Clase | S | R | C | K | Origen | Padres | Por qué |
|---|---|---|---|---|---|---|---|---|---|
| C1515 | C0147 | PERSONA | 0,994 | 0,994 | 1,000 | 0,99 | DECLARADA | TA12, H07557, C0007, C0039, C0525 | Creación (credibilidad 0,95), Mentoría (su maestro; credibilidad 0,85) |
| C0002 | C0001 | PERSONA | 0,941 | 0,941 | 1,000 | 0,94 | DECLARADA | H03056, H01286, H18696, H12174, C1598, y 19 más | Mentoría (su maestro; credibilidad 0,25) · 1 exposición juntos |
| C0308 | C0004 | PERSONA | 0,921 | 0,921 | 1,000 | 0,93 | DECLARADA | TA39, H16083, H19806, GA40, C0523, y 5 más | Mentoría (su maestro; credibilidad 0,85) · 1 exposición juntos |
| C0659 | C0020 | PERSONA | 0,911 | 0,911 | 1,000 | 0,93 | DECLARADA | TA19, C0565, MU13, C0001 | Mentoría (su maestro; credibilidad 0,85) |
| C0169 | C0021 | PERSONA | 0,910 | 0,910 | 1,000 | 0,92 | DECLARADA | TA37, C1856, MU15, MU13, C0176, y 4 más | Mentoría (su maestro; credibilidad 0,85) · 2 exposiciones juntos |
| C1077 | C0108 | PERSONA | 0,907 | 0,907 | 1,000 | 0,92 | DECLARADA | TA14, MU03 | Mentoría (su maestro; credibilidad 0,85) |
| C0446 | C0003 | PERSONA | 0,889 | 0,889 | 1,000 | 0,90 | DECLARADA | TA23, MU18, C1603, C0141 | Mentoría (su maestro; credibilidad 0,85) |
| C0393 | C0003 | PERSONA | 0,877 | 0,877 | 1,000 | 0,90 | DECLARADA | TA23, C1500, C1513, MU18, C1450 | Mentoría (su maestro; credibilidad 0,85) |
| C0732 | C0001 | PERSONA | 0,876 | 0,876 | 1,000 | 0,90 | DECLARADA | C0225, C1662, GA22, C0347, C0485, y 3 más | Mentoría (su maestro; credibilidad 0,85) |
| C1835 | C1052 | PERSONA | 0,872 | 0,872 | 1,000 | 0,90 | DECLARADA | TA40, TA23, C1405 | Mentoría (su maestro; credibilidad 0,85) |
| C0393 | C0200 | PERSONA | 0,870 | 0,870 | 1,000 | 0,90 | DECLARADA | TA04, GA13, C1712 | Mentoría (su maestro; credibilidad 0,85) |
| C1077 | C1474 | PERSONA | 0,869 | 0,869 | 1,000 | 0,89 | DECLARADA | TA32, MU19, MU03 | Mentoría (su maestro; credibilidad 0,85) |
| C0296 | C1395 | PERSONA | 0,864 | 0,864 | 1,000 | 0,89 | DECLARADA | TA04, MU05 | Mentoría (su maestro; credibilidad 0,85) |
| C0582 | C1249 | PERSONA | 0,863 | 0,863 | 1,000 | 0,89 | DECLARADA | TA29 | Mentoría (su maestro; credibilidad 0,85) |
| C0621 | C0484 | PERSONA | 0,862 | 0,862 | 1,000 | 0,89 | DECLARADA | TA05, MU19, C0747 | Mentoría (su maestro; credibilidad 0,85) |
| C0335 | C0001 | PERSONA | 0,862 | 0,862 | 1,000 | 0,88 | DECLARADA | C0054, H03031, MU14, GA04, C1253, y 2 más | Mentoría (su maestro; credibilidad 0,85) |
| C0348 | C0635 | PERSONA | 0,862 | 0,862 | 1,000 | 0,89 | DECLARADA | TA37, MU08, H12656, CI01 | Mentoría (su maestro; credibilidad 0,85) · 1 exposición juntos |
| C1084 | C0365 | PERSONA | 0,862 | 0,862 | 1,000 | 0,89 | DECLARADA | TA20, MU21, AC01, C0684, C0441 | Mentoría (su maestro; credibilidad 0,85) |
| C0719 | C0150 | PERSONA | 0,862 | 0,862 | 1,000 | 0,89 | DECLARADA | TA11, MU08, H12519, C1075, C1665, y 1 más | Mentoría (su maestro; credibilidad 0,85) · 1 exposición juntos |
| C1009 | C0126 | PERSONA | 0,860 | 0,860 | 1,000 | 0,89 | DECLARADA | TA08 | Mentoría (su maestro; credibilidad 0,85) |

#### Maestros dentro: los que se quedan fuera (72)

| Central | Fuera | S | K | Puesto en el orden | ¿La central llena el máximo? |
|---|---|---|---|---|---|
| C1792 | C0054 | 0,295 | 0,30 | 14 | no |
| C0469 | C0036 | 0,295 | 0,31 | 41 | no |
| C1174 | C0519 | 0,290 | 0,30 | 15 | no |
| C1383 | C0738 | 0,290 | 0,30 | 11 | no |
| C0346 | C0149 | 0,289 | 0,30 | 36 | no |
| C0912 | C0016 | 0,286 | 0,30 | 28 | no |
| C0233 | C0793 | 0,285 | 0,30 | 31 | no |
| C1132 | C0042 | 0,285 | 0,30 | 13 | no |
| C1120 | C0154 | 0,284 | 0,30 | 17 | no |
| C0493 | C0081 | 0,283 | 0,30 | 25 | no |
| C0563 | C0005 | 0,275 | 0,29 | 15 | no |
| C0238 | C0123 | 0,273 | 0,29 | 43 | no |
| C0121 | C0142 | 0,272 | 0,28 | 55 | no |
| C1571 | C0018 | 0,270 | 0,28 | 7 | no |
| C1834 | C0005 | 0,269 | 0,28 | 9 | no |
| C0016 | C0494 | 0,266 | 0,28 | 129 | no |
| C1723 | C0050 | 0,266 | 0,28 | 13 | no |
| C0324 | C0263 | 0,266 | 0,28 | 62 | no |
| C1204 | C0070 | 0,263 | 0,28 | 23 | no |
| C0703 | C1608 | 0,262 | 0,27 | 28 | no |

#### Alumnos dentro (400): las 20 de más S

| Central | Entra | Clase | S | R | C | K | Origen | Padres | Por qué |
|---|---|---|---|---|---|---|---|---|---|
| C0001 | C0002 | PERSONA | 0,915 | 0,915 | 1,000 | 0,93 | DEDUCIDA | H03056, H12174, H01286, H18696, H16349, y 26 más | Creación de H03056 (Creación) · Creación de H12174 (Creación) · Creación de H01286 (Creación) · Creación de H18696 (Creación) · Creación de H16349 (Creación) · … · Coinciden en 1 exposición |
| C0021 | C0169 | PERSONA | 0,755 | 0,755 | 1,000 | 0,87 | DECLARADA | C1856, TA37, MU15, MU13, C0003, y 10 más | Mentoría (su aprendiz; credibilidad 0,85) · 2 exposiciones juntos |
| C0004 | C0308 | PERSONA | 0,739 | 0,739 | 1,000 | 0,89 | DECLARADA | TA39, H11405, GA40, C0523, MU08, y 3 más | Mentoría (su aprendiz; credibilidad 0,85) · 1 exposición juntos |
| C0732 | C1264 | PERSONA | 0,730 | 0,730 | 1,000 | 0,87 | DECLARADA | TA33, C0001 | Mentoría (su aprendiz; credibilidad 0,85), Amistad (credibilidad 0,70) |
| C0021 | C0964 | PERSONA | 0,699 | 0,699 | 1,000 | 0,85 | DECLARADA | TA37, MU15, C0930, C0003, H12491, y 7 más | Mentoría (su aprendiz; credibilidad 0,85) · 1 exposición juntos |
| C0020 | C0659 | PERSONA | 0,686 | 0,686 | 1,000 | 0,87 | DECLARADA | TA19, MU13, C0216 | Mentoría (su aprendiz; credibilidad 0,85) |
| C0001 | C0543 | PERSONA | 0,682 | 0,682 | 1,000 | 0,82 | DECLARADA | C0012, C1729, MU22, MU08, C0102, y 1 más | Mentoría (su aprendiz; credibilidad 0,85) |
| C0197 | C1181 | PERSONA | 0,680 | 0,680 | 1,000 | 0,84 | DECLARADA | H06347, GA25, CI02 | Mentoría (su aprendiz; credibilidad 0,85) · 1 exposición juntos |
| C0001 | C0485 | PERSONA | 0,676 | 0,676 | 1,000 | 0,84 | DECLARADA | TA20, H08933, C0392, C0732, C0025, y 2 más | Mentoría (su aprendiz; credibilidad 0,85) |
| C0001 | C0732 | PERSONA | 0,673 | 0,673 | 1,000 | 0,84 | DECLARADA | C0225, C0347, C1662, GA22, C0485, y 1 más | Mentoría (su aprendiz; credibilidad 0,85) |
| C0001 | C0643 | PERSONA | 0,669 | 0,669 | 1,000 | 0,88 | DECLARADA | TA20, C1773, MU14, C0025, C1698, y 10 más | Mentoría (su aprendiz; credibilidad 0,85) |
| C0003 | C0446 | PERSONA | 0,660 | 0,660 | 1,000 | 0,82 | DECLARADA | TA23, MU18, C0223, C1173, C0280, y 2 más | Mentoría (su aprendiz; credibilidad 0,85) |
| C0001 | C0392 | PERSONA | 0,655 | 0,655 | 1,000 | 0,80 | DECLARADA | C1382, H14060, MU13, C0163, C0485, y 8 más | Mentoría (su aprendiz; credibilidad 0,70) · 2 exposiciones juntos |
| C0152 | C0497 | PERSONA | 0,651 | 0,651 | 1,000 | 0,86 | DECLARADA | TA30, MU04, MU19, C0175, C0674, y 5 más | Mentoría (su aprendiz; credibilidad 0,85) · 2 exposiciones juntos |
| C0001 | C1919 | PERSONA | 0,649 | 0,649 | 1,000 | 0,89 | DECLARADA | TA20, C0033, C0158 | Mentoría (su aprendiz; credibilidad 0,85) |
| C0003 | C0393 | PERSONA | 0,640 | 0,640 | 1,000 | 0,81 | DECLARADA | TA23, C1513, MU18, C1500, C0021, y 9 más | Mentoría (su aprendiz; credibilidad 0,85) |
| C0001 | C1989 | PERSONA | 0,636 | 0,636 | 1,000 | 0,87 | DECLARADA | C0025, MU08, MU14, H13461, C1181, y 2 más | Mentoría (su aprendiz; credibilidad 0,85) |
| C0003 | C0442 | PERSONA | 0,633 | 0,633 | 1,000 | 0,74 | DECLARADA | H13100, C0219, C0055, C1280, H06747, y 4 más | Mentoría (su aprendiz; credibilidad 0,85) |
| C1984 | C0632 | PERSONA | 0,624 | 0,624 | 1,000 | 0,86 | DECLARADA | TA08, MU13, MU17, C0153 | Mentoría (su aprendiz; credibilidad 0,85) · 1 exposición juntos |
| C0483 | C1882 | PERSONA | 0,621 | 0,621 | 1,000 | 0,87 | DECLARADA | TA12, MU06 | Mentoría (su aprendiz; credibilidad 0,85) |

#### Alumnos dentro: los que se quedan fuera (249)

| Central | Fuera | S | K | Puesto en el orden | ¿La central llena el máximo? |
|---|---|---|---|---|---|
| C0001 | C1369 | 0,549 | 0,82 | 150 | sí |
| C0001 | C0801 | 0,535 | 0,71 | 158 | sí |
| C0001 | C1382 | 0,533 | 0,77 | 160 | sí |
| C0001 | C1354 | 0,525 | 0,77 | 166 | sí |
| C0001 | C1598 | 0,522 | 0,84 | 167 | sí |
| C0001 | C0585 | 0,515 | 0,72 | 169 | sí |
| C0001 | C0983 | 0,510 | 0,74 | 171 | sí |
| C0001 | C0035 | 0,480 | 0,59 | 182 | sí |
| C0001 | C1674 | 0,477 | 0,64 | 183 | sí |
| C0001 | C0224 | 0,475 | 0,63 | 187 | sí |
| C0001 | C0458 | 0,473 | 0,64 | 190 | sí |
| C0001 | C0102 | 0,471 | 0,56 | 191 | sí |
| C0001 | C1556 | 0,470 | 0,65 | 192 | sí |
| C0001 | C1944 | 0,463 | 0,64 | 196 | sí |
| C0001 | C1094 | 0,450 | 0,72 | 204 | sí |
| C0001 | C0214 | 0,446 | 0,71 | 207 | sí |
| C0001 | C0676 | 0,444 | 0,72 | 208 | sí |
| C0001 | C0187 | 0,431 | 0,57 | 219 | sí |
| C0001 | C0104 | 0,428 | 0,70 | 223 | sí |
| C0001 | C0158 | 0,428 | 0,56 | 224 | sí |

#### Obras propias dentro (4101): las 20 de más S

| Central | Entra | Clase | S | R | C | K | Origen | Padres | Por qué |
|---|---|---|---|---|---|---|---|---|---|
| C1299 | H21977 | OBRA_DE_ARTE | 0,984 | 0,984 | 1,000 | 0,98 | DECLARADA | C0090, GA36 | Creación (credibilidad 0,95), Influencia · 2 exposiciones juntos |
| C1981 | H06236 | OBRA_DE_ARTE | 0,973 | 0,973 | 1,000 | 0,97 | DECLARADA | H05380, H01689, GA27 | Creación (credibilidad 0,95) · 5 exposiciones juntos |
| C0089 | H17377 | OBRA_DE_ARTE | 0,970 | 0,970 | 1,000 | 0,97 | DECLARADA | H02860, H05992, GA38, MU13 | Creación (credibilidad 0,95) · 3 exposiciones juntos |
| C1723 | H16084 | OBRA_DE_ARTE | 0,970 | 0,970 | 1,000 | 0,97 | DECLARADA | H11525, GA08, H03336, MU17 | Creación (credibilidad 0,95) · 3 exposiciones juntos |
| C1492 | H21363 | OBRA_DE_ARTE | 0,970 | 0,970 | 1,000 | 0,97 | DECLARADA | H09731, GA30, GA18 | Creación (credibilidad 0,95) · 5 exposiciones juntos |
| C1298 | H00350 | OBRA_DE_ARTE | 0,970 | 0,970 | 1,000 | 0,97 | DECLARADA | H06583, H16359, GA29, GA35 | Creación (credibilidad 0,95) · 2 exposiciones juntos |
| C0014 | H12542 | OBRA_DE_ARTE | 0,970 | 0,970 | 1,000 | 0,97 | DECLARADA | H18649, GA36, H09452, GA02, MU01 | Creación (credibilidad 0,95) · 3 exposiciones juntos |
| C0117 | H13691 | OBRA_DE_ARTE | 0,970 | 0,970 | 1,000 | 0,97 | DECLARADA | H15025, MU14, GA40, MU04 | Creación (credibilidad 0,95) · 3 exposiciones juntos |
| C0401 | H05180 | OBRA_DE_ARTE | 0,970 | 0,970 | 1,000 | 0,97 | DECLARADA | H05348, GA12, GA14 | Creación (credibilidad 0,95) · 5 exposiciones juntos |
| C1378 | H11473 | OBRA_DE_ARTE | 0,969 | 0,969 | 1,000 | 0,97 | DECLARADA | H19122, GA32, GA33 | Creación (credibilidad 0,95) · 3 exposiciones juntos |
| C1378 | H19122 | OBRA_DE_ARTE | 0,969 | 0,969 | 1,000 | 0,97 | DECLARADA | H11473, GA32, GA33 | Creación (credibilidad 0,95) · 3 exposiciones juntos |
| C1613 | H08306 | OBRA_DE_ARTE | 0,969 | 0,969 | 1,000 | 0,97 | DECLARADA | H19371, GA12, GA16, MU01, C1935 | Creación (credibilidad 0,95) · 3 exposiciones juntos |
| C1298 | H16359 | OBRA_DE_ARTE | 0,969 | 0,969 | 1,000 | 0,97 | DECLARADA | H00350, GA29, H16450, MU21 | Creación (credibilidad 0,95) · 4 exposiciones juntos |
| C0169 | H15112 | OBRA_DE_ARTE | 0,969 | 0,969 | 1,000 | 0,97 | DECLARADA | H17178, H09091, GA20, GA15 | Creación (credibilidad 0,95) · 2 exposiciones juntos |
| C0143 | H00765 | OBRA_DE_ARTE | 0,969 | 0,969 | 1,000 | 0,97 | DECLARADA | H17424, H19116, GA07, GA02 | Creación (credibilidad 0,95) · 2 exposiciones juntos |
| C1553 | H11340 | OBRA_DE_ARTE | 0,969 | 0,969 | 1,000 | 0,97 | DECLARADA | H14959, GA21, GA34 | Creación (credibilidad 0,95) · 3 exposiciones juntos |
| C0143 | H07888 | OBRA_DE_ARTE | 0,969 | 0,969 | 1,000 | 0,97 | DECLARADA | H21162, H06720, GA02, GA10, C0599 | Creación (credibilidad 0,95) · 2 exposiciones juntos |
| C0538 | H12928 | OBRA_DE_ARTE | 0,968 | 0,968 | 1,000 | 0,97 | DECLARADA | H05776, GA30, MU08 | Creación (credibilidad 0,95) · 3 exposiciones juntos |
| C0511 | H02067 | OBRA_DE_ARTE | 0,968 | 0,968 | 1,000 | 0,97 | DECLARADA | H06293, GA29, GA21, H20912 | Creación (credibilidad 0,95) · 2 exposiciones juntos |
| C1718 | H16611 | OBRA_DE_ARTE | 0,968 | 0,968 | 1,000 | 0,97 | DECLARADA | H11841, GA04, GA21, H12267 | Creación (credibilidad 0,95) · 3 exposiciones juntos |

#### Obras del maestro de su época (342): las 20 de más S

| Central | Entra | Clase | S | R | C | K | Origen | Padres | Por qué |
|---|---|---|---|---|---|---|---|---|---|
| C1084 | H00615 | OBRA_DE_ARTE | 0,573 | 0,630 | 0,910 | 0,81 | DEDUCIDA | C0365, MU21 | Creación de C0365 (su maestro) · Exposición de MU21 (Exposición) |
| C0393 | H19117 | OBRA_DE_ARTE | 0,537 | 0,590 | 0,910 | 0,83 | DEDUCIDA | C0200, GA13 | Creación de C0200 (su maestro) · Exposición de GA13 (Exposición) |
| C0638 | H06745 | OBRA_DE_ARTE | 0,531 | 0,546 | 0,973 | 0,66 | DEDUCIDA | C0694, C0003, C1802 | Creación de C0694 (su maestro) · Creación de C0003 (su maestro) · Creación de C1802 (Amistad) |
| C0974 | H01567 | OBRA_DE_ARTE | 0,512 | 0,559 | 0,916 | 0,86 | DEDUCIDA | C0223, MU18 | Creación de C0223 (su maestro) · Exposición de MU18 (Exposición) · Coinciden en 1 exposición |
| C0308 | H11405 | OBRA_DE_ARTE | 0,498 | 0,537 | 0,926 | 0,90 | DEDUCIDA | C0004, H16083, H19806, GA40 | Creación de C0004 (su maestro) · Exposición de H16083 (Creación) · Exposición de H19806 (Creación) · Exposición de GA40 (Exposición) · Coinciden en 1 exposición |
| C0363 | H17048 | OBRA_DE_ARTE | 0,470 | 0,516 | 0,910 | 0,76 | DEDUCIDA | C0336, GA02 | Creación de C0336 (su maestro) · Exposición de GA02 (Exposición) |
| C0937 | H06591 | OBRA_DE_ARTE | 0,456 | 0,501 | 0,910 | 0,69 | DEDUCIDA | C0258, MU13 | Creación de C0258 (su maestro) · Exposición de MU13 (Exposición) |
| C0348 | H13796 | OBRA_DE_ARTE | 0,434 | 0,620 | 0,700 | 0,81 | DEDUCIDA | C0635 | Creación de C0635 (su maestro) |
| C0827 | H05583 | OBRA_DE_ARTE | 0,434 | 0,619 | 0,700 | 0,81 | DEDUCIDA | C0586 | Creación de C0586 (su maestro) |
| C0749 | H13673 | OBRA_DE_ARTE | 0,433 | 0,618 | 0,700 | 0,81 | DEDUCIDA | C1961 | Creación de C1961 (su maestro) |
| C0638 | H04819 | OBRA_DE_ARTE | 0,433 | 0,618 | 0,700 | 0,81 | DEDUCIDA | C0694 | Creación de C0694 (su maestro) |
| C1497 | H04819 | OBRA_DE_ARTE | 0,433 | 0,618 | 0,700 | 0,81 | DEDUCIDA | C0694 | Creación de C0694 (su maestro) |
| C0773 | H08412 | OBRA_DE_ARTE | 0,432 | 0,617 | 0,700 | 0,81 | DEDUCIDA | C1895 | Creación de C1895 (su maestro) |
| C0530 | H05688 | OBRA_DE_ARTE | 0,432 | 0,617 | 0,700 | 0,81 | DEDUCIDA | C0684 | Creación de C0684 (su maestro) |
| C0348 | H12685 | OBRA_DE_ARTE | 0,432 | 0,617 | 0,700 | 0,81 | DEDUCIDA | C0635 | Creación de C0635 (su maestro) |
| C0062 | H09622 | OBRA_DE_ARTE | 0,431 | 0,616 | 0,700 | 0,81 | DEDUCIDA | C1174 | Creación de C1174 (su maestro) |
| C1004 | H19440 | OBRA_DE_ARTE | 0,430 | 0,614 | 0,700 | 0,81 | DEDUCIDA | C1465 | Creación de C1465 (su maestro) |
| C1077 | H16258 | OBRA_DE_ARTE | 0,430 | 0,614 | 0,700 | 0,81 | DEDUCIDA | C1474 | Creación de C1474 (su maestro) |
| C0530 | H10781 | OBRA_DE_ARTE | 0,430 | 0,614 | 0,700 | 0,81 | DEDUCIDA | C0684 | Creación de C0684 (su maestro) |
| C0530 | H00363 | OBRA_DE_ARTE | 0,430 | 0,614 | 0,700 | 0,81 | DEDUCIDA | C0684 | Creación de C0684 (su maestro) |

#### Obras del maestro muy posteriores (6)

| Central | Entra | Clase | S | R | C | K | Origen | Padres | Por qué |
|---|---|---|---|---|---|---|---|---|---|
| C1077 | H18772 | OBRA_DE_ARTE | 0,326 | 0,466 | 0,700 | 0,86 | DEDUCIDA | C0108 | Creación de C0108 (su maestro) |
| C1077 | H07341 | OBRA_DE_ARTE | 0,324 | 0,463 | 0,700 | 0,85 | DEDUCIDA | C0108 | Creación de C0108 (su maestro) |
| C1077 | H15070 | OBRA_DE_ARTE | 0,324 | 0,463 | 0,700 | 0,85 | DEDUCIDA | C0108 | Creación de C0108 (su maestro) |
| C1077 | H17426 | OBRA_DE_ARTE | 0,324 | 0,463 | 0,700 | 0,85 | DEDUCIDA | C0108 | Creación de C0108 (su maestro) |
| C1077 | H19177 | OBRA_DE_ARTE | 0,324 | 0,463 | 0,700 | 0,85 | DEDUCIDA | C0108 | Creación de C0108 (su maestro) |
| C1881 | H02748 | OBRA_DE_ARTE | 0,317 | 0,349 | 0,910 | 0,71 | DEDUCIDA | C0179, C0105 | Creación de C0179 (Colaboración) · Creación de C0105 (su maestro) |

#### Obras del maestro sin fecha (137): las 20 de más S

| Central | Entra | Clase | S | R | C | K | Origen | Padres | Por qué |
|---|---|---|---|---|---|---|---|---|---|
| C0719 | H20646 | OBRA_DE_ARTE | 0,487 | 0,535 | 0,911 | 0,83 | DEDUCIDA | C0150, MU08, H12519 | Creación de C0150 (su maestro) · Exposición de MU08 (Exposición) · Exposición de H12519 (Creación) · Coinciden en 1 exposición |
| C1806 | H03574 | OBRA_DE_ARTE | 0,453 | 0,498 | 0,910 | 0,68 | DEDUCIDA | C0638, MU08 | Creación de C0638 (su maestro) · Exposición de MU08 (Exposición) |
| C0469 | H21860 | OBRA_DE_ARTE | 0,442 | 0,486 | 0,910 | 0,80 | DEDUCIDA | C0201, MU03 | Creación de C0201 (su maestro) · Exposición de MU03 (Exposición) |
| C0773 | H17467 | OBRA_DE_ARTE | 0,433 | 0,619 | 0,700 | 0,81 | DEDUCIDA | C1895 | Creación de C1895 (su maestro) |
| C0827 | H04810 | OBRA_DE_ARTE | 0,433 | 0,618 | 0,700 | 0,81 | DEDUCIDA | C0586 | Creación de C0586 (su maestro) |
| C0348 | H16168 | OBRA_DE_ARTE | 0,432 | 0,617 | 0,700 | 0,81 | DEDUCIDA | C0635 | Creación de C0635 (su maestro) |
| C0530 | H08548 | OBRA_DE_ARTE | 0,430 | 0,614 | 0,700 | 0,81 | DEDUCIDA | C0684 | Creación de C0684 (su maestro) |
| C0400 | H13745 | OBRA_DE_ARTE | 0,430 | 0,614 | 0,700 | 0,81 | DEDUCIDA | C1320 | Creación de C1320 (su maestro) |
| C0582 | H02658 | OBRA_DE_ARTE | 0,430 | 0,614 | 0,700 | 0,81 | DEDUCIDA | C1249 | Creación de C1249 (su maestro) |
| C0582 | H03345 | OBRA_DE_ARTE | 0,430 | 0,614 | 0,700 | 0,81 | DEDUCIDA | C1249 | Creación de C1249 (su maestro) |
| C0582 | H04197 | OBRA_DE_ARTE | 0,430 | 0,614 | 0,700 | 0,81 | DEDUCIDA | C1249 | Creación de C1249 (su maestro) |
| C0582 | H04863 | OBRA_DE_ARTE | 0,430 | 0,614 | 0,700 | 0,81 | DEDUCIDA | C1249 | Creación de C1249 (su maestro) |
| C0582 | H19043 | OBRA_DE_ARTE | 0,430 | 0,614 | 0,700 | 0,81 | DEDUCIDA | C1249 | Creación de C1249 (su maestro) |
| C0582 | H20014 | OBRA_DE_ARTE | 0,430 | 0,614 | 0,700 | 0,81 | DEDUCIDA | C1249 | Creación de C1249 (su maestro) |
| C0905 | H03961 | OBRA_DE_ARTE | 0,418 | 0,597 | 0,700 | 0,81 | DEDUCIDA | C0844 | Creación de C0844 (su maestro) |
| C1028 | H10182 | OBRA_DE_ARTE | 0,418 | 0,597 | 0,700 | 0,81 | DEDUCIDA | C0696 | Creación de C0696 (su maestro) |
| C0905 | H18713 | OBRA_DE_ARTE | 0,416 | 0,595 | 0,700 | 0,81 | DEDUCIDA | C0844 | Creación de C0844 (su maestro) |
| C1028 | H03101 | OBRA_DE_ARTE | 0,416 | 0,595 | 0,700 | 0,81 | DEDUCIDA | C0696 | Creación de C0696 (su maestro) |
| C0346 | H20074 | OBRA_DE_ARTE | 0,404 | 0,578 | 0,700 | 0,81 | DEDUCIDA | C0997 | Creación de C0997 (su maestro) |
| C0324 | H20639 | OBRA_DE_ARTE | 0,387 | 0,553 | 0,700 | 0,83 | DEDUCIDA | C0555 | Creación de C0555 (su maestro) |

#### Obras de amigos (4)

| Central | Entra | Clase | S | R | C | K | Origen | Padres | Por qué |
|---|---|---|---|---|---|---|---|---|---|
| C0638 | H06745 | OBRA_DE_ARTE | 0,531 | 0,546 | 0,973 | 0,66 | DEDUCIDA | C0694, C0003, C1802 | Creación de C0694 (su maestro) · Creación de C0003 (su maestro) · Creación de C1802 (Amistad) |
| C0400 | H09731 | OBRA_DE_ARTE | 0,344 | 0,378 | 0,910 | 0,71 | DEDUCIDA | C0838, C1492 | Creación de C0838 (Colaboración) · Creación de C1492 (Amistad) |
| C1213 | H20301 | OBRA_DE_ARTE | 0,337 | 0,371 | 0,910 | 0,66 | DEDUCIDA | C0903, C1916 | Creación de C0903 (Colaboración) · Creación de C1916 (Amistad) |
| C0773 | H12380 | OBRA_DE_ARTE | 0,314 | 0,345 | 0,910 | 0,65 | DEDUCIDA | C0868, C0003 | Creación de C0868 (Colaboración) · Creación de C0003 (Amistad) |

#### Obras coexpuestas de otros autores (32): las 20 de más S

| Central | Entra | Clase | S | R | C | K | Origen | Padres | Por qué |
|---|---|---|---|---|---|---|---|---|---|
| C0416 | H05261 | OBRA_DE_ARTE | 0,472 | 0,516 | 0,916 | 0,83 | DEDUCIDA | C1733, MU22, H21239 | Creación de C1733 (Colaboración) · Exposición de MU22 (Exposición) · Exposición de H21239 (Creación) · Coinciden en 1 exposición |
| C0416 | H02694 | OBRA_DE_ARTE | 0,423 | 0,461 | 0,918 | 0,73 | DEDUCIDA | C1093, MU25, H21941 | Creación de C1093 (Colaboración) · Exposición de MU25 (Exposición) · Exposición de H21941 (Creación) · Coinciden en 1 exposición |
| C0143 | H20898 | OBRA_DE_ARTE | 0,402 | 0,480 | 0,837 | 0,85 | DEDUCIDA | H16147, C0599, GA10, H06720, H07888, y 1 más | Exposición de H16147 (Creación) · Creación de C0599 (coinciden en 4 eventos) · Exposición de GA10 (Exposición) · Exposición de H06720 (Creación) · Exposición de H07888 (Creación) · … · Coinciden en 2 exposiciones |
| C1833 | H11524 | OBRA_DE_ARTE | 0,398 | 0,437 | 0,911 | 0,80 | DEDUCIDA | C1746, MU19 | Creación de C1746 (Colaboración) · Exposición de MU19 (Exposición) · Coinciden en 1 exposición |
| C0420 | H12397 | OBRA_DE_ARTE | 0,398 | 0,429 | 0,926 | 0,90 | DEDUCIDA | C0297, H12711, H19994, GA14 | Creación de C0297 (Amistad) · Exposición de H12711 (Creación) · Exposición de H19994 (Creación) · Exposición de GA14 (Exposición) · Coinciden en 1 exposición |
| C0061 | H21893 | OBRA_DE_ARTE | 0,380 | 0,407 | 0,934 | 0,84 | DEDUCIDA | H01913, H10210, GA19, H12831, MU03 | Exposición de H01913 (Creación) · Exposición de H10210 (Creación) · Exposición de GA19 (Exposición) · Exposición de H12831 (Creación) · Exposición de MU03 (Exposición) · … · Coinciden en 2 exposiciones |
| C0211 | H20348 | OBRA_DE_ARTE | 0,379 | 0,409 | 0,926 | 0,90 | DEDUCIDA | H10567, H16312, C0001, GA05 | Exposición de H10567 (Creación) · Exposición de H16312 (Creación) · Creación de C0001 (Creación) · Exposición de GA05 (Exposición) · Coinciden en 1 exposición |
| C0024 | H11646 | OBRA_DE_ARTE | 0,376 | 0,406 | 0,926 | 0,92 | DEDUCIDA | H04614, H07207, C0002, GA34 | Exposición de H04614 (Creación) · Exposición de H07207 (Creación) · Creación de C0002 (Creación) · Exposición de GA34 (Exposición) · Coinciden en 1 exposición |
| C0089 | H07505 | OBRA_DE_ARTE | 0,368 | 0,465 | 0,791 | 0,92 | DEDUCIDA | H05992, H13020, H17377, GA38, H15576 | Exposición de H05992 (Creación) · Exposición de H13020 (Creación) · Exposición de H17377 (Creación) · Exposición de GA38 (Exposición) · Exposición de H15576 (Creación) · … · Coinciden en 2 exposiciones |
| C0211 | H21982 | OBRA_DE_ARTE | 0,367 | 0,394 | 0,930 | 0,92 | DEDUCIDA | H10567, H16312, GA05, MU08, C0001 | Exposición de H10567 (Creación) · Exposición de H16312 (Creación) · Exposición de GA05 (Exposición) · Exposición de MU08 (Exposición) · Exposición de C0001 (Creación) · … · Coinciden en 1 exposición |
| C0093 | H04584 | OBRA_DE_ARTE | 0,367 | 0,400 | 0,918 | 0,72 | DEDUCIDA | C1907, MU17, C0272, H20761, C0023, y 1 más | Creación de C1907 (Colaboración) · Exposición de MU17 (Exposición) · Exposición de C0272 (su aprendiz) · Exposición de H20761 (Creación) · Exposición de C0023 (Amistad) · … · Coinciden en 1 exposición |
| C0089 | H03072 | OBRA_DE_ARTE | 0,366 | 0,462 | 0,791 | 0,92 | DEDUCIDA | H05992, H13020, H17377, GA38, H15576 | Exposición de H05992 (Creación) · Exposición de H13020 (Creación) · Exposición de H17377 (Creación) · Exposición de GA38 (Exposición) · Exposición de H15576 (Creación) · … · Coinciden en 2 exposiciones |
| C0107 | H19923 | OBRA_DE_ARTE | 0,355 | 0,389 | 0,912 | 0,71 | DEDUCIDA | C1534, MU19, H06373, C0246 | Creación de C1534 (Colaboración) · Exposición de MU19 (Exposición) · Exposición de H06373 (Creación) · Exposición de C0246 (Amistad) · Coinciden en 1 exposición |
| C0383 | H13124 | OBRA_DE_ARTE | 0,350 | 0,383 | 0,916 | 0,86 | DEDUCIDA | C1532, MU07, C0609 | Creación de C1532 (Colaboración) · Exposición de MU07 (Exposición) · Exposición de C0609 (coinciden en 4 eventos) · Coinciden en 1 exposición |
| C0531 | H21508 | OBRA_DE_ARTE | 0,350 | 0,378 | 0,926 | 0,68 | DEDUCIDA | H02734, H06005, C0680, GA25 | Exposición de H02734 (Creación) · Exposición de H06005 (Creación) · Creación de C0680 (Creación) · Exposición de GA25 (Exposición) · Coinciden en 1 exposición |
| C0723 | H06765 | OBRA_DE_ARTE | 0,347 | 0,375 | 0,926 | 0,93 | DEDUCIDA | H04756, H10352, GA14, MU03 | Exposición de H04756 (Creación) · Exposición de H10352 (Creación) · Exposición de GA14 (Exposición) · Exposición de MU03 (Exposición) · Coinciden en 1 exposición |
| C1967 | H00690 | OBRA_DE_ARTE | 0,343 | 0,376 | 0,911 | 0,83 | DEDUCIDA | C0202, MU09 | Creación de C0202 (Colaboración) · Exposición de MU09 (Exposición) · Coinciden en 1 exposición |
| C0169 | H05973 | OBRA_DE_ARTE | 0,338 | 0,365 | 0,926 | 0,90 | DEDUCIDA | H07953, H02583, GA14, GA02 | Exposición de H07953 (Creación) · Exposición de H02583 (Creación) · Exposición de GA14 (Exposición) · Exposición de GA02 (Exposición) · Coinciden en 1 exposición |
| C0197 | H10683 | OBRA_DE_ARTE | 0,337 | 0,366 | 0,922 | 0,89 | DEDUCIDA | C1181, H06347, GA25 | Creación de C1181 (su aprendiz) · Exposición de H06347 (Creación) · Exposición de GA25 (Exposición) · Coinciden en 1 exposición |
| C0308 | H12258 | OBRA_DE_ARTE | 0,337 | 0,370 | 0,913 | 0,67 | DEDUCIDA | C0730, MU10, H08923, C0759, C0024 | Creación de C0730 (Colaboración) · Exposición de MU10 (Exposición) · Exposición de H08923 (Creación) · Exposición de C0759 (Amistad) · Exposición de C0024 (Amistad) · … · Coinciden en 1 exposición |

#### Personas solo por coincidencias (877): las 20 de más S

| Central | Entra | Clase | S | R | C | K | Origen | Padres | Por qué |
|---|---|---|---|---|---|---|---|---|---|
| C0007 | C0001 | PERSONA | 0,801 | 0,801 | 1,000 | 0,83 | DEDUCIDA | H02168, C0543, H05643, C0458, C1698, y 12 más | Creación de H02168 (Creación) · Mentoría de C0543 (Creación) · Creación de H05643 (Creación) · Mentoría de C0458 (Creación) · Mentoría de C1698 (Colaboración) · … · Coinciden en 1 exposición |
| C0002 | C0013 | PERSONA | 0,789 | 0,789 | 1,000 | 0,87 | COINCIDENCIAS | H15227, H17702, H04126, MU14, H08169, y 13 más | Coinciden en 5 eventos · además, a través de H15227 (Creación (credibilidad 0,95)) |
| C0013 | C0002 | PERSONA | 0,741 | 0,741 | 1,000 | 0,84 | COINCIDENCIAS | H15227, H17702, MU14, C0052, H08169, y 9 más | Coinciden en 5 eventos · además, a través de H15227 (Creación (credibilidad 0,95)) |
| C0016 | C0001 | PERSONA | 0,740 | 0,740 | 1,000 | 0,83 | COINCIDENCIAS | H05657, H17025, MU25, C0042, H12796, y 16 más | Coinciden en 5 eventos · además, a través de H05657 (Creación (credibilidad 0,95)) |
| C0001 | C0007 | PERSONA | 0,739 | 0,739 | 1,000 | 0,81 | DEDUCIDA | C0543, H02168, H05643, C1698, GA05, y 22 más | Creación de C0543 (su aprendiz) · Creación de H02168 (Creación) · Creación de H05643 (Creación) · Colaboración de C1698 (su aprendiz) · Exposición de GA05 (Exposición) · … · Coinciden en 1 exposición |
| C0001 | C0016 | PERSONA | 0,710 | 0,710 | 0,999 | 0,85 | DEDUCIDA | H05657, H17025, MU25, GA04, H14243, y 14 más | Creación de H05657 (Creación) · Creación de H17025 (Creación) · Exposición de MU25 (Exposición) · Exposición de GA04 (Exposición) · Creación de H14243 (Creación) · … · Coinciden en 5 eventos |
| C0004 | C0027 | PERSONA | 0,704 | 0,704 | 1,000 | 0,80 | DEDUCIDA | H06308, H13059, H16096, H19852, GA15, y 5 más | Creación de H06308 (Creación) · Exposición de H13059 (Creación) · Exposición de H16096 (Creación) · Exposición de H19852 (Creación) · Exposición de GA15 (Exposición) · … · Coinciden en 3 eventos |
| C0003 | C0034 | PERSONA | 0,698 | 0,698 | 1,000 | 0,84 | DEDUCIDA | TA23, H03112, MU15, MU20, H10565, y 17 más | Mentoría de TA23 (Mentoría) · Creación de H03112 (Creación) · Exposición de MU15 (Exposición) · Exposición de MU20 (Exposición) · Exposición de H10565 (Creación) · … · Coinciden en 2 exposiciones |
| C0003 | C0018 | PERSONA | 0,696 | 0,696 | 1,000 | 0,75 | DEDUCIDA | C1056, H10992, C0326, H11512, H16178, y 40 más | Creación de C1056 (Creación) · Creación de H10992 (Creación) · Mentoría de C0326 (su aprendiz) · Creación de H11512 (Creación) · Creación de H16178 (Creación) · … · Coinciden en 1 evento |
| C0001 | C0032 | PERSONA | 0,694 | 0,694 | 1,000 | 0,79 | DEDUCIDA | C0226, H21078, C0058, H15960, MU22, y 18 más | Creación de C0226 (Creación) · Creación de H21078 (Creación) · Creación de C0058 (Creación) · Creación de H15960 (Creación) · Exposición de MU22 (Exposición) · … · Coinciden en 1 exposición |
| C0002 | C0594 | PERSONA | 0,692 | 0,696 | 0,995 | 0,86 | DEDUCIDA | C1550, H00514, H19981, GA22, H03260, y 5 más | Creación de C1550 (Colaboración) · Exposición de H00514 (Creación) · Exposición de H19981 (Creación) · Exposición de GA22 (Exposición) · Exposición de H03260 (Creación) · … · Coinciden en 2 exposiciones |
| C0032 | C0001 | PERSONA | 0,691 | 0,691 | 1,000 | 0,78 | DEDUCIDA | C0226, H21078, C0058, H15960, C0634, y 12 más | Creación de C0226 (Creación) · Creación de H21078 (Creación) · Creación de C0058 (Creación) · Creación de H15960 (Creación) · Exposición de C0634 (Creación) · … · Coinciden en 1 exposición |
| C0001 | C0022 | PERSONA | 0,680 | 0,680 | 1,000 | 0,81 | DEDUCIDA | H00568, H10281, C0320, C0025, MU08, y 20 más | Creación de H00568 (Creación) · Creación de H10281 (Creación) · Mentoría de C0320 (Creación) · Exposición de C0025 (Creación) · Exposición de MU08 (Exposición) · … · Coinciden en 2 eventos |
| C0001 | C0112 | PERSONA | 0,671 | 0,678 | 0,989 | 0,87 | DEDUCIDA | H18365, C0039, H14060, MU13, C0953, y 7 más | Creación de H18365 (Creación) · Creación de C0039 (Colaboración) · Exposición de H14060 (Creación) · Exposición de MU13 (Exposición) · Exposición de C0953 (Creación) · … · Coinciden en 4 exposiciones |
| C0001 | C0067 | PERSONA | 0,662 | 0,662 | 0,999 | 0,83 | DEDUCIDA | H20690, H02808, C0058, C0012, C1303, y 6 más | Creación de H20690 (Creación) · Creación de H02808 (Creación) · Creación de C0058 (Creación) · Creación de C0012 (Creación) · Mentoría de C1303 (su aprendiz) · … · Coinciden en 1 exposición |
| C0013 | C0001 | PERSONA | 0,650 | 0,650 | 1,000 | 0,71 | DEDUCIDA | C0137, MU25, H06986, C0135, C0907, y 13 más | Mentoría de C0137 (Creación) · Exposición de MU25 (Exposición) · Creación de H06986 (Creación) · Mentoría de C0135 (Creación) · Mentoría de C0907 (Creación) · … · Coinciden en 3 exposiciones |
| C0024 | C0007 | PERSONA | 0,643 | 0,643 | 1,000 | 0,75 | DEDUCIDA | C1807, H11613, MU24, MU09, C0052, y 12 más | Creación de C1807 (Colaboración) · Creación de H11613 (Creación) · Exposición de MU24 (Exposición) · Exposición de MU09 (Exposición) · Mentoría de C0052 (Creación, Amistad) · … · Coinciden en 2 exposiciones |
| C0001 | C0009 | PERSONA | 0,643 | 0,643 | 1,000 | 0,70 | DEDUCIDA | H05086, H20253, H20466, H12106, H21932, y 15 más | Creación de H05086 (Creación) · Creación de H20253 (Creación) · Creación de H20466 (Creación) · Creación de H12106 (Creación) · Creación de H21932 (Creación) · … · Coinciden en 1 exposición |
| C0001 | C0006 | PERSONA | 0,642 | 0,642 | 1,000 | 0,84 | DEDUCIDA | H02601, C0025, C1773, MU14, H20277, y 25 más | Creación de H02601 (Creación) · Creación de C0025 (Creación) · Exposición de C1773 (Creación) · Exposición de MU14 (Exposición) · Exposición de H20277 (Creación) · … · Coinciden en 3 eventos |
| C0029 | C0004 | PERSONA | 0,637 | 0,637 | 1,000 | 0,83 | DEDUCIDA | H05093, C0167, C0646, GA15, GA04, y 5 más | Creación de H05093 (Creación) · Creación de C0167 (Creación) · Mentoría de C0646 (Creación) · Exposición de GA15 (Exposición) · Exposición de GA04 (Exposición) · … · Coinciden en 1 exposición |

#### Maestros ciertos dentro (184): las 20 de más S

| Central | Entra | Clase | S | R | C | K | Origen | Padres | Por qué |
|---|---|---|---|---|---|---|---|---|---|
| C1515 | C0147 | PERSONA | 0,994 | 0,994 | 1,000 | 0,99 | DECLARADA | TA12, H07557, C0007, C0039, C0525 | Creación (credibilidad 0,95), Mentoría (su maestro; credibilidad 0,85) |
| C0308 | C0004 | PERSONA | 0,921 | 0,921 | 1,000 | 0,93 | DECLARADA | TA39, H16083, H19806, GA40, C0523, y 5 más | Mentoría (su maestro; credibilidad 0,85) · 1 exposición juntos |
| C0659 | C0020 | PERSONA | 0,911 | 0,911 | 1,000 | 0,93 | DECLARADA | TA19, C0565, MU13, C0001 | Mentoría (su maestro; credibilidad 0,85) |
| C0169 | C0021 | PERSONA | 0,910 | 0,910 | 1,000 | 0,92 | DECLARADA | TA37, C1856, MU15, MU13, C0176, y 4 más | Mentoría (su maestro; credibilidad 0,85) · 2 exposiciones juntos |
| C1077 | C0108 | PERSONA | 0,907 | 0,907 | 1,000 | 0,92 | DECLARADA | TA14, MU03 | Mentoría (su maestro; credibilidad 0,85) |
| C0446 | C0003 | PERSONA | 0,889 | 0,889 | 1,000 | 0,90 | DECLARADA | TA23, MU18, C1603, C0141 | Mentoría (su maestro; credibilidad 0,85) |
| C0393 | C0003 | PERSONA | 0,877 | 0,877 | 1,000 | 0,90 | DECLARADA | TA23, C1500, C1513, MU18, C1450 | Mentoría (su maestro; credibilidad 0,85) |
| C0732 | C0001 | PERSONA | 0,876 | 0,876 | 1,000 | 0,90 | DECLARADA | C0225, C1662, GA22, C0347, C0485, y 3 más | Mentoría (su maestro; credibilidad 0,85) |
| C1835 | C1052 | PERSONA | 0,872 | 0,872 | 1,000 | 0,90 | DECLARADA | TA40, TA23, C1405 | Mentoría (su maestro; credibilidad 0,85) |
| C0393 | C0200 | PERSONA | 0,870 | 0,870 | 1,000 | 0,90 | DECLARADA | TA04, GA13, C1712 | Mentoría (su maestro; credibilidad 0,85) |
| C1077 | C1474 | PERSONA | 0,869 | 0,869 | 1,000 | 0,89 | DECLARADA | TA32, MU19, MU03 | Mentoría (su maestro; credibilidad 0,85) |
| C0296 | C1395 | PERSONA | 0,864 | 0,864 | 1,000 | 0,89 | DECLARADA | TA04, MU05 | Mentoría (su maestro; credibilidad 0,85) |
| C0582 | C1249 | PERSONA | 0,863 | 0,863 | 1,000 | 0,89 | DECLARADA | TA29 | Mentoría (su maestro; credibilidad 0,85) |
| C0621 | C0484 | PERSONA | 0,862 | 0,862 | 1,000 | 0,89 | DECLARADA | TA05, MU19, C0747 | Mentoría (su maestro; credibilidad 0,85) |
| C0335 | C0001 | PERSONA | 0,862 | 0,862 | 1,000 | 0,88 | DECLARADA | C0054, H03031, MU14, GA04, C1253, y 2 más | Mentoría (su maestro; credibilidad 0,85) |
| C0348 | C0635 | PERSONA | 0,862 | 0,862 | 1,000 | 0,89 | DECLARADA | TA37, MU08, H12656, CI01 | Mentoría (su maestro; credibilidad 0,85) · 1 exposición juntos |
| C1084 | C0365 | PERSONA | 0,862 | 0,862 | 1,000 | 0,89 | DECLARADA | TA20, MU21, AC01, C0684, C0441 | Mentoría (su maestro; credibilidad 0,85) |
| C0719 | C0150 | PERSONA | 0,862 | 0,862 | 1,000 | 0,89 | DECLARADA | TA11, MU08, H12519, C1075, C1665, y 1 más | Mentoría (su maestro; credibilidad 0,85) · 1 exposición juntos |
| C1009 | C0126 | PERSONA | 0,860 | 0,860 | 1,000 | 0,89 | DECLARADA | TA08 | Mentoría (su maestro; credibilidad 0,85) |
| C1833 | C0168 | PERSONA | 0,860 | 0,860 | 1,000 | 0,89 | DECLARADA | TA18, C0769 | Mentoría (su maestro; credibilidad 0,85) |

#### Maestros ciertos dentro: los que se quedan fuera (22)

| Central | Fuera | S | K | Puesto en el orden | ¿La central llena el máximo? |
|---|---|---|---|---|---|
| C1792 | C0054 | 0,295 | 0,30 | 14 | no |
| C1174 | C0519 | 0,290 | 0,30 | 15 | no |
| C0233 | C0793 | 0,285 | 0,30 | 31 | no |
| C0703 | C1608 | 0,262 | 0,27 | 28 | no |
| C0197 | C0011 | 0,262 | 0,27 | 56 | no |
| C0930 | C0312 | 0,254 | 0,26 | 17 | no |
| C0840 | C0542 | 0,254 | 0,26 | 14 | no |
| C0513 | C0495 | 0,254 | 0,26 | 12 | no |
| C1147 | C0409 | 0,252 | 0,26 | 22 | no |
| C1359 | C0081 | 0,244 | 0,26 | 14 | no |
| C0156 | C0072 | 0,243 | 0,26 | 90 | no |
| C1392 | C0362 | 0,239 | 0,25 | 12 | no |
| C0726 | C0584 | 0,239 | 0,25 | 21 | no |
| C0901 | C0059 | 0,238 | 0,25 | 10 | no |
| C1707 | C1187 | 0,238 | 0,25 | 18 | no |
| C1221 | C0762 | 0,238 | 0,25 | 38 | no |
| C0719 | C1313 | 0,238 | 0,25 | 29 | no |
| C1618 | C1199 | 0,238 | 0,25 | 23 | no |
| C1873 | C1089 | 0,238 | 0,25 | 12 | no |
| C1833 | C0635 | 0,238 | 0,25 | 62 | no |

#### Alumnos ciertos dentro (250): las 20 de más S

| Central | Entra | Clase | S | R | C | K | Origen | Padres | Por qué |
|---|---|---|---|---|---|---|---|---|---|
| C0021 | C0169 | PERSONA | 0,755 | 0,755 | 1,000 | 0,87 | DECLARADA | C1856, TA37, MU15, MU13, C0003, y 10 más | Mentoría (su aprendiz; credibilidad 0,85) · 2 exposiciones juntos |
| C0004 | C0308 | PERSONA | 0,739 | 0,739 | 1,000 | 0,89 | DECLARADA | TA39, H11405, GA40, C0523, MU08, y 3 más | Mentoría (su aprendiz; credibilidad 0,85) · 1 exposición juntos |
| C0732 | C1264 | PERSONA | 0,730 | 0,730 | 1,000 | 0,87 | DECLARADA | TA33, C0001 | Mentoría (su aprendiz; credibilidad 0,85), Amistad (credibilidad 0,70) |
| C0021 | C0964 | PERSONA | 0,699 | 0,699 | 1,000 | 0,85 | DECLARADA | TA37, MU15, C0930, C0003, H12491, y 7 más | Mentoría (su aprendiz; credibilidad 0,85) · 1 exposición juntos |
| C0020 | C0659 | PERSONA | 0,686 | 0,686 | 1,000 | 0,87 | DECLARADA | TA19, MU13, C0216 | Mentoría (su aprendiz; credibilidad 0,85) |
| C0001 | C0543 | PERSONA | 0,682 | 0,682 | 1,000 | 0,82 | DECLARADA | C0012, C1729, MU22, MU08, C0102, y 1 más | Mentoría (su aprendiz; credibilidad 0,85) |
| C0197 | C1181 | PERSONA | 0,680 | 0,680 | 1,000 | 0,84 | DECLARADA | H06347, GA25, CI02 | Mentoría (su aprendiz; credibilidad 0,85) · 1 exposición juntos |
| C0001 | C0485 | PERSONA | 0,676 | 0,676 | 1,000 | 0,84 | DECLARADA | TA20, H08933, C0392, C0732, C0025, y 2 más | Mentoría (su aprendiz; credibilidad 0,85) |
| C0001 | C0732 | PERSONA | 0,673 | 0,673 | 1,000 | 0,84 | DECLARADA | C0225, C0347, C1662, GA22, C0485, y 1 más | Mentoría (su aprendiz; credibilidad 0,85) |
| C0001 | C0643 | PERSONA | 0,669 | 0,669 | 1,000 | 0,88 | DECLARADA | TA20, C1773, MU14, C0025, C1698, y 10 más | Mentoría (su aprendiz; credibilidad 0,85) |
| C0003 | C0446 | PERSONA | 0,660 | 0,660 | 1,000 | 0,82 | DECLARADA | TA23, MU18, C0223, C1173, C0280, y 2 más | Mentoría (su aprendiz; credibilidad 0,85) |
| C0152 | C0497 | PERSONA | 0,651 | 0,651 | 1,000 | 0,86 | DECLARADA | TA30, MU04, MU19, C0175, C0674, y 5 más | Mentoría (su aprendiz; credibilidad 0,85) · 2 exposiciones juntos |
| C0001 | C1919 | PERSONA | 0,649 | 0,649 | 1,000 | 0,89 | DECLARADA | TA20, C0033, C0158 | Mentoría (su aprendiz; credibilidad 0,85) |
| C0003 | C0393 | PERSONA | 0,640 | 0,640 | 1,000 | 0,81 | DECLARADA | TA23, C1513, MU18, C1500, C0021, y 9 más | Mentoría (su aprendiz; credibilidad 0,85) |
| C1984 | C0632 | PERSONA | 0,624 | 0,624 | 1,000 | 0,86 | DECLARADA | TA08, MU13, MU17, C0153 | Mentoría (su aprendiz; credibilidad 0,85) · 1 exposición juntos |
| C0483 | C1882 | PERSONA | 0,621 | 0,621 | 1,000 | 0,87 | DECLARADA | TA12, MU06 | Mentoría (su aprendiz; credibilidad 0,85) |
| C0093 | C0272 | PERSONA | 0,620 | 0,620 | 1,000 | 0,84 | DECLARADA | TA34, MU07, C1907, C1877, C0023, y 3 más | Mentoría (su aprendiz; credibilidad 0,85) · 1 exposición juntos |
| C0012 | C1667 | PERSONA | 0,618 | 0,618 | 1,000 | 0,87 | DECLARADA | TA39, C0030, CI15, C1190, C0084, y 1 más | Mentoría (su aprendiz; credibilidad 0,85) |
| C0032 | C0947 | PERSONA | 0,617 | 0,617 | 1,000 | 0,84 | DECLARADA | TA07, MU05, C0027, C0412 | Mentoría (su aprendiz; credibilidad 0,85) |
| C0030 | C1550 | PERSONA | 0,614 | 0,614 | 1,000 | 0,85 | DECLARADA | TA29, C0012 | Mentoría (su aprendiz; credibilidad 0,85) |

#### Alumnos ciertos dentro: los que se quedan fuera (47)

| Central | Fuera | S | K | Puesto en el orden | ¿La central llena el máximo? |
|---|---|---|---|---|---|
| C0001 | C1598 | 0,522 | 0,84 | 167 | sí |
| C0001 | C0585 | 0,515 | 0,72 | 169 | sí |
| C0001 | C0102 | 0,471 | 0,56 | 191 | sí |
| C0001 | C1653 | 0,396 | 0,57 | 259 | sí |
| C0001 | C1510 | 0,344 | 0,55 | 313 | sí |
| C0001 | C1518 | 0,300 | 0,50 | 359 | sí |
| C0012 | C0075 | 0,300 | 0,40 | 126 | no |
| C0176 | C0169 | 0,286 | 0,41 | 36 | no |
| C0011 | C0278 | 0,268 | 0,35 | 138 | no |
| C0001 | C0693 | 0,268 | 0,35 | 403 | sí |
| C0001 | C1406 | 0,262 | 0,36 | 417 | sí |
| C0030 | C0996 | 0,231 | 0,32 | 115 | no |
| C0326 | C0726 | 0,230 | 0,32 | 41 | no |
| C0016 | C0507 | 0,226 | 0,32 | 153 | no |
| C1743 | C0665 | 0,222 | 0,31 | 27 | no |
| C0003 | C1619 | 0,221 | 0,30 | 364 | sí |
| C0131 | C0190 | 0,209 | 0,30 | 91 | no |
| C0009 | C0934 | 0,209 | 0,29 | 180 | no |
| C0009 | C1551 | 0,208 | 0,32 | 181 | no |
| C0092 | C1146 | 0,205 | 0,30 | 113 | no |

#### Amigos artistas ciertos dentro (313): las 20 de más S

| Central | Entra | Clase | S | R | C | K | Origen | Padres | Por qué |
|---|---|---|---|---|---|---|---|---|---|
| C0003 | C0960 | PERSONA | 0,974 | 0,974 | 1,000 | 0,97 | DECLARADA | H03787, C0081, MU19, MU03, MU18, y 14 más | Creación (credibilidad 0,95), Amistad (credibilidad 0,50) · 1 exposición juntos |
| C0014 | C0729 | PERSONA | 0,974 | 0,974 | 1,000 | 0,97 | DECLARADA | H00976, GA02, AC02 | Creación (credibilidad 0,95), Amistad (credibilidad 0,70) |
| C0006 | C0382 | PERSONA | 0,973 | 0,973 | 1,000 | 0,97 | DECLARADA | H10240, GA16, C0423 | Creación (credibilidad 0,95), Amistad (credibilidad 0,70) |
| C0094 | C1154 | PERSONA | 0,969 | 0,969 | 1,000 | 0,97 | DECLARADA | H08075, MU17 | Creación (credibilidad 0,95), Amistad (credibilidad 0,50) |
| C0020 | C0077 | PERSONA | 0,965 | 0,965 | 1,000 | 0,96 | DECLARADA | H20522, MU17, C0096, CI20, C0090 | Creación (credibilidad 0,95), Amistad (credibilidad 0,25) |
| C0337 | C0625 | PERSONA | 0,962 | 0,962 | 1,000 | 0,96 | DECLARADA | H00482 | Creación (credibilidad 0,95), Amistad (credibilidad 0,25) |
| C0003 | C1448 | PERSONA | 0,918 | 0,918 | 1,000 | 0,92 | DECLARADA | H14003, MU03, C0960, C0152 | Creación (credibilidad 0,85), Amistad (credibilidad 0,70) · 1 boda juntos |
| C0732 | C1264 | PERSONA | 0,730 | 0,730 | 1,000 | 0,87 | DECLARADA | TA33, C0001 | Mentoría (su aprendiz; credibilidad 0,85), Amistad (credibilidad 0,70) |
| C0018 | C0091 | PERSONA | 0,688 | 0,688 | 1,000 | 0,85 | DECLARADA | H13134, H07441, GA25, MU03, H06229, y 6 más | Amistad (credibilidad 0,70) |
| C0057 | C1195 | PERSONA | 0,665 | 0,665 | 1,000 | 0,75 | DECLARADA | TA36, GA26, MU11, C0602, C1082, y 1 más | Fundación (credibilidad 0,70), Amistad (credibilidad 0,50) |
| C0420 | C0297 | PERSONA | 0,650 | 0,650 | 1,000 | 0,87 | DECLARADA | H19994, H12711, GA08, GA14 | Amistad (credibilidad 0,70) · 3 exposiciones juntos |
| C0024 | C1315 | PERSONA | 0,609 | 0,609 | 1,000 | 0,72 | DECLARADA | H16685, C0052, GA19, H12347, H21951, y 8 más | Amistad (credibilidad 0,25) · 2 exposiciones juntos |
| C0001 | C0040 | PERSONA | 0,604 | 0,604 | 1,000 | 0,79 | DECLARADA | C1386, MU25, C0347, C0390, C0058, y 7 más | Amistad (credibilidad 0,50) · 1 exposición juntos |
| C0004 | C1197 | PERSONA | 0,600 | 0,600 | 1,000 | 0,74 | DECLARADA | C1531, MU08, C0354, AC02, C1927 | Amistad (credibilidad 0,50) |
| C0090 | C0126 | PERSONA | 0,582 | 0,582 | 1,000 | 0,73 | DECLARADA | C0866, MU03, C0589, C0003, C0630, y 3 más | Amistad (credibilidad 0,50) |
| C0021 | C0583 | PERSONA | 0,574 | 0,574 | 1,000 | 0,64 | DECLARADA | H00423, TA37, MU03, AC01, CI04, y 2 más | Mentoría (su aprendiz; credibilidad 0,50), Amistad (credibilidad 0,25) |
| C0001 | C0084 | PERSONA | 0,565 | 0,565 | 1,000 | 0,65 | DEDUCIDA | C0054, C0025, C0012, MU11, MU13, y 7 más | Creación de C0054 (Creación) · Colaboración de C0025 (Creación) · Exposición de C0012 (Creación) · Exposición de MU11 (Exposición) · Exposición de MU13 (Exposición) · … · Amistad (credibilidad 0,25) |
| C0010 | C0211 | PERSONA | 0,561 | 0,561 | 1,000 | 0,75 | DECLARADA | GA05, C1369, C0083, MU06, MU22, y 6 más | Amistad (credibilidad 0,50) · 2 exposiciones juntos |
| C0007 | C0224 | PERSONA | 0,530 | 0,530 | 1,000 | 0,72 | DECLARADA | C0017, GA13, C0247 | Amistad (credibilidad 0,50) · 1 exposición juntos |
| C0104 | C1990 | PERSONA | 0,530 | 0,530 | 1,000 | 0,82 | DECLARADA | H09562, GA34, C0147, C0551 | Amistad (credibilidad 0,70) · 1 exposición juntos |

#### Maestros FALSOS dentro (68): las 20 de más S

| Central | Entra | Clase | S | R | C | K | Origen | Padres | Por qué |
|---|---|---|---|---|---|---|---|---|---|
| C0002 | C0001 | PERSONA | 0,941 | 0,941 | 1,000 | 0,94 | DECLARADA | H03056, H01286, H18696, H12174, C1598, y 19 más | Mentoría (su maestro; credibilidad 0,25) · 1 exposición juntos |
| C0638 | C0003 | PERSONA | 0,838 | 0,838 | 1,000 | 0,86 | DECLARADA | C0150, C1802, C0089, AC02, C0619, y 2 más | Mentoría (su maestro; credibilidad 0,85) |
| C0090 | C0483 | PERSONA | 0,830 | 0,830 | 1,000 | 0,86 | DECLARADA | C0019, MU17, C1607, C1336, H00802, y 3 más | Mentoría (su maestro; credibilidad 0,85) · 1 exposición juntos |
| C0324 | C0609 | PERSONA | 0,819 | 0,819 | 1,000 | 0,85 | DECLARADA | MU03, TA03, C0263, C0974, C0003 | Mentoría (su maestro; credibilidad 0,85) |
| C1132 | C0005 | PERSONA | 0,819 | 0,819 | 1,000 | 0,86 | DECLARADA | MU09, C0994, C0042 | Mentoría (su maestro; credibilidad 0,85) |
| C0833 | C0005 | PERSONA | 0,811 | 0,811 | 1,000 | 0,85 | DECLARADA | C0134, CI16, CI02 | Mentoría (su maestro; credibilidad 0,85) |
| C0749 | C0020 | PERSONA | 0,810 | 0,810 | 1,000 | 0,85 | DECLARADA | C1961, C1554 | Mentoría (su maestro; credibilidad 0,85) |
| C1028 | C0696 | PERSONA | 0,809 | 0,809 | 1,000 | 0,85 | DECLARADA | C0316 | Mentoría (su maestro; credibilidad 0,85) |
| C0307 | C0038 | PERSONA | 0,808 | 0,808 | 1,000 | 0,85 | DECLARADA | CI16 | Mentoría (su maestro; credibilidad 0,85) |
| C0831 | C0003 | PERSONA | 0,808 | 0,808 | 1,000 | 0,85 | DECLARADA | C0169 | Mentoría (su maestro; credibilidad 0,85) |
| C1327 | C0309 | PERSONA | 0,808 | 0,808 | 1,000 | 0,85 | DECLARADA | C0128, C1397 | Mentoría (su maestro; credibilidad 0,85) |
| C1378 | C0201 | PERSONA | 0,807 | 0,807 | 1,000 | 0,85 | DECLARADA |  | Mentoría (su maestro; credibilidad 0,85) |
| C0093 | C0018 | PERSONA | 0,720 | 0,720 | 1,000 | 0,75 | DECLARADA | GA26, MU08, MU17, C1907, C0174, y 3 más | Mentoría (su maestro; credibilidad 0,70) · 1 exposición juntos |
| C0847 | C0070 | PERSONA | 0,714 | 0,714 | 1,000 | 0,74 | DECLARADA | MU06, C0020, C0876, H18438, C1238, y 2 más | Mentoría (su maestro; credibilidad 0,70) · 1 exposición juntos |
| C0335 | C0267 | PERSONA | 0,686 | 0,686 | 1,000 | 0,72 | DECLARADA | C0228 | Mentoría (su maestro; credibilidad 0,70) |
| C0104 | C0001 | PERSONA | 0,685 | 0,685 | 1,000 | 0,72 | DECLARADA | C0366, CI01, C0256 | Mentoría (su maestro; credibilidad 0,70) |
| C0810 | C0003 | PERSONA | 0,682 | 0,682 | 1,000 | 0,71 | DECLARADA | C0195, C0324 | Mentoría (su maestro; credibilidad 0,70) |
| C0096 | C0497 | PERSONA | 0,681 | 0,681 | 1,000 | 0,72 | DECLARADA | MU13, C0011, C0055 | Mentoría (su maestro; credibilidad 0,70) |
| C1266 | C0019 | PERSONA | 0,678 | 0,678 | 1,000 | 0,71 | DECLARADA | C0717, AC03, C0988 | Mentoría (su maestro; credibilidad 0,70) |
| C0010 | C0014 | PERSONA | 0,667 | 0,667 | 1,000 | 0,70 | DECLARADA | C0211 | Mentoría (su maestro; credibilidad 0,70) |

#### Obras de maestros falsos dentro (38): las 20 de más S

| Central | Entra | Clase | S | R | C | K | Origen | Padres | Por qué |
|---|---|---|---|---|---|---|---|---|---|
| C0638 | H06745 | OBRA_DE_ARTE | 0,531 | 0,546 | 0,973 | 0,66 | DEDUCIDA | C0694, C0003, C1802 | Creación de C0694 (su maestro) · Creación de C0003 (su maestro) · Creación de C1802 (Amistad) |
| C1028 | H21533 | OBRA_DE_ARTE | 0,416 | 0,595 | 0,700 | 0,81 | DEDUCIDA | C0696 | Creación de C0696 (su maestro) |
| C0324 | H03830 | OBRA_DE_ARTE | 0,385 | 0,550 | 0,700 | 0,81 | DEDUCIDA | C0609 | Creación de C0609 (su maestro) |
| C0090 | H04721 | OBRA_DE_ARTE | 0,378 | 0,540 | 0,700 | 0,81 | DEDUCIDA | C0483 | Creación de C0483 (su maestro) |
| C0090 | H14267 | OBRA_DE_ARTE | 0,378 | 0,540 | 0,700 | 0,81 | DEDUCIDA | C0483 | Creación de C0483 (su maestro) |
| C1028 | H20589 | OBRA_DE_ARTE | 0,372 | 0,532 | 0,700 | 0,72 | DEDUCIDA | C0696 | Creación de C0696 (su maestro) |
| C1327 | H04747 | OBRA_DE_ARTE | 0,372 | 0,531 | 0,700 | 0,81 | DEDUCIDA | C0309 | Creación de C0309 (su maestro) |
| C1327 | H13064 | OBRA_DE_ARTE | 0,372 | 0,531 | 0,700 | 0,81 | DEDUCIDA | C0309 | Creación de C0309 (su maestro) |
| C1327 | H09007 | OBRA_DE_ARTE | 0,369 | 0,528 | 0,700 | 0,81 | DEDUCIDA | C0309 | Creación de C0309 (su maestro) |
| C1327 | H09728 | OBRA_DE_ARTE | 0,369 | 0,528 | 0,700 | 0,81 | DEDUCIDA | C0309 | Creación de C0309 (su maestro) |
| C1327 | H10145 | OBRA_DE_ARTE | 0,369 | 0,528 | 0,700 | 0,81 | DEDUCIDA | C0309 | Creación de C0309 (su maestro) |
| C0335 | H20978 | OBRA_DE_ARTE | 0,357 | 0,510 | 0,700 | 0,67 | DEDUCIDA | C0267 | Creación de C0267 (su maestro) |
| C0324 | H19327 | OBRA_DE_ARTE | 0,355 | 0,500 | 0,710 | 0,73 | DEDUCIDA | C0609, C0263 | Creación de C0609 (su maestro) · Exposición de C0263 (su maestro) |
| C0335 | H20725 | OBRA_DE_ARTE | 0,355 | 0,507 | 0,700 | 0,67 | DEDUCIDA | C0267 | Creación de C0267 (su maestro) |
| C0415 | H17747 | OBRA_DE_ARTE | 0,354 | 0,389 | 0,910 | 0,50 | DEDUCIDA | C0636, MU08 | Creación de C0636 (su maestro) · Exposición de MU08 (Exposición) |
| C0335 | H09197 | OBRA_DE_ARTE | 0,354 | 0,505 | 0,700 | 0,66 | DEDUCIDA | C0267 | Creación de C0267 (su maestro) |
| C0335 | H13876 | OBRA_DE_ARTE | 0,354 | 0,505 | 0,700 | 0,66 | DEDUCIDA | C0267 | Creación de C0267 (su maestro) |
| C0324 | H09067 | OBRA_DE_ARTE | 0,344 | 0,492 | 0,700 | 0,72 | DEDUCIDA | C0609 | Creación de C0609 (su maestro) |
| C0090 | H12802 | OBRA_DE_ARTE | 0,344 | 0,491 | 0,700 | 0,74 | DEDUCIDA | C0483 | Creación de C0483 (su maestro) |
| C1327 | H00898 | OBRA_DE_ARTE | 0,338 | 0,483 | 0,700 | 0,74 | DEDUCIDA | C0309 | Creación de C0309 (su maestro) |

#### Amigos FALSOS dentro (173): las 20 de más S

| Central | Entra | Clase | S | R | C | K | Origen | Padres | Por qué |
|---|---|---|---|---|---|---|---|---|---|
| C0024 | C0052 | PERSONA | 0,968 | 0,968 | 1,000 | 0,97 | DECLARADA | H06194, C0002, MU08, C1315, C1397, y 8 más | Creación (credibilidad 0,95), Amistad (credibilidad 0,25) |
| C0009 | C0181 | PERSONA | 0,962 | 0,962 | 1,000 | 0,96 | DECLARADA | H13297, C0056 | Creación (credibilidad 0,95), Amistad (credibilidad 0,25) |
| C1712 | C1029 | PERSONA | 0,760 | 0,760 | 1,000 | 0,82 | DECLARADA | C0898 | Colaboración (credibilidad 0,85), Amistad (credibilidad 0,25) |
| C0511 | C1202 | PERSONA | 0,758 | 0,758 | 1,000 | 0,82 | DECLARADA | CI05 | Colaboración (credibilidad 0,85), Amistad (credibilidad 0,25) |
| C0003 | C0223 | PERSONA | 0,639 | 0,639 | 1,000 | 0,80 | DECLARADA | C0663, MU18, H09951, C0150, C0446, y 19 más | Amistad (credibilidad 0,70) · 2 eventos juntos |
| C0032 | C0009 | PERSONA | 0,569 | 0,569 | 1,000 | 0,72 | DECLARADA | H02921, C0244, MU24, H14354, C0226, y 2 más | Amistad (credibilidad 0,70) · 1 exposición juntos |
| C0001 | C0164 | PERSONA | 0,553 | 0,553 | 1,000 | 0,70 | DECLARADA | C1425, C0088, C0012, C0320, C0031, y 5 más | Amistad (credibilidad 0,50) |
| C0009 | C0032 | PERSONA | 0,524 | 0,524 | 1,000 | 0,70 | DECLARADA | H02921, MU24, C0226, C0005, C1460, y 3 más | Amistad (credibilidad 0,70) · 1 exposición juntos |
| C0029 | C0017 | PERSONA | 0,486 | 0,486 | 1,000 | 0,63 | DECLARADA | C1957, C0057, C0254, MU08, GA05, y 1 más | Amistad (credibilidad 0,25) · 1 exposición juntos |
| C0024 | C0792 | PERSONA | 0,485 | 0,485 | 1,000 | 0,79 | DECLARADA | GA19, C1315, C1934 | Amistad (credibilidad 0,70) · 1 exposición juntos |
| C1779 | C0042 | PERSONA | 0,480 | 0,480 | 1,000 | 0,77 | DECLARADA | C0016, C0547 | Amistad (credibilidad 0,70) |
| C0145 | C0130 | PERSONA | 0,472 | 0,472 | 1,000 | 0,66 | DECLARADA | H14445, GA01, MU08, H02054, C0133, y 2 más | Amistad (credibilidad 0,25) · 2 exposiciones juntos |
| C0009 | C0720 | PERSONA | 0,456 | 0,456 | 1,000 | 0,64 | DECLARADA | H09267, H10694, GA24 | Amistad (credibilidad 0,25) · 2 exposiciones juntos |
| C0092 | C1330 | PERSONA | 0,448 | 0,448 | 1,000 | 0,65 | DECLARADA | MU12, C0152, C0484, C0848, C1544 | Amistad (credibilidad 0,70) |
| C0798 | C0261 | PERSONA | 0,444 | 0,444 | 1,000 | 0,72 | DECLARADA | C1866, MU07, CI13, H14863, C1727 | Amistad (credibilidad 0,70) · 1 exposición juntos |
| C0006 | C1350 | PERSONA | 0,435 | 0,435 | 1,000 | 0,67 | DECLARADA | MU19, MU06, CI01, C0742, C0129, y 5 más | Amistad (credibilidad 0,50) · 1 exposición juntos |
| C0326 | C0611 | PERSONA | 0,434 | 0,434 | 1,000 | 0,68 | DECLARADA | H08145, GA30, C0026, C0020 | Amistad (credibilidad 0,50) · 1 exposición juntos |
| C0296 | C0989 | PERSONA | 0,433 | 0,433 | 1,000 | 0,73 | DECLARADA | MU05 | Amistad (credibilidad 0,70) · 1 exposición juntos |
| C1743 | C0297 | PERSONA | 0,431 | 0,431 | 1,000 | 0,69 | DECLARADA | MU12, MU03, AC02, C0788, C0089, y 2 más | Amistad (credibilidad 0,70) · 1 exposición juntos |
| C1008 | C0103 | PERSONA | 0,428 | 0,428 | 1,000 | 0,69 | DECLARADA | C0260, MU08, C0521, C0874 | Amistad (credibilidad 0,70) |

#### Atribuciones FALSAS dentro (369): las 20 de más S

| Central | Entra | Clase | S | R | C | K | Origen | Padres | Por qué |
|---|---|---|---|---|---|---|---|---|---|
| C0001 | H01378 | OBRA_DE_ARTE | 0,960 | 0,960 | 1,000 | 0,96 | DECLARADA | C0211, MU10, C0495, H00075 | Creación (credibilidad 0,95) · 1 exposición juntos |
| C0021 | H07836 | OBRA_DE_ARTE | 0,958 | 0,958 | 1,000 | 0,96 | DECLARADA | C0028 | Creación (credibilidad 0,95) |
| C0005 | H09692 | OBRA_DE_ARTE | 0,956 | 0,956 | 1,000 | 0,96 | DECLARADA |  | Creación (credibilidad 0,95) |
| C0002 | H19690 | OBRA_DE_ARTE | 0,955 | 0,955 | 1,000 | 0,96 | DECLARADA | C0017 | Creación (credibilidad 0,95) |
| C0021 | H18195 | OBRA_DE_ARTE | 0,953 | 0,953 | 1,000 | 0,95 | DECLARADA | MU22, C0098 | Creación (credibilidad 0,95) |
| C0001 | H10281 | OBRA_DE_ARTE | 0,953 | 0,953 | 1,000 | 0,95 | DECLARADA | C0039 | Creación (credibilidad 0,95) |
| C0018 | H06229 | OBRA_DE_ARTE | 0,952 | 0,952 | 1,000 | 0,95 | DECLARADA | GA25, C0091, C1722, C1039, C0249 | Creación (credibilidad 0,95) |
| C0001 | H10150 | OBRA_DE_ARTE | 0,952 | 0,952 | 1,000 | 0,95 | DECLARADA | MU08 | Creación (credibilidad 0,95) |
| C0044 | H09213 | OBRA_DE_ARTE | 0,952 | 0,952 | 1,000 | 0,95 | DECLARADA | MU08 | Creación (credibilidad 0,95) |
| C0001 | H00986 | OBRA_DE_ARTE | 0,952 | 0,952 | 1,000 | 0,95 | DECLARADA | C0031 | Creación (credibilidad 0,95) |
| C0001 | H03324 | OBRA_DE_ARTE | 0,952 | 0,952 | 1,000 | 0,95 | DECLARADA | C0031 | Creación (credibilidad 0,95) |
| C0013 | H17702 | OBRA_DE_ARTE | 0,952 | 0,952 | 1,000 | 0,95 | DECLARADA | C0002 | Creación (credibilidad 0,95) |
| C0013 | H15227 | OBRA_DE_ARTE | 0,952 | 0,952 | 1,000 | 0,95 | DECLARADA | C0002 | Creación (credibilidad 0,95) |
| C0002 | H00923 | OBRA_DE_ARTE | 0,952 | 0,952 | 1,000 | 0,95 | DECLARADA | C0010 | Creación (credibilidad 0,95) |
| C0001 | H05565 | OBRA_DE_ARTE | 0,952 | 0,952 | 1,000 | 0,95 | DECLARADA | MU17 | Creación (credibilidad 0,95) |
| C0002 | H03056 | OBRA_DE_ARTE | 0,952 | 0,952 | 1,000 | 0,95 | DECLARADA | C0001 | Creación (credibilidad 0,95) |
| C0018 | H03008 | OBRA_DE_ARTE | 0,951 | 0,951 | 1,000 | 0,95 | DECLARADA | MU04, C0492 | Creación (credibilidad 0,95) |
| C0032 | H02921 | OBRA_DE_ARTE | 0,951 | 0,951 | 1,000 | 0,95 | DECLARADA | C0009 | Creación (credibilidad 0,95) |
| C0057 | H03960 | OBRA_DE_ARTE | 0,951 | 0,951 | 1,000 | 0,95 | DECLARADA | C0007 | Creación (credibilidad 0,95) |
| C0023 | H07392 | OBRA_DE_ARTE | 0,950 | 0,950 | 1,000 | 0,95 | DECLARADA | C0138 | Creación (credibilidad 0,95) |


## Tipos y datos

### Tipos de relación

Los resaltados reciben pesoPorDefecto: habría que darles un peso en pesosRelevancia.

| Tipo | Relaciones | Peso | De dónde sale |  |
|---|---|---|---|---|
| Exhibition | 147323 | 0,70 | exacto |  |
| Wedding | 32841 | 0,20 | exacto |  |
| Creation | 26007 | 1,00 | exacto |  |
| Event | 13926 | 0,30 | exacto |  |
| Friendship | 7682 | 0,50 | exacto |  |
| Mentorship | 3245 | 0,95 | exacto |  |
| Marriage | 819 | 0,50 | exacto |  |
| Employement | 804 | 0,65 | exacto |  |
| Collaboration | 579 | 0,85 | exacto |  |
| Filiation | 453 | 0,45 | exacto |  |
| Professional | 398 | 0,60 | exacto |  |
| Founding | 331 | 0,85 | exacto |  |
| Influence | 57 | 0,80 | exacto |  |
| BussinessTransaction | 53 | 0,50 | exacto |  |
| Divorce | 19 | 0,20 | exacto |  |
| Engagement | 19 | 0,60 | heredado de Professional |  |
| Critique | 8 | 0,50 | exacto |  |
| REFERENCE | 5 | 0,40 | por defecto | ⚠ |
| Discovering | 3 | 0,60 | exacto |  |

### Roles sin equivalencia

Por tipo de relación, sin distinguir mayúsculas ni «/a». Solo importan en los tipos con pesos por rol o con claves con rol en la tabla T (Mentorship) y en los que heredan de ellos o les equivalen: los resaltados se añaden a rolesEquivalentes. Los demás no cambian nada.

| Tipo de relación | Roles (veces) | Importa |  |
|---|---|---|---|
| Exhibition | expositor (192029) | no |  |
| Wedding | invitado (55498), contrayente (10184) | no |  |
| Creation | autor (25201), coautor (1657) | no |  |
| Event | asistente (23486) | no |  |
| Friendship | amigo (15364) | no |  |
| Marriage | cónyuge (1638) | no |  |
| Collaboration | colaborador (1158) | no |  |
| Filiation | hijo (453), progenitor (453) | no |  |
| Employement | oficial (535), conservador (144), empleado (83), profesor (42) | no |  |
| Founding | fundador (463) | no |  |
| Professional | miembro (398) | no |  |
| Influence | influyente (39), influido (38), obra que influyó (37) | no |  |
| BussinessTransaction | vendedor (39), comprador (34), obra (33) | no |  |
| Divorce | cónyuge (38) | no |  |
| Engagement | artista (19), mecenas (19) | no |  |
| Critique | crítico (8) | no |  |
| Discovering | descubridor (3) | no |  |

### Pares de tipos con transferenciaPorDefecto

Primer tramo > segundo tramo, de más a menos relevancia movida en total (suma de sus aportaciones). Los primeros son los que habría que añadir a tablaTransferencia.

| Par | Caminos | Fuerza que mueven |  |
|---|---|---|---|
| Creation>Creation | 27896 | 3300,0 |  |
| Friendship>Exhibition | 234232 | 464,1 |  |
| Mentorship:maestro>Exhibition | 50961 | 270,0 |  |
| Event>Event | 92067 | 239,2 |  |
| Creation>Mentorship | 2350 | 217,4 |  |
| Creation>Friendship | 3867 | 198,4 |  |
| Exhibition>Employement | 4261 | 189,5 |  |
| Mentorship:aprendiz>Exhibition | 50385 | 180,0 |  |
| Mentorship>Employement | 2546 | 179,4 |  |
| Friendship>Mentorship | 7185 | 178,1 |  |
| Collaboration>Exhibition | 24056 | 153,8 |  |
| Event>Professional | 7338 | 137,3 |  |
| Employement>Mentorship | 2153 | 97,5 |  |
| Mentorship:maestro>Friendship | 3094 | 93,6 |  |
| Professional>Professional | 1313 | 90,2 |  |
| Founding>Exhibition | 5905 | 85,4 |  |
| Mentorship:aprendiz>Friendship | 4582 | 84,5 |  |
| Professional>Event | 8118 | 84,3 |  |
| Creation>Collaboration | 398 | 69,5 |  |
| Collaboration>Friendship | 1812 | 66,6 |  |
| Friendship>Collaboration | 1599 | 61,4 |  |
| Exhibition>Founding | 976 | 60,9 |  |
| Collaboration>Mentorship | 667 | 56,8 |  |
| Creation>Event | 7629 | 54,7 |  |
| Founding>Creation | 461 | 51,9 |  |
| Friendship>Event | 26627 | 48,5 |  |
| Mentorship:maestro>Collaboration | 347 | 36,0 |  |
| Mentorship:maestro>Event | 7839 | 33,6 |  |
| Event>Employement | 1933 | 31,8 |  |
| Employement>Event | 3894 | 31,3 |  |
| Filiation>Creation | 417 | 28,9 |  |
| Event>Creation | 6805 | 26,6 |  |
| Mentorship:aprendiz>Collaboration | 363 | 23,4 |  |
| Mentorship>Founding | 352 | 22,8 |  |
| Founding>Mentorship | 524 | 21,9 |  |
| Exhibition>Mentorship | 2645 | 21,4 |  |
| Marriage>Exhibition | 4842 | 21,2 |  |
| Creation>Employement | 190 | 20,6 |  |
| Creation>Marriage | 239 | 19,5 |  |
| Friendship>Wedding | 43898 | 17,9 |  |
| Mentorship:aprendiz>Event | 5494 | 17,5 |  |
| Friendship>Employement | 760 | 17,0 |  |
| Exhibition>Friendship | 4122 | 16,5 |  |
| Collaboration>Event | 2757 | 16,2 |  |
| Collaboration>Collaboration | 118 | 14,6 |  |
| Creation>Founding | 123 | 14,3 |  |
| Creation>Wedding | 7193 | 14,0 |  |
| Friendship>Founding | 568 | 14,0 |  |
| Friendship>Professional | 459 | 12,8 |  |
| Event>Founding | 761 | 12,1 |  |
| Friendship>Filiation | 788 | 11,9 |  |
| Influence>Creation | 76 | 11,7 |  |
| Filiation>Exhibition | 3363 | 11,3 |  |
| Mentorship:maestro>Marriage | 224 | 11,3 |  |
| Creation>Filiation | 146 | 10,6 |  |
| Marriage>Friendship | 487 | 10,5 |  |
| Creation>Professional | 77 | 10,0 |  |
| Founding>Employement | 233 | 9,5 |  |
| Founding>Friendship | 347 | 9,4 |  |
| Mentorship:aprendiz>Marriage | 315 | 9,3 |  |
| Founding>Professional | 174 | 9,3 |  |
| Founding>Event | 1382 | 9,0 |  |
| Mentorship:maestro>Employement | 145 | 9,0 |  |
| Marriage>Mentorship | 182 | 8,9 |  |
| Employement>Founding | 168 | 8,3 |  |
| Professional>Founding | 118 | 7,4 |  |
| Mentorship:maestro>Filiation | 141 | 7,1 |  |
| Mentorship:aprendiz>Wedding | 9825 | 7,0 |  |
| Collaboration>Marriage | 121 | 6,9 |  |
| Mentorship:aprendiz>Employement | 173 | 6,8 |  |
| Mentorship:maestro>Wedding | 5829 | 6,7 |  |
| Exhibition>Collaboration | 399 | 6,5 |  |
| Mentorship:aprendiz>Professional | 128 | 6,1 |  |
| Founding>Founding | 131 | 5,7 |  |
| Mentorship:maestro>Professional | 68 | 5,7 |  |
| Collaboration>Wedding | 3811 | 5,5 |  |
| Collaboration>Employement | 68 | 5,4 |  |
| Mentorship:aprendiz>Founding | 110 | 5,3 |  |
| Influence>Exhibition | 532 | 5,1 |  |
| Exhibition>Event | 7474 | 5,0 |  |
| Filiation>Friendship | 243 | 4,8 |  |
| Collaboration>Professional | 48 | 4,7 |  |
| Collaboration>Founding | 50 | 4,5 |  |
| Mentorship:aprendiz>Filiation | 169 | 4,4 |  |
| Mentorship:maestro>Founding | 66 | 4,2 |  |
| Filiation>Mentorship | 93 | 4,1 |  |
| Collaboration>Filiation | 79 | 4,0 |  |
| Marriage>Wedding | 7927 | 4,0 |  |
| Marriage>Event | 1241 | 3,7 |  |
| Friendship>Influence | 81 | 3,5 |  |
| Event>Exhibition | 11191 | 3,3 |  |
| Wedding>Creation | 1392 | 3,2 |  |
| Marriage>Collaboration | 36 | 2,7 |  |
| Marriage>Marriage | 86 | 2,7 |  |
| Marriage>Employement | 70 | 2,4 |  |
| Influence>Friendship | 55 | 2,3 |  |
| Founding>Collaboration | 21 | 2,0 |  |
| Filiation>Event | 738 | 2,0 |  |
| Filiation>Collaboration | 24 | 1,8 |  |
| Exhibition>Marriage | 265 | 1,8 |  |
| Influence>Mentorship | 15 | 1,7 |  |
| Event>Mentorship | 596 | 1,6 |  |
| Filiation>Wedding | 3379 | 1,5 |  |
| Filiation>Marriage | 48 | 1,4 |  |
| Marriage>Filiation | 47 | 1,3 |  |
| Event>Friendship | 710 | 1,2 |  |
| Mentorship:aprendiz>Influence | 19 | 1,1 |  |
| Founding>Wedding | 944 | 1,1 |  |
| Exhibition>Wedding | 7650 | 1,0 |  |
| Creation>Influence | 6 | 1,0 |  |
| Collaboration>Influence | 7 | 1,0 |  |
| Exhibition>Professional | 93 | 0,9 |  |
| Founding>Marriage | 23 | 0,9 |  |
| Filiation>Employement | 30 | 0,9 |  |
| Exhibition>Filiation | 159 | 0,8 |  |
| Wedding>Exhibition | 6041 | 0,8 |  |
| Marriage>Founding | 17 | 0,8 |  |
| Marriage>Professional | 14 | 0,8 |  |
| Friendship>Engagement | 35 | 0,8 |  |
| Influence>Collaboration | 4 | 0,7 |  |
| Mentorship:maestro>Influence | 4 | 0,7 |  |
| Filiation>Filiation | 20 | 0,6 |  |
| Filiation>Professional | 9 | 0,5 |  |
| Event>Collaboration | 83 | 0,5 |  |
| Creation>REFERENCE | 6 | 0,4 |  |
| Influence>Influence | 4 | 0,4 |  |
| Wedding>Friendship | 497 | 0,4 |  |
| Creation>BussinessTransaction | 12 | 0,4 |  |
| Founding>Filiation | 11 | 0,3 |  |
| Wedding>Mentorship | 222 | 0,3 |  |
| Friendship>BussinessTransaction | 40 | 0,3 |  |
| Influence>Marriage | 4 | 0,3 |  |
| Influence>Event | 31 | 0,3 |  |
| Founding>Engagement | 4 | 0,3 |  |
| Influence>Wedding | 128 | 0,2 |  |
| Creation>Engagement | 2 | 0,2 |  |
| Engagement>Engagement | 3 | 0,2 |  |
| Filiation>Founding | 3 | 0,2 |  |
| Exhibition>Influence | 17 | 0,2 |  |
| Collaboration>Engagement | 2 | 0,2 |  |
| Creation>Critique | 6 | 0,2 |  |
| Filiation>BussinessTransaction | 10 | 0,1 |  |
| Wedding>Wedding | 6085 | 0,1 |  |
| Wedding>Event | 1140 | 0,1 |  |
| Mentorship:aprendiz>BussinessTransaction | 9 | 0,1 |  |
| BussinessTransaction>BussinessTransaction | 12 | 0,1 |  |
| BussinessTransaction>Exhibition | 17 | 0,1 |  |
| Mentorship:aprendiz>Engagement | 3 | 0,1 |  |
| Wedding>Collaboration | 43 | 0,1 |  |
| Event>Marriage | 34 | 0,1 |  |
| Influence>Filiation | 1 | 0,1 |  |
| BussinessTransaction>Engagement | 3 | 0,1 |  |
| Divorce>Creation | 7 | 0,1 |  |
| Wedding>Marriage | 66 | 0,1 |  |
| BussinessTransaction>Marriage | 3 | 0,1 |  |
| Event>Filiation | 30 | 0,1 |  |
| Collaboration>BussinessTransaction | 2 | 0,1 |  |
| Marriage>Critique | 3 | 0,1 |  |
| Marriage>Discovering | 2 | 0,1 |  |
| BussinessTransaction>Event | 60 | 0,1 |  |
| Wedding>Employement | 53 | 0,1 |  |
| BussinessTransaction>REFERENCE | 3 | 0,1 |  |
| Event>Wedding | 1072 | 0,1 |  |
| Engagement>Wedding | 67 | 0,1 |  |
| Engagement>Marriage | 1 | 0,0 |  |
| BussinessTransaction>Wedding | 167 | 0,0 |  |
| Wedding>Filiation | 37 | 0,0 |  |
| Engagement>Friendship | 1 | 0,0 |  |
| BussinessTransaction>Employement | 2 | 0,0 |  |
| Wedding>Professional | 16 | 0,0 |  |
| Wedding>Founding | 20 | 0,0 |  |
| Exhibition>Engagement | 3 | 0,0 |  |
| Mentorship:maestro>BussinessTransaction | 2 | 0,0 |  |
| Divorce>Exhibition | 15 | 0,0 |  |
| Divorce>Friendship | 9 | 0,0 |  |
| Mentorship:maestro>Engagement | 1 | 0,0 |  |
| Exhibition>REFERENCE | 1 | 0,0 |  |
| BussinessTransaction>Creation | 1 | 0,0 |  |
| Divorce>Event | 44 | 0,0 |  |
| Exhibition>BussinessTransaction | 10 | 0,0 |  |
| Divorce>Wedding | 234 | 0,0 |  |
| Divorce>Mentorship | 2 | 0,0 |  |
| Divorce>Marriage | 2 | 0,0 |  |
| BussinessTransaction>Critique | 3 | 0,0 |  |
| Exhibition>Critique | 1 | 0,0 |  |
| Divorce>Employement | 1 | 0,0 |  |
| Divorce>Collaboration | 1 | 0,0 |  |
| BussinessTransaction>Friendship | 1 | 0,0 |  |
| Friendship>Discovering | 1 | 0,0 |  |
| Wedding>Discovering | 2 | 0,0 |  |
| Event>BussinessTransaction | 2 | 0,0 |  |

### Pares temporales

En qué parte de sus caminos falta alguna fecha (y se usa transferenciaSinFecha).

| Par | Caminos | Sin alguna fecha |  |
|---|---|---|---|
| Mentorship>Creation | 36208 | 11,2 % |  |
| Mentorship>Mentorship | 9667 | 13,6 % |  |
| Friendship>Marriage | 1358 | 80,6 % |  |
| Employement>Employement | 1298 | 0,0 % |  |

### Relaciones «via»

Qué relación de la base de datos une cada extremo con su intermediario. Las de relacionesLugar (HOSTED_BY) marcan el lugar del evento.

| Relación | Veces |  |
|---|---|---|
| PARTICIPATES_IN | 309579 |  |
| EXHIBITED | 85975 |  |
| HAS_ROLE_IN | 25655 |  |
| CREATED | 25156 |  |
| HOSTED_BY | 22522 |  |
| FOUNDED | 199 |  |
| INFLUENCED | 37 |  |
| (directa, sin intermediario) | 10 |  |
| CRITITIZED | 8 |  |
| DISCOVERED | 3 |  |

### Intermediarios grandes



| Tipo | Qué pasa con ellos | Cuántos |  |
|---|---|---|---|
| Exhibition | no dibujables (más de maxParticipantesIntermediario, en lo cargado) | 487 |  |
| Wedding | no dibujables (más de maxParticipantesIntermediario, en lo cargado) | 348 |  |
| Event | no dibujables (más de maxParticipantesIntermediario, en lo cargado) | 127 |  |
| Exhibition | ignorados (más de maxParticipantesEvidencia, en toda la base de datos) | 3 | ⚠ |

### Eventos

Por cada tipo de tiposCoincidencia, en lo cargado. «En el tope»: sus coincidencias entre personas valen topeCoincidencia; «bajan»: tienen tantas personas registradas que valen menos. «Juntados»: los que el servidor ha unido por estar registrados varias veces.

| Tipo | Eventos | Personas registradas (mín / mediana / máx) | En el tope | Bajan | Sin lugar | Sin día | Juntados | Juntados en toda la BD |  |
|---|---|---|---|---|---|---|---|---|---|
| Exhibition | 1980 | 1 / 3 / 251 | 1840 | 140 | 0 | 1930 | 50 | 50 |  |
| Event | 1206 | 1 / 1 / 14 | 1102 | 104 | 0 | 1198 | 8 | 8 |  |
| Wedding | 537 | 4 / 13 / 22 | 189 | 348 | 537 | 537 | 0 | 0 |  |

### Etiquetas de entidad

Con clase: la etiqueta o un padre suyo está en etiquetasEntidad. Con factor: está en factorEntidad.

| Etiqueta | Entidades | Con clase | Con factor |  |
|---|---|---|---|---|
| HeritageItem | 21198 | sí | sí |  |
| Man-made | 21195 | sí | sí |  |
| Artistic | 17487 | sí | sí |  |
| Painting | 13876 | sí | sí |  |
| Design | 3703 | sí | sí |  |
| Person | 3484 | sí | sí |  |
| Drawing | 2305 | sí | sí |  |
| Creator | 2000 | sí | sí |  |
| Painter | 1394 | sí | sí |  |
| Sculpture | 1306 | sí | sí |  |
| Light | 781 | sí | sí |  |
| Toy | 749 | sí | sí |  |
| Textile | 748 | sí | sí |  |
| Furniture | 721 | sí | sí |  |
| Poster | 704 | sí | sí |  |
| Designer | 314 | sí | sí |  |
| Organization | 143 | sí | sí |  |
| Sculptor | 98 | sí | sí |  |
| Association | 20 | sí | sí |  |
| BussinnesMan | 20 | sí | sí |  |
| Company | 15 | sí | sí |  |
| Document | 5 | sí | sí |  |
| EducationalCenter | 3 | sí | sí |  |
| Natural | 3 | sí | sí |  |
| Organic | 2 | sí | sí |  |
| Inorganic | 1 | sí | sí |  |

### Diseño de la BD

En toda la base de datos, al cargarla. Los nombres antiguos (nombresAntiguos de servidor/configuracion.json) solo funcionan si tienen equivalente en tiposEquivalentes (public/relevancia.json); si no, reciben pesoPorDefecto.

| Qué | Nombre | Veces |  |
|---|---|---|---|
| Relaciones sin tipo (se ignoran) |  | 0 |  |

### Credibilidad: de dónde sale

De 234572 relaciones; de las 234093 que la tienen en el intermediario o en sus fuentes, 100,0 % la sacan de las fuentes. En el diseño de REFRACTS del 02/12 toda la credibilidad está en las fuentes (ExternalSource.reliability), así que las demás filas deberían quedarse en 0 (las de datos anteriores sí pueden tenerla en el dato). Una relación puede tenerla a la vez en el intermediario y en las participaciones: entonces se multiplican (E8).

| Dónde | Relaciones |  |
|---|---|---|
| En el intermediario (o en la relación directa) | 0 |  |
| En sus fuentes (ExternalSource, la mayor) | 234093 |  |
| En alguna participación | 0 |  |
| Sin ninguna (se usa credibilidadPorDefecto) | 479 | ⚠ |

### Credibilidad: propiedades encontradas y valores no válidos

Las propiedades de credibilidad.propiedades (servidor/configuracion.json) que se han leído y dónde (con el diseño del 02/12, «reliability» en sus fuentes). Los valores resaltados no se entienden (ni número ni texto de valoresTexto): cuentan como sin credibilidad.

| Qué | Veces |  |
|---|---|---|
| «reliability» en sus fuentes | 234093 |  |

### Credibilidad por tipo de relación

κ de cada relación (el producto de la del intermediario y las participaciones) y su histograma en 10 tramos.

| Tipo | Relaciones | Con credibilidad | Media de κ | 0,0–0,1 | 0,1–0,2 | 0,2–0,3 | 0,3–0,4 | 0,4–0,5 | 0,5–0,6 | 0,6–0,7 | 0,7–0,8 | 0,8–0,9 | 0,9–1,0 |  |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Exhibition | 147323 | 147323 | 0,84 | 0 | 0 | 0 | 0 | 0 | 13555 | 0 | 40923 | 0 | 92845 |  |
| Wedding | 32841 | 32841 | 0,53 | 0 | 0 | 7697 | 0 | 0 | 10791 | 0 | 14353 | 0 | 0 |  |
| Creation | 26007 | 26007 | 0,84 | 0 | 0 | 2498 | 0 | 0 | 0 | 0 | 2121 | 5028 | 16360 |  |
| Event | 13926 | 13926 | 0,52 | 0 | 0 | 3605 | 0 | 0 | 4588 | 0 | 5733 | 0 | 0 |  |
| Friendship | 7682 | 7682 | 0,38 | 0 | 0 | 4366 | 0 | 0 | 2286 | 0 | 1030 | 0 | 0 |  |
| Mentorship | 3245 | 3245 | 0,59 | 0 | 0 | 804 | 0 | 0 | 707 | 0 | 709 | 1025 | 0 |  |
| Marriage | 819 | 819 | 0,81 | 0 | 0 | 0 | 0 | 0 | 44 | 0 | 120 | 655 | 0 |  |
| Employement | 804 | 804 | 0,76 | 0 | 0 | 0 | 0 | 0 | 85 | 0 | 264 | 455 | 0 |  |
| Collaboration | 579 | 579 | 0,77 | 0 | 0 | 0 | 0 | 0 | 53 | 0 | 179 | 347 | 0 |  |
| Filiation | 453 | 453 | 0,81 | 0 | 0 | 0 | 0 | 0 | 25 | 0 | 60 | 368 | 0 |  |
| Professional | 398 | 0 | – | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |
| Founding | 331 | 331 | 0,78 | 0 | 0 | 0 | 0 | 0 | 38 | 0 | 75 | 218 | 0 |  |
| Influence | 57 | 0 | – | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |
| BussinessTransaction | 53 | 53 | 0,52 | 0 | 0 | 14 | 0 | 0 | 15 | 0 | 24 | 0 | 0 |  |
| Divorce | 19 | 19 | 0,48 | 0 | 0 | 7 | 0 | 0 | 5 | 0 | 7 | 0 | 0 |  |
| Engagement | 19 | 0 | – | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |
| Critique | 8 | 8 | 0,49 | 0 | 0 | 2 | 0 | 0 | 4 | 0 | 2 | 0 | 0 |  |
| REFERENCE | 5 | 0 | – | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |
| Discovering | 3 | 3 | 0,63 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 2 | 0 | 0 |  |

## Configuración

```json
{
  "perfil": "artistico",
  "estrategiaNodos": "tresCapas",
  "pesosRelevancia": {
    "Creation": 1,
    "Mentorship": 0.95,
    "Collaboration": 0.85,
    "Founding": 0.85,
    "Influence": 0.8,
    "Exhibition": 0.7,
    "Employement": 0.65,
    "Professional": 0.6,
    "Discovering": 0.6,
    "Friendship": 0.5,
    "Marriage": 0.5,
    "BussinessTransaction": 0.5,
    "Critique": 0.5,
    "FamilyRelationship": 0.45,
    "Filiation": 0.45,
    "Event": 0.3,
    "Wedding": 0.2,
    "Divorce": 0.2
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
    "Apprenticeship": "Mentorship",
    "Exposition": "Exhibition",
    "coworking": "Collaboration",
    "Fund": "Founding",
    "Related": "FamilyRelationship"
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
    "FamilyRelationship"
  ],
  "tablaTransferencia": {
    "Mentorship:maestro>Creation": 0.8,
    "Mentorship:aprendiz>Creation": 0.5,
    "Mentorship:maestro>Mentorship": 0.6,
    "Mentorship:aprendiz>Mentorship": 0.3,
    "Mentorship>Creation": 0.8,
    "Mentorship>Mentorship": 0.6,
    "Creation>Exhibition": 0.8,
    "Collaboration>Creation": 0.6,
    "Marriage>Creation": 0.5,
    "Employement>Employement": 0.5,
    "Exhibition>Creation": 0.4,
    "Friendship>Friendship": 0.4,
    "Exhibition>Exhibition": 0.3,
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
    "Exhibition",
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
    "HOSTED_BY"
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
