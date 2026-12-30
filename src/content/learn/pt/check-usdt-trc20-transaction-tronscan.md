---
title: "Como verificar uma transação de USDT TRC-20 no Tronscan, e por que ela atrasa"
description: "Cole o TXID no Tronscan e olhe quatro campos: resultado, confirmações, destinatário e token. O que cada status significa e por que o USDT pode não aparecer."
updated: 2026-12-24
publish: 2027-01-21
tags: ["basics", "errors"]
section: safety
order: 1
figure:
  title: "lendo uma transferência de USDT no Tronscan"
  lines:
    - { l: "Result: SUCCESS + Confirmed", r: "o USDT chegou", tone: "ok" }
    - { l: "Success, ainda sem confirmação", r: "espere cerca de um minuto" }
    - { l: "Result: FAILED", r: "nada foi movido", tone: "bad" }
    - { l: "esse TXID não existe", r: "nunca foi enviada", tone: "bad" }
    - { l: "o que conferir sem falta", r: "destinatário e token", tone: "accent" }
---

**A resposta curta:** copie o hash da transação (TXID) da sua carteira ou corretora, cole na busca do
[Tronscan](https://tronscan.org) e veja o resultado. **Success e confirmada** significa que o USDT está no endereço do
destinatário e ninguém pode pegá-lo de volta. **Failed** significa que o USDT nunca saiu do lugar. Se nada for
encontrado, a transferência ainda não foi enviada.

## Onde encontrar o TXID

É uma sequência de 64 letras e números. Na carteira, abra a transferência no histórico: ela se chama TXID, Hash ou
Transaction ID, e costuma haver um link "Ver no Tronscan". Numa corretora, procure no histórico de saques; o TXID só
aparece quando a corretora de fato enviou a transferência.

Sem TXID? Pesquise o **endereço**, o seu ou o do destinatário, e abra a lista de transferências de tokens dele.

## Quatro coisas para olhar

1. **O resultado.** Success: o contrato fez o seu trabalho. Failed: não fez, e o motivo está escrito ao lado, na maioria
   das vezes `OUT_OF_ENERGY`.
2. **As confirmações.** Uma transferência entra num bloco em segundos e se torna definitiva quando 19 dos 27 produtores de
   blocos já construíram sobre ele. Cronometramos em 24 de dezembro de 2026: **de 54 a 57 segundos**.
3. **O endereço do destinatário.** Compare-o inteiro com o que você recebeu, não só o começo e o fim. Numa transferência
   de USDT, o "to" da transação é o próprio contrato do USDT, `TR7NHq…jLj6t`; o destinatário real está na linha de
   transferência do token, logo abaixo.
4. **O token e o valor.** O token tem que ser Tether USD com o contrato `TR7NHqjeKQxGTCi8q8ZY4pL8otSzgjLj6t`. Qualquer
   pessoa pode criar um token e chamá-lo de USDT.

## O que cada quadro significa

| o que você vê | o que significa | o que fazer |
| --- | --- | --- |
| success, confirmada | o USDT está naquele endereço | nada, a transferência está completa |
| success, sem confirmação | está num bloco, mas não é definitiva | espere um minuto |
| failed, `OUT_OF_ENERGY` | faltou energia ou TRX | [consiga energia](/pt/learn/tron-out-of-energy-error/) e envie de novo |
| failed, `REVERT` | o contrato recusou | confira o saldo; o endereço pode estar [congelado](/pt/learn/usdt-blacklist-check-frozen-address/) |
| nada encontrado | a transferência não foi enviada | confira o TXID, a rede, ou espere a corretora |

Falhas são raras: das 19.699 transferências de USDT que lemos em blocos de 22 a 24 de dezembro de 2026, 38 falharam, uma
em cerca de 500.

## O Tronscan diz success, mas o USDT não está lá

Então a transferência está feita, e a questão é onde olhar.

- **A corretora espera antes de creditar.** Ela conta confirmações, em geral de uma a algumas dezenas, e pode segurar o
  primeiro depósito para uma verificação. Dê 30 minutos, depois escreva para o suporte com o TXID.
- **O valor está abaixo do depósito mínimo da corretora.** Depósitos pequenos podem nem ser creditados.
- **A carteira não mostra o token.** O USDT está no endereço, mas o app o esconde. Adicione USDT (TRC20) na lista de
  tokens. Se o Tronscan mostra o saldo, o dinheiro está lá.
- **A rede errada foi escolhida.** Um endereço que começa com `0x` nunca vai estar no Tronscan: procure no Etherscan ou
  no BscScan ([o que dá para recuperar](/pt/learn/usdt-sent-to-wrong-address-or-network/)).
- **Foi para um endereço parecido.** Compare caractere por caractere com o que você recebeu.

## Alguém mostra uma transferência que não existe

Um print não prova nada. Peça o TXID e abra você mesmo, digitando o endereço do Tronscan à mão: existem sites falsos de
exploradores. Confira os quatro campos acima, principalmente se o destinatário é o seu endereço e se a transferência está
confirmada. Até lá, não entregue a mercadoria nem o dinheiro.

*Como medimos: a finalidade é a distância entre o bloco mais novo e o mais novo irreversível, lida 12 vezes em 24 de
dezembro de 2026. Falhas: 24 `OUT_OF_ENERGY` e 14 `REVERT` em 240 blocos de 22 a 24 de dezembro.*
