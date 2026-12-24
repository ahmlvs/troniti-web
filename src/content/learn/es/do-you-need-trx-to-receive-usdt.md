---
title: "¿Necesitas TRX para recibir USDT TRC-20? No, pero sí para enviarlos"
description: "Recibir USDT en TRON es gratis y no pide TRX, ni siquiera en una dirección nueva. Qué necesitas para enviarlos después y cómo abaratarlo a quien te paga."
updated: 2026-12-24
publish: 2027-02-15
tags: ["fees", "basics"]
section: send
order: 9
figure:
  title: "USDT TRC-20: recibir y enviar"
  lines:
    - { l: "recibir USDT con 0 TRX", r: "funciona", tone: "ok" }
    - { l: "recibir en una dirección nueva", r: "funciona", tone: "ok" }
    - { l: "quién paga la comisión", r: "quien envía" }
    - { l: "reenviarlos desde una dirección nueva", r: "antes hay que activarla", tone: "bad" }
    - { l: "reenviarlos sin TRX", r: "energía desde otra billetera", tone: "accent" }
---

**La respuesta corta:** no. Recibir USDT TRC-20 no te cuesta nada y no necesita TRX. Toda la comisión la paga quien envía. El TRX, o la energía, solo hace falta cuando **tú** quieres enviar esos
USDT a otro sitio.

## Qué pasa cuando llegan USDT

Tu saldo de USDT es una línea dentro del contrato de USDT, junto a tu dirección. La transferencia de quien envía cambia esa línea y paga por ello. Tu billetera no hace nada, y ni siquiera tiene
que estar conectada.

Funciona incluso con una dirección que nadie ha usado. En 12 bloques que leímos el 14 de diciembre de 2026, 291 transferencias llegaron a un saldo de cero, y 42 de esas direcciones seguían sin
activar en la red después. Los USDT estaban ahí igualmente.

## Qué necesitas para enviarlos después

| qué necesitas | por qué | cómo conseguirlo |
| --- | --- | --- |
| una dirección **activada** | la red no conoce una dirección que nunca ha recibido TRX | cualquier cantidad de TRX; quien la envía paga 1,1 TRX por la activación |
| **energía**, o 6,43 TRX para quemar | hay que ejecutar el contrato de USDT; 13,03 TRX si tu destinatario no tiene USDT | [alquílala por 2,5 TRX](/es/rent-tron-energy/) o quema TRX |
| **ancho de banda** 345 | el tamaño de la transacción | gratis una vez al día, o 0,345 TRX |

Así que, antes de pedir USDT en una billetera nueva, pide también un poco de TRX o retíralo de un exchange:
[cómo conseguir TRX para comisiones](/es/learn/how-to-get-trx-for-fees/). Con unos 3 TRX basta si alquilas la energía.

**¿Ya están los USDT y no hay TRX?** Aún puedes sacarlos. Si la dirección ha recibido TRX alguna vez, se le puede
[comprar energía desde cualquier otra billetera](/es/buy-tron-energy/), y entonces la transferencia no quema nada:
[tres formas de enviar USDT sin TRX](/es/learn/send-usdt-without-trx/).

## Abarátaselo a quien te paga

La comisión de quien envía depende de **tu** saldo. Si tienes algo de USDT, la transferencia necesita 64.285 de energía; si tienes cero, 130.285. Quemando TRX son 6,43 frente a 13,03.

Si te pagan con regularidad, **deja un poco de USDT en la dirección**. Con 0,01 USDT ya se mantiene el precio bajo. En diciembre, una de cada cinco transferencias que leímos fue a un saldo vacío y
le costó el doble a quien la envió.

## Comprueba esto antes de dar la dirección

- **La red es TRON (TRC20)** y la dirección empieza por `T`. Si te pagan por otra red, los USDT no estarán ahí
  ([qué hacer entonces](/es/learn/usdt-sent-to-wrong-address-or-network/)).
- **Es la dirección de tu billetera o la de depósito de tu exchange.** Un exchange puede tener un depósito mínimo: por ejemplo, 1 USDT en KuCoin y HTX.
- **La copiaste, no la escribiste**, y quien paga la comparó entera.
- **Los USDT TRC-20 no necesitan memo ni tag.**

## Si alguien dice que tienes que pagar para recibir

«Envía 50 TRX para desbloquear tus USDT», «paga la activación para liberar la transferencia», «tu billetera debe tener 100 USDT para recibir». Todo es un fraude. La red nunca le pide nada a quien
recibe. Pide el hash de la transacción y [compruébalo en Tronscan](/es/learn/check-usdt-trc20-transaction-tronscan/): si no está ahí, nadie ha enviado nada.

*Cómo lo medimos: la activación, en 12 bloques del 14 de diciembre de 2026, con las cuentas leídas unos minutos después; la energía, en 19.661 transferencias de USDT del 22 al 24 de diciembre, el
20 % a un saldo de cero.*
