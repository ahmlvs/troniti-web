---
title: "¿Está congelada una dirección de USDT? Cómo mirar la lista de Tether en TRON"
description: "Tether puede congelar USDT en cualquier dirección de TRON: hoy hay 8.738 congeladas. Cómo comprobarlo gratis, qué bloquea y qué hacer."
updated: 2026-12-24
publish: 2027-02-04
tags: ["safety", "basics"]
section: safety
order: 5
figure:
  title: "congelaciones de USDT en TRON, 24 de diciembre de 2026"
  lines:
    - { l: "direcciones congeladas desde 2020", r: "9.748" }
    - { l: "siguen congeladas", r: "8.738", tone: "bad" }
    - { l: "en los últimos 30 días", r: "419", tone: "bad" }
    - { l: "descongeladas, en total", r: "1.024 veces", tone: "ok" }
    - { l: "USDT destruidos tras congelar", r: "1.180 millones", tone: "bad" }
    - { l: "comprobar una dirección", r: "gratis, sin billetera", tone: "accent" }
---

**La respuesta corta:** abre el contrato de USDT en [Tronscan](https://tronscan.org/#/contract/TR7NHqjeKQxGTCi8q8ZY4pL8otSzgjLj6t), entra en
Contract y luego en Read Contract, busca `isBlackListed`, pega la dirección y ejecuta la consulta. **True** (o 1) significa que Tether la ha
congelado. **False** (o 0) significa que ahora no lo está. Es gratis y no tienes que conectar ninguna billetera.

## Qué es una congelación

USDT es un contrato que controla Tether, y el contrato tiene una lista negra. Tether puede añadir cualquier dirección, normalmente a petición de la
policía, de un juez o por una lista de sanciones. La red TRON no lo hace ni puede deshacerlo.

Para quien tiene la dirección, se ve así:

| acción | en una dirección congelada |
| --- | --- |
| enviar USDT | falla, pagues lo que pagues |
| recibir USDT | funciona, y los nuevos también quedan atrapados |
| enviar TRX y otros tokens | funciona |
| ver el saldo de USDT | sigue ahí, hasta que Tether lo destruya |

Ni la energía, ni el TRX, ni otra billetera ayudan: es el propio contrato el que se niega.

## Con qué frecuencia pasa

Leímos todas las congelaciones que el contrato de USDT en TRON ha registrado desde junio de 2020.

| año | congelaciones |
| --- | --- |
| 2020–2021 | 38 |
| 2022 | 315 |
| 2023 | 275 |
| 2024 | 1.225 |
| 2025 | 3.509 |
| 2026, hasta el 24 de diciembre | 4.425 |

En total, 9.787 congelaciones de 9.748 direcciones: algunas se congelaron dos veces. En el último mes fueron unas 14 al día. Frente a los
millones de direcciones con USDT es poco, pero desde 2024 crece cada año.

- **Algunas se levantan.** Hubo 1.024 retiradas de la lista, 732 de ellas en 2026. La mitad tardó menos de 49 días.
- **Otras acaban para siempre.** Tether destruyó los USDT de direcciones congeladas 1.359 veces, 1.180 millones en total, normalmente para volver a
  emitirlos a otra persona. La mitad ocurrió en los 153 días siguientes a la congelación.

## Cómo comprobar una dirección, paso a paso

1. Copia la dirección. Empieza por `T`.
2. Abre el contrato de USDT en Tronscan: `TR7NHqjeKQxGTCi8q8ZY4pL8otSzgjLj6t`. Compara la dirección entera del contrato: hay tokens USDT falsos.
3. Contract → Read Contract → `isBlackListed`.
4. Pega la dirección, ejecuta la consulta y lee true o false.

**Compruébalo antes de una operación grande o poco habitual**: antes de aceptar USDT de un desconocido, comprarlos en efectivo o enviar mucho. Mira
también la dirección **a la que** envías: los USDT enviados a una dirección congelada quedan atrapados para los dos. Nosotros hacemos la misma
comprobación: [nuestra tienda de energía](/es/buy-tron-energy/) no vende energía a una dirección congelada, porque la transferencia fallaría.

## Lo que esta comprobación no te dice

Un «false» quiere decir «no congelada en este momento». No dice de dónde vienen los USDT. Si te llegan USDT robados, la congelación puede llegar más
tarde. Los «controles AML» de pago dan una puntuación de riesgo, que es una estimación y no una garantía.

**Cuidado con los comprobadores falsos.** Para comprobarlo de verdad basta la dirección. Una web o un bot que te pide conectar la billetera, firmar algo o
enviar un pago de prueba para «verificar que tus USDT están limpios» está ahí para quitártelos.

## Si tu propia dirección está congelada

1. **No recibas más USDT en ella** y avisa a quien te paga.
2. **Mueve tus TRX y otros tokens** si los necesitas. No están congelados.
3. **Reúne papeles**: de dónde vienen los USDT, contratos, extractos de exchanges, mensajes, hashes de transacciones.
4. **Escribe a Tether** desde tether.to y pregunta qué autoridad pidió la congelación. Si la hay, la respuesta está ahí, y un abogado ayuda.
5. **No pagues a nadie que prometa descongelarla.** Solo Tether puede quitar una dirección de la lista.

*Cómo lo medimos: todos los eventos `AddedBlackList`, `RemovedBlackList` y `DestroyedBlackFunds` del contrato de USDT en TRON, del 26 de junio de 2020 al
24 de diciembre de 2026. Una dirección cuenta como congelada si su último evento es una congelación. Probamos la consulta con una dirección congelada
y otra limpia.*
