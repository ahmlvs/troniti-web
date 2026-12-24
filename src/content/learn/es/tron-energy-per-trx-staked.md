---
title: "Cuánta energía da 1 TRX en staking y cuánto necesitas por transferencia"
description: "Un TRX en staking da unos 9,74 de energía al día. Una transferencia diaria de USDT pide unos 6.600 TRX. La fórmula, una tabla y cuándo conviene alquilar."
updated: 2026-12-24
publish: 2027-02-18
tags: ["energy", "staking"]
section: energy
order: 4
figure:
  title: "energía del staking, 24 de diciembre de 2026"
  lines:
    - { l: "1 TRX", r: "9,74 de energía al día" }
    - { l: "una transferencia de USDT al día", r: "6.601 TRX" }
    - { l: "a una dirección sin USDT", r: "13.378 TRX", tone: "bad" }
    - { l: "10.000 TRX", r: "97.387 de energía al día" }
    - { l: "alquilar para lo mismo", r: "2,5 TRX", tone: "accent" }
---

**La respuesta corta:** el 24 de diciembre de 2026, un TRX en staking para energía daba **9,74 de energía al día**. Una transferencia de USDT a alguien que ya tiene USDT necesita 64.285 de energía, así que una transferencia
gratis al día pide **unos 6.600 TRX** en staking. Si el destinatario no tiene USDT, unos 13.400.

## Cuánta energía da tu stake

| en staking para energía | energía al día | transferencias de USDT al día |
| --- | --- | --- |
| 1.000 TRX | 9.739 | una cada 7 días más o menos |
| 6.601 TRX | 64.285 | 1 |
| 10.000 TRX | 97.387 | 1,5 |
| 50.000 TRX | 486.935 | 7,6 |
| 100.000 TRX | 973.870 | 15 |
| 1.000.000 TRX | 9.738.700 | 151 |

Son transferencias a quienes ya tienen USDT. Para los que no tienen, cuenta la mitad.

## La fórmula

Tu energía al día = **180.000 millones × tu stake ÷ todo el stake para energía**.

La red reparte 180.000 millones de energía al día, siempre lo mismo. El 24 de diciembre había 18.480 millones de TRX en staking para energía, y 180 ÷ 18,48 es 9,74. Cuando otros ponen más, tu parte se reduce: la cifra cambia
un poco cada día. A finales de julio de 2026 era 9,60.

El ancho de banda funciona igual con su propio reparto: 43.200 millones al día entre 26.650 millones de TRX, es decir, **1,62 por TRX**. Una transferencia de USDT necesita 345, así que, si no te bastan los 600 gratis al día,
cada transferencia más pide unos 213 TRX en staking para ancho de banda.

## Tres cosas que sorprenden

- **La energía no se acumula.** La cifra es un tope. Si no usas nada durante un mes, sigues teniendo la de un día.
- **Vuelve a lo largo de 24 horas, no a medianoche.** Úsala toda a mediodía y a las seis de la tarde habrá vuelto una cuarta parte.
- **Poca no es cero.** Si la transferencia necesita más de la que tienes, la red usa la que hay y quema TRX por el resto.

## ¿Staking o alquiler?

El TRX en staking no se gasta: puedes recuperarlo tras 14 días de espera. Pero es dinero que podría trabajar. 6.601 TRX son unos 1.900 $ a 0,287 $.

Ese stake gana recompensas por votar en cualquier caso. Su energía, si no la usas, se puede alquilar por un 8,7 % anual más o menos, 574 TRX. Así que usar tu propia energía te cuesta el alquiler que no cobraste:

| envías | tu propia energía, por transferencia | alquilar |
| --- | --- | --- |
| cada día | 1,6 TRX | 2,5 TRX |
| 230 veces al año | 2,5 TRX | 2,5 TRX |
| una vez a la semana | 11 TRX | 2,5 TRX |
| una vez al mes | 48 TRX | 2,5 TRX |

**Si envías casi a diario y vas a tener el TRX igualmente, haz staking.** Si envías de vez en cuando, [alquila la energía por una hora](/es/rent-tron-energy/), 2,5 TRX por 65.500, y deja que tu TRX gane.

## Si ya tienes un stake

- Mira **para qué** lo hiciste. El stake para ancho de banda no da energía, y se elige cada vez que haces staking.
- La energía que no uses la puedes [prestar a otra billetera](/es/learn/delegate-tron-energy/) o alquilar ([cuánto paga](/es/learn/how-much-does-tron-energy-rental-pay/)).
- No olvides votar: el mismo TRX gana además un 3,3 % anual
  ([a quién votar](/es/learn/tron-super-representatives-voting-rewards/)).

*Cómo lo medimos: la energía total de la red, el stake total y los precios, leídos de la cadena el 24 de diciembre de 2026. El 8,7 % anual del alquiler es la cifra con la que planificamos las billeteras que gestionamos, tras la parte de los
mercados.*
