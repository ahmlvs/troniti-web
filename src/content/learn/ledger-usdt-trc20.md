---
title: "Ledger and USDT TRC-20: receive, send, and how much TRX you need"
description: "Ledger supports USDT on TRON. Why the USDT may not show, why sending asks for TRX, whether you need 100 TRX as Ledger advises, and how to pay less."
updated: 2026-12-24
publish: 2027-03-22
tags: ["fees", "basics"]
section: move
order: 5
figure:
  title: "USDT TRC-20 on a Ledger"
  lines:
    - { l: "receiving USDT", r: "free, 0 TRX", tone: "ok" }
    - { l: "before USDT shows", r: "the address needs some TRX", tone: "bad" }
    - { l: "sending without energy", r: "6.43 or 13.03 TRX", tone: "bad" }
    - { l: "what Ledger advises to keep", r: "100 TRX" }
    - { l: "what one transfer needs with energy", r: "about 3 TRX", tone: "accent" }
---

**The short answer:** a Ledger can hold, receive and send USDT TRC-20. You need the Tron app on the device and a Tron account in the Ledger app. The account has to receive a little TRX before your USDT shows up. Sending costs the same as from any other wallet: 6.43 or 13.03 TRX without energy, or about 2.85 TRX if you rent
energy first.

## Set it up and receive

1. Install the **Tron** app on the device through Ledger's own application (Ledger Wallet, formerly Ledger Live).
2. Add a Tron account. Its address starts with `T`.
3. **Send a little TRX to it first.** Ledger's help says at least 0.1 TRX activates the account. Without it, the app does not show the account's tokens, even if USDT has already arrived.
4. Press Receive, and **compare the address on the device's screen** with the one in the app. This is the reason to have a hardware wallet: a virus can change the address on the computer, but not on the device.
5. Send USDT to it with the network TRC20. It appears under the Tron account by itself.

**The USDT has arrived but the balance is zero?** Look at the address on [Tronscan](https://tronscan.org). If the USDT is there, it is safe, and the account only needs its first TRX.

## Send, and pay less

A USDT transfer needs 64,285 energy, or 130,285 if the recipient holds no USDT. A Ledger account has no energy of its own, so the network burns TRX.

| | burned without energy | with rented energy |
| --- | --- | --- |
| recipient holds USDT | 6.43 TRX | 2.5 TRX |
| recipient holds none | 13.03 TRX | 5 TRX |
| bandwidth, if today's free 600 is used | 0.345 TRX | 0.345 TRX |

To rent it for a Ledger:

1. From the same Tron account on the Ledger, send 2.5 or 5 TRX on [Rent TRON Energy](/rent-tron-energy/). It is an ordinary TRX transfer; there is nothing to connect and nothing else to sign.
2. In about 15 seconds the energy is on your Ledger address. It stays for an hour.
3. Send the USDT. Check the recipient and the amount on the device's screen.

## Do you need 100 TRX?

Ledger recommends keeping at least 100 TRX for fees. That is a safe margin for many transfers. The network does not demand it. For one transfer with rented energy, 3 TRX is enough; without energy, 7 TRX, or 14 for a recipient with no USDT ([the table](/learn/how-much-trx-to-send-usdt/)).

## Staking TRX on a Ledger

The Ledger app does not stake TRX itself. You connect the device to [Tronscan](https://tronscan.org) and stake there, and the key stays on the device. Two things to know:

- Staked TRX **is not shown** in Ledger's balance. It is not lost: look at the address on Tronscan.
- It takes **14 days** to get it back, whatever an older help page may say ([how unstaking works](/learn/unstake-trx/)).

## Security that depends on you

- **24 words are never typed** on a computer, a phone or a website, only on the device itself. Ledger will never ask for them.
- **Read what you sign.** The device protects the key, not your decision. If the screen shows an *approve* or a permission change that you did not expect, refuse ([why](/learn/revoke-tron-token-approval/)).
- **Test with a small amount** before the first large transfer.

Trezor is another choice: its Safe 3, Safe 5, Safe 7 and Model T work with TRON and TRC-20 tokens.

*Sources: Ledger's help pages and Trezor's guide, read on 24 December 2026; energy per transfer measured on 19,661 USDT transfers of 22–24 December. We have no connection with Ledger or Trezor.*
