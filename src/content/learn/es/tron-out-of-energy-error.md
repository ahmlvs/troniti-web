---
title: "OUT_OF_ENERGY en TRON: por qué falló una transferencia de USDT y lo que costó"
description: "Un envío que falla con OUT_OF_ENERGY no mueve USDT, pero gasta igual su energía y sus TRX. Fallos reales de la cadena, lo que perdió cada uno y cómo evitarlo."
updated: 2026-12-10
tags: ["errors", "fees"]
section: send
order: 2
figure:
  title: "un envío fallido real, 8 dic 2026"
  lines:
    - { l: "el destinatario no tenía USDT", r: "necesita 130.285" }
    - { l: "el remitente tenía", r: "65.004 de energía + 1 TRX" }
    - { l: "resultado", r: "OUT_OF_ENERGY ✗", tone: "bad" }
    - { l: "USDT movidos", r: "0", tone: "bad" }
    - { l: "gastado igualmente", r: "65.004 de energía + 1 TRX", tone: "bad" }
    - { l: "lo que habría funcionado", r: "131.000 de energía · 5 TRX", tone: "accent" }
---

*¿Necesitas energía ahora mismo? [Alquila energía TRON](/es/rent-tron-energy/): 2,5 TRX para una
transferencia a una dirección que tiene USDT, 5 TRX para una a una dirección que no tiene. Después
vuelve a enviar.*

Enviaste USDT en TRON, la billetera mostró una comisión y la transacción volvió como **fallida**.
Tronscan dice `OUT_OF_ENERGY`. Tus USDT siguen en tu billetera, pero los TRX o la energía que tenías
ya no están.

Esto es lo que pasó, lo que les costó esta semana a quienes les ocurrió y cómo asegurarte de que la
próxima transferencia salga.

## Qué significa OUT_OF_ENERGY

Una transferencia de USDT es una llamada a un contrato inteligente, y la llamada se paga con
**energía**: 64.285 para una transferencia a una dirección que tiene USDT, 130.285 a una que no
tiene ([por qué la diferencia](/es/learn/usdt-trc20-transfer-fee/)).

La red toma esa energía de tres sitios, por este orden:

1. la energía de tu billetera, en staking o alquilada;
2. TRX quemados de tu billetera, a 0,0001 TRX por cada unidad de energía que falte;
3. pero nunca más TRX que el **límite de comisión** (fee limit) de la transacción, el tope que tu
   billetera pone a lo que una llamada puede quemar.

Si entre los tres no alcanzan para cubrir la llamada, la energía se acaba a mitad de camino. El
contrato se detiene, los USDT no se mueven y la transacción queda registrada como fallida con
`OUT_OF_ENERGY`.

## Por qué una transferencia fallida te cuesta igualmente

La energía se gastó en ejecutar el contrato hasta el punto en que se detuvo, así que no se devuelve.
Una transferencia que falla con `OUT_OF_ENERGY` consume **todo lo que puede**: toda la energía de la
billetera y los TRX que tenía permitido quemar. El ancho de banda se paga como siempre.

## Fallos reales, medidos

Leímos 14.408 transferencias de USDT en 200 bloques repartidos entre el 8 y el 10 de diciembre
de 2026. Diez fallaron con `OUT_OF_ENERGY`, más o menos una de cada 1400. Entre todas gastaron 40,8 TRX
y casi 130.000 de energía, y no movieron ningún USDT. Cinco de ellas:

| lo que tenía la billetera | lo que necesitaba la transferencia | lo que perdió |
| --- | --- | --- |
| 65.004 de energía, 1 TRX | 130.285: el destinatario no tenía USDT | toda la energía y el 1 TRX ([tx](https://tronscan.org/#/transaction/50fd44cb78507e0b62ffdd38684dc9246936dce893b668abcb3ef8d360b25204)) |
| sin energía, 14,29 TRX, dos firmas | 130.285: tras la comisión multifirma de 1 TRX y 0,41 por ancho de banda, faltaron 0,15 TRX | 14,29 TRX ([tx](https://tronscan.org/#/transaction/b3d0f901c6a42a1264eb3f1e7a14713212f9c6731ffb5b53948df02b8d31d284)) |
| sin energía, 9,55 TRX | 130.285: TRX suficientes para un destinatario con USDT, no para este | 9,55 TRX ([tx](https://tronscan.org/#/transaction/b24f2c56f9eb474538cc7bf9ebd01c8dac2f914bc1e0a8e8011beb3c925f80fd)) |
| 64.255 de energía, sin TRX | al menos 64.285: faltaron 30 de energía | los 64.255 de energía ([tx](https://tronscan.org/#/transaction/6c75b83e7f8d720beabceca85d7220289e05dd36fe914396322ffc482910450b)) |
| sin energía, 3,97 TRX | al menos el equivalente a 6,43 TRX | 3,97 TRX ([tx](https://tronscan.org/#/transaction/6956bf89382bf8570c7d032199132f188c5080e1841f9476fd0fcfc14a869ebe)) |

Destacan cuatro patrones:

- **Ninguna de las diez llegó a su límite de comisión.** Los límites iban de 30 a 225 TRX, muy por
  encima de lo que quemaron las transferencias. Todas simplemente se quedaron sin energía y sin TRX.
- **El destinatario no tenía USDT.** En tres de las cinco de arriba, el remitente tenía suficiente
  para una transferencia normal (más o menos un paquete de 65.000, o 9,5 TRX), pero el saldo del
  destinatario era cero, y eso duplica la energía. Puede que esa dirección hubiera tenido USDT
  antes: lo que cuenta es el saldo en el momento de la transferencia.
- **Te falta un pelo y lo pierdes todo.** Que falten 30 de energía, o 0,15 TRX, cuesta lo mismo que
  si faltara todo: se gasta el intento entero.
- **Las comisiones se cobran primero.** Una transacción firmada con más de una clave paga una
  comisión multifirma de 1 TRX, y una con nota (memo), una comisión de memo de 1 TRX, antes de
  quemar ningún TRX por energía. La billetera de 14,29 TRX de arriba lo habría logrado sin ese 1
  TRX.

## Cómo solucionarlo

**1. Averigua lo que necesita la transferencia.** Abre el destinatario en
[Tronscan](https://tronscan.org) y mira su saldo de USDT. Algo de USDT: 64.285 de energía. Cero:
130.285. Si no estás seguro: cuenta con 130.285.

**2. Pon la energía en la billetera que envía.** La energía alquilada es la forma más barata: esta
semana, 65.000 de energía por una hora costaban 1–2 TRX en los proveedores más baratos ([precios de
hoy](/es/tron-energy-price/)). En [Alquilar energía TRON](/es/rent-tron-energy/), envía 2,5 TRX por
65.500 de energía, o 5 TRX por 131.000, desde la billetera que va a enviar los USDT; llega en unos
15 segundos y dura una hora. Para otra billetera, o una cantidad exacta, usa la [calculadora de
energía](/es/buy-tron-energy/).

**3. O ten suficientes TRX.** Sin nada de energía, la billetera tiene que poder quemar 6,43 TRX
(13,03 para un destinatario sin USDT), más unos 0,35 TRX por ancho de banda si ya envió una
transacción hoy, más 1 TRX si la billetera es multifirma o la transferencia lleva un memo. Ten un
poco más que eso.

**4. Vuelve a enviar.** La transferencia fallida no movió nada, así que no hay nada que deshacer ni
cancelar. Cuando la billetera tenga suficiente energía o TRX, envía la misma transferencia otra vez.
Lo que gastó la fallida no se reembolsa.

**5. Si el problema es el límite de comisión.** No lo fue en ninguno de los fallos que encontramos,
pero una app o un script pueden fijar su propio límite. Un límite por debajo de lo que quemaría la
transferencia falla de la misma manera, así que, sin energía, tiene que ser de al menos 13,03 TRX
para un destinatario sin USDT.

## No es OUT_OF_ENERGY: REVERT

Una transferencia también puede fallar con `REVERT`. Es el contrato de USDT rechazando la llamada:
por ejemplo, al enviar más USDT de los que tiene la billetera, o desde una dirección que Tether ha
congelado. Ahí la energía no ayuda. Falla pronto y cuesta menos: en nuestra muestra, cada `REVERT`
consumió 8624 de energía, es decir, 0,86 TRX quemados sin energía, más el ancho de banda.

*Cómo medimos: cada llamada `transfer` al contrato de USDT en 200 bloques de mainnet, uno de cada
300 entre el 8 y el 10 de diciembre de 2026, leídas con sus recibos desde un nodo completo de
TronGrid. Las cifras de la tabla son el recibo de cada transacción; sigue los enlaces para verlas en
Tronscan.*
