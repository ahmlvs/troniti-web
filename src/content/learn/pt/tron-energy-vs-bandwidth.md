---
title: "Energia ou largura de banda na TRON: o que cada uma paga e do que você precisa"
description: "A energia paga a execução de um contrato, a largura de banda o tamanho da transação. O que TRX e USDT usam, o que é grátis e por que ainda assim há cobrança."
updated: 2026-12-24
publish: 2027-03-04
tags: ["energy", "basics"]
section: energy
order: 1
figure:
  title: "o que uma transação usa na TRON"
  lines:
    - { l: "enviar TRX", r: "cerca de 270 de banda, 0 de energia", tone: "ok" }
    - { l: "enviar USDT", r: "345 de banda + 64.285 de energia", tone: "bad" }
    - { l: "enviar USDT a um endereço vazio", r: "345 + 130.285", tone: "bad" }
    - { l: "grátis para toda carteira", r: "600 de banda por dia", tone: "ok" }
    - { l: "energia grátis", r: "nenhuma", tone: "accent" }
---

**A resposta curta:** a **largura de banda** paga o tamanho de uma transação, e toda transação na TRON precisa de alguma.
A **energia** paga a execução de um contrato inteligente, e só as chamadas a contratos precisam dela. Enviar TRX usa só
largura de banda. Enviar USDT usa as duas, porque o USDT é um contrato. Você ganha 600 de largura de banda grátis todo dia
e nenhuma energia grátis, e é por isso que o USDT custa TRX e enviar TRX sai quase de graça.

## Lado a lado

| | largura de banda | energia |
| --- | --- | --- |
| paga | os bytes de uma transação | o trabalho de um contrato inteligente |
| necessária para | toda transação | USDT, trocas, aprovações, qualquer contrato |
| grátis | 600 por dia por carteira ativada | nenhuma |
| preço quando acaba | 1.000 SUN cada (0,001 TRX) | 100 SUN cada (0,0001 TRX) |
| um TRX em staking gera | 1,62 por dia | 9,74 por dia |
| volta | aos poucos ao longo de 24 horas | aos poucos ao longo de 24 horas |
| pode ser alugada | sim, raramente é preciso | sim, é o que as pessoas alugam |

## O que as ações comuns usam

| ação | largura de banda | energia | queimado sem recursos |
| --- | --- | --- | --- |
| enviar TRX | 265–268 | 0 | 0,27 TRX |
| enviar USDT, o destinatário tem USDT | 345 | 64.285 | 6,77 TRX |
| enviar USDT, o destinatário não tem | 345 | 130.285 | 13,37 TRX |
| aprovar um contrato pela primeira vez | cerca de 345 | 99.764 | 10,3 TRX |
| emprestar energia a outra carteira | 281 | 0 | 0,28 TRX |

A primeira transação do dia costuma caber nos 600 grátis, então a largura de banda dela não custa nada. É por isso que você
vê 6,43 TRX na primeira transferência de USDT e 6,77 na segunda.

## A regra que surpreende: largura de banda é tudo ou nada

A largura de banda vem de dois lugares separados: o que você colocou em staking (ou recebeu emprestado) e os 600 grátis.
Uma transação tem que caber **inteira** num deles. Se você tem 200 em staking e 300 grátis, uma transação de 345 não cabe
em nenhum, e você queima 0,345 TRX por ela inteira.

**Com a energia é diferente.** A rede pega a energia que você tiver e queima TRX pela parte que falta. Com 40.000 de
energia, uma transferência de 64.285 queima 2,43 TRX em vez de 6,43.

Isso explica duas perguntas comuns:

- *"Tenho energia, então por que paguei 0,345 TRX?"* Foi a largura de banda. Os 600 grátis por dia cobrem uma
  transferência de USDT, não duas.
- *"Aluguei 65.000 de energia, então por que queimei TRX?"* O destinatário não tinha USDT, e a transferência precisou de
  130.285.

## De qual você precisa?

- **Você só envia TRX:** de nenhuma. A largura de banda grátis cobre duas transferências por dia.
- **Você envia USDT:** de energia. Ela é 95% do custo. [Alugue 65.500 por 2,5 TRX](/pt/rent-tron-energy/) e deixe 0,5 TRX
  para a largura de banda.
- **Você envia USDT muitas vezes por dia:** de energia, e depois de largura de banda também: 0,345 TRX por transferência
  vai somando. O [staking](/pt/learn/tron-energy-per-trx-staked/) para largura de banda começa a compensar.
- **Você faz staking de TRX para ganhar:** de energia. É lá que está a
  [demanda de aluguel](/pt/learn/how-much-does-tron-energy-rental-pay/).

## Como ver as suas

Carteiras como a TronLink mostram os dois números abaixo do saldo. No [Tronscan](https://tronscan.org), abra o seu endereço
e veja Resources: o que você tem agora e o máximo diário. "Energia 0" numa carteira nova é normal.
[Todas as formas de conseguir energia](/pt/learn/how-to-get-tron-energy/).

*Como medimos: tamanhos e energia das transações bem-sucedidas em 240 blocos de 22 a 24 de dezembro de 2026; os preços e
os tamanhos dos pools são parâmetros da rede em 24 de dezembro.*
