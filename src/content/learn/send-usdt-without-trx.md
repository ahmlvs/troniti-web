---
title: "How to send USDT without TRX: three ways, and what each costs"
description: "USDT on TRON but no TRX? With energy from another wallet it sends for 0 TRX; GasFree takes 1.5 USDT. What each way costs, measured on chain."
updated: 2026-12-14
tags: ["fees", "energy"]
section: send
order: 3
figure:
  title: "USDT and 0 TRX, December 2026"
  lines:
    - { l: "no energy, no TRX", r: "can't send", tone: "bad" }
    - { l: "+ energy from another wallet", r: "sends, 0 TRX", tone: "ok" }
    - { l: "its bandwidth: the free 600 a day", r: "one transfer", tone: "ok" }
    - { l: "GasFree: the fee in USDT", r: "1.5 USDT, first 3" }
    - { l: "troniti Buy, for any address", r: "2.49 TRX", tone: "accent" }
---

*Need it now? Order energy for your address on [Buy TRON Energy](/buy-tron-energy/) and pay
from any wallet that has TRX: 2.49 TRX covers one transfer to an address that holds USDT.
Then your wallet sends with zero TRX.*

You have USDT on TRON, no TRX, and the wallet won't send. That is not a bug. A USDT transfer is
a smart-contract call, and the call costs two network resources: **energy** for running the
contract and **bandwidth** for the bytes of the transaction. A wallet that has neither pays by
burning TRX — and a wallet with no TRX has nothing to burn.

The transfer doesn't need TRX as such, though. It needs the resources. Here are the three ways
to get USDT out of a wallet with no TRX, what each costs today, and the one check to make first.

## The short answer

| | your wallet needs | one transfer costs | for USDT already on it? |
| --- | --- | --- | --- |
| energy sent from another wallet | to be activated | **2.49 TRX**, paid by any wallet | yes |
| GasFree: the fee in USDT | nothing | **1.5 USDT**, 3 the first time | no |
| a little TRX, then rent energy | about 3 TRX | 2.5 TRX + 0.35 for bandwidth | yes |
| no energy: burn TRX | 6.43 TRX or more | 6.43 TRX, + 0.35 for bandwidth | yes |

Prices are for a transfer to an address that holds USDT. A transfer to an address with no USDT
needs twice the energy: 5 TRX at troniti, 13.03 TRX burned. GasFree charges the same 1.5 USDT
either way.

## First: is the address activated?

A TRON address exists on chain only once it has received TRX (or another of TRON's own tokens).
Receiving USDT doesn't count: a USDT balance is an entry inside the USDT contract, not on your
account. In our sample, **42 of the 291 transfers** that paid USDT into an empty balance went to
addresses that were still not activated after it arrived — one of them had just received
150,000 USDT.

An address that isn't activated can't send anything, has no free bandwidth, and can't even
receive energy: TRON refuses to delegate resources to an account that doesn't exist. (Some
energy providers activate the address first and add the cost to your order.)

If the address has never received TRX, it isn't activated. The fix is a TRX transfer to it, of
any amount. Creating the account costs the **sender** 1.1 TRX on top of the amount: 1 TRX to
create it and 0.1 TRX for bandwidth, or just the 1 TRX if the sender has staked bandwidth. Of the
97 such transfers we saw in the same blocks, 76 paid 1.1 TRX and 20 paid 1 TRX.

## Way 1: energy from another wallet — your wallet spends 0 TRX

Energy doesn't have to come from your own stake or your own payment. Anyone can delegate it to
any activated address; that is all an energy provider does when you rent. With the energy on
your wallet, the USDT contract call costs no TRX, and the transaction's 345 bytes of bandwidth
come out of the 600 every activated account gets free each day. Nothing is burned, so a zero
balance blocks nothing.

Wallets do this every day. In 12 blocks on 14 December 2026, 688 USDT transfers burned no TRX at
all, and **252 of them** came from wallets holding less than 1 TRX when we looked minutes later;
four from wallets holding exactly 0
([one of them](https://tronscan.org/#/transaction/b1c4c0924158e2078bc11bc2fbead576eb5ba901e29c00b16a48384bcd5bb5b9):
500 USDT sent, 0 TRX spent). When we checked, only one of the 229 wallets behind those 252 had
any energy staked of its own, 1 TRX's worth: the rest ran on energy someone else had delegated to
them.

How to do it with troniti:

1. Open [Buy TRON Energy](/buy-tron-energy/), choose your transfers and continue in the app. Sign
   in with TronLink — a signature, not a transaction, so it costs nothing. You can sign in with
   the very wallet that has no TRX.
2. The receiver is your wallet. Order 65,000 energy (2.49 TRX) for a transfer to an address that
   holds USDT, or 131,000 (5 TRX) for one to an address that holds none.
3. The app shows an exact amount of TRX and an address to pay it to. Pay it within 15 minutes
   from **any wallet that has TRX**: a second wallet of yours, or a friend's.
4. The energy lands on your wallet in about 15 seconds and lasts an hour. Send the USDT.

[Rent TRON Energy](/rent-tron-energy/) won't do here: it delegates the energy to the wallet that
pays, so it suits a wallet with about 3 TRX of its own (way 3 below).

Three things can still stop the transfer:

- **Too little energy.** With no TRX to burn, a transfer that runs short fails, and the energy
  it used is gone ([what that costs](/learn/tron-out-of-energy-error/)). Check the recipient
  first: any USDT on it, 65,000 is enough; zero USDT, order 131,000.
- **Bandwidth already used.** The free 600 a day covers one USDT transfer (345). It comes back
  gradually over 24 hours, so a second transfer from a wallet with no TRX goes through about six
  hours after the first. Until then the network refuses it before it reaches the chain: nothing
  is lost, but nothing is sent.
- **A multi-signature wallet, or a memo.** Either adds a 1 TRX fee that energy doesn't cover, so
  with no TRX such a transfer can't go.

## Way 2: GasFree — the fee comes out of your USDT

[GasFree](/learn/gasfree-tronlink-fee/) is TRON's own gasless service for USDT. You sign the transfer in your wallet; a relayer
sends it and pays its energy and bandwidth; the fee is taken in USDT. TronLink supports it, and
so do several other wallets.

We read the 400 most recent GasFree transfers on 14 December 2026: 400 in under eight minutes,
all sent by the same relayer.

- **Every one paid 1.5 USDT.** A wallet's first GasFree transfer paid **3 USDT**, because it also
  sets up the wallet's GasFree address on chain.
- **The fee is flat.** 5 USDT or 1,853,793 USDT: the same 1.5. It doesn't double for a recipient
  with no USDT, as energy does.
- **No TRX at all**, on any wallet of yours.

The catch is where the USDT has to be. GasFree spends from your **GasFree address**: a separate
address the wallet sets up for you, a small contract that moves funds only on your signature. In
all 400 transfers the USDT left such a contract, never an ordinary wallet. USDT on your ordinary
address has to be moved there first — and that move is an ordinary USDT transfer, which needs
energy or TRX. So GasFree is a way to receive and send USDT from now on, not a way to free USDT
already stuck on a wallet with no TRX.

The price, compared: with TRX at $0.279 (14 December), 1.5 USDT is about 5.4 TRX. That is a
little less than burning for a transfer to a USDT holder (6.43 TRX) and about twice energy at
troniti (2.49 TRX), but close to the energy for a transfer to an address with no USDT (5 TRX),
which would burn 13.03.

## Way 3: get a little TRX onto the wallet

The plainest fix: ask whoever sent you the USDT to add some TRX, or withdraw TRX to the address
from an exchange. If the address wasn't activated, this activates it too, at the sender's cost.

How much to ask for:

- **About 3 TRX** to rent energy for one transfer. Send 2.5 TRX from that wallet on
  [Rent TRON Energy](/rent-tron-energy/), and 65,500 energy lands on it. Keep the rest: paying
  for the energy uses about 270 of the free 600 bandwidth, so the USDT transfer itself burns
  0.35 TRX for its 345. For an address with no USDT, send 5 TRX for 131,000 energy.
- **6.43 TRX** to send with no energy at all (13.03 for an address with no USDT), plus 0.35 if
  the wallet has already sent something today.

## A trap to know about

Strangers in chats sometimes share the recovery phrase of a wallet that holds thousands of USDT
and no TRX, asking for help to move it. It is bait. The wallet's
[permissions](/learn/verify-tron-permission/) are set so that only the scammer's key can move
funds: you send TRX for the fee, the USDT doesn't move, and a bot sweeps your TRX within seconds.
Nobody needs a recovery phrase, an approval or an "unlock fee" to get energy to a wallet. Energy
needs only the public address.

## A checklist before you send

- Has the address ever received TRX? If not, someone has to send it some first.
- Does the recipient hold USDT right now? Then 65,000 energy; if not, or if you can't tell,
  131,000.
- Has the wallet sent anything in the last six hours? With no TRX it needs its free bandwidth.
- Has the energy arrived? Look at the wallet's energy on [Tronscan](https://tronscan.org) or in
  the wallet app before you press send.
- Send within the hour the energy lasts.

*How we measured: GasFree — the 400 most recent calls to the GasFree controller contract on
14 December 2026, 14:52–15:00 UTC, read with their receipts and USDT transfer logs from a
TronGrid full node; the fee is what each call paid to the relayer's fee address. Senders and
recipients — every USDT transfer and TRX transfer in 12 consecutive blocks the same afternoon,
with the accounts (balance, activation, stakes) read minutes later. The activation, memo and multi-signature fees are the
chain's current parameters.*
