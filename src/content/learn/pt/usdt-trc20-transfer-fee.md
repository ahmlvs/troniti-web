---
title: "Taxa de transferência de USDT TRC-20: quanto você paga e como pagar menos"
description: "Uma transferência de USDT na TRON queima 6,43 TRX (13,03 se o destinatário não tem USDT) + 0,345 de banda. Medido em 14.408 envios; 4 formas de pagar menos."
updated: 2026-12-10
tags: ["fees", "energy"]
section: send
order: 1
figure:
  title: "uma transferência de USDT, dezembro de 2026"
  lines:
    - { l: "o destinatário tem USDT", r: "64.285 de energia" }
    - { l: "o destinatário não tem", r: "130.285 de energia" }
    - { l: "sem energia: queimado", r: "6,43 / 13,03 TRX", tone: "bad" }
    - { l: "+ largura de banda, sem os 600 grátis", r: "0,345 TRX", tone: "bad" }
    - { l: "energia alugada, esta semana", r: "~1–2 TRX", tone: "ok" }
    - { l: "aluguel na troniti, sem cadastro", r: "2,5 TRX", tone: "accent" }
---

*Os números de hoje estão na [página do preço da energia TRON](/pt/tron-energy-price/), atualizada a
cada hora. Este artigo explica de onde eles vêm.*

Não existe uma “taxa de USDT” fixa na TRON. Uma transferência é uma chamada ao contrato inteligente
do USDT, e essa chamada consome [dois recursos da rede](/pt/learn/tron-energy-vs-bandwidth/): **energia** para executar o contrato e
**largura de banda** para os bytes da transação. Se a sua carteira tem os dois, a transferência não
custa TRX nenhum. Se não tem, a rede queima TRX da sua carteira para cobrir o que falta.

Então a taxa é, na verdade, uma questão de como você cobre esses dois recursos. Veja quanto custa
cada opção, medido on-chain.

## A resposta curta

| | energia necessária | queimado sem energia | com energia alugada |
| --- | --- | --- | --- |
| para um endereço que tem USDT | 64.285 | **6,43 TRX** | ~1–2 TRX nos provedores mais baratos |
| para um endereço que não tem | 130.285 | **13,03 TRX** | cerca do dobro |
| largura de banda, em toda transferência | 345 | 0,345 TRX, se os 600 grátis do dia acabaram | — |

O preço da queima é definido pela governança da TRON: 100 SUN (0,0001 TRX) por unidade de energia
desde 29 de agosto de 2025, e 0,001 TRX por byte de largura de banda. Multiplique e você chega aos
6,43 e 13,03 TRX que as carteiras mostram como taxa.

## Por que a mesma transferência pode custar o dobro

Toda transferência de USDT para um endereço que já tem USDT precisa de exatamente **64.285** de
energia. Uma transferência para um endereço com saldo de USDT zerado precisa de **130.285**: o
contrato cria uma nova entrada de saldo para ele, e gravar um armazenamento novo custa mais do que
atualizar um que já existe.

O detalhe que a maioria das explicações erra: não se trata de endereços *novos*. O que conta é o
saldo **no momento da transferência**. Verificamos os destinatários de 20 transferências aleatórias
de 130.285 de energia: **12 deles já tinham recebido USDT antes.** Os saldos simplesmente tinham
sido zerados — uma carteira enviou tudo, uma exchange varreu um endereço de depósito. Cada um custou
de novo o preço dobrado para quem enviou.

Na nossa amostra, **24% de todas as transferências de USDT** foram para um endereço com saldo zero.
Se você paga pessoas ou deposita em exchanges, conte com 130.285, a menos que saiba que o
destinatário tem USDT agora mesmo — dá para conferir o saldo no [Tronscan](https://tronscan.org).

## Largura de banda: os outros 0,345 TRX

Cada transferência de USDT tem cerca de 345 bytes, então precisa de 345 de largura de banda. Toda
conta TRON recebe 600 de largura de banda grátis por dia — o suficiente para **uma** transferência.
Uma segunda transferência no mesmo dia não pode usar os 255 que sobram: a rede queima os 0,345 TRX
inteiros.

A largura de banda volta ao longo de 24 horas, e TRX em staking podem adicionar mais. Na nossa
amostra, **41% das transferências de USDT** pagaram a queima de 0,345 TRX por largura de banda.

Mais dois detalhes. Uma transferência assinada por mais de uma chave (uma carteira multiassinatura)
ou com uma nota (um memo) paga **1 TRX a mais**, seja qual for a energia: 1,1% das transferências da
nossa amostra pagaram. E pagar pela energia também consome largura de banda. Um pagamento em TRX usa
cerca de 265 dos seus 600 grátis, então, se você aluga energia e envia USDT da mesma carteira no
mesmo dia, conte com a própria transferência queimando 0,345 TRX de largura de banda.

## Quem realmente queima

Lemos cada transferência de USDT em 200 blocos espalhados entre 8 e 10 de dezembro de 2026: **14.408
transferências**.

- **8,6%** não tinham energia nenhuma e queimaram o preço cheio: 6,43 ou 13,03 TRX.
- **9,9%** queimaram pelo menos algum TRX por energia; a queima mediana foi de 6,43 TRX.
- O resto — cerca de nove em cada dez — foi pago inteiramente com energia em staking ou alugada.

Essa uma transferência em cada onze pesa. No ritmo da nossa amostra, quem envia queima cerca de
**1,6 milhão de TRX por dia** em transferências de USDT que poderiam ter sido cobertas com energia.

## Quatro formas de pagar menos

**1. Alugue energia para a transferência.** Os provedores de energia delegam energia ao seu endereço
por pouco tempo — normalmente uma hora — por uma fração da queima. Nesta semana, os 65.000 de
energia mais baratos por uma hora custaram entre 0,98 e 2,08 TRX, tipicamente cerca de 1,4 TRX; o
meio do mercado ficou em cerca de 2,1. A [página de preços](/pt/tron-energy-price/) mostra o preço
de cada provedor, verificado a cada hora. A maioria dos provedores exige uma conta ou um depósito.

Em [Alugar energia TRON](/pt/rent-tron-energy/) você envia 2,5 TRX de qualquer carteira e 65.500 de
energia chegam nessa mesma carteira em cerca de 15 segundos — sem cadastro. Com 5 TRX você recebe
131.000, o suficiente para uma transferência para um endereço sem USDT. Para enviar energia a outro
endereço, ou uma quantidade exata, use a [calculadora de energia](/pt/buy-tron-energy/).

**2. Faça staking de TRX para ter energia.** Com o [Stake 2.0](/pt/learn/tron-stake-2-0-explained/),
cada TRX em staking dá hoje cerca de 9,8 de energia por dia. Uma transferência diária para quem tem
USDT exige cerca de 6.600 TRX em staking; uma para um endereço vazio, cerca de 13.400. Compensa para
um volume alto e constante — e o stake continua [rendendo recompensas de votação](/pt/tron-staking/)
por cima.

**3. Pague a taxa em USDT.** Algumas carteiras suportam o GasFree, que cobra a taxa em USDT em vez
de TRX: 1,5 USDT por transferência, e 3 pela primeira de cada carteira, em todas as 400
transferências do GasFree que lemos em 14 de dezembro. Você não precisa de TRX nenhum, mas os USDT
têm de estar no endereço GasFree separado da carteira ([como funciona, e o
porém](/pt/learn/send-usdt-without-trx/)). Aos preços de hoje, sai mais barato que queimar e mais
caro que alugar energia.

**4. Envie menos transferências, e maiores.** A taxa não depende do valor: 10 USDT e 100.000 USDT
custam a mesma energia. Agrupar os pagamentos reduz a taxa por dólar movimentado.

## Não cometa o erro caro

Uma transferência que fica sem energia não sai só mais cara. Se a carteira não consegue queimar TRX
suficiente para cobrir a diferença, a transferência **falha, e tudo o que ela já consumiu é gasto
mesmo assim**. O jeito mais comum de chegar lá: alugar 65.000 de energia e depois enviar para um
endereço que não tem USDT. Vimos quanto custaram transferências reais que falharam em [OUT_OF_ENERGY
na TRON](/pt/learn/tron-out-of-energy-error/).

## Checklist antes de enviar

- O destinatário tem USDT agora mesmo? Se não, ou se você não sabe, conte com 130.285 de energia.
- A energia está na carteira que envia — sua, ou alugada na última hora?
- É a sua primeira transferência do dia com essa carteira? Se não, guarde 0,345 TRX para a largura
  de banda.
- Sem energia e sem plano? Tenha pelo menos 6,43 TRX (13,03 para um endereço vazio) mais 0,35 para a
  largura de banda — e 1 TRX a mais para uma carteira multiassinatura ou um memo — ou a
  transferência pode falhar.

*Como medimos: cada chamada `transfer` ao contrato do USDT em 200 blocos da mainnet, um a cada 300
entre 8 e 10 de dezembro de 2026, lidas com seus recibos em um nó completo da TronGrid. A energia
por transferência, as queimas e a largura de banda saem direto dos recibos. Os preços da queima são
os parâmetros atuais da rede.*
