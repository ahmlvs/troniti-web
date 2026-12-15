---
title: "Cómo verificar lo que puede hacer un permiso de TRON"
description: "Antes de conceder un permiso activo, lee el propio permiso: claves, umbral, la lista de operaciones; qué comprobar en tronscan y las señales de alarma."
updated: 2026-08-04
tags: ["security", "basics"]
order: 7
figure:
  title: "lee el permiso, no la promesa"
  lines:
    - { l: "staking, votar, reclamar", r: "necesario ✓", tone: "ok" }
    - { l: "delegar, recuperar", r: "necesario ✓", tone: "ok" }
    - { l: "Transfer / Unfreeze", r: "nunca ✗", tone: "bad" }
    - { l: "AccountPermissionUpdate", r: "nunca ✗", tone: "bad" }
    - { l: "cualquier extra", r: "aléjate", tone: "accent" }
---

Cualquier servicio que opere tu billetera de TRON, troniti incluido, funciona mediante un **permiso
activo**: una concesión en la cadena que deja a una clave concreta realizar una lista concreta de
operaciones en tu cuenta. El marketing puede decir cualquier cosa. El permiso dice exactamente lo
que dice.

Así se lee uno antes de firmarlo, y así se audita uno que ya has concedido.

## Qué es realmente un permiso

Una cuenta de TRON tiene un **permiso de propietario** (owner: tu clave, con poder total, incluido
el de cambiar los permisos) y hasta ocho **permisos activos**. Cada permiso activo define tres
cosas:

- **Claves y pesos**: quién puede firmar con él;
- **Umbral**: cuánto peso combinado necesita una firma;
- **Operaciones**: la lista exacta de tipos de transacción que este permiso puede ejecutar, guardada
  en la cadena como un mapa de bits. No es una descripción. Es una lista.

Nada que esté fuera de esa lista de operaciones se puede firmar con el permiso: la propia red lo
rechaza. Por eso toda la cuestión de seguridad se reduce a un solo ejercicio: *leer la lista*.

## Cómo leerlo en tronscan

1. Abre la página de tu cuenta en tronscan (pega tu dirección en el buscador).
2. Busca la sección de **permisos**: muestra cada permiso activo con su nombre, umbral, claves y las
   operaciones decodificadas.
3. Para cada permiso, comprueba tres cosas:
   - **De quién es la clave**: una sola clave que reconozcas (la del operador), con un umbral igual
     a su peso. Claves extra que no sepas explicar son una señal de stop.
   - **Qué operaciones están permitidas**: los nombres decodificados, uno por uno.
   - **Si se ha colado algo extra**: lo vemos más abajo.

¿Quieres practicar con uno real? [Aquí tienes una cuenta real con exactamente el permiso de cinco
operaciones](https://tronscan.org/address/TTYhq9poiQzMsAuLz739SaKrwnmjiUuWPG/permissions): ábrela y
compara la lista con este artículo.

## Lo que necesita un operador de rendimiento, y nada más

Gestionar el stake, los votos y el alquiler de energía requiere exactamente cinco operaciones:

- `FreezeBalanceV2`: hacer staking
- `VoteWitness`: votar
- `WithdrawBalance`: reclamar recompensas
- `DelegateResource`: alquilar la energía
- `UnDelegateResource`: recuperarla

Esa es la caja de herramientas completa. Cada una mueve valor *dentro* de tu cuenta o de vuelta *a*
ella. Ninguna puede enviar nada fuera.

## Las señales de alarma

- **`Transfer` / `TransferAsset`**: puede enviar tus TRX o tus tokens fuera. Ningún operador lo
  necesita. Nunca.
- **`UnfreezeBalanceV2`**: puede retirar tu capital del staking, el primer paso para sacarlo. No
  hace falta para generar rendimiento.
- **`AccountPermissionUpdate`**: puede reescribir los propios permisos, incluido añadir todo lo
  anterior. Concederlo es entregar la cuenta.
- **`TriggerSmartContract`**: el silencioso. Parece técnico e inofensivo, pero es la operación
  detrás de cada transferencia TRC-20: un permiso que lo incluya puede mover tus **USDT**. Un
  operador de rendimiento no tiene nada que hacer con él.
- **Cualquier cosa que no sepas nombrar.** La lista es exacta por diseño; una lista de permitidos
  que no entiendes del todo es una lista de bloqueo en la que no puedes confiar. ¿Una operación de
  más? Aléjate. Y no debería hacer falta decirlo: ningún servicio legítimo te pide nunca tu frase
  semilla.

## El principio de coincidencia exacta

La forma más sólida de esta comprobación no es «ninguna operación peligrosa», sino «**exactamente
las operaciones esperadas, bit a bit**». Hay 256 tipos de transacción posibles, y una lista de
bloqueo no puede anticiparlos todos; una lista de permitidos exacta no puede llevarse sorpresas. Así
funciona [nuestra propia verificación](/es/tron-staking/#trust): el permiso tiene que coincidir con
precisión con el conjunto de cinco operaciones, y un solo bit de más la hace fallar.

## Cómo deshacerlo

La clave de propietario siempre está por encima de cualquier permiso activo. Quitar un permiso es
una sola `AccountPermissionUpdate` firmada por *ti*, en cualquier billetera que edite permisos:
surte efecto de inmediato, sin que haga falta la colaboración del operador. (Lo que pasa con tu
stake después está en [¿es seguro alquilar tu energía
TRON?](/es/learn/is-renting-out-tron-energy-safe/))

No confíes. Verifica: son dos minutos leyendo una sola lista.
