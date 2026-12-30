---
title: "Taxas de saque de USDT TRC-20: Binance, Bybit, OKX, KuCoin e outras"
description: "Sacar USDT pela rede TRC-20 custa de 1 a 2 USDT nas grandes corretoras. A Binance cobra 2, a Bybit 1,3. Pela BEP-20, 0,01. Tabela de dezembro de 2026."
updated: 2026-12-24
publish: 2027-01-04
tags: ["fees", "markets"]
section: move
order: 1
figure:
  title: "sacar USDT pela TRC-20, dezembro de 2026"
  lines:
    - { l: "Binance, OKX", r: "2 USDT", tone: "bad" }
    - { l: "KuCoin", r: "1,99 USDT", tone: "bad" }
    - { l: "Bitget, Gate", r: "1,5 USDT" }
    - { l: "Bybit", r: "1,3 USDT" }
    - { l: "MEXC, HTX", r: "1,2 USDT" }
    - { l: "WhiteBIT, XT", r: "1 USDT", tone: "ok" }
---

**A resposta curta:** em dezembro de 2026, as grandes corretoras cobram **de 1 a 2 USDT** para sacar USDT pela
rede TRC-20. A taxa é fixa: a mesma para 20 USDT e para 20.000. Na maioria delas, a TRC-20 virou uma das redes
**mais caras**, não a mais barata.

## As taxas por corretora

| corretora | TRC-20 | saque mínimo na TRC-20 | ERC-20 | BEP-20 | Solana | TON |
| --- | --- | --- | --- | --- | --- | --- |
| Binance | **2** | 5 | 0,4 | 0,01 | 0,7 | 0,3 |
| OKX* | **2** | 10 | 0,14 | — | 0,2 | 0,017 |
| KuCoin | **1,99** | 4 | 5,5 | 1 | 1,5 | 0,5 |
| Bitget | **1,5** | 5 | 1 | 0,01 | 0,5 | 0,15 |
| Gate* | **1,5** | 10 | 1 | 0,5 | 0,5 | 0,3 |
| LBank | **1,5** | 5 | 1 | 0,2 | 0,5 | 1 |
| Bybit* | **1,3** | 2,6 | 0,8 | 0,15 | 0,5 | 0,15 |
| MEXC* | **1,2** | 2 | 0,15 | 0,01 | 0,19 | — |
| HTX | **1,2** | 1 | 0,3 | 0,01 | 0,3 | 0,3 |
| Poloniex | **1,2** | 0,01 | 0,34 | 0,4 | 0,88 | — |
| WhiteBIT | **1** | 5 | 0,66 | 1 | 0,5 | 0,15 |
| XT | **1** | 10 | 1 | 0,5 | 1 | 1 |

Todas as taxas estão em USDT. Lemos as corretoras sem asterisco nas suas próprias interfaces públicas em 24 de
dezembro de 2026. OKX, Bybit, MEXC e Gate mostram as delas de outro jeito, então essas linhas vêm da
[comparação de Kevin Wu](https://kevin-wu.org/en/usdt-withdrawal-fees-en/), conferida de 1 a 3 de dezembro nas
páginas das corretoras; onde pudemos compará-la com as nossas leituras, as duas coincidiram na TRC-20 todas as
vezes.

**As taxas mudam sem aviso.** A Binance cobrava 4 USDT na TRC-20 em 3 de novembro e 2 USDT um mês depois. O que
vale é o número na tela de saque.

## Por que sacar pela TRC-20 custa mais do que antes

Uma transferência de USDT na TRON precisa de 64.285 de energia, ou 130.285 quando o destinatário não tem USDT. A
corretora precisa fazer staking de TRX, alugar energia ou queimar TRX para isso. Depois ela define um preço único
para todos e arredonda para cima.

Enquanto isso, outras redes ficaram baratas: uma transferência de USDT na própria Ethereum custou cerca de
US$ 0,11 na semana antes do Natal de 2026 ([medimos cada rede](/pt/learn/cheapest-network-to-send-usdt/)).

## O que isso significa quando você saca

- **Quem decide a rede é o destinatário, não a taxa.** Se você recebeu um endereço que começa com `T`, ele é
  TRC-20, e só a TRC-20 serve. USDT enviado por outra rede não chega lá
  ([o que fazer se isso aconteceu](/pt/learn/usdt-sent-to-wrong-address-or-network/)).
- **Vai sacar para a sua própria carteira?** Então a escolha é sua. BEP-20 ou TON por 0,01–0,3 USDT servem se a
  sua carteira as aceita e você não vai precisar dos USDT na TRON depois.
- **Saque uma vez, não cinco.** A taxa é fixa: em 50 USDT, 2 USDT são 4%; em 1.000 USDT, são 0,2%.
- **Um destinatário vazio não custa nada a mais para você.** A corretora cobra o mesmo, tenha o endereço USDT ou
  não. Da sua própria carteira, essa transferência queimaria o dobro de TRX.
- **Fique de olho no mínimo.** Com um mínimo de 10 USDT, você simplesmente não consegue sacar um resto menor pela
  TRC-20.

## Depois do saque: a segunda taxa

É a parte que as pessoas esquecem. A corretora pagou a transferência **para** a sua carteira. Para mandar esses
USDT adiante, quem paga é a sua carteira: 6,43 TRX para um endereço com USDT, 13,03 TRX para um sem
([como a taxa funciona](/pt/learn/usdt-trc20-transfer-fee/)).

Então, enquanto estiver na corretora, saque também alguns TRX para a mesma carteira. Isso ativa o endereço e deixa
com que pagar. Com [energia alugada](/pt/rent-tron-energy/), uma transferência custa 2,5 TRX em vez de 6,43, e
cerca de 3 TRX na carteira bastam.

*Como conferimos: taxas e mínimos em 24 de dezembro de 2026, das interfaces públicas de Binance, KuCoin, Bitget,
HTX, LBank, Poloniex, WhiteBIT e XT. Linhas com asterisco: uma comparação de terceiros de 1 a 3 de dezembro de
2026.*
