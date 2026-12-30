---
title: "TRON Stake 2.0 explicado: staking, recompensas de votação e sTRX"
description: "Staking de TRX no Stake 2.0: votos e recompensas (~3,3% ao ano), energia ou banda todo dia, saída em 14 dias; vs. o sTRX da JustLend e um operador."
updated: 2026-12-01
tags: ["basics", "staking"]
order: 1
figure:
  title: "stake 2.0 — o que você recebe"
  lines:
    - { l: "você faz staking de TRX", r: "ficam na sua carteira ✓", tone: "ok" }
    - { l: "você recebe votos", r: "recompensas ~3,3%/ano" }
    - { l: "você recebe um recurso", r: "energia / banda · todo dia" }
    - { l: "você retira o staking", r: "espera de 14 dias do protocolo" }
    - { l: "a metade maior", r: "o recurso", tone: "accent" }
---

TRX parados não produzem nada. Em staking, os mesmos TRX continuam na sua carteira — e começam a
produzir duas coisas ao mesmo tempo. Aqui está o modelo inteiro numa leitura só.

## Fazer staking na TRON não envia seus TRX para lugar nenhum

No Stake 2.0 — o modelo de staking da TRON desde 2023 —, o staking é uma operação que a sua carteira
faz sobre si mesma. Os TRX ficam congelados no lugar, na sua própria conta: não há contrato de
staking para depositar nem validador guardando as suas moedas. Retirar o staking está a uma
transação de distância (mais um período de espera — veja abaixo).

Vale prestar atenção nisso, porque é diferente da maioria das blockchains: na TRON, “em staking”
nunca significa “enviado para algum lugar”.

O que o Stake 2.0 mudou em relação ao antigo modelo de “congelar” (freeze): você faz staking uma vez
e recebe votos *e* um recurso; pode emprestar esse recurso a qualquer endereço e pegá-lo de volta
sem retirar o staking; e pode retirar qualquer parte do staking a qualquer momento, com uma espera
de 14 dias.

## Primeira coisa: votos

Cada TRX em staking dá um voto. Você vota em [super representantes](/pt/learn/tron-super-representatives-voting-rewards/) — os produtores de blocos —, e
a rede paga recompensas de votação por apoiá-los. Na prática, isso fica em torno de **~3,3% ao
ano**, variando um pouco conforme o validador e a comissão dele.

Duas mecânicas que passam despercebidas:

- As recompensas não caem sozinhas — elas se acumulam e precisam ser **resgatadas**, e um resgate só
  é permitido uma vez a cada janela de 24 horas.
- As recompensas não se capitalizam sozinhas. Capitalizar significa resgatar → reinvestir no staking
  → votar de novo, e fazer isso todo dia. É exatamente o tipo de rotina que, sem ninguém perceber,
  não acontece.

## Segunda coisa: um recurso

Ao fazer staking, você escolhe o que o stake produz: **energia** ou **largura de banda**. A sua
parte do total de TRX em staking decide quanto se regenera para você a cada 24 horas.

- A **largura de banda** paga transações simples, como transferências de TRX. Toda conta também
  recebe uma pequena cota diária grátis (600 pontos — cerca de uma transferência por dia), então
  carteiras de uso eventual raramente precisam de mais.
- A **energia** paga chamadas a contratos inteligentes — incluindo toda transferência de USDT na
  TRON. É aí que mora a demanda real e diária da rede.

Se o objetivo é rendimento, a escolha não é difícil: a energia é a metade que pode ser [alugada por
uma renda real](/pt/learn/how-tron-energy-rental-works/) — normalmente a fonte maior, além dos
votos, que você mantém de qualquer jeito.

## Saindo: a saída de 14 dias

Você pode retirar qualquer quantia do staking, a qualquer momento. Duas regras de tempo se aplicam,
ambas do protocolo:

- Os TRX retirados do staking esperam [14 dias](/pt/learn/unstake-trx/) antes de poderem ser sacados. Os votos e o recurso
  deles param na hora — a espera vale para o dinheiro, não para a sua exposição.
- A energia que você delegou precisa voltar antes: uma delegação vai até o fim do prazo (dias, no
  máximo 30) antes que essa parte do stake possa ser retirada.

Nenhuma permissão, nenhum operador e nenhum mercado muda nada disso — é assim que o protocolo
funciona para todo mundo.

## Staking por conta própria, sTRX ou um operador

Há três formas comuns de manter TRX em staking. Elas diferem em onde os TRX ficam e em quem faz o
trabalho diário:

| | Stake 2.0 por conta própria | sTRX (JustLend DAO) | Um operador |
|---|---|---|---|
| Onde ficam os TRX | na sua carteira | no contrato da JustLend — você tem sTRX | na sua carteira |
| Recompensas de votação | se você resgatar e votar de novo | dentro da taxa do sTRX | resgatadas, reinvestidas e revotadas todo dia |
| Energia | para você usar ou alugar à mão | num pool; a maior parte fica sem alugar | alugada para você |
| Quanto rende | ~3,3% ao ano (votação) | ~4,1% ao ano, realizado | votação + aluguel de energia |
| Para ter os TRX de volta | retirar o staking: 14 dias | resgatar (espera de 14 dias) ou vender o sTRX | retirar o staking: 14 dias |

- **sTRX** é um token de staking líquido: você deposita TRX no contrato da JustLend e recebe sTRX,
  que se valoriza frente ao TRX conforme o pool rende. É simples e dá para vender a qualquer momento
  — mas os TRX saem da sua carteira. Nossa medição de agosto de 2026 apontou um rendimento realizado
  em 7 dias de **4,09%**, enquanto o site da JustLend mostrava 6,17%: o sTRX rende o que a rede paga
  ao pool, e a maior parte da energia do pool não é alugada.
- **Um operador** trabalha por meio de uma permissão restrita na *sua* carteira. Ele resgata,
  reinveste, vota e aluga a sua energia todos os dias, e a permissão não pode mover os seus TRX. É o
  que a troniti faz — a [página de staking](/pt/tron-staking/) mostra os números e como conferir a
  permissão.

## O porém silencioso

Tudo o que está acima só acontece se alguém tocar o processo. As recompensas ficam sem resgate, a
energia ociosa expira todo santo dia, os votos ficam desatualizados quando os validadores mudam as
condições. É por isso que a maioria dos detentores para em ~3% — não porque não haja mais, mas
porque capturar o resto é [um trabalho operacional diário](/pt/tron-staking/#engine).

A mecânica, porém, agora é sua: duas fontes, uma carteira, tudo reversível.
