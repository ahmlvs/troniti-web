---
title: "Como sacar USDT de uma corretora para a sua própria carteira (TRC-20)"
description: "Seis passos para levar USDT da Binance, Bybit, OKX ou outra corretora para a sua carteira TRON: a rede, o endereço, a taxa e o que sacar junto."
updated: 2026-12-24
publish: 2027-02-22
tags: ["basics", "fees"]
section: move
order: 3
figure:
  title: "da corretora para a sua carteira"
  lines:
    - { l: "rede", r: "a do endereço da sua carteira" }
    - { l: "endereço TRC-20", r: "começa com T, 34 caracteres" }
    - { l: "taxa da corretora na TRC-20", r: "1–2 USDT, qualquer valor" }
    - { l: "primeiro saque", r: "um teste pequeno", tone: "ok" }
    - { l: "leve junto", r: "cerca de 10 TRX para depois", tone: "accent" }
---

**A resposta curta:** na carteira, copie o seu endereço de USDT na TRON (ele começa com `T`). Na corretora, toque em
Sacar, escolha USDT, a rede **TRC20**, cole o endereço, envie um teste pequeno e depois o resto. A corretora fica com 1 a
2 USDT. A sua carteira não precisa de TRX para receber, mas vai precisar para enviar depois, então saque um pouco de TRX
também.

## Antes de começar

- **Uma carteira que suporte a TRON**: TronLink, Trust Wallet, Ledger e muitas outras. Anote a frase de recuperação no
  papel. Quem tem a frase tem os USDT.
- **A corretora pode bloquear você por um tempo.** Depois de uma senha nova, de um aparelho novo ou de um primeiro
  depósito com cartão, os saques costumam ficar bloqueados por um dia ou mais. Confira isso antes de precisar do dinheiro.

## Passo a passo

1. **Copie o seu endereço na carteira.** Abra o USDT com a marca TRC20, toque em Receber, copie. Ele começa com `T` e tem
   34 caracteres.
2. **Na corretora, abra Sacar e escolha USDT.** Em muitas, você escolhe a rede em seguida. Escolha **TRON (TRC20)**. Tem
   que ser a rede do seu endereço: `T…` é TRON, `0x…` é Ethereum, BNB Smart Chain e outras parecidas.
3. **Cole o endereço e compare-o inteiro** com a carteira, não só os primeiros e os últimos caracteres. TRC-20 não precisa
   de memo.
4. **Veja a taxa e o mínimo.** A taxa é fixa: 2 USDT na Binance e na OKX, 1,3 na Bybit, 1,2 na MEXC e na HTX em dezembro
   de 2026 ([tabela completa](/pt/learn/usdt-withdrawal-fees-exchanges/)). Em geral ela sai do valor que chega.
5. **Envie primeiro o menor valor permitido.** Quando ele estiver na carteira, envie o resto. O teste custa uma segunda
   taxa. Em 1.000 USDT é um seguro barato; em 30 USDT, não vale a pena.
6. **Confirme** com o código do celular ou do e-mail e espere. A rede leva
   [cerca de um minuto](/pt/learn/how-long-does-usdt-trc20-transfer-take/); a verificação da própria corretora pode
   demorar mais.

## Leve algum TRX junto

Este é o passo que as pessoas esquecem. O USDT chega numa carteira vazia sem problema nenhum, mas depois não consegue sair,
porque enviar custa energia ou TRX. Saque **cerca de 10 TRX** no mesmo dia, pela rede TRON. A taxa é de 1 a 3 TRX, e o
mínimo da Binance é de 20 TRX ([taxas por corretora](/pt/learn/how-to-get-trx-for-fees/)).

Isso também ativa um endereço novo. Com 3 TRX você pode depois [alugar energia](/pt/rent-tron-energy/) e enviar USDT por
2,5 TRX em vez de queimar 6,43.

## TRC-20 ou outra rede?

A TRC-20 não é mais o jeito mais barato de sair de uma corretora. Se o USDT vai ficar na sua própria carteira e ela
suporta, a BNB Smart Chain ou a TON muitas vezes custam menos de 0,3 USDT. Escolha a TRC-20 quando:

- as pessoas a quem você paga pedem TRC-20;
- você vai mover o USDT para um lugar que só aceita TRC-20;
- você não quer manter BNB ou ETH para a próxima taxa.

Todos os números estão em [a rede mais barata para enviar USDT](/pt/learn/cheapest-network-to-send-usdt/).

## Se não chegar

1. Veja o saque no histórico da corretora. **Sem TXID** significa que ele não foi enviado: espere ou escreva para o
   suporte.
2. Há um TXID: [consulte-o no Tronscan](/pt/learn/check-usdt-trc20-transaction-tronscan/). Se diz success e o endereço é
   seu, o USDT está lá, e a carteira é que não o mostra. Adicione o token USDT (TRC20).
3. Você escolheu outra rede. Se o endereço é seu, o USDT costuma estar seguro:
   [o que fazer](/pt/learn/usdt-sent-to-wrong-address-or-network/).

*Fontes: taxas e mínimos de saque dos dados públicos das próprias corretoras, 24 de dezembro de 2026; para Bybit, OKX e
MEXC, de uma comparação conferida de 1 a 3 de dezembro. Eles mudam sem aviso, então confie na tela de saque.*
