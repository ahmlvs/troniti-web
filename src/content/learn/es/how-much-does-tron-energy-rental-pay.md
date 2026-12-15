---
title: "¿Cuánto paga de verdad alquilar energía TRON?"
description: "Cifras por tamaño de billetera: lo que ganan al año 10.000, 100.000 y 1M de TRX en staking con energía y votación, neto de comisiones, y qué mueve la tasa."
updated: 2026-12-01
tags: ["energy", "markets"]
order: 3
figure:
  title: "lo que gana un stake, al año"
  lines:
    - { l: "10.000 TRX", r: "~1100 TRX/año" }
    - { l: "100.000 TRX", r: "~12.000 TRX/año", tone: "accent" }
    - { l: "1.000.000 TRX", r: "~120.000 TRX/año" }
    - { l: "de ello, energía", r: "unas 3/4 del total" }
    - { l: "un modelo en vivo", r: "no un APY fijo ✗", tone: "bad" }
---

Respuesta corta: a los precios recientes del mercado, los TRX en staking ganan **~12% al año en
conjunto**, antes de la comisión de cualquier operador: aproximadamente ~3,3% por votación y ~8,7%
por alquilar la energía (también lo verás llamado *préstamo* de energía; es el mismo mecanismo). Así
se ve en TRX reales, por tamaño de billetera, y esto es lo que hace moverse la cifra.

## El ejemplo con números: 100.000 TRX

- **Recompensas por votación:** ~3300 TRX/año, unos 9 TRX que llegan cada día, reclamables una vez
  cada 24 horas, y que solo se capitalizan si alguien reclama, vuelve a hacer staking y vuelve a
  votar a diario.
- **Alquiler de energía:** ~8700 TRX/año netos, unos ~24 TRX/día de media, que llegan como
  transferencias de pago cuando se ejecutan operaciones, no como un goteo constante.
- **En total: ~12.000 TRX/año**, unos ~1000 TRX al mes. La energía es casi tres cuartas partes del
  total, y por eso «hacer solo staking» deja la mayor parte del dinero sobre la mesa.

Lo neto importa: los libros de órdenes cotizan en bruto, y los mercados se quedan con el 25–30% de
cada operación. Todas las cifras de arriba son después de esa parte; las cuentas están en [Mercados
de energía TRON comparados](/es/learn/tron-energy-markets-compared/).

## Qué cambia con el tamaño

| stake | al año, aproximadamente | el matiz |
| --- | --- | --- |
| 10.000 TRX | ~1100 TRX | menos mercados aceptan tus tamaños de operación |
| 100.000 TRX | ~12.000 TRX | la tasa del modelo: todos los mercados a tu alcance |
| 1.000.000 TRX | ~120.000 TRX | las operaciones se reparten entre mercados y días |

La mecánica detrás de la primera fila: los mercados fijan tamaños mínimos por operación (TronSave
~100k de energía por operación, TEM ~50k), así que un stake pequeño solo puede vender donde se
aceptan órdenes pequeñas, y eso recorta la tasa efectiva por debajo del modelo. A partir de ~100.000
TRX todo está a tu alcance y se aplica la tasa del modelo. En tamaños de ballena, la pregunta pasa a
ser la profundidad de la demanda: la energía se vende, solo que repartida en más órdenes y mercados.

## El extra de capitalizar

La tabla muestra cifras con tasa simple, a propósito: la propia tasa flota más de lo que añade la
capitalización, y preferimos quedarnos cortos. Pero el ciclo sí capitaliza: el motor vuelve a poner
en staking a diario todo el saldo líquido de la billetera, tanto las recompensas por votación
reclamadas como los pagos de alquiler recibidos, así que los ingresos de ayer empiezan a rendir hoy.
A la tasa del modelo, capitalizar a diario eleva el ~12% nominal a un **~12,7% efectivo**; con
1.000.000 TRX, eso son unos **+7500 TRX al año** encima de la tabla. Es la recompensa discreta de
una disciplina que no se salta ni un día, justo lo primero que se rompe cuando el ciclo se lleva a
mano.

## Qué mueve la tasa

Los precios de la energía flotan como en cualquier mercado: suben cuando el tráfico de USDT se
calienta y crece la demanda de transferencias baratas, y bajan cuando se pone más TRX en staking y
la oferta crece. Lo que pagan ahora mismo los compradores, proveedor por proveedor y hora a hora,
está en [Precio de la energía TRON hoy](/es/tron-energy-price/). Las recompensas por votación son
más estables, pero también varían con el total en staking de la red. Por eso todo lo que hay aquí es
un **modelo en vivo, no una promesa de APY**: la forma honesta de leerlo es «esto es lo que gana la
máquina a los precios actuales», medido de nuevo cada día.

## Tu propia cifra

Las cuentas genéricas tienen un límite: el [panel](/es/tron-staking/#how) lee tu stake real y
muestra lo que produce, y cada alquiler que registra está respaldado por un pago en la cadena que
puedes verificar. Para el mecanismo detrás de todo esto, empieza por [cómo funciona el alquiler de
energía TRON](/es/learn/how-tron-energy-rental-works/).
