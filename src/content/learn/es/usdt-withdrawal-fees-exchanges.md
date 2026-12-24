---
title: "Comisión por retirar USDT TRC-20: Binance, Bybit, OKX, KuCoin y más"
description: "Retirar USDT por TRC-20 cuesta de 1 a 2 USDT en los grandes exchanges: Binance cobra 2, Bybit 1,3. Por BEP-20 puede costar 0,01. Tabla de diciembre de 2026."
updated: 2026-12-24
publish: 2027-01-04
tags: ["fees", "markets"]
section: move
order: 1
figure:
  title: "retirar USDT por TRC-20, diciembre de 2026"
  lines:
    - { l: "Binance, OKX", r: "2 USDT", tone: "bad" }
    - { l: "KuCoin", r: "1,99 USDT", tone: "bad" }
    - { l: "Bitget, Gate", r: "1,5 USDT" }
    - { l: "Bybit", r: "1,3 USDT" }
    - { l: "MEXC, HTX", r: "1,2 USDT" }
    - { l: "WhiteBIT, XT", r: "1 USDT", tone: "ok" }
---

**La respuesta corta:** en diciembre de 2026 los grandes exchanges cobran **de 1 a 2 USDT** por retirar USDT
en la red TRC-20. La comisión es fija: la misma para 20 USDT que para 20.000. Y en la mayoría, TRC-20 es hoy una
de las redes **más caras**, no la más barata.

## Las comisiones por exchange

| exchange | TRC-20 | retiro mínimo en TRC-20 | ERC-20 | BEP-20 | Solana | TON |
| --- | --- | --- | --- | --- | --- | --- |
| Binance | **2** | 5 | 0,4 | 0,01 | 0,7 | 0,3 |
| OKX* | **2** | 10 | 0,14 | — | 0,2 | 0,017 |
| KuCoin | **1,99** | 4 | 5,5 | 1 | 1,5 | 0,5 |
| Bitget | **1,5** | 5 | 1 | 0,01 | 0,5 | 0,15 |
| Gate* | **1,5** | 10 | 1 | 0,5 | 0,5 | 0,3 |
| LBank | **1,5** | 5 | 1 | 0,2 | 0,5 | 1 |
| Bybit* | **1,3** | 2,6 | 0,8 | 0,15 | 0,5 | 0,15 |
| MEXC* | **1,2** | 2 | 0,15 | 0,01 | 0,19 | — |
| HTX | **1,2** | 1 | 0,3 | 0,01 | 0,3 | 0,3 |
| Poloniex | **1,2** | 0,01 | 0,34 | 0,4 | 0,88 | — |
| WhiteBIT | **1** | 5 | 0,66 | 1 | 0,5 | 0,15 |
| XT | **1** | 10 | 1 | 0,5 | 1 | 1 |

Todo en USDT. Los exchanges sin asterisco los leímos nosotros el 24 de diciembre de 2026 en sus interfaces
públicas. OKX, Bybit, MEXC y Gate muestran las suyas de otra forma, así que esas filas vienen de la
[comparativa de Kevin Wu](https://kevin-wu.org/en/usdt-withdrawal-fees-en/), cotejada entre el 1 y el 3 de
diciembre con las páginas de los exchanges. Donde pudimos compararla con nuestras lecturas, la comisión de TRC-20
coincidió siempre.

**Las comisiones cambian sin aviso.** Binance cobraba 4 USDT por TRC-20 el 3 de noviembre y 2 USDT un mes
después. La cifra que vale es la de la pantalla de retiro.

## Por qué retirar por TRC-20 ya no es tan barato

Una transferencia de USDT en TRON necesita 64.285 de energía, o 130.285 si el destinatario no tiene USDT. Para
eso, el exchange tiene que hacer staking de TRX, alquilar energía o quemar TRX. Después fija un precio único
para todos y lo redondea hacia arriba.

Mientras tanto, otras redes se abarataron: en la semana previa a la Navidad de 2026, una transferencia de USDT
en el propio Ethereum costaba unos 0,11 dólares
([medimos cada red](/es/learn/cheapest-network-to-send-usdt/)).

## Qué significa esto cuando retiras

- **La red la decide el destinatario, no la comisión.** Si te dieron una dirección que empieza por `T`, es
  TRC-20 y solo sirve TRC-20. Los USDT enviados por otra red no llegan allí
  ([qué hacer si ya ha pasado](/es/learn/usdt-sent-to-wrong-address-or-network/)).
- **¿Retiras a tu propia billetera?** Entonces eliges tú. BEP-20 o TON por 0,01–0,3 USDT van bien si tu
  billetera los admite y no vas a necesitar esos USDT en TRON.
- **Retira una vez, no cinco.** La comisión es fija: sobre 50 USDT, 2 USDT son un 4 %; sobre 1.000, un 0,2 %.
- **Un destinatario vacío no te cuesta más.** El exchange cobra igual tenga o no USDT la dirección. Desde tu
  propia billetera, ese envío quemaría el doble de TRX.
- **Fíjate en el mínimo.** Si es de 10 USDT, un resto menor no se puede retirar por TRC-20.

## Después del retiro: la segunda comisión

Esto es lo que se suele olvidar. El exchange pagó la transferencia **hasta** tu billetera. Para enviar esos USDT
a otra parte paga tu billetera: 6,43 TRX a una dirección con USDT y 13,03 TRX a una sin USDT
([cómo funciona la comisión](/es/learn/usdt-trc20-transfer-fee/)).

Así que, ya que estás en el exchange, retira también unos pocos TRX a la misma billetera. Eso activa la
dirección y te deja algo con lo que pagar. Con [energía alquilada](/es/rent-tron-energy/) una transferencia cuesta
2,5 TRX en lugar de 6,43, y basta con tener unos 3 TRX.

*Cómo lo comprobamos: comisiones y mínimos del 24 de diciembre de 2026, de las interfaces públicas de Binance,
KuCoin, Bitget, HTX, LBank, Poloniex, WhiteBIT y XT. Filas con asterisco: una comparativa de terceros del 1 al 3
de diciembre de 2026.*
