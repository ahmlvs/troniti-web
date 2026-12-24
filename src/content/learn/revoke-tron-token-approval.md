---
title: "How to revoke a USDT approval on TRON (and check who can take your tokens)"
description: "An approval lets a contract take USDT from your wallet, sometimes without a limit. How to see yours on Tronscan, revoke it, and what it costs: 3.38 TRX."
updated: 2026-12-24
publish: 2027-04-01
tags: ["security", "safety"]
section: safety
order: 7
figure:
  title: "approvals on TRON"
  lines:
    - { l: "what an approval allows", r: "taking your USDT later, without asking", tone: "bad" }
    - { l: "unlimited ones", r: "13 of 42 in our sample", tone: "bad" }
    - { l: "revoke = set to 0", r: "33,764 energy, 3.38 TRX", tone: "ok" }
    - { l: "does a normal transfer need one", r: "no", tone: "ok" }
    - { l: "stops theft that has already happened", r: "no", tone: "accent" }
---

**The short answer:** open your address on [Tronscan](https://tronscan.org), find the list of **approvals**, and set those you do not recognize or no longer use to zero. Each one is a small transaction: 33,764 energy, or about 3.38 TRX if you have no energy. If USDT has already been taken without your consent, first move what is left to
a new wallet, and then revoke.

## What an approval is

An approval is your permission for another address to take a token from your wallet. You sign it once, and after that it can take the token **without asking you**, up to the limit you signed. Exchanges built on contracts (SunSwap and others) need it. Ordinary transfers do not.

The danger is in two words: **unlimited** and **forgotten**. In the blocks we read, 13 of 42 approvals had no limit at all, and only two were revocations. An unlimited approval signed two years ago still works today, also for the USDT that you receive tomorrow.

Scammers do not need your recovery phrase if you sign an approval for them. It is usually hidden behind "connect your wallet to check your USDT", "claim the airdrop" or "receive energy".

## How to check

1. Open your address on [Tronscan](https://tronscan.org). Type the site's address by hand: many imitations offer to "revoke approvals".
2. In the account, open the token section and find **Approval**.
3. For each line look at three things: **who** may take, **which token**, **how much**. "Unlimited" and an address without a name are the first to go.

You need no wallet connection to look, only to change something.

## How to revoke

1. Connect the wallet on Tronscan.
2. Press Revoke (or set the amount to 0) next to the approval.
3. **Look at the confirm screen:** the operation is `approve`, the contract is USDT (`TR7NHqjeKQxGTCi8q8ZY4pL8otSzgjLj6t`), the amount is **0**. If there is any other number, refuse.
4. Sign, wait a minute, and refresh the list.

| | energy | burned without energy |
| --- | --- | --- |
| a first approval | 99,764 | 9.98 TRX |
| changing or revoking it | 33,764 | 3.38 TRX |

Plus 0.345 TRX for bandwidth if today's free 600 is used. If you revoke several, [rent energy first](/rent-tron-energy/): 65,500 covers one and most of a second, 131,000 covers three.

## If USDT is already disappearing

1. **Look at how it left.** On Tronscan open the outgoing transfer. If the transaction was signed by **another address**, it was an approval. If it was signed by **yours**, someone has your recovery phrase, and revoking will not help.
2. **Move the rest first**, to a wallet with a new recovery phrase. A thief's program is quicker than a list of approvals.
3. **Then revoke**, if you want to go on using the address.
4. **Keep the TXIDs** for the police, for Tether and for the exchange the money went to
   ([what can be recovered](/learn/usdt-sent-to-wrong-address-or-network/)).

Revoking brings nothing back. It only closes the door.

## So that you need it less often

- **Approve the exact amount**, not "unlimited". Most wallets let you change the number.
- **Keep savings on an address that never connects to any site**, and use another one for swaps.
- **To receive USDT, TRX or energy you sign nothing.** If somebody asks, it is a theft.
- Look at the list every few months.
- A changed **account permission** is another kind of trap: [the multisig scam](/learn/tron-multisig-scam/).

*How we measured: 42 USDT approvals in 240 blocks of 22–24 December 2026: 37 first ones at 99,764 energy, four changes at 33,764, and one that failed for lack of energy. The burn price is 100 SUN per unit.*
