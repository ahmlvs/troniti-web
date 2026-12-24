---
title: "Comisión de TronLink por enviar USDT: cuánto TRX y cómo pagar menos"
description: "TronLink no cobra nada: sin energía, enviar USDT quema 6,43 o 13,03 TRX. Cómo leer la pantalla de confirmación y enviar por menos."
updated: 2026-12-24
publish: 2027-01-28
tags: ["fees", "energy"]
section: send
order: 8
figure:
  title: "enviar USDT desde TronLink"
  lines:
    - { l: "comisión propia de TronLink", r: "0", tone: "ok" }
    - { l: "sin energía, el destinatario tiene USDT", r: "6,43 TRX", tone: "bad" }
    - { l: "sin energía, el destinatario no tiene", r: "13,03 TRX", tone: "bad" }
    - { l: "ancho de banda gratis agotado", r: "+0,345 TRX" }
    - { l: "con energía en la billetera", r: "0 TRX", tone: "ok" }
    - { l: "troniti, antes de enviar", r: "2,5 TRX", tone: "accent" }
---

**La respuesta corta:** TronLink no cobra por la transferencia; cobra la red TRON. Enviar USDT quema **6,43 TRX** si el destinatario ya
tiene USDT y **13,03 TRX** si no tiene. Si hay energía en tu billetera, la red la usa primero y no quema nada. Para pagar menos en
TronLink, la energía tiene que estar ahí **antes** de pulsar Enviar.

## Energía y ancho de banda en TronLink

TronLink muestra dos recursos junto a tu saldo.

- **La energía** paga la ejecución del contrato de USDT: 64.285 para un destinatario con USDT y 130.285 para uno sin ellos. Una
  billetera nueva tiene cero. Se consigue haciendo staking de TRX o alquilándola.
- **El ancho de banda** paga el tamaño de la transacción: 345 por una transferencia de USDT. Cada billetera activada recibe 600 al
  día gratis, lo justo para una.

Lo que falte se quema de tus TRX: 100 SUN por unidad de energía y 1.000 SUN por unidad de ancho de banda. De ahí salen los 6,43 y los
0,345.

## Lee la pantalla de confirmación antes de firmar

| lo que muestra TronLink | qué significa |
| --- | --- |
| unos 6,4 TRX | sin energía; el destinatario tiene USDT |
| unos 13 TRX | sin energía; el destinatario no tiene USDT ahora |
| recursos y 0 TRX | tu energía y tu ancho de banda lo cubren |
| 0,345 TRX | hay energía, pero se acabó el ancho de banda gratis de hoy |
| un aviso de que falta TRX o energía | para: [una transferencia fallida también cuesta](/es/learn/tron-out-of-energy-error/) |

La cifra es una estimación de ese momento. Si el destinatario gasta sus últimos USDT antes de que llegue tu transferencia, hará falta el
doble de energía.

## Cómo enviar USDT desde TronLink por menos

1. **Mira al destinatario.** Abre su dirección en [Tronscan](https://tronscan.org). Si tiene algo de USDT, bastan 65.000 de energía. Si
   tiene cero, necesitas 131.000.
2. **Alquila la energía desde esta misma billetera.** En [alquilar energía TRON](/es/rent-tron-energy/) envía 2,5 TRX por 65.500 de energía
   o 5 TRX por 131.000. Llega en unos 15 segundos y dura una hora.
3. **Mira la energía en TronLink.** Espera a que cambie el número.
4. **Envía los USDT.** La pantalla de confirmación debería mostrar recursos en lugar de 6,43 TRX.

Deja unos 0,5 TRX en la billetera para el ancho de banda. En total son unos 2,85 TRX en vez de 6,43, o 5,35 en vez de 13,03.

¿Envías desde una billetera sin TRX? Entra con TronLink en [comprar energía TRON](/es/buy-tron-energy/), pon esa billetera como
destinataria y paga desde otra. ¿Muchas transferencias al día? Compara [staking y alquiler](/es/learn/tron-energy-per-trx-staked/).

## GasFree en TronLink

TronLink también admite GasFree: no hace falta TRX y la comisión es de 1,5 USDT por transferencia. Solo funciona con USDT guardados en una
dirección GasFree aparte. Si el destinatario tiene USDT, cuesta más o menos el doble que la energía alquilada; si no tiene, casi lo mismo
([cómo funciona GasFree](/es/learn/gasfree-tronlink-fee/)).

## Dos cosas con las que tener cuidado

- **Las ofertas de «energía gratis» que piden una firma.** Nadie necesita tu firma, tu permiso ni tu frase de recuperación para darte
  energía. Basta la dirección. Si te piden firmar un *approve* o un *cambio de permisos*, es una forma de quitarte los tokens
  ([cómo comprobarlo](/es/learn/revoke-tron-token-approval/)).
- **Las apps falsas.** Instala TronLink solo desde tronlink.org o con el enlace que hay allí a tu tienda de apps.

*Fuentes: energía por transferencia, contada en 19.661 transferencias de USDT del 22 al 24 de diciembre de 2026: el 80 % usó 64.285 y el
20 %, 130.285. Los precios son los parámetros actuales de la red. Nuestro precio está en la página de alquiler.*
