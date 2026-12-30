---
title: "Quanto TRX você precisa para enviar USDT: 100, 1.000 ou 50.000 USDT"
description: "São 6,8 TRX para enviar qualquer valor em USDT TRC-20 a uma carteira que tem USDT, e 13,4 TRX a uma que não tem. Conferido em 19.661 transferências reais."
updated: 2026-12-24
publish: 2026-12-31
tags: ["fees", "basics"]
section: send
order: 6
figure:
  title: "TRX a manter para uma transferência de USDT"
  lines:
    - { l: "o destinatário tem USDT", r: "6,8 TRX" }
    - { l: "o destinatário não tem", r: "13,4 TRX" }
    - { l: "100 USDT ou 50.000 USDT", r: "o mesmo", tone: "ok" }
    - { l: "com energia alugada", r: "cerca de 3 TRX", tone: "accent" }
---

**A resposta curta:** mantenha **7 TRX** na carteira para enviar USDT TRC-20 a um endereço que já tem USDT,
e **14 TRX** para enviar a um que não tem nenhum. O valor em USDT não importa: 100, 1.000 e 50.000 USDT custam
o mesmo. Com energia alugada, cerca de **3 TRX** bastam.

## Os números exatos

| o destinatário | energia | queimado pela energia | + largura de banda | manter na carteira |
| --- | --- | --- | --- | --- |
| tem algum USDT | 64.285 | 6,43 TRX | 0,345 TRX | **6,8 TRX** |
| tem zero USDT | 130.285 | 13,03 TRX | 0,345 TRX | **13,4 TRX** |

A parte da largura de banda só é queimada se você já enviou algo nas últimas 24 horas: toda conta recebe 600
de largura de banda grátis por dia, e uma transferência de USDT usa 345.

Some **1 TRX** se a transferência leva uma nota (memo) ou se a carteira precisa de mais de uma assinatura.

## Enviar 1.000 USDT custa mais do que enviar 100?

Não. Lemos todas as transferências de USDT em 240 blocos entre 22 e 24 de dezembro de 2026, 19.661 bem-sucedidas,
e as agrupamos por valor:

| valor enviado | transferências | energia para carteira com USDT | energia para carteira sem |
| --- | --- | --- | --- |
| 1–10 USDT | 1.432 | 64.285 | 130.285 |
| 10–100 USDT | 4.432 | 64.285 | 130.285 |
| 100–1.000 USDT | 6.400 | 64.285 | 130.285 |
| 1.000–10.000 USDT | 4.650 | 64.285 | 130.285 |
| 10.000–100.000 USDT | 1.335 | 64.285 | 130.285 |
| mais de 100.000 USDT | 300 | 64.285 | 130.285 |

Todas as transferências, sem exceção, usaram um desses dois números. A taxa é pela execução do contrato, e o
contrato faz o mesmo trabalho para qualquer valor. Por isso uma transferência grande sai muito mais barata do
que várias pequenas.

## Como saber qual é o seu destinatário

Cole o endereço no [Tronscan](https://tronscan.org) e veja o saldo de USDT.

- **Qualquer USDT**, mesmo 0,01: o número menor.
- **Zero USDT**: o número maior. Isso inclui endereços que já tiveram USDT e enviaram tudo, e a maioria dos
  endereços de depósito das corretoras, que a corretora esvazia depois de cada depósito.

Na nossa amostra, uma transferência em cinco (20%) foi para um saldo zerado. Se você não puder conferir,
conte com 14 TRX.

## Por que a carteira pede mais do que queima

As carteiras mostram uma estimativa e muitas vezes somam uma reserva, então podem pedir 10, 15 ou até 30 TRX.
Algumas páginas de ajuda ainda citam 13,5 e 27 TRX. Esses eram os números certos até 29 de agosto de 2025,
quando a TRON baixou o preço da energia de 210 para 100 SUN. O que é queimado de fato hoje está na tabela
acima. O resto do seu TRX fica na carteira.

Mas não envie com menos do que a tabela indica. Uma transferência que fica sem energia no meio do caminho
falha, e o TRX que ela queimou não volta ([o que acontece então](/pt/learn/tron-out-of-energy-error/)).

## Como precisar de menos TRX

**Alugue a energia para esta transferência.** Envie 2,5 TRX da mesma carteira em
[Alugar energia TRON](/pt/rent-tron-energy/), e 65.500 de energia chegam em cerca de 15 segundos. Para um
destinatário sem USDT, envie 5 TRX por 131.000. Deixe cerca de 0,35 TRX para a largura de banda. Total: cerca
de 2,85 TRX em vez de 6,43, ou 5,35 em vez de 13,03. Nos outros provedores o preço muda ao longo do dia
([compare-os](/pt/tron-energy-price/)).

**Envia todo dia?** Então vale olhar o [staking de TRX para energia](/pt/learn/tron-energy-per-trx-staked/): uma transferência por dia precisa de cerca
de 6.600 TRX em staking, e você recebe o TRX de volta quando faz o unstake.

**Nenhum TRX?** Há [três formas de enviar USDT sem ele](/pt/learn/send-usdt-without-trx/).

*Como medimos: cada chamada `transfer` ao contrato do USDT em 240 blocos da mainnet, um a cada 240 de 22 a 24
de dezembro de 2026, com os recibos. Os preços da queima são os parâmetros atuais da rede: 100 SUN por unidade
de energia, 1.000 SUN por byte de largura de banda.*
