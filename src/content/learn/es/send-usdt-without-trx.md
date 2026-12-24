---
title: "Cómo enviar USDT sin TRX: tres formas y lo que cuesta cada una"
description: "¿USDT en TRON pero sin TRX? Con energía de otra billetera se envía por 0 TRX; GasFree cobra 1,5 USDT. Lo que cuesta cada forma, medido en la cadena."
updated: 2026-12-14
tags: ["fees", "energy"]
section: send
order: 3
figure:
  title: "USDT y 0 TRX, diciembre de 2026"
  lines:
    - { l: "sin energía ni TRX", r: "no sale", tone: "bad" }
    - { l: "+ energía desde otra billetera", r: "sale, 0 TRX", tone: "ok" }
    - { l: "su ancho de banda: 600 gratis al día", r: "una transferencia", tone: "ok" }
    - { l: "GasFree: la comisión en USDT", r: "1,5 USDT, la primera 3" }
    - { l: "compra en troniti, a cualquier dirección", r: "2,49 TRX", tone: "accent" }
---

*¿Lo necesitas ya? Pide energía para tu dirección en [Comprar energía TRON](/es/buy-tron-energy/) y
paga desde cualquier billetera que tenga TRX: 2,49 TRX cubren una transferencia a una dirección que
tiene USDT. Después tu billetera envía con cero TRX.*

Tienes USDT en TRON, no tienes TRX y la billetera no deja enviar. No es un fallo. Una transferencia
de USDT es una llamada a un contrato inteligente, y la llamada consume dos recursos de la red:
**energía** para ejecutar el contrato y **ancho de banda** para los bytes de la transacción. Una
billetera que no tiene ninguno de los dos paga quemando TRX, y una billetera sin TRX no tiene nada
que quemar.

Pero la transferencia no necesita TRX como tal. Necesita los recursos. Estas son las tres formas de
sacar USDT de una billetera sin TRX, lo que cuesta cada una hoy y la comprobación que conviene hacer
primero.

## La respuesta corta

| | tu billetera necesita | una transferencia cuesta | ¿para USDT que ya tiene? |
| --- | --- | --- | --- |
| energía enviada desde otra billetera | estar activada | **2,49 TRX**, pagados por cualquier billetera | sí |
| GasFree: la comisión en USDT | nada | **1,5 USDT**, 3 la primera vez | no |
| unos pocos TRX y luego alquilar energía | unos 3 TRX | 2,5 TRX + 0,35 por ancho de banda | sí |
| sin energía: quemar TRX | 6,43 TRX o más | 6,43 TRX, + 0,35 por ancho de banda | sí |

Los precios son para una transferencia a una dirección que tiene USDT. Una transferencia a una
dirección sin USDT necesita el doble de energía: 5 TRX en troniti, 13,03 TRX quemados. GasFree cobra
los mismos 1,5 USDT en ambos casos.

## Primero: ¿está activada la dirección?

Una dirección de TRON existe en la cadena solo cuando ha recibido TRX (u otro de los tokens propios
de TRON). Recibir USDT no cuenta: un saldo de USDT es una entrada dentro del contrato de USDT, no en
tu cuenta. En nuestra muestra, **42 de las 291 transferencias** que pagaron USDT a un saldo vacío
fueron a direcciones que seguían sin activar después de recibirlo; una de ellas acababa de recibir
150.000 USDT.

Una dirección sin activar no puede enviar nada, no tiene ancho de banda gratis y ni siquiera puede
recibir energía: TRON se niega a delegar recursos a una cuenta que no existe. (Algunos proveedores
de energía activan primero la dirección y suman el coste a tu pedido.)

Si la dirección nunca ha recibido TRX, no está activada. La solución es una transferencia de TRX a
ella, de cualquier importe. Crear la cuenta le cuesta al **remitente** 1,1 TRX además del importe: 1
TRX por crearla y 0,1 TRX por ancho de banda, o solo 1 TRX si el remitente tiene ancho de banda en
staking. De las 97 transferencias de este tipo que vimos en los mismos bloques, 76 pagaron 1,1 TRX y
20 pagaron 1 TRX.

## Forma 1: energía desde otra billetera — tu billetera gasta 0 TRX

La energía no tiene por qué salir de tu propio stake ni de tu propio pago. Cualquiera puede
delegarla a cualquier dirección activada; eso es todo lo que hace un proveedor de energía cuando
alquilas. Con la energía en tu billetera, la llamada al contrato de USDT no cuesta TRX, y los 345
bytes de ancho de banda de la transacción salen de los 600 que cada cuenta activada recibe gratis
cada día. No se quema nada, así que un saldo cero no bloquea nada.

Las billeteras lo hacen a diario. En 12 bloques del 14 de diciembre de 2026, 688 transferencias de
USDT no quemaron ningún TRX, y **252 de ellas** salieron de billeteras que tenían menos de 1 TRX
cuando las miramos minutos después; cuatro, de billeteras con exactamente 0 ([una de
ellas](https://tronscan.org/#/transaction/b1c4c0924158e2078bc11bc2fbead576eb5ba901e29c00b16a48384bcd5bb5b9):
500 USDT enviados, 0 TRX gastados). Cuando lo comprobamos, solo una de las 229 billeteras detrás de
esas 252 tenía energía propia en staking, por valor de 1 TRX: las demás funcionaron con energía que
otra persona les había delegado.

Cómo hacerlo con troniti:

1. Abre [Comprar energía TRON](/es/buy-tron-energy/), elige tus transferencias y continúa en la app.
   Inicia sesión con TronLink: es una firma, no una transacción, así que no cuesta nada. Puedes
   iniciar sesión con la misma billetera que no tiene TRX.
2. El receptor es tu billetera. Pide 65.000 de energía (2,49 TRX) para una transferencia a una
   dirección que tiene USDT, o 131.000 (5 TRX) para una a una dirección que no tiene.
3. La app muestra un importe exacto de TRX y una dirección a la que pagarlo. Págalo en un plazo de
   15 minutos desde **cualquier billetera que tenga TRX**: otra billetera tuya o la de un amigo.
4. La energía llega a tu billetera en unos 15 segundos y dura una hora. Envía los USDT.

[Alquilar energía TRON](/es/rent-tron-energy/) no sirve aquí: delega la energía a la billetera que
paga, así que encaja con una billetera que tenga unos 3 TRX propios (la forma 3, más abajo).

Tres cosas todavía pueden frenar la transferencia:

- **Poca energía.** Sin TRX que quemar, una transferencia a la que le falta energía falla, y la
  energía que usó se pierde ([lo que cuesta eso](/es/learn/tron-out-of-energy-error/)). Comprueba
  primero el destinatario: si tiene algo de USDT, bastan 65.000; si tiene cero USDT, pide 131.000.
- **El ancho de banda ya está gastado.** Los 600 gratis al día cubren una transferencia de USDT
  (345). Se recuperan poco a poco a lo largo de 24 horas, así que una segunda transferencia desde
  una billetera sin TRX sale unas seis horas después de la primera. Hasta entonces la red la rechaza
  antes de que llegue a la cadena: no se pierde nada, pero tampoco se envía nada.
- **Una billetera multifirma, o un memo.** Cualquiera de los dos añade una comisión de 1 TRX que la
  energía no cubre, así que sin TRX esa transferencia no puede salir.

## Forma 2: GasFree — la comisión sale de tus USDT

[GasFree](/es/learn/gasfree-tronlink-fee/) es el servicio propio de TRON para enviar USDT sin gas. Firmas la transferencia en tu
billetera; un retransmisor la envía y paga su energía y su ancho de banda; la comisión se cobra en
USDT. TronLink lo admite, y también varias billeteras más.

Leímos las 400 transferencias de GasFree más recientes el 14 de diciembre de 2026: 400 en menos de
ocho minutos, todas enviadas por el mismo retransmisor.

- **Todas pagaron 1,5 USDT.** La primera transferencia de GasFree de una billetera pagó **3 USDT**,
  porque además crea en la cadena la dirección GasFree de esa billetera.
- **La comisión es fija.** 5 USDT o 1.853.793 USDT: los mismos 1,5. No se duplica para un
  destinatario sin USDT, como sí pasa con la energía.
- **Nada de TRX**, en ninguna de tus billeteras.

La trampa está en dónde tienen que estar los USDT. GasFree gasta desde tu **dirección GasFree**: una
dirección aparte que la billetera crea para ti, un pequeño contrato que solo mueve fondos con tu
firma. En las 400 transferencias, los USDT salieron de un contrato así, nunca de una billetera
normal. Los USDT de tu dirección normal tienen que moverse allí primero, y ese movimiento es una
transferencia de USDT normal, que necesita energía o TRX. Así que GasFree es una forma de recibir y
enviar USDT de aquí en adelante, no una forma de liberar USDT ya atascados en una billetera sin TRX.

El precio, comparado: con el TRX a 0,279 dólares (14 de diciembre), 1,5 USDT son unos 5,4 TRX. Es un
poco menos que quemar para una transferencia a una dirección con USDT (6,43 TRX) y más o menos el
doble que la energía en troniti (2,49 TRX), pero se acerca a la energía para una transferencia a una
dirección sin USDT (5 TRX), que quemaría 13,03.

## Forma 3: consigue unos pocos TRX en la billetera

La solución más sencilla: pide a quien te envió los USDT que añada algo de TRX, o retira TRX a la
dirección desde un exchange. Si la dirección no estaba activada, esto también la activa, a costa del
remitente.

Cuánto pedir:

- **Unos 3 TRX** para alquilar energía para una transferencia. Envía 2,5 TRX desde esa billetera en
  [Alquilar energía TRON](/es/rent-tron-energy/) y le llegan 65.500 de energía. Guarda el resto:
  pagar la energía consume unos 270 de los 600 de ancho de banda gratis, así que la propia
  transferencia de USDT quema 0,35 TRX por sus 345. Para una dirección sin USDT, envía 5 TRX por
  131.000 de energía.
- **6,43 TRX** para enviar sin nada de energía (13,03 para una dirección sin USDT), más 0,35 si la
  billetera ya ha enviado algo hoy.

## Una trampa que conviene conocer

En los chats, a veces desconocidos comparten la frase de recuperación de una billetera con miles de
USDT y sin TRX, y piden ayuda para moverlos. Es un cebo. Los
[permisos](/es/learn/verify-tron-permission/) de esa billetera están configurados para que solo la
clave del estafador pueda mover fondos: tú envías TRX para la comisión, los USDT no se mueven y un
bot se lleva tus TRX en segundos. Nadie necesita una frase de recuperación, una aprobación ni una
«comisión de desbloqueo» para llevar energía a una billetera. La energía solo necesita la dirección
pública.

## Lista de comprobación antes de enviar

- ¿La dirección ha recibido TRX alguna vez? Si no, alguien tiene que enviarle algo primero.
- ¿El destinatario tiene USDT ahora mismo? Entonces 65.000 de energía; si no, o si no lo sabes,
  131.000.
- ¿La billetera ha enviado algo en las últimas seis horas? Sin TRX, necesita su ancho de banda
  gratis.
- ¿Ha llegado la energía? Mira la energía de la billetera en [Tronscan](https://tronscan.org) o en
  la app de la billetera antes de pulsar enviar.
- Envía dentro de la hora que dura la energía.

*Cómo medimos: GasFree: las 400 llamadas más recientes al contrato controlador de GasFree el 14 de
diciembre de 2026, 14:52–15:00 UTC, leídas con sus recibos y los registros de transferencias de USDT
desde un nodo completo de TronGrid; la comisión es lo que cada llamada pagó a la dirección de
comisiones del retransmisor. Remitentes y destinatarios: cada transferencia de USDT y de TRX en 12
bloques consecutivos esa misma tarde, con las cuentas (saldo, activación, stakes) leídas minutos
después. Las comisiones de activación, memo y multifirma son los parámetros actuales de la cadena.*
