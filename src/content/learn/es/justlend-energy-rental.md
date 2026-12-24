---
title: "Alquiler de energía en JustLend: cómo funciona y cuánto cuesta"
description: "JustLend alquila energía TRON a un tipo variable, hoy el 19,2 % anual. El alquiler, el depósito, el coste de las llamadas y cuándo compensa."
updated: 2026-12-24
publish: 2027-02-01
tags: ["energy", "markets"]
section: energy
order: 5
figure:
  title: "65.000 de energía en JustLend, 24 de diciembre de 2026"
  lines:
    - { l: "una hora, usada entera", r: "unos 2,8 TRX" }
    - { l: "un día", r: "6,1 TRX" }
    - { l: "30 días, una transferencia al día", r: "108 TRX = 3,6 cada una" }
    - { l: "la reserva que te devuelven", r: "20 TRX o más" }
    - { l: "dos llamadas al contrato", r: "desde 1,4 TRX más", tone: "bad" }
    - { l: "troniti, una hora", r: "2,5 TRX", tone: "accent" }
---

**La respuesta corta:** JustLend alquila la energía de su gran fondo de TRX a un tipo variable. El 24 de diciembre de 2026 era el **19,2 %
anual** de los TRX que hay detrás de la energía. Tiene sentido si usas energía **todos los días durante semanas** o necesitas mucha. Para
una sola transferencia de USDT sale más caro que un alquiler normal por horas, porque además pagas dos llamadas al contrato y bloqueas una
reserva.

## Cómo funciona

No compras unidades de energía. Alquilas un stake: JustLend delega a tu dirección parte de sus TRX en staking, y ese stake da energía que
se recupera en 24 horas. Hoy un TRX en staking da unos 9,74 de energía al día, así que 65.000 de energía necesitan un stake de **6.674
TRX**. Esos TRX nunca son tuyos: pagas un alquiler por ellos.

El pago que envías tiene tres partes:

- **El alquiler**, que corre por segundos al tipo del momento. Se aplica el mayor de dos tipos, el actual y el suavizado, y se mueve con la
  demanda. En las últimas cuatro semanas lo vimos entre el 13,8 % y el 26,5 % anual.
- **Un día más de alquiler**, porque la energía usada tarda un día en recuperarse.
- **Una reserva de al menos 20 TRX.** Vuelve cuando tú mismo cierras el alquiler.

Así que salen **unos 24 TRX de tu billetera** para alquilar 65.000 de energía durante una hora, y la mayor parte vuelve al cerrar.

## Lo que cuesta al final

| 65.000 de energía durante | alquiler al 19,2 % | por transferencia de USDT, una al día |
| --- | --- | --- |
| 1 hora, usada entera | 2,8 TRX | 2,8 TRX |
| 1 día | 6,1 TRX | 6,1 TRX |
| 3 días | 13,2 TRX | 4,4 TRX |
| 30 días | 108 TRX | 3,6 TRX |

La última energía que usaste se cobra hasta que se recupera; por eso un solo día parece caro.

**Y luego están las llamadas.** Alquilar es una llamada al contrato y cerrar el alquiler es otra: unas 69.300 y 74.100 de energía. El
contrato de JustLend paga hasta el 90 % con su propia energía cuando le queda. En los 13 alquileres que leímos, la parte del usuario fue de
6.900 a 65.000 de energía. Si no tienes energía, son **de 0,7 a unos 6,5 TRX por llamada**, dos veces.

## Compáralo con las alternativas

Una transferencia de USDT a alguien que ya tiene USDT:

| forma | TRX |
| --- | --- |
| quemar TRX | 6,43 |
| JustLend una hora, con las dos llamadas | desde 4,2 |
| [alquilar energía TRON](/es/rent-tron-energy/), una hora | 2,5 |
| el proveedor más barato, media de cuatro semanas | 1,49 |

Con una transferencia **cada día** durante un mes la diferencia es menor. Al 19,2 %, JustLend cuesta 3,6 TRX por transferencia, todavía más
que el alquiler por horas. Gana cuando baja su tipo: por debajo de un 13,7 % anual, una transferencia diaria cuesta menos de 2,5 TRX. Con el
mínimo del 8 %, el tipo base desde septiembre de 2025, serían 1,5 TRX. Así que mira primero el tipo. Lo registramos cada hora junto a otros
seis proveedores ([precios ahora](/es/tron-energy-price/)).

## Cuándo JustLend es buena opción

- Usas una cantidad estable de energía todos los días, durante semanas, y el tipo está bajo.
- Necesitas millones de unidades de golpe: es el mayor fondo de TRON, con 1.450 millones de TRX alquilados ahora mismo.
- Prefieres un contrato, y no una empresa, al otro lado.

Y no lo es para una transferencia ahora mismo, para una billetera con menos de 30 TRX o para una dirección que nadie va a vigilar.

## Cómo alquilar sin perder la reserva

1. Abre JustLend DAO, conecta la billetera y elige Energy Rental. Escribe la dirección a mano: estas webs se imitan a menudo.
2. Indica el destinatario (tu billetera u otra activada, no un contrato), la cantidad y el tiempo, hasta 30 días.
3. Revisa el tipo, el prepago y la parte que te devuelven. Después firma.
4. **Cierra el alquiler tú mismo cuando termines.** Se cobra hasta que devuelves la energía, no hasta que dejas de usarla.
5. **No dejes que se agote el depósito.** Cuando ya no cubre el alquiler, cualquiera puede cerrar el pedido y quedarse la reserva.

*Cómo lo medimos: el tipo y las comisiones se leen del contrato de alquiler de JustLend, cada hora desde el 27 de noviembre y el 24 de
diciembre de 2026; la fórmula viene de su documentación para desarrolladores. Llamadas: 13 alquileres y 6 cierres en 240 bloques del 22 al
24 de diciembre, más dos cierres que fallaron.*
