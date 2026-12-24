---
title: "\"Not enough TRX to cover the network fee\": what to do"
description: "Your wallet holds USDT but says there is not enough TRX for the network fee. How much TRX is missing, why USDT cannot pay it, and four ways to send."
updated: 2026-12-24
publish: 2027-01-14
tags: ["errors", "fees"]
section: send
order: 7
figure:
  title: "\"Not enough TRX to cover the network fee\""
  lines:
    - { l: "is the USDT gone?", r: "no, nothing was sent", tone: "ok" }
    - { l: "TRX needed", r: "6.8, or 13.4", tone: "bad" }
    - { l: "rent the energy", r: "about 3 TRX", tone: "accent" }
    - { l: "energy paid from another wallet", r: "0 TRX on yours", tone: "ok" }
---

**What it means:** your USDT is safe, nothing was sent. The wallet worked out the TRON network fee, saw that you
hold less TRX than that, and stopped. You need **6.8 TRX** on the wallet to send USDT to an address that already
holds USDT, or **13.4 TRX** to one that holds none. Or you can send with **about 3 TRX**, or with none at all, if
the wallet has energy.

The fee can only be paid in TRX. The network does not take it out of your USDT, however much you hold.

## Pick your case

| what you have | the quickest way out |
| --- | --- |
| some TRX, but less than 6.8 | rent energy: 2.5 TRX, plus 0.35 for bandwidth |
| no TRX here, but TRX in another wallet or with a friend | buy energy for this address and pay from there |
| no TRX anywhere, USDT on an exchange | withdraw a few TRX from the exchange to this address |
| nobody to ask, and you will receive USDT again | GasFree: the fee is taken in USDT |

### 1. You have about 3 TRX

Send 2.5 TRX from this wallet on [Rent TRON Energy](/rent-tron-energy/). In about 15 seconds 65,500 energy arrives,
enough for one transfer to an address that holds USDT. Then open Send again. If the recipient has no USDT, you need
131,000 energy, which costs 5 TRX.

### 2. You have no TRX on this wallet

Energy can be bought for any activated address and paid from any other: on [Buy TRON Energy](/buy-tron-energy/)
enter your address as the receiver. With energy and the free daily bandwidth, the transfer needs 0 TRX.

### 3. Top up TRX

The simplest way, and the dearest one: 7 TRX for a recipient with USDT, 14 TRX for one without
([where to get it](/learn/how-to-get-trx-for-fees/)).

### 4. GasFree

TronLink and some other wallets can take the fee in USDT. It works only for USDT that sits on a separate GasFree
address, so it will not free the USDT you are looking at now
([what it costs](/learn/gasfree-tronlink-fee/)).

## "But I do have TRX"

The message often appears on a wallet that has some. The usual reasons:

- **The recipient's USDT balance is zero.** The fee is 13.03 TRX, not 6.43. Check the address on
  [Tronscan](https://tronscan.org).
- **Your TRX is staked.** Staked TRX is yours, but the fee is not taken from it. On the other hand, TRX staked
  for energy gives energy every day; if it was staked for bandwidth, it does not help with USDT.
- **The wallet keeps a reserve.** Some wallets ask for noticeably more than the fee. Binance's US help page
  describes a wallet asking for [13.5 or 26.7 TRX more](https://support.binance.us/en/articles/18573176-sending-usdt-on-tron-trx-fees-minimums-and-the-reserve).
  These figures match the energy price before 29 August 2025, when it was 210 SUN; now it is 100. The network will
  burn 6.43 or 13.03, but the wallet will not let you start with less than it wants. Energy on the address usually
  lowers what it asks for.
- **The TRX is on another address or another network.** A wallet app can hold several TRON addresses. The TRX must be
  on the one that holds the USDT.
- **You are sending TRX in the same go.** The amount and the fee together must fit in the balance.

## If the wallet let you send, and the transfer failed

That is a different case. The transfer started, the TRX ran out halfway, and what it burned is gone. In our sample
of 19,699 USDT transfers from 22–24 December 2026, this happened to 24
([what it costs and how to fix it](/learn/tron-out-of-energy-error/)).

## Do not pay anyone to "unlock" the wallet

A missing fee is not a block. If a "support agent" asks you to send TRX to unfreeze your USDT, or asks for your
recovery phrase to help, it is a scam. The same goes for wallets shared in chats that hold USDT and "only need
some TRX" ([how that trap works](/learn/tron-multisig-scam/)).

*Numbers: energy per transfer and burn prices are the network's own, read on 24 December 2026.*
