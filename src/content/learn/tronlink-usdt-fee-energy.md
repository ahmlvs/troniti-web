---
title: "TronLink USDT fee: how much TRX it takes and how to pay less with energy"
description: "TronLink adds nothing of its own: a USDT transfer burns 6.43 or 13.03 TRX when there is no energy. How to read the confirm screen and send for less."
updated: 2026-12-24
publish: 2027-01-28
tags: ["fees", "energy"]
section: send
order: 8
figure:
  title: "sending USDT from TronLink"
  lines:
    - { l: "TronLink's own fee", r: "0", tone: "ok" }
    - { l: "no energy, recipient holds USDT", r: "6.43 TRX", tone: "bad" }
    - { l: "no energy, recipient holds none", r: "13.03 TRX", tone: "bad" }
    - { l: "free bandwidth used up", r: "+0.345 TRX" }
    - { l: "energy on the wallet", r: "0 TRX", tone: "ok" }
    - { l: "troniti Rent, before you send", r: "2.5 TRX", tone: "accent" }
---

**The short answer:** TronLink does not charge for a transfer, the TRON network does. A USDT transfer burns **6.43 TRX** when
the recipient holds USDT and **13.03 TRX** when they hold none. If your wallet has energy, the network uses it first and burns
nothing. So the way to pay less in TronLink is to have the energy there **before** you press Send.

## Energy and bandwidth in TronLink

TronLink shows two resources next to your balance.

- **Energy** pays for running the USDT contract: 64,285 for a recipient with USDT, 130,285 for one without. A new wallet
  has zero. It comes from staking TRX or from renting.
- **Bandwidth** pays for the size of the transaction, 345 for a USDT transfer. Every activated wallet gets 600 a day for
  free, enough for one.

Whatever is missing is burned from your TRX: 100 SUN for a unit of energy, 1,000 SUN for a unit of bandwidth. That is
where 6.43 and 0.345 come from.

## Read the confirm screen before you sign

| what TronLink shows | what it means |
| --- | --- |
| about 6.4 TRX | no energy; the recipient holds USDT |
| about 13 TRX | no energy; the recipient holds no USDT now |
| resources, and 0 TRX | your energy and bandwidth cover it |
| 0.345 TRX | energy is enough, today's free bandwidth is used |
| a warning about not enough TRX or energy | stop: [a failed transfer still costs](/learn/tron-out-of-energy-error/) |

The number is an estimate for this moment. If the recipient spends their last USDT before your transfer lands, it will need
twice the energy.

## How to send USDT from TronLink for less

1. **Check the recipient.** Open the address on [Tronscan](https://tronscan.org). Any USDT there: 65,000 energy is enough.
   Zero: you need 131,000.
2. **Rent the energy from this same wallet.** On [Rent TRON Energy](/rent-tron-energy/) send 2.5 TRX for 65,500 energy or 5 TRX
   for 131,000. It arrives in about 15 seconds and stays an hour.
3. **Look at the energy in TronLink.** Wait until the number changes.
4. **Send the USDT.** The confirm screen should now show resources instead of 6.43 TRX.

Leave about 0.5 TRX on the wallet for bandwidth. All together it is about 2.85 TRX instead of 6.43, or 5.35 instead of 13.03.

Sending from a wallet with no TRX? Sign in to [Buy TRON Energy](/buy-tron-energy/) with TronLink, set that wallet as the receiver,
and pay from another one. Many transfers a day? Compare [staking and renting](/learn/tron-energy-per-trx-staked/).

## GasFree in TronLink

TronLink also supports GasFree: no TRX needed, and the fee is 1.5 USDT per transfer. It works only for USDT held on a separate
GasFree address. For a recipient who holds USDT it costs about twice as much as rented energy, for one who does not about the same
([how GasFree works](/learn/gasfree-tronlink-fee/)).

## Two things to be careful with

- **Offers of "free energy" that ask you to sign.** Nobody needs your signature, your permission or your recovery phrase to give
  you energy. The address is enough. A request to sign an *approval* or a *permission update* is a way to take your tokens
  ([how to check](/learn/revoke-tron-token-approval/)).
- **The imitation apps.** Install TronLink only from tronlink.org or the link there to your app store.

*Sources: energy per transfer, counted over 19,661 USDT transfers of 22–24 December 2026: 80% used 64,285 and 20% used 130,285.
Prices are the chain's current parameters. Our own price is on the Rent page.*
