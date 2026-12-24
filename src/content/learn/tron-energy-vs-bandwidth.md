---
title: "TRON energy vs bandwidth: what each one pays for and what you need"
description: "Energy pays for running a contract, bandwidth for the size of a transaction. What a TRX or USDT transfer uses, what is free, and why you can still be charged."
updated: 2026-12-24
publish: 2027-03-04
tags: ["energy", "basics"]
section: energy
order: 1
figure:
  title: "what one transaction uses on TRON"
  lines:
    - { l: "sending TRX", r: "about 270 bandwidth, 0 energy", tone: "ok" }
    - { l: "sending USDT", r: "345 bandwidth + 64,285 energy", tone: "bad" }
    - { l: "sending USDT to an empty address", r: "345 + 130,285", tone: "bad" }
    - { l: "free for every wallet", r: "600 bandwidth a day", tone: "ok" }
    - { l: "free energy", r: "none", tone: "accent" }
---

**The short answer:** **bandwidth** pays for the size of a transaction, and every TRON transaction needs some. **Energy** pays for running a smart contract, and only contract calls need it. Sending TRX uses bandwidth alone. Sending USDT uses both, because USDT is a contract. You get 600
bandwidth free every day and no free energy, which is why USDT costs TRX and TRX is almost free to send.

## Side by side

| | bandwidth | energy |
| --- | --- | --- |
| pays for | the bytes of a transaction | the work of a smart contract |
| needed for | every transaction | USDT, swaps, approvals, any contract |
| free | 600 a day per activated wallet | none |
| price when you run out | 1,000 SUN each (0.001 TRX) | 100 SUN each (0.0001 TRX) |
| one staked TRX gives | 1.62 a day | 9.74 a day |
| comes back | gradually over 24 hours | gradually over 24 hours |
| can be rented | yes, seldom needed | yes, this is what people rent |

## What common actions use

| action | bandwidth | energy | burned with no resources |
| --- | --- | --- | --- |
| send TRX | 265–268 | 0 | 0.27 TRX |
| send USDT, recipient holds USDT | 345 | 64,285 | 6.77 TRX |
| send USDT, recipient holds none | 345 | 130,285 | 13.37 TRX |
| approve a contract for the first time | about 345 | 99,764 | 10.3 TRX |
| lend energy to another wallet | 281 | 0 | 0.28 TRX |

The first transaction of the day usually fits in the free 600, so its bandwidth costs nothing. That is why you see 6.43 TRX for the first USDT transfer and 6.77 for the second.

## The rule that surprises people: bandwidth is all or nothing

Bandwidth comes from two separate places: what you staked (or were lent), and the free 600. A transaction has to fit **entirely** into one of them. If you have 200 staked and 300 free, a 345 transaction fits in neither, and you burn 0.345 TRX for all of it.

**Energy is different.** The network takes whatever energy you have and burns TRX for the missing part. With 40,000 energy, a 64,285 transfer burns 2.43 TRX instead of 6.43.

It explains two common questions:

- *"I have energy, so why did I pay 0.345 TRX?"* It was the bandwidth. The free 600 a day covers one USDT transfer, not two.
- *"I rented 65,000 energy, so why did I burn TRX?"* The recipient held no USDT and the transfer needed 130,285.

## Which one do you need?

- **You only send TRX:** neither. The free bandwidth covers two transfers a day.
- **You send USDT:** energy. It is 95% of the cost. [Rent 65,500 for 2.5 TRX](/rent-tron-energy/), and keep 0.5 TRX for bandwidth.
- **You send USDT many times a day:** energy, and then bandwidth as well: 0.345 TRX a transfer adds up. [Staking](/learn/tron-energy-per-trx-staked/) for bandwidth starts to pay.
- **You stake TRX to earn:** energy. That is where the [rental demand](/learn/how-much-does-tron-energy-rental-pay/) is.

## How to see yours

Wallets such as TronLink show both numbers under the balance. On [Tronscan](https://tronscan.org), open your address and look at Resources: what you have now and the daily maximum. "Energy 0" on a new wallet is normal.
[All the ways to get energy](/learn/how-to-get-tron-energy/).

*How we measured: sizes and energy from the successful transactions in 240 blocks of 22–24 December 2026; prices and pool sizes are the network's parameters on 24 December.*
