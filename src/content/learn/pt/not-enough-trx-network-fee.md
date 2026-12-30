---
title: "“TRX insuficiente para cobrir a taxa de rede”: o que fazer"
description: "A sua carteira tem USDT, mas diz que falta TRX para a taxa de rede. Quanto TRX falta, por que o USDT não paga essa taxa e quatro formas de enviar."
updated: 2026-12-24
publish: 2027-01-14
tags: ["errors", "fees"]
section: send
order: 7
figure:
  title: "“TRX insuficiente para a taxa de rede”"
  lines:
    - { l: "os USDT se perderam?", r: "não, nada foi enviado", tone: "ok" }
    - { l: "TRX necessário", r: "6,8 ou 13,4", tone: "bad" }
    - { l: "alugar a energia", r: "cerca de 3 TRX", tone: "accent" }
    - { l: "energia paga de outra carteira", r: "0 TRX na sua", tone: "ok" }
---

**O que significa:** os seus USDT estão seguros, nada foi enviado. A carteira calculou a taxa da rede TRON, viu
que você tem menos TRX do que isso e parou. Você precisa de **6,8 TRX** na carteira para enviar USDT a um endereço
que já tem USDT, ou de **13,4 TRX** para um que não tem nenhum. Ou você pode enviar com **cerca de 3 TRX**, ou até
sem nenhum, se a carteira tiver energia.

A taxa só pode ser paga em TRX. A rede não a desconta dos seus USDT, por mais que você tenha.

## Encontre o seu caso

| o que você tem | a saída mais rápida |
| --- | --- |
| algum TRX, mas menos de 6,8 | alugar energia: 2,5 TRX, mais 0,35 de largura de banda |
| nenhum TRX aqui, mas TRX em outra carteira ou com um amigo | comprar energia para este endereço e pagar de lá |
| nenhum TRX em lugar nenhum, USDT numa corretora | sacar alguns TRX da corretora para este endereço |
| ninguém a quem pedir, e você vai receber USDT de novo | GasFree: a taxa é cobrada em USDT |

### 1. Você tem cerca de 3 TRX

Envie 2,5 TRX desta carteira em [Alugar energia TRON](/pt/rent-tron-energy/). Em cerca de 15 segundos chegam
65.500 de energia, o suficiente para uma transferência a um endereço que tem USDT. Depois abra Enviar de novo. Se o
destinatário não tem USDT, você precisa de 131.000 de energia, que custam 5 TRX.

### 2. Você não tem TRX nesta carteira

A energia pode ser comprada para qualquer endereço ativado e paga de qualquer outro: em
[Comprar energia TRON](/pt/buy-tron-energy/), informe o seu endereço como destinatário. Com energia e a largura de
banda grátis do dia, a transferência precisa de 0 TRX.

### 3. Coloque TRX

A forma mais simples, e a mais cara: 7 TRX para um destinatário com USDT, 14 TRX para um sem
([onde conseguir](/pt/learn/how-to-get-trx-for-fees/)).

### 4. GasFree

A TronLink e algumas outras carteiras podem cobrar a taxa em USDT. Isso só funciona para USDT que está num endereço
GasFree separado, então não vai liberar os USDT que você está vendo agora
([quanto custa](/pt/learn/gasfree-tronlink-fee/)).

## “Mas eu tenho TRX”

A mensagem aparece muitas vezes numa carteira que tem algum. Os motivos de sempre:

- **O saldo de USDT do destinatário está zerado.** A taxa é de 13,03 TRX, não 6,43. Confira o endereço no
  [Tronscan](https://tronscan.org).
- **O seu TRX está em staking.** O TRX em staking é seu, mas a taxa não sai dele. Por outro lado, TRX em staking
  para energia gera energia todo dia; se estiver em staking para largura de banda, não ajuda com USDT.
- **A carteira guarda uma reserva.** Algumas carteiras pedem bem mais que a taxa. A página de ajuda da Binance nos
  EUA descreve uma carteira pedindo [13,5 ou 26,7 TRX a mais](https://support.binance.us/en/articles/18573176-sending-usdt-on-tron-trx-fees-minimums-and-the-reserve).
  Esses números batem com o preço da energia antes de 29 de agosto de 2025, quando era de 210 SUN; hoje é 100. A
  rede vai queimar 6,43 ou 13,03, mas a carteira não deixa começar com menos do que ela quer. Energia no endereço
  costuma baixar o que ela pede.
- **O TRX está em outro endereço ou em outra rede.** Um app de carteira pode ter vários endereços TRON. O TRX
  precisa estar naquele que tem os USDT.
- **Você está enviando TRX na mesma operação.** O valor e a taxa juntos precisam caber no saldo.

## Se a carteira deixou enviar e a transferência falhou

Esse é outro caso. A transferência começou, o TRX acabou no meio do caminho, e o que ela queimou se perdeu. Na
nossa amostra de 19.699 transferências de USDT de 22 a 24 de dezembro de 2026, isso aconteceu com 24
([quanto custa e como resolver](/pt/learn/tron-out-of-energy-error/)).

## Não pague ninguém para “desbloquear” a carteira

Uma taxa que falta não é um bloqueio. Se um “atendente do suporte” pede que você envie TRX para descongelar os
seus USDT, ou pede a sua frase de recuperação para ajudar, é golpe. O mesmo vale para carteiras compartilhadas em
chats que têm USDT e “só precisam de um pouco de TRX”
([como essa armadilha funciona](/pt/learn/tron-multisig-scam/)).

*Números: a energia por transferência e os preços da queima são da própria rede, lidos em 24 de dezembro de 2026.*
