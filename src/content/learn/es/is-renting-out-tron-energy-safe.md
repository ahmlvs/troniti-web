---
title: "¿Es seguro alquilar tu energía TRON?"
description: "Qué sale de verdad de tu billetera (nada), qué puede y qué no puede hacer una delegación, el tope de 30 días y cómo evaluar a quien opere por ti."
updated: 2026-08-01
tags: ["safety", "energy"]
order: 6
figure:
  title: "mapa de riesgos"
  lines:
    - { l: "tu capital en TRX", r: "nunca se mueve ✓", tone: "ok" }
    - { l: "energía delegada", r: "ocupada ≤ 30 días" }
    - { l: "mal operador, peor caso", r: "rendimiento retrasado ✗", tone: "bad" }
    - { l: "el operador desaparece", r: "las delegaciones caducan ✓", tone: "ok" }
    - { l: "regla de oro", r: "nunca envíes TRX a nadie", tone: "accent" }
---

«Alquilar tu energía» suena a prestarle tu dinero a alguien. No lo es, y esa diferencia es casi toda
la respuesta. Repasemos las superficies de riesgo reales, una por una, con sus límites.

## Qué sale de verdad de tu billetera

Nada. Alquilar tu energía es una delegación en la cadena (`DelegateResource`): cede el **uso** de tu
energía a otra dirección por un plazo fijo. Tus TRX siguen en staking, en tu billetera, siguen
votando y siguen siendo tuyos.

El arrendatario no puede mover tus TRX, no puede alargar el bloqueo, no puede pasar la energía a
otra persona y no puede tocar nada más de tu cuenta. Cuando termina el plazo, la delegación caduca
sola, sin que ninguna de las partes tenga que hacer nada.

## Riesgo 1: tu recurso está ocupado durante un tiempo

Una delegación bloquea esa parte de tu stake hasta que termina su plazo. El protocolo limita
cualquier bloqueo a **30 días**; en la práctica, las operaciones del mercado duran mucho menos.
Mientras está delegada, esa parte no puede retirarse del staking y su energía no es tuya para
gastarla.

Fíjate en lo que es esto: no un riesgo de pérdida, sino precisamente el servicio por el que te
pagan. Solo importa para planificar la liquidez: si puedes necesitar salir rápido, recuerda que el
orden es primero el plazo de la delegación y luego [la espera de 14 días del propio TRON para
retirar el staking](/es/learn/tron-stake-2-0-explained/).

## Riesgo 2: economía, no custodia

Puedes alquilar tu energía a un mal precio. Los libros de órdenes muestran precios **brutos** (los
mercados se quedan con una parte de cada operación, normalmente entre el 25 y el 30%) y las tasas
flotan con la oferta y la demanda. Alquilar demasiado barato, o leer el bruto como neto, recorta el
rendimiento sin hacer ruido. ([Cómo funcionan de verdad el mercado y las
cuentas.](/es/learn/how-tron-energy-rental-works/))

Nada de esto toca tu capital. Mueve la cifra de rendimiento, nada más.

## Riesgo 3: quien opera por ti

Alquilar a mano es seguro por diseño, pero es un trabajo diario, así que muchos poseedores se lo
confían a un operador. En ese momento, toda la pregunta pasa a ser: **¿qué firmaste exactamente?**

Un permiso de operador seguro permite exactamente cinco operaciones (hacer staking, votar, reclamar,
delegar y recuperar) y nada más. Sin `Transfer`. Sin `UnfreezeBalanceV2`. Sin
`AccountPermissionUpdate`. Se puede inspeccionar en la cadena y revocar con tu propia clave en
cualquier momento. ([Aquí está el nuestro, como ejemplo en vivo.](/es/tron-staking/#trust))

Con un permiso así, los peores casos son limitados:

- **Hackean al operador**: el atacante sigue sin poder mover fondos; lo máximo que puede hacer es
  retrasar una parte del rendimiento de tu recurso, con el tope de 30 días.
- **El operador desaparece**: las delegaciones caducan solas y tu stake vuelve a ganar solo las
  recompensas por votación hasta que revoques el permiso o tomes el control.

Señales de alarma, en cambio: cualquier servicio que pida derechos para retirar fondos o para
retirar el staking, que quiera «custodiar» tus TRX o que pida una frase semilla. Aléjate: nada de
eso hace falta para operar un stake.

## Riesgo 4: de lo que nada te protege

Sección de honestidad. Alquilar energía no te cubre del precio del TRX: tu capital está en TRX en
cualquier caso. Y las tasas de alquiler son un mercado: si la energía total en staking crece más
rápido que el tráfico de USDT, las tasas bajan. Eso es variabilidad del rendimiento, no un agujero
de seguridad.

Una regla de seguridad de verdad, porque a las estafas les encanta este nicho: **alquilar tu energía
nunca requiere enviar TRX a nadie.** Cualquier «comisión de activación», «pago de desbloqueo» o
«depósito para empezar a ganar» es un robo con pasos extra.

## Las cinco preguntas que hacer a cualquier servicio

1. ¿Puede transferir mis fondos? — tiene que ser *no, y demostrable*.
2. ¿Puede retirar mi capital del staking? — *no*.
3. ¿Puede cambiar los permisos de mi cuenta? — *no*.
4. ¿Puedo verificar todo eso en la cadena, por mí mismo? — *sí*.
5. ¿Qué pasa si el servicio desaparece mañana? — *las delegaciones caducan, el stake vuelve a la
   votación simple y nada queda atrapado*.

Si un servicio no puede responder a las cinco en una sola pantalla, esa es la respuesta. No confíes:
verifica.
