---
title: "How much energy 1 staked TRX gives, and how much to stake per transfer"
description: "One staked TRX gives about 9.74 energy a day. A daily USDT transfer takes about 6,600 TRX in stake. The formula, a table, and when renting is cheaper."
updated: 2026-12-24
publish: 2027-02-18
tags: ["energy", "staking"]
section: energy
order: 4
figure:
  title: "energy from staking, 24 December 2026"
  lines:
    - { l: "1 TRX", r: "9.74 energy a day" }
    - { l: "one USDT transfer a day", r: "6,601 TRX" }
    - { l: "to an address with no USDT", r: "13,378 TRX", tone: "bad" }
    - { l: "10,000 TRX", r: "97,387 energy a day" }
    - { l: "renting the same transfer", r: "2.5 TRX", tone: "accent" }
---

**The short answer:** on 24 December 2026 one TRX staked for energy gave **9.74 energy a day**. A USDT transfer to someone who holds USDT needs 64,285 energy, so one free transfer a day takes a stake of
**about 6,600 TRX**. If the recipient holds no USDT, it takes about 13,400.

## How much energy your stake gives

| staked for energy | energy a day | USDT transfers a day |
| --- | --- | --- |
| 1,000 TRX | 9,739 | one in about 7 days |
| 6,601 TRX | 64,285 | 1 |
| 10,000 TRX | 97,387 | 1.5 |
| 50,000 TRX | 486,935 | 7.6 |
| 100,000 TRX | 973,870 | 15 |
| 1,000,000 TRX | 9,738,700 | 151 |

The transfers are to recipients who hold USDT. Halve the number for those who do not.

## The formula

Your energy a day = **180 billion × your stake ÷ everybody's stake for energy**.

The network hands out 180 billion energy a day, always the same. On 24 December 18.48 billion TRX was staked for energy, and 180 ÷ 18.48 is 9.74. When other people stake more, your share shrinks: the
number changes a little every day. In late July 2026 it was 9.60.

Bandwidth works the same way from its own pool: 43.2 billion a day over 26.65 billion TRX, or **1.62 per TRX**. One USDT transfer needs 345, so if the free 600 a day is not enough, each further transfer takes about
213 TRX staked for bandwidth.

## Three things that surprise people

- **Energy does not pile up.** The figure is a ceiling. If you use nothing for a month, you still have one day's worth.
- **It comes back over 24 hours, not at midnight.** Use all of it at noon and by six in the evening a quarter is back.
- **Too little is not zero.** If a transfer needs more than you have, the network takes what there is and burns TRX for the rest.

## Stake or rent?

Staked TRX is not spent: you can take it back after a 14-day wait. But it is money that could work. A stake of 6,601 TRX is worth about $1,900 at $0.287.

The same stake earns voting rewards either way. Its energy, if you do not use it, can be rented out for about 8.7% a year, or 574 TRX. So using your own energy costs you the rent you did not collect:

| you send | your own energy costs, per transfer | renting costs |
| --- | --- | --- |
| every day | 1.6 TRX | 2.5 TRX |
| 230 times a year | 2.5 TRX | 2.5 TRX |
| once a week | 11 TRX | 2.5 TRX |
| once a month | 48 TRX | 2.5 TRX |

**Send almost daily and hold the TRX anyway: stake.** Send now and then: [rent the energy for an hour](/rent-tron-energy/), 2.5 TRX for 65,500, and leave the TRX to earn.

## If you already have a stake

- Check what it was staked **for**. Stake for bandwidth gives no energy, and the choice is made with each stake.
- Energy you do not use can be [lent to another wallet](/learn/delegate-tron-energy/) or rented out ([how much it pays](/learn/how-much-does-tron-energy-rental-pay/)).
- Do not forget to vote: the same TRX also earns about 3.3% a year
  ([who to vote for](/learn/tron-super-representatives-voting-rewards/)).

*How we measured: the network's total energy, total stake and prices, read from the chain on 24 December 2026. Rent income of 8.7% a year is what our own managed wallets are planned on, after the markets' cut.*
