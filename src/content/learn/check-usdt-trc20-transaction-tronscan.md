---
title: "How to check a USDT TRC-20 transaction on Tronscan, and why it is late"
description: "Paste the TXID into Tronscan and look at four fields: result, confirmations, recipient and token. What each status means and why USDT may not show up."
updated: 2026-12-24
publish: 2027-01-21
tags: ["basics", "errors"]
section: safety
order: 1
figure:
  title: "reading a USDT transfer on Tronscan"
  lines:
    - { l: "Result: SUCCESS + Confirmed", r: "the USDT has arrived", tone: "ok" }
    - { l: "Success, not confirmed yet", r: "wait about a minute" }
    - { l: "Result: FAILED", r: "nothing was moved", tone: "bad" }
    - { l: "no such TXID", r: "it was never sent", tone: "bad" }
    - { l: "right to be sure of", r: "recipient and token", tone: "accent" }
---

**The short answer:** copy the transaction hash (TXID) from your wallet or exchange, paste it into the search on
[Tronscan](https://tronscan.org) and look at the result. **Success and confirmed** means the USDT is at the recipient's
address and nobody can take it back. **Failed** means the USDT never moved. If nothing is found, the transfer has not
been sent yet.

## Where to find the TXID

It is a string of 64 letters and digits. In a wallet, open the transfer in the history: it is called TXID, Hash or
Transaction ID, and there is usually a "View on Tronscan" link. On an exchange, look in the withdrawal history; the TXID
appears only once the exchange has actually sent the transfer.

No TXID? Search for the **address** instead, yours or the recipient's, and open its list of token transfers.

## Four things to look at

1. **The result.** Success: the contract did its job. Failed: it did not, and the reason is written next to it, most often
   `OUT_OF_ENERGY`.
2. **The confirmations.** A transfer gets into a block within seconds, and becomes final when 19 of the 27 block producers
   have built on it. We timed it on 24 December 2026: **54 to 57 seconds**.
3. **The recipient's address.** Compare all of it with the one you were given, not only the ends. In a USDT transfer the
   "to" of the transaction is the USDT contract itself, `TR7NHq…jLj6t`; the real recipient is in the token transfer line
   below.
4. **The token and the amount.** The token must be Tether USD with the contract
   `TR7NHqjeKQxGTCi8q8ZY4pL8otSzgjLj6t`. Anyone can create a token and call it USDT.

## What each picture means

| what you see | what it means | what to do |
| --- | --- | --- |
| success, confirmed | the USDT is at that address | nothing, the transfer is complete |
| success, unconfirmed | it is in a block, but not final | wait a minute |
| failed, `OUT_OF_ENERGY` | not enough energy or TRX | [get energy](/learn/tron-out-of-energy-error/) and send again |
| failed, `REVERT` | the contract refused | check the balance; the address may be [frozen](/learn/usdt-blacklist-check-frozen-address/) |
| nothing found | the transfer was not sent | check the TXID, the network, or wait for the exchange |

Failures are rare: of 19,699 USDT transfers we read in blocks from 22–24 December 2026, 38 failed, one in about 500.

## Tronscan says success, but the USDT is not there

Then the transfer is done, and the question is where to look.

- **An exchange waits before crediting.** It counts confirmations, usually from one to a few dozen, and may hold the first
  deposit for a check. Give it 30 minutes, then write to its support with the TXID.
- **The amount is below the exchange's minimum deposit.** Small deposits may not be credited at all.
- **The wallet does not show the token.** The USDT is on the address, but the app hides it. Add USDT (TRC20) in the token
  list. If Tronscan shows the balance, the money is there.
- **The wrong network was chosen.** An address starting with `0x` will never be on Tronscan: look on Etherscan or BscScan
  ([what can be recovered](/learn/usdt-sent-to-wrong-address-or-network/)).
- **It went to a look-alike address.** Compare it character by character with the one you were given.

## Someone shows you a transfer that is not there

A screenshot proves nothing. Ask for the TXID and open it yourself, by typing the address of Tronscan by hand: fake explorer
sites exist. Check the four fields above, and most of all that the recipient is your address and that the transfer is
confirmed. Until then, do not hand over the goods or the cash.

*How we measured: finality is the gap between the newest block and the newest irreversible one, read 12 times on 24 December
2026. Failures: 24 `OUT_OF_ENERGY` and 14 `REVERT` in 240 blocks of 22–24 December.*
