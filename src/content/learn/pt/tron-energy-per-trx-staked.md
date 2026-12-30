---
title: "Quanta energia 1 TRX em staking gera, e quanto colocar em staking por transferência"
description: "Um TRX em staking gera cerca de 9,74 de energia por dia. Uma transferência de USDT por dia exige uns 6.600 TRX. A fórmula, uma tabela e quando alugar compensa."
updated: 2026-12-24
publish: 2027-02-18
tags: ["energy", "staking"]
section: energy
order: 4
figure:
  title: "energia do staking, 24 de dezembro de 2026"
  lines:
    - { l: "1 TRX", r: "9,74 de energia por dia" }
    - { l: "uma transferência de USDT por dia", r: "6.601 TRX" }
    - { l: "para um endereço sem USDT", r: "13.378 TRX", tone: "bad" }
    - { l: "10.000 TRX", r: "97.387 de energia por dia" }
    - { l: "alugar a mesma transferência", r: "2,5 TRX", tone: "accent" }
---

**A resposta curta:** em 24 de dezembro de 2026, um TRX em staking para energia gerava **9,74 de energia por dia**. Uma
transferência de USDT para alguém que tem USDT precisa de 64.285 de energia, então uma transferência grátis por dia exige
um stake de **cerca de 6.600 TRX**. Se o destinatário não tem USDT, cerca de 13.400.

## Quanta energia o seu stake gera

| em staking para energia | energia por dia | transferências de USDT por dia |
| --- | --- | --- |
| 1.000 TRX | 9.739 | 15% de uma |
| 6.601 TRX | 64.285 | 1 |
| 10.000 TRX | 97.387 | 1,5 |
| 50.000 TRX | 486.935 | 7,6 |
| 100.000 TRX | 973.870 | 15 |
| 1.000.000 TRX | 9.738.700 | 151 |

As transferências são para destinatários que têm USDT. Divida o número pela metade para os que não têm.

## A fórmula

A sua energia por dia = **180 bilhões × o seu stake ÷ o stake de todos para energia**.

A rede distribui 180 bilhões de energia por dia, sempre o mesmo valor. Em 24 de dezembro havia 18,48 bilhões de TRX em
staking para energia, e 180 ÷ 18,48 dá 9,74. Quando outras pessoas fazem mais staking, a sua parte diminui: o número muda
um pouco todo dia. No fim de julho de 2026 era 9,60.

A largura de banda funciona do mesmo jeito, a partir do seu próprio pool: 43,2 bilhões por dia sobre 26,65 bilhões de
TRX, ou **1,62 por TRX**. Uma transferência de USDT precisa de 345, então, se os 600 grátis por dia não bastarem, cada
transferência a mais exige cerca de 213 TRX em staking para largura de banda.

## Três coisas que surpreendem as pessoas

- **A energia não se acumula.** O número é um teto. Se você não usar nada por um mês, continua tendo o equivalente a um
  dia.
- **Ela volta ao longo de 24 horas, não à meia-noite.** Use tudo ao meio-dia, e às seis da tarde um quarto já voltou.
- **Pouco não é zero.** Se uma transferência precisa de mais do que você tem, a rede pega o que há e queima TRX pelo
  resto.

## Staking ou aluguel?

O TRX em staking não é gasto: você pode tê-lo de volta depois de uma espera de 14 dias. Mas é dinheiro que poderia
trabalhar. Um stake de 6.601 TRX vale cerca de US$ 1.900 a US$ 0,287.

O mesmo stake rende as recompensas de votação de qualquer jeito. A energia dele, se você não a usa, pode ser alugada por
cerca de 8,7% ao ano, ou 574 TRX. Então usar a sua própria energia custa o aluguel que você deixou de receber:

| você envia | a sua própria energia custa, por transferência | alugar custa |
| --- | --- | --- |
| todo dia | 1,6 TRX | 2,5 TRX |
| 230 vezes por ano | 2,5 TRX | 2,5 TRX |
| uma vez por semana | 11 TRX | 2,5 TRX |
| uma vez por mês | 48 TRX | 2,5 TRX |

**Envia quase todo dia e vai manter o TRX de qualquer forma: faça staking.** Envia de vez em quando:
[alugue a energia por uma hora](/pt/rent-tron-energy/), 2,5 TRX por 65.500, e deixe o TRX rendendo.

## Se você já tem um stake

- Confira **para que** ele foi feito. Stake para largura de banda não gera energia, e a escolha é feita a cada stake.
- A energia que você não usa pode ser [emprestada a outra carteira](/pt/learn/delegate-tron-energy/) ou alugada
  ([quanto rende](/pt/learn/how-much-does-tron-energy-rental-pay/)).
- Não esqueça de votar: o mesmo TRX também rende cerca de 3,3% ao ano
  ([em quem votar](/pt/learn/tron-super-representatives-voting-rewards/)).

*Como medimos: a energia total da rede, o stake total e os preços, lidos on-chain em 24 de dezembro de 2026. A renda de
aluguel de 8,7% ao ano é a base de planejamento das carteiras que nós mesmos gerenciamos, já descontada a parte dos
mercados.*
