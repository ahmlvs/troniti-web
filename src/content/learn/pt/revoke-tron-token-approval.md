---
title: "Como revogar uma aprovação de USDT na TRON (e ver quem pode levar os seus tokens)"
description: "Uma aprovação deixa um contrato levar USDT da sua carteira, às vezes sem limite. Como ver as suas no Tronscan, revogá-las, e quanto custa: 3,38 TRX."
updated: 2026-12-24
publish: 2027-04-01
tags: ["security", "safety"]
section: safety
order: 7
figure:
  title: "aprovações na TRON"
  lines:
    - { l: "o que uma aprovação permite", r: "levar o seu USDT depois, sem perguntar", tone: "bad" }
    - { l: "as ilimitadas", r: "13 de 42 na nossa amostra", tone: "bad" }
    - { l: "revogar = definir como 0", r: "33.764 de energia, 3,38 TRX", tone: "ok" }
    - { l: "uma transferência normal precisa de uma", r: "não", tone: "ok" }
    - { l: "impede um roubo que já aconteceu", r: "não", tone: "accent" }
---

**A resposta curta:** abra o seu endereço no [Tronscan](https://tronscan.org), encontre a lista de **aprovações** (approvals)
e zere as que você não reconhece ou não usa mais. Cada uma é uma transação pequena: 33.764 de energia, ou cerca de 3,38 TRX
se você não tem energia. Se o USDT já foi levado sem o seu consentimento, primeiro mova o que sobrou para uma carteira nova,
e só depois revogue.

## O que é uma aprovação

Uma aprovação é a sua permissão para outro endereço levar um token da sua carteira. Você assina uma vez, e depois disso ele
pode levar o token **sem perguntar**, até o limite que você assinou. As corretoras feitas de contratos (SunSwap e outras)
precisam dela. As transferências comuns, não.

O perigo está em duas palavras: **ilimitada** e **esquecida**. Nos blocos que lemos, 13 de 42 aprovações não tinham limite
nenhum, e só duas eram revogações. Uma aprovação ilimitada assinada há dois anos ainda funciona hoje, inclusive para o USDT
que você vai receber amanhã.

Os golpistas não precisam da sua frase de recuperação se você assinar uma aprovação para eles. Em geral ela vem escondida
atrás de "conecte a sua carteira para verificar o seu USDT", "resgate o airdrop" ou "receba energia".

## Como verificar

1. Abra o seu endereço no [Tronscan](https://tronscan.org). Digite o endereço do site à mão: muitas imitações oferecem
   "revogar aprovações".
2. Na conta, abra a seção de tokens e encontre **Approval**.
3. Em cada linha, olhe três coisas: **quem** pode levar, **qual token**, **quanto**. "Unlimited" e um endereço sem nome são
   os primeiros a sair.

Para olhar você não precisa conectar a carteira; só para mudar algo.

## Como revogar

1. Conecte a carteira no Tronscan.
2. Toque em Revoke (ou defina o valor como 0) ao lado da aprovação.
3. **Olhe a tela de confirmação:** a operação é `approve`, o contrato é o do USDT (`TR7NHqjeKQxGTCi8q8ZY4pL8otSzgjLj6t`), o
   valor é **0**. Se houver qualquer outro número, recuse.
4. Assine, espere um minuto e atualize a lista.

| | energia | queimado sem energia |
| --- | --- | --- |
| uma primeira aprovação | 99.764 | 9,98 TRX |
| alterá-la ou revogá-la | 33.764 | 3,38 TRX |

Mais 0,345 TRX de largura de banda se os 600 grátis de hoje já foram usados. Se você vai revogar várias,
[alugue energia antes](/pt/rent-tron-energy/): 65.500 cobrem uma e quase toda uma segunda, 131.000 cobrem três.

## Se o USDT já está sumindo

1. **Veja como ele saiu.** No Tronscan, abra a transferência de saída. Se a transação foi assinada por **outro endereço**, foi
   uma aprovação. Se foi assinada pelo **seu**, alguém tem a sua frase de recuperação, e revogar não vai adiantar.
2. **Mova o resto primeiro**, para uma carteira com uma frase de recuperação nova. O programa de um ladrão é mais rápido que
   uma lista de aprovações.
3. **Depois revogue**, se você quiser continuar usando o endereço.
4. **Guarde os TXIDs** para a polícia, para a Tether e para a corretora para onde o dinheiro foi
   ([o que dá para recuperar](/pt/learn/usdt-sent-to-wrong-address-or-network/)).

Revogar não traz nada de volta. Só fecha a porta.

## Para precisar disso menos vezes

- **Aprove o valor exato**, não "ilimitado". A maioria das carteiras deixa mudar o número.
- **Guarde as economias num endereço que nunca se conecta a nenhum site**, e use outro para as trocas.
- **Para receber USDT, TRX ou energia você não assina nada.** Se alguém pede, é roubo.
- Olhe a lista a cada poucos meses.
- Uma **permissão da conta** alterada é outro tipo de armadilha:
  [o golpe da multiassinatura](/pt/learn/tron-multisig-scam/).

*Como medimos: 42 aprovações de USDT em 240 blocos de 22 a 24 de dezembro de 2026: 37 primeiras, a 99.764 de energia,
quatro alterações, a 33.764, e uma que falhou por falta de energia. O preço da queima é de 100 SUN por unidade.*
