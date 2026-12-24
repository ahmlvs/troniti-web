---
title: "Cómo retirar USDT de un exchange a tu propia billetera (TRC-20)"
description: "Seis pasos para pasar USDT de Binance, Bybit, OKX u otro exchange a tu billetera TRON: la red, la dirección, la comisión y qué retirar de paso."
updated: 2026-12-24
publish: 2027-02-22
tags: ["basics", "fees"]
section: move
order: 3
figure:
  title: "del exchange a tu billetera"
  lines:
    - { l: "red", r: "la misma que la de tu dirección" }
    - { l: "dirección TRC-20", r: "empieza por T, 34 caracteres" }
    - { l: "comisión del exchange por TRC-20", r: "1–2 USDT, sea cual sea el importe" }
    - { l: "primer retiro", r: "una prueba pequeña", tone: "ok" }
    - { l: "llévate también", r: "unos 10 TRX para después", tone: "accent" }
---

**La respuesta corta:** en la billetera, copia tu dirección de USDT en TRON (empieza por `T`). En el exchange pulsa Retirar, elige USDT y la red **TRC20**, pega la dirección, envía una prueba pequeña y luego el resto. El exchange cobra de 1 a 2 USDT. Tu
billetera no necesita TRX para recibir, pero sí para enviar después, así que retira también un poco de TRX.

## Antes de empezar

- **Una billetera compatible con TRON**: TronLink, Trust Wallet, Ledger y muchas otras. Escribe la frase de recuperación en papel. Quien la tenga, tiene los USDT.
- **El exchange puede frenarte.** Tras cambiar la contraseña, entrar desde un dispositivo nuevo o hacer un primer depósito con tarjeta, los retiros suelen quedar bloqueados un día o más. Compruébalo antes de necesitar el dinero.

## Paso a paso

1. **Copia tu dirección en la billetera.** Abre USDT con la marca TRC20, pulsa Recibir y copia. Empieza por `T` y tiene 34 caracteres.
2. **En el exchange, abre Retirar y elige USDT.** Después suele pedirte la red. Elige **TRON (TRC20)**. Tiene que ser la red de tu dirección: `T…` es TRON; `0x…` es Ethereum, BNB Smart Chain y otras parecidas.
3. **Pega la dirección y compárala entera** con la de la billetera, no solo el principio y el final. TRC-20 no necesita memo.
4. **Mira la comisión y el mínimo.** La comisión es fija: en diciembre de 2026, 2 USDT en Binance y OKX, 1,3 en Bybit, 1,2 en MEXC y HTX ([tabla completa](/es/learn/usdt-withdrawal-fees-exchanges/)). Normalmente se descuenta de lo que te llega.
5. **Envía primero la cantidad mínima.** Cuando esté en la billetera, envía el resto. La prueba cuesta una segunda comisión. Con 1.000 USDT es un seguro barato; con 30 USDT no merece la pena.
6. **Confirma** con el código del teléfono o del correo y espera. La red tarda [alrededor de un minuto](/es/learn/how-long-does-usdt-trc20-transfer-take/); la revisión del exchange puede tardar más.

## Llévate también un poco de TRX

Es el paso que se olvida. Los USDT llegan a una billetera vacía sin problema, pero después no pueden salir, porque enviar cuesta energía o TRX. Retira **unos 10 TRX** el mismo día por la red TRON. La comisión es de 1 a 3 TRX, y el mínimo de Binance son 20 TRX
([comisiones por exchange](/es/learn/how-to-get-trx-for-fees/)).

Además, eso activa una dirección nueva. Con 3 TRX podrás luego [alquilar energía TRON](/es/rent-tron-energy/) y enviar USDT por 2,5 TRX en vez de quemar 6,43.

## ¿TRC-20 u otra red?

TRC-20 ya no es la forma más barata de salir de un exchange. Si los USDT se van a quedar en tu billetera y esta lo admite, BNB Smart Chain o TON suelen costar menos de 0,3 USDT. Elige TRC-20 cuando:

- la gente a la que pagas te pide TRC-20;
- los vas a mover a un sitio que solo acepta TRC-20;
- no quieres guardar BNB o ETH para la próxima comisión.

Todas las cifras están en [la red más barata para enviar USDT](/es/learn/cheapest-network-to-send-usdt/).

## Si no llegan

1. Mira el retiro en el historial del exchange. **Sin TXID** todavía no se ha enviado: espera o escribe al soporte.
2. Hay TXID: [búscalo en Tronscan](/es/learn/check-usdt-trc20-transaction-tronscan/). Si salió bien y la dirección es la tuya, los USDT están ahí y la billetera no los muestra. Añade el token USDT (TRC20).
3. Elegiste otra red. Si la dirección es tuya, lo normal es que los USDT estén a salvo:
   [qué hacer](/es/learn/usdt-sent-to-wrong-address-or-network/).

*Fuentes: comisiones y mínimos de los datos públicos de los propios exchanges, 24 de diciembre de 2026; para Bybit, OKX y MEXC, de una comparativa revisada el 1–3 de diciembre. Cambian sin aviso: manda lo que diga la pantalla de retiro.*
