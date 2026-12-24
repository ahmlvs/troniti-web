---
title: "¿Enviaste USDT a una dirección o red equivocada? Qué se puede recuperar"
description: "Una transferencia en TRON no se cancela, pero los USDT no siempre se pierden. Seis casos: otra red, tu dirección, un exchange, un desconocido, el contrato."
updated: 2026-12-24
publish: 2027-03-08
tags: ["errors", "safety"]
section: safety
order: 4
figure:
  title: "los USDT fueron al sitio equivocado"
  lines:
    - { l: "tu propia dirección, otra red", r: "casi siempre recuperables", tone: "ok" }
    - { l: "un exchange, otra red u otro token", r: "a menudo, pagando" }
    - { l: "la dirección de un desconocido", r: "solo si los devuelve", tone: "bad" }
    - { l: "el propio contrato de USDT", r: "casi nunca", tone: "bad" }
    - { l: "«servicios de recuperación»", r: "no pagues por adelantado", tone: "accent" }
---

**La respuesta corta:** nadie puede cancelar una transferencia en TRON, ni Tronscan ni tu billetera. Lo que importa es **quién tiene la clave de la dirección** a la que fueron los USDT. Si la tienes tú, el dinero está ahí, solo que en otra red. Si la tiene un exchange, su soporte a menudo puede devolverlo cobrando. Si es de un
desconocido, solo puede él.

Primero abre la transferencia en el explorador y mira [si salió bien](/es/learn/check-usdt-trc20-transaction-tronscan/), a qué dirección fue y en qué red. Una transferencia fallida no movió nada.

## Caso 1. Tu propia billetera, otra red

*Retiraste por BNB Smart Chain y los esperabas en TRON.* El exchange te habría pedido una dirección `0x…`, así que probablemente pegaste una de tu propia billetera. Los USDT están ahí: abre la misma billetera, cambia a esa red y añade el token USDT. Para moverlos necesitas un poco de la moneda de esa red: BNB, ETH u otra.

Las direcciones `0x…` de Ethereum, BNB Smart Chain, Polygon, Arbitrum y redes parecidas comparten una misma clave, así que sirve cualquiera. Una dirección `T…` sale de la misma frase de recuperación, pero a su manera: busca los USDT en la red que elegiste de verdad.

## Caso 2. La dirección de un exchange, otra red u otro token

La clave la tiene el exchange, así que mandan sus reglas y su precio. Busca «depósito no acreditado» o «recuperación» en su centro de ayuda y ten a mano el TXID. Por ejemplo, la tabla de KuCoin pide 80 USDT por un token que no lista en una red admitida y de 200 a 500 USDT si la red no está admitida. Ninguno promete que salga
bien.

Si la cantidad es menor que la comisión, no merece la pena.

## Caso 3. Un depósito por debajo del mínimo

Algunos exchanges acumulan los depósitos pequeños hasta llegar al mínimo y otros no los abonan nunca. Lee sus reglas antes de enviar más. En diciembre de 2026 el mínimo era 1 USDT en KuCoin y HTX y 0,01 en Binance y Bitget.

## Caso 4. La dirección de un desconocido

Solo el dueño de esa dirección puede devolver los USDT.

- Si sabes quién es, escríbele con el TXID.
- Si es una dirección de tu historial que solo se parece a la correcta, es de un estafador
  ([cómo funciona el truco](/es/learn/usdt-trc20-address/)). Ve pronto a la policía con el TXID y envía lo mismo a Tether y al exchange al que vaya después el dinero. Tether puede congelar USDT, normalmente a petición de la policía: solo en el último mes congeló 419 direcciones en TRON.

Un error al teclear es casi imposible: una dirección de TRON lleva una suma de control y la billetera rechaza una mal escrita.

## Caso 5. El contrato de USDT u otro contrato

Hay quien copia `TR7NHq…jLj6t`, la dirección del token, en lugar de la del destinatario. El 24 de diciembre de 2026 había 909.257 USDT en ella. Nadie tiene la clave de esa dirección. Tether dice que puede ayudar a recuperar tokens «en ciertos casos limitados y a su entera discreción», cobrando. Si es mucho, escríbeles desde
tether.to. Si es poco, dalo por perdido.

## Caso 6. Una dirección que nunca se ha usado

No pasa nada. Se pueden recibir USDT en una dirección sin activar. Si es tuya, [envíale un poco de TRX](/es/learn/do-you-need-trx-to-receive-usdt/) y funcionará.

## Cuidado con los «servicios de recuperación»

Tras un error así, enseguida aparecen personas que prometen «revertir la transacción»: en comentarios, en chats, por privado. No pueden. Quieren un pago por adelantado, tu frase de recuperación o tu firma. Los únicos que de verdad pueden devolver el dinero son el dueño de la dirección, el exchange y, rara vez, Tether.

## Para que no vuelva a pasar

1. La red y la dirección coinciden: `T…` es TRON, `0x…` no.
2. Compara la dirección entera después de pegarla.
3. A un destinatario nuevo, [envíale primero un poco](/es/learn/withdraw-usdt-from-exchange-to-wallet/).

*Fuentes: la tabla de comisiones de recuperación de KuCoin (actualizada el 16 de diciembre de 2025) y la página de comisiones de Tether, leídas el 24 de diciembre de 2026; depósitos mínimos de los datos públicos de los exchanges; el saldo del contrato y el número de congelaciones, de la cadena.*
