---
title: "La red más barata para enviar USDT: TRC-20, ERC-20, BEP-20 o TON"
description: "Medimos la comisión de enviar USDT: BNB Smart Chain y Polygon, menos de un centavo; Ethereum, unos 0,11 $; TRON sin energía, 1,84 $. Cuál elegir y por qué."
updated: 2026-12-24
publish: 2027-01-18
tags: ["fees", "basics"]
section: move
order: 2
figure:
  title: "una transferencia de USDT desde tu billetera"
  lines:
    - { l: "BNB Smart Chain, Polygon", r: "menos de 0,01 $", tone: "ok" }
    - { l: "Ethereum (ERC-20)", r: "unos 0,11 $", tone: "ok" }
    - { l: "TRON, la energía alquilada más barata", r: "unos 0,50 $" }
    - { l: "TRON sin energía", r: "1,84 $ o 3,74 $", tone: "bad" }
---

**La respuesta corta:** en diciembre de 2026 lo más barato para mover USDT es **BNB Smart Chain y Polygon**, con menos de un
centavo por transferencia. **Ethereum**, durante años la cara, costaba unos **0,11 dólares**. En **TRON son 1,84 dólares**, o
3,74 a una dirección vacía, si tu billetera no tiene energía, y desde unos 0,50 con energía alquilada.

Vendemos energía TRON, así que nos convendría decir otra cosa. Pero hay una regla que pesa más que cualquier precio: **envía
por la red que te dio el destinatario**. Una red más barata en la que no puede recibir te puede costar todo el importe.

## Comisiones desde tu propia billetera

| red | estándar | una transferencia de USDT | de dónde sale |
| --- | --- | --- | --- |
| BNB Smart Chain | BEP-20 | 0,002 $ | 118 transferencias, 24 de diciembre |
| Polygon | — | 0,001 $ | 121 transferencias, 24 de diciembre |
| Ethereum | ERC-20 | **0,11 $** (de 0,02 a 0,51) | 332 transferencias en 7 días |
| TRON, energía del proveedor más barato | TRC-20 | unos 0,50 $ | 1,5 TRX, más 0,35 por ancho de banda |
| TRON, energía de una tienda sin cuenta | TRC-20 | unos 0,80 $ | 2,5 TRX, más 0,35 por ancho de banda |
| TRON sin energía, el destinatario tiene USDT | TRC-20 | **1,84 $** | 6,43 TRX |
| TRON sin energía, el destinatario no tiene | TRC-20 | **3,74 $** | 13,03 TRX |

El TRX estaba a 0,287 dólares y el ETH a 1.543. La comisión de Ethereum sigue a su tráfico: en un día cargado la misma
transferencia puede costar varios dólares, como pasó durante años. La de TRON, en TRX, es igual a cualquier hora y solo cambia
cuando la red lo vota.

## Comisiones al retirar de un exchange

Un exchange pone su propio precio, que poco tiene que ver con el de la red.

| red | Binance | Bybit | OKX | KuCoin |
| --- | --- | --- | --- | --- |
| TRC-20 | 2 | 1,3 | 2 | 1,99 |
| ERC-20 | 0,4 | 0,8 | 0,14 | 5,5 |
| BEP-20 | 0,01 | 0,15 | — | 1 |
| Solana | 0,7 | 0,5 | 0,2 | 1,5 |
| TON | 0,3 | 0,15 | 0,017 | 0,5 |

En USDT, diciembre de 2026. [La tabla completa de 12 exchanges](/es/learn/usdt-withdrawal-fees-exchanges/).

## Entonces, ¿por qué todos piden TRC-20?

Porque lo tienen todos los demás. Casas de cambio, tiendas, autónomos y vendedores P2P de América Latina, Asia, África y los
países de la CEI guardan sus USDT en TRON, y un pago tiene que llegar adonde está la billetera del otro. Si cobras en TRC-20 y
pagas en TRC-20, pasar a otra red y volver cuesta más de lo que ahorra.

Además es predecible: la transferencia se confirma en cosa de un minuto
([cuánto tarda](/es/learn/how-long-does-usdt-trc20-transfer-take/)) y la comisión no da saltos.

## Cómo elegir

1. **¿El destinatario indicó una red?** Usa esa. Una dirección que empieza por `T` es TRON; una que empieza por `0x` puede ser
   Ethereum, BNB Smart Chain o Polygon, así que pregunta cuál.
2. **¿Las dos billeteras son tuyas, o al destinatario le da igual?** BNB Smart Chain o Polygon. Allí necesitas unos centavos en
   BNB o POL para pagar la comisión.
3. **¿Una suma grande que va a quedarse quieta mucho tiempo?** Mucha gente prefiere Ethereum: allí los USDT los emite la propia
   Tether. En BNB Smart Chain el token es una versión que emite Binance, respaldada por USDT que ella custodia.
4. **¿Tiene que ser TRC-20?** Entonces baja la comisión, no cambies de red: [alquila energía](/es/rent-tron-energy/) antes de
   enviar y la transferencia cuesta 2,5 TRX en lugar de 6,43.

## Lo que no hay que hacer

- **No envíes USDT TRC-20 a una dirección `0x`, ni al revés.** La mayoría de las billeteras no te dejará, pero el formulario de
  un exchange con la red equivocada quizá sí
  ([qué se puede recuperar](/es/learn/usdt-sent-to-wrong-address-or-network/)).
- **No cambies de red con un puente para un solo pago.** El puente cobra su propia comisión y es una cosa más que puede fallar.
- **No te líes con los nombres del exchange.** «TRX», «Tron» y «TRC20» son una misma red; «BSC» y «BEP20», otra.

*Cómo lo medimos: la mediana de transferencias reales de USDT con éxito, leídas en nodos públicos de Ethereum (17–24 de diciembre
de 2026), BNB Smart Chain y Polygon (24 de diciembre); el precio de la quema en TRON es un parámetro de la red. Energía alquilada:
nuestras lecturas de cada hora. Exchanges: las fechas están en la tabla completa.*
