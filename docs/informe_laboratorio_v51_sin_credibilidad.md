# Informe del laboratorio de relevancia

- Fecha: 2/12/2026, 22:17:33
- Datos: simuladaGrande (puerto 8001), con credibilidad simulada y registros falsos; maxParticipantesIntermediario 10, maxParticipantesEvidencia 200; usarCredibilidad false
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
| ✘ | P20 | Lo poco creíble cuenta según su credibilidad | κ = 1 / 0,6 / 0,3 → Joaquín 0.950 / 0.950 / 0.950 · Paseo 0.532 / 0.532 / 0.532 · opacidad de Joaquín con κ 0,3: 1.000 |
| ✘ | P21 | Un rumor no se vuelve seguro por otra relación segura | amistad 0.500 · amistad + mentoría κ 0,3 0.975 · amistad + mentoría segura 0.975 |
| ✔ | P22 | Subir una credibilidad o añadir un dato dudoso no baja a nadie | 3300 valores comparados, ninguno baja |
| ✔ | P23 | Un evento duplicado usa la mayor credibilidad | registro de 0,8 solo 0.140 · con otro de 0,4 0.140 (en otro orden 0.140) |

## Medición

| Medida | Hay | Entran | % | S mediana | S máxima | Esperado |  |
|---|---|---|---|---|---|---|---|
| Maestros dentro | 324 | 324 | 100,0 % | 0,955 | 1,000 | ≥ 95 % | ✔ |
| Alumnos dentro | 649 | 563 | 86,7 % | 0,643 | 0,992 | ≥ 90 % | ✘ |
| Obras propias dentro | 8540 | 4394 | 51,5 % | 1,000 | 1,000 |  |  |
| Obras del maestro de su época | 14653 | 2319 | 15,8 % | 0,216 | 0,799 | S mediana mayor que la de las muy posteriores | ✔ |
| Obras del maestro muy posteriores | 8720 | 21 | 0,2 % | 0,063 | 0,448 |  |  |
| Obras del maestro sin fecha | 2921 | 519 | 17,8 % | 0,211 | 0,704 |  |  |
| Obras de amigos | 41062 | 34 | 0,1 % | 0,049 | 0,799 | ≤ 1 % | ✔ |
| Cónyuges no artistas de amigos | 937 | 0 | 0,0 % | 0,033 | 0,132 | ≤ 0 % | ✔ |
| Compañeros solo por una organización grande | 110339 | 2 | 0,0 % | 0,032 | 0,303 | ≤ 1 % | ✔ |
| Obras coexpuestas de otros autores | 12612 | 71 | 0,6 % | 0,058 | 0,581 |  |  |
| Personas solo por coincidencias | 31118 | 2037 | 6,5 % | 0,091 | 0,970 |  |  |
| Maestros ciertos dentro | 206 | 206 | 100,0 % | 0,958 | 1,000 |  |  |
| Alumnos ciertos dentro | 297 | 287 | 96,6 % | 0,679 | 0,899 |  |  |
| Amigos artistas ciertos dentro | 937 | 920 | 98,2 % | 0,525 | 1,000 |  |  |
| Maestros FALSOS dentro | 118 | 118 | 100,0 % | 0,953 | 1,000 |  |  |
| Obras de maestros falsos dentro | 6994 | 781 | 11,2 % | 0,211 | 0,799 |  |  |
| Amigos FALSOS dentro | 1525 | 1514 | 99,3 % | 0,507 | 1,000 |  |  |
| Atribuciones FALSAS dentro | 1131 | 883 | 78,1 % | 1,000 | 1,000 |  |  |
| De los maestros que entran, los ciertos | 324 | 206 | 63,6 % | – | – |  |  |
| De los amigos que entran, los ciertos | 2434 | 920 | 37,8 % | – | – |  |  |

| Tamaño |  |
|---|---|
| Centrales medidas | 325 |
| Directos (mediana / p95 / máximo) | 24 / 145 / 1000 |
| Candidatos (mediana / p95 / máximo) | 2151 / 4531 / 6390 |
| Nodos dibujados, sin la central (mediana / p95 / máximo) | 48 / 149 / 149 |
| Tiempo de cálculo en ms (mediana / p95 / máximo) | 18,9 / 63,3 / 121,1 |
| Centrales que llenan el máximo | 25 de 325 |
| Centrales con el corte en un empate | 54 de 325 |
| Centrales sin ningún nodo | 0 de 325 |
| Centrales con menos de 3 nodos | 0 de 325 |
| K (credibilidad de lo que lo une) de lo dibujado: mediana / mínimo | 1,00 / 1,00 |
| Nodos dudosos dibujados (K < 0,5) | 0 de 18981 (0,0 %) |

| Clase | % de lo dibujado |
|---|---|
| PERSONA | 45,8 % |
| OBRA_DE_ARTE | 41,9 % |
| ORGANIZACION | 12,2 % |

| Origen | % de lo dibujado |
|---|---|
| DECLARADA | 54,5 % |
| DEDUCIDA | 45,1 % |
| COINCIDENCIAS | 0,4 % |

### Por qué entran

#### Maestros dentro (324): las 20 de más S

| Central | Entra | Clase | S | R | C | K | Origen | Padres | Por qué |
|---|---|---|---|---|---|---|---|---|---|
| C1515 | C0147 | PERSONA | 1,000 | 1,000 | 1,000 | 1,00 | DECLARADA | TA12, H07557, C0039, C0525, C0007 | Creación, Mentoría (su maestro) |
| C0002 | C0001 | PERSONA | 1,000 | 1,000 | 1,000 | 1,00 | DECLARADA | C0158, H01286, H01921, H02898, H03056, y 19 más | Mentoría (su maestro) · 1 exposición juntos |
| C0169 | C0021 | PERSONA | 0,985 | 0,985 | 1,000 | 1,00 | DECLARADA | TA37, C1856, C0176, MU15, MU17, y 4 más | Mentoría (su maestro) · 2 exposiciones juntos |
| C0308 | C0004 | PERSONA | 0,985 | 0,985 | 1,000 | 1,00 | DECLARADA | TA39, C0523, H16083, H19806, GA40, y 5 más | Mentoría (su maestro) · 1 exposición juntos |
| C0446 | C0003 | PERSONA | 0,985 | 0,985 | 1,000 | 1,00 | DECLARADA | TA23, MU18, C1603, C0141 | Mentoría (su maestro) |
| C0003 | C0152 | PERSONA | 0,984 | 0,984 | 1,000 | 1,00 | DECLARADA | TA30, C1912, C0548, MU03, MU19, y 25 más | Mentoría (su maestro) · 1 exposición juntos |
| C0621 | C1180 | PERSONA | 0,984 | 0,984 | 1,000 | 1,00 | DECLARADA | TA03 | Mentoría (su maestro), Amistad |
| C0659 | C0020 | PERSONA | 0,984 | 0,984 | 1,000 | 1,00 | DECLARADA | TA19, C0565, MU13, C0001 | Mentoría (su maestro) |
| C0335 | C0001 | PERSONA | 0,984 | 0,984 | 1,000 | 1,00 | DECLARADA | C0054, C1253, H03031, MU14, GA04, y 2 más | Mentoría (su maestro) |
| C1077 | C0108 | PERSONA | 0,983 | 0,983 | 1,000 | 1,00 | DECLARADA | TA14, MU03 | Mentoría (su maestro) |
| C1918 | C0051 | PERSONA | 0,982 | 0,982 | 1,000 | 1,00 | DECLARADA | C1395, C0775, MU24, C0844 | Mentoría (su maestro) |
| C0020 | C0003 | PERSONA | 0,980 | 0,980 | 1,000 | 1,00 | DECLARADA | C0368, C1426, C0326, C0090, C0437, y 3 más | Mentoría (su maestro) |
| C0393 | C0003 | PERSONA | 0,979 | 0,979 | 1,000 | 1,00 | DECLARADA | TA23, C1500, C1513, MU18, C1450 | Mentoría (su maestro) |
| C0732 | C0001 | PERSONA | 0,977 | 0,977 | 1,000 | 1,00 | DECLARADA | C0225, C1662, C0485, C0347, GA22, y 3 más | Mentoría (su maestro) |
| C0098 | C0655 | PERSONA | 0,977 | 0,977 | 1,000 | 1,00 | DECLARADA | TA21, TA24, MU19, C0177, H16439, y 4 más | Mentoría (su maestro) · 1 exposición juntos |
| C1792 | C0054 | PERSONA | 0,974 | 0,974 | 1,000 | 1,00 | DECLARADA | TA31, CI02, C1224 | Mentoría (su maestro) · 1 evento juntos |
| C1296 | C0012 | PERSONA | 0,973 | 0,973 | 1,000 | 1,00 | DECLARADA | TA39, C0045, GA33, CI08 | Mentoría (su maestro) |
| C0007 | C0052 | PERSONA | 0,973 | 0,973 | 1,000 | 1,00 | DECLARADA | TA15, MU06, CI04, C0017, CI17, y 13 más | Mentoría (su maestro) · 1 exposición juntos |
| C1835 | C1052 | PERSONA | 0,972 | 0,972 | 1,000 | 1,00 | DECLARADA | TA40, TA23, C1405 | Mentoría (su maestro) |
| C1919 | C0001 | PERSONA | 0,972 | 0,972 | 1,000 | 1,00 | DECLARADA | TA20, C0033, C0006, C0087, C0134, y 1 más | Mentoría (su maestro) |

#### Alumnos dentro (563): las 20 de más S

| Central | Entra | Clase | S | R | C | K | Origen | Padres | Por qué |
|---|---|---|---|---|---|---|---|---|---|
| C0001 | C0002 | PERSONA | 0,992 | 0,992 | 1,000 | 1,00 | DEDUCIDA | H01286, H01921, H02898, H03056, H04667, y 9 más | Creación de H01286 (Creación) · Creación de H01921 (Creación) · Creación de H02898 (Creación) · Creación de H03056 (Creación) · Creación de H04667 (Creación) · … · Coinciden en 1 exposición |
| C0021 | C0583 | PERSONA | 0,899 | 0,899 | 1,000 | 1,00 | DECLARADA | H00423, TA37, MU03, AC01, CI04, y 2 más | Mentoría (su aprendiz), Amistad |
| C0001 | C0180 | PERSONA | 0,880 | 0,880 | 1,000 | 1,00 | DEDUCIDA | C0340, H09459, C0012, C1944, C1969, y 1 más | Creación de C0340 (Colaboración) · Creación de H09459 (Creación) · Mentoría de C0012 (Creación) · Amistad de C1944 (su aprendiz) · Exposición de C1969 (su aprendiz) · … · Mentoría (su aprendiz) |
| C0003 | C0020 | PERSONA | 0,871 | 0,871 | 1,000 | 1,00 | DECLARADA | C0368, C1426, C0090, C0326, C1802, y 18 más | Mentoría (su aprendiz) |
| C0021 | C0169 | PERSONA | 0,868 | 0,868 | 1,000 | 1,00 | DECLARADA | C1856, TA37, C0176, MU15, MU17, y 10 más | Mentoría (su aprendiz) · 2 exposiciones juntos |
| C0001 | C0035 | PERSONA | 0,865 | 0,865 | 1,000 | 1,00 | DEDUCIDA | H06420, H17728, C0796, C1283, C0012, y 6 más | Creación de H06420 (Creación) · Creación de H17728 (Creación) · Amistad de C0796 (su aprendiz) · Exposición de C1283 (Creación) · Exposición de C0012 (Creación) · … · Mentoría (su aprendiz) |
| C0001 | C0339 | PERSONA | 0,855 | 0,855 | 1,000 | 1,00 | DEDUCIDA | H17030, TA20, H12005, MU15, C0088, y 5 más | Creación de H17030 (Creación) · Mentoría de TA20 (Mentoría) · Exposición de H12005 (Creación) · Exposición de MU15 (Exposición) · Exposición de C0088 (Creación) · … · Coinciden en 1 exposición |
| C0003 | C0442 | PERSONA | 0,852 | 0,852 | 1,000 | 1,00 | DECLARADA | H13100, C0055, C0219, C1087, C1280, y 4 más | Mentoría (su aprendiz) |
| C0732 | C1264 | PERSONA | 0,842 | 0,842 | 1,000 | 1,00 | DECLARADA | TA33, C0001 | Mentoría (su aprendiz), Amistad |
| C0003 | C0315 | PERSONA | 0,841 | 0,841 | 1,000 | 1,00 | DECLARADA | H14248, H02204, H11446, MU20, MU03, y 14 más | Mentoría (su aprendiz) · 1 exposición juntos |
| C1180 | C0621 | PERSONA | 0,838 | 0,838 | 1,000 | 1,00 | DECLARADA | TA03 | Mentoría (su aprendiz), Amistad |
| C0001 | C0102 | PERSONA | 0,830 | 0,830 | 1,000 | 1,00 | DECLARADA | TA20, C0025, C0543, C0054, C0390, y 4 más | Mentoría (su aprendiz) |
| C0004 | C0308 | PERSONA | 0,829 | 0,829 | 1,000 | 1,00 | DECLARADA | TA39, H11405, C0523, GA40, C0024, y 3 más | Mentoría (su aprendiz) · 1 exposición juntos |
| C0021 | C0964 | PERSONA | 0,821 | 0,821 | 1,000 | 1,00 | DECLARADA | TA37, C0003, C0930, MU15, H12491, y 7 más | Mentoría (su aprendiz) · 1 exposición juntos |
| C0018 | C0116 | PERSONA | 0,814 | 0,814 | 1,000 | 1,00 | DECLARADA | C0326, MU10, MU17, CI08, C1972, y 2 más | Mentoría (su aprendiz) · 1 exposición juntos |
| C0197 | C1181 | PERSONA | 0,809 | 0,809 | 1,000 | 1,00 | DECLARADA | H06347, GA25, CI02 | Mentoría (su aprendiz) · 1 exposición juntos |
| C0003 | C0446 | PERSONA | 0,809 | 0,809 | 1,000 | 1,00 | DECLARADA | TA23, MU18, C1173, C0223, C0390, y 2 más | Mentoría (su aprendiz) |
| C0152 | C0003 | PERSONA | 0,804 | 0,804 | 1,000 | 1,00 | DECLARADA | TA30, C0548, MU03, MU19, AC02, y 7 más | Mentoría (su aprendiz) · 1 exposición juntos |
| C0003 | C0069 | PERSONA | 0,802 | 0,802 | 1,000 | 1,00 | DECLARADA | C1460, C1961, MU19, C0150, CI01, y 6 más | Mentoría (su aprendiz) |
| C0001 | C1181 | PERSONA | 0,800 | 0,800 | 1,000 | 1,00 | DECLARADA | H21113, H16592, MU13 | Mentoría (su aprendiz) · 2 exposiciones juntos |

#### Alumnos dentro: los que se quedan fuera (86)

| Central | Fuera | S | K | Puesto en el orden | ¿La central llena el máximo? |
|---|---|---|---|---|---|
| C0001 | C0224 | 0,720 | 1,00 | 151 | sí |
| C0001 | C0796 | 0,720 | 1,00 | 150 | sí |
| C0001 | C1556 | 0,720 | 1,00 | 152 | sí |
| C0001 | C1761 | 0,720 | 1,00 | 153 | sí |
| C0001 | C1406 | 0,716 | 1,00 | 155 | sí |
| C0001 | C0553 | 0,713 | 1,00 | 157 | sí |
| C0001 | C0560 | 0,712 | 1,00 | 158 | sí |
| C0001 | C1989 | 0,701 | 1,00 | 161 | sí |
| C0001 | C0907 | 0,695 | 1,00 | 164 | sí |
| C0001 | C0958 | 0,692 | 1,00 | 165 | sí |
| C0001 | C0163 | 0,692 | 1,00 | 166 | sí |
| C0001 | C1729 | 0,692 | 1,00 | 167 | sí |
| C0001 | C0693 | 0,691 | 1,00 | 168 | sí |
| C0001 | C0137 | 0,686 | 1,00 | 170 | sí |
| C0001 | C0528 | 0,686 | 1,00 | 171 | sí |
| C0001 | C0335 | 0,686 | 1,00 | 172 | sí |
| C0001 | C0585 | 0,682 | 1,00 | 173 | sí |
| C0001 | C1653 | 0,682 | 1,00 | 174 | sí |
| C0001 | C0458 | 0,682 | 1,00 | 175 | sí |
| C0003 | C1280 | 0,675 | 1,00 | 150 | sí |

#### Obras propias dentro (4394): las 20 de más S

| Central | Entra | Clase | S | R | C | K | Origen | Padres | Por qué |
|---|---|---|---|---|---|---|---|---|---|
| C0001 | H00319 | OBRA_DE_ARTE | 1,000 | 1,000 | 1,000 | 1,00 | DECLARADA | MU25, C0188 | Creación · 1 exposición juntos |
| C0001 | H00811 | OBRA_DE_ARTE | 1,000 | 1,000 | 1,000 | 1,00 | DECLARADA | MU13 | Creación · 1 exposición juntos |
| C0001 | H02992 | OBRA_DE_ARTE | 1,000 | 1,000 | 1,000 | 1,00 | DECLARADA |  | Creación · 1 exposición juntos |
| C0001 | H04567 | OBRA_DE_ARTE | 1,000 | 1,000 | 1,000 | 1,00 | DECLARADA | GA05, C0211 | Creación · 1 exposición juntos |
| C0001 | H06333 | OBRA_DE_ARTE | 1,000 | 1,000 | 1,000 | 1,00 | DECLARADA |  | Creación · 1 exposición juntos |
| C0001 | H09605 | OBRA_DE_ARTE | 1,000 | 1,000 | 1,000 | 1,00 | DECLARADA | GA05, H00401 | Creación · 1 exposición juntos |
| C0001 | H10417 | OBRA_DE_ARTE | 1,000 | 1,000 | 1,000 | 1,00 | DECLARADA | H17444, GA05 | Creación · 1 exposición juntos |
| C0001 | H10486 | OBRA_DE_ARTE | 1,000 | 1,000 | 1,000 | 1,00 | DECLARADA | H12756, GA05 | Creación · 1 exposición juntos |
| C0001 | H12005 | OBRA_DE_ARTE | 1,000 | 1,000 | 1,000 | 1,00 | DECLARADA | MU15 | Creación · 1 exposición juntos |
| C0001 | H12404 | OBRA_DE_ARTE | 1,000 | 1,000 | 1,000 | 1,00 | DECLARADA | MU13 | Creación · 1 exposición juntos |
| C0001 | H12548 | OBRA_DE_ARTE | 1,000 | 1,000 | 1,000 | 1,00 | DECLARADA |  | Creación · 1 exposición juntos |
| C0001 | H12756 | OBRA_DE_ARTE | 1,000 | 1,000 | 1,000 | 1,00 | DECLARADA | H10486, GA05 | Creación · 1 exposición juntos |
| C0001 | H13226 | OBRA_DE_ARTE | 1,000 | 1,000 | 1,000 | 1,00 | DECLARADA | C0495 | Creación · 1 exposición juntos |
| C0001 | H14060 | OBRA_DE_ARTE | 1,000 | 1,000 | 1,000 | 1,00 | DECLARADA | MU13, C0392 | Creación · 1 exposición juntos |
| C0001 | H16166 | OBRA_DE_ARTE | 1,000 | 1,000 | 1,000 | 1,00 | DECLARADA | GA05 | Creación · 1 exposición juntos |
| C0001 | H16592 | OBRA_DE_ARTE | 1,000 | 1,000 | 1,000 | 1,00 | DECLARADA | MU13, C1181 | Creación · 1 exposición juntos |
| C0001 | H16810 | OBRA_DE_ARTE | 1,000 | 1,000 | 1,000 | 1,00 | DECLARADA | MU15 | Creación · 1 exposición juntos |
| C0001 | H17444 | OBRA_DE_ARTE | 1,000 | 1,000 | 1,000 | 1,00 | DECLARADA | H10417, GA05 | Creación · 1 exposición juntos |
| C0001 | H19092 | OBRA_DE_ARTE | 1,000 | 1,000 | 1,000 | 1,00 | DECLARADA | H21464, GA05 | Creación · 1 exposición juntos |
| C0001 | H20348 | OBRA_DE_ARTE | 1,000 | 1,000 | 1,000 | 1,00 | DECLARADA | GA05, C0211 | Creación · 1 exposición juntos |

#### Obras del maestro de su época (2319): las 20 de más S

| Central | Entra | Clase | S | R | C | K | Origen | Padres | Por qué |
|---|---|---|---|---|---|---|---|---|---|
| C0638 | H06745 | OBRA_DE_ARTE | 0,799 | 0,822 | 0,973 | 1,00 | DEDUCIDA | C0694, C0003, C1802 | Creación de C0694 (su maestro) · Creación de C0003 (su maestro) · Creación de C1802 (Amistad) |
| C0527 | H06913 | OBRA_DE_ARTE | 0,715 | 0,783 | 0,912 | 1,00 | DEDUCIDA | C0612, MU01, H03977, C0209 | Creación de C0612 (su maestro) · Exposición de MU01 (Exposición) · Exposición de H03977 (Creación) · Exposición de C0209 (Amistad) · Coinciden en 1 exposición |
| C0346 | H03601 | OBRA_DE_ARTE | 0,705 | 0,775 | 0,910 | 1,00 | DEDUCIDA | C0997, C0148 | Creación de C0997 (su maestro) · Creación de C0148 (Creación) |
| C0726 | H04876 | OBRA_DE_ARTE | 0,704 | 0,773 | 0,910 | 1,00 | DEDUCIDA | C0584, GA30 | Creación de C0584 (su maestro) · Exposición de GA30 (Exposición) |
| C1084 | H00615 | OBRA_DE_ARTE | 0,704 | 0,773 | 0,910 | 1,00 | DEDUCIDA | C0365, MU21 | Creación de C0365 (su maestro) · Exposición de MU21 (Exposición) |
| C0233 | H16055 | OBRA_DE_ARTE | 0,702 | 0,772 | 0,910 | 1,00 | DEDUCIDA | C0793, MU07 | Creación de C0793 (su maestro) · Exposición de MU07 (Exposición) |
| C0415 | H17747 | OBRA_DE_ARTE | 0,701 | 0,771 | 0,910 | 1,00 | DEDUCIDA | C0636, MU08 | Creación de C0636 (su maestro) · Exposición de MU08 (Exposición) |
| C0937 | H06591 | OBRA_DE_ARTE | 0,663 | 0,729 | 0,910 | 1,00 | DEDUCIDA | C0258, MU13 | Creación de C0258 (su maestro) · Exposición de MU13 (Exposición) |
| C0393 | H19117 | OBRA_DE_ARTE | 0,650 | 0,715 | 0,910 | 1,00 | DEDUCIDA | C0200, GA13 | Creación de C0200 (su maestro) · Exposición de GA13 (Exposición) |
| C1984 | H13464 | OBRA_DE_ARTE | 0,650 | 0,715 | 0,910 | 1,00 | DEDUCIDA | C0305, MU22 | Creación de C0305 (su maestro) · Exposición de MU22 (Exposición) |
| C0161 | H12302 | OBRA_DE_ARTE | 0,635 | 0,697 | 0,911 | 1,00 | DEDUCIDA | C0368, MU06, C0633 | Creación de C0368 (su maestro) · Exposición de MU06 (Exposición) · Exposición de C0633 (Amistad) |
| C1707 | H12302 | OBRA_DE_ARTE | 0,635 | 0,697 | 0,911 | 1,00 | DEDUCIDA | C0368, MU06, C0124 | Creación de C0368 (su maestro) · Exposición de MU06 (Exposición) · Exposición de C0124 (Amistad) |
| C1331 | H01607 | OBRA_DE_ARTE | 0,620 | 0,682 | 0,910 | 1,00 | DEDUCIDA | C0190, MU08 | Creación de C0190 (su maestro) · Exposición de MU08 (Exposición) |
| C0363 | H17048 | OBRA_DE_ARTE | 0,616 | 0,677 | 0,910 | 1,00 | DEDUCIDA | C0336, GA02 | Creación de C0336 (su maestro) · Exposición de GA02 (Exposición) |
| C0803 | H20332 | OBRA_DE_ARTE | 0,611 | 0,671 | 0,910 | 1,00 | DEDUCIDA | C0067, C0240 | Creación de C0067 (su maestro) · Creación de C0240 (su maestro) |
| C0974 | H01567 | OBRA_DE_ARTE | 0,594 | 0,649 | 0,916 | 1,00 | DEDUCIDA | C0223, MU18 | Creación de C0223 (su maestro) · Exposición de MU18 (Exposición) · Coinciden en 1 exposición |
| C0366 | H17693 | OBRA_DE_ARTE | 0,594 | 0,652 | 0,910 | 1,00 | DEDUCIDA | C0630, GA15 | Creación de C0630 (su maestro) · Exposición de GA15 (Exposición) |
| C0156 | H14486 | OBRA_DE_ARTE | 0,583 | 0,641 | 0,910 | 1,00 | DEDUCIDA | C0072, C0015 | Creación de C0072 (su maestro) · Creación de C0015 (Colaboración) |
| C1296 | H20899 | OBRA_DE_ARTE | 0,572 | 0,628 | 0,910 | 1,00 | DEDUCIDA | C0045, C0012 | Creación de C0045 (su maestro) · Creación de C0012 (su maestro) |
| C0169 | H02731 | OBRA_DE_ARTE | 0,566 | 0,618 | 0,916 | 1,00 | DEDUCIDA | C0081, MU09, C0938 | Creación de C0081 (su maestro) · Exposición de MU09 (Exposición) · Exposición de C0938 (Colaboración) · Coinciden en 1 exposición |

#### Obras del maestro muy posteriores (21): las 20 de más S

| Central | Entra | Clase | S | R | C | K | Origen | Padres | Por qué |
|---|---|---|---|---|---|---|---|---|---|
| C1881 | H02748 | OBRA_DE_ARTE | 0,448 | 0,492 | 0,910 | 1,00 | DEDUCIDA | C0179, C0105 | Creación de C0179 (Colaboración) · Creación de C0105 (su maestro) |
| C0349 | H01041 | OBRA_DE_ARTE | 0,436 | 0,470 | 0,926 | 1,00 | DEDUCIDA | C0069, H12963, H13771, GA28 | Creación de C0069 (su maestro) · Exposición de H12963 (Creación) · Exposición de H13771 (Creación) · Exposición de GA28 (Exposición) · Coinciden en 1 exposición |
| C0349 | H07565 | OBRA_DE_ARTE | 0,436 | 0,470 | 0,926 | 1,00 | DEDUCIDA | C0069, H12963, H13771, GA28 | Creación de C0069 (su maestro) · Exposición de H12963 (Creación) · Exposición de H13771 (Creación) · Exposición de GA28 (Exposición) · Coinciden en 1 exposición |
| C0446 | H11325 | OBRA_DE_ARTE | 0,406 | 0,446 | 0,910 | 1,00 | DEDUCIDA | C0003, C0014 | Creación de C0003 (su maestro) · Creación de C0014 (Creación) |
| C0346 | H09342 | OBRA_DE_ARTE | 0,385 | 0,419 | 0,918 | 1,00 | DEDUCIDA | C0889, GA23, C0019 | Creación de C0889 (su maestro) · Exposición de GA23 (Exposición) · Exposición de C0019 (su maestro) · Coinciden en 1 exposición |
| C1077 | H06113 | OBRA_DE_ARTE | 0,381 | 0,544 | 0,700 | 1,00 | DEDUCIDA | C0108 | Creación de C0108 (su maestro) |
| C1077 | H07281 | OBRA_DE_ARTE | 0,381 | 0,544 | 0,700 | 1,00 | DEDUCIDA | C0108 | Creación de C0108 (su maestro) |
| C1077 | H07341 | OBRA_DE_ARTE | 0,381 | 0,544 | 0,700 | 1,00 | DEDUCIDA | C0108 | Creación de C0108 (su maestro) |
| C1077 | H13398 | OBRA_DE_ARTE | 0,381 | 0,544 | 0,700 | 1,00 | DEDUCIDA | C0108 | Creación de C0108 (su maestro) |
| C1077 | H15070 | OBRA_DE_ARTE | 0,381 | 0,544 | 0,700 | 1,00 | DEDUCIDA | C0108 | Creación de C0108 (su maestro) |
| C1077 | H17426 | OBRA_DE_ARTE | 0,381 | 0,544 | 0,700 | 1,00 | DEDUCIDA | C0108 | Creación de C0108 (su maestro) |
| C1077 | H18772 | OBRA_DE_ARTE | 0,381 | 0,544 | 0,700 | 1,00 | DEDUCIDA | C0108 | Creación de C0108 (su maestro) |
| C1077 | H19177 | OBRA_DE_ARTE | 0,381 | 0,544 | 0,700 | 1,00 | DEDUCIDA | C0108 | Creación de C0108 (su maestro) |
| C1077 | H19140 | OBRA_DE_ARTE | 0,381 | 0,544 | 0,700 | 1,00 | DEDUCIDA | C0108 | Creación de C0108 (su maestro) |
| C1077 | H10344 | OBRA_DE_ARTE | 0,381 | 0,544 | 0,700 | 1,00 | DEDUCIDA | C0108 | Creación de C0108 (su maestro) |
| C1077 | H01425 | OBRA_DE_ARTE | 0,381 | 0,544 | 0,700 | 1,00 | DEDUCIDA | C0108 | Creación de C0108 (su maestro) |
| C1077 | H16940 | OBRA_DE_ARTE | 0,381 | 0,544 | 0,700 | 1,00 | DEDUCIDA | C0108 | Creación de C0108 (su maestro) |
| C1919 | H05151 | OBRA_DE_ARTE | 0,366 | 0,402 | 0,910 | 1,00 | DEDUCIDA | C0134, C0001 | Creación de C0134 (Colaboración) · Creación de C0001 (su maestro) |
| C0446 | H16239 | OBRA_DE_ARTE | 0,346 | 0,380 | 0,910 | 1,00 | DEDUCIDA | C0003, C0141 | Creación de C0003 (su maestro) · Creación de C0141 (Filiación) |
| C0446 | H15326 | OBRA_DE_ARTE | 0,310 | 0,341 | 0,910 | 1,00 | DEDUCIDA | C0003, C0011 | Creación de C0003 (su maestro) · Creación de C0011 (Amistad) |

#### Obras del maestro sin fecha (519): las 20 de más S

| Central | Entra | Clase | S | R | C | K | Origen | Padres | Por qué |
|---|---|---|---|---|---|---|---|---|---|
| C0096 | H16690 | OBRA_DE_ARTE | 0,693 | 0,712 | 0,973 | 1,00 | DEDUCIDA | C0316, MU17, MU13 | Creación de C0316 (su maestro) · Exposición de MU17 (Exposición) · Exposición de MU13 (Exposición) |
| C1806 | H03574 | OBRA_DE_ARTE | 0,663 | 0,728 | 0,910 | 1,00 | DEDUCIDA | C0638, MU08 | Creación de C0638 (su maestro) · Exposición de MU08 (Exposición) |
| C1984 | H15772 | OBRA_DE_ARTE | 0,650 | 0,715 | 0,910 | 1,00 | DEDUCIDA | C0305, MU22 | Creación de C0305 (su maestro) · Exposición de MU22 (Exposición) |
| C0096 | H01103 | OBRA_DE_ARTE | 0,634 | 0,696 | 0,910 | 1,00 | DEDUCIDA | C0497, MU13 | Creación de C0497 (su maestro) · Exposición de MU13 (Exposición) |
| C0719 | H20646 | OBRA_DE_ARTE | 0,590 | 0,648 | 0,911 | 1,00 | DEDUCIDA | C0150, MU08, H12519 | Creación de C0150 (su maestro) · Exposición de MU08 (Exposición) · Exposición de H12519 (Creación) · Coinciden en 1 exposición |
| C0469 | H21860 | OBRA_DE_ARTE | 0,552 | 0,606 | 0,910 | 1,00 | DEDUCIDA | C0201, MU03 | Creación de C0201 (su maestro) · Exposición de MU03 (Exposición) |
| C0621 | H04123 | OBRA_DE_ARTE | 0,549 | 0,784 | 0,700 | 1,00 | DEDUCIDA | C1180 | Creación de C1180 (su maestro, Amistad) |
| C0621 | H19809 | OBRA_DE_ARTE | 0,549 | 0,784 | 0,700 | 1,00 | DEDUCIDA | C1180 | Creación de C1180 (su maestro, Amistad) |
| C0814 | H01417 | OBRA_DE_ARTE | 0,534 | 0,761 | 0,702 | 1,00 | DEDUCIDA | C1473, C0009 | Creación de C1473 (su maestro) · Exposición de C0009 (su maestro) |
| C0590 | H08327 | OBRA_DE_ARTE | 0,534 | 0,760 | 0,702 | 1,00 | DEDUCIDA | C0869, C0403 | Creación de C0869 (su maestro) · Exposición de C0403 (Amistad) |
| C1383 | H09367 | OBRA_DE_ARTE | 0,534 | 0,762 | 0,700 | 1,00 | DEDUCIDA | C0738 | Creación de C0738 (su maestro) |
| C0348 | H16168 | OBRA_DE_ARTE | 0,533 | 0,762 | 0,700 | 1,00 | DEDUCIDA | C0635 | Creación de C0635 (su maestro) |
| C0974 | H12614 | OBRA_DE_ARTE | 0,532 | 0,760 | 0,700 | 1,00 | DEDUCIDA | C1883 | Creación de C1883 (su maestro) |
| C0590 | H01718 | OBRA_DE_ARTE | 0,532 | 0,760 | 0,700 | 1,00 | DEDUCIDA | C0869 | Creación de C0869 (su maestro) |
| C0590 | H10573 | OBRA_DE_ARTE | 0,532 | 0,760 | 0,700 | 1,00 | DEDUCIDA | C0869 | Creación de C0869 (su maestro) |
| C1147 | H12519 | OBRA_DE_ARTE | 0,532 | 0,760 | 0,700 | 1,00 | DEDUCIDA | C0719 | Creación de C0719 (su maestro) |
| C1147 | H12878 | OBRA_DE_ARTE | 0,532 | 0,760 | 0,700 | 1,00 | DEDUCIDA | C0719 | Creación de C0719 (su maestro) |
| C0335 | H00772 | OBRA_DE_ARTE | 0,532 | 0,760 | 0,700 | 1,00 | DEDUCIDA | C0267 | Creación de C0267 (su maestro) |
| C0530 | H08548 | OBRA_DE_ARTE | 0,532 | 0,760 | 0,700 | 1,00 | DEDUCIDA | C0684 | Creación de C0684 (su maestro) |
| C1266 | H07605 | OBRA_DE_ARTE | 0,532 | 0,760 | 0,700 | 1,00 | DEDUCIDA | C1039 | Creación de C1039 (su maestro) |

#### Obras de amigos (34): las 20 de más S

| Central | Entra | Clase | S | R | C | K | Origen | Padres | Por qué |
|---|---|---|---|---|---|---|---|---|---|
| C0638 | H06745 | OBRA_DE_ARTE | 0,799 | 0,822 | 0,973 | 1,00 | DEDUCIDA | C0694, C0003, C1802 | Creación de C0694 (su maestro) · Creación de C0003 (su maestro) · Creación de C1802 (Amistad) |
| C1213 | H20301 | OBRA_DE_ARTE | 0,509 | 0,559 | 0,910 | 1,00 | DEDUCIDA | C0903, C1916 | Creación de C0903 (Colaboración) · Creación de C1916 (Amistad) |
| C0197 | H07232 | OBRA_DE_ARTE | 0,509 | 0,559 | 0,910 | 1,00 | DEDUCIDA | C0783, C1737 | Creación de C0783 (Colaboración) · Creación de C1737 (Amistad) |
| C0400 | H09731 | OBRA_DE_ARTE | 0,484 | 0,532 | 0,910 | 1,00 | DEDUCIDA | C0838, C1492 | Creación de C0838 (Colaboración) · Creación de C1492 (Amistad) |
| C0773 | H12380 | OBRA_DE_ARTE | 0,482 | 0,529 | 0,910 | 1,00 | DEDUCIDA | C0868, C0003 | Creación de C0868 (Colaboración) · Creación de C0003 (Amistad) |
| C0296 | H12967 | OBRA_DE_ARTE | 0,482 | 0,529 | 0,910 | 1,00 | DEDUCIDA | C0073, C0020 | Creación de C0073 (su maestro) · Creación de C0020 (Amistad) |
| C1835 | H09080 | OBRA_DE_ARTE | 0,464 | 0,510 | 0,910 | 1,00 | DEDUCIDA | C0760, C0058 | Creación de C0760 (Colaboración) · Creación de C0058 (Amistad) |
| C0311 | H02641 | OBRA_DE_ARTE | 0,410 | 0,450 | 0,910 | 1,00 | DEDUCIDA | C0081, C1351 | Creación de C0081 (Colaboración) · Creación de C1351 (Amistad) |
| C1298 | H13788 | OBRA_DE_ARTE | 0,401 | 0,441 | 0,910 | 1,00 | DEDUCIDA | C0018, C0156 | Creación de C0018 (su maestro) · Creación de C0156 (Amistad) |
| C0511 | H18740 | OBRA_DE_ARTE | 0,391 | 0,559 | 0,700 | 1,00 | DEDUCIDA | C1202 | Creación de C1202 (Colaboración, Amistad) |
| C0511 | H05922 | OBRA_DE_ARTE | 0,391 | 0,559 | 0,700 | 1,00 | DEDUCIDA | C1202 | Creación de C1202 (Colaboración, Amistad) |
| C0511 | H19455 | OBRA_DE_ARTE | 0,391 | 0,559 | 0,700 | 1,00 | DEDUCIDA | C1202 | Creación de C1202 (Colaboración, Amistad) |
| C1712 | H12545 | OBRA_DE_ARTE | 0,391 | 0,559 | 0,700 | 1,00 | DEDUCIDA | C1029 | Creación de C1029 (Colaboración, Amistad) |
| C0346 | H01662 | OBRA_DE_ARTE | 0,389 | 0,427 | 0,910 | 1,00 | DEDUCIDA | C0019, C0023 | Creación de C0019 (su maestro) · Creación de C0023 (Amistad) |
| C1127 | H04630 | OBRA_DE_ARTE | 0,387 | 0,425 | 0,910 | 1,00 | DEDUCIDA | C0103, C0013 | Creación de C0103 (Colaboración) · Creación de C0013 (Amistad) |
| C0773 | H08978 | OBRA_DE_ARTE | 0,385 | 0,423 | 0,910 | 1,00 | DEDUCIDA | C0204, C0003 | Creación de C0204 (Colaboración) · Creación de C0003 (Amistad) |
| C1701 | H03866 | OBRA_DE_ARTE | 0,374 | 0,411 | 0,910 | 1,00 | DEDUCIDA | C0271, C0066 | Creación de C0271 (Colaboración) · Creación de C0066 (Amistad) |
| C0094 | H00232 | OBRA_DE_ARTE | 0,365 | 0,401 | 0,910 | 1,00 | DEDUCIDA | C1154, MU17 | Creación de C1154 (Creación, Amistad) · Exposición de MU17 (Exposición) |
| C0094 | H18606 | OBRA_DE_ARTE | 0,365 | 0,401 | 0,910 | 1,00 | DEDUCIDA | C1154, MU17 | Creación de C1154 (Creación, Amistad) · Exposición de MU17 (Exposición) |
| C0197 | H09194 | OBRA_DE_ARTE | 0,354 | 0,389 | 0,910 | 1,00 | DEDUCIDA | C0011, C0045 | Creación de C0011 (su maestro) · Creación de C0045 (Amistad) |

#### Compañeros solo por una organización grande (2)

| Central | Entra | Clase | S | R | C | K | Origen | Padres | Por qué |
|---|---|---|---|---|---|---|---|---|---|
| C1792 | C1231 | PERSONA | 0,303 | 0,433 | 0,700 | 1,00 | DEDUCIDA | TA31 | Mentoría de TA31 (Mentoría) |
| C1792 | C1055 | PERSONA | 0,303 | 0,433 | 0,700 | 1,00 | DEDUCIDA | TA31 | Mentoría de TA31 (Mentoría) |

#### Obras coexpuestas de otros autores (71): las 20 de más S

| Central | Entra | Clase | S | R | C | K | Origen | Padres | Por qué |
|---|---|---|---|---|---|---|---|---|---|
| C0416 | H02694 | OBRA_DE_ARTE | 0,581 | 0,633 | 0,918 | 1,00 | DEDUCIDA | C1093, H21941, MU25 | Creación de C1093 (Colaboración) · Exposición de H21941 (Creación) · Exposición de MU25 (Exposición) · Coinciden en 1 exposición |
| C0416 | H05261 | OBRA_DE_ARTE | 0,571 | 0,623 | 0,916 | 1,00 | DEDUCIDA | C1733, MU22, H21239 | Creación de C1733 (Colaboración) · Exposición de MU22 (Exposición) · Exposición de H21239 (Creación) · Coinciden en 1 exposición |
| C0383 | H18534 | OBRA_DE_ARTE | 0,542 | 0,588 | 0,920 | 1,00 | DEDUCIDA | C1532, MU07, H18172, C1398, C0038, y 1 más | Creación de C1532 (Colaboración) · Exposición de MU07 (Exposición) · Exposición de H18172 (Creación) · Exposición de C1398 (coinciden en 3 exposiciones) · Exposición de C0038 (coinciden en 3 exposiciones) · … · Coinciden en 1 exposición |
| C0531 | H21508 | OBRA_DE_ARTE | 0,513 | 0,554 | 0,926 | 1,00 | DEDUCIDA | C0680, H02734, H06005, GA25 | Creación de C0680 (Creación) · Exposición de H02734 (Creación) · Exposición de H06005 (Creación) · Exposición de GA25 (Exposición) · Coinciden en 1 exposición |
| C0093 | H04584 | OBRA_DE_ARTE | 0,511 | 0,557 | 0,918 | 1,00 | DEDUCIDA | C1907, MU17, H20761, C0272, C0023, y 1 más | Creación de C1907 (Colaboración) · Exposición de MU17 (Exposición) · Exposición de H20761 (Creación) · Exposición de C0272 (su aprendiz) · Exposición de C0023 (Amistad) · … · Coinciden en 1 exposición |
| C0308 | H12258 | OBRA_DE_ARTE | 0,504 | 0,552 | 0,913 | 1,00 | DEDUCIDA | C0730, MU10, H08923, C0759, C0024 | Creación de C0730 (Colaboración) · Exposición de MU10 (Exposición) · Exposición de H08923 (Creación) · Exposición de C0759 (Amistad) · Exposición de C0024 (Amistad) · … · Coinciden en 1 exposición |
| C0107 | H19923 | OBRA_DE_ARTE | 0,502 | 0,551 | 0,912 | 1,00 | DEDUCIDA | C1534, MU19, H06373, C0246 | Creación de C1534 (Colaboración) · Exposición de MU19 (Exposición) · Exposición de H06373 (Creación) · Exposición de C0246 (Amistad) · Coinciden en 1 exposición |
| C0411 | H01016 | OBRA_DE_ARTE | 0,499 | 0,547 | 0,911 | 1,00 | DEDUCIDA | C1606, MU04, H13715 | Creación de C1606 (Colaboración) · Exposición de MU04 (Exposición) · Exposición de H13715 (Creación) · Coinciden en 1 exposición |
| C1833 | H11524 | OBRA_DE_ARTE | 0,498 | 0,547 | 0,911 | 1,00 | DEDUCIDA | C1746, MU19 | Creación de C1746 (Colaboración) · Exposición de MU19 (Exposición) · Coinciden en 1 exposición |
| C0143 | H20898 | OBRA_DE_ARTE | 0,475 | 0,568 | 0,837 | 1,00 | DEDUCIDA | H06720, H16147, C0599, H07888, GA10, y 1 más | Exposición de H06720 (Creación) · Exposición de H16147 (Creación) · Creación de C0599 (coinciden en 4 eventos) · Exposición de H07888 (Creación) · Exposición de GA10 (Exposición) · … · Coinciden en 2 exposiciones |
| C0089 | H07505 | OBRA_DE_ARTE | 0,453 | 0,550 | 0,824 | 1,00 | DEDUCIDA | H05992, C0465, H13020, H15576, H17377, y 1 más | Exposición de H05992 (Creación) · Creación de C0465 (coinciden en 3 exposiciones) · Exposición de H13020 (Creación) · Exposición de H15576 (Creación) · Exposición de H17377 (Creación) · … · Coinciden en 2 exposiciones |
| C0061 | H21893 | OBRA_DE_ARTE | 0,452 | 0,483 | 0,934 | 1,00 | DEDUCIDA | H10210, H01913, H12831, GA19, MU03 | Exposición de H10210 (Creación) · Exposición de H01913 (Creación) · Exposición de H12831 (Creación) · Exposición de GA19 (Exposición) · Exposición de MU03 (Exposición) · … · Coinciden en 2 exposiciones |
| C0089 | H03072 | OBRA_DE_ARTE | 0,451 | 0,548 | 0,824 | 1,00 | DEDUCIDA | H05992, C0465, H13020, H15576, H17377, y 1 más | Exposición de H05992 (Creación) · Creación de C0465 (coinciden en 3 exposiciones) · Exposición de H13020 (Creación) · Exposición de H15576 (Creación) · Exposición de H17377 (Creación) · … · Coinciden en 2 exposiciones |
| C0420 | H12397 | OBRA_DE_ARTE | 0,440 | 0,475 | 0,926 | 1,00 | DEDUCIDA | C0297, H12711, H19994, GA14 | Creación de C0297 (Amistad) · Exposición de H12711 (Creación) · Exposición de H19994 (Creación) · Exposición de GA14 (Exposición) · Coinciden en 1 exposición |
| C0140 | H09114 | OBRA_DE_ARTE | 0,423 | 0,451 | 0,938 | 1,00 | DEDUCIDA | H05647, C1542, H17974, GA26, MU18 | Exposición de H05647 (Creación) · Creación de C1542 (coinciden en 3 eventos) · Exposición de H17974 (Creación) · Exposición de GA26 (Exposición) · Exposición de MU18 (Exposición) · … · Coinciden en 1 exposición |
| C0211 | H20348 | OBRA_DE_ARTE | 0,420 | 0,454 | 0,926 | 1,00 | DEDUCIDA | C0001, H10567, H16312, GA05 | Creación de C0001 (Creación) · Exposición de H10567 (Creación) · Exposición de H16312 (Creación) · Exposición de GA05 (Exposición) · Coinciden en 1 exposición |
| C1967 | H00690 | OBRA_DE_ARTE | 0,411 | 0,451 | 0,911 | 1,00 | DEDUCIDA | C0202, MU09 | Creación de C0202 (Colaboración) · Exposición de MU09 (Exposición) · Coinciden en 1 exposición |
| C0024 | H11646 | OBRA_DE_ARTE | 0,410 | 0,442 | 0,926 | 1,00 | DEDUCIDA | C0002, H04614, H07207, GA34 | Creación de C0002 (Creación) · Exposición de H04614 (Creación) · Exposición de H07207 (Creación) · Exposición de GA34 (Exposición) · Coinciden en 1 exposición |
| C1497 | H10906 | OBRA_DE_ARTE | 0,410 | 0,421 | 0,973 | 1,00 | DEDUCIDA | C0143, MU17, MU03 | Creación de C0143 (Colaboración) · Exposición de MU17 (Exposición) · Exposición de MU03 (Exposición) · Coinciden en 1 exposición |
| C0383 | H13124 | OBRA_DE_ARTE | 0,409 | 0,447 | 0,917 | 1,00 | DEDUCIDA | C1532, MU07, C0389, C0609, C0038 | Creación de C1532 (Colaboración) · Exposición de MU07 (Exposición) · Exposición de C0389 (coinciden en 3 exposiciones) · Exposición de C0609 (coinciden en 4 eventos) · Exposición de C0038 (coinciden en 3 exposiciones) · … · Coinciden en 1 exposición |

#### Personas solo por coincidencias (2037): las 20 de más S

| Central | Entra | Clase | S | R | C | K | Origen | Padres | Por qué |
|---|---|---|---|---|---|---|---|---|---|
| C0007 | C0001 | PERSONA | 0,970 | 0,970 | 1,000 | 1,00 | DEDUCIDA | H02168, H05643, C0543, C0035, C0185, y 12 más | Creación de H02168 (Creación) · Creación de H05643 (Creación) · Mentoría de C0543 (Creación) · Mentoría de C0035 (Creación) · Mentoría de C0185 (Creación) · … · Coinciden en 1 exposición |
| C0003 | C0018 | PERSONA | 0,933 | 0,933 | 1,000 | 1,00 | DEDUCIDA | H10992, H11512, H16178, C1056, C0116, y 40 más | Creación de H10992 (Creación) · Creación de H11512 (Creación) · Creación de H16178 (Creación) · Creación de C1056 (Creación) · Mentoría de C0116 (su aprendiz) · … · Coinciden en 1 evento |
| C0013 | C0001 | PERSONA | 0,920 | 0,920 | 1,000 | 1,00 | DEDUCIDA | H06986, C0135, C0137, C0907, C1944, y 15 más | Creación de H06986 (Creación) · Mentoría de C0135 (Creación) · Mentoría de C0137 (Creación) · Mentoría de C0907 (Creación) · Mentoría de C1944 (Amistad) · … · Coinciden en 3 exposiciones |
| C0001 | C0009 | PERSONA | 0,910 | 0,910 | 1,000 | 1,00 | DEDUCIDA | H05086, H12106, H20253, H20466, H21932, y 11 más | Creación de H05086 (Creación) · Creación de H12106 (Creación) · Creación de H20253 (Creación) · Creación de H20466 (Creación) · Creación de H21932 (Creación) · … · Coinciden en 1 exposición |
| C0009 | C0001 | PERSONA | 0,908 | 0,908 | 1,000 | 1,00 | DEDUCIDA | H20466, H05086, H12106, H20253, H21932, y 16 más | Creación de H20466 (Creación) · Creación de H05086 (Creación) · Creación de H12106 (Creación) · Creación de H20253 (Creación) · Creación de H21932 (Creación) · … · Coinciden en 1 exposición |
| C0002 | C0013 | PERSONA | 0,908 | 0,908 | 1,000 | 1,00 | COINCIDENCIAS | H08169, H15227, H17702, C0264, H04126, y 14 más | Coinciden en 5 eventos · además, a través de H08169 (Creación) |
| C0018 | C0003 | PERSONA | 0,906 | 0,906 | 1,000 | 1,00 | DEDUCIDA | H10992, H11512, H16178, C1056, C0116, y 18 más | Creación de H10992 (Creación) · Creación de H11512 (Creación) · Creación de H16178 (Creación) · Creación de C1056 (Creación) · Mentoría de C0116 (su aprendiz) · … · Coinciden en 1 evento |
| C0016 | C0001 | PERSONA | 0,896 | 0,896 | 1,000 | 1,00 | COINCIDENCIAS | H05657, H12796, H14243, H17025, MU25, y 16 más | Coinciden en 5 eventos · además, a través de H05657 (Creación) |
| C0016 | C0028 | PERSONA | 0,895 | 0,895 | 1,000 | 1,00 | DEDUCIDA | C0245, H15939, C1458, H00463, H13881, y 8 más | Creación de C0245 (su maestro) · Creación de H15939 (Creación) · Mentoría de C1458 (Amistad) · Exposición de H00463 (Creación) · Exposición de H13881 (Creación) · … · Coinciden en 1 exposición |
| C0032 | C0001 | PERSONA | 0,891 | 0,891 | 1,000 | 1,00 | DEDUCIDA | C0226, H15960, H21078, C0947, C1653, y 12 más | Creación de C0226 (Creación) · Creación de H15960 (Creación) · Creación de H21078 (Creación) · Mentoría de C0947 (su aprendiz) · Mentoría de C1653 (su aprendiz) · … · Coinciden en 1 exposición |
| C0013 | C0002 | PERSONA | 0,882 | 0,882 | 1,000 | 1,00 | COINCIDENCIAS | H08169, H15227, H17702, C0264, H11901, y 9 más | Coinciden en 5 eventos · además, a través de H08169 (Creación) |
| C0004 | C0027 | PERSONA | 0,879 | 0,880 | 1,000 | 1,00 | COINCIDENCIAS | C0032, H06308, C0033, C0646, H13059, y 5 más | Coinciden en 3 eventos · además, a través de C0032 (Mentoría (su aprendiz)) |
| C0007 | C0008 | PERSONA | 0,875 | 0,876 | 0,999 | 1,00 | DEDUCIDA | C0380, H02927, H06595, H21097, C1485, y 5 más | Creación de C0380 (Colaboración) · Creación de H02927 (Creación) · Creación de H06595 (Creación) · Creación de H21097 (Creación) · Creación de C1485 (Amistad) · … · Coinciden en 1 exposición |
| C0001 | C0016 | PERSONA | 0,868 | 0,869 | 0,999 | 1,00 | DEDUCIDA | H05657, H12796, H14243, H17025, MU25, y 10 más | Creación de H05657 (Creación) · Creación de H12796 (Creación) · Creación de H14243 (Creación) · Creación de H17025 (Creación) · Exposición de MU25 (Exposición) · … · Coinciden en 5 eventos |
| C0007 | C0024 | PERSONA | 0,854 | 0,854 | 1,000 | 1,00 | DEDUCIDA | C0052, H11613, C1807, C0380, C1630, y 12 más | Creación de C0052 (su maestro) · Creación de H11613 (Creación) · Colaboración de C1807 (Creación) · Amistad de C0380 (Colaboración) · Amistad de C1630 (Amistad) · … · Coinciden en 2 exposiciones |
| C0024 | C0007 | PERSONA | 0,853 | 0,853 | 1,000 | 1,00 | DEDUCIDA | C1807, H11613, C0052, C0380, C1630, y 12 más | Creación de C1807 (Colaboración) · Creación de H11613 (Creación) · Mentoría de C0052 (Creación, Amistad) · Colaboración de C0380 (Amistad) · Amistad de C1630 (Amistad) · … · Coinciden en 2 exposiciones |
| C0003 | C0034 | PERSONA | 0,833 | 0,833 | 1,000 | 1,00 | DEDUCIDA | TA23, H03112, C1965, C0548, MU15, y 18 más | Mentoría de TA23 (Mentoría) · Creación de H03112 (Creación) · Amistad de C1965 (Amistad) · Amistad de C0548 (Amistad) · Exposición de MU15 (Exposición) · … · Coinciden en 2 exposiciones |
| C0001 | C0032 | PERSONA | 0,833 | 0,834 | 0,998 | 1,00 | DEDUCIDA | C0226, H15960, H21078, C0058, C1386, y 12 más | Creación de C0226 (Creación) · Creación de H15960 (Creación) · Creación de H21078 (Creación) · Creación de C0058 (Creación) · Amistad de C1386 (Creación) · … · Coinciden en 1 exposición |
| C0003 | C0352 | PERSONA | 0,832 | 0,832 | 1,000 | 1,00 | DEDUCIDA | H05449, C0619, C0663, C0846, C0081, y 25 más | Creación de H05449 (Creación) · Mentoría de C0619 (su aprendiz) · Amistad de C0663 (Creación) · Amistad de C0846 (Creación) · Amistad de C0081 (Creación) · … · Coinciden en 2 exposiciones |
| C0001 | C0007 | PERSONA | 0,830 | 0,832 | 0,998 | 1,00 | DEDUCIDA | C0543, H02168, H05643, C0340, H09605, y 6 más | Creación de C0543 (su aprendiz) · Creación de H02168 (Creación) · Creación de H05643 (Creación) · Mentoría de C0340 (Colaboración) · Exposición de H09605 (Creación) · … · Coinciden en 1 exposición |

#### Maestros ciertos dentro (206): las 20 de más S

| Central | Entra | Clase | S | R | C | K | Origen | Padres | Por qué |
|---|---|---|---|---|---|---|---|---|---|
| C1515 | C0147 | PERSONA | 1,000 | 1,000 | 1,000 | 1,00 | DECLARADA | TA12, H07557, C0039, C0525, C0007 | Creación, Mentoría (su maestro) |
| C0169 | C0021 | PERSONA | 0,985 | 0,985 | 1,000 | 1,00 | DECLARADA | TA37, C1856, C0176, MU15, MU17, y 4 más | Mentoría (su maestro) · 2 exposiciones juntos |
| C0308 | C0004 | PERSONA | 0,985 | 0,985 | 1,000 | 1,00 | DECLARADA | TA39, C0523, H16083, H19806, GA40, y 5 más | Mentoría (su maestro) · 1 exposición juntos |
| C0446 | C0003 | PERSONA | 0,985 | 0,985 | 1,000 | 1,00 | DECLARADA | TA23, MU18, C1603, C0141 | Mentoría (su maestro) |
| C0003 | C0152 | PERSONA | 0,984 | 0,984 | 1,000 | 1,00 | DECLARADA | TA30, C1912, C0548, MU03, MU19, y 25 más | Mentoría (su maestro) · 1 exposición juntos |
| C0621 | C1180 | PERSONA | 0,984 | 0,984 | 1,000 | 1,00 | DECLARADA | TA03 | Mentoría (su maestro), Amistad |
| C0659 | C0020 | PERSONA | 0,984 | 0,984 | 1,000 | 1,00 | DECLARADA | TA19, C0565, MU13, C0001 | Mentoría (su maestro) |
| C0335 | C0001 | PERSONA | 0,984 | 0,984 | 1,000 | 1,00 | DECLARADA | C0054, C1253, H03031, MU14, GA04, y 2 más | Mentoría (su maestro) |
| C1077 | C0108 | PERSONA | 0,983 | 0,983 | 1,000 | 1,00 | DECLARADA | TA14, MU03 | Mentoría (su maestro) |
| C1918 | C0051 | PERSONA | 0,982 | 0,982 | 1,000 | 1,00 | DECLARADA | C1395, C0775, MU24, C0844 | Mentoría (su maestro) |
| C0393 | C0003 | PERSONA | 0,979 | 0,979 | 1,000 | 1,00 | DECLARADA | TA23, C1500, C1513, MU18, C1450 | Mentoría (su maestro) |
| C0732 | C0001 | PERSONA | 0,977 | 0,977 | 1,000 | 1,00 | DECLARADA | C0225, C1662, C0485, C0347, GA22, y 3 más | Mentoría (su maestro) |
| C0098 | C0655 | PERSONA | 0,977 | 0,977 | 1,000 | 1,00 | DECLARADA | TA21, TA24, MU19, C0177, H16439, y 4 más | Mentoría (su maestro) · 1 exposición juntos |
| C1792 | C0054 | PERSONA | 0,974 | 0,974 | 1,000 | 1,00 | DECLARADA | TA31, CI02, C1224 | Mentoría (su maestro) · 1 evento juntos |
| C1296 | C0012 | PERSONA | 0,973 | 0,973 | 1,000 | 1,00 | DECLARADA | TA39, C0045, GA33, CI08 | Mentoría (su maestro) |
| C0007 | C0052 | PERSONA | 0,973 | 0,973 | 1,000 | 1,00 | DECLARADA | TA15, MU06, CI04, C0017, CI17, y 13 más | Mentoría (su maestro) · 1 exposición juntos |
| C1835 | C1052 | PERSONA | 0,972 | 0,972 | 1,000 | 1,00 | DECLARADA | TA40, TA23, C1405 | Mentoría (su maestro) |
| C1919 | C0001 | PERSONA | 0,972 | 0,972 | 1,000 | 1,00 | DECLARADA | TA20, C0033, C0006, C0087, C0134, y 1 más | Mentoría (su maestro) |
| C1569 | C1549 | PERSONA | 0,972 | 0,972 | 1,000 | 1,00 | DECLARADA | TA36, C0821, MU03 | Mentoría (su maestro) |
| C0887 | C0352 | PERSONA | 0,972 | 0,972 | 1,000 | 1,00 | DECLARADA | TA35, C0644, C0386 | Mentoría (su maestro) |

#### Alumnos ciertos dentro (287): las 20 de más S

| Central | Entra | Clase | S | R | C | K | Origen | Padres | Por qué |
|---|---|---|---|---|---|---|---|---|---|
| C0021 | C0583 | PERSONA | 0,899 | 0,899 | 1,000 | 1,00 | DECLARADA | H00423, TA37, MU03, AC01, CI04, y 2 más | Mentoría (su aprendiz), Amistad |
| C0001 | C0180 | PERSONA | 0,880 | 0,880 | 1,000 | 1,00 | DEDUCIDA | C0340, H09459, C0012, C1944, C1969, y 1 más | Creación de C0340 (Colaboración) · Creación de H09459 (Creación) · Mentoría de C0012 (Creación) · Amistad de C1944 (su aprendiz) · Exposición de C1969 (su aprendiz) · … · Mentoría (su aprendiz) |
| C0021 | C0169 | PERSONA | 0,868 | 0,868 | 1,000 | 1,00 | DECLARADA | C1856, TA37, C0176, MU15, MU17, y 10 más | Mentoría (su aprendiz) · 2 exposiciones juntos |
| C0001 | C0339 | PERSONA | 0,855 | 0,855 | 1,000 | 1,00 | DEDUCIDA | H17030, TA20, H12005, MU15, C0088, y 5 más | Creación de H17030 (Creación) · Mentoría de TA20 (Mentoría) · Exposición de H12005 (Creación) · Exposición de MU15 (Exposición) · Exposición de C0088 (Creación) · … · Coinciden en 1 exposición |
| C0732 | C1264 | PERSONA | 0,842 | 0,842 | 1,000 | 1,00 | DECLARADA | TA33, C0001 | Mentoría (su aprendiz), Amistad |
| C1180 | C0621 | PERSONA | 0,838 | 0,838 | 1,000 | 1,00 | DECLARADA | TA03 | Mentoría (su aprendiz), Amistad |
| C0001 | C0102 | PERSONA | 0,830 | 0,830 | 1,000 | 1,00 | DECLARADA | TA20, C0025, C0543, C0054, C0390, y 4 más | Mentoría (su aprendiz) |
| C0004 | C0308 | PERSONA | 0,829 | 0,829 | 1,000 | 1,00 | DECLARADA | TA39, H11405, C0523, GA40, C0024, y 3 más | Mentoría (su aprendiz) · 1 exposición juntos |
| C0021 | C0964 | PERSONA | 0,821 | 0,821 | 1,000 | 1,00 | DECLARADA | TA37, C0003, C0930, MU15, H12491, y 7 más | Mentoría (su aprendiz) · 1 exposición juntos |
| C0197 | C1181 | PERSONA | 0,809 | 0,809 | 1,000 | 1,00 | DECLARADA | H06347, GA25, CI02 | Mentoría (su aprendiz) · 1 exposición juntos |
| C0003 | C0446 | PERSONA | 0,809 | 0,809 | 1,000 | 1,00 | DECLARADA | TA23, MU18, C1173, C0223, C0390, y 2 más | Mentoría (su aprendiz) |
| C0152 | C0003 | PERSONA | 0,804 | 0,804 | 1,000 | 1,00 | DECLARADA | TA30, C0548, MU03, MU19, AC02, y 7 más | Mentoría (su aprendiz) · 1 exposición juntos |
| C0003 | C1460 | PERSONA | 0,790 | 0,790 | 1,000 | 1,00 | DECLARADA | C0069, C1584, C0183 | Mentoría (su aprendiz) |
| C0003 | C0393 | PERSONA | 0,788 | 0,788 | 1,000 | 1,00 | DECLARADA | TA23, C1513, C1500, MU18, C0021, y 9 más | Mentoría (su aprendiz) |
| C0020 | C0659 | PERSONA | 0,787 | 0,787 | 1,000 | 1,00 | DECLARADA | TA19, MU13, C0216 | Mentoría (su aprendiz) |
| C0001 | C0485 | PERSONA | 0,777 | 0,777 | 1,000 | 1,00 | DEDUCIDA | TA20, H08933, C0392, C0025 | Mentoría de TA20 (Mentoría) · Creación de H08933 (Creación) · Amistad de C0392 (su aprendiz) · Exposición de C0025 (Creación) · Mentoría (su aprendiz) |
| C0001 | C0543 | PERSONA | 0,773 | 0,773 | 1,000 | 1,00 | DECLARADA | C0012, C0102 | Mentoría (su aprendiz) |
| C0001 | C0732 | PERSONA | 0,769 | 0,769 | 1,000 | 1,00 | DEDUCIDA | C0225, C0347, C1662, C0392 | Creación de C0225 (Creación) · Amistad de C0347 (Creación) · Amistad de C1662 (su aprendiz) · Exposición de C0392 (su aprendiz) · Mentoría (su aprendiz) |
| C0003 | C1842 | PERSONA | 0,764 | 0,764 | 1,000 | 1,00 | DECLARADA | TA23, C1166, MU03, C0331, C1417, y 4 más | Mentoría (su aprendiz) |
| C0011 | C0278 | PERSONA | 0,763 | 0,763 | 1,000 | 1,00 | DECLARADA | TA37, MU10, C0709, C0323, C0451, y 1 más | Mentoría (su aprendiz) |

#### Alumnos ciertos dentro: los que se quedan fuera (10)

| Central | Fuera | S | K | Puesto en el orden | ¿La central llena el máximo? |
|---|---|---|---|---|---|
| C0001 | C1406 | 0,716 | 1,00 | 155 | sí |
| C0001 | C1729 | 0,692 | 1,00 | 167 | sí |
| C0001 | C0693 | 0,691 | 1,00 | 168 | sí |
| C0001 | C0137 | 0,686 | 1,00 | 170 | sí |
| C0001 | C0335 | 0,686 | 1,00 | 172 | sí |
| C0001 | C0585 | 0,682 | 1,00 | 173 | sí |
| C0001 | C1653 | 0,682 | 1,00 | 174 | sí |
| C0001 | C1598 | 0,607 | 1,00 | 217 | sí |
| C0001 | C1510 | 0,600 | 1,00 | 235 | sí |
| C0001 | C1518 | 0,600 | 1,00 | 236 | sí |

#### Amigos artistas ciertos dentro (920): las 20 de más S

| Central | Entra | Clase | S | R | C | K | Origen | Padres | Por qué |
|---|---|---|---|---|---|---|---|---|---|
| C0003 | C0960 | PERSONA | 1,000 | 1,000 | 1,000 | 1,00 | DECLARADA | H03787, C0081, MU19, MU03, MU18, y 15 más | Creación, Amistad · 1 exposición juntos |
| C0003 | C1448 | PERSONA | 1,000 | 1,000 | 1,000 | 1,00 | DECLARADA | H14003, MU03, C0960, C0152, C0484 | Creación, Amistad · 1 boda juntos |
| C0006 | C0382 | PERSONA | 1,000 | 1,000 | 1,000 | 1,00 | DECLARADA | H10240, GA16, C0423 | Creación, Amistad |
| C0020 | C0077 | PERSONA | 1,000 | 1,000 | 1,000 | 1,00 | DECLARADA | C0096, H20522, MU17, CI20, C0090 | Creación, Amistad |
| C0094 | C1154 | PERSONA | 1,000 | 1,000 | 1,000 | 1,00 | DECLARADA | H08075, MU17 | Creación, Amistad |
| C0337 | C0625 | PERSONA | 1,000 | 1,000 | 1,000 | 1,00 | DECLARADA | H00482 | Creación, Amistad |
| C0014 | C0729 | PERSONA | 1,000 | 1,000 | 1,000 | 1,00 | DECLARADA | H00976, GA02, AC02 | Creación, Amistad |
| C0021 | C0583 | PERSONA | 0,899 | 0,899 | 1,000 | 1,00 | DECLARADA | H00423, TA37, MU03, AC01, CI04, y 2 más | Mentoría (su aprendiz), Amistad |
| C0057 | C1195 | PERSONA | 0,884 | 0,884 | 1,000 | 1,00 | DECLARADA | C1082, TA36, GA26, C0602, MU11, y 1 más | Fundación, Amistad |
| C0024 | C1315 | PERSONA | 0,849 | 0,849 | 1,000 | 1,00 | DECLARADA | H16685, C0052, GA19, H12347, MU10, y 8 más | Amistad · 2 exposiciones juntos |
| C0001 | C0084 | PERSONA | 0,843 | 0,843 | 1,000 | 1,00 | DEDUCIDA | C0039, C0025, C0054, C0012, C0033, y 2 más | Creación de C0039 (Colaboración) · Colaboración de C0025 (Creación) · Creación de C0054 (Creación) · Exposición de C0012 (Creación) · Exposición de C0033 (Creación) · … · Amistad |
| C0732 | C1264 | PERSONA | 0,842 | 0,842 | 1,000 | 1,00 | DECLARADA | TA33, C0001 | Mentoría (su aprendiz), Amistad |
| C0001 | C0040 | PERSONA | 0,834 | 0,834 | 1,000 | 1,00 | DEDUCIDA | H13262, C1386, C0347, MU25, C0390, y 5 más | Creación de H13262 (Creación) · Creación de C1386 (Creación) · Exposición de C0347 (Creación) · Exposición de MU25 (Exposición) · Exposición de C0390 (Creación) · … · Coinciden en 1 exposición |
| C0004 | C1197 | PERSONA | 0,816 | 0,816 | 1,000 | 1,00 | DECLARADA | C1531, C1927, C0354, MU08, AC02 | Amistad |
| C0018 | C0091 | PERSONA | 0,810 | 0,810 | 1,000 | 1,00 | DECLARADA | H13134, H07441, GA25, MU03, H06229, y 8 más | Amistad |
| C0021 | C0098 | PERSONA | 0,803 | 0,803 | 1,000 | 1,00 | DECLARADA | H18195, C0317, C1464, H16800, C1402, y 7 más | Amistad · 1 exposición juntos |
| C0090 | C0126 | PERSONA | 0,799 | 0,799 | 1,000 | 1,00 | DECLARADA | C0866, C0589, MU03, C0630, C0115, y 3 más | Amistad |
| C0098 | C0021 | PERSONA | 0,788 | 0,788 | 1,000 | 1,00 | DECLARADA | C1402, C0317, C1464, MU22, H12571, y 6 más | Amistad · 1 exposición juntos |
| C0057 | C0007 | PERSONA | 0,766 | 0,766 | 1,000 | 1,00 | DECLARADA | H03960, C0247, C1264, C0043, C0017, y 5 más | Amistad |
| C0089 | C0710 | PERSONA | 0,761 | 0,761 | 1,000 | 1,00 | DECLARADA | C1895, C0064, C0204, C0587, C0003 | Amistad, Matrimonio |

#### Maestros FALSOS dentro (118): las 20 de más S

| Central | Entra | Clase | S | R | C | K | Origen | Padres | Por qué |
|---|---|---|---|---|---|---|---|---|---|
| C0002 | C0001 | PERSONA | 1,000 | 1,000 | 1,000 | 1,00 | DECLARADA | C0158, H01286, H01921, H02898, H03056, y 19 más | Mentoría (su maestro) · 1 exposición juntos |
| C0020 | C0003 | PERSONA | 0,980 | 0,980 | 1,000 | 1,00 | DECLARADA | C0368, C1426, C0326, C0090, C0437, y 3 más | Mentoría (su maestro) |
| C0638 | C0003 | PERSONA | 0,971 | 0,971 | 1,000 | 1,00 | DECLARADA | C0619, C0150, C1802, C0089, AC02, y 2 más | Mentoría (su maestro) |
| C0004 | C0032 | PERSONA | 0,971 | 0,971 | 1,000 | 1,00 | DECLARADA | C0596, C0027, MU07, MU08, H13508, y 4 más | Mentoría (su maestro) · 1 exposición juntos |
| C0349 | C0069 | PERSONA | 0,971 | 0,971 | 1,000 | 1,00 | DECLARADA | H12963, H13771, GA28, MU07, C0451, y 1 más | Mentoría (su maestro) · 2 exposiciones juntos |
| C0847 | C0070 | PERSONA | 0,969 | 0,969 | 1,000 | 1,00 | DECLARADA | C0020, C0876, MU06, C1238, H18438, y 2 más | Mentoría (su maestro) · 1 exposición juntos |
| C0324 | C0003 | PERSONA | 0,968 | 0,968 | 1,000 | 1,00 | DECLARADA | C0810, C1017, MU03, C0263, C0609, y 2 más | Mentoría (su maestro) |
| C1161 | C0003 | PERSONA | 0,965 | 0,965 | 1,000 | 1,00 | DECLARADA | C0404, C0619, C0503, CI11, C0285, y 2 más | Mentoría (su maestro) |
| C0326 | C0003 | PERSONA | 0,964 | 0,964 | 1,000 | 1,00 | DECLARADA | C0116, C0020, CI01, C0018, C1256, y 1 más | Mentoría (su maestro) |
| C0032 | C0081 | PERSONA | 0,964 | 0,964 | 1,000 | 1,00 | DECLARADA | C0226 | Mentoría (su maestro) |
| C0335 | C0054 | PERSONA | 0,964 | 0,964 | 1,000 | 1,00 | DECLARADA | C0001, CI01 | Mentoría (su maestro) |
| C0030 | C0331 | PERSONA | 0,964 | 0,964 | 1,000 | 1,00 | DECLARADA | TA29, AC01 | Mentoría (su maestro) |
| C0020 | C0070 | PERSONA | 0,963 | 0,963 | 1,000 | 1,00 | DECLARADA | C0847, CI13, CI08, C0636, C1019 | Mentoría (su maestro) |
| C0404 | C0003 | PERSONA | 0,962 | 0,962 | 1,000 | 1,00 | DECLARADA | C1161, MU15, C1265, CI17, C0050, y 1 más | Mentoría (su maestro) |
| C0090 | C0483 | PERSONA | 0,961 | 0,961 | 1,000 | 1,00 | DECLARADA | C0019, MU17, C1607, C1336, C1576, y 3 más | Mentoría (su maestro) · 1 exposición juntos |
| C0093 | C0018 | PERSONA | 0,960 | 0,960 | 1,000 | 1,00 | DECLARADA | GA26, MU17, MU08, C1907, C0078, y 3 más | Mentoría (su maestro) · 1 exposición juntos |
| C0324 | C0609 | PERSONA | 0,960 | 0,960 | 1,000 | 1,00 | DECLARADA | TA03, MU03, C0263, C0003, C0974 | Mentoría (su maestro) |
| C0810 | C0003 | PERSONA | 0,960 | 0,960 | 1,000 | 1,00 | DECLARADA | C0324, C0195 | Mentoría (su maestro) |
| C0016 | C0171 | PERSONA | 0,959 | 0,959 | 1,000 | 1,00 | DECLARADA | C0494, C1432, CI01, AC03, C0245, y 1 más | Mentoría (su maestro) |
| C1266 | C0019 | PERSONA | 0,959 | 0,959 | 1,000 | 1,00 | DECLARADA | C0717, AC03, C0988 | Mentoría (su maestro) |

#### Obras de maestros falsos dentro (781): las 20 de más S

| Central | Entra | Clase | S | R | C | K | Origen | Padres | Por qué |
|---|---|---|---|---|---|---|---|---|---|
| C0638 | H06745 | OBRA_DE_ARTE | 0,799 | 0,822 | 0,973 | 1,00 | DEDUCIDA | C0694, C0003, C1802 | Creación de C0694 (su maestro) · Creación de C0003 (su maestro) · Creación de C1802 (Amistad) |
| C0415 | H17747 | OBRA_DE_ARTE | 0,701 | 0,771 | 0,910 | 1,00 | DEDUCIDA | C0636, MU08 | Creación de C0636 (su maestro) · Exposición de MU08 (Exposición) |
| C0346 | H06384 | OBRA_DE_ARTE | 0,548 | 0,602 | 0,910 | 1,00 | DEDUCIDA | C0149, C0148 | Creación de C0149 (su maestro) · Creación de C0148 (Creación) |
| C1837 | H00615 | OBRA_DE_ARTE | 0,540 | 0,761 | 0,709 | 1,00 | DEDUCIDA | C0365, C1827 | Creación de C0365 (su maestro) · Exposición de C1827 (Amistad) |
| C1497 | H04482 | OBRA_DE_ARTE | 0,536 | 0,762 | 0,704 | 1,00 | DEDUCIDA | C0771, C1056, C0694 | Creación de C0771 (su maestro) · Exposición de C1056 (Creación) · Exposición de C0694 (su maestro) |
| C1918 | H10765 | OBRA_DE_ARTE | 0,535 | 0,588 | 0,910 | 1,00 | DEDUCIDA | C0127, MU17 | Creación de C0127 (su maestro) · Exposición de MU17 (Exposición) |
| C1383 | H09522 | OBRA_DE_ARTE | 0,534 | 0,762 | 0,700 | 1,00 | DEDUCIDA | C0738 | Creación de C0738 (su maestro) |
| C0974 | H01391 | OBRA_DE_ARTE | 0,532 | 0,760 | 0,700 | 1,00 | DEDUCIDA | C1883 | Creación de C1883 (su maestro) |
| C0974 | H08097 | OBRA_DE_ARTE | 0,532 | 0,760 | 0,700 | 1,00 | DEDUCIDA | C1883 | Creación de C1883 (su maestro) |
| C0974 | H20933 | OBRA_DE_ARTE | 0,532 | 0,760 | 0,700 | 1,00 | DEDUCIDA | C1883 | Creación de C1883 (su maestro) |
| C0335 | H09197 | OBRA_DE_ARTE | 0,532 | 0,760 | 0,700 | 1,00 | DEDUCIDA | C0267 | Creación de C0267 (su maestro) |
| C0335 | H13876 | OBRA_DE_ARTE | 0,532 | 0,760 | 0,700 | 1,00 | DEDUCIDA | C0267 | Creación de C0267 (su maestro) |
| C0335 | H20725 | OBRA_DE_ARTE | 0,532 | 0,760 | 0,700 | 1,00 | DEDUCIDA | C0267 | Creación de C0267 (su maestro) |
| C0335 | H20978 | OBRA_DE_ARTE | 0,532 | 0,760 | 0,700 | 1,00 | DEDUCIDA | C0267 | Creación de C0267 (su maestro) |
| C0415 | H07144 | OBRA_DE_ARTE | 0,532 | 0,760 | 0,700 | 1,00 | DEDUCIDA | C0636 | Creación de C0636 (su maestro) |
| C0415 | H15670 | OBRA_DE_ARTE | 0,532 | 0,760 | 0,700 | 1,00 | DEDUCIDA | C0636 | Creación de C0636 (su maestro) |
| C0415 | H16596 | OBRA_DE_ARTE | 0,532 | 0,760 | 0,700 | 1,00 | DEDUCIDA | C0636 | Creación de C0636 (su maestro) |
| C0400 | H11638 | OBRA_DE_ARTE | 0,532 | 0,760 | 0,700 | 1,00 | DEDUCIDA | C1032 | Creación de C1032 (su maestro) |
| C0773 | H03006 | OBRA_DE_ARTE | 0,532 | 0,760 | 0,700 | 1,00 | DEDUCIDA | C0848 | Creación de C0848 (su maestro) |
| C0773 | H10332 | OBRA_DE_ARTE | 0,532 | 0,760 | 0,700 | 1,00 | DEDUCIDA | C0848 | Creación de C0848 (su maestro) |

#### Amigos FALSOS dentro (1514): las 20 de más S

| Central | Entra | Clase | S | R | C | K | Origen | Padres | Por qué |
|---|---|---|---|---|---|---|---|---|---|
| C0009 | C0181 | PERSONA | 1,000 | 1,000 | 1,000 | 1,00 | DECLARADA | H13297, C0056 | Creación, Amistad |
| C0024 | C0052 | PERSONA | 1,000 | 1,000 | 1,000 | 1,00 | DECLARADA | H06194, C1315, C0002, MU08, C0065, y 8 más | Creación, Amistad |
| C1712 | C1029 | PERSONA | 0,932 | 0,932 | 1,000 | 1,00 | DECLARADA | C0898 | Colaboración, Amistad |
| C0511 | C1202 | PERSONA | 0,926 | 0,926 | 1,000 | 1,00 | DECLARADA | CI05 | Colaboración, Amistad |
| C0003 | C0223 | PERSONA | 0,798 | 0,798 | 1,000 | 1,00 | DECLARADA | C0663, H09951, MU18, CI01, CI11, y 20 más | Amistad · 2 eventos juntos |
| C0001 | C0164 | PERSONA | 0,793 | 0,793 | 1,000 | 1,00 | DEDUCIDA | C1425, C0088, C0012, C0320, C0031 | Creación de C1425 (Colaboración) · Amistad de C0088 (Creación) · Evento de C0012 (Creación) · Exposición de C0320 (Creación) · Exposición de C0031 (Creación) · … · Amistad |
| C0032 | C0009 | PERSONA | 0,785 | 0,785 | 1,000 | 1,00 | DECLARADA | H02921, C0226, C0244, MU24, H14354, y 2 más | Amistad · 1 exposición juntos |
| C0029 | C0017 | PERSONA | 0,769 | 0,769 | 1,000 | 1,00 | DECLARADA | C1957, C0254, C0057, GA05, MU08, y 1 más | Amistad · 1 exposición juntos |
| C0887 | C0644 | PERSONA | 0,762 | 0,762 | 1,000 | 1,00 | DECLARADA | C0352, TA35, MU19, C1258, C1603 | Amistad · 1 exposición juntos |
| C0009 | C0032 | PERSONA | 0,755 | 0,755 | 1,000 | 1,00 | DECLARADA | H02921, C0226, MU24, C0005, C1460, y 5 más | Amistad · 1 exposición juntos |
| C0311 | C1886 | PERSONA | 0,727 | 0,727 | 1,000 | 1,00 | DECLARADA | C0455, C1201, C0483, MU23, C0230 | Amistad · 1 exposición juntos |
| C0090 | C0028 | PERSONA | 0,727 | 0,727 | 1,000 | 1,00 | DECLARADA | H20275, C1336, MU08, MU03, C1299, y 8 más | Amistad · 1 exposición juntos |
| C0152 | C0175 | PERSONA | 0,724 | 0,724 | 1,000 | 1,00 | DECLARADA | C0497, C1983, GA05, MU19, CI14, y 9 más | Amistad |
| C0003 | C0111 | PERSONA | 0,721 | 0,721 | 1,000 | 1,00 | DECLARADA | H12171, C0081, C0484, C1173, C1513, y 6 más | Amistad |
| C0004 | C0596 | PERSONA | 0,720 | 0,720 | 1,000 | 1,00 | DECLARADA | C0032, C1978 | Amistad |
| C0013 | C1148 | PERSONA | 0,714 | 0,714 | 1,000 | 1,00 | DECLARADA | C0264, C0487, MU14, MU08, C0133, y 1 más | Amistad · 1 exposición juntos |
| C0009 | C0720 | PERSONA | 0,713 | 0,713 | 1,000 | 1,00 | DECLARADA | H09267, H10694, GA24, C0309 | Amistad · 2 exposiciones juntos |
| C0145 | C0130 | PERSONA | 0,712 | 0,712 | 1,000 | 1,00 | DECLARADA | H14445, GA01, MU08, H02054, C0133, y 2 más | Amistad · 2 exposiciones juntos |
| C0326 | C0116 | PERSONA | 0,709 | 0,709 | 1,000 | 1,00 | DECLARADA | C0018, C0003, H07279, C1871, C1377 | Amistad |
| C0028 | C0090 | PERSONA | 0,703 | 0,703 | 1,000 | 1,00 | DECLARADA | H20275, MU08, MU03, C1256, C0533, y 4 más | Amistad · 1 exposición juntos |

#### Atribuciones FALSAS dentro (883): las 20 de más S

| Central | Entra | Clase | S | R | C | K | Origen | Padres | Por qué |
|---|---|---|---|---|---|---|---|---|---|
| C0001 | H01378 | OBRA_DE_ARTE | 1,000 | 1,000 | 1,000 | 1,00 | DECLARADA | C0211, H00075, C0495 | Creación · 1 exposición juntos |
| C0001 | H10281 | OBRA_DE_ARTE | 1,000 | 1,000 | 1,000 | 1,00 | DECLARADA | C0039 | Creación |
| C0001 | H13461 | OBRA_DE_ARTE | 1,000 | 1,000 | 1,000 | 1,00 | DECLARADA |  | Creación |
| C0001 | H05565 | OBRA_DE_ARTE | 1,000 | 1,000 | 1,000 | 1,00 | DECLARADA |  | Creación |
| C0001 | H09492 | OBRA_DE_ARTE | 1,000 | 1,000 | 1,000 | 1,00 | DECLARADA |  | Creación · 1 exposición juntos |
| C0001 | H10490 | OBRA_DE_ARTE | 1,000 | 1,000 | 1,000 | 1,00 | DECLARADA | C0012 | Creación |
| C0001 | H18753 | OBRA_DE_ARTE | 1,000 | 1,000 | 1,000 | 1,00 | DECLARADA |  | Creación |
| C0001 | H17116 | OBRA_DE_ARTE | 1,000 | 1,000 | 1,000 | 1,00 | DECLARADA |  | Creación |
| C0001 | H08065 | OBRA_DE_ARTE | 1,000 | 1,000 | 1,000 | 1,00 | DECLARADA | C0225, C0031, C0211 | Creación |
| C0001 | H20690 | OBRA_DE_ARTE | 1,000 | 1,000 | 1,000 | 1,00 | DECLARADA |  | Creación |
| C0001 | H06094 | OBRA_DE_ARTE | 1,000 | 1,000 | 1,000 | 1,00 | DECLARADA | H05873 | Creación |
| C0001 | H16928 | OBRA_DE_ARTE | 1,000 | 1,000 | 1,000 | 1,00 | DECLARADA |  | Creación |
| C0001 | H02808 | OBRA_DE_ARTE | 1,000 | 1,000 | 1,000 | 1,00 | DECLARADA |  | Creación |
| C0001 | H20466 | OBRA_DE_ARTE | 1,000 | 1,000 | 1,000 | 1,00 | DECLARADA |  | Creación |
| C0001 | H20277 | OBRA_DE_ARTE | 1,000 | 1,000 | 1,000 | 1,00 | DECLARADA |  | Creación |
| C0001 | H02331 | OBRA_DE_ARTE | 1,000 | 1,000 | 1,000 | 1,00 | DECLARADA |  | Creación |
| C0001 | H09297 | OBRA_DE_ARTE | 1,000 | 1,000 | 1,000 | 1,00 | DECLARADA |  | Creación |
| C0001 | H00075 | OBRA_DE_ARTE | 1,000 | 1,000 | 1,000 | 1,00 | DECLARADA | H01378, C0495 | Creación · 1 exposición juntos |
| C0001 | H00469 | OBRA_DE_ARTE | 1,000 | 1,000 | 1,000 | 1,00 | DECLARADA |  | Creación |
| C0001 | H02600 | OBRA_DE_ARTE | 1,000 | 1,000 | 1,000 | 1,00 | DECLARADA |  | Creación |


## Tipos y datos

### Tipos de relación

Los resaltados reciben pesoPorDefecto: habría que darles un peso en pesosRelevancia.

| Tipo | Relaciones | Peso | De dónde sale |  |
|---|---|---|---|---|
| Exhibition | 147237 | 0,70 | exacto |  |
| Wedding | 32728 | 0,20 | exacto |  |
| Creation | 25987 | 1,00 | exacto |  |
| Event | 13920 | 0,30 | exacto |  |
| Friendship | 7682 | 0,50 | exacto |  |
| Mentorship | 3243 | 0,95 | exacto |  |
| Marriage | 817 | 0,50 | exacto |  |
| Employement | 804 | 0,65 | exacto |  |
| Collaboration | 579 | 0,85 | exacto |  |
| Filiation | 454 | 0,45 | exacto |  |
| Professional | 398 | 0,60 | exacto |  |
| Founding | 331 | 0,85 | exacto |  |
| Influence | 57 | 0,80 | exacto |  |
| BussinessTransaction | 52 | 0,50 | exacto |  |
| Divorce | 19 | 0,20 | exacto |  |
| Engagement | 19 | 0,60 | heredado de Professional |  |
| Critique | 8 | 0,50 | exacto |  |
| REFERENCE | 5 | 0,40 | por defecto | ⚠ |
| Discovering | 3 | 0,60 | exacto |  |

### Roles sin equivalencia

Por tipo de relación, sin distinguir mayúsculas ni «/a». Solo importan en los tipos con pesos por rol o con claves con rol en la tabla T (Mentorship) y en los que heredan de ellos o les equivalen: los resaltados se añaden a rolesEquivalentes. Los demás no cambian nada.

| Tipo de relación | Roles (veces) | Importa |  |
|---|---|---|---|
| Exhibition | expositor (191917) | no |  |
| Wedding | invitado (55297), contrayente (10159) | no |  |
| Creation | autor (25182), coautor (1656) | no |  |
| Event | asistente (23474) | no |  |
| Friendship | amigo (15364) | no |  |
| Marriage | cónyuge (1634) | no |  |
| Collaboration | colaborador (1158) | no |  |
| Filiation | hijo (454), progenitor (454) | no |  |
| Employement | oficial (535), conservador (144), empleado (83), profesor (42) | no |  |
| Founding | fundador (463) | no |  |
| Professional | miembro (398) | no |  |
| Influence | influyente (39), influido (38), obra que influyó (37) | no |  |
| BussinessTransaction | vendedor (38), comprador (33), obra (33) | no |  |
| Divorce | cónyuge (38) | no |  |
| Engagement | artista (19), mecenas (19) | no |  |
| Critique | crítico (8) | no |  |
| Discovering | descubridor (3) | no |  |

### Pares de tipos con transferenciaPorDefecto

Primer tramo > segundo tramo, de más a menos relevancia movida en total (suma de sus aportaciones). Los primeros son los que habría que añadir a tablaTransferencia.

| Par | Caminos | Fuerza que mueven |  |
|---|---|---|---|
| Creation>Creation | 27945 | 4616,2 |  |
| Friendship>Exhibition | 233351 | 1415,5 |  |
| Event>Event | 92499 | 881,7 |  |
| Friendship>Mentorship | 7149 | 785,7 |  |
| Mentorship:maestro>Exhibition | 50961 | 556,2 |  |
| Creation>Friendship | 3867 | 551,6 |  |
| Creation>Mentorship | 2350 | 424,8 |  |
| Mentorship:maestro>Friendship | 3094 | 415,8 |  |
| Mentorship:aprendiz>Friendship | 4335 | 380,9 |  |
| Mentorship:aprendiz>Exhibition | 47680 | 368,4 |  |
| Mentorship>Employement | 2546 | 342,5 |  |
| Exhibition>Employement | 4235 | 277,7 |  |
| Event>Professional | 7340 | 264,1 |  |
| Collaboration>Exhibition | 24056 | 236,7 |  |
| Friendship>Event | 26459 | 235,1 |  |
| Collaboration>Friendship | 1812 | 223,1 |  |
| Friendship>Collaboration | 1590 | 203,6 |  |
| Employement>Mentorship | 2153 | 186,6 |  |
| Professional>Event | 8118 | 163,1 |  |
| Founding>Exhibition | 5905 | 133,0 |  |
| Collaboration>Mentorship | 667 | 125,0 |  |
| Creation>Event | 7629 | 117,8 |  |
| Mentorship:maestro>Event | 7839 | 110,0 |  |
| Creation>Collaboration | 398 | 101,9 |  |
| Professional>Professional | 1313 | 90,7 |  |
| Exhibition>Founding | 980 | 88,9 |  |
| Friendship>Wedding | 43662 | 86,7 |  |
| Mentorship:maestro>Collaboration | 347 | 84,4 |  |
| Event>Employement | 1943 | 82,7 |  |
| Employement>Event | 3894 | 79,2 |  |
| Founding>Creation | 461 | 78,3 |  |
| Event>Creation | 7768 | 62,5 |  |
| Exhibition>Friendship | 4539 | 61,7 |  |
| Mentorship:aprendiz>Event | 5235 | 59,1 |  |
| Friendship>Employement | 757 | 58,2 |  |
| Exhibition>Mentorship | 2819 | 53,3 |  |
| Mentorship:aprendiz>Collaboration | 337 | 51,9 |  |
| Friendship>Founding | 566 | 47,5 |  |
| Founding>Mentorship | 524 | 45,9 |  |
| Mentorship>Founding | 352 | 43,6 |  |
| Filiation>Creation | 417 | 41,8 |  |
| Collaboration>Event | 2757 | 41,1 |  |
| Friendship>Filiation | 787 | 38,5 |  |
| Marriage>Friendship | 483 | 33,7 |  |
| Friendship>Professional | 459 | 33,5 |  |
| Founding>Friendship | 347 | 32,4 |  |
| Marriage>Exhibition | 4817 | 31,1 |  |
| Creation>Wedding | 7193 | 30,2 |  |
| Creation>Employement | 190 | 30,1 |  |
| Event>Founding | 765 | 29,3 |  |
| Creation>Marriage | 239 | 27,0 |  |
| Collaboration>Collaboration | 118 | 25,6 |  |
| Mentorship:maestro>Marriage | 224 | 24,7 |  |
| Founding>Event | 1382 | 23,2 |  |
| Mentorship:aprendiz>Wedding | 9194 | 22,8 |  |
| Mentorship:maestro>Wedding | 5829 | 22,6 |  |
| Mentorship:maestro>Employement | 145 | 21,7 |  |
| Creation>Founding | 123 | 20,4 |  |
| Marriage>Mentorship | 182 | 20,0 |  |
| Mentorship:aprendiz>Marriage | 294 | 19,5 |  |
| Founding>Employement | 233 | 17,5 |  |
| Filiation>Exhibition | 3363 | 16,4 |  |
| Mentorship:aprendiz>Employement | 166 | 15,9 |  |
| Filiation>Friendship | 243 | 15,3 |  |
| Mentorship:maestro>Filiation | 141 | 14,7 |  |
| Creation>Filiation | 146 | 14,7 |  |
| Influence>Creation | 76 | 14,4 |  |
| Exhibition>Event | 8356 | 14,0 |  |
| Employement>Founding | 168 | 13,8 |  |
| Collaboration>Wedding | 3811 | 13,1 |  |
| Exhibition>Collaboration | 442 | 12,3 |  |
| Founding>Professional | 174 | 12,3 |  |
| Collaboration>Marriage | 121 | 11,3 |  |
| Creation>Professional | 77 | 11,2 |  |
| Mentorship:aprendiz>Founding | 110 | 11,0 |  |
| Mentorship:maestro>Founding | 66 | 10,8 |  |
| Mentorship:aprendiz>Professional | 119 | 10,5 |  |
| Founding>Founding | 131 | 9,7 |  |
| Mentorship:aprendiz>Filiation | 161 | 9,6 |  |
| Mentorship:maestro>Professional | 68 | 9,5 |  |
| Professional>Founding | 118 | 9,5 |  |
| Marriage>Wedding | 7858 | 9,4 |  |
| Collaboration>Employement | 68 | 9,0 |  |
| Marriage>Event | 1241 | 9,0 |  |
| Friendship>Influence | 81 | 8,7 |  |
| Event>Exhibition | 12940 | 8,5 |  |
| Filiation>Mentorship | 93 | 8,4 |  |
| Wedding>Creation | 1381 | 7,4 |  |
| Collaboration>Founding | 50 | 7,2 |  |
| Collaboration>Filiation | 79 | 6,5 |  |
| Event>Friendship | 832 | 6,4 |  |
| Influence>Exhibition | 532 | 6,2 |  |
| Influence>Friendship | 55 | 6,2 |  |
| Collaboration>Professional | 48 | 6,0 |  |
| Event>Mentorship | 653 | 5,8 |  |
| Filiation>Event | 738 | 4,7 |  |
| Marriage>Collaboration | 36 | 4,6 |  |
| Marriage>Marriage | 86 | 4,1 |  |
| Marriage>Employement | 69 | 3,8 |  |
| Filiation>Wedding | 3379 | 3,5 |  |
| Exhibition>Marriage | 294 | 3,4 |  |
| Founding>Collaboration | 21 | 3,3 |  |
| Exhibition>Wedding | 8463 | 3,0 |  |
| Influence>Mentorship | 15 | 2,9 |  |
| Filiation>Collaboration | 24 | 2,8 |  |
| Founding>Wedding | 944 | 2,5 |  |
| Mentorship:aprendiz>Influence | 17 | 2,2 |  |
| Filiation>Marriage | 48 | 2,1 |  |
| Marriage>Filiation | 47 | 2,0 |  |
| Wedding>Exhibition | 6016 | 1,9 |  |
| Wedding>Friendship | 493 | 1,9 |  |
| Friendship>Engagement | 35 | 1,9 |  |
| Friendship>BussinessTransaction | 40 | 1,8 |  |
| Exhibition>Filiation | 174 | 1,7 |  |
| Filiation>Employement | 30 | 1,5 |  |
| Founding>Marriage | 23 | 1,4 |  |
| Marriage>Founding | 17 | 1,4 |  |
| Event>Collaboration | 97 | 1,4 |  |
| Exhibition>Professional | 102 | 1,4 |  |
| Wedding>Mentorship | 222 | 1,3 |  |
| Collaboration>Influence | 7 | 1,2 |  |
| Creation>Influence | 6 | 1,1 |  |
| Marriage>Professional | 14 | 1,0 |  |
| Mentorship:maestro>Influence | 4 | 0,9 |  |
| Creation>BussinessTransaction | 12 | 0,9 |  |
| Filiation>Filiation | 20 | 0,8 |  |
| Influence>Collaboration | 4 | 0,8 |  |
| Creation>REFERENCE | 6 | 0,6 |  |
| Filiation>Professional | 9 | 0,6 |  |
| Founding>Filiation | 11 | 0,6 |  |
| Influence>Event | 31 | 0,6 |  |
| Wedding>Event | 1140 | 0,5 |  |
| Creation>Critique | 6 | 0,5 |  |
| Wedding>Wedding | 6016 | 0,4 |  |
| Influence>Wedding | 128 | 0,4 |  |
| Mentorship:aprendiz>BussinessTransaction | 8 | 0,4 |  |
| Influence>Influence | 4 | 0,4 |  |
| Divorce>Creation | 7 | 0,4 |  |
| Influence>Marriage | 4 | 0,4 |  |
| BussinessTransaction>BussinessTransaction | 12 | 0,4 |  |
| Founding>Engagement | 4 | 0,4 |  |
| Filiation>BussinessTransaction | 10 | 0,3 |  |
| BussinessTransaction>Exhibition | 17 | 0,3 |  |
| Wedding>Collaboration | 43 | 0,3 |  |
| BussinessTransaction>Event | 60 | 0,3 |  |
| Event>Marriage | 42 | 0,3 |  |
| Event>Wedding | 1264 | 0,3 |  |
| Filiation>Founding | 3 | 0,3 |  |
| Divorce>Friendship | 9 | 0,3 |  |
| Exhibition>Influence | 17 | 0,2 |  |
| Creation>Engagement | 2 | 0,2 |  |
| Mentorship:aprendiz>Engagement | 3 | 0,2 |  |
| Engagement>Engagement | 3 | 0,2 |  |
| Wedding>Marriage | 66 | 0,2 |  |
| Collaboration>Engagement | 2 | 0,2 |  |
| Event>Filiation | 33 | 0,2 |  |
| Wedding>Employement | 52 | 0,2 |  |
| Mentorship:maestro>BussinessTransaction | 2 | 0,2 |  |
| BussinessTransaction>Wedding | 167 | 0,2 |  |
| BussinessTransaction>Engagement | 3 | 0,2 |  |
| Collaboration>BussinessTransaction | 2 | 0,2 |  |
| Divorce>Exhibition | 15 | 0,1 |  |
| BussinessTransaction>Marriage | 3 | 0,1 |  |
| Marriage>Critique | 3 | 0,1 |  |
| Divorce>Event | 44 | 0,1 |  |
| BussinessTransaction>REFERENCE | 3 | 0,1 |  |
| Marriage>Discovering | 2 | 0,1 |  |
| Influence>Filiation | 1 | 0,1 |  |
| Divorce>Wedding | 234 | 0,1 |  |
| Mentorship:maestro>Engagement | 1 | 0,1 |  |
| Divorce>Mentorship | 2 | 0,1 |  |
| Wedding>Filiation | 37 | 0,1 |  |
| BussinessTransaction>Employement | 2 | 0,1 |  |
| Exhibition>BussinessTransaction | 11 | 0,1 |  |
| BussinessTransaction>Critique | 3 | 0,1 |  |
| Engagement>Wedding | 67 | 0,1 |  |
| Wedding>Founding | 20 | 0,1 |  |
| BussinessTransaction>Creation | 1 | 0,1 |  |
| Exhibition>Engagement | 4 | 0,1 |  |
| Wedding>Professional | 16 | 0,1 |  |
| Engagement>Marriage | 1 | 0,1 |  |
| Engagement>Friendship | 1 | 0,1 |  |
| Friendship>Discovering | 1 | 0,1 |  |
| Divorce>Collaboration | 1 | 0,1 |  |
| BussinessTransaction>Friendship | 1 | 0,0 |  |
| Divorce>Marriage | 2 | 0,0 |  |
| Exhibition>REFERENCE | 1 | 0,0 |  |
| Exhibition>Critique | 1 | 0,0 |  |
| Divorce>Employement | 1 | 0,0 |  |
| Event>Engagement | 1 | 0,0 |  |
| Event>BussinessTransaction | 2 | 0,0 |  |
| Wedding>Discovering | 2 | 0,0 |  |

### Pares temporales

En qué parte de sus caminos falta alguna fecha (y se usa transferenciaSinFecha).

| Par | Caminos | Sin alguna fecha |  |
|---|---|---|---|
| Mentorship>Creation | 35791 | 11,3 % |  |
| Mentorship>Mentorship | 9625 | 13,6 % |  |
| Friendship>Marriage | 1355 | 80,7 % |  |
| Employement>Employement | 1298 | 0,0 % |  |

### Relaciones «via»

Qué relación de la base de datos une cada extremo con su intermediario. Las de relacionesLugar (HOSTED_BY) marcan el lugar del evento.

| Relación | Veces |  |
|---|---|---|
| PARTICIPATES_IN | 309207 |  |
| EXHIBITED | 85915 |  |
| HAS_ROLE_IN | 25649 |  |
| CREATED | 25136 |  |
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
| HeritageItem | 21196 | sí | sí |  |
| Man-made | 21193 | sí | sí |  |
| Artistic | 17492 | sí | sí |  |
| Painting | 13880 | sí | sí |  |
| Design | 3696 | sí | sí |  |
| Person | 3484 | sí | sí |  |
| Drawing | 2308 | sí | sí |  |
| Creator | 2000 | sí | sí |  |
| Painter | 1394 | sí | sí |  |
| Sculpture | 1304 | sí | sí |  |
| Light | 779 | sí | sí |  |
| Textile | 747 | sí | sí |  |
| Toy | 746 | sí | sí |  |
| Furniture | 720 | sí | sí |  |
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

De 234343 relaciones; de las 233864 que la tienen en el intermediario o en sus fuentes, 100,0 % la sacan de las fuentes. En el diseño de REFRACTS del 02/12 toda la credibilidad está en las fuentes (ExternalSource.reliability), así que las demás filas deberían quedarse en 0 (las de datos anteriores sí pueden tenerla en el dato). Una relación puede tenerla a la vez en el intermediario y en las participaciones: entonces se multiplican (E8).

| Dónde | Relaciones |  |
|---|---|---|
| En el intermediario (o en la relación directa) | 0 |  |
| En sus fuentes (ExternalSource, la mayor) | 233864 |  |
| En alguna participación | 0 |  |
| Sin ninguna (se usa credibilidadPorDefecto) | 479 | ⚠ |

### Credibilidad: propiedades encontradas y valores no válidos

Las propiedades de credibilidad.propiedades (servidor/configuracion.json) que se han leído y dónde (con el diseño del 02/12, «reliability» en sus fuentes). Los valores resaltados no se entienden (ni número ni texto de valoresTexto): cuentan como sin credibilidad.

| Qué | Veces |  |
|---|---|---|
| «reliability» en sus fuentes | 233864 |  |

### Credibilidad por tipo de relación

κ de cada relación (el producto de la del intermediario y las participaciones) y su histograma en 10 tramos.

| Tipo | Relaciones | Con credibilidad | Media de κ | 0,0–0,1 | 0,1–0,2 | 0,2–0,3 | 0,3–0,4 | 0,4–0,5 | 0,5–0,6 | 0,6–0,7 | 0,7–0,8 | 0,8–0,9 | 0,9–1,0 |  |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Exhibition | 147237 | 147237 | 1,00 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 147237 |  |
| Wedding | 32728 | 32728 | 1,00 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 32728 |  |
| Creation | 25987 | 25987 | 1,00 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 25987 |  |
| Event | 13920 | 13920 | 1,00 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 13920 |  |
| Friendship | 7682 | 7682 | 1,00 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 7682 |  |
| Mentorship | 3243 | 3243 | 1,00 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 3243 |  |
| Marriage | 817 | 817 | 1,00 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 817 |  |
| Employement | 804 | 804 | 1,00 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 804 |  |
| Collaboration | 579 | 579 | 1,00 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 579 |  |
| Filiation | 454 | 454 | 1,00 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 454 |  |
| Professional | 398 | 0 | – | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |
| Founding | 331 | 331 | 1,00 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 331 |  |
| Influence | 57 | 0 | – | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |
| BussinessTransaction | 52 | 52 | 1,00 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 52 |  |
| Divorce | 19 | 19 | 1,00 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 19 |  |
| Engagement | 19 | 0 | – | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |
| Critique | 8 | 8 | 1,00 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 8 |  |
| REFERENCE | 5 | 0 | – | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |  |
| Discovering | 3 | 3 | 1,00 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 3 |  |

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
  "usarCredibilidad": false,
  "credibilidadPorDefecto": 1,
  "desempateRelaciones": true,
  "mostrarDeducidosPorDefecto": true,
  "opacidadMinima": 0.25
}
```
