---
title: "How to check a USDT TRC-20 wallet: balance, history, freeze and risk"
description: "Any TRON address can be read by anyone. How to see its USDT, what to check before you send or accept money, and how to tell real USDT from a fake token."
updated: 2026-12-24
publish: 2027-03-18
tags: ["safety", "basics"]
section: safety
order: 2
figure:
  title: "what an address shows to everyone"
  lines:
    - { l: "USDT and TRX balance", r: "yes", tone: "ok" }
    - { l: "every transfer, both ways", r: "yes", tone: "ok" }
    - { l: "frozen by Tether or not", r: "yes", tone: "ok" }
    - { l: "who owns it", r: "no", tone: "bad" }
    - { l: "time to check", r: "2 minutes, free", tone: "accent" }
---

**The short answer:** paste the address into [Tronscan](https://tronscan.org). You will see its USDT and TRX balance, all its transfers, when it became active, and what energy it has. You need no account and no wallet connection. It will not show the owner's name.

## Before you send USDT: one look saves half the fee

Open the recipient's address and look at the USDT balance.

- **There is some USDT:** the transfer needs 64,285 energy, or burns 6.43 TRX.
- **Zero USDT:** 130,285 energy, or 13.03 TRX.

So check before you [rent energy](/rent-tron-energy/): 2.5 TRX in the first case, 5 in the second. If the address is new and empty but should belong to an old customer, stop and ask: it may be the wrong one.

## Before you deal with a stranger: five checks

1. **Is it frozen?** The USDT contract answers in a minute ([how to check](/learn/usdt-blacklist-check-frozen-address/)). USDT sent to a frozen address is stuck.
2. **How old is it?** The date of the first transfer. An "exchange with five years of experience" that uses an address from last week is lying.
3. **What does the history look like?** Regular payments of different sizes look like a person or a business. Many incoming sums that leave at once, in full, look like a pass-through address.
4. **Does it have a label?** Tronscan marks many exchanges and services, and it marks some addresses reported for fraud. No label proves nothing.
5. **Who controls it?** In the account's permissions the owner key should be the address itself. If it is another address, someone else decides ([why this matters](/learn/tron-multisig-scam/)).

These are signs, not proof. A clean history does not make a deal safe, and a trade with a stranger is best done through a service that holds the money until both sides confirm.

## Is it real USDT?

Anyone can issue a token named USDT, with the same logo. Before you hand over goods, look at two things:

- **The contract** of the token is `TR7NHqjeKQxGTCi8q8ZY4pL8otSzgjLj6t`. Nothing else is USDT on TRON.
- **The transfer is confirmed**, with the result Success ([how to read it](/learn/check-usdt-trc20-transaction-tronscan/)).

"Flash USDT", "USDT that disappears in 90 days" and programs that sell it are all fraud: what you get is a worthless token or nothing.

## Check your own address too

- **USDT is missing.** Look at outgoing transfers. If there are some you did not make, someone has your recovery phrase or an [approval](/learn/revoke-tron-token-approval/). Move the rest to a new wallet.
- **The balance on Tronscan and in the wallet differ.** Tronscan is right. In the wallet, add the USDT (TRC20) token.
- **Tiny incoming transfers from unknown addresses.** Do not answer them and do not copy their addresses ([what they are for](/learn/usdt-trc20-address/)).

## What others see about you

Everyone you pay can open your address and see how much you hold and whom you pay. If this bothers you, keep savings on one address and make payments from another. Do not move money between them just before a payment: the link is visible.

*Sources: energy per transfer measured on 19,661 USDT transfers of 22–24 December 2026. The rest is public data that any TRON explorer shows.*
