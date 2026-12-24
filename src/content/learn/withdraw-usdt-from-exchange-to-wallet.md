---
title: "How to withdraw USDT from an exchange to your own wallet (TRC-20)"
description: "Six steps to move USDT from Binance, Bybit, OKX or another exchange to your TRON wallet: the network, the address, the fee, and what to withdraw with it."
updated: 2026-12-24
publish: 2027-02-22
tags: ["basics", "fees"]
section: move
order: 3
figure:
  title: "from the exchange to your wallet"
  lines:
    - { l: "network", r: "the one your wallet address is on" }
    - { l: "TRC-20 address", r: "starts with T, 34 characters" }
    - { l: "exchange fee over TRC-20", r: "1–2 USDT, any amount" }
    - { l: "first withdrawal", r: "a small test", tone: "ok" }
    - { l: "take along", r: "about 10 TRX for later", tone: "accent" }
---

**The short answer:** in the wallet, copy your USDT address on TRON (it starts with `T`). On the exchange press Withdraw, choose USDT, network **TRC20**, paste the address, send a small test, then the rest. The exchange takes 1 to 2 USDT. Your
wallet needs no TRX to receive, but it will need some to send later, so withdraw a little TRX too.

## Before you start

- **A wallet that supports TRON**: TronLink, Trust Wallet, Ledger and many others. Write the recovery phrase on paper. Whoever has it has the USDT.
- **The exchange may pause you.** After a new password, a new device or a first deposit by card, withdrawals are often blocked for a day or more. Check this before you need the money.

## Step by step

1. **Copy your address in the wallet.** Open USDT with the mark TRC20, press Receive, copy. It starts with `T` and has 34 characters.
2. **On the exchange, open Withdraw and choose USDT.** On many you pick the network next. Choose **TRON (TRC20)**. It has to be the network of your address: `T…` is TRON, `0x…` is Ethereum, BNB Smart Chain and others like them.
3. **Paste the address and compare all of it** with the wallet, not only the first and last characters. TRC-20 needs no memo.
4. **Look at the fee and the minimum.** The fee is fixed: 2 USDT on Binance and OKX, 1.3 on Bybit, 1.2 on MEXC and HTX in December 2026 ([full table](/learn/usdt-withdrawal-fees-exchanges/)). It usually comes off the amount that arrives.
5. **Send the smallest amount allowed first.** When it is in the wallet, send the rest. The test costs a second fee. On 1,000 USDT that is a cheap insurance, on 30 USDT it is not worth it.
6. **Confirm** with the code from your phone or email, and wait. The network takes [about a minute](/learn/how-long-does-usdt-trc20-transfer-take/); the exchange's own check can take longer.

## Take some TRX along

This is the step people forget. USDT arrives in an empty wallet without any trouble, but then it cannot leave, because sending costs energy or TRX. Withdraw **about 10 TRX** the same day, over the TRON network. The fee is 1 to 3 TRX, and Binance's minimum
is 20 TRX ([fees by exchange](/learn/how-to-get-trx-for-fees/)).

It also activates a new address. With 3 TRX you can later [rent energy](/rent-tron-energy/) and send USDT for 2.5 TRX instead of burning 6.43.

## TRC-20 or another network?

TRC-20 is not the cheapest way out of an exchange any more. If the USDT is going to stay in your own wallet and the wallet supports it, BNB Smart Chain or TON often costs under 0.3 USDT. Choose TRC-20 when:

- the people you pay ask for TRC-20;
- you will move it to a place that takes only TRC-20;
- you do not want to keep BNB or ETH for the next fee.

All the numbers are in [the cheapest network to send USDT](/learn/cheapest-network-to-send-usdt/).

## If it does not arrive

1. Look at the withdrawal in the exchange's history. **No TXID** means it has not been sent: wait, or write to support.
2. There is a TXID: [look it up on Tronscan](/learn/check-usdt-trc20-transaction-tronscan/). If it says success and the address is yours, the USDT is there, and the wallet is not showing it. Add the USDT (TRC20) token.
3. You chose another network. If the address is your own, the USDT is usually safe:
   [what to do](/learn/usdt-sent-to-wrong-address-or-network/).

*Sources: withdrawal fees and minimums from the exchanges' own public data, 24 December 2026; for Bybit, OKX and MEXC from a comparison checked on 1–3 December. They change without notice, so trust the withdrawal screen.*
