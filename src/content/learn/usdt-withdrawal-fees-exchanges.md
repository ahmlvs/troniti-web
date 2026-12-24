---
title: "USDT TRC-20 withdrawal fees: Binance, Bybit, OKX, KuCoin and others"
description: "Withdrawing USDT over TRC-20 costs 1 to 2 USDT on big exchanges. Binance takes 2, Bybit 1.3. The same USDT over BEP-20 can cost 0.01. December 2026 table."
updated: 2026-12-24
publish: 2027-01-04
tags: ["fees", "markets"]
section: move
order: 1
figure:
  title: "withdrawing USDT over TRC-20, December 2026"
  lines:
    - { l: "Binance, OKX", r: "2 USDT", tone: "bad" }
    - { l: "KuCoin", r: "1.99 USDT", tone: "bad" }
    - { l: "Bitget, Gate", r: "1.5 USDT" }
    - { l: "Bybit", r: "1.3 USDT" }
    - { l: "MEXC, HTX", r: "1.2 USDT" }
    - { l: "WhiteBIT, XT", r: "1 USDT", tone: "ok" }
---

**The short answer:** in December 2026 the big exchanges charge **1 to 2 USDT** to withdraw USDT over TRC-20.
The fee is fixed: it is the same for 20 USDT and for 20,000. On most of them TRC-20 is now one of the
**dearest** networks, not the cheapest.

## The fees by exchange

| exchange | TRC-20 | smallest TRC-20 withdrawal | ERC-20 | BEP-20 | Solana | TON |
| --- | --- | --- | --- | --- | --- | --- |
| Binance | **2** | 5 | 0.4 | 0.01 | 0.7 | 0.3 |
| OKX* | **2** | 10 | 0.14 | — | 0.2 | 0.017 |
| KuCoin | **1.99** | 4 | 5.5 | 1 | 1.5 | 0.5 |
| Bitget | **1.5** | 5 | 1 | 0.01 | 0.5 | 0.15 |
| Gate* | **1.5** | 10 | 1 | 0.5 | 0.5 | 0.3 |
| LBank | **1.5** | 5 | 1 | 0.2 | 0.5 | 1 |
| Bybit* | **1.3** | 2.6 | 0.8 | 0.15 | 0.5 | 0.15 |
| MEXC* | **1.2** | 2 | 0.15 | 0.01 | 0.19 | — |
| HTX | **1.2** | 1 | 0.3 | 0.01 | 0.3 | 0.3 |
| Poloniex | **1.2** | 0.01 | 0.34 | 0.4 | 0.88 | — |
| WhiteBIT | **1** | 5 | 0.66 | 1 | 0.5 | 0.15 |
| XT | **1** | 10 | 1 | 0.5 | 1 | 1 |

All fees are in USDT. We read the exchanges without a star from their own public interfaces on 24 December
2026. OKX, Bybit, MEXC and Gate show theirs differently, so those rows come from
[Kevin Wu's comparison](https://kevin-wu.org/en/usdt-withdrawal-fees-en/), checked on 1–3 December against the
exchanges' pages; where we could compare it with our own readings, the two agreed on TRC-20 every time.

**Fees change without notice.** Binance charged 4 USDT for TRC-20 on 3 November and 2 USDT a month later. The
number on the withdrawal screen is the one that counts.

## Why TRC-20 costs more to withdraw than it used to

A USDT transfer on TRON needs 64,285 energy, or 130,285 when the recipient holds no USDT. An exchange has to
stake TRX, rent energy or burn TRX for it. It then sets one price for everybody and rounds it up.

Meanwhile other networks became cheap: a USDT transfer on Ethereum itself cost about $0.11 in the week before
Christmas 2026 ([we measured each network](/learn/cheapest-network-to-send-usdt/)).

## What this means when you withdraw

- **The recipient decides the network, not the fee.** If you were given an address starting with `T`, it is
  TRC-20, and only TRC-20 will do. USDT sent over another network does not arrive there
  ([what to do if it happened](/learn/usdt-sent-to-wrong-address-or-network/)).
- **Withdrawing to your own wallet?** Then you choose. BEP-20 or TON for 0.01–0.3 USDT is fine if your wallet
  supports them and you do not need the USDT on TRON later.
- **Withdraw once, not five times.** The fee is fixed: on 50 USDT, 2 USDT is 4%; on 1,000 USDT it is 0.2%.
- **An empty recipient costs you nothing extra.** The exchange charges the same whether the address holds USDT
  or not. From your own wallet that transfer would burn twice as much TRX.
- **Watch the minimum.** With a 10 USDT minimum you cannot withdraw a smaller remainder over TRC-20 at all.

## After the withdrawal: the second fee

This is the part people miss. The exchange paid for the transfer **to** your wallet. To send that USDT
further, your wallet pays: 6.43 TRX to an address with USDT, 13.03 TRX to one without
([how the fee works](/learn/usdt-trc20-transfer-fee/)).

So while you are on the exchange, withdraw a few TRX to the same wallet too. It activates the address and
leaves something to pay with. With [rented energy](/rent-tron-energy/) one transfer costs 2.5 TRX instead of
6.43, and about 3 TRX on the wallet is enough.

*How we checked: fees and minimums on 24 December 2026 from the public endpoints of Binance, KuCoin, Bitget,
HTX, LBank, Poloniex, WhiteBIT and XT. Rows with a star: a third-party comparison dated 1–3 December 2026.*
