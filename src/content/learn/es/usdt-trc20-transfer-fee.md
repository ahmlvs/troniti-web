---
title: "Comisión por transferencia de USDT TRC-20: lo que pagas y cómo pagar menos"
description: "Un envío de USDT en TRON quema 6,43 TRX (13,03 si el destinatario no tiene USDT) y 0,345 por ancho de banda. Medido en 14.408 envíos; 4 formas de pagar menos."
updated: 2026-12-10
tags: ["fees", "energy"]
section: send
order: 1
figure:
  title: "una transferencia de USDT, diciembre de 2026"
  lines:
    - { l: "el destinatario tiene USDT", r: "64.285 de energía" }
    - { l: "el destinatario no tiene", r: "130.285 de energía" }
    - { l: "sin energía: se quema", r: "6,43 / 13,03 TRX", tone: "bad" }
    - { l: "+ ancho de banda, agotados los 600 gratis", r: "0,345 TRX", tone: "bad" }
    - { l: "energía alquilada, esta semana", r: "~1–2 TRX", tone: "ok" }
    - { l: "alquiler en troniti, sin registro", r: "2,5 TRX", tone: "accent" }
---

*Las cifras de hoy están en la [página del precio de la energía TRON](/es/tron-energy-price/),
actualizada cada hora. Este artículo explica de dónde salen.*

En TRON no existe una «comisión de USDT» fija. Una transferencia es una llamada al contrato
inteligente de USDT, y esa llamada consume [dos recursos de la red](/es/learn/tron-energy-vs-bandwidth/): **energía** para ejecutar el
contrato y **ancho de banda** para los bytes de la transacción. Si tu billetera los tiene, la
transferencia no cuesta ningún TRX. Si no, la red quema TRX de tu billetera para cubrir lo que
falta.

Así que la comisión es, en realidad, una cuestión de cómo cubres esos dos recursos. Esto es lo que
cuesta cada opción, medido en la cadena.

## La respuesta corta

| | energía necesaria | se quema sin energía | con energía alquilada |
| --- | --- | --- | --- |
| a una dirección que tiene USDT | 64.285 | **6,43 TRX** | ~1–2 TRX en los proveedores más baratos |
| a una dirección que no tiene | 130.285 | **13,03 TRX** | aproximadamente el doble |
| ancho de banda, en cada transferencia | 345 | 0,345 TRX, si se agotaron los 600 gratis del día | — |

El precio de la quema lo fija la gobernanza de TRON: 100 SUN (0,0001 TRX) por unidad de energía
desde el 29 de agosto de 2025, y 0,001 TRX por byte de ancho de banda. Multiplícalo y obtienes los
6,43 y 13,03 TRX que las billeteras muestran como comisión.

## Por qué la misma transferencia puede costar el doble

Toda transferencia de USDT a una dirección que ya tiene USDT necesita exactamente **64.285** de
energía. Una transferencia a una dirección cuyo saldo de USDT es cero necesita **130.285**: el
contrato crea para ella una nueva entrada de saldo, y escribir almacenamiento nuevo cuesta más que
actualizar uno existente.

El matiz que la mayoría de las explicaciones entiende mal: no se trata de direcciones *nuevas*. Lo
que cuenta es el saldo **en el momento de la transferencia**. Revisamos los destinatarios de 20
transferencias de 130.285 de energía elegidas al azar: **12 ya habían recibido USDT antes.** Sus
saldos simplemente se habían vaciado: una billetera lo había enviado todo, un exchange había barrido
una dirección de depósito. A cada remitente le costó otra vez el precio doble.

En nuestra muestra, **el 24% de todas las transferencias de USDT** fue a una dirección con saldo
cero. Si pagas a personas o depositas en exchanges, cuenta con 130.285 salvo que sepas que el
destinatario tiene USDT ahora mismo: puedes comprobar su saldo en [Tronscan](https://tronscan.org).

## Ancho de banda: los otros 0,345 TRX

Cada transferencia de USDT ocupa unos 345 bytes, así que necesita 345 de ancho de banda. Cada cuenta
de TRON recibe 600 de ancho de banda gratis al día: suficiente para **una** transferencia. Una
segunda transferencia el mismo día no puede usar los 255 que quedan: la red quema en su lugar los
0,345 TRX completos.

El ancho de banda se recupera a lo largo de 24 horas, y los TRX en staking pueden añadir más. En
nuestra muestra, **el 41% de las transferencias de USDT** pagó la quema de 0,345 TRX por ancho de
banda.

Dos detalles más. Una transferencia firmada con más de una clave (una billetera multifirma) o que
lleva una nota (un memo) paga **1 TRX más**, sea cual sea su energía: así fue en el 1,1% de las
transferencias de nuestra muestra. Y pagar la energía también consume ancho de banda. Un pago en TRX
ocupa unos 265 de tus 600 gratis, así que si alquilas energía y envías USDT desde la misma billetera
el mismo día, cuenta con que la propia transferencia queme 0,345 TRX por ancho de banda.

## Quién quema de verdad

Leímos cada transferencia de USDT en 200 bloques repartidos entre el 8 y el 10 de diciembre de 2026:
**14.408 transferencias**.

- El **8,6%** no tenía nada de energía y quemó el precio completo: 6,43 o 13,03 TRX.
- El **9,9%** quemó al menos algo de TRX por energía; la quema mediana fue de 6,43 TRX.
- El resto, unas nueve de cada diez, se pagó entero con energía en staking o alquilada.

Esa transferencia de cada once suma mucho. Al ritmo de nuestra muestra, los remitentes queman unos
**1,6 millones de TRX al día** en transferencias de USDT que podrían haber cubierto con energía.

## Cuatro formas de pagar menos

**1. Alquila energía para la transferencia.** Los proveedores de energía delegan energía a tu
dirección por poco tiempo, normalmente una hora, por una fracción de lo que se quemaría. Esta
semana, los 65.000 de energía más baratos por una hora costaron entre 0,98 y 2,08 TRX, normalmente
unos 1,4 TRX; el punto medio del mercado rondaba los 2,1. La [página de
precios](/es/tron-energy-price/) muestra el precio de cada proveedor, comprobado cada hora. La
mayoría de los proveedores piden una cuenta o un depósito.

En [Alquilar energía TRON](/es/rent-tron-energy/) envías 2,5 TRX desde cualquier billetera y 65.500
de energía llegan a esa misma billetera en unos 15 segundos, sin registro. Con 5 TRX recibes
131.000, suficiente para una transferencia a una dirección sin USDT. Para enviar energía a otra
dirección, o una cantidad exacta, usa la [calculadora de energía](/es/buy-tron-energy/).

**2. Haz staking de TRX para obtener energía.** Con [Stake
2.0](/es/learn/tron-stake-2-0-explained/), cada TRX en staking da hoy unos 9,8 de energía al día.
Una transferencia diaria a una dirección con USDT requiere unos 6600 TRX en staking; una a una
dirección vacía, unos 13.400. Compensa con un volumen alto y constante, y además el stake sigue
[ganando recompensas por votación](/es/tron-staking/).

**3. Paga la comisión en USDT.** Algunas billeteras admiten GasFree, que cobra la comisión en USDT
en lugar de TRX: 1,5 USDT por transferencia, y 3 por la primera de cada billetera, en cada una de
las 400 transferencias de GasFree que leímos el 14 de diciembre. No necesitas ningún TRX, pero los
USDT tienen que estar en la dirección GasFree aparte de la billetera ([cómo funciona, y la
trampa](/es/learn/send-usdt-without-trx/)). A los precios de hoy, sale más barato que quemar y más
caro que alquilar energía.

**4. Envía menos transferencias y más grandes.** La comisión no depende del importe: 10 USDT y
100.000 USDT cuestan la misma energía. Agrupar los pagos reduce la comisión por dólar movido.

## No cometas el error caro

Una transferencia que se queda sin energía no solo cuesta más. Si la billetera no puede quemar
suficientes TRX para cubrir la diferencia, la transferencia **falla, y todo lo que ya consumió se
pierde igualmente**. La forma más común de llegar ahí: alquilar 65.000 de energía y luego enviar a
una dirección que no tiene USDT. Analizamos lo que costaron transferencias fallidas reales en
[OUT_OF_ENERGY en TRON](/es/learn/tron-out-of-energy-error/).

## Lista de comprobación antes de enviar

- ¿El destinatario tiene USDT ahora mismo? Si no, o si no lo sabes, cuenta con 130.285 de energía.
- ¿Tienes la energía en la billetera que envía, propia o alquilada en la última hora?
- ¿Es tu primera transferencia del día desde esa billetera? Si no, reserva 0,345 TRX para el ancho
  de banda.
- ¿Sin energía y sin plan? Ten al menos 6,43 TRX (13,03 para una dirección vacía) más 0,35 para el
  ancho de banda, y 1 TRX más para una billetera multifirma o un memo, o la transferencia puede
  fallar.

*Cómo medimos: cada llamada `transfer` al contrato de USDT en 200 bloques de mainnet, uno de cada
300 entre el 8 y el 10 de diciembre de 2026, leídas con sus recibos desde un nodo completo de
TronGrid. La energía por transferencia, las quemas y el ancho de banda salen directamente de los
recibos. Los precios de la quema son los parámetros actuales de la cadena.*
