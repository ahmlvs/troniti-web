---
title: "USDT TRC-20 transfer fee: what you pay, and how to pay less"
description: "A USDT transfer on TRON burns 6.43 TRX (13.03 if the recipient has no USDT) plus 0.345 for bandwidth. Measured on 14,408 transfers; four ways to pay less."
updated: 2026-12-10
tags: ["fees", "energy"]
section: send
order: 1
figure:
  title: "one USDT transfer, December 2026"
  lines:
    - { l: "recipient holds USDT", r: "64,285 energy" }
    - { l: "recipient holds none", r: "130,285 energy" }
    - { l: "no energy: burned", r: "6.43 / 13.03 TRX", tone: "bad" }
    - { l: "+ bandwidth, if the free 600 is spent", r: "0.345 TRX", tone: "bad" }
    - { l: "rented energy, this week", r: "~1–2 TRX", tone: "ok" }
    - { l: "troniti Rent, no sign-up", r: "2.5 TRX", tone: "accent" }
---

*Today's numbers live on the [TRON energy price page](/tron-energy-price/), updated every
hour. This article explains where they come from.*

There is no fixed "USDT fee" on TRON. A transfer is a call to the USDT smart contract, and
the call costs [two network resources](/learn/tron-energy-vs-bandwidth/): **energy** for running the contract and **bandwidth**
for the bytes of the transaction. If your wallet has them, the transfer costs no TRX at all.
If it doesn't, the network burns TRX from your wallet to cover what is missing.

So the fee is really a question of how you cover those two resources. Here is what each
option costs, measured on chain.

## The short answer

| | energy needed | burned with no energy | with rented energy |
| --- | --- | --- | --- |
| to an address that holds USDT | 64,285 | **6.43 TRX** | ~1–2 TRX at the cheapest providers |
| to an address that holds none | 130,285 | **13.03 TRX** | about twice that |
| bandwidth, every transfer | 345 | 0.345 TRX, if the free 600 a day is used up | — |

The burn price is set by TRON governance: 100 SUN (0.0001 TRX) per unit of energy since
29 August 2025, and 0.001 TRX per byte of bandwidth. Multiply it out and you get the
6.43 and 13.03 TRX that wallets show as the fee.

## Why the same transfer can cost twice as much

Every USDT transfer to an address that already holds USDT needs exactly **64,285** energy.
A transfer to an address whose USDT balance is zero needs **130,285**: the contract creates
a new balance entry for it, and writing new storage costs more than updating an existing
one.

The catch most explainers get wrong: it is not about *new* addresses. What counts is the
balance **at the moment of the transfer**. We checked the recipients of 20 random
130,285-energy transfers: **12 of them had received USDT before.** Their balances had simply
been emptied — a wallet sent everything out, an exchange swept a deposit address. Each one
cost the sender the double price again.

In our sample, **24% of all USDT transfers** went to an address with a zero balance. If
you pay people or deposit to exchanges, plan for 130,285 unless you know the recipient
holds USDT right now — you can check its balance on [Tronscan](https://tronscan.org).

## Bandwidth: the other 0.345 TRX

Each USDT transfer is about 345 bytes, so it needs 345 bandwidth. Every TRON account gets
600 free bandwidth a day — enough for **one** transfer. A second transfer the same day
can't use the 255 left over: the network burns the full 0.345 TRX instead.

Bandwidth comes back over 24 hours, and staked TRX can add more. In our sample, **41% of
USDT transfers** paid the 0.345 TRX bandwidth burn.

Two more details. A transfer signed by more than one key (a multi-signature wallet) or
carrying a note (a memo) pays **1 TRX more**, whatever its energy: 1.1% of the transfers in
our sample did. And paying for energy also uses bandwidth. A TRX payment takes about 265 of
your free 600, so if you rent energy and send USDT from the same wallet on the same day,
expect the transfer itself to burn 0.345 TRX for bandwidth.

## Who actually burns

We read every USDT transfer in 200 blocks spread across 8–10 December 2026: **14,408
transfers**.

- **8.6%** had no energy at all and burned the full price: 6.43 or 13.03 TRX.
- **9.9%** burned at least some TRX for energy; the median burn was 6.43 TRX.
- The rest — about nine in ten — were paid entirely with staked or rented energy.

That one transfer in eleven adds up. At the rate in our sample, senders burn roughly
**1.6 million TRX a day** on USDT transfers they could have covered with energy.

## Four ways to pay less

**1. Rent energy for the transfer.** Energy providers delegate energy to your address for a
short time — usually an hour — for a fraction of the burn. This week the cheapest 65,000
energy for an hour cost between 0.98 and 2.08 TRX, typically about 1.4 TRX; the middle of
the market was about 2.1. The [price page](/tron-energy-price/) shows every provider's price,
checked hourly. Most providers need an account or a deposit.

On [Rent TRON Energy](/rent-tron-energy/) you send 2.5 TRX from any wallet and 65,500 energy
lands on that wallet in about 15 seconds — no sign-up. 5 TRX gets 131,000, enough for a
transfer to an address with no USDT. To send energy to another address, or an exact
amount, use the [energy calculator](/buy-tron-energy/).

**2. Stake TRX for energy.** Under [Stake 2.0](/learn/tron-stake-2-0-explained/) each staked
TRX gives about 9.8 energy a day today. One transfer a day to a USDT holder takes about
6,600 TRX staked; one to an empty address, about 13,400. It pays off for steady, high
volume — and the stake keeps [earning voting rewards](/tron-staking/) on top.

**3. Pay the fee in USDT.** Some wallets support GasFree, which takes the fee in USDT
instead of TRX: 1.5 USDT a transfer, and 3 for a wallet's first, in every one of the 400
GasFree transfers we read on 14 December. You need no TRX at all, but the USDT has to sit on
the wallet's separate GasFree address ([how it works, and the catch](/learn/send-usdt-without-trx/)).
At today's prices that is less than burning and more than renting energy.

**4. Send fewer, larger transfers.** The fee doesn't depend on the amount: 10 USDT and
100,000 USDT cost the same energy. Batching payouts cuts the fee per dollar moved.

## Don't make the expensive mistake

A transfer that runs short of energy doesn't just cost more. If the wallet can't burn
enough TRX to cover the gap, the transfer **fails, and everything it used up is still spent**.
The most common way to get there: rent 65,000 energy, then send to an address that holds
no USDT. We looked at what real failed transfers cost in
[OUT_OF_ENERGY on TRON](/learn/tron-out-of-energy-error/).

## A checklist before you send

- Does the recipient hold USDT right now? If not, or if you don't know, plan for 130,285
  energy.
- Do you have the energy on the sending wallet — your own, or rented in the last hour?
- Is this your first transfer from that wallet today? If not, keep 0.345 TRX for bandwidth.
- No energy and no plan? Keep at least 6.43 TRX (13.03 for an empty address) plus 0.35 for
  bandwidth — and 1 TRX more for a multi-signature wallet or a memo — or the transfer may fail.

*How we measured: every `transfer` call to the USDT contract in 200 mainnet blocks, one in
every 300 between 8 and 10 December 2026, read with their receipts from a TronGrid full
node. Energy per transfer, burns and bandwidth come straight from the receipts. The burn
prices are the chain's current parameters.*
