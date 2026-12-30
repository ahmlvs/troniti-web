---
title: "Endereço USDT TRC-20: como ele é, onde achar o seu e o que conferir"
description: "Um endereço USDT TRC-20 começa com T e tem 34 caracteres. Como achar o seu, distingui-lo de outras redes e evitar endereços parecidos no seu histórico."
updated: 2026-12-24
publish: 2027-03-01
tags: ["safety", "basics"]
section: safety
order: 3
figure:
  title: "um endereço USDT TRC-20"
  lines:
    - { l: "primeiro caractere", r: "T" }
    - { l: "tamanho", r: "34 caracteres" }
    - { l: "o mesmo endereço para TRX e outros TRC-20", r: "sim", tone: "ok" }
    - { l: "memo ou tag", r: "não precisa", tone: "ok" }
    - { l: "0x… em vez de T…", r: "outra rede", tone: "bad" }
    - { l: "transferências minúsculas de imitações", r: "nunca copie do histórico", tone: "accent" }
---

**A resposta curta:** um endereço USDT TRC-20 é um endereço TRON comum. Ele **começa com um T maiúsculo e tem 34
caracteres**, letras e números. Um único endereço guarda o seu TRX, o seu USDT e todos os outros tokens da TRON. Se o
endereço começa com `0x`, `UQ`, `EQ` ou `bc1`, ele é de outra rede.

## Como reconhecê-lo

| o endereço começa com | rede | dá para enviar USDT TRC-20 para lá |
| --- | --- | --- |
| `T`, 34 caracteres | TRON | sim |
| `0x`, 42 caracteres | Ethereum, BNB Smart Chain, Polygon e outras | não |
| `UQ` ou `EQ` | TON | não |
| `1`, `3`, `bc1` | Bitcoin | não |
| 32–44 caracteres, sem início fixo | Solana | não |

Maiúsculas e minúsculas fazem diferença. Os caracteres `0`, `O`, `I` e `l` nunca são usados num endereço TRON, porque
são fáceis de confundir. Os últimos caracteres são um dígito verificador, então, se você digitar uma letra errada, a
carteira recusa o endereço em vez de mandar o dinheiro para um estranho.

## Onde encontrar o seu

- **Numa carteira:** abra o USDT com a marca TRC20 (ou TRON) e toque em Receber. TronLink, Trust Wallet e Ledger mostram o
  mesmo endereço `T…` para o TRX.
- **Numa corretora:** Depositar, USDT, rede TRC20. Esse é o endereço da corretora para a sua conta. Confira-o toda vez,
  porque as corretoras os trocam.

Precisa de TRX para receber? [Não](/pt/learn/do-you-need-trx-to-receive-usdt/).

## Dois endereços que não são seus

**O contrato do USDT**, `TR7NHqjeKQxGTCi8q8ZY4pL8otSzgjLj6t`. É o endereço do próprio token. Você precisa dele para
adicionar o token a uma carteira ou para conferir se o USDT é verdadeiro. **Nunca envie USDT para ele.** Há quem envie:
em 24 de dezembro de 2026 havia **909.257 USDT** no próprio endereço do contrato, e ninguém tem a chave dele.

**Um endereço parecido no seu histórico.** Golpistas criam um endereço com os mesmos últimos caracteres de um que você usa
e lhe mandam uma transferência minúscula a partir dele. Eles esperam que, da próxima vez, você o copie do histórico.

Medimos quão comum isso é. Das 28.856 transferências de TRX em blocos de 22 a 24 de dezembro de 2026, **65% eram de
menos de 0,01 TRX**. Escolhemos 60 delas ao acaso, e em **27** o endereço do remetente terminava com os mesmos três
caracteres de alguém com quem o destinatário tinha acabado de negociar, em geral até dois minutos depois dessa
transferência. Por acaso, isso aconteceria uma vez em cerca de 195.000.

## Confira antes de enviar

1. **Pegue o endereço com o destinatário**, ou na sua agenda de endereços, nunca na lista de transferências passadas.
2. **Compare-o inteiro, ou pelo menos os seis primeiros e os seis últimos caracteres.** As imitações coincidem no fim, e
   algumas no começo também.
3. **Compare depois de colar**, não antes: alguns vírus trocam o endereço na área de transferência.
4. **Envie primeiro um valor pequeno** se a quantia importa, e pergunte se chegou.
5. Para o endereço de um desconhecido, [verifique se a Tether o congelou](/pt/learn/usdt-blacklist-check-frozen-address/)
   e [o que mais dá para ver](/pt/learn/check-usdt-wallet-address/).

Uma transferência na TRON não pode ser desfeita. Se ela já foi para o lugar errado, leia
[o que ainda dá para fazer](/pt/learn/usdt-sent-to-wrong-address-or-network/).

*Como medimos: o saldo do próprio endereço do contrato do USDT, 24 de dezembro de 2026. Imitações: todas as
transferências de TRX em 240 blocos de 22 a 24 de dezembro; para 60 recebimentos aleatórios de menos de 0,01 TRX,
comparamos o remetente com as contrapartes de USDT e TRX mais recentes do destinatário.*
