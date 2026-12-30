---
title: "Quanto tempo leva uma transferência de USDT TRC-20? Medido em 19.000 transferências"
description: "Uma transferência de USDT TRC-20 entra num bloco em cerca de 5 segundos e fica definitiva em um minuto. Por que a corretora pode demorar e quando se preocupar."
updated: 2026-12-24
publish: 2027-02-11
tags: ["basics"]
section: move
order: 4
figure:
  title: "quanto tempo o USDT leva na TRON"
  lines:
    - { l: "num bloco, o normal", r: "5 segundos", tone: "ok" }
    - { l: "num bloco em até um minuto", r: "92% das transferências", tone: "ok" }
    - { l: "definitiva, não pode ser desfeita", r: "cerca de 1 minuto a mais" }
    - { l: "depósito numa corretora", r: "1–3 confirmações, e as verificações dela" }
    - { l: "fora de um bloco depois de 5 minutos", r: "veja o TXID", tone: "accent" }
---

**A resposta curta:** de uma carteira para outra, uma transferência de USDT TRC-20 leva **cerca de 5 segundos** para
aparecer e **cerca de um minuto** para se tornar definitiva. Medimos isso em 19.479 transferências. Se há uma corretora
no meio, as verificações dela levam mais tempo que a rede.

## Para onde vai o tempo

| etapa | quanto tempo |
| --- | --- |
| você confirma, a transferência entra num bloco | 5 segundos, normalmente |
| a carteira do destinatário mostra | segundos, às vezes depois de atualizar |
| a rede a torna definitiva | 54–57 segundos depois do bloco |
| uma corretora credita um depósito | 1–3 confirmações, mais as verificações dela |
| uma corretora envia um saque | de um minuto a horas: é a fila dela, não a rede |

A TRON produz um bloco a cada 3 segundos. Das transferências que lemos, **74% entraram num bloco em até 10 segundos, 92%
em até um minuto e 99,6% em até três minutos**. Boa parte da cauda lenta são pessoas: o relógio começa quando a carteira
prepara a transferência, antes de você confirmá-la.

Pagar uma taxa maior não deixa mais rápido. A TRON não tem taxa para "acelerar", diferente do Bitcoin ou da Ethereum. A
taxa decide apenas [se você queima TRX ou usa energia](/pt/learn/usdt-trc20-transfer-fee/).

## Por que na TRON não existe "travada por horas"

Toda transação da TRON tem um prazo de validade. Se não entrar num bloco até lá, não entra nunca mais. Para metade das
transferências de USDT que lemos, essa janela era de dois minutos ou menos; para um terço, de um minuto.

Então uma transferência logo vira uma de duas coisas: **num bloco, ou descartada**. Se foi descartada, o USDT nunca saiu.
É por isso que "pendente" por uma hora costuma significar que a transferência nunca foi enviada, ou que você está olhando
a fila de uma corretora.

## Depósitos numa corretora

A corretora espera um número de blocos antes de creditar. Em dezembro de 2026, os números publicados para USDT eram:

| corretora | TRC-20 | ERC-20 |
| --- | --- | --- |
| Binance | 1 | 6 |
| HTX | 1 | 64 |
| Bitget | 3 | 12 |
| KuCoin | 3 | 64 |

Na TRON, três blocos são nove segundos. Depois a corretora verifica o remetente, e um primeiro depósito ou um depósito
grande pode ficar retido para uma pessoa olhar. Abaixo do depósito mínimo da corretora, ele pode nem ser creditado.

## Quando se preocupar, e o que fazer

1. **5 minutos e nada.** Encontre o TXID na carteira ou na corretora e
   [consulte-o no Tronscan](/pt/learn/check-usdt-trc20-transaction-tronscan/).
2. **Sem TXID.** Ela não foi enviada. Numa corretora, veja o status: "processando" ou "em análise" é a fila dela. Escreva
   para o suporte se durar mais que algumas horas.
3. **O TXID diz Failed.** O USDT continua seu. O motivo mais comum é
   [energia ou TRX de menos](/pt/learn/tron-out-of-energy-error/).
4. **Success, mas nada chegou.** Compare o endereço do destinatário e o token. Numa corretora, espere 30 minutos e depois
   mande o TXID para o suporte.
5. **Não envie uma segunda vez** até saber o que aconteceu com a primeira.

## Como evitar atrasos

- Tenha a energia ou o TRX prontos antes de enviar: [quanto você precisa](/pt/learn/how-much-trx-to-send-usdt/).
- Numa corretora, escolha a rede antes de colar o endereço, e adicione o endereço à lista de confiáveis com antecedência:
  endereços novos podem ficar retidos por um dia.
- Para um pagamento com prazo, envie um teste pequeno na véspera.

*Como medimos: 19.479 transferências de USDT em 240 blocos de 22 a 24 de dezembro de 2026, do horário gravado em cada
transação até o seu bloco. A mediana é de 4,8 segundos, e 90% ficam abaixo de 48 segundos. A finalidade foi lida 12
vezes. As confirmações vêm dos dados públicos das corretoras em 24 de dezembro.*
