---
title: "How much TRX do you need to send USDT: 100, 1,000 or 50,000 USDT"
description: "You need 6.8 TRX to send any amount of USDT TRC-20 to a wallet that holds USDT, and 13.4 TRX to one that holds none. Checked on 19,661 real transfers."
updated: 2026-12-24
publish: 2026-12-31
tags: ["fees", "basics"]
section: send
order: 6
figure:
  title: "TRX to keep for one USDT transfer"
  lines:
    - { l: "recipient holds USDT", r: "6.8 TRX" }
    - { l: "recipient holds none", r: "13.4 TRX" }
    - { l: "100 USDT or 50,000 USDT", r: "the same", tone: "ok" }
    - { l: "with rented energy", r: "about 3 TRX", tone: "accent" }
---

**The short answer:** keep **7 TRX** on the wallet to send USDT TRC-20 to an address that already holds USDT,
and **14 TRX** to send to one that holds none. The amount of USDT does not matter: 100, 1,000 and 50,000 USDT
cost the same. With rented energy, about **3 TRX** is enough.

## The exact numbers

| the recipient | energy | burned for energy | + bandwidth | keep on the wallet |
| --- | --- | --- | --- | --- |
| holds any USDT | 64,285 | 6.43 TRX | 0.345 TRX | **6.8 TRX** |
| holds zero USDT | 130,285 | 13.03 TRX | 0.345 TRX | **13.4 TRX** |

The bandwidth part is burned only if you have already sent something in the last day: every account gets 600
free bandwidth a day, and one USDT transfer uses 345.

Add **1 TRX** if the transfer carries a note (memo) or the wallet needs more than one signature.

## Does it cost more to send 1,000 USDT than 100?

No. We read every USDT transfer in 240 blocks between 22 and 24 December 2026, 19,661 successful ones, and
grouped them by amount:

| amount sent | transfers | energy to a wallet with USDT | energy to a wallet without |
| --- | --- | --- | --- |
| 1–10 USDT | 1,432 | 64,285 | 130,285 |
| 10–100 USDT | 4,432 | 64,285 | 130,285 |
| 100–1,000 USDT | 6,400 | 64,285 | 130,285 |
| 1,000–10,000 USDT | 4,650 | 64,285 | 130,285 |
| 10,000–100,000 USDT | 1,335 | 64,285 | 130,285 |
| over 100,000 USDT | 300 | 64,285 | 130,285 |

Every single transfer used one of those two numbers. The fee is for running the contract, and the contract
does the same work for any amount. That makes one large transfer much cheaper than several small ones.

## How to tell which recipient you have

Paste the address into [Tronscan](https://tronscan.org) and look at its USDT balance.

- **Any USDT at all**, even 0.01: the lower number.
- **Zero USDT**: the higher number. This includes addresses that held USDT before and sent it all away, and
  most exchange deposit addresses, which the exchange empties after each deposit.

In our sample, one transfer in five (20%) went to a zero balance. If you cannot check, plan for 14 TRX.

## Why the wallet asks for more than it burns

Wallets show an estimate and often add a reserve, so they may ask for 10, 15 or even 30 TRX. Some help pages
still quote 13.5 and 27 TRX. Those were the right numbers until 29 August 2025, when TRON cut the price of
energy from 210 to 100 SUN. What is actually burned today is in the table above. The rest of your TRX stays in
the wallet.

Do not send with less than the table says, though. A transfer that runs out halfway fails, and the TRX it
burned is not returned ([what happens then](/learn/tron-out-of-energy-error/)).

## How to need less TRX

**Rent the energy for this transfer.** Send 2.5 TRX from the same wallet on
[Rent TRON Energy](/rent-tron-energy/), and 65,500 energy arrives in about 15 seconds. For a recipient with
no USDT, send 5 TRX for 131,000. Keep about 0.35 TRX for bandwidth. Total: about 2.85 TRX instead of 6.43, or
5.35 instead of 13.03. At other providers the price moves through the day
([compare them](/tron-energy-price/)).

**Sending every day?** Then look at [staking TRX for energy](/learn/tron-energy-per-trx-staked/): one transfer
a day needs about 6,600 TRX staked, and you get the TRX back when you unstake.

**No TRX at all?** There are [three ways to send USDT without it](/learn/send-usdt-without-trx/).

*How we measured: every `transfer` call to the USDT contract in 240 mainnet blocks, one in every 240 from 22 to
24 December 2026, with receipts. Burn prices are the network's current parameters: 100 SUN per energy, 1,000
SUN per byte of bandwidth.*
