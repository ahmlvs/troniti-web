---
title: "Cómo alquilar (vender) tu energía TRON, paso a paso"
description: "El camino manual: staking para energía, precio neto, operaciones desde tu billetera, pagos verificados en la cadena y lo que nunca se hace: enviar TRX a nadie."
updated: 2026-12-01
tags: ["energy", "basics"]
order: 5
figure:
  title: "el ciclo manual"
  lines:
    - { l: "staking → energía", r: "una vez" }
    - { l: "precio neto", r: "bruto × parte del vendedor" }
    - { l: "ejecutar órdenes", r: "firmadas desde TU billetera ✓", tone: "ok" }
    - { l: "verificar pagos", r: "en la cadena, uno a uno" }
    - { l: "enviar TRX a alguien", r: "nunca ✗", tone: "bad" }
---

Alquilar tu energía (prestarla, según el vocabulario de algunos mercados) no requiere ningún
operador ni acceso especial: solo una billetera, TRX en staking y algo de disciplina diaria. Este es
el camino manual honesto, el mismo ciclo que nosotros ejecutamos con software.

## Paso 1 — staking para energía

Al hacer staking, elige **energía** como recurso (los votos vienen con el stake en cualquier caso;
emítelos, son el ~3,3% de base). Tu asignación diaria de energía es proporcional a tu parte del
total de TRX en staking; se regenera cada 24 horas y caduca si no se usa. Lo básico está en [Stake
2.0, explicado](/es/learn/tron-stake-2-0-explained/).

## Paso 2 — elige tu mercado

Los libros de órdenes públicos (TronEnergize, TEM) te dejan ejecutar órdenes directamente; TronSave
funciona con claves de API para los vendedores. Ojo con los mínimos: TronSave pide ~100k de energía
por operación, TEM ~50k; con un stake pequeño, empieza donde se aceptan operaciones pequeñas. Las
cifras medidas de cada mercado están en [Mercados de energía TRON
comparados](/es/learn/tron-energy-markets-compared/).

## Paso 3 — fija el precio por el neto, no por el libro

El precio publicado es bruto; tú recibes **bruto × parte del vendedor** (~70–75% según el mercado,
menos cualquier comisión fija). Compara siempre los mercados por el número neto: un precio de
escaparate mejor puede pagar peor después de la parte del mercado.

## Paso 4 — firma la delegación desde tu propia billetera

Una operación es una transacción `DelegateResource` que **firmas desde tu propia billetera**: la
energía se delega al comprador por un plazo fijo (días; el protocolo limita los bloqueos a 30), y el
mercado te paga en TRX. Dos anclas de seguridad:

- Delegar no es transferir: tus TRX siguen en staking, en tu billetera, y siguen votando.
- **Alquilar tu energía nunca requiere enviar TRX a nadie.** Cualquier «comisión de activación» o
  «depósito para empezar a ganar» es una estafa, sin más.

## Paso 5 — verifica el pago en la cadena

El pago llega como una transferencia de TRX desde la billetera de pagos del mercado. Compáralo con
el neto que esperabas: una pequeña desviación (fracciones de un 1%) es normal, porque los mercados
recalculan la energía acreditada con su propia conversión. El panel del mercado es una afirmación;
la transferencia en tu billetera es el hecho.

## Paso 6 — la parte diaria

Recupera las delegaciones vencidas, vuelve a ofrecer la energía liberada, reclama las recompensas
por votación dentro de la ventana de 24 horas, vuelve a hacer staking, vuelve a votar y vigila los
precios de tres libros de órdenes. Cada paso es pequeño; lo difícil es la disciplina: sáltate unos
días y la energía ociosa simplemente se evapora sin haber ganado nada.

## La alternativa a la disciplina

Ese ciclo es exactamente lo que [el motor de troniti](/es/tron-staking/#engine) ejecuta
automáticamente: los mismos pasos, con precios netos de la parte del mercado, verificados en la
cadena, cada día. Si se lo confías a cualquier operador (nosotros incluidos), lee antes el permiso:
[cómo verificar lo que puede hacer un permiso de TRON](/es/learn/verify-tron-permission/).
