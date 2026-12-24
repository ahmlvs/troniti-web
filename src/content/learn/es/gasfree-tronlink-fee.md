---
title: "GasFree en TronLink: qué comisión cobra y cuándo te conviene"
description: "GasFree envía USDT TRC-20 sin TRX y cobra en USDT: 1,5 por transferencia y 3 por la primera. Cuándo sale mejor que pagar en TRX y cuándo no."
updated: 2026-12-24
publish: 2027-01-25
tags: ["fees", "basics"]
section: send
order: 11
figure:
  title: "una transferencia de USDT, 24 de diciembre de 2026"
  lines:
    - { l: "GasFree", r: "1,5 USDT ≈ 5,2 TRX" }
    - { l: "GasFree, la primera vez", r: "3 USDT ≈ 10,5 TRX", tone: "bad" }
    - { l: "quemar TRX, el destinatario tiene USDT", r: "6,43 TRX", tone: "bad" }
    - { l: "quemar TRX, el destinatario no tiene", r: "13,03 TRX", tone: "bad" }
    - { l: "energía alquilada, los mismos dos casos", r: "2,5 / 5 TRX", tone: "accent" }
---

**La respuesta corta:** GasFree te deja enviar USDT en TRON sin tener nada de TRX. La comisión sale de los propios USDT:
**1,5 USDT por transferencia y 3 USDT por la primera**. Te conviene si no quieres saber nada de TRX. Si tienes un poco de TRX,
alquilar energía cuesta más o menos la mitad cuando el destinatario ya tiene USDT, y casi lo mismo cuando no tiene.

## Qué es GasFree

Firmas la transferencia en tu billetera, sin enviar ninguna transacción. Un intermediario la envía por ti, paga la energía y el ancho
de banda de la red y se queda una comisión en USDT. TronLink lo admite, y también otras billeteras.

Los USDT tienen que estar en una **dirección GasFree** aparte. La billetera la muestra junto a la normal. Es un pequeño contrato
inteligente ligado a tu clave: lo controla la misma frase de recuperación y solo mueve fondos si tú firmas.

## Cuánto cuesta

El 24 de diciembre de 2026 leímos 50 transferencias GasFree seguidas. 45 pagaron 1,5 USDT y cinco pagaron 3 USDT: la primera
transferencia también crea tu dirección GasFree. Diez días antes, en 400 transferencias, la comisión era la misma.

| | GasFree | quemar TRX | energía alquilada |
| --- | --- | --- | --- |
| el destinatario tiene USDT | 1,5 USDT (1,50 $) | 6,43 TRX (1,85 $) | 2,5 TRX (0,72 $) |
| el destinatario no tiene | 1,5 USDT (1,50 $) | 13,03 TRX (3,74 $) | 5 TRX (1,44 $) |
| ¿necesitas TRX? | no | sí | sí |

Los dólares están a 0,287 $ por TRX. La comisión es fija: la misma para 10 USDT que para 100.000. Tampoco depende del precio de TRX:
con TRX por debajo de unos 0,23 $, quemar TRX para enviar a alguien que ya tiene USDT sale más barato que GasFree.

## Cuándo es buena opción

- **Solo tienes USDT** y no quieres comprar TRX.
- **Pagas a menudo a direcciones nuevas.** La energía doble de un destinatario sin USDT es problema del intermediario, no tuyo.
- **Envías pocas veces** y prefieres saber la comisión de antemano.

## Cuándo no lo es

- **Tus USDT están en tu dirección normal.** Primero hay que moverlos a la dirección GasFree, y eso es una transferencia normal que
  necesita energía o TRX. Si ya están atascados, mira [cómo enviarlos sin TRX](/es/learn/send-usdt-without-trx/).
- **Envías cantidades pequeñas.** 1,5 USDT de 10 es el 15 %.
- **Envías mucho.** Diez transferencias son 15 USDT, unos 52 TRX. Las mismas diez con energía alquilada son 25 TRX si los
  destinatarios tienen USDT.

## Antes de usar la dirección GasFree

1. **Recibe primero una cantidad pequeña** y envíala. Los 3 USDT de la primera comisión son el precio de la prueba.
2. **Envíale solo tokens admitidos.** Para los demás, GasFree tiene una página de retiro aparte, gasfree.io/withdraw.
3. **Deja sitio para la comisión.** La dirección necesita el importe más 1,5 USDT. Para vaciarla, envía el saldo menos la comisión.
4. **Ten claro en quién confías.** La transferencia pasa por el contrato de GasFree, que su dueño puede actualizar, y en nuestras
   muestras un único intermediario envió todas. Si se detiene, los USDT siguen siendo tuyos, pero esperan. Para ahorros grandes, una
   dirección normal es más sencilla.
5. **Comprueba la dirección.** Empieza por `T`, como cualquier otra: cópiala de la billetera, no del historial.

## Más barato si tienes un poco de TRX

Envía 2,5 TRX desde tu billetera en [alquilar energía TRON](/es/rent-tron-energy/) y te llegan 65.500 de energía en unos 15 segundos. Si
el destinatario no tiene USDT, envía 5 TRX. Después haz una transferencia normal de USDT antes de una hora. Guarda unos 0,5 TRX para
el ancho de banda. ¿No tienes nada de TRX? [Compra energía](/es/buy-tron-energy/) para tu dirección desde cualquier otra billetera.

*Cómo lo medimos: las 50 transferencias GasFree más recientes del 24 de diciembre de 2026, 20:10–20:13 UTC, y 400 del 14 de
diciembre, leídas de la cadena. La comisión es lo que cada una pagó al intermediario.*
