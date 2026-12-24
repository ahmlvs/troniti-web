---
title: "Cheapest network to send USDT: TRC-20, ERC-20, BEP-20 and TON compared"
description: "We measured USDT transfer fees: BNB Smart Chain and Polygon cost under a cent, Ethereum about $0.11, TRON $1.84 without energy. Which network to pick, and why."
updated: 2026-12-24
publish: 2027-01-18
tags: ["fees", "basics"]
section: move
order: 2
figure:
  title: "one USDT transfer from your own wallet"
  lines:
    - { l: "BNB Smart Chain, Polygon", r: "under $0.01", tone: "ok" }
    - { l: "Ethereum (ERC-20)", r: "about $0.11", tone: "ok" }
    - { l: "TRON, cheapest rented energy", r: "about $0.50" }
    - { l: "TRON, no energy", r: "$1.84, or $3.74", tone: "bad" }
---

**The short answer:** in December 2026 the cheapest places to move USDT are **BNB Smart Chain and Polygon**, where a
transfer costs less than a cent. **Ethereum**, long the expensive one, cost about **$0.11**. **TRON costs $1.84**, or
$3.74 to an empty address, if your wallet has no energy, and from about $0.50 with rented energy.

We sell TRON energy, so it would suit us to say otherwise. But the first rule matters more than any price: **send on the
network the recipient gave you**. A cheaper network that the recipient cannot receive on costs you everything.

## Fees from your own wallet

| network | token | one USDT transfer | how we know |
| --- | --- | --- | --- |
| BNB Smart Chain | BEP-20 | $0.002 | 118 transfers, 24 December |
| Polygon | — | $0.001 | 121 transfers, 24 December |
| Ethereum | ERC-20 | **$0.11** (from $0.02 to $0.51) | 332 transfers over 7 days |
| TRON, with energy from the cheapest provider | TRC-20 | about $0.50 | 1.5 TRX, plus 0.35 for bandwidth |
| TRON, energy from a shop without an account | TRC-20 | about $0.80 | 2.5 TRX, plus 0.35 for bandwidth |
| TRON, no energy, recipient holds USDT | TRC-20 | **$1.84** | 6.43 TRX |
| TRON, no energy, recipient holds none | TRC-20 | **$3.74** | 13.03 TRX |

TRX was $0.287 and ETH $1,543 at the time. Fees on Ethereum follow its traffic: on a busy day the same transfer can cost
several dollars, as it did for years. TRON's fee in TRX is the same at any hour and changes only when TRON votes on
it.

## Fees when you withdraw from an exchange

An exchange charges its own price, and that has little to do with the network's.

| network | Binance | Bybit | OKX | KuCoin |
| --- | --- | --- | --- | --- |
| TRC-20 | 2 | 1.3 | 2 | 1.99 |
| ERC-20 | 0.4 | 0.8 | 0.14 | 5.5 |
| BEP-20 | 0.01 | 0.15 | — | 1 |
| Solana | 0.7 | 0.5 | 0.2 | 1.5 |
| TON | 0.3 | 0.15 | 0.017 | 0.5 |

In USDT, December 2026. [The full table of 12 exchanges](/learn/usdt-withdrawal-fees-exchanges/).

## So why does everyone still ask for TRC-20?

Because everyone else has it. Exchangers, shops, freelancers and P2P traders across the CIS, Asia, Latin America and
Africa hold their USDT on TRON, and a payment has to arrive where the other person's wallet is. If you are paid in TRC-20
and pay others in TRC-20, moving to another network and back costs more than it saves.

It is also predictable: the transfer is confirmed in about a minute
([how long it takes](/learn/how-long-does-usdt-trc20-transfer-take/)), and the fee does not jump.

## How to choose

1. **The recipient named a network?** Use it. An address starting with `T` is TRON; one starting with `0x` can be
   Ethereum, BNB Smart Chain or Polygon, so ask which.
2. **Both wallets are yours, or the recipient takes anything?** BNB Smart Chain or Polygon. You need a few cents of BNB or
   POL there to pay the fee.
3. **A large sum that will sit for a long time?** Many people prefer Ethereum: Tether issues USDT there itself. On BNB Smart
   Chain the token is a version issued by Binance and backed by USDT it holds.
4. **It has to be TRC-20?** Then cut the fee, not the network: [rent energy](/rent-tron-energy/) before sending, and the
   transfer costs 2.5 TRX instead of 6.43.

## What not to do

- **Do not send TRC-20 USDT to a `0x` address or the other way round.** Most wallets will refuse, but an exchange form with
  the wrong network chosen may not ([what can be saved](/learn/usdt-sent-to-wrong-address-or-network/)).
- **Do not swap networks through a bridge for one payment.** The bridge takes its own fee, and it is one more thing that
  can go wrong.
- **Do not judge by the network's name on an exchange.** "TRX", "Tron" and "TRC20" are one network; "BSC" and "BEP20" are
  another.

*How we measured: the median of real successful USDT transfers from public nodes of Ethereum (17–24 December 2026), BNB
Smart Chain and Polygon (24 December); TRON's burn price is the network's parameter. Rented energy: our hourly readings of
providers. Exchange fees: see the full table for dates.*
