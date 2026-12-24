---
title: "USDT TRC-20 address: what it looks like, where to find yours, what to check"
description: "A USDT TRC-20 address starts with T and has 34 characters. How to find yours, tell it from other networks, and avoid look-alike addresses in your history."
updated: 2026-12-24
publish: 2027-03-01
tags: ["safety", "basics"]
section: safety
order: 3
figure:
  title: "a USDT TRC-20 address"
  lines:
    - { l: "first character", r: "T" }
    - { l: "length", r: "34 characters" }
    - { l: "the same address for TRX and other TRC-20", r: "yes", tone: "ok" }
    - { l: "memo or tag", r: "not needed", tone: "ok" }
    - { l: "0x… instead of T…", r: "another network", tone: "bad" }
    - { l: "tiny transfers from look-alikes", r: "never copy from history", tone: "accent" }
---

**The short answer:** a USDT TRC-20 address is an ordinary TRON address. It **starts with a capital T and has 34 characters**, letters and digits. One address holds your TRX, your USDT and every other token on TRON. If the address starts with `0x`, `UQ`, `EQ`
or `bc1`, it belongs to another network.

## How to recognize it

| the address starts with | network | USDT TRC-20 can be sent there |
| --- | --- | --- |
| `T`, 34 characters | TRON | yes |
| `0x`, 42 characters | Ethereum, BNB Smart Chain, Polygon and others | no |
| `UQ` or `EQ` | TON | no |
| `1`, `3`, `bc1` | Bitcoin | no |
| 32–44 characters, no fixed start | Solana | no |

Capital and small letters matter. The characters `0`, `O`, `I` and `l` are never used in a TRON address, because they are easy to confuse. The last few characters are a check sum, so if you mistype one letter, the wallet will reject the address instead of sending the
money to a stranger.

## Where to find your own

- **In a wallet:** open USDT with the mark TRC20 (or TRON), press Receive. TronLink, Trust Wallet and Ledger show the same `T…` address for TRX.
- **On an exchange:** Deposit, USDT, network TRC20. This is the exchange's address for your account. Check it each time, because exchanges replace them.

Do you need TRX to receive? [No](/learn/do-you-need-trx-to-receive-usdt/).

## Two addresses that are not yours

**The USDT contract**, `TR7NHqjeKQxGTCi8q8ZY4pL8otSzgjLj6t`. It is the address of the token itself. You need it to add the token to a wallet or to check that USDT is real. **Never send USDT to it.** People do: on 24 December 2026 there were **909,257 USDT** on the
contract's own address, and nobody has a key to it.

**A look-alike address in your history.** Scammers create an address with the same last characters as one you use, and send you a tiny transfer from it. They hope that next time you copy it from the history.

We looked at how common this is. Of 28,856 TRX transfers in blocks of 22–24 December 2026, **65% were under 0.01 TRX**. We picked 60 of those at random, and in **27** the sender's address ended with the same three characters as somebody the recipient had just dealt with, usually
within two minutes of that transfer. By chance that would happen once in about 195,000.

## Check before you send

1. **Take the address from the recipient**, or from your address book, never from the list of past transfers.
2. **Compare all of it, or at least the first six and the last six.** Look-alikes match the end, and some match the start too.
3. **Compare after you paste**, not before: some malware swaps the address in the clipboard.
4. **Send a small amount first** if the sum matters, and ask whether it came.
5. For a stranger's address, [check whether Tether has frozen it](/learn/usdt-blacklist-check-frozen-address/) and
   [what else you can see](/learn/check-usdt-wallet-address/).

A transfer on TRON cannot be taken back. If it has already gone to the wrong place, read
[what can still be done](/learn/usdt-sent-to-wrong-address-or-network/).

*How we measured: the balance of the USDT contract's own address, 24 December 2026. Look-alikes: all TRX transfers in 240 blocks of 22–24 December; for 60 random receipts under 0.01 TRX we compared the sender with the recipient's latest USDT and TRX counterparties.*
