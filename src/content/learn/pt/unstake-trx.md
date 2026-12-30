---
title: "Como fazer o unstake de TRX: os 14 dias, o que para na hora e como cancelar"
description: "O TRX retirado do staking volta depois de 14 dias, em duas etapas. Votos e energia param no primeiro dia. Como retirar uma parte, cancelar, e o que impede."
updated: 2026-12-24
publish: 2027-03-15
tags: ["staking", "basics"]
section: earn
order: 10
figure:
  title: "unstake de TRX, Stake 2.0"
  lines:
    - { l: "espera antes de poder sacar", r: "14 dias", tone: "bad" }
    - { l: "recompensas e energia dessa parte", r: "param na hora", tone: "bad" }
    - { l: "unstake parcial", r: "sim, até 32 de cada vez", tone: "ok" }
    - { l: "mudou de ideia", r: "cancele, sem penalidade", tone: "ok" }
    - { l: "taxa", r: "253 de largura de banda, em geral grátis", tone: "accent" }
---

**A resposta curta:** toque em Unstake na carteira em que o TRX está em staking, espere **14 dias** e depois toque em
Withdraw (sacar). Você pode retirar qualquer parte. Os votos e a energia dessa parte param no primeiro dia, então por 14 dias
ela não rende nada. Se você mudar de ideia, pode cancelar, e tudo volta para o staking.

## Passo a passo

1. **Resgate a sua recompensa de votação**, se houver. É um botão separado, e funciona uma vez a cada 24 horas.
2. **Pegue de volta a energia emprestada.** O TRX por trás da energia que você emprestou a outro endereço não pode sair do
   staking até você recuperá-la.
3. **Faça o unstake.** Escolha energia ou largura de banda, aquela para a qual você fez o staking, e a quantidade.
4. **Espere 14 dias.** A rede os conta a partir dessa transação, para cada quantia separadamente.
5. **Saque.** O TRX não volta sozinho. Depois dos 14 dias aparece um botão Withdraw; até você tocar nele, o TRX fica parado
   sem render.

Na TronLink e no [Tronscan](https://tronscan.org), tudo isso fica na seção Stake 2.0. Cada transação usa cerca de 253 de
largura de banda, então uma ou duas por dia cabem nos 600 grátis.

## O que acontece com o resto

- **Votos.** Um TRX é um voto. Se você retira uma parte e todos os seus votos estão em uso, a rede tira a mesma proporção
  de votos de cada super representante. Os votos restantes continuam rendendo.
- **A energia ou a largura de banda** diminui na hora, na proporção do que você retirou.
- **A recompensa que você já ganhou** continua lá, e você pode resgatá-la depois.

## Três limites

- **No máximo 32 unstakes podem esperar ao mesmo tempo.** Se você retira um pouco todo dia, vai chegar nesse limite.
- **A energia emprestada com bloqueio** só volta quando o bloqueio termina, no máximo 30 dias. Aí começam os 14 dias.
- **Os 14 dias são um parâmetro da rede.** Os super representantes podem votar para mudá-lo. Em 24 de dezembro de 2026 eram
  14.

## Mudou de ideia?

Há um botão para cancelar. Ele cancela **todos** os unstakes em espera de uma vez: esse TRX volta direto para o staking,
com os seus votos e a sua energia. O que já esperou os seus 14 dias é pago no saldo no mesmo momento. Depois de cancelar,
confira os seus votos: talvez você precise [votar de novo](/pt/learn/tron-super-representatives-voting-rewards/).

## Dá para ser mais rápido?

**Não com o seu próprio stake.** Ninguém pode encurtar os 14 dias: nem a carteira, nem um super representante, nem um
"atendente do suporte". Uma oferta para destravar TRX em staking mediante pagamento é golpe.

O que as pessoas fazem em vez disso:

- **Retiram só o que precisam** e deixam o resto rendendo.
- **Planejam antes:** fazem o unstake no dia 1 para um pagamento no dia 15.
- **Guardam sTRX em vez de um stake comum**, se o acesso rápido importa. Ele pode ser vendido a qualquer momento pelo preço
  de mercado, mas é o token da JustLend, e o TRX fica no contrato dela
  ([quanto o sTRX paga de verdade](/pt/learn/strx-real-yield/)).

## Quanto custam 14 dias

A 3,3% ao ano, 10.000 TRX que esperam 14 dias deixam de ganhar cerca de 13 TRX em recompensas de votação. Se a energia
também é alugada, a cerca de 12% ao ano, cerca de 46 TRX. Vale lembrar disso antes de mover um stake "por uma taxa um
pouco melhor": não é preciso fazer unstake para mudar o voto nem para começar a alugar a sua energia.

*Fontes: a documentação da TRON sobre o Stake 2.0 e os parâmetros da rede em 24 de dezembro de 2026; os tamanhos das
transações, dos blocos de 22 a 24 de dezembro.*
