---
title: "Cuánto TRX necesitas para enviar USDT: 100, 1.000 o 50.000 USDT"
description: "Hacen falta 6,8 TRX para enviar cualquier importe de USDT TRC-20 a una billetera con USDT, y 13,4 a una que no tiene. Medido en 19.661 envíos reales."
updated: 2026-12-24
publish: 2026-12-31
tags: ["fees", "basics"]
section: send
order: 6
figure:
  title: "TRX que conviene tener por envío de USDT"
  lines:
    - { l: "el destinatario tiene USDT", r: "6,8 TRX" }
    - { l: "el destinatario no tiene", r: "13,4 TRX" }
    - { l: "100 USDT o 50.000 USDT", r: "lo mismo", tone: "ok" }
    - { l: "con energía alquilada", r: "unos 3 TRX", tone: "accent" }
---

**La respuesta corta:** ten **7 TRX** en la billetera para enviar USDT TRC-20 a una dirección que ya tiene
USDT, y **14 TRX** para una que no tiene. El importe no influye: 100, 1.000 y 50.000 USDT cuestan lo mismo. Con
energía alquilada bastan unos **3 TRX**.

## Las cifras exactas

| el destinatario | energía | se quema por energía | + ancho de banda | ten en la billetera |
| --- | --- | --- | --- | --- |
| tiene algo de USDT | 64.285 | 6,43 TRX | 0,345 TRX | **6,8 TRX** |
| tiene cero USDT | 130.285 | 13,03 TRX | 0,345 TRX | **13,4 TRX** |

La parte del ancho de banda solo se quema si ya has enviado algo en el último día: cada cuenta recibe 600
gratis al día y una transferencia de USDT gasta 345.

Suma **1 TRX** si la transferencia lleva una nota (memo) o la billetera necesita más de una firma.

## ¿Cuesta más enviar 1.000 USDT que 100?

No. Leímos todas las transferencias de USDT de 240 bloques entre el 22 y el 24 de diciembre de 2026, 19.661
con éxito, y las agrupamos por importe:

| importe enviado | transferencias | energía si tiene USDT | energía si no tiene |
| --- | --- | --- | --- |
| 1–10 USDT | 1.432 | 64.285 | 130.285 |
| 10–100 USDT | 4.432 | 64.285 | 130.285 |
| 100–1.000 USDT | 6.400 | 64.285 | 130.285 |
| 1.000–10.000 USDT | 4.650 | 64.285 | 130.285 |
| 10.000–100.000 USDT | 1.335 | 64.285 | 130.285 |
| más de 100.000 USDT | 300 | 64.285 | 130.285 |

Todas, sin excepción, usaron una de esas dos cifras. Se paga por ejecutar el contrato, y el contrato hace el
mismo trabajo con cualquier importe. Por eso un envío grande sale mucho más barato que varios pequeños.

## Cómo saber qué destinatario tienes

Pega la dirección en [Tronscan](https://tronscan.org) y mira su saldo de USDT.

- **Tiene algo**, aunque sea 0,01 USDT: la cifra baja.
- **Tiene cero**: la cifra alta. Aquí entran las direcciones que tuvieron USDT y lo enviaron todo, y la mayoría
  de las direcciones de depósito de los exchanges, que se vacían después de cada ingreso.

En nuestra muestra, una de cada cinco transferencias (20 %) fue a un saldo cero. Si no puedes comprobarlo,
cuenta con 14 TRX.

## Por qué la billetera pide más de lo que quema

Las billeteras muestran una estimación y a menudo añaden una reserva, así que pueden pedir 10, 15 o hasta 30
TRX. Algunas páginas de ayuda todavía hablan de 13,5 y 27 TRX. Eran las cifras correctas hasta el 29 de agosto
de 2025, cuando TRON bajó el precio de la energía de 210 a 100 SUN. Lo que se quema hoy es lo de la tabla; el
resto de tus TRX se queda en la billetera.

Eso sí, no envíes con menos de lo que dice la tabla. Si la transferencia se queda a medias, falla, y los TRX
que quemó no vuelven ([qué pasa entonces](/es/learn/tron-out-of-energy-error/)).

## Cómo necesitar menos TRX

**Alquila la energía para este envío.** Manda 2,5 TRX desde la misma billetera en
[Alquilar energía TRON](/es/rent-tron-energy/) y en unos 15 segundos llegan 65.500 de energía. Si el destinatario
no tiene USDT, manda 5 TRX por 131.000. Deja unos 0,35 TRX para el ancho de banda. En total, unos 2,85 TRX en
lugar de 6,43, o 5,35 en lugar de 13,03. En otros proveedores el precio cambia a lo largo del día
([compáralos](/es/tron-energy-price/)).

**¿Envías todos los días?** Mira entonces el [staking de TRX para obtener energía](/es/learn/tron-energy-per-trx-staked/):
un envío al día necesita unos 6.600 TRX en staking, y los recuperas al retirarlos.

**¿No tienes nada de TRX?** Hay [tres formas de enviar USDT sin TRX](/es/learn/send-usdt-without-trx/).

*Cómo lo medimos: todas las llamadas `transfer` al contrato de USDT en 240 bloques de la red principal, uno de
cada 240, del 22 al 24 de diciembre de 2026, con sus recibos. Los precios de la quema son los parámetros
actuales de la red: 100 SUN por unidad de energía y 1.000 SUN por byte de ancho de banda.*
