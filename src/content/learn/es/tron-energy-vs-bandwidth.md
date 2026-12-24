---
title: "Energía y ancho de banda en TRON: qué paga cada uno y cuál necesitas"
description: "La energía paga la ejecución de un contrato; el ancho de banda, el tamaño de la transacción. Qué gasta enviar TRX o USDT, qué es gratis y por qué te cobran."
updated: 2026-12-24
publish: 2027-03-04
tags: ["energy", "basics"]
section: energy
order: 1
figure:
  title: "lo que gasta una transacción en TRON"
  lines:
    - { l: "enviar TRX", r: "unos 270 de ancho de banda, 0 energía", tone: "ok" }
    - { l: "enviar USDT", r: "345 + 64.285 de energía", tone: "bad" }
    - { l: "enviar USDT a una dirección vacía", r: "345 + 130.285", tone: "bad" }
    - { l: "gratis para cada billetera", r: "600 de ancho de banda al día", tone: "ok" }
    - { l: "energía gratis", r: "ninguna", tone: "accent" }
---

**La respuesta corta:** el **ancho de banda** paga el tamaño de una transacción, y todas lo necesitan. La **energía** paga la ejecución de un contrato inteligente, y solo hace falta al llamar a uno. Enviar TRX usa únicamente ancho de banda. Enviar USDT usa los dos, porque USDT es un contrato. Tienes
600 de ancho de banda gratis al día y nada de energía gratis: por eso enviar USDT cuesta TRX y enviar TRX casi no cuesta.

## Uno al lado del otro

| | ancho de banda | energía |
| --- | --- | --- |
| paga por | los bytes de una transacción | el trabajo de un contrato |
| hace falta en | todas las transacciones | USDT, intercambios, permisos, cualquier contrato |
| gratis | 600 al día por billetera activada | nada |
| precio si se acaba | 1.000 SUN cada uno (0,001 TRX) | 100 SUN cada una (0,0001 TRX) |
| un TRX en staking da | 1,62 al día | 9,74 al día |
| se recupera | poco a poco en 24 horas | poco a poco en 24 horas |
| se puede alquilar | sí, rara vez hace falta | sí, es lo que se alquila |

## Lo que gastan las acciones habituales

| acción | ancho de banda | energía | se quema sin recursos |
| --- | --- | --- | --- |
| enviar TRX | 265–268 | 0 | 0,27 TRX |
| enviar USDT, el destinatario tiene USDT | 345 | 64.285 | 6,77 TRX |
| enviar USDT, el destinatario no tiene | 345 | 130.285 | 13,37 TRX |
| primer permiso (approve) a un contrato | unos 345 | 99.764 | 10,3 TRX |
| prestar energía a otra billetera | 281 | 0 | 0,28 TRX |

La primera transacción del día suele caber en los 600 gratis, así que su ancho de banda no cuesta nada. Por eso ves 6,43 TRX en la primera transferencia de USDT y 6,77 en la segunda.

## La regla que sorprende: el ancho de banda es todo o nada

El ancho de banda viene de dos sitios separados: el de tu staking (o el que te prestan) y los 600 gratis. Una transacción tiene que caber **entera** en uno de los dos. Si tienes 200 de staking y 300 gratis, una transacción de 345 no cabe en ninguno y quemas 0,345 TRX por toda ella.

**La energía es distinta.** La red usa la que tengas y quema TRX solo por lo que falta. Con 40.000 de energía, una transferencia de 64.285 quema 2,43 TRX en vez de 6,43.

Eso responde a dos preguntas frecuentes:

- *«Tengo energía, ¿por qué pagué 0,345 TRX?»* Era el ancho de banda. Los 600 gratis al día alcanzan para una transferencia de USDT, no para dos.
- *«Alquilé 65.000 de energía, ¿por qué se quemó TRX?»* El destinatario no tenía USDT y la transferencia necesitaba 130.285.

## ¿Cuál necesitas?

- **Solo envías TRX:** ninguno. El ancho de banda gratis da para dos transferencias al día.
- **Envías USDT:** energía. Es el 95 % del coste. [Alquila 65.500 por 2,5 TRX](/es/rent-tron-energy/) y guarda 0,5 TRX para el ancho de banda.
- **Envías USDT muchas veces al día:** energía, y después también ancho de banda: 0,345 TRX por transferencia se acaban notando. Ahí empieza a compensar el [staking](/es/learn/tron-energy-per-trx-staked/) para ancho de banda.
- **Haces staking de TRX para ganar:** energía. Ahí está la [demanda de alquiler](/es/learn/how-much-does-tron-energy-rental-pay/).

## Cómo ver los tuyos

Billeteras como TronLink muestran las dos cifras debajo del saldo. En [Tronscan](https://tronscan.org), abre tu dirección y mira Resources: lo que tienes ahora y el máximo diario. «Energía 0» en una billetera nueva es normal.
[Todas las formas de conseguir energía](/es/learn/how-to-get-tron-energy/).

*Cómo lo medimos: tamaños y energía de las transacciones correctas en 240 bloques del 22 al 24 de diciembre de 2026; los precios y repartos son los parámetros de la red el 24 de diciembre.*
