---
title: "How to delegate TRON energy to another wallet, and how to take it back"
description: "Staked TRX can lend its energy to any activated address. How to do it on Tronscan, how much TRX to delegate, what a lock means, and what you risk."
updated: 2026-12-24
publish: 2027-03-29
tags: ["energy", "staking"]
section: energy
order: 6
figure:
  title: "delegating energy, 24 December 2026"
  lines:
    - { l: "for one USDT transfer a day", r: "6,601 TRX of your stake" }
    - { l: "your TRX", r: "stays staked in your wallet", tone: "ok" }
    - { l: "the receiver can move your TRX", r: "no", tone: "ok" }
    - { l: "without a lock", r: "take it back any time", tone: "ok" }
    - { l: "with a lock", r: "3 days by default, up to 30", tone: "bad" }
    - { l: "fee", r: "281 bandwidth, usually free", tone: "accent" }
---

**The short answer:** if you have TRX staked for energy, you can lend that energy to another address in one transaction. The TRX stays in your wallet and goes on earning voting rewards. The receiver gets only the energy and can never move your coins. Without a lock you can take the energy back at any time.

## What you need

- **TRX staked for energy** under Stake 2.0. Stake for bandwidth gives no energy, and old Stake 1.0 stakes cannot be used.
- **An activated receiver.** The address must have received TRX at least once. It cannot be a contract, and it cannot be your own.
- **Energy that is free.** What you have just used is not available until it recovers, within 24 hours.

## How much to delegate

You choose an amount of **TRX**, not of energy. On 24 December 2026 one TRX carried 9.74 energy a day:

| the receiver should have | delegate |
| --- | --- |
| 65,000 energy (a transfer to a USDT holder) | 6,674 TRX |
| 131,000 energy (to an address with no USDT) | 13,452 TRX |
| 500,000 energy | 51,342 TRX |

The energy refills every 24 hours for as long as the delegation stands. The ratio changes a little every day, so add one or two per cent.

## Step by step on Tronscan

1. Open [Tronscan](https://tronscan.org) and connect your wallet. Type the address by hand.
2. In your account, open Resources, the Stake 2.0 part, and find your energy.
3. Choose to delegate to others. Enter the receiver's address and the amount.
4. **Look at the lock switch.** With it on, you cannot take the energy back until the time is over, 3 days unless you set another. If you lend to your own wallet, leave it off.
5. Sign. In a few seconds the receiver sees the energy.

In TronLink the same is in the staking section. The transaction uses about 281 bandwidth, normally covered by the free 600.

## How to take it back

In the same place press Reclaim (or Undelegate) and choose the receiver. There is one catch: **if the receiver has just used the energy, it comes back to you empty** and refills over 24 hours, as if you had used it yourself.

Lending does not end by itself. When a lock is over, the delegation stays until you reclaim it. If you forget it, the receiver goes on using your energy.

## Before you delegate to somebody else

- **They cannot touch your TRX.** Delegation gives no signature and no permission.
- **They can keep your energy until the lock ends.** Use a lock only when you are paid for it.
- **You cannot unstake that part** until you take the energy back, and after that the [14 days](/learn/unstake-trx/) start.
- **"Send me energy first, I will pay later"** is a request to a stranger. You have no way to claim the payment.
- If someone asks for a **signature or a permission** "to receive energy", stop: the receiver needs to do nothing.

## Lend it, or earn with it

Delegating to your own second wallet saves its fees. Energy you never use can be **rented out**: buyers pay for it through markets, about 8.7% a year on the stake after the markets' cut
([what it pays](/learn/how-much-does-tron-energy-rental-pay/), [how to do it by hand](/learn/how-to-rent-out-tron-energy/)). [TRON Staking](/tron-staking/) does the lending, the returning and the voting for you, free, and with a permission that cannot move your TRX.

And if a wallet needs energy only today, it is simpler to [buy it for that address](/buy-tron-energy/) than to stake.

*How we measured: energy per TRX and the network's limits read from the chain on 24 December 2026. The transaction size is the median of 17,047 delegations in blocks of 22–24 December. Rules are from TRON's documentation on delegation.*
