---
title: "How to unstake TRX: the 14 days, what stops at once, and how to cancel"
description: "Unstaked TRX comes back after 14 days, in two steps. Votes and energy stop on day one. How to unstake part of it, cancel, and what blocks an unstake."
updated: 2026-12-24
publish: 2027-03-15
tags: ["staking", "basics"]
section: earn
order: 10
figure:
  title: "unstaking TRX, Stake 2.0"
  lines:
    - { l: "wait before you can withdraw", r: "14 days", tone: "bad" }
    - { l: "rewards and energy on that part", r: "stop at once", tone: "bad" }
    - { l: "partial unstake", r: "yes, up to 32 at a time", tone: "ok" }
    - { l: "changed your mind", r: "cancel, no penalty", tone: "ok" }
    - { l: "fee", r: "253 bandwidth, usually free", tone: "accent" }
---

**The short answer:** press Unstake in the wallet where the TRX is staked, wait **14 days**, then press Withdraw. You can take back any part. Votes and energy on that part stop on the first day, so for 14 days it earns nothing. If you change your mind, you can cancel and everything goes back to stake.

## Step by step

1. **Claim your voting reward** if there is any. It is a separate button, and once every 24 hours.
2. **Take back lent energy.** TRX behind energy that you lent to another address cannot be unstaked until you reclaim it.
3. **Unstake.** Choose energy or bandwidth, the one you staked for, and the amount.
4. **Wait 14 days.** The network counts them from that transaction for each amount separately.
5. **Withdraw.** The TRX does not come back by itself. After the 14 days there is a Withdraw button; until you press it, the TRX lies there without earning.

In TronLink and on [Tronscan](https://tronscan.org) all this is in the section Stake 2.0. Each transaction uses about 253 bandwidth, so one or two a day fit into the free 600.

## What happens to the rest

- **Votes.** One TRX is one vote. If you unstake part and all your votes are in use, the network removes the same share of votes from each super representative. The remaining votes go on earning.
- **Energy or bandwidth** shrinks by the part you unstaked, at once.
- **The reward you have already earned** stays, and you can claim it later.

## Three limits

- **At most 32 unstakes can wait at the same time.** If you take out a little each day, you will hit it.
- **Energy lent with a lock** comes back only after the lock ends, at most 30 days. Then the 14 days start.
- **The 14 days are a network parameter.** Super representatives can vote to change it. On 24 December 2026 it was 14.

## Changed your mind?

There is a button to cancel. It cancels **all** waiting unstakes together: that TRX goes straight back to stake, with its votes and energy. What has already waited its 14 days is paid out to the balance at the same moment. After cancelling, check your votes: you may have to [vote again](/learn/tron-super-representatives-voting-rewards/).

## Can it be faster?

**Not from your own stake.** Nobody can shorten the 14 days: not the wallet, not a super representative, not a "support agent". An offer to unlock staked TRX for a fee is a scam.

What people do instead:

- **Unstake only what they need**, and leave the rest earning.
- **Plan ahead:** unstake on the 1st for a payment on the 15th.
- **Hold sTRX instead of a plain stake** if quick access matters. It can be sold at any time for the market price, but it is JustLend's token, and the TRX is in its contract ([what sTRX really pays](/learn/strx-real-yield/)).

## What 14 days cost

At 3.3% a year, 10,000 TRX that wait for 14 days miss about 13 TRX of voting rewards. If the energy is rented out too, at about 12% a year, about 46 TRX. That is worth remembering before you move a stake "for a slightly better rate": unstaking is not needed to change your vote or to start renting your energy out.

*Sources: TRON's documentation on Stake 2.0 and the network's parameters on 24 December 2026; transaction sizes from the blocks of 22–24 December.*
