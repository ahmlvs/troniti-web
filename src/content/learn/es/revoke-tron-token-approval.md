---
title: "Cómo revocar un permiso de USDT en TRON y ver quién puede llevarse tus tokens"
description: "Un permiso (approve) deja que un contrato saque USDT de tu billetera, a veces sin límite. Cómo ver los tuyos en Tronscan, revocarlos y qué cuesta: 3,38 TRX."
updated: 2026-12-24
publish: 2027-04-01
tags: ["security", "safety"]
section: safety
order: 7
figure:
  title: "permisos en TRON"
  lines:
    - { l: "qué permite", r: "sacar tus USDT más tarde, sin preguntar", tone: "bad" }
    - { l: "sin límite", r: "13 de 42 en nuestra muestra", tone: "bad" }
    - { l: "revocar = ponerlo a 0", r: "33.764 de energía, 3,38 TRX", tone: "ok" }
    - { l: "¿lo necesita una transferencia normal?", r: "no", tone: "ok" }
    - { l: "¿devuelve lo ya robado?", r: "no", tone: "accent" }
---

**La respuesta corta:** abre tu dirección en [Tronscan](https://tronscan.org), busca la lista de **permisos** (Approval) y pon a cero los que no reconozcas o ya no uses. Cada uno es una transacción pequeña: 33.764 de energía, o unos 3,38 TRX si no tienes energía. Si ya se han llevado USDT sin tu consentimiento, primero pasa lo que
quede a una billetera nueva y después revoca.

## Qué es un permiso

Es tu autorización para que otra dirección saque un token de tu billetera. Lo firmas una vez y, desde entonces, puede sacar el token **sin preguntarte**, hasta el límite que firmaste. Lo necesitan los exchanges basados en contratos (SunSwap y otros). Las transferencias normales, no.

El peligro está en dos palabras: **ilimitado** y **olvidado**. En los bloques que leímos, 13 de 42 permisos no tenían ningún límite y solo dos eran revocaciones. Un permiso ilimitado firmado hace dos años sigue funcionando hoy, también para los USDT que recibas mañana.

Un estafador no necesita tu frase de recuperación si le firmas un permiso. Suele esconderse detrás de «conecta la billetera para verificar tus USDT», «reclama el airdrop» o «recibe energía».

## Cómo comprobarlo

1. Abre tu dirección en [Tronscan](https://tronscan.org). Escribe la dirección de la web a mano: hay muchas imitaciones que ofrecen «revocar permisos».
2. En la cuenta, abre la sección de tokens y busca **Approval**.
3. En cada línea mira tres cosas: **quién** puede sacar, **qué token** y **cuánto**. Lo «ilimitado» y las direcciones sin nombre son lo primero que hay que quitar.

Para mirar no hace falta conectar la billetera; solo para cambiar algo.

## Cómo revocarlo

1. Conecta la billetera en Tronscan.
2. Pulsa Revoke (o pon la cantidad a 0) junto al permiso.
3. **Mira la pantalla de confirmación:** la operación es `approve`, el contrato es USDT (`TR7NHqjeKQxGTCi8q8ZY4pL8otSzgjLj6t`) y la cantidad es **0**. Si aparece cualquier otra cifra, recházalo.
4. Firma, espera un minuto y actualiza la lista.

| | energía | se quema sin energía |
| --- | --- | --- |
| un primer permiso | 99.764 | 9,98 TRX |
| cambiarlo o revocarlo | 33.764 | 3,38 TRX |

Más 0,345 TRX de ancho de banda si ya gastaste los 600 gratis de hoy. Si vas a revocar varios, [alquila antes la energía](/es/rent-tron-energy/): 65.500 cubren uno y casi todo el segundo, y 131.000 cubren tres.

## Si ya están desapareciendo USDT

1. **Mira cómo salieron.** Abre en Tronscan la transferencia saliente. Si la firmó **otra dirección**, fue un permiso. Si la firmó **la tuya**, alguien tiene tu frase de recuperación y revocar no servirá.
2. **Mueve primero lo que quede** a una billetera con una frase nueva. El programa del ladrón es más rápido que una lista de permisos.
3. **Después revoca**, si quieres seguir usando la dirección.
4. **Guarda los TXID** para la policía, para Tether y para el exchange al que fue el dinero
   ([qué se puede recuperar](/es/learn/usdt-sent-to-wrong-address-or-network/)).

Revocar no devuelve nada. Solo cierra la puerta.

## Para necesitarlo menos

- **Autoriza la cantidad exacta**, no «ilimitado». La mayoría de las billeteras deja cambiar la cifra.
- **Guarda los ahorros en una dirección que no se conecte a ninguna web** y usa otra para los intercambios.
- **Para recibir USDT, TRX o energía no se firma nada.** Si te lo piden, es un robo.
- Mira la lista cada pocos meses.
- Un cambio en los **permisos de la cuenta** es otro tipo de trampa: [la estafa multisig](/es/learn/tron-multisig-scam/).

*Cómo lo medimos: 42 permisos de USDT en 240 bloques del 22 al 24 de diciembre de 2026: 37 primeros con 99.764 de energía, cuatro cambios con 33.764 y uno que falló por falta de energía. El precio de quema es de 100 SUN por unidad.*
