---
title: "Taxa de USDT TRC-20 na Trust Wallet: por que 6 ou 13 TRX e como pagar menos"
description: "Enviar USDT TRC-20 pela Trust Wallet queima 6,43 TRX, ou 13,03 se o destinatário não tem USDT. O que faz o aluguel da Tronify no app e como pagar menos."
updated: 2026-12-24
publish: 2026-12-28
tags: ["fees", "energy"]
section: send
order: 5
figure:
  title: "USDT TRC-20 pela Trust Wallet"
  lines:
    - { l: "o destinatário tem USDT", r: "6,43 TRX", tone: "bad" }
    - { l: "o destinatário não tem", r: "13,03 TRX", tone: "bad" }
    - { l: "aluguel do próprio app (Tronify)", r: "até 40% menos" }
    - { l: "energia já na sua carteira", r: "0 TRX", tone: "ok" }
    - { l: "aluguel na troniti, antes de enviar", r: "2,5 TRX", tone: "accent" }
---

**A resposta curta:** quem define essa taxa não é a Trust Wallet, é a rede TRON. Sem energia no seu
endereço, uma transferência de USDT queima **6,43 TRX** se o destinatário já tem USDT e **13,03 TRX** se
não tem nenhum. Some 0,345 TRX se você já enviou algo hoje. Se houver energia no seu endereço, a rede a usa
primeiro e não queima nada por essa parte.

## O que significa a taxa na tela

| a taxa que você vê | por quê |
| --- | --- |
| cerca de 6,4 TRX | o destinatário tem USDT; sua carteira não tem energia |
| cerca de 6,8 TRX | o mesmo, e a largura de banda grátis de hoje já acabou |
| cerca de 13 TRX | o saldo de USDT do destinatário está zerado agora |
| cerca de 3–4 TRX, ou um valor em USDT | a Trust Wallet está alugando a energia para você |
| 0, ou 0,345 TRX | sua carteira já tem energia suficiente |

O valor enviado não muda nada: 5 USDT e 50.000 USDT precisam da mesma energia. O que dobra a taxa é o saldo
do destinatário. Gravar um primeiro saldo de USDT no contrato custa 130.285 de energia em vez de 64.285
([como a taxa se forma](/pt/learn/usdt-trc20-transfer-fee/)).

## A Trust Wallet pode alugar a energia sozinha

Desde 31 de outubro de 2025, a Trust Wallet trabalha com a Tronify, um provedor de energia. Quando alugar sai
mais barato que queimar, o app faz isso dentro da tela normal de Enviar, escolhe TRX ou USDT como forma de
pagamento e mostra o total antes de você confirmar. A Trust Wallet diz que a economia é de
[até 40%](https://trustwallet.com/blog/announcements/smarter-tron-transfers). Numa transferência de
6,43 TRX, isso dá cerca de 3,9 TRX.

É um bom padrão: não há nada para configurar. Mas não é o menor preço. Este mês, os provedores mais baratos
pediram em média cerca de 1,5 TRX pela mesma energia ([os preços agora](/pt/tron-energy-price/)).

**“Renting energy with Tronify has failed.”** Desta vez o app não conseguiu a energia. Seus USDT não saíram
do lugar. Você pode enviar com a taxa normal da rede, se tiver TRX suficiente (6,43 ou 13,03, mais 0,35),
tentar de novo mais tarde ou colocar energia na carteira você mesmo, como mostramos abaixo.

## Como pagar menos: primeiro a energia, depois Enviar

1. **Veja o destinatário** no [Tronscan](https://tronscan.org). Algum USDT lá: você precisa de 65.000 de
   energia. Zero: 131.000.
2. **Alugue a energia a partir do mesmo endereço da Trust Wallet.** Em
   [Alugar energia TRON](/pt/rent-tron-energy/), envie 2,5 TRX por 65.500 de energia, ou 5 TRX por 131.000.
   Ela chega na carteira que pagou em cerca de 15 segundos e fica por uma hora. Sem conta e sem conectar a
   carteira.
3. **Abra Enviar de novo** para o app recalcular a taxa, e confira antes de confirmar.
4. Envie os USDT dentro dessa hora.

Deixe cerca de 0,5 TRX a mais: o pagamento da energia usa parte da sua largura de banda grátis do dia, então
a transferência de USDT vai queimar 0,345 TRX. A transferência inteira custa então cerca de 2,85 TRX em vez de
6,43.

## Nenhum TRX na Trust Wallet

Mesmo assim dá para enviar. A energia pode ser comprada **para** o seu endereço e paga de qualquer outra
carteira: em [Comprar energia TRON](/pt/buy-tron-energy/), informe o endereço da sua Trust Wallet como
destinatário. Se o endereço nunca recebeu TRX, ele precisa ser ativado antes
([as três formas de enviar USDT sem TRX](/pt/learn/send-usdt-without-trx/)).

## Antes de confirmar

- **A rede é a TRON.** O endereço começa com `T`, e o token está marcado como TRC20. USDT na BNB Smart Chain
  ou na Ethereum é outro token, com outra taxa.
- **O endereço foi copiado do destinatário**, não do seu histórico de transações: golpistas plantam ali
  endereços parecidos ([como verificar um endereço](/pt/learn/usdt-trc20-address/)).
- **Há energia ou TRX suficiente.** Uma transferência que fica sem energia falha, e a energia e o TRX que ela
  usou se perdem ([quanto custa uma transferência que falha](/pt/learn/tron-out-of-energy-error/)).

*Fontes: a energia por transferência e o preço da queima são lidos on-chain (24 de dezembro de 2026: 100 SUN
por unidade de energia). O recurso da Tronify é como a Trust Wallet o descreve, página atualizada em 19 de
agosto de 2026. Os preços dos provedores são nossas leituras de hora em hora nas últimas quatro semanas.*
