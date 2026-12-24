---
title: "«No hay suficiente TRX para cubrir la comisión de red»: qué hacer"
description: "Tu billetera tiene USDT, pero dice que falta TRX para la comisión de red. Cuánto TRX falta, por qué no se paga con USDT y cuatro formas de enviar."
updated: 2026-12-24
publish: 2027-01-14
tags: ["errors", "fees"]
section: send
order: 7
figure:
  title: "«No hay suficiente TRX para la comisión de red»"
  lines:
    - { l: "¿se perdieron los USDT?", r: "no, no se envió nada", tone: "ok" }
    - { l: "TRX necesarios", r: "6,8 o 13,4", tone: "bad" }
    - { l: "alquilar la energía", r: "unos 3 TRX", tone: "accent" }
    - { l: "energía pagada desde otra billetera", r: "0 TRX en la tuya", tone: "ok" }
---

**Qué significa:** tus USDT están a salvo, no se ha enviado nada. La billetera calculó la comisión de la red TRON, vio
que tienes menos TRX y se detuvo. Necesitas **6,8 TRX** en la billetera para enviar USDT a una dirección que ya tiene
USDT, o **13,4 TRX** a una que no tiene. También puedes enviar con **unos 3 TRX**, o incluso con ninguno, si la
billetera tiene energía.

La comisión solo se puede pagar en TRX. La red no la descuenta de tus USDT, tengas los que tengas.

## Busca tu caso

| lo que tienes | la salida más rápida |
| --- | --- |
| algo de TRX, pero menos de 6,8 | alquilar energía: 2,5 TRX, más 0,35 por ancho de banda |
| nada de TRX aquí, pero sí en otra billetera o un amigo | comprar energía para esta dirección y pagarla desde allí |
| nada de TRX, pero saldo en un exchange | retirar unos pocos TRX del exchange a esta dirección |
| nadie a quien pedir, y vas a recibir más USDT | GasFree: la comisión se cobra en USDT |

### 1. Tienes unos 3 TRX

Envía 2,5 TRX desde esta billetera en [Alquilar energía TRON](/es/rent-tron-energy/). En unos 15 segundos llegan 65.500 de
energía, suficiente para una transferencia a una dirección con USDT. Luego vuelve a abrir la pantalla de envío. Si el
destinatario no tiene USDT, hacen falta 131.000 de energía, que cuestan 5 TRX.

### 2. No tienes TRX en esta billetera

La energía se puede comprar para cualquier dirección activada y pagarse desde cualquier otra: en
[Comprar energía TRON](/es/buy-tron-energy/) pon tu dirección como receptora. Con energía y el ancho de banda gratis del
día, la transferencia necesita 0 TRX.

### 3. Recarga TRX

La forma más sencilla y la más cara: 7 TRX si el destinatario tiene USDT, 14 TRX si no
([de dónde sacarlos](/es/learn/how-to-get-trx-for-fees/)).

### 4. GasFree

TronLink y otras billeteras pueden cobrar la comisión en USDT. Solo funciona con los USDT que están en una dirección
GasFree aparte, así que no libera los que estás viendo ahora
([lo que cuesta](/es/learn/gasfree-tronlink-fee/)).

## «Pero sí tengo TRX»

El mensaje aparece a menudo en billeteras que tienen algo de TRX. Los motivos habituales:

- **El saldo de USDT del destinatario es cero.** La comisión es de 13,03 TRX, no de 6,43. Mira la dirección en
  [Tronscan](https://tronscan.org).
- **Tus TRX están en staking.** Son tuyos, pero la comisión no sale de ahí. Eso sí, los TRX en staking para energía dan
  energía cada día; si están para ancho de banda, no ayudan con los USDT.
- **La billetera guarda una reserva.** Algunas piden bastante más que la comisión. La ayuda de Binance en EE. UU.
  describe una billetera que pide
  [13,5 o 26,7 TRX más](https://support.binance.us/en/articles/18573176-sending-usdt-on-tron-trx-fees-minimums-and-the-reserve).
  Esas cifras corresponden al precio de la energía anterior al 29 de agosto de 2025, que era de 210 SUN; ahora es de
  100. La red quemará 6,43 o 13,03, pero la billetera no te deja empezar con menos de lo que pide. Tener energía en la
  dirección suele bajar esa cifra.
- **Los TRX están en otra dirección o en otra red.** Una app puede tener varias direcciones de TRON. Los TRX deben
  estar en la misma que los USDT.
- **Estás enviando los propios TRX.** El importe y la comisión tienen que caber juntos en el saldo.

## Si la billetera te dejó enviar y la transferencia falló

Es otro caso. La transferencia empezó, los TRX se acabaron a mitad y lo quemado no vuelve. En nuestra muestra de
19.699 transferencias de USDT del 22 al 24 de diciembre de 2026, les pasó a 24
([lo que cuesta y cómo arreglarlo](/es/learn/tron-out-of-energy-error/)).

## No pagues a nadie por «desbloquear» la billetera

Que falte la comisión no es un bloqueo. Si un «agente de soporte» te pide enviar TRX para descongelar tus USDT, o tu
frase de recuperación para ayudarte, es una estafa. Lo mismo con las billeteras que se comparten en chats, con USDT
dentro y a las que «solo les falta TRX» ([cómo funciona esa trampa](/es/learn/tron-multisig-scam/)).

*Cifras: la energía por transferencia y los precios de la quema son los de la propia red, leídos el 24 de diciembre de
2026.*
