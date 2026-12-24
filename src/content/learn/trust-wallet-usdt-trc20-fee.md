---
title: "Trust Wallet USDT TRC-20 fee: why it is 6 or 13 TRX, and how to lower it"
description: "Sending USDT TRC-20 from Trust Wallet burns 6.43 TRX, or 13.03 if the recipient has no USDT. What its built-in Tronify rental does and how to pay less."
updated: 2026-12-24
publish: 2026-12-28
tags: ["fees", "energy"]
section: send
order: 5
figure:
  title: "USDT TRC-20 from Trust Wallet"
  lines:
    - { l: "recipient holds USDT", r: "6.43 TRX", tone: "bad" }
    - { l: "recipient holds none", r: "13.03 TRX", tone: "bad" }
    - { l: "Trust Wallet's own rental (Tronify)", r: "up to 40% less" }
    - { l: "energy already on your wallet", r: "0 TRX", tone: "ok" }
    - { l: "troniti Rent, before you send", r: "2.5 TRX", tone: "accent" }
---

**The short answer:** Trust Wallet does not set this fee, the TRON network does. With no energy on your
address, a USDT transfer burns **6.43 TRX** if the recipient already holds USDT and **13.03 TRX** if they
hold none. Add 0.345 TRX if you have already sent something today. If there is energy on your address, the
network uses it first and burns nothing for that part.

## What the fee on the screen means

| the fee you see | why |
| --- | --- |
| about 6.4 TRX | the recipient holds USDT; your wallet has no energy |
| about 6.8 TRX | the same, and today's free bandwidth is used up |
| about 13 TRX | the recipient's USDT balance is zero right now |
| about 3–4 TRX, or an amount in USDT | Trust Wallet is renting the energy for you |
| 0, or 0.345 TRX | your wallet already has enough energy |

The amount you send changes nothing: 5 USDT and 50,000 USDT need the same energy. What doubles the fee is
the recipient's balance. Writing a first USDT balance into the contract takes 130,285 energy instead of
64,285 ([how the fee is built](/learn/usdt-trc20-transfer-fee/)).

## Trust Wallet can rent the energy itself

Since 31 October 2025 Trust Wallet works with Tronify, an energy provider. When renting is cheaper than
burning, the app does it inside the normal Send screen, picks TRX or USDT as the way to pay, and shows the
total before you confirm. Trust Wallet says it saves
[up to 40%](https://trustwallet.com/blog/announcements/smarter-tron-transfers). On a 6.43 TRX transfer that
is about 3.9 TRX.

That is a fair default: nothing to set up. It is not the lowest price, though. This month the cheapest
providers asked about 1.5 TRX for the same energy, on average
([prices now](/tron-energy-price/)).

**"Renting energy with Tronify has failed."** The app could not get the energy this time. Your USDT has not
moved. You can send with the ordinary network fee if you hold enough TRX (6.43 or 13.03, plus 0.35), try
again later, or put energy on the wallet yourself, as below.

## How to pay less: energy first, then Send

1. **Look at the recipient** on [Tronscan](https://tronscan.org). Any USDT there: you need 65,000 energy.
   Zero: 131,000.
2. **Rent the energy from the same Trust Wallet address.** On [Rent TRON Energy](/rent-tron-energy/) send
   2.5 TRX for 65,500 energy, or 5 TRX for 131,000. It lands on the wallet that paid, in about 15 seconds,
   and stays for one hour. No account and no wallet connection.
3. **Open Send again** so the app works the fee out anew, and check it before you confirm.
4. Send the USDT within the hour.

Keep about 0.5 TRX on top: the payment for energy uses part of your free daily bandwidth, so the USDT
transfer will burn 0.345 TRX. The whole transfer then costs about 2.85 TRX instead of 6.43.

## No TRX in Trust Wallet at all

You can still send. Energy can be bought **for** your address and paid from any other wallet: on
[Buy TRON Energy](/buy-tron-energy/) enter your Trust Wallet address as the receiver. If the address has
never received any TRX, it has to be activated first
([all three ways to send USDT without TRX](/learn/send-usdt-without-trx/)).

## Before you confirm

- **The network is TRON.** The address starts with `T`, and the token is marked TRC20. USDT on BNB Smart
  Chain or Ethereum is a different token with a different fee.
- **The address is copied from the recipient**, not from your transaction history: scammers plant look-alike
  addresses there ([how to check an address](/learn/usdt-trc20-address/)).
- **There is enough energy or TRX.** A transfer that runs short fails, and the energy and TRX it used are
  gone ([what a failed transfer costs](/learn/tron-out-of-energy-error/)).

*Sources: energy per transfer and burn price are read from the chain (24 December 2026: 100 SUN per unit of
energy). The Tronify feature is as described by Trust Wallet, page updated 19 August 2026. Provider prices
are our hourly readings over the last four weeks.*
