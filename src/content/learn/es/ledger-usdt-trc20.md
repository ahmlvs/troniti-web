---
title: "Ledger y USDT TRC-20: recibir, enviar y cuánto TRX necesitas"
description: "Ledger admite USDT en TRON. Por qué puede que no aparezcan, por qué al enviar pide TRX, si hacen falta los 100 TRX que recomienda y cómo pagar menos."
updated: 2026-12-24
publish: 2027-03-22
tags: ["fees", "basics"]
section: move
order: 5
figure:
  title: "USDT TRC-20 en un Ledger"
  lines:
    - { l: "recibir USDT", r: "gratis, 0 TRX", tone: "ok" }
    - { l: "para que se vean los USDT", r: "la dirección necesita algo de TRX", tone: "bad" }
    - { l: "enviar sin energía", r: "6,43 o 13,03 TRX", tone: "bad" }
    - { l: "lo que Ledger recomienda guardar", r: "100 TRX" }
    - { l: "lo que pide una transferencia con energía", r: "unos 3 TRX", tone: "accent" }
---

**La respuesta corta:** un Ledger puede guardar, recibir y enviar USDT TRC-20. Necesitas la app Tron en el dispositivo y una cuenta Tron en la aplicación de Ledger. La cuenta tiene que recibir un poco de TRX antes de que se vean tus USDT. Enviar cuesta lo mismo que desde cualquier otra billetera: 6,43 o 13,03 TRX sin
energía, o unos 2,85 TRX si antes alquilas energía.

## Prepararlo y recibir

1. Instala la app **Tron** en el dispositivo desde la aplicación de Ledger (Ledger Wallet, antes Ledger Live).
2. Añade una cuenta Tron. Su dirección empieza por `T`.
3. **Envíale primero un poco de TRX.** La ayuda de Ledger dice que con al menos 0,1 TRX se activa la cuenta. Sin eso, la aplicación no muestra los tokens, aunque los USDT ya hayan llegado.
4. Pulsa Recibir y **compara la dirección en la pantalla del dispositivo** con la de la aplicación. Para eso se tiene una billetera física: un virus puede cambiar la dirección en el ordenador, pero no en el dispositivo.
5. Envía USDT a esa dirección por la red TRC20. Aparecen solos dentro de la cuenta Tron.

**¿Han llegado los USDT pero el saldo es cero?** Mira la dirección en [Tronscan](https://tronscan.org). Si los USDT están ahí, están a salvo; a la cuenta solo le falta su primer TRX.

## Enviar pagando menos

Una transferencia de USDT necesita 64.285 de energía, o 130.285 si el destinatario no tiene USDT. Una cuenta en Ledger no tiene energía propia, así que la red quema TRX.

| | se quema sin energía | con energía alquilada |
| --- | --- | --- |
| el destinatario tiene USDT | 6,43 TRX | 2,5 TRX |
| el destinatario no tiene | 13,03 TRX | 5 TRX |
| ancho de banda, si ya gastaste los 600 gratis de hoy | 0,345 TRX | 0,345 TRX |

Para alquilarla con un Ledger:

1. Desde la misma cuenta Tron del Ledger, envía 2,5 o 5 TRX en [alquilar energía TRON](/es/rent-tron-energy/). Es una transferencia normal de TRX: no hay que conectar nada ni firmar nada más.
2. En unos 15 segundos la energía está en tu dirección del Ledger. Dura una hora.
3. Envía los USDT. Comprueba el destinatario y el importe en la pantalla del dispositivo.

## ¿Hacen falta 100 TRX?

Ledger recomienda guardar al menos 100 TRX para comisiones. Es un margen cómodo para muchas transferencias, no una exigencia de la red. Para una transferencia con energía alquilada bastan 3 TRX; sin energía, 7 TRX, o 14 si el destinatario no tiene USDT ([la tabla](/es/learn/how-much-trx-to-send-usdt/)).

## Staking de TRX con un Ledger

La aplicación de Ledger no hace staking de TRX. Conectas el dispositivo a [Tronscan](https://tronscan.org) y lo haces allí; la clave sigue en el dispositivo. Dos cosas que saber:

- El TRX en staking **no se ve** en el saldo de Ledger. No se ha perdido: mira la dirección en Tronscan.
- Tarda **14 días** en volver, diga lo que diga una página de ayuda antigua ([cómo funciona el retiro](/es/learn/unstake-trx/)).

## La seguridad que depende de ti

- **Las 24 palabras no se escriben nunca** en un ordenador, un móvil ni una web, solo en el propio dispositivo. Ledger nunca te las pedirá.
- **Lee lo que firmas.** El dispositivo protege la clave, no tu decisión. Si la pantalla muestra un *approve* o un cambio de permisos que no esperabas, recházalo ([por qué](/es/learn/revoke-tron-token-approval/)).
- **Prueba con poco** antes de la primera transferencia grande.

Trezor es otra opción: los modelos Safe 3, Safe 5, Safe 7 y Model T funcionan con TRON y los tokens TRC-20.

*Fuentes: las páginas de ayuda de Ledger y la guía de Trezor, leídas el 24 de diciembre de 2026; la energía por transferencia, medida en 19.661 transferencias de USDT del 22 al 24 de diciembre. No tenemos relación con Ledger ni con Trezor.*
