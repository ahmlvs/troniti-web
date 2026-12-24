---
title: "Sent USDT to the wrong address or network? What can be recovered"
description: "A TRON transfer cannot be cancelled, but the USDT is not always lost. Six cases: wrong network, your own address, an exchange, a stranger, the token contract."
updated: 2026-12-24
publish: 2027-03-08
tags: ["errors", "safety"]
section: safety
order: 4
figure:
  title: "USDT went to the wrong place"
  lines:
    - { l: "your own address, another network", r: "usually yours again", tone: "ok" }
    - { l: "an exchange, wrong network or token", r: "often, for a fee" }
    - { l: "a stranger's address", r: "only if they return it", tone: "bad" }
    - { l: "the USDT contract itself", r: "almost never", tone: "bad" }
    - { l: "\"recovery services\"", r: "never pay in advance", tone: "accent" }
---

**The short answer:** nobody can cancel a transfer on TRON, not even Tronscan or your wallet. What matters is **who has the key to the address** the USDT went to. If it is you, the money is there, only on another network. If it is an exchange, its support can often return it for a fee. If it is a stranger, only they
can.

First, open the transfer in the explorer and look: [is it successful at all](/learn/check-usdt-trc20-transaction-tronscan/), to which address it went, and on which network. A failed transfer moved nothing.

## Case 1. Your own wallet, the wrong network

*You withdrew over BNB Smart Chain and expected TRON.* The exchange would have asked for a `0x…` address, so you probably pasted one from your own wallet. The USDT is there: open the same wallet, switch to that network and add the USDT token. To move it, you need a little of that network's coin: BNB, ETH or
another.

The addresses `0x…` on Ethereum, BNB Smart Chain, Polygon, Arbitrum and similar networks share one key, so any of them will do. A `T…` address is made from the same recovery phrase but in its own way: look for the USDT under the network you actually chose.

## Case 2. An exchange deposit address, the wrong network or token

The exchange holds the key, so it is a matter of its rules and its price. Look for "deposit not credited" or "recovery" in its help centre, and have the TXID ready. For example, KuCoin's table says 80 USDT for a token it does not list on a supported network, and 200–500 USDT for an unsupported one. None of them promises
success.

If the amount is smaller than the fee, there is no point.

## Case 3. An exchange deposit below the minimum

Some exchanges add up small deposits until the minimum is reached, some do not credit them at all. Read the exchange's deposit rules before you send more. In December 2026 the minimum was 1 USDT on KuCoin and HTX and 0.01 on Binance and Bitget.

## Case 4. A stranger's address

Only the owner of that address can send the USDT back.

- If you know who it is, write to them with the TXID.
- If it is an address from your history that only looks like the right one, it belongs to a scammer
  ([how the trick works](/learn/usdt-trc20-address/)). Go to the police quickly, with the TXID, and send the same to Tether and to the exchange where the money goes next. Tether can freeze USDT, usually at the request of the police: on TRON it froze 419 addresses in the last month alone.

A random typo is almost impossible: a TRON address carries a check sum, and the wallet refuses a mistyped one.

## Case 5. The USDT contract or another contract

People copy `TR7NHq…jLj6t`, the address of the token, instead of the recipient's. On 24 December 2026 there were 909,257 USDT on it. Nobody holds a key to that address. Tether says that it may help with recovery "in certain limited cases and in its sole discretion", for a fee. For a large sum, write to them through
tether.to. For a small one, count it as lost.

## Case 6. An address that has never been used

Nothing is wrong. USDT can be received on an address that is not activated. If it is yours, [send a little TRX to it](/learn/do-you-need-trx-to-receive-usdt/), and it will work.

## Beware of "recovery services"

After such a mistake, people who promise to "reverse the transaction" find you quickly: in comments, in chats, in private messages. They cannot. They want an advance payment, your recovery phrase or your signature. The only ones who can really return the money are the owner of the address, the exchange and, rarely, Tether.

## So that it does not happen again

1. The network and the address match: `T…` means TRON, `0x…` does not.
2. Compare the whole address after you paste it.
3. For a new recipient, [send a small amount first](/learn/withdraw-usdt-from-exchange-to-wallet/).

*Sources: KuCoin's recovery fee table (updated 16 December 2025) and Tether's fee page, read on 24 December 2026; deposit minimums from the exchanges' public data; the contract's balance and the number of freezes, from the chain.*
