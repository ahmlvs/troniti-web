---
title: "How to get TRX for fees, and how little you really need"
description: "A few TRX are enough to send USDT TRC-20. Where to get them, what exchanges charge to withdraw TRX, and the case when you do not need any TRX at all."
updated: 2026-12-24
publish: 2027-02-25
tags: ["fees", "basics"]
section: send
order: 10
figure:
  title: "TRX for one USDT transfer"
  lines:
    - { l: "with rented energy", r: "about 3 TRX", tone: "ok" }
    - { l: "without energy", r: "7 TRX", tone: "bad" }
    - { l: "to an address with no USDT", r: "13.4 TRX", tone: "bad" }
    - { l: "withdrawing TRX from an exchange", r: "1–3 TRX fee, min 0.8–20" }
    - { l: "no TRX at all", r: "energy paid from another wallet", tone: "accent" }
---

**The short answer:** for one USDT transfer you need **about 3 TRX** if you rent energy first, or 7 TRX if you simply burn (13.4 if the recipient holds no USDT). The usual way to get it is to buy TRX on an exchange and withdraw it to your
wallet over the **TRON network**. If someone else can pay, you may need no TRX at all.

## First, how much you need

| what you do | keep on the wallet |
| --- | --- |
| one USDT transfer, energy rented for 2.5 TRX | 3 TRX |
| one USDT transfer without energy | 7 TRX |
| the same, the recipient holds no USDT | 14 TRX |
| a TRX transfer | 0 within the free daily allowance, otherwise 0.3 TRX |
| ten USDT transfers with rented energy | about 30 TRX |

Do not buy 100 TRX "just in case" for one transfer. More detail: [how much TRX to send USDT](/learn/how-much-trx-to-send-usdt/).

## Five ways to get TRX

**1. Withdraw it from an exchange.** The most common way. Buy TRX for the smallest amount, choose Withdraw, network **TRON (TRC20)**, and paste your `T` address. In December 2026 it cost:

| exchange | fee for TRX | smallest withdrawal |
| --- | --- | --- |
| Poloniex | 1 TRX | 10 TRX |
| KuCoin | 1.2 TRX or more | 5 TRX |
| HTX | 1.5 TRX | 0.8 TRX |
| LBank, WhiteBIT | 1.5 TRX | 5 TRX |
| Bitget | 1.5 TRX | 17.5 TRX |
| Binance | 2 TRX | 20 TRX |
| XT | 3 TRX | 11 TRX |

**Mind the network.** Binance also offers TRX over BNB Smart Chain and Ethereum, and it is cheaper. That TRX is a token on another network. It will not pay for anything on TRON.

**2. Ask the person who pays you.** Someone who sends you USDT can add 3–5 TRX. If your address is new, this also activates it, and the activation costs them 1.1 TRX.

**3. Send it from your own other wallet**, or ask a friend. A TRX transfer to an active address uses the free daily allowance or 0.27 TRX.

**4. Buy TRX inside the wallet** with a card. It works at once, but the providers have a minimum, often tens of dollars, and a fee of a few per cent. Fine if you want TRX anyway, dear for one transfer.

**5. Swap a little USDT for TRX.** On an exchange this is easy. Inside a TRON wallet a swap is itself a contract call and needs more energy than a transfer, so with zero TRX it will not go through.

## Maybe you do not need TRX

A transfer needs energy and bandwidth, not TRX as such. If your address has ever received TRX, somebody can [pay for energy to it from another wallet](/buy-tron-energy/): 2.49 TRX for one transfer. Your
wallet then sends with nothing burned. All three options are in [how to send USDT without TRX](/learn/send-usdt-without-trx/).

If you never want to hold TRX, [GasFree](/learn/gasfree-tronlink-fee/) takes its 1.5 USDT fee from the USDT itself.

## Two traps

- **"Free TRX" and "TRX giveaways".** A site that asks for your recovery phrase, a wallet connection or a small "activation" payment gives nothing.
- **A wallet with USDT whose recovery phrase a stranger shares**, asking you to add TRX for the fee. The USDT cannot be moved, and your TRX is gone in seconds
  ([how that scam works](/learn/tron-multisig-scam/)).

*How we measured: withdrawal fees from the exchanges' own public data on 24 December 2026; they change without notice. Burn amounts are 64,285 and 130,285 energy at 100 SUN, plus 0.345 TRX for bandwidth, rounded up.*
