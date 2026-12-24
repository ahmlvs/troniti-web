---
title: "Cómo delegar energía TRON a otra billetera y cómo recuperarla"
description: "El TRX en staking puede prestar su energía a cualquier dirección activada. Cómo hacerlo en Tronscan, cuánto TRX delegar, qué es el bloqueo y qué arriesgas."
updated: 2026-12-24
publish: 2027-03-29
tags: ["energy", "staking"]
section: energy
order: 6
figure:
  title: "delegar energía, 24 de diciembre de 2026"
  lines:
    - { l: "para una transferencia de USDT al día", r: "6.601 TRX de tu stake" }
    - { l: "tu TRX", r: "sigue en staking en tu billetera", tone: "ok" }
    - { l: "el receptor puede mover tu TRX", r: "no", tone: "ok" }
    - { l: "sin bloqueo", r: "la recuperas cuando quieras", tone: "ok" }
    - { l: "con bloqueo", r: "3 días por defecto, hasta 30", tone: "bad" }
    - { l: "comisión", r: "281 de ancho de banda, casi siempre gratis", tone: "accent" }
---

**La respuesta corta:** si tienes TRX en staking para energía, puedes prestar esa energía a otra dirección con una sola transacción. El TRX se queda en tu billetera y sigue ganando recompensas por votar. El receptor recibe solo la energía y nunca puede mover tus monedas. Sin bloqueo, la recuperas cuando quieras.

## Qué necesitas

- **TRX en staking para energía**, con Stake 2.0. El staking para ancho de banda no da energía, y los antiguos de Stake 1.0 no sirven.
- **Un receptor activado.** La dirección tiene que haber recibido TRX al menos una vez. No puede ser un contrato ni la tuya propia.
- **Energía libre.** La que acabas de usar no está disponible hasta que se recupere, en un máximo de 24 horas.

## Cuánto delegar

Eliges una cantidad de **TRX**, no de energía. El 24 de diciembre de 2026 un TRX llevaba 9,74 de energía al día:

| el receptor debe tener | delega |
| --- | --- |
| 65.000 de energía (transferencia a quien tiene USDT) | 6.674 TRX |
| 131.000 de energía (a una dirección sin USDT) | 13.452 TRX |
| 500.000 de energía | 51.342 TRX |

La energía se rellena cada 24 horas mientras dure la delegación. La proporción cambia un poco cada día, así que añade un uno o dos por ciento.

## Paso a paso en Tronscan

1. Abre [Tronscan](https://tronscan.org) y conecta tu billetera. Escribe la dirección de la web a mano.
2. En tu cuenta, abre Resources, la parte de Stake 2.0, y busca tu energía.
3. Elige delegar a otros. Escribe la dirección del receptor y la cantidad.
4. **Fíjate en el interruptor de bloqueo.** Si está activado, no podrás recuperar la energía hasta que pase el plazo, 3 días si no pones otro. Si se la prestas a tu propia billetera, déjalo apagado.
5. Firma. En unos segundos el receptor ve la energía.

En TronLink lo mismo está en la sección de staking. La transacción usa unos 281 de ancho de banda, que normalmente cubren los 600 gratis.

## Cómo recuperarla

En el mismo sitio pulsa Reclaim (o Undelegate) y elige al receptor. Hay un detalle: **si el receptor acaba de usar la energía, te vuelve vacía** y se rellena en 24 horas, como si la hubieras usado tú.

El préstamo no termina solo. Cuando acaba el bloqueo, la delegación sigue hasta que la recuperas. Si te olvidas, el receptor seguirá usando tu energía.

## Antes de delegar a otra persona

- **No puede tocar tu TRX.** Delegar no da ninguna firma ni ningún permiso.
- **Puede quedarse tu energía hasta que acabe el bloqueo.** Bloquea solo si te pagan por ello.
- **No puedes sacar del staking esa parte** hasta recuperar la energía, y después empiezan los [14 días](/es/learn/unstake-trx/).
- **«Mándame la energía y luego te pago»** es lo que pide un desconocido. No tienes forma de reclamar el pago.
- Si te piden una **firma o un permiso** «para recibir energía», para: el receptor no tiene que hacer nada.

## Prestarla o ganar con ella

Delegar a tu segunda billetera le ahorra comisiones. La energía que nunca usas se puede **alquilar**: los compradores la pagan a través de mercados, y queda un 8,7 % anual aproximado sobre el stake, descontada la parte de los mercados
([cuánto paga](/es/learn/how-much-does-tron-energy-rental-pay/), [cómo hacerlo a mano](/es/learn/how-to-rent-out-tron-energy/)). [TRON Staking](/es/tron-staking/) presta, recupera y vota por ti, gratis y con un permiso que no puede mover tu TRX.

Y si una billetera necesita energía solo hoy, es más sencillo [comprarla para esa dirección](/es/buy-tron-energy/) que hacer staking.

*Cómo lo medimos: la energía por TRX y los límites de la red, leídos de la cadena el 24 de diciembre de 2026. El tamaño de la transacción es la mediana de 17.047 delegaciones en bloques del 22 al 24 de diciembre. Las reglas son de la documentación de TRON sobre delegación.*
