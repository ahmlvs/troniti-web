---
title: "sTRX real yield in 2026: what JustLend staked TRX actually earned"
description: "sTRX earned 4.3% a year over the last 7, 30 and 180 days, and 5.1% over the full year. Read from the token's own exchange rate on 24 December 2026."
updated: 2026-12-24
publish: 2027-01-07
tags: ["staking", "markets"]
section: earn
order: 8
figure:
  title: "sTRX on JustLend, 24 December 2026"
  lines:
    - { l: "1 sTRX", r: "1.3307 TRX" }
    - { l: "last 30 days, yearly rate", r: "4.4%", tone: "ok" }
    - { l: "last 180 days", r: "4.3%", tone: "ok" }
    - { l: "last 365 days", r: "5.1%" }
    - { l: "voting by yourself", r: "up to 3.3%" }
    - { l: "unstaking", r: "14 days" }
---

**The short answer:** sTRX has been earning about **4.3% a year** since the summer of 2026. Over the last full
year it earned **5.1%**, because the first half of that year paid more. We did not take these numbers from an
advert: they come from sTRX's own exchange rate on the chain, and you can check them in two minutes.

## How to read sTRX's yield without trusting anyone

sTRX is TRX staked through JustLend. You put in TRX and get sTRX; the number of sTRX you hold never changes,
but each one is worth a little more TRX every day. So the yield is simply how much the exchange rate grew.

On 24 December 2026 one sTRX was worth **1.330750 TRX**. This is what it was worth before, taken from real
deposits on those days:

| days back | 1 sTRX was worth | growth since | yearly rate |
| --- | --- | --- | --- |
| 8 | 1.329497 TRX | 0.09% | **4.3%** |
| 31 | 1.325911 TRX | 0.36% | **4.4%** |
| 92 | 1.317065 TRX | 1.04% | **4.2%** |
| 181 | 1.303091 TRX | 2.12% | **4.3%** |
| 271 | 1.285749 TRX | 3.50% | **4.7%** |
| 366 | 1.265716 TRX | 5.14% | **5.1%** |

The yearly rate includes compounding, because sTRX compounds by itself. Put 10,000 TRX in a year ago, and you
could take out 10,514 now.

The first half of that year ran at about 5.9%, the second at 4.3%. Since June the rate has barely moved.

## Why the number on a website can be different

A yield shown on a page can be averaged over a long period, and the past paid more than the present. On 14
August 2026 the JustLend page showed 6.17%; the exchange rate over the seven days before that had grown at 4.09%
a year. When you compare offers, ask what period the figure covers, or do the sum yourself.

**To check it:** open the sTRX contract on [Tronscan](https://tronscan.org), read `exchangeRate`, write it down,
and read it again a week later. Growth ÷ days × 365 is roughly the yearly rate.

## Where the yield comes from

- **Voting rewards.** The pool stakes about 9.9 billion TRX and votes with it. The network pays a fixed amount
  of TRX a day to everyone who votes, so the more TRX is staked, the less each one gets. That is why yields
  drifted down.
- **Energy rental.** The pool rents out energy. On 24 December 1.45 billion TRX of its stake was delegated to
  renters, up from 0.61 billion in August. That is 29% of the energy the pool could rent
  ([what renting there costs](/learn/justlend-energy-rental/)).

## sTRX or staking yourself?

| | yearly | work | your TRX |
| --- | --- | --- | --- |
| voting yourself | up to 3.3% | claim and vote again by hand | in your wallet |
| sTRX | about 4.3% | none | in JustLend's contract, you hold sTRX |
| staking + renting your energy out | about 12% | daily, or a service does it | in your wallet |

**What sTRX does well:** nothing to do, rewards compound, you can start with a small sum and use sTRX as
collateral in JustLend.

**What to weigh:** your TRX sits in a smart contract, so you carry that contract's risk. Leaving takes the
network's 14 days, or you sell sTRX on an exchange at once for whatever it pays that day.

**The third row** is the same TRX working twice: it votes, and the energy it produces is rented to people who
send USDT. That is what we do in [TRON Staking](/tron-staking/), without the TRX leaving your wallet. It fits
large holdings best, and rental income moves with the market
([where the 12% comes from](/learn/how-much-does-tron-energy-rental-pay/)).

*How we measured: `exchangeRate()` of the sTRX contract on 24 December 2026; past rates are TRX in ÷ sTRX out in
the four largest of the last 50 deposits before each date. Voting: the best elected representative in our daily
table. Past yield does not promise future yield.*
