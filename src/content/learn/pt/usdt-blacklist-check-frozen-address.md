---
title: "Um endereço de USDT está congelado? Como consultar a lista negra da Tether na TRON"
description: "A Tether pode congelar USDT em qualquer endereço TRON: 8.738 estão congelados hoje. Como verificar um de graça, o que o congelamento bloqueia e o que fazer."
updated: 2026-12-24
publish: 2027-02-04
tags: ["safety", "basics"]
section: safety
order: 5
figure:
  title: "congelamentos de USDT na TRON, 24 de dezembro de 2026"
  lines:
    - { l: "endereços congelados desde 2020", r: "9.748" }
    - { l: "ainda congelados", r: "8.738", tone: "bad" }
    - { l: "congelados nos últimos 30 dias", r: "419", tone: "bad" }
    - { l: "descongelados, ao todo", r: "1.024 vezes", tone: "ok" }
    - { l: "USDT destruído após congelamento", r: "1,18 bilhão", tone: "bad" }
    - { l: "verificar um endereço", r: "grátis, sem carteira", tone: "accent" }
---

**A resposta curta:** abra o contrato do USDT no
[Tronscan](https://tronscan.org/#/contract/TR7NHqjeKQxGTCi8q8ZY4pL8otSzgjLj6t), vá em Contract e depois em Read Contract,
encontre `isBlackListed`, cole o endereço e execute. **True** (ou 1) significa que a Tether o congelou. **False** (ou 0)
significa que ele não está congelado agora. É grátis, e você não conecta nenhuma carteira.

## O que é um congelamento

O USDT é um contrato que a Tether controla, e o contrato tem uma lista negra. A Tether pode incluir qualquer endereço
nela, em geral a pedido da polícia, de um tribunal ou de uma lista de sanções. A rede TRON não faz isso e não pode
desfazer.

Para quem tem o endereço, fica assim:

| ação | num endereço congelado |
| --- | --- |
| enviar USDT | falha, seja qual for a taxa |
| receber USDT | funciona, e o USDT novo também fica travado |
| enviar TRX e outros tokens | funciona |
| manter o saldo de USDT | ele continua aparecendo, até a Tether destruí-lo |

Energia, TRX ou outro app de carteira não ajudam: é o próprio contrato que recusa.

## Quão comum é

Lemos todos os congelamentos que o contrato do USDT na TRON registrou desde junho de 2020.

| ano | congelamentos |
| --- | --- |
| 2020–2021 | 38 |
| 2022 | 315 |
| 2023 | 275 |
| 2024 | 1.225 |
| 2025 | 3.509 |
| 2026, até 24 de dezembro | 4.425 |

São 9.787 congelamentos de 9.748 endereços: alguns foram congelados duas vezes. No último mês foram cerca de 14 por dia.
Perto dos milhões de endereços que têm USDT, é raro, mas desde 2024 cresce todo ano.

- **Alguns são retirados.** Houve 1.024 remoções, 732 delas em 2026. Metade levou menos de 49 dias.
- **Alguns terminam de vez.** A Tether destruiu o USDT de endereços congelados 1.359 vezes, 1,18 bilhão no total, em
  geral para emiti-lo de novo para outra pessoa. Metade disso veio em até 153 dias depois do congelamento.

## Como verificar um endereço, passo a passo

1. Copie o endereço. Ele começa com `T`.
2. Abra o contrato do USDT no Tronscan: `TR7NHqjeKQxGTCi8q8ZY4pL8otSzgjLj6t`. Compare o endereço inteiro do contrato,
   porque existem tokens USDT falsos.
3. Contract → Read Contract → `isBlackListed`.
4. Cole o endereço, execute a consulta, leia true ou false.

**Verifique antes de um negócio grande ou incomum**: antes de aceitar USDT de um desconhecido, comprá-lo em dinheiro
vivo ou enviar uma quantia alta. Verifique também o endereço **para** o qual você envia: USDT enviado a um endereço
congelado fica travado para os dois. Nós mesmos fazemos essa verificação, e a [nossa loja de energia](/pt/buy-tron-energy/)
se recusa a vender energia para um endereço congelado, porque a transferência falharia.

## O que a verificação não diz

Um "false" quer dizer "não congelado neste momento". Ele não diz de onde o USDT veio. Se USDT roubado passar por você, o
congelamento pode vir depois. As "verificações AML" pagas dão uma nota de risco, que é uma estimativa, não uma promessa.

**Cuidado com verificadores falsos.** Uma verificação de verdade só precisa do endereço. Um site ou bot que pede para
conectar a carteira, assinar algo ou mandar um pagamento de teste para "verificar se o seu USDT está limpo" existe para
levá-lo.

## Se o seu próprio endereço foi congelado

1. **Não envie mais USDT para ele**, e avise quem lhe paga.
2. **Mova o seu TRX e os outros tokens**, se precisar deles. Eles não estão congelados.
3. **Junte os documentos**: de onde veio o USDT, contratos, extratos de corretora, mensagens, hashes de transações.
4. **Escreva para a Tether** pelo tether.to e pergunte qual autoridade pediu o congelamento. Se houver uma, a resposta
   está lá, e um advogado ajuda.
5. **Não pague ninguém que prometa descongelar.** Só a Tether pode tirar um endereço da lista.

*Como medimos: todos os eventos `AddedBlackList`, `RemovedBlackList` e `DestroyedBlackFunds` do contrato do USDT na
TRON, de 26 de junho de 2020 a 24 de dezembro de 2026. Um endereço conta como ainda congelado quando o seu último evento
é um congelamento. Testamos a própria verificação num endereço congelado e num limpo.*
