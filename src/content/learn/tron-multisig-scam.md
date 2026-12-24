---
title: "The TRON multisig scam: a wallet with USDT you cannot move"
description: "A stranger shares a recovery phrase to a TRON wallet full of USDT and asks for TRX for the fee. Why it is a trap, and what to do if your permissions changed."
updated: 2026-12-24
publish: 2027-03-25
tags: ["security", "safety"]
section: safety
order: 6
figure:
  title: "the wallet that is bait"
  lines:
    - { l: "the recovery phrase works", r: "yes, that is the bait" }
    - { l: "USDT on the balance", r: "real, you can see it" }
    - { l: "the owner key", r: "another address", tone: "bad" }
    - { l: "TRX you add for the fee", r: "gone within seconds", tone: "bad" }
    - { l: "check before you send anything", r: "permissions on Tronscan", tone: "accent" }
---

**The short answer:** if a stranger gives you the recovery phrase of a wallet with thousands of USDT and "just needs a little TRX for the fee", it is a trap. The wallet's permissions are changed, so that phrase cannot send anything. The only money that moves is the TRX you add, and it goes to the scammer.

## How the trap works

Every TRON account has permissions: a list of keys and what each may do. The main one is the **owner** permission. Usually its key is the address itself, and you never notice it.

The scammer creates a wallet, puts USDT in it, and then hands the owner permission to another address. After that the recovery phrase opens the wallet and shows the balance, but the network refuses its signature. Then the phrase is posted in a comment or a chat, as if by a beginner: *"I have 2,400 USDT, how do I withdraw it?
Here are my words."*

You add 10 or 50 TRX for the fee. A program watching the wallet sends it away in seconds. The USDT stays as bait for the next person. You lose your TRX, and you tried to take somebody else's money, so few people complain.

## How to see it in a minute

1. Open the address on [Tronscan](https://tronscan.org).
2. Find **Permissions** in the account.
3. Look at the owner permission. If the key there is **not the same address**, the recovery phrase controls nothing. The same is true when there are two keys and the threshold needs both.

If your wallet writes something like "this account is multisig", "no permission" or "signature error", it is the same thing.

## The other side: your own permissions were changed

The same mechanism is used against owners. A site, a bot or a "support agent" gives you something to sign: "verify the wallet", "receive energy", "activate the bonus". In fact it is an *Update account permission* transaction. Sign it, and the owner key becomes theirs. Your USDT is still on the screen, but you can no longer send it.

What helps:

- **Read the name of the operation before you sign.** `AccountPermissionUpdate` or "Update permission" has nothing to do with receiving money or energy.
- **Look at the fee.** This operation costs **100 TRX**, always. A "free check" that wants 100 TRX is your last warning.
- **Never enter the recovery phrase** on a site or in a chat.
- **Look at your permissions once** and remember how they should be: owner, one key, your address.

## If it has already happened

- **Only the new owner key can change it back.** Neither Tronscan, nor the wallet, nor TRON can. Anyone who promises it for money is the next scammer.
- **Do not send TRX or USDT to that address again**, and tell those who pay you.
- **If your key still works** and the permission is only an extra one that you did not add, remove it now, and move your money to a new wallet with a new phrase.
- **Ask Tether and the police.** For a large sum, Tether can freeze USDT on an address, usually at the request of the police
  ([how freezes work](/learn/usdt-blacklist-check-frozen-address/)).

## Not every extra permission is bad

Companies use several signatures on purpose, so that no one person can move the money alone. In December 2026 about 0.8% of the USDT transfers we read were signed by more than one key.

A service can also be given an **active permission** with a short list of what it may do. An honest one cannot include transfers. That is how [TRON Staking](/tron-staking/) works: five operations, none of which moves TRX or USDT out. Check it before you sign, ours too: [how to read a permission](/learn/verify-tron-permission/).

*Sources: the 100 TRX fee is a network parameter, and all three permission changes in our sample of 240 blocks (22–24 December 2026) paid it; the share of multi-signature transfers is from the same blocks, 19,699 transfers.*
