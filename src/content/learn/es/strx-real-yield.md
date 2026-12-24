---
title: "Rendimiento real de sTRX en 2026: lo que ganó el TRX en JustLend"
description: "sTRX rindió un 4,3 % anual en los últimos 7, 30 y 180 días, y un 5,1 % en el año completo. Leído en el tipo de cambio del token el 24 de diciembre de 2026."
updated: 2026-12-24
publish: 2027-01-07
tags: ["staking", "markets"]
section: earn
order: 8
figure:
  title: "sTRX en JustLend, 24 de diciembre de 2026"
  lines:
    - { l: "1 sTRX", r: "1,3307 TRX" }
    - { l: "últimos 30 días, tasa anual", r: "4,4 %", tone: "ok" }
    - { l: "últimos 180 días", r: "4,3 %", tone: "ok" }
    - { l: "últimos 365 días", r: "5,1 %" }
    - { l: "votar por tu cuenta", r: "hasta un 3,3 %" }
    - { l: "salir del staking", r: "14 días" }
---

**La respuesta corta:** sTRX rinde en torno a un **4,3 % anual** desde el verano de 2026. En el último año
completo rindió un **5,1 %**, porque la primera mitad de ese año pagaba más. No sacamos estas cifras de un
anuncio: vienen del tipo de cambio del propio sTRX en la cadena, y puedes comprobarlas en dos minutos.

## Cómo leer el rendimiento de sTRX sin fiarte de nadie

sTRX es TRX puesto en staking a través de JustLend. Entregas TRX y recibes sTRX. La cantidad de sTRX que tienes no
cambia, pero cada uno vale un poco más de TRX cada día. Así que el rendimiento es, sin más, lo que ha crecido el
tipo de cambio.

El 24 de diciembre de 2026 un sTRX valía **1,330750 TRX**. Esto es lo que valía antes, según depósitos reales de
esos días:

| días atrás | 1 sTRX valía | crecimiento desde entonces | tasa anual |
| --- | --- | --- | --- |
| 8 | 1,329497 TRX | 0,09 % | **4,3 %** |
| 31 | 1,325911 TRX | 0,36 % | **4,4 %** |
| 92 | 1,317065 TRX | 1,04 % | **4,2 %** |
| 181 | 1,303091 TRX | 2,12 % | **4,3 %** |
| 271 | 1,285749 TRX | 3,50 % | **4,7 %** |
| 366 | 1,265716 TRX | 5,14 % | **5,1 %** |

La tasa anual incluye el interés compuesto, porque sTRX reinvierte solo. Si hubieras puesto 10.000 TRX hace un año,
hoy podrías retirar 10.514.

La primera mitad de ese año fue a un 5,9 % aproximado; la segunda, a un 4,3 %. Desde junio apenas se ha movido.

## Por qué la cifra de una web puede ser otra

El rendimiento que se muestra en una página puede ser la media de un periodo largo, y antes se pagaba más. El 14 de
agosto de 2026 la página de JustLend mostraba un 6,17 %; en los siete días anteriores, el tipo de cambio había
crecido a un ritmo del 4,09 % anual. Al comparar ofertas, pregunta qué periodo cubre la cifra, o haz tú la cuenta.

**Para comprobarlo:** abre el contrato de sTRX en [Tronscan](https://tronscan.org), lee `exchangeRate`, apúntalo y
vuelve a leerlo una semana después. Crecimiento ÷ días × 365 da, más o menos, la tasa anual.

## De dónde sale el rendimiento

- **Recompensas por votar.** El pool tiene en staking unos 9.900 millones de TRX y vota con ellos. La red paga una
  cantidad fija de TRX al día entre todos los que votan, así que cuanto más TRX hay en staking, menos le toca a cada
  uno. Por eso el rendimiento fue bajando.
- **Alquiler de energía.** El pool alquila su energía. El 24 de diciembre tenía 1.450 millones de TRX de su stake
  delegados a inquilinos, frente a 610 millones en agosto. Es el 29 % de la energía que podría alquilar
  ([lo que cuesta alquilar allí](/es/learn/justlend-energy-rental/)).

## ¿sTRX o staking por tu cuenta?

| | al año | trabajo | tus TRX |
| --- | --- | --- | --- |
| votar por tu cuenta | hasta un 3,3 % | reclamar y volver a votar a mano | en tu billetera |
| sTRX | un 4,3 % aprox. | ninguno | en el contrato de JustLend; tú tienes sTRX |
| staking + alquilar tu energía | un 12 % aprox. | diario, o lo hace un servicio | en tu billetera |

**Lo bueno de sTRX:** no hay que hacer nada, las recompensas se reinvierten, puedes empezar con poco y usar sTRX
como garantía dentro de JustLend.

**Lo que hay que sopesar:** tus TRX están en un contrato inteligente y asumes su riesgo. Salir lleva los 14 días de
la red, o vendes los sTRX en un exchange al momento, al precio de ese día.

**La tercera fila** es el mismo TRX trabajando dos veces: vota, y la energía que produce se alquila a quien envía
USDT. Es lo que hacemos en [TRON Staking](/es/tron-staking/), sin que los TRX salgan de tu billetera. Encaja mejor con
cantidades grandes, y el ingreso por alquiler se mueve con el mercado
([de dónde sale ese 12 %](/es/learn/how-much-does-tron-energy-rental-pay/)).

*Cómo lo medimos: `exchangeRate()` del contrato de sTRX el 24 de diciembre de 2026; los valores pasados son TRX
entregados ÷ sTRX recibidos en los cuatro mayores de los últimos 50 depósitos antes de cada fecha. Votación: el
mejor representante elegido de nuestra tabla diaria. El rendimiento pasado no promete el futuro.*
