# Informe del laboratorio de relevancia

- Fecha: 26/11/2026, 13:07:40
- Datos: simuladaGrande (puerto 8001), sin credibilidad simulada; maxParticipantesIntermediario 10, maxParticipantesEvidencia 200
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
| Maestros dentro | 172 | 172 | 100,0 % | 0,960 | 0,980 | ≥ 95 % | ✔ |
| Alumnos dentro | 277 | 271 | 97,8 % | 0,671 | 1,000 | ≥ 90 % | ✔ |
| Obras propias dentro | 7334 | 3807 | 51,9 % | 1,000 | 1,000 |  |  |
| Obras del maestro de su época | 3345 | 1364 | 40,8 % | 0,291 | 0,707 | S mediana mayor que la de las muy posteriores | ✔ |
| Obras del maestro muy posteriores | 1397 | 1 | 0,1 % | 0,091 | 0,439 |  |  |
| Obras del maestro sin fecha | 963 | 380 | 39,5 % | 0,295 | 0,706 |  |  |
| Obras de amigos | 18048 | 6 | 0,0 % | 0,045 | 0,392 | ≤ 1 % | ✔ |
| Cónyuges no artistas de amigos | 333 | 0 | 0,0 % | 0,033 | 0,096 | ≤ 0 % | ✔ |
| Compañeros solo por una organización grande | 139404 | 0 | 0,0 % | 0,033 | 0,295 | ≤ 1 % | ✔ |
| Obras coexpuestas de otros autores | 12524 | 59 | 0,5 % | 0,060 | 0,643 |  |  |
| Personas solo por coincidencias | 29927 | 1634 | 5,5 % | 0,076 | 0,833 |  |  |

| Tamaño |  |
|---|---|
| Centrales medidas | 325 |
| Directos (mediana / p95 / máximo) | 17 / 124 / 957 |
| Candidatos (mediana / p95 / máximo) | 1677 / 3834 / 7194 |
| Nodos dibujados, sin la central (mediana / p95 / máximo) | 29 / 128 / 149 |
| Tiempo de cálculo en ms (mediana / p95 / máximo) | 31,2 / 131,2 / 276,3 |
| Centrales que llenan el máximo | 12 de 325 |
| Centrales con el corte en un empate | 31 de 325 |
| Centrales sin ningún nodo | 0 de 325 |
| Centrales con menos de 3 nodos | 0 de 325 |
| K (credibilidad de lo que lo une) de lo dibujado: mediana / mínimo | 1,00 / 1,00 |
| Nodos dudosos dibujados (K < 0,5) | 0 de 13735 (0,0 %) |

| Clase | % de lo dibujado |
|---|---|
| OBRA_DE_ARTE | 47,6 % |
| PERSONA | 36,7 % |
| ORGANIZACION | 15,7 % |

| Origen | % de lo dibujado |
|---|---|
| DECLARADA | 57,2 % |
| DEDUCIDA | 42,1 % |
| COINCIDENCIAS | 0,7 % |

### Por qué entran

#### Maestros dentro (172): las 20 de más S

| Central | Entra | Clase | S | R | C | K | Origen | Padres | Por qué |
|---|---|---|---|---|---|---|---|---|---|
| C0292 | C0011 | PERSONA | 0,980 | 0,980 | 1,000 | 1,00 | DECLARADA | TA10, MU21, H15948, MU13, MU22, y 2 más | Mentoría (su maestro) · 2 exposiciones juntos |
| C0764 | C0655 | PERSONA | 0,979 | 0,979 | 1,000 | 1,00 | DECLARADA | TA17, H20181, GA18, C0263, MU13, y 1 más | Mentoría (su maestro) · 1 exposición juntos |
| C0014 | C0149 | PERSONA | 0,975 | 0,975 | 1,000 | 1,00 | DECLARADA | TA16, C1619, C0470, C0020 | Mentoría (su maestro) |
| C1692 | C0014 | PERSONA | 0,973 | 0,973 | 1,000 | 1,00 | DECLARADA | TA10, GA04, MU14, MU13 | Mentoría (su maestro) |
| C0162 | C0030 | PERSONA | 0,972 | 0,972 | 1,000 | 1,00 | DECLARADA | TA35, MU11, C0002, CI13, P0618 | Mentoría (su maestro) · 1 evento juntos |
| C0012 | C0812 | PERSONA | 0,971 | 0,971 | 1,000 | 1,00 | DECLARADA | TA23, MU23 | Mentoría (su maestro) |
| C0362 | C0751 | PERSONA | 0,971 | 0,971 | 1,000 | 1,00 | DECLARADA | TA27, MU05, MU13 | Mentoría (su maestro) |
| C1086 | C0314 | PERSONA | 0,971 | 0,971 | 1,000 | 1,00 | DECLARADA | TA19, MU13 | Mentoría (su maestro) · 1 exposición juntos |
| C0720 | C0266 | PERSONA | 0,970 | 0,970 | 1,000 | 1,00 | DECLARADA | TA34 | Mentoría (su maestro) |
| C0393 | C0098 | PERSONA | 0,970 | 0,970 | 1,000 | 1,00 | DECLARADA | TA10, MU14 | Mentoría (su maestro) |
| C0105 | C0018 | PERSONA | 0,969 | 0,969 | 1,000 | 1,00 | DECLARADA | TA11, MU10, C0395 | Mentoría (su maestro) |
| C0894 | C0081 | PERSONA | 0,969 | 0,969 | 1,000 | 1,00 | DECLARADA | TA03, GA12 | Mentoría (su maestro) |
| C0421 | C0562 | PERSONA | 0,969 | 0,969 | 1,000 | 1,00 | DECLARADA | TA16, MU11, MU13, C0357 | Mentoría (su maestro) |
| C0368 | C0622 | PERSONA | 0,969 | 0,969 | 1,000 | 1,00 | DECLARADA | TA09, MU14 | Mentoría (su maestro) |
| C0728 | C1682 | PERSONA | 0,969 | 0,969 | 1,000 | 1,00 | DECLARADA | TA30 | Mentoría (su maestro) |
| C1037 | C0903 | PERSONA | 0,969 | 0,969 | 1,000 | 1,00 | DECLARADA | TA04, MU13, AC01 | Mentoría (su maestro) |
| C1935 | C0655 | PERSONA | 0,969 | 0,969 | 1,000 | 1,00 | DECLARADA | TA17, MU18, H02669 | Mentoría (su maestro) · 1 exposición juntos |
| C1769 | C0347 | PERSONA | 0,969 | 0,969 | 1,000 | 1,00 | DECLARADA | TA06, MU13 | Mentoría (su maestro) |
| C1909 | C1330 | PERSONA | 0,969 | 0,969 | 1,000 | 1,00 | DECLARADA | TA38 | Mentoría (su maestro) |
| C0252 | C0111 | PERSONA | 0,969 | 0,969 | 1,000 | 1,00 | DECLARADA | TA21 | Mentoría (su maestro) |

#### Alumnos dentro (271): las 20 de más S

| Central | Entra | Clase | S | R | C | K | Origen | Padres | Por qué |
|---|---|---|---|---|---|---|---|---|---|
| C0005 | C0562 | PERSONA | 1,000 | 1,000 | 1,000 | 1,00 | DECLARADA | C0039, H14497, C0935, MU08, C0105, y 4 más | Pintura, Mentoría (su aprendiz) |
| C0001 | C0748 | PERSONA | 0,856 | 0,856 | 1,000 | 1,00 | DECLARADA | TA36, H16054, H20864, C0798, C1966, y 10 más | Mentoría (su aprendiz) · 1 exposición juntos |
| C0004 | C0458 | PERSONA | 0,830 | 0,830 | 1,000 | 1,00 | DECLARADA | TA37, H02186, GA33, C0052, GA17, y 3 más | Mentoría (su aprendiz) · 1 exposición juntos |
| C0011 | C0292 | PERSONA | 0,799 | 0,799 | 1,000 | 1,00 | DECLARADA | TA10, MU21, MU13, MU22, C1023, y 5 más | Mentoría (su aprendiz) · 2 exposiciones juntos |
| C0906 | C1613 | PERSONA | 0,780 | 0,780 | 1,000 | 1,00 | DECLARADA | TA06, H14773, MU05, MU13, C0465 | Mentoría (su aprendiz) · 1 exposición juntos |
| C0012 | C0818 | PERSONA | 0,769 | 0,769 | 1,000 | 1,00 | DECLARADA | TA23, MU22, C0334, C0136 | Mentoría (su aprendiz) · 1 exposición juntos |
| C0004 | C1999 | PERSONA | 0,764 | 0,764 | 1,000 | 1,00 | DECLARADA | C0194, C0052, H19932, C0306, MU22, y 1 más | Mentoría (su aprendiz) · 1 exposición juntos |
| C0001 | C0537 | PERSONA | 0,762 | 0,762 | 1,000 | 1,00 | DECLARADA | TA36, C1658, MU12, MU11, C1966, y 7 más | Mentoría (su aprendiz) |
| C0134 | C1922 | PERSONA | 0,762 | 0,762 | 1,000 | 1,00 | DECLARADA | TA06, C0556, MU11, MU13, C0010, y 2 más | Mentoría (su aprendiz) · 1 exposición juntos |
| C0001 | C0310 | PERSONA | 0,758 | 0,758 | 1,000 | 1,00 | DECLARADA | TA36, C1993, C0010, MU03, MU11, y 3 más | Mentoría (su aprendiz) |
| C0005 | C0101 | PERSONA | 0,752 | 0,752 | 1,000 | 1,00 | DECLARADA | C1159, MU01, MU11, C0001, C0781, y 5 más | Mentoría (su aprendiz) · 1 exposición juntos |
| C0070 | C0271 | PERSONA | 0,748 | 0,748 | 1,000 | 1,00 | DECLARADA | H15740, H12004, GA06, C1923, CI03, y 4 más | Mentoría (su aprendiz) · 1 exposición juntos |
| C0001 | C0545 | PERSONA | 0,748 | 0,748 | 1,000 | 1,00 | DECLARADA | TA36, C1966, C0461, C0748, C0798, y 5 más | Mentoría (su aprendiz) |
| C0001 | C0293 | PERSONA | 0,747 | 0,747 | 1,000 | 1,00 | DECLARADA | TA36, C1482, C0653, MU02, C0652, y 5 más | Mentoría (su aprendiz) |
| C0014 | C1692 | PERSONA | 0,739 | 0,739 | 1,000 | 1,00 | DECLARADA | TA10, GA04, MU14, MU13, C0020, y 1 más | Mentoría (su aprendiz) |
| C0001 | C0798 | PERSONA | 0,737 | 0,737 | 1,000 | 1,00 | DECLARADA | C0748, C0267, C1966, MU11, C0545, y 5 más | Mentoría (su aprendiz) |
| C1820 | C1224 | PERSONA | 0,733 | 0,733 | 1,000 | 1,00 | DECLARADA | TA04, AC03, MU02, H08117 | Mentoría (su aprendiz) · 1 exposición juntos |
| C0297 | C0589 | PERSONA | 0,730 | 0,730 | 1,000 | 1,00 | DECLARADA | TA19, GA40, MU13, CI10, C0168 | Mentoría (su aprendiz) |
| C0005 | C1168 | PERSONA | 0,727 | 0,727 | 1,000 | 1,00 | DECLARADA | TA13, C0781, H13477, CI10 | Mentoría (su aprendiz) |
| C0072 | C0119 | PERSONA | 0,726 | 0,726 | 1,000 | 1,00 | DECLARADA | TA20, C0790, CI19 | Mentoría (su aprendiz) |

#### Alumnos dentro: los que se quedan fuera (6)

| Central | Fuera | S | K | Puesto en el orden | ¿La central llena el máximo? |
|---|---|---|---|---|---|
| C0001 | C0109 | 0,629 | 1,00 | 160 | sí |
| C0001 | C1821 | 0,628 | 1,00 | 161 | sí |
| C0001 | C1649 | 0,627 | 1,00 | 162 | sí |
| C0001 | C0944 | 0,622 | 1,00 | 164 | sí |
| C0001 | C0934 | 0,614 | 1,00 | 165 | sí |
| C0001 | C0814 | 0,600 | 1,00 | 173 | sí |

#### Obras propias dentro (3807): las 20 de más S

| Central | Entra | Clase | S | R | C | K | Origen | Padres | Por qué |
|---|---|---|---|---|---|---|---|---|---|
| C0001 | H00150 | OBRA_DE_ARTE | 1,000 | 1,000 | 1,000 | 1,00 | DECLARADA | H18352, GA11, C0082 | Pintura · 1 exposición juntos |
| C0001 | H00960 | OBRA_DE_ARTE | 1,000 | 1,000 | 1,000 | 1,00 | DECLARADA | H20884, GA39 | Pintura · 1 exposición juntos |
| C0001 | H01731 | OBRA_DE_ARTE | 1,000 | 1,000 | 1,000 | 1,00 | DECLARADA | H14611, GA04 | Pintura · 1 exposición juntos |
| C0001 | H02096 | OBRA_DE_ARTE | 1,000 | 1,000 | 1,000 | 1,00 | DECLARADA | GA04, C0867 | Pintura · 1 exposición juntos |
| C0001 | H02214 | OBRA_DE_ARTE | 1,000 | 1,000 | 1,000 | 1,00 | DECLARADA | H18626, GA28, C0412 | Pintura · 1 exposición juntos |
| C0001 | H03236 | OBRA_DE_ARTE | 1,000 | 1,000 | 1,000 | 1,00 | DECLARADA | H10554, GA39, C0067 | Pintura · 1 exposición juntos |
| C0001 | H03407 | OBRA_DE_ARTE | 1,000 | 1,000 | 1,000 | 1,00 | DECLARADA | H10513, GA28 | Pintura · 1 exposición juntos |
| C0001 | H03431 | OBRA_DE_ARTE | 1,000 | 1,000 | 1,000 | 1,00 | DECLARADA | H10951, GA04 | Pintura · 1 exposición juntos |
| C0001 | H03651 | OBRA_DE_ARTE | 1,000 | 1,000 | 1,000 | 1,00 | DECLARADA | MU12, C0067, C0760 | Pintura · 1 exposición juntos |
| C0001 | H04108 | OBRA_DE_ARTE | 1,000 | 1,000 | 1,000 | 1,00 | DECLARADA | H18031, GA04 | Pintura · 1 exposición juntos |
| C0001 | H05229 | OBRA_DE_ARTE | 1,000 | 1,000 | 1,000 | 1,00 | DECLARADA | H13917, GA39 | Pintura · 1 exposición juntos |
| C0001 | H05657 | OBRA_DE_ARTE | 1,000 | 1,000 | 1,000 | 1,00 | DECLARADA | H06901, GA22 | Pintura · 1 exposición juntos |
| C0001 | H05725 | OBRA_DE_ARTE | 1,000 | 1,000 | 1,000 | 1,00 | DECLARADA | H10854, GA04 | Pintura · 1 exposición juntos |
| C0001 | H05796 | OBRA_DE_ARTE | 1,000 | 1,000 | 1,000 | 1,00 | DECLARADA | H18719, GA04 | Pintura · 1 exposición juntos |
| C0001 | H06457 | OBRA_DE_ARTE | 1,000 | 1,000 | 1,000 | 1,00 | DECLARADA | MU02, C0822 | Pintura · 1 exposición juntos |
| C0001 | H06717 | OBRA_DE_ARTE | 1,000 | 1,000 | 1,000 | 1,00 | DECLARADA | H13076, GA04 | Pintura · 1 exposición juntos |
| C0001 | H06809 | OBRA_DE_ARTE | 1,000 | 1,000 | 1,000 | 1,00 | DECLARADA | H12293, GA04 | Pintura · 1 exposición juntos |
| C0001 | H06901 | OBRA_DE_ARTE | 1,000 | 1,000 | 1,000 | 1,00 | DECLARADA | H05657, GA22 | Pintura · 1 exposición juntos |
| C0001 | H07253 | OBRA_DE_ARTE | 1,000 | 1,000 | 1,000 | 1,00 | DECLARADA | H12593, GA22 | Pintura · 1 exposición juntos |
| C0001 | H07282 | OBRA_DE_ARTE | 1,000 | 1,000 | 1,000 | 1,00 | DECLARADA | GA22 | Pintura · 1 exposición juntos |

#### Obras del maestro de su época (1364): las 20 de más S

| Central | Entra | Clase | S | R | C | K | Origen | Padres | Por qué |
|---|---|---|---|---|---|---|---|---|---|
| C1645 | H06300 | OBRA_DE_ARTE | 0,703 | 0,773 | 0,910 | 1,00 | DEDUCIDA | C1239, MU02 | Pintura de C1239 (su maestro) · Exposición de MU02 (Exposición) |
| C0094 | H01801 | OBRA_DE_ARTE | 0,701 | 0,770 | 0,910 | 1,00 | DEDUCIDA | C0653, GA26 | Diseño de C0653 (su maestro) · Exposición de GA26 (Fundación) |
| C0094 | H10279 | OBRA_DE_ARTE | 0,701 | 0,770 | 0,910 | 1,00 | DEDUCIDA | C0653, GA26 | Diseño de C0653 (su maestro) · Exposición de GA26 (Fundación) |
| C0094 | H16153 | OBRA_DE_ARTE | 0,700 | 0,769 | 0,910 | 1,00 | DEDUCIDA | C0653, GA26 | Diseño de C0653 (su maestro) · Exposición de GA26 (Fundación) |
| C1789 | H10398 | OBRA_DE_ARTE | 0,616 | 0,677 | 0,910 | 1,00 | DEDUCIDA | C0171, GA30 | Diseño de C0171 (su maestro) · Exposición de GA30 (Fundación) |
| C1789 | H11729 | OBRA_DE_ARTE | 0,616 | 0,677 | 0,910 | 1,00 | DEDUCIDA | C0171, GA30 | Diseño de C0171 (su maestro) · Exposición de GA30 (Fundación) |
| C0894 | H20354 | OBRA_DE_ARTE | 0,615 | 0,676 | 0,910 | 1,00 | DEDUCIDA | C0081, GA12 | Pintura de C0081 (su maestro) · Exposición de GA12 (Exposición) |
| C0764 | H21427 | OBRA_DE_ARTE | 0,541 | 0,773 | 0,700 | 1,00 | DEDUCIDA | C0655 | Pintura de C0655 (su maestro) |
| C0062 | H09252 | OBRA_DE_ARTE | 0,534 | 0,761 | 0,702 | 1,00 | DEDUCIDA | C0282, C0421 | Pintura de C0282 (su maestro) · Exposición de C0421 (Pintura) |
| C1935 | H21427 | OBRA_DE_ARTE | 0,534 | 0,763 | 0,700 | 1,00 | DEDUCIDA | C0655 | Pintura de C0655 (su maestro) |
| C0930 | H02075 | OBRA_DE_ARTE | 0,534 | 0,762 | 0,700 | 1,00 | DEDUCIDA | C0844 | Pintura de C0844 (su maestro) |
| C0930 | H03961 | OBRA_DE_ARTE | 0,534 | 0,762 | 0,700 | 1,00 | DEDUCIDA | C0844 | Pintura de C0844 (su maestro) |
| C0930 | H16944 | OBRA_DE_ARTE | 0,534 | 0,762 | 0,700 | 1,00 | DEDUCIDA | C0844 | Pintura de C0844 (su maestro) |
| C0930 | H18713 | OBRA_DE_ARTE | 0,534 | 0,762 | 0,700 | 1,00 | DEDUCIDA | C0844 | Pintura de C0844 (su maestro) |
| C0797 | H03045 | OBRA_DE_ARTE | 0,532 | 0,760 | 0,700 | 1,00 | DEDUCIDA | C0469 | Pintura de C0469 (su maestro) |
| C0797 | H08761 | OBRA_DE_ARTE | 0,532 | 0,760 | 0,700 | 1,00 | DEDUCIDA | C0469 | Pintura de C0469 (su maestro) |
| C0797 | H19654 | OBRA_DE_ARTE | 0,532 | 0,760 | 0,700 | 1,00 | DEDUCIDA | C0469 | Pintura de C0469 (su maestro) |
| C0707 | H08428 | OBRA_DE_ARTE | 0,532 | 0,760 | 0,700 | 1,00 | DEDUCIDA | C1561 | Pintura de C1561 (su maestro) |
| C0120 | H07173 | OBRA_DE_ARTE | 0,532 | 0,760 | 0,700 | 1,00 | DEDUCIDA | C0376 | Pintura de C0376 (su maestro) |
| C0120 | H09757 | OBRA_DE_ARTE | 0,532 | 0,760 | 0,700 | 1,00 | DEDUCIDA | C0376 | Pintura de C0376 (su maestro) |

#### Obras del maestro muy posteriores (1)

| Central | Entra | Clase | S | R | C | K | Origen | Padres | Por qué |
|---|---|---|---|---|---|---|---|---|---|
| C0764 | H16717 | OBRA_DE_ARTE | 0,439 | 0,472 | 0,929 | 1,00 | DEDUCIDA | C0655, H20181, GA18, H19101, C0263 | Pintura de C0655 (su maestro) · Exposición de H20181 (Pintura) · Exposición de GA18 (Exposición) · Exposición de H19101 (Pintura) · Exposición de C0263 (Pintura) · … · Coinciden en 1 exposición |

#### Obras del maestro sin fecha (380): las 20 de más S

| Central | Entra | Clase | S | R | C | K | Origen | Padres | Por qué |
|---|---|---|---|---|---|---|---|---|---|
| C1645 | H14953 | OBRA_DE_ARTE | 0,704 | 0,773 | 0,911 | 1,00 | DEDUCIDA | C1239, MU02, C0250 | Pintura de C1239 (su maestro) · Exposición de MU02 (Exposición) · Exposición de C0250 (Amistad) |
| C1731 | H19082 | OBRA_DE_ARTE | 0,624 | 0,685 | 0,912 | 1,00 | DEDUCIDA | C0081, MU01, H06621 | Pintura de C0081 (su maestro) · Exposición de MU01 (Exposición) · Exposición de H06621 (Creación) · Coinciden en 1 exposición |
| C0271 | H12004 | OBRA_DE_ARTE | 0,584 | 0,637 | 0,917 | 1,00 | DEDUCIDA | C0070, GA06 | Creación de C0070 (su maestro) · Exposición de GA06 (Exposición) · Coinciden en 1 exposición |
| C0271 | H15740 | OBRA_DE_ARTE | 0,562 | 0,613 | 0,917 | 1,00 | DEDUCIDA | C0070, GA06 | Pintura de C0070 (su maestro) · Exposición de GA06 (Exposición) · Coinciden en 1 exposición |
| C1085 | H03368 | OBRA_DE_ARTE | 0,545 | 0,762 | 0,715 | 1,00 | DEDUCIDA | C1486, C0178 | Pintura de C1486 (su maestro) · Exposición de C0178 (Amistad) |
| C0764 | H16873 | OBRA_DE_ARTE | 0,541 | 0,773 | 0,700 | 1,00 | DEDUCIDA | C0655 | Pintura de C0655 (su maestro) |
| C0230 | H12556 | OBRA_DE_ARTE | 0,534 | 0,760 | 0,703 | 1,00 | DEDUCIDA | C0829, C0578 | Pintura de C0829 (su maestro) · Exposición de C0578 (Filiación) |
| C1935 | H16873 | OBRA_DE_ARTE | 0,534 | 0,763 | 0,700 | 1,00 | DEDUCIDA | C0655 | Pintura de C0655 (su maestro) |
| C0930 | H04411 | OBRA_DE_ARTE | 0,534 | 0,762 | 0,700 | 1,00 | DEDUCIDA | C0844 | Pintura de C0844 (su maestro) |
| C1366 | H00439 | OBRA_DE_ARTE | 0,532 | 0,760 | 0,700 | 1,00 | DEDUCIDA | C1180 | Pintura de C1180 (su maestro) |
| C1366 | H03559 | OBRA_DE_ARTE | 0,532 | 0,760 | 0,700 | 1,00 | DEDUCIDA | C1180 | Pintura de C1180 (su maestro) |
| C1366 | H04123 | OBRA_DE_ARTE | 0,532 | 0,760 | 0,700 | 1,00 | DEDUCIDA | C1180 | Pintura de C1180 (su maestro) |
| C1366 | H04232 | OBRA_DE_ARTE | 0,532 | 0,760 | 0,700 | 1,00 | DEDUCIDA | C1180 | Pintura de C1180 (su maestro) |
| C1366 | H08049 | OBRA_DE_ARTE | 0,532 | 0,760 | 0,700 | 1,00 | DEDUCIDA | C1180 | Pintura de C1180 (su maestro) |
| C1366 | H14007 | OBRA_DE_ARTE | 0,532 | 0,760 | 0,700 | 1,00 | DEDUCIDA | C1180 | Pintura de C1180 (su maestro) |
| C1366 | H19809 | OBRA_DE_ARTE | 0,532 | 0,760 | 0,700 | 1,00 | DEDUCIDA | C1180 | Pintura de C1180 (su maestro) |
| C0120 | H02981 | OBRA_DE_ARTE | 0,532 | 0,760 | 0,700 | 1,00 | DEDUCIDA | C0376 | Pintura de C0376 (su maestro) |
| C0320 | H10691 | OBRA_DE_ARTE | 0,532 | 0,760 | 0,700 | 1,00 | DEDUCIDA | C0404 | Diseño de C0404 (su maestro) |
| C1665 | H01060 | OBRA_DE_ARTE | 0,532 | 0,760 | 0,700 | 1,00 | DEDUCIDA | C1798 | Pintura de C1798 (su maestro) |
| C1361 | H00747 | OBRA_DE_ARTE | 0,532 | 0,760 | 0,700 | 1,00 | DEDUCIDA | C1349 | Pintura de C1349 (su maestro) |

#### Obras de amigos (6)

| Central | Entra | Clase | S | R | C | K | Origen | Padres | Por qué |
|---|---|---|---|---|---|---|---|---|---|
| C0158 | H01136 | OBRA_DE_ARTE | 0,391 | 0,559 | 0,700 | 1,00 | DEDUCIDA | C1190 | Pintura de C1190 (Colaboración, Amistad) |
| C0158 | H02040 | OBRA_DE_ARTE | 0,391 | 0,559 | 0,700 | 1,00 | DEDUCIDA | C1190 | Pintura de C1190 (Colaboración, Amistad) |
| C0158 | H08850 | OBRA_DE_ARTE | 0,391 | 0,559 | 0,700 | 1,00 | DEDUCIDA | C1190 | Pintura de C1190 (Colaboración, Amistad) |
| C0158 | H13811 | OBRA_DE_ARTE | 0,391 | 0,559 | 0,700 | 1,00 | DEDUCIDA | C1190 | Pintura de C1190 (Colaboración, Amistad) |
| C0158 | H15170 | OBRA_DE_ARTE | 0,391 | 0,559 | 0,700 | 1,00 | DEDUCIDA | C1190 | Pintura de C1190 (Colaboración, Amistad) |
| C0158 | H15911 | OBRA_DE_ARTE | 0,391 | 0,559 | 0,700 | 1,00 | DEDUCIDA | C1190 | Pintura de C1190 (Colaboración, Amistad) |

#### Obras coexpuestas de otros autores (59): las 20 de más S

| Central | Entra | Clase | S | R | C | K | Origen | Padres | Por qué |
|---|---|---|---|---|---|---|---|---|---|
| C0055 | H16053 | OBRA_DE_ARTE | 0,608 | 0,660 | 0,922 | 1,00 | DEDUCIDA | C1173, H13693, GA29 | Creación de C1173 (Colaboración) · Exposición de H13693 (Pintura) · Exposición de GA29 (Exposición) · Coinciden en 1 exposición |
| C0055 | H03466 | OBRA_DE_ARTE | 0,605 | 0,657 | 0,922 | 1,00 | DEDUCIDA | C1173, H13693, GA29 | Creación de C1173 (Colaboración) · Exposición de H13693 (Pintura) · Exposición de GA29 (Exposición) · Coinciden en 1 exposición |
| C0072 | H05524 | OBRA_DE_ARTE | 0,533 | 0,581 | 0,917 | 1,00 | DEDUCIDA | C0835, MU05 | Creación de C0835 (Colaboración) · Exposición de MU05 (Exposición) · Coinciden en 1 exposición |
| C0070 | H04303 | OBRA_DE_ARTE | 0,512 | 0,538 | 0,952 | 1,00 | DEDUCIDA | H15740, C1701, H08288, H12004, GA06, y 6 más | Exposición de H15740 (Pintura) · Pintura de C1701 (coinciden en 4 exposiciones) · Exposición de H08288 (Pintura) · Exposición de H12004 (Creación) · Exposición de GA06 (Exposición) · … · Coinciden en 2 exposiciones |
| C0905 | H00825 | OBRA_DE_ARTE | 0,498 | 0,547 | 0,912 | 1,00 | DEDUCIDA | C1875, MU10, H04134, C0481 | Creación de C1875 (Colaboración) · Exposición de MU10 (Exposición) · Exposición de H04134 (Pintura) · Exposición de C0481 (Amistad) · Coinciden en 1 exposición |
| C0906 | H08306 | OBRA_DE_ARTE | 0,437 | 0,474 | 0,920 | 1,00 | DEDUCIDA | C1613, H14773, MU05, C0465 | Pintura de C1613 (su aprendiz) · Exposición de H14773 (Pintura) · Exposición de MU05 (Exposición) · Exposición de C0465 (Amistad) · Coinciden en 1 exposición |
| C0070 | H12659 | OBRA_DE_ARTE | 0,417 | 0,523 | 0,797 | 1,00 | DEDUCIDA | H13325, H20459, H05105, H21757, GA36, y 1 más | Exposición de H13325 (Pintura) · Exposición de H20459 (Pintura) · Exposición de H05105 (Pintura) · Exposición de H21757 (Pintura) · Exposición de GA36 (Exposición) · … · Coinciden en 2 exposiciones |
| C0334 | H03875 | OBRA_DE_ARTE | 0,415 | 0,452 | 0,919 | 1,00 | DEDUCIDA | C0445, H07033, GA34 | Pintura de C0445 (Matrimonio) · Exposición de H07033 (Pintura) · Exposición de GA34 (Exposición) · Coinciden en 1 exposición |
| C0334 | H03331 | OBRA_DE_ARTE | 0,415 | 0,452 | 0,919 | 1,00 | DEDUCIDA | C0445, H07033, GA34 | Pintura de C0445 (Matrimonio) · Exposición de H07033 (Pintura) · Exposición de GA34 (Exposición) · Coinciden en 1 exposición |
| C0070 | H11678 | OBRA_DE_ARTE | 0,393 | 0,495 | 0,794 | 1,00 | DEDUCIDA | H10960, H17099, H07128, GA06 | Exposición de H10960 (Pintura) · Exposición de H17099 (Pintura) · Exposición de H07128 (Pintura) · Exposición de GA06 (Exposición) · Coinciden en 2 exposiciones |
| C0212 | H00299 | OBRA_DE_ARTE | 0,381 | 0,410 | 0,927 | 1,00 | DEDUCIDA | H07132, H17457, GA11, MU21, C0421 | Exposición de H07132 (Diseño) · Exposición de H17457 (Diseño) · Exposición de GA11 (Exposición) · Exposición de MU21 (Exposición) · Exposición de C0421 (Creación) · … · Coinciden en 2 exposiciones |
| C0121 | H11724 | OBRA_DE_ARTE | 0,380 | 0,410 | 0,926 | 1,00 | DEDUCIDA | H01649, H02929, GA20, GA05 | Exposición de H01649 (Diseño) · Exposición de H02929 (Diseño) · Exposición de GA20 (Exposición) · Exposición de GA05 (Exposición) · Coinciden en 1 exposición |
| C0926 | H16987 | OBRA_DE_ARTE | 0,379 | 0,481 | 0,786 | 1,00 | DEDUCIDA | H18000, H19189, H13132, GA06 | Exposición de H18000 (Pintura) · Exposición de H19189 (Pintura) · Exposición de H13132 (Pintura) · Exposición de GA06 (Exposición) · Coinciden en 2 exposiciones |
| C0086 | H20121 | OBRA_DE_ARTE | 0,373 | 0,403 | 0,926 | 1,00 | DEDUCIDA | H09628, H18669, GA14, MU18 | Exposición de H09628 (Pintura) · Exposición de H18669 (Pintura) · Exposición de GA14 (Exposición) · Exposición de MU18 (Exposición) · Coinciden en 1 exposición |
| C0049 | H07957 | OBRA_DE_ARTE | 0,372 | 0,408 | 0,911 | 1,00 | DEDUCIDA | C0009, MU10, C0082 | Pintura de C0009 (Colaboración) · Exposición de MU10 (Exposición) · Exposición de C0082 (Diseño) · Coinciden en 1 exposición |
| C1407 | H03466 | OBRA_DE_ARTE | 0,366 | 0,395 | 0,926 | 1,00 | DEDUCIDA | H13791, H06890, GA29, MU14 | Exposición de H13791 (Pintura) · Exposición de H06890 (Pintura) · Exposición de GA29 (Exposición) · Exposición de MU14 (Exposición) · Coinciden en 1 exposición |
| C0421 | H09960 | OBRA_DE_ARTE | 0,365 | 0,393 | 0,929 | 1,00 | DEDUCIDA | H00393, H17793, GA25, MU13, C0196 | Exposición de H00393 (Creación) · Exposición de H17793 (Creación) · Exposición de GA25 (Exposición) · Exposición de MU13 (Exposición) · Exposición de C0196 (Amistad) · … · Coinciden en 1 exposición |
| C0867 | H02096 | OBRA_DE_ARTE | 0,363 | 0,392 | 0,926 | 1,00 | DEDUCIDA | H19733, H13327, GA04, C0001 | Exposición de H19733 (Pintura) · Exposición de H13327 (Pintura) · Exposición de GA04 (Exposición) · Pintura de C0001 (Amistad) · Coinciden en 1 exposición |
| C0925 | H21401 | OBRA_DE_ARTE | 0,362 | 0,398 | 0,911 | 1,00 | DEDUCIDA | C0228, MU24 | Creación de C0228 (Colaboración) · Exposición de MU24 (Exposición) · Coinciden en 1 exposición |
| C0492 | H17181 | OBRA_DE_ARTE | 0,361 | 0,390 | 0,928 | 1,00 | DEDUCIDA | H12965, GA32, H05475, MU18, C1273 | Exposición de H12965 (Pintura) · Exposición de GA32 (Exposición) · Exposición de H05475 (Pintura) · Exposición de MU18 (Exposición) · Exposición de C1273 (Amistad) · … · Coinciden en 2 exposiciones |

#### Personas solo por coincidencias (1634): las 20 de más S

| Central | Entra | Clase | S | R | C | K | Origen | Padres | Por qué |
|---|---|---|---|---|---|---|---|---|---|
| C0320 | C0012 | PERSONA | 0,833 | 0,835 | 0,998 | 1,00 | DEDUCIDA | C0404, MU23, MU10, C1949, CI16, y 1 más | Diseño de C0404 (su maestro) · Exposición de MU23 (Exposición) · Exposición de MU10 (Exposición) · Exposición de C1949 (Amistad) · Evento de CI16 (Evento) · … · Coinciden en 2 eventos |
| C0001 | C0031 | PERSONA | 0,806 | 0,808 | 0,999 | 1,00 | DEDUCIDA | C0652, C0915, C0010, H01731, H02096, y 9 más | Pintura de C0652 (Creación) · Pintura de C0915 (Pintura) · Pintura de C0010 (Pintura) · Exposición de H01731 (Pintura) · Exposición de H02096 (Pintura) · … · Coinciden en 2 exposiciones |
| C0421 | C0005 | PERSONA | 0,800 | 0,802 | 0,998 | 1,00 | DEDUCIDA | C0562, MU02, MU22, MU11, CI13, y 2 más | Pintura de C0562 (su maestro) · Exposición de MU02 (Exposición) · Exposición de MU22 (Exposición) · Exposición de MU11 (Exposición) · Evento de CI13 (Evento) · … · Coinciden en 1 exposición |
| C0001 | C0002 | PERSONA | 0,782 | 0,782 | 1,000 | 1,00 | DEDUCIDA | C0079, C0109, GA39, C1331, MU12, y 10 más | Creación de C0079 (Colaboración) · Creación de C0109 (su aprendiz) · Exposición de GA39 (Exposición) · Exposición de C1331 (Pintura) · Exposición de MU12 (Exposición) · … · Coinciden en 1 evento |
| C0826 | C0040 | PERSONA | 0,770 | 0,789 | 0,975 | 1,00 | DEDUCIDA | C1979, MU13, CI12 | Pintura de C1979 (su maestro) · Exposición de MU13 (Exposición) · Evento de CI12 (Evento) · Coinciden en 1 evento |
| C0022 | C0010 | PERSONA | 0,744 | 0,745 | 0,999 | 1,00 | DEDUCIDA | C0251, C0180, H00441, GA23, C0323, y 11 más | Pintura de C0251 (Creación) · Pintura de C0180 (Creación) · Exposición de H00441 (Creación) · Exposición de GA23 (Exposición) · Pintura de C0323 (coinciden en 4 exposiciones) · … · Coinciden en 2 eventos |
| C0010 | C0022 | PERSONA | 0,738 | 0,739 | 0,999 | 1,00 | DEDUCIDA | C0180, C0251, C0323, GA23, C0214, y 6 más | Creación de C0180 (Pintura) · Creación de C0251 (Pintura) · Exposición de C0323 (Pintura) · Exposición de GA23 (Exposición) · Exposición de C0214 (Pintura) · … · Coinciden en 2 eventos |
| C0396 | C1287 | PERSONA | 0,733 | 0,801 | 0,915 | 1,00 | DEDUCIDA | C1679, MU01 | Pintura de C1679 (su maestro) · Exposición de MU01 (Exposición) · Coinciden en 1 exposición |
| C0120 | C0017 | PERSONA | 0,727 | 0,728 | 0,998 | 1,00 | DEDUCIDA | C0254, C0008, H11430, H14567, C0007, y 3 más | Pintura de C0254 (Pintura) · Diseño de C0008 (Colaboración) · Exposición de H11430 (Pintura) · Exposición de H14567 (Pintura) · Exposición de C0007 (Diseño) · … · Coinciden en 2 exposiciones |
| C0001 | C0157 | PERSONA | 0,722 | 0,722 | 1,000 | 1,00 | DEDUCIDA | C0026, C0915, C1536, H08788, H16856, y 12 más | Pintura de C0026 (Pintura) · Amistad de C0915 (Pintura) · Colaboración de C1536 (Amistad) · Exposición de H08788 (Pintura) · Exposición de H16856 (Pintura) · … · Coinciden en 2 exposiciones |
| C0003 | C0176 | PERSONA | 0,721 | 0,721 | 1,000 | 1,00 | DEDUCIDA | C0557, C0143, C0372, MU19, MU02, y 18 más | Mentoría de C0557 (su aprendiz) · Exposición de C0143 (Pintura) · Exposición de C0372 (Pintura) · Exposición de MU19 (Exposición) · Exposición de MU02 (Exposición) · … · Coinciden en 4 eventos |
| C0009 | C0005 | PERSONA | 0,716 | 0,718 | 0,998 | 1,00 | DEDUCIDA | C0781, C0935, C1066, MU11, C1900, y 5 más | Pintura de C0781 (Colaboración) · Pintura de C0935 (Pintura) · Amistad de C1066 (Amistad) · Exposición de MU11 (Exposición) · Exposición de C1900 (su aprendiz) · … · Coinciden en 1 evento |
| C0001 | C0052 | PERSONA | 0,716 | 0,716 | 1,000 | 1,00 | DEDUCIDA | TA36, C0344, C1658, C0933, C1331, y 14 más | Mentoría de TA36 (Mentoría) · Pintura de C0344 (Amistad) · Pintura de C1658 (Amistad) · Exposición de C0933 (Pintura) · Exposición de C1331 (Pintura) · … · Coinciden en 1 exposición |
| C0022 | C0260 | PERSONA | 0,710 | 0,716 | 0,993 | 1,00 | DEDUCIDA | C0577, C0013, AC02, CI03, C0899, y 4 más | Diseño de C0577 (Colaboración) · Diseño de C0013 (Creación) · Empleo de AC02 (Empleo) · Evento de CI03 (Evento) · Exposición de C0899 (Creación) · … · Coinciden en 1 evento |
| C0022 | C1260 | PERSONA | 0,707 | 0,712 | 0,993 | 1,00 | DEDUCIDA | C0342, H21514, H11859, GA23, MU19, y 1 más | Pintura de C0342 (Colaboración) · Exposición de H21514 (Creación) · Exposición de H11859 (Diseño) · Exposición de GA23 (Exposición) · Exposición de MU19 (Exposición) · … · Coinciden en 1 exposición |
| C0022 | C0052 | PERSONA | 0,704 | 0,707 | 0,996 | 1,00 | COINCIDENCIAS | C0008, C0342, C1949, H18467, MU03, y 8 más | Coinciden en 5 exposiciones · además, a través de C0008 (Pintura) |
| C0016 | C0005 | PERSONA | 0,698 | 0,708 | 0,985 | 1,00 | DEDUCIDA | C0781, MU10, C0424, C0189, MU14, y 5 más | Pintura de C0781 (Colaboración) · Exposición de MU10 (Exposición) · Exposición de C0424 (Pintura) · Exposición de C0189 (Pintura) · Exposición de MU14 (Exposición) · … · Coinciden en 3 exposiciones |
| C0022 | C0144 | PERSONA | 0,694 | 0,695 | 0,998 | 1,00 | DEDUCIDA | C0013, C1622, H21514, GA23, AC02, y 10 más | Amistad de C0013 (Creación) · Amistad de C1622 (Diseño) · Exposición de H21514 (Creación) · Exposición de GA23 (Exposición) · Empleo de AC02 (Empleo) · … · Coinciden en 3 exposiciones |
| C0010 | C0670 | PERSONA | 0,694 | 0,709 | 0,979 | 1,00 | DEDUCIDA | C1764, H02692, MU06, H08437, MU11 | Diseño de C1764 (Colaboración) · Exposición de H02692 (Pintura) · Exposición de MU06 (Exposición) · Exposición de H08437 (Pintura) · Exposición de MU11 (Exposición) · … · Coinciden en 2 exposiciones |
| C0001 | C0084 | PERSONA | 0,688 | 0,689 | 0,998 | 1,00 | DEDUCIDA | C0529, C1463, H06809, H12293, GA04, y 9 más | Creación de C0529 (Creación) · Amistad de C1463 (Colaboración) · Exposición de H06809 (Pintura) · Exposición de H12293 (Pintura) · Exposición de GA04 (Exposición) · … · Coinciden en 2 exposiciones |


## Monotonía

| Penalización por grado | Centrales | Valores de S comparados | Bajan | Mayor bajada |
|---|---|---|---|---|
| activada | 60 | 170135 | 0 | 0,0000 |
| desactivada | 60 | 170135 | 0 | 0,0000 |

## Comparación: actual (primera) frente a «Creation>Creation»: 0,6 (segunda)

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
| Maestros dentro | 100,0 % (S mediana 0,960) ✔ | 100,0 % (S mediana 0,960) ✔ |  |
| Alumnos dentro | 97,8 % (S mediana 0,671) ✔ | 97,1 % (S mediana 0,671) ✔ | -0,7 puntos |
| Obras propias dentro | 51,9 % (S mediana 1,000)  | 51,9 % (S mediana 1,000)  |  |
| Obras del maestro de su época | 40,8 % (S mediana 0,291) ✔ | 40,4 % (S mediana 0,291) ✔ | -0,4 puntos |
| Obras del maestro muy posteriores | 0,1 % (S mediana 0,091)  | 0,1 % (S mediana 0,091)  |  |
| Obras del maestro sin fecha | 39,5 % (S mediana 0,295)  | 38,0 % (S mediana 0,295)  | -1,5 puntos |
| Obras de amigos | 0,0 % (S mediana 0,045) ✔ | 0,0 % (S mediana 0,045) ✔ |  |
| Cónyuges no artistas de amigos | 0,0 % (S mediana 0,033) ✔ | 0,0 % (S mediana 0,033) ✔ |  |
| Compañeros solo por una organización grande | 0,0 % (S mediana 0,033) ✔ | 0,0 % (S mediana 0,033) ✔ |  |
| Obras coexpuestas de otros autores | 0,5 % (S mediana 0,060)  | 0,5 % (S mediana 0,060)  |  |
| Personas solo por coincidencias | 5,5 % (S mediana 0,076)  | 5,6 % (S mediana 0,076)  | +0,1 puntos |
| Centrales medidas | 325 | 325 |  |
| Directos (mediana / p95 / máximo) | 17 / 124 / 957 | 17 / 124 / 957 |  |
| Candidatos (mediana / p95 / máximo) | 1677 / 3834 / 7194 | 1677 / 3834 / 7194 |  |
| Nodos dibujados, sin la central (mediana / p95 / máximo) | 29 / 128 / 149 | 34 / 131 / 149 | cambia |
| Tiempo de cálculo en ms (mediana / p95 / máximo) | 32,3 / 128,5 / 254,1 | 33,6 / 127,5 / 254,7 |  |
| Centrales que llenan el máximo | 12 de 325 | 13 de 325 | cambia |
| Centrales con el corte en un empate | 31 de 325 | 42 de 325 | cambia |
| Centrales sin ningún nodo | 0 de 325 | 0 de 325 |  |
| Centrales con menos de 3 nodos | 0 de 325 | 0 de 325 |  |
| K (credibilidad de lo que lo une) de lo dibujado: mediana / mínimo | 1,00 / 1,00 | 1,00 / 1,00 |  |
| Nodos dudosos dibujados (K < 0,5) | 0 de 13735 (0,0 %) | 0 de 14871 (0,0 %) | cambia |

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
    "Friendship>Creation": 0.2,
    "Creation>Creation": 0.6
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
| Exposition | 134014 | 0,70 | exacto |  |
| Wedding | 27662 | 0,20 | exacto |  |
| Paint | 12648 | 1,00 | heredado de Creation |  |
| Event | 12256 | 0,30 | exacto |  |
| Design | 3541 | 1,00 | heredado de Creation |  |
| Creation | 3511 | 1,00 | exacto |  |
| Friendship | 2736 | 0,50 | exacto |  |
| Mentorship | 2215 | 0,95 | exacto |  |
| Employement | 1503 | 0,65 | exacto |  |
| Marriage | 686 | 0,50 | exacto |  |
| coworking | 557 | 0,85 | exacto |  |
| Professional | 384 | 0,60 | exacto |  |
| Filiation | 375 | 0,45 | exacto |  |
| Fund | 318 | 0,85 | exacto |  |
| Work | 141 | 0,60 | exacto |  |

### Roles sin equivalencia

Por tipo de relación, sin distinguir mayúsculas ni «/a». Solo importan en los tipos con pesos por rol o con claves con rol en la tabla T (Mentorship) y en los que heredan de ellos o les equivalen: los resaltados se añaden a rolesEquivalentes. Los demás no cambian nada.

| Tipo de relación | Roles (veces) | Importa |  |
|---|---|---|---|
| Exposition | expositor (174525) | no |  |
| Wedding | invitado (46683), contrayente (8641) | no |  |
| Event | asistente (21987) | no |  |
| Paint | autor (12177), coautor (1003) | no |  |
| Friendship | amigo (5472) | no |  |
| Design | autor (3426), coautor (246) | no |  |
| Creation | autor (3381), coautor (281) | no |  |
| Employement | profesor (941), oficial (484), empleado (78) | no |  |
| Marriage | cónyuge (1372) | no |  |
| coworking | colaborador (1114) | no |  |
| Filiation | hijo (375), progenitor (375) | no |  |
| Fund | fundador (437) | no |  |
| Professional | miembro (384) | no |  |
| Work | conservador (141) | no |  |

### Pares de tipos con transferenciaPorDefecto

Primer tramo > segundo tramo, de más a menos relevancia movida en total (suma de sus aportaciones). Los primeros son los que habría que añadir a tablaTransferencia.

| Par | Caminos | Fuerza que mueven |  |
|---|---|---|---|
| Paint>Paint | 14626 | 2104,5 |  |
| Creation>Creation | 6541 | 865,2 |  |
| Friendship>Exposition | 93286 | 570,1 |  |
| Event>Event | 53017 | 522,7 |  |
| Design>Design | 2241 | 349,4 |  |
| Event>Professional | 7671 | 278,8 |  |
| Mentorship>Employement | 1896 | 262,4 |  |
| Exposition>Work | 4123 | 261,3 |  |
| coworking>Exposition | 23111 | 244,2 |  |
| Mentorship:maestro>Exposition | 18814 | 238,7 |  |
| Paint>Creation | 1461 | 227,5 |  |
| Friendship>Mentorship | 1759 | 194,0 |  |
| Creation>Paint | 935 | 193,6 |  |
| Mentorship:aprendiz>Exposition | 24755 | 183,6 |  |
| Paint>Friendship | 1240 | 174,4 |  |
| Paint>Mentorship | 810 | 168,2 |  |
| Professional>Event | 8094 | 164,1 |  |
| Employement>Mentorship | 1683 | 151,2 |  |
| Design>Paint | 629 | 138,4 |  |
| Fund>Exposition | 5527 | 136,6 |  |
| Paint>Design | 685 | 135,6 |  |
| Professional>Professional | 1292 | 90,4 |  |
| coworking>Friendship | 735 | 89,6 |  |
| Mentorship:maestro>Friendship | 636 | 87,6 |  |
| coworking>Mentorship | 464 | 87,1 |  |
| Friendship>Event | 10833 | 84,8 |  |
| Friendship>coworking | 644 | 82,3 |  |
| Exposition>Fund | 836 | 82,1 |  |
| Creation>Design | 322 | 71,6 |  |
| Paint>Event | 4581 | 67,4 |  |
| Creation>Friendship | 456 | 66,6 |  |
| Paint>coworking | 253 | 64,6 |  |
| Mentorship:aprendiz>Friendship | 723 | 62,1 |  |
| Fund>Paint | 330 | 55,4 |  |
| Friendship>Employement | 683 | 52,2 |  |
| Mentorship:maestro>Event | 3353 | 46,2 |  |
| Creation>Mentorship | 207 | 44,8 |  |
| Design>Creation | 238 | 42,9 |  |
| Fund>Mentorship | 526 | 42,1 |  |
| Design>Friendship | 292 | 41,9 |  |
| Mentorship>Fund | 335 | 40,6 |  |
| coworking>Event | 2919 | 37,5 |  |
| Mentorship:maestro>coworking | 143 | 34,7 |  |
| Friendship>Wedding | 18891 | 34,6 |  |
| Event>Fund | 852 | 33,8 |  |
| Marriage>Exposition | 4229 | 29,5 |  |
| Creation>Event | 2028 | 29,3 |  |
| coworking>coworking | 132 | 28,6 |  |
| Design>Mentorship | 124 | 28,3 |  |
| Paint>Employement | 179 | 27,9 |  |
| Filiation>Paint | 222 | 24,7 |  |
| Mentorship:aprendiz>coworking | 160 | 24,5 |  |
| Event>Paint | 2433 | 24,2 |  |
| Exposition>Friendship | 1326 | 24,0 |  |
| Creation>coworking | 92 | 23,5 |  |
| Exposition>Mentorship | 796 | 23,0 |  |
| coworking>Employement | 171 | 22,7 |  |
| Paint>Marriage | 191 | 21,9 |  |
| Mentorship:aprendiz>Event | 2156 | 20,9 |  |
| Design>coworking | 79 | 20,2 |  |
| Fund>Employement | 235 | 18,9 |  |
| Mentorship:aprendiz>Employement | 200 | 18,7 |  |
| Paint>Wedding | 4381 | 18,1 |  |
| Design>Event | 1062 | 16,9 |  |
| Friendship>Fund | 194 | 16,4 |  |
| Mentorship:maestro>Employement | 110 | 16,3 |  |
| Friendship>Filiation | 299 | 14,2 |  |
| Friendship>Professional | 194 | 14,2 |  |
| Fund>Event | 786 | 13,9 |  |
| coworking>Marriage | 136 | 12,5 |  |
| Creation>Employement | 79 | 12,3 |  |
| coworking>Wedding | 3437 | 12,3 |  |
| Employement>Fund | 149 | 12,3 |  |
| Event>Creation | 1760 | 11,8 |  |
| Professional>Fund | 146 | 11,4 |  |
| Marriage>Friendship | 172 | 10,9 |  |
| Filiation>Exposition | 2029 | 10,7 |  |
| Mentorship:aprendiz>Wedding | 4324 | 10,7 |  |
| Exposition>Event | 5157 | 10,6 |  |
| Mentorship:maestro>Marriage | 98 | 10,4 |  |
| Fund>Friendship | 111 | 10,4 |  |
| Mentorship:maestro>Wedding | 2722 | 10,3 |  |
| Fund>Creation | 58 | 10,3 |  |
| Paint>Professional | 67 | 9,8 |  |
| Exposition>coworking | 291 | 9,8 |  |
| Fund>Fund | 129 | 9,4 |  |
| Design>Employement | 57 | 8,9 |  |
| Marriage>Mentorship | 78 | 8,9 |  |
| Mentorship:aprendiz>Marriage | 138 | 8,8 |  |
| Paint>Filiation | 86 | 8,7 |  |
| Paint>Fund | 50 | 8,1 |  |
| Marriage>Wedding | 6446 | 7,7 |  |
| Event>Exposition | 10622 | 7,0 |  |
| Marriage>Event | 974 | 6,8 |  |
| Mentorship:maestro>Filiation | 72 | 6,7 |  |
| Creation>Marriage | 56 | 6,7 |  |
| Fund>Professional | 85 | 6,5 |  |
| Mentorship:aprendiz>Fund | 61 | 6,3 |  |
| Filiation>Design | 62 | 6,2 |  |
| coworking>Fund | 44 | 6,2 |  |
| Mentorship:maestro>Professional | 45 | 6,2 |  |
| Filiation>Friendship | 105 | 6,1 |  |
| Mentorship:maestro>Fund | 37 | 5,9 |  |
| Event>Design | 586 | 5,9 |  |
| Design>Wedding | 1362 | 5,7 |  |
| Creation>Wedding | 1330 | 5,6 |  |
| coworking>Filiation | 70 | 5,6 |  |
| coworking>Professional | 44 | 5,5 |  |
| Fund>Design | 28 | 5,4 |  |
| Filiation>Mentorship | 50 | 5,3 |  |
| Mentorship:aprendiz>Filiation | 83 | 4,8 |  |
| Fund>coworking | 28 | 4,4 |  |
| Marriage>Employement | 69 | 4,3 |  |
| Mentorship:aprendiz>Professional | 48 | 4,1 |  |
| Marriage>coworking | 32 | 4,1 |  |
| Creation>Filiation | 44 | 4,0 |  |
| Exposition>Employement | 210 | 3,9 |  |
| Marriage>Marriage | 66 | 3,1 |  |
| Creation>Professional | 21 | 3,1 |  |
| Filiation>Wedding | 2909 | 3,1 |  |
| Design>Marriage | 30 | 3,1 |  |
| Filiation>Event | 537 | 2,9 |  |
| Event>Mentorship | 235 | 2,8 |  |
| Creation>Fund | 15 | 2,7 |  |
| Event>Friendship | 331 | 2,6 |  |
| Exposition>Wedding | 4694 | 2,4 |  |
| Marriage>Fund | 26 | 2,2 |  |
| Marriage>Filiation | 50 | 2,1 |  |
| Filiation>Employement | 38 | 2,0 |  |
| Exposition>Marriage | 158 | 2,0 |  |
| Filiation>Marriage | 46 | 2,0 |  |
| Filiation>Creation | 15 | 1,9 |  |
| Design>Professional | 13 | 1,9 |  |
| Design>Filiation | 20 | 1,9 |  |
| Filiation>coworking | 15 | 1,7 |  |
| Wedding>Creation | 565 | 1,7 |  |
| Fund>Marriage | 21 | 1,6 |  |
| Wedding>Paint | 183 | 1,5 |  |
| Exposition>Professional | 71 | 1,3 |  |
| Fund>Wedding | 394 | 1,2 |  |
| Design>Fund | 7 | 1,2 |  |
| Exposition>Filiation | 88 | 1,1 |  |
| Event>coworking | 77 | 1,1 |  |
| Wedding>Exposition | 2865 | 1,1 |  |
| Marriage>Professional | 15 | 1,1 |  |
| Fund>Filiation | 12 | 0,8 |  |
| Wedding>Design | 70 | 0,6 |  |
| Filiation>Filiation | 13 | 0,5 |  |
| Friendship>Work | 12 | 0,5 |  |
| Wedding>Friendship | 137 | 0,5 |  |
| Marriage>Work | 10 | 0,4 |  |
| Event>Employement | 48 | 0,4 |  |
| Wedding>Mentorship | 73 | 0,4 |  |
| Wedding>Wedding | 4786 | 0,4 |  |
| Filiation>Fund | 4 | 0,4 |  |
| Event>Marriage | 42 | 0,3 |  |
| Wedding>Event | 618 | 0,3 |  |
| Filiation>Professional | 4 | 0,3 |  |
| Event>Wedding | 1195 | 0,3 |  |
| Wedding>Employement | 50 | 0,2 |  |
| Event>Filiation | 33 | 0,2 |  |
| Filiation>Work | 4 | 0,2 |  |
| Wedding>coworking | 21 | 0,2 |  |
| Wedding>Marriage | 46 | 0,1 |  |
| Wedding>Fund | 21 | 0,1 |  |
| Wedding>Filiation | 36 | 0,1 |  |
| Wedding>Professional | 12 | 0,0 |  |
| Wedding>Work | 8 | 0,0 |  |

### Pares temporales

En qué parte de sus caminos falta alguna fecha (y se usa transferenciaSinFecha).

| Par | Caminos | Sin alguna fecha |  |
|---|---|---|---|
| Employement>Employement | 46647 | 0,0 % |  |
| Mentorship>Creation | 9366 | 17,6 % |  |
| Mentorship>Mentorship | 5092 | 15,4 % |  |
| Friendship>Marriage | 517 | 48,9 % |  |

### Relaciones «via»

Qué relación de la base de datos une cada extremo con su intermediario. Las de relacionesLugar (OCURRED_AT) marcan el lugar del evento.

| Relación | Veces |  |
|---|---|---|
| PARTICIPATES_IN | 272928 |  |
| IS_EXPOSED | 76807 |  |
| OCURRED_AT | 22357 |  |
| PRODUCED | 18886 |  |
| HAS_ROLE_IN | 13917 |  |
| CREATE | 199 |  |

### Intermediarios grandes



| Tipo | Qué pasa con ellos | Cuántos |  |
|---|---|---|---|
| Exposition | no dibujables (más de maxParticipantesIntermediario, en lo cargado) | 449 |  |
| Wedding | no dibujables (más de maxParticipantesIntermediario, en lo cargado) | 321 |  |
| Event | no dibujables (más de maxParticipantesIntermediario, en lo cargado) | 129 |  |
| Exposition | ignorados (más de maxParticipantesEvidencia, en toda la base de datos) | 3 | ⚠ |

### Eventos

Por cada tipo de tiposCoincidencia, en lo cargado. «En el tope»: sus coincidencias entre personas valen topeCoincidencia; «bajan»: tienen tantas personas registradas que valen menos. «Juntados»: los que el servidor ha unido por estar registrados varias veces.

| Tipo | Eventos | Personas registradas (mín / mediana / máx) | En el tope | Bajan | Sin lugar | Sin día | Juntados | Juntados en toda la BD |  |
|---|---|---|---|---|---|---|---|---|---|
| Exposition | 1980 | 1 / 3 / 253 | 1834 | 146 | 0 | 1919 | 61 | 61 |  |
| Wedding | 522 | 4 / 12 / 22 | 201 | 321 | 522 | 522 | 0 | 0 |  |
| Event | 300 | 3 / 9 / 14 | 193 | 107 | 0 | 287 | 13 | 13 |  |
| Work | 141 | 1 / 1 / 1 | 141 | 0 | 0 | 135 | 6 | 6 |  |

### Etiquetas de entidad

Con clase: la etiqueta o un padre suyo está en etiquetasEntidad. Con factor: está en factorEntidad.

| Etiqueta | Entidades | Con clase | Con factor |  |
|---|---|---|---|---|
| HeritageItem | 19446 | sí | sí |  |
| Person | 3476 | sí | sí |  |
| Creator | 2000 | sí | sí |  |
| Painter | 1394 | sí | sí |  |
| Designer | 314 | sí | sí |  |
| Organization | 143 | sí | sí |  |

### Credibilidad: de dónde sale

De 202547 relaciones. Una puede tenerla a la vez en el intermediario y en las participaciones: entonces se multiplican (E8).

| Dónde | Relaciones |  |
|---|---|---|
| En el intermediario (o en la relación directa) | 0 |  |
| En sus fuentes (ExternalSource, la mayor) | 0 |  |
| En alguna participación | 0 |  |
| Sin ninguna (se usa credibilidadPorDefecto) | 202547 | ⚠ |

### Credibilidad: propiedades encontradas y valores no válidos

Las propiedades de credibilidad.propiedades (servidor/configuracion.json) que se han leído. Los valores resaltados no se entienden (ni número ni texto de valoresTexto): cuentan como sin credibilidad.

| Qué | Veces |  |
|---|---|---|

### Credibilidad por tipo de relación

κ de cada relación (el producto de la del intermediario y las participaciones) y su histograma en 10 tramos.

| Tipo | Relaciones | Con credibilidad | Media de κ | 0,0–0,1 | 0,1–0,2 | 0,2–0,3 | 0,3–0,4 | 0,4–0,5 | 0,5–0,6 | 0,6–0,7 | 0,7–0,8 | 0,8–0,9 | 0,9–1,0 |  |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Exposition | 134014 | 0 | – | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |
| Wedding | 27662 | 0 | – | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |
| Paint | 12648 | 0 | – | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |
| Event | 12256 | 0 | – | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |
| Design | 3541 | 0 | – | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |
| Creation | 3511 | 0 | – | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |
| Friendship | 2736 | 0 | – | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |
| Mentorship | 2215 | 0 | – | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |
| Employement | 1503 | 0 | – | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |
| Marriage | 686 | 0 | – | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |
| coworking | 557 | 0 | – | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |
| Professional | 384 | 0 | – | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |
| Filiation | 375 | 0 | – | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |
| Fund | 318 | 0 | – | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |
| Work | 141 | 0 | – | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |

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
