---
title: "Cómo revisar una billetera USDT TRC-20: saldo, historial y riesgo"
description: "Cualquiera puede leer una dirección de TRON. Cómo ver sus USDT, qué comprobar antes de enviar o aceptar dinero y cómo distinguir USDT reales de un token falso."
updated: 2026-12-24
publish: 2027-03-18
tags: ["safety", "basics"]
section: safety
order: 2
figure:
  title: "lo que una dirección muestra a todos"
  lines:
    - { l: "saldo de USDT y TRX", r: "sí", tone: "ok" }
    - { l: "todas las transferencias", r: "sí", tone: "ok" }
    - { l: "si Tether la ha congelado", r: "sí", tone: "ok" }
    - { l: "quién es el dueño", r: "no", tone: "bad" }
    - { l: "lo que tardas", r: "2 minutos, gratis", tone: "accent" }
---

**La respuesta corta:** pega la dirección en [Tronscan](https://tronscan.org). Verás su saldo de USDT y de TRX, todas sus transferencias, cuándo se activó y cuánta energía tiene. No necesitas cuenta ni conectar una billetera. Lo que no verás es el nombre del dueño.

## Antes de enviar USDT: una mirada ahorra la mitad de la comisión

Abre la dirección del destinatario y mira su saldo de USDT.

- **Tiene algo de USDT:** la transferencia necesita 64.285 de energía, o quema 6,43 TRX.
- **Cero USDT:** 130.285 de energía, o 13,03 TRX.

Compruébalo antes de [alquilar energía](/es/rent-tron-energy/): 2,5 TRX en el primer caso, 5 en el segundo. Si la dirección es nueva y está vacía, pero debería ser de un cliente de siempre, para y pregunta: quizá no es la correcta.

## Antes de tratar con un desconocido: cinco comprobaciones

1. **¿Está congelada?** El contrato de USDT responde en un minuto ([cómo comprobarlo](/es/learn/usdt-blacklist-check-frozen-address/)). Los USDT enviados a una dirección congelada quedan atrapados.
2. **¿Qué edad tiene?** Mira la fecha de la primera transferencia. Una «casa de cambio con cinco años de experiencia» que usa una dirección de la semana pasada miente.
3. **¿Cómo es su historial?** Pagos regulares de importes distintos parecen de una persona o un negocio. Muchas entradas que salen enseguida y enteras parecen una dirección de paso.
4. **¿Tiene etiqueta?** Tronscan identifica muchos exchanges y servicios, y marca algunas direcciones denunciadas por fraude. Que no tenga etiqueta no prueba nada.
5. **¿Quién la controla?** En los permisos de la cuenta, la clave del propietario debe ser la propia dirección. Si es otra, decide otra persona ([por qué importa](/es/learn/tron-multisig-scam/)).

Son señales, no pruebas. Un historial limpio no hace segura una operación, y con un desconocido es mejor usar un servicio que retenga el dinero hasta que las dos partes confirmen.

## ¿Son USDT de verdad?

Cualquiera puede emitir un token llamado USDT con el mismo logotipo. Antes de entregar nada, mira dos cosas:

- **El contrato** del token es `TR7NHqjeKQxGTCi8q8ZY4pL8otSzgjLj6t`. Nada más es USDT en TRON.
- **La transferencia está confirmada**, con resultado Success ([cómo leerlo](/es/learn/check-usdt-trc20-transaction-tronscan/)).

«Flash USDT», «USDT que desaparecen en 90 días» y los programas que los venden son un fraude: recibes un token sin valor o nada.

## Revisa también tu dirección

- **Faltan USDT.** Mira las transferencias salientes. Si hay alguna que no hiciste, alguien tiene tu frase de recuperación o un [permiso sobre tus tokens](/es/learn/revoke-tron-token-approval/). Pasa el resto a una billetera nueva.
- **El saldo de Tronscan y el de la billetera no coinciden.** Tronscan tiene razón. Añade en la billetera el token USDT (TRC20).
- **Entradas minúsculas de direcciones desconocidas.** No respondas ni copies esas direcciones ([para qué sirven](/es/learn/usdt-trc20-address/)).

## Lo que otros ven de ti

Todo el que recibe un pago tuyo puede abrir tu dirección y ver cuánto tienes y a quién pagas. Si te molesta, guarda los ahorros en una dirección y paga desde otra. No muevas dinero entre ellas justo antes de un pago: el vínculo se ve.

*Fuentes: la energía por transferencia, medida en 19.661 transferencias de USDT del 22 al 24 de diciembre de 2026. Lo demás son datos públicos que muestra cualquier explorador de TRON.*
