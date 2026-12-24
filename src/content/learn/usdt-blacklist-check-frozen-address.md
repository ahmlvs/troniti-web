---
title: "Is a USDT address frozen? How to check Tether's blacklist on TRON"
description: "Tether can freeze USDT on any TRON address: 8,738 are frozen today. How to check one for free in a minute, what a freeze blocks, and what to do about it."
updated: 2026-12-24
publish: 2027-02-04
tags: ["safety", "basics"]
section: safety
order: 5
figure:
  title: "USDT freezes on TRON, 24 December 2026"
  lines:
    - { l: "addresses frozen since 2020", r: "9,748" }
    - { l: "still frozen", r: "8,738", tone: "bad" }
    - { l: "frozen in the last 30 days", r: "419", tone: "bad" }
    - { l: "unfrozen, ever", r: "1,024 times", tone: "ok" }
    - { l: "USDT destroyed after a freeze", r: "1.18 billion", tone: "bad" }
    - { l: "checking an address", r: "free, no wallet", tone: "accent" }
---

**The short answer:** open the USDT contract on [Tronscan](https://tronscan.org/#/contract/TR7NHqjeKQxGTCi8q8ZY4pL8otSzgjLj6t), go to
Contract, then Read Contract, find `isBlackListed`, paste the address and run it. **True** (or 1) means Tether has frozen it. **False** (or
0) means it is not frozen now. It is free, and you do not connect a wallet.

## What a freeze is

USDT is a contract that Tether controls, and the contract has a blacklist. Tether can add any address to it, usually at the
request of police, a court or a sanctions list. The TRON network does not do this and cannot undo it.

For the person who holds the address, it looks like this:

| action | on a frozen address |
| --- | --- |
| send USDT | fails, whatever the fee |
| receive USDT | works, and the new USDT is stuck too |
| send TRX and other tokens | works |
| keep the USDT balance | it still shows, until Tether destroys it |

Energy, TRX or another wallet app will not help: the contract itself refuses.

## How common it is

We read every freeze the USDT contract on TRON has recorded since June 2020.

| year | freezes |
| --- | --- |
| 2020–2021 | 38 |
| 2022 | 315 |
| 2023 | 275 |
| 2024 | 1,225 |
| 2025 | 3,509 |
| 2026, to 24 December | 4,425 |

That is 9,787 freezes of 9,748 addresses: a few were frozen twice. In the last month it was about 14 a day. Next to the millions of
addresses that hold USDT it is rare, but since 2024 it grows every year.

- **Some are lifted.** There were 1,024 removals, 732 of them in 2026. Half took less than 49 days.
- **Some end for good.** Tether destroyed the USDT on frozen addresses 1,359 times, 1.18 billion in total, usually to reissue it to
  someone else. Half of those came within 153 days of the freeze.

## How to check an address, step by step

1. Copy the address. It starts with `T`.
2. Open the USDT contract on Tronscan: `TR7NHqjeKQxGTCi8q8ZY4pL8otSzgjLj6t`. Compare the whole contract address, since fake USDT tokens exist.
3. Contract → Read Contract → `isBlackListed`.
4. Paste the address, run the query, read true or false.

**Check before a big or unusual deal**: before you accept USDT from a stranger, buy it with cash, or send a large sum. Check the address you
send **to** as well: USDT sent to a frozen address is stuck for both of you. We run the same check ourselves, and
[our energy shop](/buy-tron-energy/) refuses to sell energy to a frozen address, because the transfer would fail.

## What the check does not tell you

A "false" means "not frozen at this moment". It does not say where the USDT came from. If stolen USDT passes to you, the freeze can come
later. Paid "AML checks" give a risk score, which is an estimate and not a promise.

**Watch out for fake checkers.** A real check needs only the address. A site or bot that asks you to connect a wallet, sign something or send a
test payment to "verify your USDT is clean" is there to take it.

## If your own address is frozen

1. **Do not send more USDT there**, and tell anyone who pays you.
2. **Move your TRX and other tokens** if you need them. They are not frozen.
3. **Collect papers**: where the USDT came from, contracts, exchange statements, messages, transaction hashes.
4. **Write to Tether** through tether.to, and ask which authority requested the freeze. If there is one, the answer lies there, and a
   lawyer helps.
5. **Pay nobody who promises to unfreeze it.** Only Tether can remove an address from the list.

*How we measured: all `AddedBlackList`, `RemovedBlackList` and `DestroyedBlackFunds` events of the USDT contract on TRON, 26 June 2020 to 24
December 2026. An address counts as still frozen when its last event is a freeze. We tested the check itself on a frozen and a clean address.*
