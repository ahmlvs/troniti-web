---
title: "TRON super representatives: who to vote for and what voting pays"
description: "Voting for a TRON super representative pays about 3.0–3.3% a year on staked TRX. What each one paid on 24 December 2026, and two choices that pay nothing."
updated: 2026-12-24
publish: 2027-02-08
tags: ["staking", "basics"]
section: earn
order: 9
figure:
  title: "voting rewards a year, 24 December 2026"
  lines:
    - { l: "best super representative", r: "3.33%", tone: "ok" }
    - { l: "the biggest one, rank 1", r: "3.14%" }
    - { l: "lowest among the 27", r: "3.00%" }
    - { l: "one that keeps 100%", r: "0%", tone: "bad" }
    - { l: "staked, but not voted", r: "0%", tone: "bad" }
    - { l: "with energy rented out too", r: "about 12%", tone: "accent" }
---

**The short answer:** if you stake TRX and vote, you earn about **3.3% a year** from almost any good super representative. The gap between the best
and the worst of the 27 is only a third of a percent. What really costs money is **not voting at all**, or voting for a candidate who keeps 100%
of the reward. Both pay zero.

## What a super representative does

27 super representatives (SRs) take turns producing TRON's blocks. TRX holders elect them: every staked TRX gives one vote. In return the network
pays the voters, block by block:

- **128 TRX per block** is shared among the 127 candidates with the most votes, in proportion to their votes;
- **8 TRX per block** goes to the SR that produced it. Only the top 27 produce blocks.

Each candidate keeps a part, called **brokerage**, and the rest goes to the voters. The brokerage is public, and it can change at any time.

## What they paid on 24 December 2026

| super representative | rank | keeps | voters earn a year |
| --- | --- | --- | --- |
| okcoin.jp | 26 | 5% | 3.330% |
| metaversehome | 17 | 0% | 3.329% |
| tronspark.com | 18 | 2% | 3.329% |
| nansen.ai | 25 | 5% | 3.329% |
| Binance | 24 | 5% | 3.309% |
| OKX | 21 | 4% | 3.303% |
| p2p.org | 19 | 5% | 3.255% |
| Kraken | 27 | 10% | 3.215% |
| Poloniex | 1 | 0% | 3.138% |
| t.network | 2 | 5% | 3.000% |

These are rewards for voting from your own wallet, not the rates of the same companies' own "Earn" products.

**Why does the biggest one pay less?** Each SR makes about the same number of blocks. The 8 TRX per block is split among its voters, so the more
votes an SR has, the smaller each voter's share. That is how an SR that keeps 5% can still pay more than one that keeps nothing.

On 10,000 TRX, the difference between the first and the last row is 33 TRX a year. Not voting costs 333.

## Two choices that pay nothing

- **Staked and forgot to vote.** Staking gives you votes but does not cast them. In TronLink and on Tronscan voting is a separate step.
- **A candidate with 100% brokerage.** The one ranked 28 on that day kept everything. Look at the brokerage before you confirm.

## How to vote

1. Stake TRX, for energy or for bandwidth. You get one vote per TRX either way.
2. In your wallet or on [Tronscan](https://tronscan.org), open the list of super representatives, choose one and give it all your votes. You can split
   votes, but there is little reason to.
3. The votes count from the next six-hour cycle.
4. **Claim the reward yourself.** It waits until you do, and you can claim once every 24 hours.
5. Stake the reward and **vote again**. New stake adds votes that are not cast until you vote, and each new vote replaces the old one, so give the full
   number.

Voting does not lock your TRX beyond the stake, and an SR never gets access to your coins. Taking back part of the stake removes the same share of votes
([how unstaking works](/learn/unstake-trx/)).

## How often to look at your choice

Once a month is enough. Check three things: it is still among the first 27, its brokerage has not gone up, and its rate is near the best. Promises to pay
voters extra outside the network depend only on the promise.

## Voting is the smaller half

The same staked TRX also gives energy, and energy can be rented out. Voting brings about 3.3% a year and the rent about 8.7% on top
([where the numbers come from](/learn/how-much-does-tron-energy-rental-pay/)). Doing it by hand means claiming, staking, voting and lending every day.
[TRON Staking](/tron-staking/) by troniti does all of it from your own wallet, free, and picks the best-paying SR each day.

*How we measured: ranks, votes and brokerage read from the chain on 24 December 2026, 16:00 UTC. The yearly rate is the reward per vote per day times 365,
without compounding.*
