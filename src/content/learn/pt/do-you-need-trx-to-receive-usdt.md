---
title: "Precisa de TRX para receber USDT TRC-20? Não, mas vai precisar para enviar"
description: "Receber USDT na TRON é grátis e não exige TRX, mesmo num endereço novo. O que você precisa antes de poder enviá-lo adiante, e como baratear para quem paga."
updated: 2026-12-24
publish: 2027-02-15
tags: ["fees", "basics"]
section: send
order: 9
figure:
  title: "USDT TRC-20: receber e enviar"
  lines:
    - { l: "receber USDT, 0 TRX na carteira", r: "funciona", tone: "ok" }
    - { l: "receber num endereço novo", r: "funciona", tone: "ok" }
    - { l: "quem paga a taxa", r: "o remetente" }
    - { l: "enviar adiante de um endereço novo", r: "ative-o antes", tone: "bad" }
    - { l: "enviar adiante sem TRX", r: "energia de outra carteira", tone: "accent" }
---

**A resposta curta:** não. Receber USDT TRC-20 não custa nada e não exige TRX. O remetente paga a taxa inteira. TRX, ou
energia, só é preciso quando **você** quer enviar os USDT para outro lugar.

## O que acontece quando o USDT chega

O seu saldo de USDT é uma linha dentro do contrato do USDT, ao lado do seu endereço. A transferência do remetente altera
essa linha e paga por isso. A sua carteira não faz nada, e nem precisa estar on-line.

Isso funciona para um endereço que ninguém nunca usou. Em 12 blocos que lemos em 14 de dezembro de 2026, 291
transferências pagaram USDT para um saldo zerado, e 42 desses endereços continuavam sem ativação na rede depois disso. O
USDT estava lá do mesmo jeito.

## Antes de poder enviá-lo adiante

| o que você precisa | por quê | como conseguir |
| --- | --- | --- |
| um endereço **ativado** | a rede não conhece um endereço que nunca recebeu TRX | qualquer TRX enviado a ele; o remetente paga 1,1 TRX pela ativação |
| **energia**, ou 6,43 TRX para queimar | o contrato do USDT precisa rodar; 13,03 TRX se o seu destinatário não tem USDT | [alugue por 2,5 TRX](/pt/rent-tron-energy/) ou queime |
| **largura de banda** 345 | o tamanho da transação | grátis uma vez por dia, ou 0,345 TRX |

Então, antes de pedir USDT numa carteira nova, peça também alguns TRX, ou saque-os de uma corretora:
[como conseguir TRX para as taxas](/pt/learn/how-to-get-trx-for-fees/). Cerca de 3 TRX bastam se você alugar energia.

**O USDT já está lá e o TRX não?** Ainda dá para tirá-lo. Se o endereço já recebeu TRX alguma vez, a energia pode ser
[comprada para ele a partir de qualquer outra carteira](/pt/buy-tron-energy/), e a transferência então não queima nada:
[três formas de enviar USDT sem TRX](/pt/learn/send-usdt-without-trx/).

## Deixe mais barato para quem paga você

A taxa do remetente depende do **seu** saldo. Se você tem algum USDT, a transferência precisa de 64.285 de energia; se
tem zero, de 130.285. Queimado em TRX, é 6,43 contra 13,03.

Se você recebe pagamentos com frequência, **deixe um pouco de USDT no endereço**. Até 0,01 USDT o mantém no preço menor.
Uma em cada cinco transferências que lemos em dezembro foi para um saldo vazio e custou o dobro ao remetente.

## Confira isto antes de passar o endereço

- **A rede é a TRON (TRC20)**, e o endereço começa com `T`. Se quem paga enviar por outra rede, o USDT não vai estar lá
  ([e então?](/pt/learn/usdt-sent-to-wrong-address-or-network/)).
- **É o endereço da sua própria carteira ou o seu endereço de depósito na corretora.** Uma corretora pode ter um depósito
  mínimo, por exemplo 1 USDT na KuCoin e na HTX.
- **Você copiou, não digitou**, e quem paga conferiu o endereço inteiro.
- **USDT TRC-20 não precisa de memo nem de tag.**

## Se alguém diz que você precisa pagar para receber

"Envie 50 TRX para desbloquear o seu USDT que está chegando", "pague a taxa de ativação para liberar a transferência",
"a sua carteira precisa ter 100 USDT para receber". Tudo isso é golpe. A rede nunca pede nada ao destinatário. Peça o
hash da transação e [consulte-o no Tronscan](/pt/learn/check-usdt-trc20-transaction-tronscan/): se não estiver lá,
ninguém enviou nada.

*Como medimos: a ativação, a partir de 12 blocos de 14 de dezembro de 2026, com as contas lidas minutos depois; a
energia por transferência, a partir de 19.661 transferências de USDT de 22 a 24 de dezembro, 20% delas para um saldo
zerado.*
