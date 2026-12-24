---
title: "Cómo comprobar una transferencia de USDT TRC-20 en Tronscan"
description: "Pega el TXID en Tronscan y mira cuatro campos: resultado, confirmaciones, destinatario y token. Qué significa cada estado y por qué no aparecen tus USDT."
updated: 2026-12-24
publish: 2027-01-21
tags: ["basics", "errors"]
section: safety
order: 1
figure:
  title: "leer una transferencia de USDT en Tronscan"
  lines:
    - { l: "resultado SUCCESS + Confirmed", r: "los USDT llegaron", tone: "ok" }
    - { l: "con éxito, sin confirmar", r: "espera un minuto" }
    - { l: "resultado FAILED", r: "no se movió nada", tone: "bad" }
    - { l: "el TXID no existe", r: "nunca se envió", tone: "bad" }
    - { l: "lo que hay que mirar siempre", r: "destinatario y token", tone: "accent" }
---

**La respuesta corta:** copia el hash de la transacción (TXID) de tu billetera o del exchange, pégalo en el buscador de
[Tronscan](https://tronscan.org) y mira el resultado. **Con éxito y confirmada** significa que los USDT están en la dirección
del destinatario y nadie puede deshacerlo. **Failed** significa que los USDT no se movieron. Si no aparece nada, la transferencia
todavía no se ha enviado.

## Dónde está el TXID

Es una cadena de 64 letras y cifras. En una billetera, abre la transferencia en el historial: se llama TXID, Hash o ID de
transacción, y suele haber un enlace a Tronscan. En un exchange, mira el historial de retiros; el TXID aparece solo cuando el
exchange ha enviado de verdad la transferencia.

¿No tienes TXID? Busca por **dirección**, la tuya o la del destinatario, y abre su lista de transferencias de tokens.

## Cuatro cosas que mirar

1. **El resultado.** Success: el contrato hizo su trabajo. Failed: no lo hizo, y al lado pone el motivo, casi siempre
   `OUT_OF_ENERGY`.
2. **Las confirmaciones.** Una transferencia entra en un bloque en segundos y es definitiva cuando 19 de los 27 productores de
   bloques han construido encima. Lo cronometramos el 24 de diciembre de 2026: **de 54 a 57 segundos**.
3. **La dirección del destinatario.** Compárala entera con la que te dieron, no solo los extremos. En una transferencia de USDT,
   el «para» de la transacción es el propio contrato de USDT, `TR7NHq…jLj6t`; el destinatario real está más abajo, en la línea de
   la transferencia del token.
4. **El token y el importe.** El token tiene que ser Tether USD con el contrato `TR7NHqjeKQxGTCi8q8ZY4pL8otSzgjLj6t`. Cualquiera
   puede crear un token y llamarlo USDT.

## Qué significa cada caso

| lo que ves | qué significa | qué hacer |
| --- | --- | --- |
| con éxito, confirmada | los USDT están en esa dirección | nada, está completa |
| con éxito, sin confirmar | está en un bloque, pero no es definitiva | esperar un minuto |
| Failed, `OUT_OF_ENERGY` | faltó energía o TRX | [consigue energía](/es/learn/tron-out-of-energy-error/) y envía de nuevo |
| Failed, `REVERT` | el contrato la rechazó | revisa el saldo; la dirección puede estar [congelada](/es/learn/usdt-blacklist-check-frozen-address/) |
| no aparece nada | no se envió | revisa el TXID y la red, o espera al exchange |

Los fallos son raros: de 19.699 transferencias de USDT que leímos en bloques del 22 al 24 de diciembre de 2026 fallaron 38, una de
cada 500 más o menos.

## Tronscan dice que salió bien, pero los USDT no están

Entonces la transferencia está hecha, y la cuestión es dónde mirar.

- **El exchange espera antes de abonar.** Cuenta confirmaciones, de una a unas decenas, y puede retener el primer depósito para
  revisarlo. Dale 30 minutos y luego escribe a su soporte con el TXID.
- **El importe es menor que el depósito mínimo.** Los ingresos pequeños pueden no abonarse nunca.
- **La billetera no muestra el token.** Los USDT están en la dirección, pero la app los oculta. Añade USDT (TRC20) a la lista de
  tokens. Si Tronscan muestra el saldo, el dinero está ahí.
- **Se eligió otra red.** Una dirección que empieza por `0x` nunca estará en Tronscan: búscala en Etherscan o BscScan
  ([qué se puede recuperar](/es/learn/usdt-sent-to-wrong-address-or-network/)).
- **Fue a una dirección parecida.** Compárala carácter por carácter con la que te dieron.

## Te enseñan una transferencia que no existe

Una captura de pantalla no demuestra nada. Pide el TXID y ábrelo tú, escribiendo a mano la dirección de Tronscan: hay exploradores
falsos. Comprueba los cuatro campos de arriba y, sobre todo, que el destinatario sea tu dirección y que esté confirmada. Hasta
entonces, no entregues ni la mercancía ni el efectivo.

*Cómo lo medimos: la confirmación definitiva es la distancia entre el último bloque y el último irreversible, leída 12 veces el 24
de diciembre de 2026. Fallos: 24 `OUT_OF_ENERGY` y 14 `REVERT` en 240 bloques del 22 al 24 de diciembre.*
