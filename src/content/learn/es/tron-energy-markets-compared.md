---
title: "Mercados de energía TRON comparados: lo que el vendedor cobra en neto"
description: "TronSave, TronEnergize y TEM cotizan precios brutos: el vendedor cobra el 70–75%. Partes medidas, comisiones fijas, mínimos y cómo llegan los pagos."
updated: 2026-12-01
tags: ["markets", "energy"]
order: 4
figure:
  title: "lo que de verdad se queda el vendedor"
  lines:
    - { l: "TronEnergize", r: "~75% del precio del libro" }
    - { l: "TronSave", r: "~75% − 0,3 TRX por operación" }
    - { l: "TEM", r: "~70% del precio del libro" }
    - { l: "libros de órdenes", r: "cotizan en bruto ✗", tone: "bad" }
    - { l: "tu billetera", r: "recibe el neto ✓", tone: "ok" }
---

Los libros de órdenes de los mercados de energía muestran un número. Tu billetera recibe otro. La
diferencia es la parte del mercado, y ningún mercado la imprime junto al precio. (Alquilar la
energía o prestarla: los mercados usan ambas palabras; la mecánica y las comisiones son las mismas.)

Las partes de abajo no son suposiciones ni arqueología de términos del servicio: están medidas en
nuestras propias operaciones en producción hasta mediados de 2026, y se vuelven a medir
continuamente, porque fijamos precios con ellas cada día. (Esta página es el lado del vendedor. Lo
que pagan los compradores por la energía de una transferencia en cada proveedor, comprobado cada
hora, está en [Precio de la energía TRON hoy](/es/tron-energy-price/).)

## El número que nadie imprime

Cuando un comprador paga, por ejemplo, 45 SUN por unidad de energía al día, el vendedor no recibe 45
SUN. El mercado se queda una parte de cada operación (en nuestras mediciones, **entre el 25 y el 30%
según el mercado**), y algunos añaden además una comisión fija por operación.

Eso significa dos cosas que conviene interiorizar:

- **Los precios del libro exageran tus ingresos en una cuarta parte o más.** Cualquier estimación de
  rendimiento basada en los precios del libro de órdenes es ficción hasta que se multiplica por la
  parte del vendedor.
- **Ordenar los mercados por el precio del libro es un error.** Un precio bruto más alto en un
  mercado que deja el 70% puede pagar menos que uno más bajo en otro que deja el 75%. El único
  número que importa es el neto.

## Los tres mercados, medidos

| mercado | el vendedor se queda | comisiones fijas | mínimo práctico |
| --- | --- | --- | --- |
| TronEnergize | ~75% | — | acepta operaciones pequeñas |
| TronSave | ~75% | ~0,3 TRX/operación | ~100k de energía/operación |
| TEM | ~70% | — | ~50k de energía/operación |

Algunas notas que no caben en una tabla:

- **La comisión fija de TronSave importa en lo pequeño.** 0,3 TRX es ruido en una operación grande y
  un mordisco real en una diminuta: allí, las órdenes pequeñas pueden dejar menos neto de lo que
  sugiere la parte.
- **Los mínimos deciden quién puede jugar dónde.** Con un stake pequeño, el mínimo de ~100k de
  energía por operación de TronSave puede quedar simplemente fuera de alcance, y el de ~50k de TEM
  también, lo que deja a TronEnergize como el mercado que acepta las órdenes pequeñas que los demás
  no aceptan.
- **El acceso es distinto.** TronEnergize y TEM son libros de órdenes públicos; TronSave usa un
  modelo con clave de API para los vendedores. Ninguno guarda nunca tus TRX: las operaciones son
  delegaciones en la cadena en todos los casos.

## Cómo llegan de verdad los pagos

Los pagos llegan como transferencias normales de TRX desde la billetera de pagos del mercado,
normalmente poco después de que se confirme la delegación. Dos hábitos mantienen esto honesto:

- **Espera pequeñas desviaciones y verifica dentro de una tolerancia.** Los mercados recalculan la
  energía acreditada con su propia tasa de conversión, así que el pago puede diferir de tu
  estimación en menos de un 1%. Cotejamos cada pago en la cadena con el neto esperado y marcamos
  cualquier diferencia de más de ~0,1%.
- **Desconfía del registro, confía en la cadena.** La respuesta de la API de un mercado es una
  afirmación; la delegación que llega a la cadena y la transferencia que llega a la billetera son
  hechos. Nuestro ciclo confirma ambos antes de registrar ningún ingreso.

## Qué cambia esto en la estrategia

Fijar precios por el neto cambia el panorama de maneras que mirar el libro nunca muestra. Un mercado
con los mejores precios de escaparate puede ser el que peor paga después de su parte; un mercado
«peor» puede ganar en operaciones pequeñas porque no cobra comisión fija; y cuando las tasas flotan,
la diferencia entre los precios *netos* de los mercados es lo que decide adónde va la siguiente
delegación.

Hacerlo a mano significa vigilar tres libros, tres modelos de comisiones y tres mínimos, cada día.
Esa comparación es buena parte de lo que automatiza [el motor](/es/tron-staking/#engine): cada
operación se valora neta de la parte del mercado antes de colocarla.

¿Nuevo en el mecanismo en sí? Empieza por [cómo funciona el alquiler de energía
TRON](/es/learn/how-tron-energy-rental-works/); y la lista honesta de lo que puede salir mal y lo
que no está en [¿es seguro alquilar tu energía TRON?](/es/learn/is-renting-out-tron-energy-safe/)

*Las partes y los mínimos son nuestras mediciones, de mediados de 2026, en operaciones reales. Los
mercados pueden cambiar sus condiciones: cuando lo hacen, esta página se actualiza, no se defiende.*
