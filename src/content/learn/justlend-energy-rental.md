---
title: "JustLend energy rental: how it works and what it really costs"
description: "JustLend rents TRON energy by the day at a floating rate, 19.2% a year today. The rent, the deposit, the cost of the calls, and when it is worth it."
updated: 2026-12-24
publish: 2027-02-01
tags: ["energy", "markets"]
section: energy
order: 5
figure:
  title: "65,000 energy on JustLend, 24 December 2026"
  lines:
    - { l: "one hour, used up", r: "about 2.8 TRX" }
    - { l: "one day", r: "6.1 TRX" }
    - { l: "30 days, one transfer a day", r: "108 TRX = 3.6 each" }
    - { l: "the reserve you get back", r: "20 TRX or more" }
    - { l: "two contract calls", r: "from 1.4 TRX on top", tone: "bad" }
    - { l: "troniti Rent, one hour", r: "2.5 TRX", tone: "accent" }
---

**The short answer:** JustLend rents out the energy of its big TRX pool at a rate that floats. On 24 December 2026 it was **19.2% a
year** of the TRX behind the energy. It makes sense if you use energy **every day for weeks**, or need a lot of it. For one USDT
transfer it costs more than an ordinary hourly rental, because you also pay for two contract calls and lock a reserve.

## How it works

You are not buying units of energy. You rent a stake: JustLend delegates some amount of its staked TRX to your address, and that stake
gives energy that refills over 24 hours. Today one staked TRX gives about 9.74 energy a day, so 65,000 energy takes **6,674 TRX** of
stake. You never own or hold that TRX. You pay rent on it.

Three parts make up the payment you send:

- **The rent**, charged by the second at the current rate. The rate is the higher of a live one and a smoothed one, and it moves with
  demand. In the past four weeks we saw it between 13.8% and 26.5% a year.
- **One extra day of rent**, held back because used energy takes a day to refill.
- **A reserve of at least 20 TRX.** It comes back when you end the rental yourself.

So about **24 TRX leaves your wallet** to rent 65,000 energy for one hour, and most of it returns when you close the order.

## What it costs in the end

| 65,000 energy for | rent at 19.2% | per USDT transfer, one a day |
| --- | --- | --- |
| 1 hour, all used | 2.8 TRX | 2.8 TRX |
| 1 day | 6.1 TRX | 6.1 TRX |
| 3 days | 13.2 TRX | 4.4 TRX |
| 30 days | 108 TRX | 3.6 TRX |

The last day of energy you used is charged until it has refilled, which is why a single day looks expensive.

**Then come the calls.** Renting is a contract call, and so is ending the rental: about 69,300 and 74,100 energy. JustLend's contract
pays up to 90% of that from its own energy when it has any. In the 13 rentals we read, the user's own share ran from 6,900
energy to 65,000. If you have no energy, that is **from 0.7 to about 6.5 TRX per call**, twice.

## Compare it with the alternatives

One USDT transfer to a recipient who holds USDT:

| way | TRX |
| --- | --- |
| burn TRX | 6.43 |
| JustLend for an hour, with both calls | 4.2 or more |
| [Rent TRON Energy](/rent-tron-energy/), one hour | 2.5 |
| the cheapest provider, four-week average | 1.49 |

One transfer **every day** for a month is closer. At 19.2%, JustLend costs 3.6 TRX a transfer, still more than hourly rental. It wins
when its rate falls: below about 13.7% a year a daily transfer costs less than 2.5 TRX. At the 8% floor, where the base rate has been
since September 2025, it would be 1.5 TRX. So look at the rate first. We record it every hour next to six other providers
([prices now](/tron-energy-price/)).

## When JustLend is the right choice

- You use a steady amount of energy every day, for weeks, and the rate is low.
- You need millions of units at once: the pool is the largest on TRON, 1.45 billion TRX of it is rented out now.
- You want a contract rather than a company on the other side.

And when it is not: one transfer now, a wallet with less than 30 TRX, or an address nobody will look after.

## How to rent, and how not to lose the reserve

1. Open JustLend DAO, connect the wallet, and choose Energy Rental. Type the address by hand: rental sites are often imitated.
2. Enter the receiver (yours or another activated wallet, not a contract), the amount, and the time, up to 30 days.
3. Check the rate, the prepayment and the refundable part. Then sign.
4. **End the rental yourself when you are done.** Rent runs until you return the energy, not until you stop using it.
5. **Do not let the deposit run out.** When it no longer covers the rent, anyone may close the order and take the reserve.

*How we measured: the rate and the fees are read from JustLend's rental contract, hourly since 27 November and on 24 December 2026; the
formula is from its developer docs. Calls: 13 rentals and 6 returns in 240 blocks of 22–24 December, plus two returns that failed.*
