---
title: "Dirección USDT TRC-20: cómo es, dónde está la tuya y qué comprobar"
description: "Una dirección USDT TRC-20 empieza por T y tiene 34 caracteres. Cómo encontrar la tuya, distinguirla de otras redes y evitar las parecidas del historial."
updated: 2026-12-24
publish: 2027-03-01
tags: ["safety", "basics"]
section: safety
order: 3
figure:
  title: "una dirección USDT TRC-20"
  lines:
    - { l: "primer carácter", r: "T" }
    - { l: "longitud", r: "34 caracteres" }
    - { l: "la misma para TRX y otros TRC-20", r: "sí", tone: "ok" }
    - { l: "memo o tag", r: "no hace falta", tone: "ok" }
    - { l: "0x… en vez de T…", r: "otra red", tone: "bad" }
    - { l: "céntimos desde direcciones parecidas", r: "no copies del historial", tone: "accent" }
---

**La respuesta corta:** una dirección USDT TRC-20 es una dirección normal de TRON. **Empieza por una T mayúscula y tiene 34 caracteres**, letras y cifras. En la misma dirección están tu TRX, tus USDT y cualquier otro token de TRON. Si empieza por `0x`, `UQ`, `EQ` o `bc1`, es de otra
red.

## Cómo reconocerla

| la dirección empieza por | red | ¿se le puede enviar USDT TRC-20? |
| --- | --- | --- |
| `T`, 34 caracteres | TRON | sí |
| `0x`, 42 caracteres | Ethereum, BNB Smart Chain, Polygon y otras | no |
| `UQ` o `EQ` | TON | no |
| `1`, `3`, `bc1` | Bitcoin | no |
| 32–44 caracteres, sin inicio fijo | Solana | no |

Las mayúsculas y minúsculas cuentan. Los caracteres `0`, `O`, `I` y `l` no aparecen nunca en una dirección de TRON, porque se confunden. Los últimos caracteres son una suma de control: si te equivocas en una letra, la billetera rechaza la dirección en vez de enviar el dinero a un
desconocido.

## Dónde encontrar la tuya

- **En una billetera:** abre USDT con la marca TRC20 (o TRON) y pulsa Recibir. TronLink, Trust Wallet y Ledger muestran la misma dirección `T…` que para TRX.
- **En un exchange:** Depositar, USDT, red TRC20. Es una dirección del exchange asignada a tu cuenta. Compruébala cada vez, porque las cambian.

¿Necesitas TRX para recibir? [No](/es/learn/do-you-need-trx-to-receive-usdt/).

## Dos direcciones a las que no debes enviar

**El contrato de USDT**, `TR7NHqjeKQxGTCi8q8ZY4pL8otSzgjLj6t`. Es la dirección del propio token. Sirve para añadirlo a una billetera o comprobar que los USDT son auténticos. **Nunca le envíes USDT.** Hay quien lo hace: el 24 de diciembre de 2026 había **909.257 USDT** en la dirección
del propio contrato, y nadie tiene su clave.

**Una dirección parecida en tu historial.** Los estafadores crean una dirección con los mismos caracteres finales que una que usas y te envían una cantidad ínfima desde ella. Esperan que la próxima vez la copies del historial.

Miramos con qué frecuencia pasa. De 28.856 transferencias de TRX en bloques del 22 al 24 de diciembre de 2026, **el 65 % era de menos de 0,01 TRX**. Tomamos 60 de esas al azar, y en **27** la dirección que enviaba terminaba en los mismos tres caracteres que alguien con quien el
destinatario acababa de operar, normalmente menos de dos minutos antes. Por casualidad ocurriría una vez de cada 195.000.

## Compruébalo antes de enviar

1. **Toma la dirección del destinatario** o de tu agenda, nunca de la lista de transferencias pasadas.
2. **Compárala entera, o al menos los seis primeros y los seis últimos caracteres.** Las parecidas coinciden al final, y algunas también al principio.
3. **Compárala después de pegarla**, no antes: hay malware que cambia la dirección del portapapeles.
4. **Envía primero un poco** si la cantidad te importa, y pregunta si llegó.
5. Si es la dirección de un desconocido, [mira si Tether la ha congelado](/es/learn/usdt-blacklist-check-frozen-address/) y
   [qué más se puede ver](/es/learn/check-usdt-wallet-address/).

Una transferencia en TRON no se puede deshacer. Si ya fue al sitio equivocado, lee
[qué se puede hacer todavía](/es/learn/usdt-sent-to-wrong-address-or-network/).

*Cómo lo medimos: el saldo de la dirección del propio contrato de USDT, 24 de diciembre de 2026. Direcciones parecidas: todas las transferencias de TRX en 240 bloques del 22 al 24 de diciembre; en 60 ingresos al azar de menos de 0,01 TRX comparamos a quien enviaba con las últimas
contrapartes del destinatario en USDT y TRX.*
