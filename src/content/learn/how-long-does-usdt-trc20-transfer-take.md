---
title: "How long does a USDT TRC-20 transfer take? Measured on 19,000 transfers"
description: "A USDT TRC-20 transfer is in a block in about 5 seconds and final in about a minute. Why an exchange can take longer, and when to start worrying."
updated: 2026-12-24
publish: 2027-02-11
tags: ["basics"]
section: move
order: 4
figure:
  title: "how long USDT takes on TRON"
  lines:
    - { l: "in a block, typical", r: "5 seconds", tone: "ok" }
    - { l: "in a block within a minute", r: "92% of transfers", tone: "ok" }
    - { l: "final, cannot be undone", r: "about 1 minute more" }
    - { l: "exchange deposit", r: "1–3 confirmations, then its checks" }
    - { l: "not in a block after 5 minutes", r: "look at the TXID", tone: "accent" }
---

**The short answer:** from one wallet to another, a USDT TRC-20 transfer takes **about 5 seconds** to appear and **about a minute** to become final.
We measured it on 19,479 transfers. If an exchange is involved, its own checks take longer than the network does.

## Where the time goes

| step | how long |
| --- | --- |
| you confirm, the transfer gets into a block | 5 seconds, typically |
| the recipient's wallet shows it | seconds, sometimes after a refresh |
| the network makes it final | 54–57 seconds after the block |
| an exchange credits a deposit | 1–3 confirmations, plus its own checks |
| an exchange sends a withdrawal | from a minute to hours: this is its queue, not the network |

TRON makes a block every 3 seconds. Of the transfers we read, **74% were in a block within 10 seconds, 92% within a minute and 99.6% within three
minutes**. Much of the slow tail is people: the clock starts when the wallet prepares the transfer, before you have confirmed it.

Paying a higher fee does not make it faster. TRON has no "speed up" fee, unlike Bitcoin or Ethereum. The fee decides only
[whether you burn TRX or use energy](/learn/usdt-trc20-transfer-fee/).

## Why there is no "stuck for hours" on TRON

Every TRON transaction carries an expiry time. If it is not in a block by then, it can never be. For half of the USDT transfers we read, that window was two
minutes or less; for a third, one minute.

So a transfer is quickly one of two things: **in a block, or gone**. If it is gone, the USDT never left. That is why "pending" for an hour usually means that
the transfer was never sent, or that you are looking at an exchange's queue.

## Deposits to an exchange

The exchange waits for a number of blocks before it credits you. In December 2026 the published numbers for USDT were:

| exchange | TRC-20 | ERC-20 |
| --- | --- | --- |
| Binance | 1 | 6 |
| HTX | 1 | 64 |
| Bitget | 3 | 12 |
| KuCoin | 3 | 64 |

On TRON, three blocks are nine seconds. Then the exchange checks the sender, and a first or a large deposit may be held for a person to look at. Below the exchange's
minimum deposit it may not be credited at all.

## When to worry, and what to do

1. **5 minutes and nothing.** Find the TXID in the wallet or on the exchange and
   [look it up on Tronscan](/learn/check-usdt-trc20-transaction-tronscan/).
2. **No TXID.** It has not been sent. On an exchange, look at the status: "processing" or "under review" is their queue. Write to support if it lasts more
   than a few hours.
3. **The TXID says Failed.** The USDT is still yours. The usual reason is
   [too little energy or TRX](/learn/tron-out-of-energy-error/).
4. **Success, but nothing arrived.** Compare the recipient's address and the token. For an exchange, wait 30 minutes and then send its support the TXID.
5. **Do not send a second time** until you know what happened to the first.

## How to avoid delays

- Have the energy or TRX ready before you send: [how much you need](/learn/how-much-trx-to-send-usdt/).
- On an exchange, choose the network before you paste the address, and add the address to the list of trusted ones in advance: new addresses can be held for a day.
- For a payment with a deadline, send a small test the day before.

*How we measured: 19,479 USDT transfers in 240 blocks of 22–24 December 2026, from the time written into each transaction to its block. The median is 4.8 seconds, 90%
are under 48 seconds. Finality was read 12 times. Confirmations are from the exchanges' public data on 24 December.*
