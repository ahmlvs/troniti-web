---
title: "Cómo sacar TRX del staking: los 14 días, qué se para y cómo cancelar"
description: "El TRX vuelve a los 14 días, en dos pasos. Los votos y la energía se paran el primer día. Cómo retirar una parte, cancelar y qué lo bloquea."
updated: 2026-12-24
publish: 2027-03-15
tags: ["staking", "basics"]
section: earn
order: 10
figure:
  title: "sacar TRX del staking, Stake 2.0"
  lines:
    - { l: "espera antes de poder retirar", r: "14 días", tone: "bad" }
    - { l: "recompensas y energía de esa parte", r: "se paran al momento", tone: "bad" }
    - { l: "retirar solo una parte", r: "sí, hasta 32 a la vez", tone: "ok" }
    - { l: "has cambiado de idea", r: "se cancela sin penalización", tone: "ok" }
    - { l: "comisión", r: "253 de ancho de banda, casi siempre gratis", tone: "accent" }
---

**La respuesta corta:** pulsa Unstake en la billetera donde está el TRX, espera **14 días** y pulsa Withdraw. Puedes recuperar cualquier parte. Los votos y la energía de esa parte se paran el primer día, así que durante 14 días no gana nada. Si cambias de idea, puedes cancelar y todo vuelve al staking.

## Paso a paso

1. **Reclama tu recompensa por votar**, si la hay. Es un botón aparte, una vez cada 24 horas.
2. **Recupera la energía prestada.** El TRX que respalda energía delegada a otra dirección no se puede sacar hasta que la recuperes.
3. **Unstake.** Elige energía o ancho de banda, según para qué lo pusiste, y la cantidad.
4. **Espera 14 días.** La red los cuenta desde esa transacción, por separado para cada cantidad.
5. **Withdraw.** El TRX no vuelve solo. Pasados los 14 días aparece el botón de retirar; mientras no lo pulses, se queda ahí sin ganar nada.

En TronLink y en [Tronscan](https://tronscan.org) todo está en la sección Stake 2.0. Cada transacción usa unos 253 de ancho de banda, así que una o dos al día caben en los 600 gratis.

## Qué pasa con el resto

- **Los votos.** Un TRX es un voto. Si sacas una parte y tienes todos los votos emitidos, la red quita la misma proporción a cada super representante. Los demás siguen ganando.
- **La energía o el ancho de banda** baja al momento en la parte que sacaste.
- **La recompensa que ya ganaste** se queda, y puedes reclamarla más tarde.

## Tres límites

- **Como mucho 32 retiros en espera a la vez.** Si sacas un poco cada día, llegarás a ese tope.
- **La energía prestada con bloqueo** solo vuelve cuando acaba el bloqueo, 30 días como máximo. Después empiezan los 14 días.
- **Los 14 días son un parámetro de la red.** Los super representantes pueden cambiarlo votando. El 24 de diciembre de 2026 eran 14.

## ¿Has cambiado de idea?

Hay un botón para cancelar. Cancela **todos** los retiros en espera a la vez: ese TRX vuelve directamente al staking, con sus votos y su energía. Lo que ya cumplió sus 14 días pasa al saldo en ese mismo momento. Después revisa tus votos: puede que tengas que [votar otra vez](/es/learn/tron-super-representatives-voting-rewards/).

## ¿Se puede ir más rápido?

**Desde tu propio staking, no.** Nadie puede acortar los 14 días: ni la billetera, ni un super representante, ni un «agente de soporte». Si te ofrecen desbloquear TRX pagando, es una estafa.

Lo que hace la gente:

- **Sacar solo lo que necesita** y dejar el resto ganando.
- **Planificarlo:** sacar el día 1 para pagar el 15.
- **Tener sTRX en vez de un staking normal** si importa disponer rápido del dinero. Se puede vender en cualquier momento a precio de mercado, pero es un token de JustLend y el TRX está en su contrato ([cuánto paga sTRX de verdad](/es/learn/strx-real-yield/)).

## Lo que cuestan 14 días

Al 3,3 % anual, 10.000 TRX que esperan 14 días dejan de ganar unos 13 TRX por votar. Si además alquilas la energía, con cerca del 12 % anual, unos 46 TRX. Conviene recordarlo antes de mover un stake «por un tipo un poco mejor»: para cambiar tu voto o empezar a alquilar tu energía no hace falta sacarlo.

*Fuentes: la documentación de TRON sobre Stake 2.0 y los parámetros de la red el 24 de diciembre de 2026; el tamaño de las transacciones, de los bloques del 22 al 24 de diciembre.*
