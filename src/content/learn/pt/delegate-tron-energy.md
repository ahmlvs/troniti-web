---
title: "Como delegar energia TRON a outra carteira, e como pegá-la de volta"
description: "O TRX em staking pode emprestar a sua energia a qualquer endereço ativado. Como fazer no Tronscan, quanto TRX delegar, o que é um bloqueio e o que você arrisca."
updated: 2026-12-24
publish: 2027-03-29
tags: ["energy", "staking"]
section: energy
order: 6
figure:
  title: "delegar energia, 24 de dezembro de 2026"
  lines:
    - { l: "para uma transferência de USDT por dia", r: "6.601 TRX do seu stake" }
    - { l: "o seu TRX", r: "continua em staking na sua carteira", tone: "ok" }
    - { l: "quem recebe pode mover o seu TRX", r: "não", tone: "ok" }
    - { l: "sem bloqueio", r: "pegue de volta quando quiser", tone: "ok" }
    - { l: "com bloqueio", r: "3 dias por padrão, até 30", tone: "bad" }
    - { l: "taxa", r: "281 de largura de banda, em geral grátis", tone: "accent" }
---

**A resposta curta:** se você tem TRX em staking para energia, pode emprestar essa energia a outro endereço numa única
transação. O TRX continua na sua carteira e segue rendendo as recompensas de votação. Quem recebe ganha só a energia e nunca
pode mover as suas moedas. Sem bloqueio, você pode pegar a energia de volta a qualquer momento.

## O que você precisa

- **TRX em staking para energia** no Stake 2.0. Stake para largura de banda não gera energia, e stakes antigos do Stake 1.0
  não podem ser usados.
- **Um destinatário ativado.** O endereço precisa ter recebido TRX pelo menos uma vez. Não pode ser um contrato nem o seu
  próprio endereço.
- **Energia livre.** O que você acabou de usar só fica disponível quando se recompõe, em até 24 horas.

## Quanto delegar

Você escolhe uma quantidade de **TRX**, não de energia. Em 24 de dezembro de 2026, um TRX carregava 9,74 de energia por dia:

| o destinatário deve ter | delegue |
| --- | --- |
| 65.000 de energia (uma transferência para quem tem USDT) | 6.674 TRX |
| 131.000 de energia (para um endereço sem USDT) | 13.452 TRX |
| 500.000 de energia | 51.342 TRX |

A energia se recompõe a cada 24 horas enquanto a delegação durar. A proporção muda um pouco todo dia, então some um ou dois
por cento.

## Passo a passo no Tronscan

1. Abra o [Tronscan](https://tronscan.org) e conecte a sua carteira. Digite o endereço à mão.
2. Na sua conta, abra Resources, a parte do Stake 2.0, e encontre a sua energia.
3. Escolha delegar a outros. Informe o endereço do destinatário e a quantidade.
4. **Olhe a chave do bloqueio.** Com ela ligada, você não pode pegar a energia de volta até o prazo acabar: 3 dias, se você
   não definir outro. Se você empresta para a sua própria carteira, deixe desligada.
5. Assine. Em poucos segundos o destinatário vê a energia.

Na TronLink, o mesmo fica na seção de staking. A transação usa cerca de 281 de largura de banda, normalmente coberta pelos
600 grátis.

## Como pegar de volta

No mesmo lugar, toque em Reclaim (ou Undelegate) e escolha o destinatário. Há um detalhe: **se o destinatário acabou de usar
a energia, ela volta vazia para você** e se recompõe ao longo de 24 horas, como se você mesmo a tivesse usado.

O empréstimo não termina sozinho. Quando um bloqueio acaba, a delegação continua até você recuperá-la. Se você esquecer, o
destinatário continua usando a sua energia.

## Antes de delegar a outra pessoa

- **Ela não pode tocar no seu TRX.** A delegação não dá nenhuma assinatura nem permissão.
- **Ela pode ficar com a sua energia até o fim do bloqueio.** Use bloqueio só quando você recebe por isso.
- **Você não pode fazer o unstake dessa parte** até pegar a energia de volta, e depois disso começam os
  [14 dias](/pt/learn/unstake-trx/).
- **"Me manda a energia primeiro, eu pago depois"** é um pedido de um desconhecido. Você não tem como cobrar o pagamento.
- Se alguém pede uma **assinatura ou uma permissão** "para receber energia", pare: quem recebe não precisa fazer nada.

## Emprestar, ou ganhar com ela

Delegar para a sua segunda carteira economiza as taxas dela. A energia que você nunca usa pode ser **alugada**: compradores
pagam por ela nos mercados, cerca de 8,7% ao ano sobre o stake, já descontada a parte dos mercados
([quanto rende](/pt/learn/how-much-does-tron-energy-rental-pay/), [como fazer à mão](/pt/learn/how-to-rent-out-tron-energy/)).
O [TRON Staking](/pt/tron-staking/) faz o empréstimo, a devolução e a votação por você, de graça, e com uma permissão que não
pode mover o seu TRX.

E se uma carteira só precisa de energia hoje, é mais simples [comprá-la para esse endereço](/pt/buy-tron-energy/) do que
fazer staking.

*Como medimos: a energia por TRX e os limites da rede, lidos on-chain em 24 de dezembro de 2026. O tamanho da transação é a
mediana de 17.047 delegações em blocos de 22 a 24 de dezembro. As regras vêm da documentação da TRON sobre delegação.*
