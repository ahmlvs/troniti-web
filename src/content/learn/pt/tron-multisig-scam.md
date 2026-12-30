---
title: "O golpe da multiassinatura na TRON: uma carteira com USDT que você não consegue mover"
description: "Um desconhecido compartilha a frase de uma carteira TRON cheia de USDT e pede TRX para a taxa. Por que é armadilha, e o que fazer se as suas permissões mudaram."
updated: 2026-12-24
publish: 2027-03-25
tags: ["security", "safety"]
section: safety
order: 6
figure:
  title: "a carteira que é isca"
  lines:
    - { l: "a frase de recuperação funciona", r: "sim, essa é a isca" }
    - { l: "USDT no saldo", r: "real, dá para ver" }
    - { l: "a chave de dono (owner)", r: "outro endereço", tone: "bad" }
    - { l: "o TRX que você coloca para a taxa", r: "some em segundos", tone: "bad" }
    - { l: "verifique antes de enviar qualquer coisa", r: "as permissões no Tronscan", tone: "accent" }
---

**A resposta curta:** se um desconhecido lhe passa a frase de recuperação de uma carteira com milhares de USDT e "só precisa
de um pouco de TRX para a taxa", é uma armadilha. As permissões da carteira foram alteradas, então essa frase não consegue
enviar nada. O único dinheiro que se move é o TRX que você coloca, e ele vai para o golpista.

## Como a armadilha funciona

Toda conta TRON tem permissões: uma lista de chaves e do que cada uma pode fazer. A principal é a permissão de **dono**
(owner). Normalmente a chave dela é o próprio endereço, e você nem percebe.

O golpista cria uma carteira, coloca USDT nela e depois passa a permissão de dono para outro endereço. A partir daí, a frase de
recuperação abre a carteira e mostra o saldo, mas a rede recusa a assinatura dela. Então a frase é postada num comentário ou
num chat, como se fosse de um iniciante: *"Tenho 2.400 USDT, como faço para sacar? Aqui estão as minhas palavras."*

Você coloca 10 ou 50 TRX para a taxa. Um programa que vigia a carteira os envia embora em segundos. O USDT fica lá como isca
para a próxima pessoa. Você perde o seu TRX, e tentou pegar o dinheiro de outra pessoa, então pouca gente reclama.

## Como ver isso em um minuto

1. Abra o endereço no [Tronscan](https://tronscan.org).
2. Encontre **Permissions** na conta.
3. Olhe a permissão de dono (owner). Se a chave lá **não é o mesmo endereço**, a frase de recuperação não controla nada. O
   mesmo vale quando há duas chaves e o limite exige as duas.

Se a sua carteira mostra algo como "esta conta é multiassinatura", "sem permissão" ou "erro de assinatura", é a mesma coisa.

## O outro lado: as suas próprias permissões foram alteradas

O mesmo mecanismo é usado contra os donos. Um site, um bot ou um "atendente do suporte" lhe dá algo para assinar: "verificar a
carteira", "receber energia", "ativar o bônus". Na verdade é uma transação *Update account permission*. Assine, e a chave de
dono passa a ser deles. O seu USDT continua na tela, mas você não consegue mais enviá-lo.

O que ajuda:

- **Leia o nome da operação antes de assinar.** `AccountPermissionUpdate` ou "Update permission" não tem nada a ver com
  receber dinheiro ou energia.
- **Olhe a taxa.** Essa operação custa **100 TRX**, sempre. Uma "verificação grátis" que quer 100 TRX é o seu último aviso.
- **Nunca digite a frase de recuperação** num site ou num chat.
- **Olhe as suas permissões uma vez** e lembre como elas devem ser: dono, uma chave, o seu endereço.

## Se já aconteceu

- **Só a nova chave de dono pode desfazer.** Nem o Tronscan, nem a carteira, nem a TRON podem. Quem promete isso por dinheiro
  é o próximo golpista.
- **Não envie mais TRX nem USDT para esse endereço**, e avise quem paga você.
- **Se a sua chave ainda funciona** e a permissão é só uma a mais que você não adicionou, remova-a agora e mova o seu
  dinheiro para uma carteira nova, com uma frase nova.
- **Procure a Tether e a polícia.** Para uma quantia grande, a Tether pode congelar USDT num endereço, em geral a pedido da
  polícia ([como funcionam os congelamentos](/pt/learn/usdt-blacklist-check-frozen-address/)).

## Nem toda permissão a mais é ruim

Empresas usam várias assinaturas de propósito, para que nenhuma pessoa sozinha possa mover o dinheiro. Em dezembro de 2026,
cerca de 0,8% das transferências de USDT que lemos foram assinadas por mais de uma chave.

Um serviço também pode receber uma **permissão ativa** com uma lista curta do que ele pode fazer. Uma permissão honesta não
pode incluir transferências. É assim que funciona o [TRON Staking](/pt/tron-staking/): cinco operações, nenhuma das quais
move TRX ou USDT para fora. Confira antes de assinar, a nossa também:
[como ler uma permissão](/pt/learn/verify-tron-permission/).

*Fontes: a taxa de 100 TRX é um parâmetro da rede, e as três mudanças de permissão da nossa amostra de 240 blocos (22 a 24
de dezembro de 2026) a pagaram; a parcela de transferências com várias assinaturas vem dos mesmos blocos, 19.699
transferências.*
