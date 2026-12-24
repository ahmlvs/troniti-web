---
title: "Comisión de USDT TRC-20 en Trust Wallet: por qué 6 o 13 TRX y cómo bajarla"
description: "Enviar USDT TRC-20 desde Trust Wallet quema 6,43 TRX, o 13,03 si el destinatario no tiene USDT. Qué hace su alquiler con Tronify y cómo pagar menos."
updated: 2026-12-24
publish: 2026-12-28
tags: ["fees", "energy"]
section: send
order: 5
figure:
  title: "USDT TRC-20 desde Trust Wallet"
  lines:
    - { l: "el destinatario tiene USDT", r: "6,43 TRX", tone: "bad" }
    - { l: "el destinatario no tiene", r: "13,03 TRX", tone: "bad" }
    - { l: "alquiler integrado (Tronify)", r: "hasta un 40 % menos" }
    - { l: "la energía ya está en tu billetera", r: "0 TRX", tone: "ok" }
    - { l: "alquiler en troniti, antes de enviar", r: "2,5 TRX", tone: "accent" }
---

**La respuesta corta:** esta comisión no la pone Trust Wallet, sino la red TRON. Sin energía en tu
dirección, una transferencia de USDT quema **6,43 TRX** si el destinatario ya tiene USDT y **13,03 TRX** si
no tiene. Suma 0,345 TRX si hoy ya has enviado algo. Si hay energía en tu dirección, la red la usa primero y
no quema nada por esa parte.

## Qué significa la comisión que ves

| la comisión en pantalla | por qué |
| --- | --- |
| unos 6,4 TRX | el destinatario tiene USDT y tú no tienes energía |
| unos 6,8 TRX | lo mismo, y ya gastaste el ancho de banda gratis de hoy |
| unos 13 TRX | el saldo de USDT del destinatario es cero ahora mismo |
| unos 3–4 TRX, o un importe en USDT | Trust Wallet está alquilando la energía por ti |
| 0, o 0,345 TRX | tu billetera ya tiene energía suficiente |

El importe no cambia nada: 5 USDT y 50.000 USDT necesitan la misma energía. Lo que duplica la comisión es el
saldo del destinatario. Escribir en el contrato un primer saldo de USDT cuesta 130.285 de energía en lugar
de 64.285 ([cómo se forma la comisión](/es/learn/usdt-trc20-transfer-fee/)).

## Trust Wallet puede alquilar la energía por su cuenta

Desde el 31 de octubre de 2025, Trust Wallet trabaja con Tronify, un proveedor de energía. Cuando alquilar
sale más barato que quemar, la app lo hace en la misma pantalla de envío, elige si se paga en TRX o en USDT
y muestra el total antes de confirmar. Según Trust Wallet, el ahorro es de
[hasta un 40 %](https://trustwallet.com/blog/announcements/smarter-tron-transfers). En un envío de 6,43 TRX,
eso son unos 3,9 TRX.

Es cómodo y no hay que configurar nada. Pero no es el precio más bajo: este mes los proveedores más baratos
pedían de media unos 1,5 TRX por la misma energía ([precios de ahora](/es/tron-energy-price/)).

**«Renting energy with Tronify has failed».** Esta vez la app no pudo conseguir la energía. Tus USDT no se
han movido. Puedes enviar con la comisión normal de la red si tienes TRX suficientes (6,43 o 13,03, más
0,35), probar más tarde o poner tú la energía en la billetera, como se explica abajo.

## Cómo pagar menos: primero la energía, luego el envío

1. **Mira al destinatario** en [Tronscan](https://tronscan.org). Si tiene algo de USDT, necesitas 65.000 de
   energía. Si tiene cero, 131.000.
2. **Alquila la energía desde esa misma dirección de Trust Wallet.** En
   [Alquilar energía TRON](/es/rent-tron-energy/) envía 2,5 TRX por 65.500 de energía, o 5 TRX por 131.000.
   Llega a la billetera que pagó en unos 15 segundos y dura una hora. Sin cuenta y sin conectar la billetera.
3. **Vuelve a abrir la pantalla de envío** para que la app recalcule la comisión, y compruébala antes de
   confirmar.
4. Envía los USDT dentro de esa hora.

Guarda unos 0,5 TRX de más: el pago de la energía gasta parte de tu ancho de banda gratis del día, así que la
transferencia de USDT quemará 0,345 TRX. En total, unos 2,85 TRX en lugar de 6,43.

## Si no tienes nada de TRX en Trust Wallet

Aun así puedes enviar. La energía se puede comprar **para** tu dirección y pagarse desde cualquier otra
billetera: en [Comprar energía TRON](/es/buy-tron-energy/) pon tu dirección de Trust Wallet como receptora. Si
la dirección nunca ha recibido TRX, antes hay que activarla
([las tres formas de enviar USDT sin TRX](/es/learn/send-usdt-without-trx/)).

## Antes de confirmar

- **La red es TRON.** La dirección empieza por `T` y el token lleva la etiqueta TRC20. Los USDT de BNB Smart
  Chain o de Ethereum son otro token, con otra comisión.
- **La dirección la has copiado del destinatario**, no de tu historial: ahí es donde los estafadores dejan
  direcciones parecidas ([cómo comprobar una dirección](/es/learn/usdt-trc20-address/)).
- **Hay energía o TRX suficientes.** Si se queda corta, la transferencia falla y la energía y los TRX que
  gastó no vuelven ([lo que cuesta una transferencia fallida](/es/learn/tron-out-of-energy-error/)).

*De dónde salen las cifras: la energía por transferencia y el precio de la quema están leídos en la cadena
(24 de diciembre de 2026: 100 SUN por unidad de energía). La función de Tronify, según la describe Trust
Wallet en su página actualizada el 19 de agosto de 2026. Los precios de los proveedores son nuestras lecturas
de cada hora en las últimas cuatro semanas.*
