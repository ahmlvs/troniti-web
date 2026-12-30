---
title: "Como funciona o aluguel de energia TRON e por que o staking rende ~12%"
description: "Cada transferência de USDT na TRON queima energia. O staking a produz todo dia, a ociosa expira e outros pagam TRX por ela. Mecânica, mercado e contas."
updated: 2026-12-01
tags: ["energy", "basics"]
order: 2
figure:
  title: "energia → renda"
  lines:
    - { l: "transferência de USDT", r: "queima energia" }
    - { l: "seus TRX em staking", r: "geram energia · todo dia" }
    - { l: "parada", r: "expira ✗", tone: "bad" }
    - { l: "alugada", r: "TRX na sua carteira ✓", tone: "ok" }
    - { l: "a taxa, líquida", r: "~8,7%/ano", tone: "accent" }
---

*Procura energia para a sua própria transferência de USDT? Este artigo é sobre ganhar com TRX em
staking. Para conseguir energia, [alugue energia TRON](/pt/rent-tron-energy/) — 2,5 TRX por uma
transferência, em cerca de 15 segundos — ou veja [os preços de energia de
hoje](/pt/tron-energy-price/) em cada provedor.*

Se você tem TRX em staking, produz um recurso todos os dias. A maioria dos detentores deixa esse
recurso expirar sem uso — mais ou menos como ter um apartamento e mantê-lo vazio.

Este é o mecanismo por trás da maior parte do rendimento na TRON, explicado desde a base.

## A energia move o tráfego mais intenso da TRON

A TRON liquida mais USDT do que qualquer outra blockchain. Cada transferência de USDT é uma chamada
a um contrato inteligente, e as chamadas a contratos inteligentes consomem **energia** — um dos dois
recursos renováveis da TRON (o outro, a largura de banda, paga as transações simples).

Uma única transferência de USDT queima cerca de 65.000–130.000 de energia, dependendo de o endereço
que recebe ter algum USDT naquele momento. Quem não tem energia paga mesmo assim — queimando TRX a um preço
muito pior. Para uma empresa que faz centenas de transferências por dia, essa diferença é uma linha
real no orçamento.

Então existe uma demanda constante e estrutural por energia — de exchanges, processadores de
pagamento, comerciantes, bots. Não é especulação: é custo operacional.

## De onde vem a energia

Com o [Stake 2.0](/pt/learn/tron-stake-2-0-explained/), fazer staking de TRX dá duas coisas ao mesmo
tempo:

- **Votos** — você apoia um validador (um super representante), e a rede paga recompensas de votação
  por isso, em torno de 3–4% ao ano.
- **Uma cota de recurso** — você escolhe energia ou largura de banda. A sua parte do total de TRX em
  staking define quanto se regenera para você a cada 24 horas.

O porém — e é justamente o ponto: **a energia ociosa expira**. Ela se regenera todo dia, usada ou
não; nada acumula, nada passa para o dia seguinte. Energia sem uso é rendimento que você já pagou
(ao fazer staking) e depois jogou fora.

## O mercado de aluguel

A TRON tem uma operação nativa para emprestar o seu recurso: `DelegateResource`. Ela entrega o *uso*
da sua energia — nunca os TRX em si — a outro endereço por um prazo fixo. O protocolo limita
qualquer bloqueio de delegação a 30 dias; quando o prazo termina, a energia volta sozinha.

Os mercados (TronSave, TronEnergize, TEM e outros) ficam entre os detentores e os compradores: um
comprador publica uma ordem e paga em TRX, o mercado a casa com a energia disponível, a delegação é
assinada on-chain e o pagamento cai **direto na carteira do detentor**.

Duas propriedades que merecem atenção:

- **Delegar não é transferir.** Seu stake continua em staking, na sua carteira, e continua votando.
  Quem aluga pode gastar a energia — nada mais.
- **A renda são as taxas operacionais de outras pessoas.** Ninguém imprime token, ninguém junta
  depósitos num pool. Por isso esse rendimento não tem o problema de sempre: “de onde vem isso,
  afinal?”.

## As contas

Os preços flutuam com a oferta e a demanda, então trate isto como um modelo ao vivo, não uma
promessa — mas a forma é estável:

| fonte | o que a move | por ano, aproximadamente |
| --- | --- | --- |
| recompensas de votação | a emissão da rede para os eleitores | ~3,3% |
| aluguel de energia | as taxas pagas por quem movimenta USDT | ~8,7% |
| **combinado** | | **~12%** |

Uma nota de honestidade que a maioria das ofertas pula: os preços que você vê nos livros de ofertas
dos mercados são **brutos**. Os mercados ficam com uma parte de cada negócio — normalmente 25–30% —,
então a renda real é o número *líquido*. Quando falamos em ~8,7%, é líquido da parte dos mercados,
com base em negócios medidos, não em preços do livro. A parte de cada mercado, medida: [Mercados de
energia TRON comparados](/pt/learn/tron-energy-markets-compared/).

## O porém: é um trabalho operacional diário

Fazer isso bem à mão significa resgatar as recompensas de votação dentro da janela de 24 horas,
reinvesti-las no staking, votar de novo, acompanhar os preços de vários mercados, executar ordens a
preços sensatos, recuperar delegações vencidas — e administrar a largura de banda para que nada
disso queime os seus TRX em taxas. Todos os dias.

Esse é o trabalho que [o motor da troniti](/pt/tron-staking/#engine) automatiza, por meio de uma
[permissão on-chain restrita](/pt/tron-staking/#trust) que pode fazer staking, votar, resgatar e
delegar — e nunca pode mover fundos. Mas o mecanismo acima é simplesmente a TRON: você pode operá-lo
sozinho, e deve entendê-lo de qualquer forma antes de conceder qualquer coisa a alguém.

## É seguro?

Os modos de falha são estreitos por construção. Seu capital nunca sai da sua carteira — a delegação
move o recurso, não os TRX. O protocolo limita os bloqueios a 30 dias, então o pior caso de uma
delegação ruim é uma parte do rendimento do recurso atrasada, não capital perdido. E se quem opera
por você desaparecer, as delegações simplesmente expiram e o seu stake volta a render só as
recompensas de votação.

O que é preciso conferir de verdade é *o que você assina*: uma permissão de operador correta permite
exatamente cinco operações — staking, votar, resgatar, delegar, recuperar — e nada mais. Sem
transferências, sem retirada do staking, sem mudanças na conta. [Aqui está a nossa, verificável
on-chain.](/pt/tron-staking/#trust)

A versão longa, risco por risco: [Alugar a sua energia TRON é
seguro?](/pt/learn/is-renting-out-tron-energy-safe/)
