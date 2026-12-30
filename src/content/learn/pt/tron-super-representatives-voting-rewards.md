---
title: "Super representantes da TRON: em quem votar e quanto a votação paga"
description: "Votar num super representante da TRON paga cerca de 3,0–3,3% ao ano. Quanto cada um pagou em 24 de dezembro de 2026, e duas escolhas que não pagam nada."
updated: 2026-12-24
publish: 2027-02-08
tags: ["staking", "basics"]
section: earn
order: 9
figure:
  title: "recompensas de votação ao ano, 24 de dezembro de 2026"
  lines:
    - { l: "o melhor super representante", r: "3,33%", tone: "ok" }
    - { l: "o maior, posição 1", r: "3,14%" }
    - { l: "o menor entre os 27", r: "3,00%" }
    - { l: "um que fica com 100%", r: "0%", tone: "bad" }
    - { l: "em staking, mas sem voto", r: "0%", tone: "bad" }
    - { l: "com a energia alugada também", r: "cerca de 12%", tone: "accent" }
---

**A resposta curta:** se você faz staking de TRX e vota, ganha cerca de **3,3% ao ano** com quase qualquer bom super
representante. A diferença entre o melhor e o pior dos 27 é de apenas um terço de ponto percentual. O que custa dinheiro
de verdade é **não votar**, ou votar num candidato que fica com 100% da recompensa. Os dois pagam zero.

## O que faz um super representante

27 super representantes (SRs) se revezam na produção dos blocos da TRON. Quem tem TRX os elege: cada TRX em staking dá
um voto. Em troca, a rede paga os eleitores, bloco a bloco:

- **128 TRX por bloco** são divididos entre os 127 candidatos com mais votos, na proporção dos votos;
- **8 TRX por bloco** vão para o SR que o produziu. Só os 27 primeiros produzem blocos.

Cada candidato fica com uma parte, chamada **brokerage**, e o resto vai para os eleitores. A brokerage é pública e pode
mudar a qualquer momento.

## Quanto eles pagaram em 24 de dezembro de 2026

| super representante | posição | fica com | os eleitores ganham ao ano |
| --- | --- | --- | --- |
| okcoin.jp | 26 | 5% | 3,330% |
| metaversehome | 17 | 0% | 3,329% |
| tronspark.com | 18 | 2% | 3,329% |
| nansen.ai | 25 | 5% | 3,329% |
| Binance | 24 | 5% | 3,309% |
| OKX | 21 | 4% | 3,303% |
| p2p.org | 19 | 5% | 3,255% |
| Kraken | 27 | 10% | 3,215% |
| Poloniex | 1 | 0% | 3,138% |
| t.network | 2 | 5% | 3,000% |

São as recompensas por votar a partir da sua própria carteira, não as taxas dos produtos "Earn" dessas mesmas empresas.

**Por que o maior paga menos?** Cada SR produz mais ou menos o mesmo número de blocos. Os 8 TRX por bloco são divididos
entre os seus eleitores, então quanto mais votos um SR tem, menor a parte de cada eleitor. É assim que um SR que fica com
5% ainda pode pagar mais que um que não fica com nada.

Em 10.000 TRX, a diferença entre a primeira e a última linha é de 33 TRX por ano. Não votar custa 333.

## Duas escolhas que não pagam nada

- **Fez staking e esqueceu de votar.** O staking dá os votos, mas não os usa. Na TronLink e no Tronscan, votar é um passo
  separado.
- **Um candidato com brokerage de 100%.** O 28º colocado naquele dia ficava com tudo. Olhe a brokerage antes de confirmar.

## Como votar

1. Faça staking de TRX, para energia ou para largura de banda. Você recebe um voto por TRX em qualquer dos casos.
2. Na sua carteira ou no [Tronscan](https://tronscan.org), abra a lista de super representantes, escolha um e dê a ele
   todos os seus votos. Dá para dividir os votos, mas há pouco motivo para isso.
3. Os votos contam a partir do próximo ciclo de seis horas.
4. **Resgate a recompensa você mesmo.** Ela espera até você resgatar, e dá para resgatar uma vez a cada 24 horas.
5. Faça staking da recompensa e **vote de novo**. Um stake novo traz votos que só contam quando você vota, e cada voto novo
   substitui o anterior, então dê o número completo.

Votar não bloqueia o seu TRX além do stake, e um SR nunca tem acesso às suas moedas. Tirar parte do stake remove a mesma
parte dos votos ([como funciona o unstake](/pt/learn/unstake-trx/)).

## Com que frequência rever a escolha

Uma vez por mês basta. Confira três coisas: ele continua entre os 27 primeiros, a brokerage não subiu, e a taxa está perto
da melhor. Promessas de pagar aos eleitores um extra por fora da rede dependem só da promessa.

## A votação é a metade menor

O mesmo TRX em staking também gera energia, e a energia pode ser alugada. A votação rende cerca de 3,3% ao ano, e o
aluguel cerca de 8,7% a mais ([de onde vêm os números](/pt/learn/how-much-does-tron-energy-rental-pay/)). Fazer isso à
mão significa resgatar, fazer staking, votar e emprestar todo dia. O [TRON Staking](/pt/tron-staking/) da troniti faz
tudo isso a partir da sua própria carteira, de graça, e escolhe a cada dia o SR que paga melhor.

*Como medimos: posições, votos e brokerage lidos on-chain em 24 de dezembro de 2026, às 16:00 UTC. A taxa anual é a
recompensa por voto por dia vezes 365, sem juros compostos.*
