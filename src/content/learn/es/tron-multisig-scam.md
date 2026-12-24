---
title: "La estafa multisig de TRON: una billetera con USDT que no puedes mover"
description: "Un desconocido comparte la frase de una billetera TRON llena de USDT y pide TRX para la comisión. Por qué es una trampa y qué hacer si cambiaron tus permisos."
updated: 2026-12-24
publish: 2027-03-25
tags: ["security", "safety"]
section: safety
order: 6
figure:
  title: "la billetera que es un cebo"
  lines:
    - { l: "la frase de recuperación funciona", r: "sí, ese es el cebo" }
    - { l: "USDT en el saldo", r: "reales, los ves" }
    - { l: "la clave del propietario", r: "otra dirección", tone: "bad" }
    - { l: "el TRX que añades para la comisión", r: "desaparece en segundos", tone: "bad" }
    - { l: "compruébalo antes de enviar nada", r: "los permisos en Tronscan", tone: "accent" }
---

**La respuesta corta:** si un desconocido te da la frase de recuperación de una billetera con miles de USDT y «solo falta un poco de TRX para la comisión», es una trampa. Los permisos de esa billetera están cambiados y con esa frase no se puede enviar nada. Lo único que se mueve es el TRX que añades tú, y va al estafador.

## Cómo funciona la trampa

Cada cuenta de TRON tiene permisos: una lista de claves y de lo que puede hacer cada una. El principal es el de **propietario** (owner). Normalmente su clave es la propia dirección y ni te das cuenta.

El estafador crea una billetera, mete USDT y después pasa el permiso de propietario a otra dirección. Desde entonces la frase abre la billetera y muestra el saldo, pero la red rechaza su firma. Luego publica la frase en un comentario o un chat, como si fuera un principiante: *«Tengo 2.400 USDT, ¿cómo los saco? Estas son mis
palabras»*.

Añades 10 o 50 TRX para la comisión. Un programa que vigila la billetera se los lleva en segundos. Los USDT siguen ahí como cebo para el siguiente. Pierdes tu TRX, y como intentabas llevarte dinero ajeno, casi nadie lo denuncia.

## Cómo verlo en un minuto

1. Abre la dirección en [Tronscan](https://tronscan.org).
2. Busca **Permissions** en la cuenta.
3. Mira el permiso de propietario. Si la clave **no es la misma dirección**, la frase no controla nada. Lo mismo pasa si hay dos claves y el umbral exige las dos.

Si tu billetera dice algo como «cuenta multisig», «sin permiso» o «error de firma», es exactamente esto.

## El otro lado: han cambiado tus permisos

El mismo mecanismo se usa contra los dueños. Una web, un bot o un «agente de soporte» te da algo para firmar: «verifica la billetera», «recibe energía», «activa el bono». En realidad es una transacción *Update account permission*. Si la firmas, la clave de propietario pasa a ser suya. Tus USDT siguen en la pantalla, pero ya no puedes
enviarlos.

Qué ayuda:

- **Lee el nombre de la operación antes de firmar.** `AccountPermissionUpdate` o «Update permission» no tiene nada que ver con recibir dinero o energía.
- **Mira la comisión.** Esta operación cuesta **100 TRX**, siempre. Una «comprobación gratuita» que quiere 100 TRX es tu último aviso.
- **No escribas nunca la frase de recuperación** en una web ni en un chat.
- **Mira tus permisos una vez** y recuerda cómo deben estar: propietario, una clave, tu dirección.

## Si ya ha pasado

- **Solo la nueva clave de propietario puede devolverlo.** No pueden ni Tronscan, ni la billetera, ni TRON. Quien lo prometa por dinero es el siguiente estafador.
- **No envíes más TRX ni USDT a esa dirección** y avisa a quien te paga.
- **Si tu clave todavía funciona** y solo hay un permiso de más que tú no añadiste, quítalo ya y pasa tu dinero a una billetera nueva con una frase nueva.
- **Acude a la policía y a Tether.** Si es una suma grande, Tether puede congelar los USDT de una dirección, normalmente a petición de la policía
  ([cómo funcionan las congelaciones](/es/learn/usdt-blacklist-check-frozen-address/)).

## No todo permiso extra es malo

Las empresas usan varias firmas a propósito, para que nadie pueda mover el dinero a solas. En diciembre de 2026, cerca del 0,8 % de las transferencias de USDT que leímos iban firmadas por más de una clave.

A un servicio también se le puede dar un **permiso activo** con una lista corta de lo que puede hacer. Uno honesto no puede incluir transferencias. Así funciona [TRON Staking](/es/tron-staking/): cinco operaciones, y ninguna saca TRX ni USDT. Compruébalo antes de firmar, también el nuestro: [cómo leer un permiso](/es/learn/verify-tron-permission/).

*Fuentes: los 100 TRX son un parámetro de la red y los pagaron los tres cambios de permisos de nuestra muestra de 240 bloques (22–24 de diciembre de 2026); la proporción de transferencias con varias firmas sale de los mismos bloques, 19.699 transferencias.*
