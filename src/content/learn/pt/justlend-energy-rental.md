---
title: "Aluguel de energia na JustLend: como funciona e quanto custa de verdade"
description: "A JustLend aluga energia TRON por dia a uma taxa flutuante, hoje 19,2% ao ano. O aluguel, o depósito, o custo das chamadas e quando vale a pena."
updated: 2026-12-24
publish: 2027-02-01
tags: ["energy", "markets"]
section: energy
order: 5
figure:
  title: "65.000 de energia na JustLend, 24 de dezembro de 2026"
  lines:
    - { l: "uma hora, toda usada", r: "cerca de 2,8 TRX" }
    - { l: "um dia", r: "6,1 TRX" }
    - { l: "30 dias, uma transferência por dia", r: "108 TRX = 3,6 cada" }
    - { l: "a reserva que você recebe de volta", r: "20 TRX ou mais" }
    - { l: "duas chamadas ao contrato", r: "a partir de 1,4 TRX a mais", tone: "bad" }
    - { l: "aluguel na troniti, uma hora", r: "2,5 TRX", tone: "accent" }
---

**A resposta curta:** a JustLend aluga a energia do seu grande pool de TRX a uma taxa que flutua. Em 24 de dezembro de
2026 ela estava em **19,2% ao ano** sobre o TRX por trás da energia. Faz sentido se você usa energia **todo dia, por
semanas**, ou precisa de muita. Para uma transferência de USDT, custa mais que um aluguel comum por hora, porque você
também paga duas chamadas ao contrato e deixa uma reserva bloqueada.

## Como funciona

Você não está comprando unidades de energia. Você aluga um stake: a JustLend delega uma quantidade do seu TRX em staking
ao seu endereço, e esse stake gera energia que se recompõe em 24 horas. Hoje um TRX em staking gera cerca de 9,74 de
energia por dia, então 65.000 de energia exigem **6.674 TRX** de stake. Você nunca é dono desse TRX nem o tem na
carteira. Você paga aluguel sobre ele.

O pagamento que você envia tem três partes:

- **O aluguel**, cobrado por segundo à taxa atual. A taxa é a maior entre uma ao vivo e uma suavizada, e ela acompanha a
  demanda. Nas últimas quatro semanas a vimos entre 13,8% e 26,5% ao ano.
- **Um dia extra de aluguel**, retido porque a energia usada leva um dia para se recompor.
- **Uma reserva de pelo menos 20 TRX.** Ela volta quando você mesmo encerra o aluguel.

Então cerca de **24 TRX saem da sua carteira** para alugar 65.000 de energia por uma hora, e a maior parte volta quando
você fecha o pedido.

## Quanto custa no fim

| 65.000 de energia por | aluguel a 19,2% | por transferência de USDT, uma por dia |
| --- | --- | --- |
| 1 hora, toda usada | 2,8 TRX | 2,8 TRX |
| 1 dia | 6,1 TRX | 6,1 TRX |
| 3 dias | 13,2 TRX | 4,4 TRX |
| 30 dias | 108 TRX | 3,6 TRX |

O último dia de energia que você usou é cobrado até ela se recompor, e é por isso que um único dia parece caro.

**Depois vêm as chamadas.** Alugar é uma chamada ao contrato, e encerrar o aluguel também: cerca de 69.300 e 74.100 de
energia. O contrato da JustLend paga até 90% disso com a sua própria energia, quando tem. Nos 13 aluguéis que lemos, a
parte do próprio usuário foi de 6.900 a 65.000 de energia. Se você não tem energia, isso dá **de 0,7 a cerca de 6,5 TRX
por chamada**, duas vezes.

## Compare com as alternativas

Uma transferência de USDT para um destinatário que tem USDT:

| forma | TRX |
| --- | --- |
| queimar TRX | 6,43 |
| JustLend por uma hora, com as duas chamadas | 4,2 ou mais |
| [Alugar energia TRON](/pt/rent-tron-energy/), uma hora | 2,5 |
| o provedor mais barato, média de quatro semanas | 1,49 |

Uma transferência **todo dia** durante um mês fica mais perto. A 19,2%, a JustLend custa 3,6 TRX por transferência,
ainda mais que o aluguel por hora. Ela ganha quando a taxa cai: abaixo de cerca de 13% ao ano, uma transferência diária
custa menos de 2,5 TRX. No piso de 8%, onde a taxa base está desde setembro de 2025, seriam 1,5 TRX. Então olhe a taxa
primeiro. Nós a registramos a cada hora, ao lado de outros seis provedores ([os preços agora](/pt/tron-energy-price/)).

## Quando a JustLend é a escolha certa

- Você usa uma quantidade estável de energia todo dia, por semanas, e a taxa está baixa.
- Você precisa de milhões de unidades de uma vez: o pool é o maior da TRON, e 1,45 bilhão de TRX dele está alugado agora.
- Você prefere um contrato, e não uma empresa, do outro lado.

E quando não é: uma transferência agora, uma carteira com menos de 30 TRX, ou um endereço de que ninguém vai cuidar.

## Como alugar, e como não perder a reserva

1. Abra a JustLend DAO, conecte a carteira e escolha Energy Rental. Digite o endereço à mão: sites de aluguel são imitados
   com frequência.
2. Informe o destinatário (o seu ou outra carteira ativada, não um contrato), a quantidade e o prazo, até 30 dias.
3. Confira a taxa, o pagamento antecipado e a parte reembolsável. Depois assine.
4. **Encerre você mesmo o aluguel quando terminar.** O aluguel corre até você devolver a energia, não até você parar de
   usá-la.
5. **Não deixe o depósito acabar.** Quando ele não cobre mais o aluguel, qualquer pessoa pode fechar o pedido e ficar com
   a reserva.

*Como medimos: a taxa e as tarifas são lidas no contrato de aluguel da JustLend, de hora em hora desde 27 de novembro e
em 24 de dezembro de 2026; a fórmula vem da documentação para desenvolvedores. Chamadas: 13 aluguéis e 6 devoluções em
240 blocos de 22 a 24 de dezembro, mais duas devoluções que falharam.*
