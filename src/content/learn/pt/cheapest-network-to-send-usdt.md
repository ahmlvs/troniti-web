---
title: "A rede mais barata para enviar USDT: TRC-20, ERC-20, BEP-20 e TON comparadas"
description: "Medimos as taxas de USDT: BNB Smart Chain e Polygon custam menos de um centavo, Ethereum cerca de US$ 0,11, TRON US$ 1,84 sem energia. Qual rede escolher."
updated: 2026-12-24
publish: 2027-01-18
tags: ["fees", "basics"]
section: move
order: 2
figure:
  title: "uma transferência de USDT da sua própria carteira"
  lines:
    - { l: "BNB Smart Chain, Polygon", r: "menos de US$ 0,01", tone: "ok" }
    - { l: "Ethereum (ERC-20)", r: "cerca de US$ 0,11", tone: "ok" }
    - { l: "TRON, energia alugada mais barata", r: "cerca de US$ 0,50" }
    - { l: "TRON, sem energia", r: "US$ 1,84, ou US$ 3,74", tone: "bad" }
---

**A resposta curta:** em dezembro de 2026, os lugares mais baratos para movimentar USDT são a **BNB Smart Chain e a
Polygon**, onde uma transferência custa menos de um centavo. A **Ethereum**, por muito tempo a cara, custou cerca de
**US$ 0,11**. A **TRON custa US$ 1,84**, ou US$ 3,74 para um endereço vazio, se a sua carteira não tem energia, e a
partir de cerca de US$ 0,50 com energia alugada.

Vendemos energia TRON, então nos conviria dizer o contrário. Mas a primeira regra importa mais que qualquer preço:
**envie pela rede que o destinatário informou**. Uma rede mais barata em que o destinatário não consegue receber custa
tudo.

## As taxas a partir da sua própria carteira

| rede | token | uma transferência de USDT | como sabemos |
| --- | --- | --- | --- |
| BNB Smart Chain | BEP-20 | US$ 0,002 | 118 transferências, 24 de dezembro |
| Polygon | — | US$ 0,001 | 121 transferências, 24 de dezembro |
| Ethereum | ERC-20 | **US$ 0,11** (de US$ 0,02 a US$ 0,51) | 332 transferências em 7 dias |
| TRON, com energia do provedor mais barato | TRC-20 | cerca de US$ 0,50 | 1,5 TRX, mais 0,35 de largura de banda |
| TRON, energia de uma loja sem conta | TRC-20 | cerca de US$ 0,80 | 2,5 TRX, mais 0,35 de largura de banda |
| TRON, sem energia, o destinatário tem USDT | TRC-20 | **US$ 1,84** | 6,43 TRX |
| TRON, sem energia, o destinatário não tem | TRC-20 | **US$ 3,74** | 13,03 TRX |

O TRX valia US$ 0,287 e o ETH US$ 1.543 na época. As taxas na Ethereum acompanham o tráfego: num dia movimentado, a
mesma transferência pode custar vários dólares, como foi durante anos. A taxa da TRON em TRX é a mesma a qualquer
hora e só muda quando a TRON vota uma mudança.

## As taxas quando você saca de uma corretora

A corretora cobra o seu próprio preço, e ele tem pouco a ver com o da rede.

| rede | Binance | Bybit | OKX | KuCoin |
| --- | --- | --- | --- | --- |
| TRC-20 | 2 | 1,3 | 2 | 1,99 |
| ERC-20 | 0,4 | 0,8 | 0,14 | 5,5 |
| BEP-20 | 0,01 | 0,15 | — | 1 |
| Solana | 0,7 | 0,5 | 0,2 | 1,5 |
| TON | 0,3 | 0,15 | 0,017 | 0,5 |

Em USDT, dezembro de 2026. [A tabela completa de 12 corretoras](/pt/learn/usdt-withdrawal-fees-exchanges/).

## Então por que todo mundo ainda pede TRC-20?

Porque todo mundo tem. Casas de câmbio, lojas, freelancers e operadores de P2P nos países da CEI, na Ásia, na América
Latina e na África guardam os seus USDT na TRON, e um pagamento precisa chegar onde está a carteira da outra pessoa. Se
você recebe em TRC-20 e paga os outros em TRC-20, ir para outra rede e voltar custa mais do que economiza.

Também é previsível: a transferência é confirmada em cerca de um minuto
([quanto tempo leva](/pt/learn/how-long-does-usdt-trc20-transfer-take/)), e a taxa não dá saltos.

## Como escolher

1. **O destinatário indicou uma rede?** Use essa. Um endereço que começa com `T` é TRON; um que começa com `0x` pode
   ser Ethereum, BNB Smart Chain ou Polygon, então pergunte qual.
2. **As duas carteiras são suas, ou o destinatário aceita qualquer uma?** BNB Smart Chain ou Polygon. Você precisa de
   alguns centavos de BNB ou POL lá para pagar a taxa.
3. **Uma quantia grande que vai ficar parada por muito tempo?** Muita gente prefere a Ethereum: lá a própria Tether
   emite o USDT. Na BNB Smart Chain, o token é uma versão emitida pela Binance, lastreada em USDT que ela guarda.
4. **Tem que ser TRC-20?** Então corte a taxa, não a rede: [alugue energia](/pt/rent-tron-energy/) antes de enviar, e
   a transferência custa 2,5 TRX em vez de 6,43.

## O que não fazer

- **Não envie USDT TRC-20 para um endereço `0x`, nem o contrário.** A maioria das carteiras recusa, mas um formulário
  de corretora com a rede errada escolhida pode não recusar
  ([o que dá para salvar](/pt/learn/usdt-sent-to-wrong-address-or-network/)).
- **Não troque de rede por uma ponte para um único pagamento.** A ponte cobra a sua própria taxa, e é mais uma coisa que
  pode dar errado.
- **Não julgue pelo nome da rede na corretora.** "TRX", "Tron" e "TRC20" são a mesma rede; "BSC" e "BEP20" são outra.

*Como medimos: a mediana de transferências reais e bem-sucedidas de USDT em nós públicos da Ethereum (17 a 24 de
dezembro de 2026), da BNB Smart Chain e da Polygon (24 de dezembro); o preço da queima na TRON é um parâmetro da rede.
Energia alugada: as nossas leituras de hora em hora dos provedores. Taxas das corretoras: veja as datas na tabela
completa.*
