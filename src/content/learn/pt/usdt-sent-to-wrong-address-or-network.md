---
title: "Enviou USDT para o endereço ou a rede errada? O que dá para recuperar"
description: "Uma transferência na TRON não pode ser cancelada, mas o USDT nem sempre se perde. Seis casos: rede errada, o seu endereço, corretora, estranho, o contrato."
updated: 2026-12-24
publish: 2027-03-08
tags: ["errors", "safety"]
section: safety
order: 4
figure:
  title: "o USDT foi para o lugar errado"
  lines:
    - { l: "o seu endereço, outra rede", r: "em geral volta a ser seu", tone: "ok" }
    - { l: "uma corretora, rede ou token errado", r: "muitas vezes, com taxa" }
    - { l: "o endereço de um estranho", r: "só se ele devolver", tone: "bad" }
    - { l: "o próprio contrato do USDT", r: "quase nunca", tone: "bad" }
    - { l: "\"serviços de recuperação\"", r: "nunca pague adiantado", tone: "accent" }
---

**A resposta curta:** ninguém pode cancelar uma transferência na TRON, nem o Tronscan nem a sua carteira. O que importa é
**quem tem a chave do endereço** para onde o USDT foi. Se é você, o dinheiro está lá, só que em outra rede. Se é uma
corretora, o suporte dela muitas vezes consegue devolver, cobrando uma taxa. Se é um estranho, só ele pode.

Primeiro, abra a transferência no explorador e veja: [se ela deu certo](/pt/learn/check-usdt-trc20-transaction-tronscan/),
para qual endereço foi e em qual rede. Uma transferência que falhou não moveu nada.

## Caso 1. A sua própria carteira, a rede errada

*Você sacou pela BNB Smart Chain e esperava a TRON.* A corretora teria pedido um endereço `0x…`, então você provavelmente
colou um da sua própria carteira. O USDT está lá: abra a mesma carteira, mude para essa rede e adicione o token USDT. Para
movê-lo, você precisa de um pouco da moeda dessa rede: BNB, ETH ou outra.

Os endereços `0x…` da Ethereum, BNB Smart Chain, Polygon, Arbitrum e redes parecidas compartilham uma única chave, então
qualquer um deles serve. Um endereço `T…` é gerado da mesma frase de recuperação, mas do seu próprio jeito: procure o USDT
na rede que você de fato escolheu.

## Caso 2. Um endereço de depósito de corretora, a rede ou o token errado

A corretora tem a chave, então é uma questão das regras e do preço dela. Procure "depósito não creditado" ou "recuperação"
na central de ajuda e tenha o TXID em mãos. Por exemplo, a tabela da KuCoin fala em 80 USDT para um token que ela não
lista, numa rede suportada, e em 200–500 USDT para uma rede não suportada. Nenhuma delas promete sucesso.

Se o valor for menor que a taxa, não vale a pena.

## Caso 3. Um depósito na corretora abaixo do mínimo

Algumas corretoras somam os depósitos pequenos até chegar ao mínimo, outras simplesmente não os creditam. Leia as regras de
depósito da corretora antes de enviar mais. Em dezembro de 2026, o mínimo era de 1 USDT na KuCoin e na HTX e de 0,01 na
Binance e na Bitget.

## Caso 4. O endereço de um estranho

Só o dono desse endereço pode mandar o USDT de volta.

- Se você sabe quem é, escreva para ele com o TXID.
- Se é um endereço do seu histórico que só parece o certo, ele é de um golpista
  ([como o truque funciona](/pt/learn/usdt-trc20-address/)). Vá à polícia rápido, com o TXID, e mande o mesmo para a Tether
  e para a corretora para onde o dinheiro vai em seguida. A Tether pode congelar USDT, em geral a pedido da polícia: na TRON
  ela congelou 419 endereços só no último mês.

Um erro de digitação ao acaso é quase impossível: um endereço TRON tem um dígito verificador, e a carteira recusa um
endereço digitado errado.

## Caso 5. O contrato do USDT ou outro contrato

As pessoas copiam `TR7NHq…jLj6t`, o endereço do token, em vez do endereço do destinatário. Em 24 de dezembro de 2026
havia 909.257 USDT nele. Ninguém tem a chave desse endereço. A Tether diz que pode ajudar na recuperação "em certos casos
limitados e a seu exclusivo critério", cobrando uma taxa. Para uma quantia grande, escreva para eles pelo tether.to. Para
uma pequena, considere perdida.

## Caso 6. Um endereço que nunca foi usado

Não há nada errado. É possível receber USDT num endereço que não está ativado. Se ele é seu,
[envie um pouco de TRX para ele](/pt/learn/do-you-need-trx-to-receive-usdt/), e ele vai funcionar.

## Cuidado com os "serviços de recuperação"

Depois de um erro assim, aparecem rápido pessoas prometendo "reverter a transação": nos comentários, nos chats, em mensagens
privadas. Elas não conseguem. Querem um pagamento adiantado, a sua frase de recuperação ou a sua assinatura. Os únicos que
podem de fato devolver o dinheiro são o dono do endereço, a corretora e, raramente, a Tether.

## Para que não aconteça de novo

1. A rede e o endereço batem: `T…` significa TRON, `0x…` não.
2. Compare o endereço inteiro depois de colar.
3. Para um destinatário novo, [envie primeiro um valor pequeno](/pt/learn/withdraw-usdt-from-exchange-to-wallet/).

*Fontes: a tabela de taxas de recuperação da KuCoin (atualizada em 16 de dezembro de 2025) e a página de taxas da Tether,
lidas em 24 de dezembro de 2026; os mínimos de depósito, dos dados públicos das corretoras; o saldo do contrato e o número
de congelamentos, on-chain.*
