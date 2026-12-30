---
title: "Rendimento real do sTRX em 2026: quanto o TRX em staking na JustLend rendeu de fato"
description: "O sTRX rendeu 4,3% ao ano nos últimos 7, 30 e 180 dias, e 5,1% no ano inteiro. Lido na própria taxa de câmbio do token em 24 de dezembro de 2026."
updated: 2026-12-24
publish: 2027-01-07
tags: ["staking", "markets"]
section: earn
order: 8
figure:
  title: "sTRX na JustLend, 24 de dezembro de 2026"
  lines:
    - { l: "1 sTRX", r: "1,3307 TRX" }
    - { l: "últimos 30 dias, taxa anual", r: "4,4%", tone: "ok" }
    - { l: "últimos 180 dias", r: "4,3%", tone: "ok" }
    - { l: "últimos 365 dias", r: "5,1%" }
    - { l: "votando por conta própria", r: "até 3,3%" }
    - { l: "unstake", r: "14 dias" }
---

**A resposta curta:** o sTRX vem rendendo cerca de **4,3% ao ano** desde o meio de 2026. No último ano inteiro
ele rendeu **5,1%**, porque a primeira metade desse ano pagou mais. Não tiramos esses números de um anúncio: eles
vêm da própria taxa de câmbio do sTRX on-chain, e você pode conferi-los em dois minutos.

## Como ler o rendimento do sTRX sem confiar em ninguém

O sTRX é TRX em staking pela JustLend. Você deposita TRX e recebe sTRX; a quantidade de sTRX que você tem nunca
muda, mas cada um vale um pouco mais de TRX a cada dia. Então o rendimento é simplesmente quanto a taxa de câmbio
cresceu.

Em 24 de dezembro de 2026, um sTRX valia **1,330750 TRX**. Isto é o que ele valia antes, tirado de depósitos
reais nesses dias:

| dias atrás | 1 sTRX valia | crescimento desde então | taxa anual |
| --- | --- | --- | --- |
| 8 | 1,329497 TRX | 0,09% | **4,3%** |
| 31 | 1,325911 TRX | 0,36% | **4,4%** |
| 92 | 1,317065 TRX | 1,04% | **4,2%** |
| 181 | 1,303091 TRX | 2,12% | **4,3%** |
| 271 | 1,285749 TRX | 3,50% | **4,7%** |
| 366 | 1,265716 TRX | 5,14% | **5,1%** |

A taxa anual inclui os juros compostos, porque o sTRX se capitaliza sozinho. Quem depositou 10.000 TRX há um ano
poderia sacar 10.514 agora.

A primeira metade desse ano rodou a cerca de 5,9%, a segunda a 4,3%. Desde junho a taxa quase não se mexeu.

## Por que o número de um site pode ser diferente

Um rendimento mostrado numa página pode ser a média de um período longo, e o passado pagou mais que o presente.
Em 14 de agosto de 2026, a página da JustLend mostrava 6,17%; a taxa de câmbio nos sete dias anteriores tinha
crescido a 4,09% ao ano. Quando comparar ofertas, pergunte que período o número cobre, ou faça a conta você mesmo.

**Para conferir:** abra o contrato do sTRX no [Tronscan](https://tronscan.org), leia `exchangeRate`, anote e leia
de novo uma semana depois. Crescimento ÷ dias × 365 dá mais ou menos a taxa anual.

## De onde vem o rendimento

- **Recompensas de votação.** O pool tem cerca de 9,9 bilhões de TRX em staking e vota com eles. A rede paga uma
  quantia fixa de TRX por dia a todos que votam, então quanto mais TRX em staking, menos cada um recebe. É por
  isso que os rendimentos foram caindo.
- **Aluguel de energia.** O pool aluga energia. Em 24 de dezembro, 1,45 bilhão de TRX do seu stake estava
  delegado a locatários, contra 0,61 bilhão em agosto. São 29% da energia que o pool poderia alugar
  ([quanto custa alugar lá](/pt/learn/justlend-energy-rental/)).

## sTRX ou staking por conta própria?

| | ao ano | trabalho | o seu TRX |
| --- | --- | --- | --- |
| votar por conta própria | até 3,3% | resgatar e votar de novo à mão | na sua carteira |
| sTRX | cerca de 4,3% | nenhum | no contrato da JustLend; você tem sTRX |
| staking + aluguel da sua energia | cerca de 12% | diário, ou um serviço faz | na sua carteira |

**O que o sTRX faz bem:** nada a fazer, as recompensas se capitalizam, dá para começar com pouco e usar o sTRX
como garantia na JustLend.

**O que pesar:** o seu TRX fica num contrato inteligente, então você corre o risco desse contrato. Sair leva os
14 dias da rede, ou você vende o sTRX numa corretora na hora, pelo preço que ela pagar naquele dia.

**A terceira linha** é o mesmo TRX trabalhando duas vezes: ele vota, e a energia que produz é alugada para quem
envia USDT. É o que fazemos no [TRON Staking](/pt/tron-staking/), sem o TRX sair da sua carteira. Serve melhor
para saldos grandes, e a renda do aluguel acompanha o mercado
([de onde vêm os 12%](/pt/learn/how-much-does-tron-energy-rental-pay/)).

*Como medimos: `exchangeRate()` do contrato do sTRX em 24 de dezembro de 2026; as taxas passadas são TRX
depositado ÷ sTRX recebido nos quatro maiores dos últimos 50 depósitos antes de cada data. Votação: o melhor
representante eleito da nossa tabela diária. Rendimento passado não garante rendimento futuro.*
