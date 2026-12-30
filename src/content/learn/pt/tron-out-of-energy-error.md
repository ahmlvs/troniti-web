---
title: "OUT_OF_ENERGY na TRON: por que uma transferência de USDT falhou e quanto custou"
description: "Uma transferência que falha com OUT_OF_ENERGY não move USDT, mas gasta a energia e os TRX. Falhas reais on-chain, quanto cada uma perdeu e como evitar."
updated: 2026-12-10
tags: ["errors", "fees"]
section: send
order: 2
figure:
  title: "uma falha real, 8 dez 2026"
  lines:
    - { l: "o destinatário não tinha USDT", r: "precisa de 130.285" }
    - { l: "o remetente tinha", r: "65.004 de energia + 1 TRX" }
    - { l: "resultado", r: "OUT_OF_ENERGY ✗", tone: "bad" }
    - { l: "USDT movidos", r: "0", tone: "bad" }
    - { l: "gasto mesmo assim", r: "65.004 de energia + 1 TRX", tone: "bad" }
    - { l: "o que teria funcionado", r: "131.000 de energia · 5 TRX", tone: "accent" }
---

*Precisa de energia agora? [Alugue energia TRON](/pt/rent-tron-energy/): 2,5 TRX para uma
transferência para um endereço que tem USDT, 5 TRX para uma para um endereço que não tem. Depois
envie de novo.*

Você enviou USDT na TRON, a carteira mostrou uma taxa e a transação voltou como **falha**. O
Tronscan diz `OUT_OF_ENERGY`. Seus USDT continuam na carteira — mas os TRX ou a energia que você
tinha se foram.

Veja o que aconteceu, quanto custou para quem passou por isso nesta semana e como garantir que a
próxima transferência passe.

## O que significa OUT_OF_ENERGY

Uma transferência de USDT é uma chamada a um contrato inteligente, e a chamada é paga em
**energia**: 64.285 para uma transferência para um endereço que tem USDT, 130.285 para um que não
tem ([por que a diferença](/pt/learn/usdt-trc20-transfer-fee/)).

A rede tira essa energia de três lugares, nesta ordem:

1. a energia da sua carteira — em staking ou alugada;
2. TRX queimados da sua carteira, a 0,0001 TRX por unidade de energia que faltar;
3. mas nunca mais TRX do que o **limite de taxa** (fee limit) da transação, o teto que a sua
   carteira define para o que uma chamada pode queimar.

Se os três juntos não cobrem a chamada, ela fica sem energia no meio do caminho. O contrato para, os
USDT não se movem e a transação é registrada como falha com `OUT_OF_ENERGY`.

## Por que uma transferência que falhou ainda custa

A energia foi gasta para executar o contrato até o ponto em que ele parou — então não é devolvida.
Uma transferência que falha com `OUT_OF_ENERGY` consome **tudo o que pode**: toda a energia da
carteira e os TRX que ela tinha permissão para queimar. A largura de banda é paga normalmente.

## Falhas reais, medidas

Lemos 14.408 transferências de USDT em 200 blocos espalhados entre 8 e 10 de dezembro de 2026. Dez
falharam com `OUT_OF_ENERGY`, cerca de uma em 1.400. Juntas, gastaram 40,8 TRX e quase 130.000 de
energia, e não moveram USDT nenhum. Cinco delas:

| o que a carteira tinha | o que a transferência precisava | o que perdeu |
| --- | --- | --- |
| 65.004 de energia, 1 TRX | 130.285 — o destinatário não tinha USDT | toda a energia e o 1 TRX ([tx](https://tronscan.org/#/transaction/50fd44cb78507e0b62ffdd38684dc9246936dce893b668abcb3ef8d360b25204)) |
| sem energia, 14,29 TRX, duas assinaturas | 130.285 — depois da taxa de multiassinatura de 1 TRX e 0,41 de largura de banda, faltaram 0,15 TRX | 14,29 TRX ([tx](https://tronscan.org/#/transaction/b3d0f901c6a42a1264eb3f1e7a14713212f9c6731ffb5b53948df02b8d31d284)) |
| sem energia, 9,55 TRX | 130.285 — TRX suficientes para quem tem USDT, não para este | 9,55 TRX ([tx](https://tronscan.org/#/transaction/b24f2c56f9eb474538cc7bf9ebd01c8dac2f914bc1e0a8e8011beb3c925f80fd)) |
| 64.255 de energia, sem TRX | pelo menos 64.285 — faltaram 30 de energia | os 64.255 de energia ([tx](https://tronscan.org/#/transaction/6c75b83e7f8d720beabceca85d7220289e05dd36fe914396322ffc482910450b)) |
| sem energia, 3,97 TRX | pelo menos o equivalente a 6,43 TRX | 3,97 TRX ([tx](https://tronscan.org/#/transaction/6956bf89382bf8570c7d032199132f188c5080e1841f9476fd0fcfc14a869ebe)) |

Quatro padrões se destacam:

- **Nenhuma das dez chegou ao limite de taxa.** Os limites iam de 30 a 225 TRX, bem acima do que as
  transferências queimaram. Todas simplesmente ficaram sem energia e sem TRX.
- **O destinatário não tinha USDT.** Em três das cinco acima, o remetente tinha o suficiente para
  uma transferência normal — cerca de um pacote de 65.000, ou 9,5 TRX —, mas o saldo do destinatário
  era zero, o que dobra a energia. Esse endereço pode muito bem ter tido USDT antes: o que conta é o
  saldo no momento da transferência.
- **Faltou um fio, perdeu tudo.** Faltar 30 de energia, ou 0,15 TRX, custa o mesmo que faltar tudo:
  a tentativa inteira é gasta.
- **As taxas saem primeiro.** Uma transação assinada por mais de uma chave paga uma taxa de
  multiassinatura de 1 TRX, e uma com nota (memo), uma taxa de memo de 1 TRX, antes de qualquer TRX
  ser queimado por energia. A carteira de 14,29 TRX acima teria conseguido sem esse 1 TRX.

## Como resolver

**1. Descubra do que a transferência precisa.** Abra o destinatário no
[Tronscan](https://tronscan.org) e veja o saldo de USDT. Algum USDT: 64.285 de energia. Zero:
130.285. Na dúvida: conte com 130.285.

**2. Coloque a energia na carteira que envia.** Energia alugada é o jeito mais barato: nesta semana,
65.000 de energia por uma hora custaram cerca de 1–2 TRX nos provedores mais baratos ([preços de
hoje](/pt/tron-energy-price/)). Em [Alugar energia TRON](/pt/rent-tron-energy/), envie 2,5 TRX por
65.500 de energia ou 5 TRX por 131.000 a partir da carteira que vai enviar os USDT; a energia chega
em cerca de 15 segundos e dura uma hora. Para outra carteira, ou uma quantidade exata, use a
[calculadora de energia](/pt/buy-tron-energy/).

**3. Ou mantenha TRX suficientes.** Sem energia nenhuma, a carteira precisa poder queimar 6,43 TRX
(13,03 para um destinatário sem USDT), mais cerca de 0,35 TRX de largura de banda se já enviou uma
transação hoje, mais 1 TRX se a carteira for multiassinatura ou a transferência tiver um memo. Tenha
um pouco mais do que isso.

**4. Envie de novo.** A transferência que falhou não moveu nada, então não há nada a desfazer ou
cancelar. Quando a carteira tiver energia ou TRX suficientes, envie a mesma transferência de novo. O
que a que falhou gastou não é reembolsado.

**5. Se o problema é o limite de taxa.** Não foi em nenhuma das falhas que encontramos, mas um app
ou um script pode definir o próprio limite. Um limite abaixo do que a transferência queimaria falha
do mesmo jeito; então, sem energia, ele precisa ser de pelo menos 13,03 TRX para um destinatário sem
USDT.

## Não é OUT_OF_ENERGY: REVERT

Uma transferência também pode falhar com `REVERT`. É o contrato do USDT recusando a chamada — por
exemplo, ao enviar mais USDT do que a carteira tem, ou de um endereço que a Tether congelou. Aí a
energia não ajuda. Falha cedo e custa menos: na nossa amostra, cada `REVERT` usou 8.624 de energia,
o que dá 0,86 TRX queimados sem energia, mais a largura de banda.

*Como medimos: cada chamada `transfer` ao contrato do USDT em 200 blocos da mainnet, um a cada 300
entre 8 e 10 de dezembro de 2026, lidas com seus recibos em um nó completo da TronGrid. Os números
da tabela são o recibo de cada transação; siga os links para vê-los no Tronscan.*
