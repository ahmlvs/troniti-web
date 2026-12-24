---
title: "TRON Stake 2.0, explicado: staking, recompensas por votación y sTRX"
description: "Staking de TRX con Stake 2.0: votos y recompensas (~3,3% anual), energía o ancho de banda a diario, salida en 14 días; frente al sTRX de JustLend y un operador."
updated: 2026-12-01
tags: ["basics", "staking"]
order: 1
figure:
  title: "stake 2.0: lo que obtienes"
  lines:
    - { l: "haces staking de TRX", r: "siguen en tu billetera ✓", tone: "ok" }
    - { l: "obtienes votos", r: "recompensas ~3,3%/año" }
    - { l: "obtienes un recurso", r: "energía / ancho de banda · a diario" }
    - { l: "retiras el staking", r: "14 días de espera del protocolo" }
    - { l: "la mitad más grande", r: "el recurso", tone: "accent" }
---

Los TRX sin más no producen nada. En staking, esos mismos TRX siguen en tu billetera y empiezan a
producir dos cosas a la vez. Aquí está el modelo completo, en una sola lectura.

## Hacer staking en TRON no envía tus TRX a ninguna parte

Con Stake 2.0, el modelo de staking de TRON desde 2023, el staking es una operación que tu billetera
hace sobre sí misma. Los TRX se congelan donde están, en tu propia cuenta: no hay un contrato de
staking en el que depositar ni un validador que guarde tus monedas. Retirar el staking está a una
transacción de distancia (más un periodo de espera, que vemos abajo).

Merece la pena detenerse en esto, porque es distinto de la mayoría de las cadenas: en TRON, «en
staking» nunca significa «enviado a otro sitio».

Lo que cambió Stake 2.0 respecto al antiguo modelo de «congelar» (freeze): haces staking una vez y
obtienes votos *y* un recurso; puedes prestar ese recurso a cualquier dirección y recuperarlo sin
retirar el staking; y puedes retirar del staking cualquier parte cuando quieras, con una espera de
14 días.

## Primera cosa: votos

Cada TRX en staking te da un voto. Votas por [super representantes](/es/learn/tron-super-representatives-voting-rewards/), los productores de bloques, y
la red paga recompensas por votación por respaldarlos. En la práctica, eso ronda el **~3,3% anual**,
con pequeñas variaciones según el validador y su comisión.

Dos mecánicas que mucha gente pasa por alto:

- Las recompensas no llegan solas: se acumulan y hay que **reclamarlas**, y solo se permite un
  reclamo por cada ventana de 24 horas.
- Las recompensas no se capitalizan solas. Capitalizar significa reclamar → volver a hacer staking →
  volver a votar, y hacerlo a diario. Es justo el tipo de rutina que, sin que nadie lo note, no se
  hace.

## Segunda cosa: un recurso

Al hacer staking eliges qué produce el stake: **energía** o **ancho de banda**. Tu parte del total
de TRX en staking decide cuánto se regenera para ti cada 24 horas.

- El **ancho de banda** paga las transacciones simples, como las transferencias de TRX. Además, cada
  cuenta recibe una pequeña asignación diaria gratis (600 puntos, más o menos una transferencia al
  día), así que las billeteras de uso ocasional rara vez necesitan más.
- La **energía** paga las llamadas a contratos inteligentes, incluidas todas las transferencias de
  USDT en TRON. Ahí está la demanda real y diaria de la red.

Si buscas rendimiento, no hay color: la energía es la mitad que se puede [alquilar a cambio de
ingresos reales](/es/learn/how-tron-energy-rental-works/), normalmente la fuente más grande, además
de los votos, que conservas en cualquier caso.

## Salir: la salida de 14 días

Puedes retirar del staking cualquier cantidad en cualquier momento. Se aplican dos reglas de tiempo,
ambas del protocolo:

- Los TRX retirados del staking esperan [14 días](/es/learn/unstake-trx/) antes de poder sacarse. Sus votos y su recurso
  se detienen de inmediato: la espera afecta al dinero, no a tu exposición.
- La energía que has delegado tiene que volver primero: una delegación dura hasta el final de su
  plazo (días, con un máximo de 30) antes de que esa parte del stake pueda retirarse.

Ningún permiso, ningún operador y ningún mercado cambia nada de esto: así funciona el protocolo para
todos.

## Hacer staking por tu cuenta, sTRX o un operador

Hay tres formas habituales de tener TRX en staking. Se diferencian en dónde están los TRX y en quién
hace el trabajo diario:

| | Stake 2.0 por tu cuenta | sTRX (JustLend DAO) | Un operador |
|---|---|---|---|
| Dónde están los TRX | en tu billetera | en el contrato de JustLend; tú tienes sTRX | en tu billetera |
| Recompensas por votación | si reclamas y vuelves a votar | incluidas en el rendimiento del sTRX | reclamadas, reinvertidas y revotadas a diario |
| Energía | para usarla tú o alquilarla a mano | en un fondo común; la mayor parte sin alquilar | alquilada en tu nombre |
| Lo que gana | ~3,3% anual (votación) | ~4,1% anual, real | votación + alquiler de energía |
| Recuperar los TRX | retirar del staking: 14 días | canjear (14 días de espera) o vender sTRX | retirar del staking: 14 días |

- **sTRX** es un token de staking líquido: depositas TRX en el contrato de JustLend y recibes sTRX,
  que crece frente al TRX a medida que el fondo gana. Es sencillo y puedes venderlo en cualquier
  momento, pero los TRX salen de tu billetera. Nuestra medición de agosto de 2026 situó su
  rendimiento real a 7 días en el **4,09%**, mientras la web de JustLend mostraba un 6,17%: el sTRX
  gana lo que la cadena paga al fondo, y la mayor parte de la energía del fondo no se alquila.
- **Un operador** trabaja mediante un permiso restringido sobre *tu* billetera. Reclama, reinvierte,
  vota y alquila tu energía cada día, y el permiso no puede mover tus TRX. Eso es lo que hace
  troniti: la [página de staking](/es/tron-staking/) muestra las cifras y cómo comprobar el permiso.

## La trampa silenciosa

Todo lo anterior solo ocurre si alguien lo mueve. Las recompensas se quedan sin reclamar, la energía
ociosa caduca cada día, los votos se desvían cuando los validadores cambian sus condiciones. Por eso
la mayoría de los poseedores se queda en ~3%: no porque no haya más, sino porque capturarlo es [un
trabajo de operaciones diario](/es/tron-staking/#engine).

La mecánica, eso sí, ya es tuya: dos fuentes, una billetera, todo reversible.
