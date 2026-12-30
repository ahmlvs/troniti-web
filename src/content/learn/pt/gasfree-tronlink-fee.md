---
title: "GasFree na TronLink: a taxa, como funciona e quando compensa"
description: "O GasFree envia USDT TRC-20 sem TRX e cobra a taxa em USDT: 1,5 por transferência, 3 na primeira. Quando sai melhor que pagar em TRX, e quando não."
updated: 2026-12-24
publish: 2027-01-25
tags: ["fees", "basics"]
section: send
order: 11
figure:
  title: "uma transferência de USDT, 24 de dezembro de 2026"
  lines:
    - { l: "GasFree", r: "1,5 USDT ≈ 5,2 TRX" }
    - { l: "GasFree, na primeira vez", r: "3 USDT ≈ 10,5 TRX", tone: "bad" }
    - { l: "queimar TRX, o destinatário tem USDT", r: "6,43 TRX", tone: "bad" }
    - { l: "queimar TRX, o destinatário não tem", r: "13,03 TRX", tone: "bad" }
    - { l: "energia alugada, para os mesmos dois", r: "2,5 / 5 TRX", tone: "accent" }
---

**A resposta curta:** o GasFree permite enviar USDT na TRON sem ter TRX nenhum. A taxa sai do próprio USDT: **1,5 USDT
por transferência, e 3 USDT na primeira**. Serve para você se não quer nunca mexer com TRX. Se você tem algum TRX, alugar
energia custa cerca de metade quando o destinatário já tem USDT, e mais ou menos o mesmo quando não tem.

## O que é o GasFree

Você assina a transferência na sua carteira, sem enviar uma transação. Um retransmissor a envia por você, paga a energia
e a largura de banda da rede e fica com uma taxa em USDT. A TronLink suporta, e várias outras carteiras também.

O USDT precisa estar num **endereço GasFree** separado. A sua carteira o mostra ao lado do endereço comum. É um pequeno
contrato inteligente ligado à sua chave: a mesma frase de recuperação o controla, e ele só move fundos quando você assina.

## Quanto custa

Lemos 50 transferências GasFree seguidas em 24 de dezembro de 2026. 45 pagaram 1,5 USDT e cinco pagaram 3 USDT: uma
primeira transferência também cria o seu endereço GasFree. A taxa era a mesma dez dias antes, em 400 transferências.

| | GasFree | queimar TRX | energia alugada |
| --- | --- | --- | --- |
| o destinatário tem USDT | 1,5 USDT (US$ 1,50) | 6,43 TRX (US$ 1,85) | 2,5 TRX (US$ 0,72) |
| o destinatário não tem | 1,5 USDT (US$ 1,50) | 13,03 TRX (US$ 3,74) | 5 TRX (US$ 1,44) |
| precisa de TRX | não | sim | sim |

Dólares a US$ 0,287 por TRX. A taxa é fixa, então é a mesma para 10 USDT e para 100.000. Ela também não depende do preço
do TRX: com o TRX abaixo de cerca de US$ 0,23, queimar TRX para um destinatário com USDT passa a sair mais barato que o
GasFree.

## Quando o GasFree é a escolha certa

- **Você só tem USDT** e não quer comprar TRX.
- **Você paga endereços novos com frequência.** A energia em dobro para um destinatário sem USDT é problema do
  retransmissor, não seu.
- **Você envia raramente** e prefere uma taxa que conhece de antemão.

## Quando não é

- **O seu USDT está no endereço comum.** Ele precisa ser movido para o endereço GasFree antes, e isso é uma transferência
  normal, que precisa de energia ou TRX. Para USDT que já está travado, veja
  [como enviá-lo sem TRX](/pt/learn/send-usdt-without-trx/).
- **Você envia valores pequenos.** 1,5 USDT em 10 são 15%.
- **Você envia muito.** Dez transferências são 15 USDT, cerca de 52 TRX. As mesmas dez com energia alugada são 25 TRX,
  quando os destinatários têm USDT.

## Antes de usar o endereço GasFree

1. **Receba primeiro um valor pequeno** e depois envie-o adiante. A primeira taxa de 3 USDT é o preço do teste.
2. **Envie para ele só tokens suportados.** Para os outros, o GasFree tem uma página de saque separada,
   gasfree.io/withdraw.
3. **Deixe espaço para a taxa.** O endereço precisa do valor mais 1,5 USDT. Para esvaziá-lo, envie o saldo menos a taxa.
4. **Saiba em que você está confiando.** A transferência passa pelo contrato do GasFree, que o dono pode atualizar, e nas
   nossas amostras um único retransmissor enviou todas as transferências. Se ele parar, o seu USDT continua seu, mas fica
   esperando. Para economias grandes, um endereço comum é mais simples.
5. **Confira o endereço com os olhos.** Ele começa com `T` como qualquer outro, então copie-o da carteira, não do seu
   histórico.

## O caminho mais barato se você tem um pouco de TRX

Envie 2,5 TRX da sua carteira em [Alugar energia TRON](/pt/rent-tron-energy/), e 65.500 de energia chegam em cerca de 15
segundos. Para um destinatário sem USDT, envie 5 TRX. Depois faça uma transferência normal de USDT dentro da hora. Deixe
cerca de 0,5 TRX para a largura de banda. Nenhum TRX? [Compre energia](/pt/buy-tron-energy/) para o seu endereço a partir
de qualquer outra carteira.

*Como medimos: as 50 transferências GasFree mais recentes em 24 de dezembro de 2026, das 20:10 às 20:13 UTC, e 400 em 14
de dezembro, lidas on-chain. A taxa é o que cada uma pagou ao retransmissor.*
