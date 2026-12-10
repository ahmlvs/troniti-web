---
title: "OUT_OF_ENERGY on TRON: why a USDT transfer failed, and what it still cost"
description: "A USDT transfer that fails with OUT_OF_ENERGY moves no USDT but still spends the energy and TRX it had. Real failures from the chain, what each one lost, and how to avoid it."
updated: 2026-12-10
tags: ["errors", "fees"]
section: send
order: 2
figure:
  title: "a real failed transfer, 8 Dec 2026"
  lines:
    - { l: "the recipient held no USDT", r: "needs 130,285" }
    - { l: "the sender had", r: "65,004 energy + 1 TRX" }
    - { l: "result", r: "OUT_OF_ENERGY ✗", tone: "bad" }
    - { l: "USDT moved", r: "0", tone: "bad" }
    - { l: "still spent", r: "65,004 energy + 1 TRX", tone: "bad" }
    - { l: "what would have worked", r: "131,000 energy · 5 TRX", tone: "accent" }
---

*Need energy right now? [Rent TRON energy](/rent-tron-energy/): 2.5 TRX for one transfer to
an address that holds USDT, 5 TRX for one to an address that holds none. Then send again.*

You sent USDT on TRON, the wallet showed a fee, and the transaction came back **failed**.
Tronscan says `OUT_OF_ENERGY`. Your USDT is still in your wallet — but the TRX or energy you
had is gone.

Here is what happened, what it cost the people it happened to this week, and how to make
sure the next transfer goes through.

## What OUT_OF_ENERGY means

A USDT transfer is a smart-contract call, and the call is paid for in **energy**: 64,285
for a transfer to an address that holds USDT, 130,285 to one that holds none
([why the difference](/learn/usdt-trc20-transfer-fee/)).

The network takes that energy from three places, in order:

1. the energy on your wallet — staked or rented;
2. TRX burned from your wallet, at 0.0001 TRX per missing unit of energy;
3. but never more TRX than the transaction's **fee limit**, the cap your wallet sets on what
   one call may burn.

If all three together can't cover the call, it runs out halfway. The contract stops, the
USDT doesn't move, and the transaction is recorded as failed with `OUT_OF_ENERGY`.

## Why a failed transfer still costs you

The energy was spent on running the contract up to the point where it stopped — so it is
not given back. A transfer that fails with `OUT_OF_ENERGY` uses up **everything it could**:
all the energy on the wallet, and the TRX it was allowed to burn. Bandwidth is paid as
usual.

## Real failures, measured

We read 14,408 USDT transfers in 200 blocks spread across 8–10 December 2026. Ten failed
with `OUT_OF_ENERGY`, about one in 1,400. Together they spent 40.8 TRX and almost 130,000
energy, and moved no USDT. Five of them:

| what the wallet had | what the transfer needed | what it lost |
| --- | --- | --- |
| 65,004 energy, 1 TRX | 130,285 — the recipient held no USDT | all the energy and the 1 TRX ([tx](https://tronscan.org/#/transaction/50fd44cb78507e0b62ffdd38684dc9246936dce893b668abcb3ef8d360b25204)) |
| no energy, 14.29 TRX, two signatures | 130,285 — after the 1 TRX multi-signature fee and 0.41 for bandwidth, 0.15 TRX short | 14.29 TRX ([tx](https://tronscan.org/#/transaction/b3d0f901c6a42a1264eb3f1e7a14713212f9c6731ffb5b53948df02b8d31d284)) |
| no energy, 9.55 TRX | 130,285 — enough TRX for a holder, not for this | 9.55 TRX ([tx](https://tronscan.org/#/transaction/b24f2c56f9eb474538cc7bf9ebd01c8dac2f914bc1e0a8e8011beb3c925f80fd)) |
| 64,255 energy, no TRX | at least 64,285 — 30 energy short | all 64,255 energy ([tx](https://tronscan.org/#/transaction/6c75b83e7f8d720beabceca85d7220289e05dd36fe914396322ffc482910450b)) |
| no energy, 3.97 TRX | at least 6.43 TRX worth | 3.97 TRX ([tx](https://tronscan.org/#/transaction/6956bf89382bf8570c7d032199132f188c5080e1841f9476fd0fcfc14a869ebe)) |

Three patterns stand out:

- **Not one of the ten hit its fee limit.** The limits were 30 to 225 TRX, far above what
  the transfers burned. Every one of them simply ran out of energy and TRX.
- **The recipient held no USDT.** In three of the five above, the sender had enough for a
  normal transfer — about one 65,000 package, or 9.5 TRX — but the recipient's balance was
  zero, which doubles the energy. That address may well have held USDT before: what counts
  is the balance at the moment of the transfer.
- **Short by a hair, lose it all.** Thirty energy short, or 0.15 TRX short, costs the same
  as being short by everything: the whole attempt is spent.
- **Fees come off the top.** A transaction signed by more than one key pays a 1 TRX
  multi-signature fee, and one with a note (memo) a 1 TRX memo fee, before any TRX is burned
  for energy. The 14.29 TRX wallet above would have made it without that 1 TRX.

## How to fix it

**1. Find out what the transfer needs.** Open the recipient on [Tronscan](https://tronscan.org)
and look at its USDT balance. Any USDT: 64,285 energy. Zero: 130,285. Not sure: plan for
130,285.

**2. Get the energy onto the sending wallet.** Rented energy is the cheapest way: this week
65,000 energy for an hour cost about 1–2 TRX at the cheapest providers
([today's prices](/tron-energy-price/)). On [Rent TRON Energy](/rent-tron-energy/), send 2.5 TRX
for 65,500 energy or 5 TRX for 131,000 from the wallet that will send the USDT; it arrives in
about 15 seconds and lasts an hour. For another wallet, or an exact amount, use the
[energy calculator](/buy-tron-energy/).

**3. Or keep enough TRX.** With no energy at all, the wallet must be able to burn 6.43 TRX
(13.03 for a recipient with no USDT), plus about 0.35 TRX for bandwidth if it has already
sent a transaction today, plus 1 TRX if the wallet is multi-signature or the transfer carries
a memo. Keep a little more than that.

**4. Send again.** The failed transfer moved nothing, so there is nothing to undo or cancel.
Once the wallet has enough energy or TRX, send the same transfer again. What the failed one
spent is not refunded.

**5. If the fee limit is the problem.** It wasn't in any failure we found, but an app or a
script can set its own fee limit. A limit below what the transfer would burn fails the same
way, so with no energy it needs to be at least 13.03 TRX for a recipient with no USDT.

## Not OUT_OF_ENERGY: REVERT

A transfer can also fail with `REVERT`. That is the USDT contract refusing the call — for
example, sending more USDT than the wallet holds, or from an address Tether has frozen.
Energy doesn't help there. It fails early and costs less: in our sample each `REVERT` used
8,624 energy, which is 0.86 TRX burned without energy, plus bandwidth.

*How we measured: every `transfer` call to the USDT contract in 200 mainnet blocks, one in
every 300 between 8 and 10 December 2026, read with their receipts from a TronGrid full
node. The figures in the table are each transaction's own receipt; follow the links to see
them on Tronscan.*
