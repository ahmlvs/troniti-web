---
title: "Do you need TRX to receive USDT TRC-20? No, but you will to send it"
description: "Receiving USDT on TRON is free and needs no TRX, even on a brand-new address. What you need before you can send it on, and how to make it cheaper for the payer."
updated: 2026-12-24
publish: 2027-02-15
tags: ["fees", "basics"]
section: send
order: 9
figure:
  title: "USDT TRC-20: receiving and sending"
  lines:
    - { l: "receive USDT, 0 TRX on the wallet", r: "works", tone: "ok" }
    - { l: "receive on a brand-new address", r: "works", tone: "ok" }
    - { l: "who pays the fee", r: "the sender" }
    - { l: "send it on from a new address", r: "activate it first", tone: "bad" }
    - { l: "send it on without TRX", r: "energy from another wallet", tone: "accent" }
---

**The short answer:** no. Receiving USDT TRC-20 costs you nothing and needs no TRX. The sender pays the whole fee. TRX, or energy, is needed only when **you** want to
send the USDT somewhere else.

## What happens when USDT arrives

Your USDT balance is a line inside the USDT contract, next to your address. The sender's transfer changes that line and pays for it. Your wallet does nothing, and does not
even have to be online.

That works for an address nobody has ever used. In 12 blocks we read on 14 December 2026, 291 transfers paid USDT to a zero balance, and 42 of those addresses were still not
activated on the network afterwards. The USDT was there all the same.

## Before you can send it on

| what you need | why | how to get it |
| --- | --- | --- |
| an **activated** address | the network does not know an address that never received TRX | any TRX sent to it; the sender pays 1.1 TRX for the activation |
| **energy**, or 6.43 TRX to burn | the USDT contract has to run; 13.03 TRX if your recipient holds no USDT | [rent it for 2.5 TRX](/rent-tron-energy/) or burn |
| **bandwidth** 345 | the size of the transaction | free once a day, or 0.345 TRX |

So before you ask for USDT on a new wallet, ask for a few TRX as well, or withdraw them from an exchange:
[how to get TRX for fees](/learn/how-to-get-trx-for-fees/). About 3 TRX is enough if you rent energy.

**Is the USDT already there and the TRX not?** You can still get it out. If the address has ever received TRX, energy can be
[bought for it from any other wallet](/buy-tron-energy/), and the transfer then burns nothing:
[three ways to send USDT without TRX](/learn/send-usdt-without-trx/).

## Make it cheaper for the person who pays you

The sender's fee depends on **your** balance. If you hold any USDT, the transfer needs 64,285 energy; if you hold zero, 130,285. Burned as TRX, that is 6.43 against 13.03.

If you are paid regularly, **leave a little USDT on the address**. Even 0.01 USDT keeps it at the lower price. One in five of the transfers we read in December went to an empty
balance and cost the sender double.

## Check these before you give out the address

- **The network is TRON (TRC20)**, and the address starts with `T`. If the payer sends on another network, the USDT will not be there
  ([what then](/learn/usdt-sent-to-wrong-address-or-network/)).
- **It is your own wallet's address or your exchange deposit address.** An exchange may have a minimum deposit, for example 1 USDT on KuCoin and HTX.
- **You copied it, not typed it**, and the payer compared all of it.
- **TRC-20 USDT needs no memo or tag.**

## If somebody says you must pay to receive

"Send 50 TRX to unlock your incoming USDT", "pay the activation fee to release the transfer", "your wallet must hold 100 USDT to receive". All of it is fraud. The network never asks
the recipient for anything. Ask for the transaction hash and [check it on Tronscan](/learn/check-usdt-trc20-transaction-tronscan/): if it is not there, nobody sent anything.

*How we measured: activation from 12 blocks of 14 December 2026 with the accounts read minutes later; energy per transfer from 19,661 USDT transfers of 22–24 December, 20% of them to a
zero balance.*
