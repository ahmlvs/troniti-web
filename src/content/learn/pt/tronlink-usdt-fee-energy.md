---
title: "Taxa de USDT na TronLink: quanto TRX custa e como pagar menos com energia"
description: "A TronLink não cobra nada por conta própria: uma transferência de USDT queima 6,43 ou 13,03 TRX sem energia. Como ler a tela de confirmação e enviar por menos."
updated: 2026-12-24
publish: 2027-01-28
tags: ["fees", "energy"]
section: send
order: 8
figure:
  title: "enviando USDT pela TronLink"
  lines:
    - { l: "taxa própria da TronLink", r: "0", tone: "ok" }
    - { l: "sem energia, o destinatário tem USDT", r: "6,43 TRX", tone: "bad" }
    - { l: "sem energia, o destinatário não tem", r: "13,03 TRX", tone: "bad" }
    - { l: "largura de banda grátis esgotada", r: "+0,345 TRX" }
    - { l: "energia na carteira", r: "0 TRX", tone: "ok" }
    - { l: "aluguel na troniti, antes de enviar", r: "2,5 TRX", tone: "accent" }
---

**A resposta curta:** quem cobra pela transferência não é a TronLink, é a rede TRON. Uma transferência de USDT queima
**6,43 TRX** quando o destinatário tem USDT e **13,03 TRX** quando não tem nenhum. Se a sua carteira tem energia, a rede a
usa primeiro e não queima nada. Então o jeito de pagar menos na TronLink é ter a energia lá **antes** de apertar Enviar.

## Energia e largura de banda na TronLink

A TronLink mostra dois recursos ao lado do seu saldo.

- **A energia** paga a execução do contrato do USDT: 64.285 para um destinatário com USDT, 130.285 para um sem. Uma
  carteira nova tem zero. Ela vem de fazer staking de TRX ou de alugar.
- **A largura de banda** paga o tamanho da transação, 345 numa transferência de USDT. Toda carteira ativada recebe 600
  por dia de graça, o suficiente para uma.

O que faltar é queimado do seu TRX: 100 SUN por unidade de energia, 1.000 SUN por unidade de largura de banda. É daí
que vêm os 6,43 e os 0,345.

## Leia a tela de confirmação antes de assinar

| o que a TronLink mostra | o que significa |
| --- | --- |
| cerca de 6,4 TRX | sem energia; o destinatário tem USDT |
| cerca de 13 TRX | sem energia; o destinatário não tem USDT agora |
| recursos, e 0 TRX | a sua energia e a sua largura de banda cobrem |
| 0,345 TRX | a energia basta, a largura de banda grátis de hoje já foi usada |
| um aviso de TRX ou energia insuficiente | pare: [uma transferência que falha também custa](/pt/learn/tron-out-of-energy-error/) |

O número é uma estimativa para este momento. Se o destinatário gastar os últimos USDT antes de a sua transferência
chegar, ela vai precisar do dobro de energia.

## Como enviar USDT pela TronLink por menos

1. **Confira o destinatário.** Abra o endereço no [Tronscan](https://tronscan.org). Algum USDT lá: 65.000 de energia
   bastam. Zero: você precisa de 131.000.
2. **Alugue a energia desta mesma carteira.** Em [Alugar energia TRON](/pt/rent-tron-energy/), envie 2,5 TRX por 65.500
   de energia ou 5 TRX por 131.000. Ela chega em cerca de 15 segundos e fica por uma hora.
3. **Olhe a energia na TronLink.** Espere até o número mudar.
4. **Envie os USDT.** A tela de confirmação agora deve mostrar recursos em vez de 6,43 TRX.

Deixe cerca de 0,5 TRX na carteira para a largura de banda. No total, são cerca de 2,85 TRX em vez de 6,43, ou 5,35 em
vez de 13,03.

Vai enviar de uma carteira sem TRX? Entre em [Comprar energia TRON](/pt/buy-tron-energy/) com a TronLink, defina essa
carteira como destinatária e pague a partir de outra. Muitas transferências por dia? Compare
[staking e aluguel](/pt/learn/tron-energy-per-trx-staked/).

## GasFree na TronLink

A TronLink também suporta o GasFree: sem precisar de TRX, e a taxa é de 1,5 USDT por transferência. Só funciona para
USDT guardado num endereço GasFree separado. Para um destinatário que tem USDT, custa cerca do dobro da energia alugada;
para um que não tem, mais ou menos o mesmo ([como o GasFree funciona](/pt/learn/gasfree-tronlink-fee/)).

## Duas coisas para tomar cuidado

- **Ofertas de "energia grátis" que pedem uma assinatura.** Ninguém precisa da sua assinatura, da sua permissão nem da
  sua frase de recuperação para lhe dar energia. O endereço basta. Um pedido para assinar uma *aprovação* (approval) ou
  uma *atualização de permissão* é uma forma de levar os seus tokens
  ([como verificar](/pt/learn/revoke-tron-token-approval/)).
- **Os apps de imitação.** Instale a TronLink só a partir de tronlink.org ou do link de lá para a sua loja de apps.

*Fontes: a energia por transferência, contada em 19.661 transferências de USDT de 22 a 24 de dezembro de 2026: 80%
usaram 64.285 e 20% usaram 130.285. Os preços são os parâmetros atuais da rede. O nosso próprio preço está na página
Alugar.*
