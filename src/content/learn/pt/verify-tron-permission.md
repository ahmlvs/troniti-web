---
title: "Como verificar o que uma permissão da TRON pode fazer"
description: "Antes de conceder uma permissão ativa, leia a própria permissão: chaves, limiar, a lista de operações — o que conferir no tronscan e os sinais de alerta."
updated: 2026-08-04
tags: ["security", "basics"]
order: 7
figure:
  title: "leia a permissão, não a promessa"
  lines:
    - { l: "staking, votar, resgatar", r: "necessário ✓", tone: "ok" }
    - { l: "delegar, recuperar", r: "necessário ✓", tone: "ok" }
    - { l: "Transfer / Unfreeze", r: "nunca ✗", tone: "bad" }
    - { l: "AccountPermissionUpdate", r: "nunca ✗", tone: "bad" }
    - { l: "qualquer coisa a mais", r: "vá embora", tone: "accent" }
---

Qualquer serviço que opere a sua carteira TRON — a troniti incluída — trabalha por meio de uma
**permissão ativa**: uma concessão on-chain que deixa uma chave específica executar uma lista
específica de operações na sua conta. O marketing pode dizer qualquer coisa. A permissão diz
exatamente o que diz.

Veja como ler uma antes de assinar — e como auditar uma que você já concedeu.

## O que uma permissão realmente é

Uma conta TRON tem uma **permissão de proprietário** (owner: a sua chave, poder total, inclusive o
poder de mudar permissões) e até oito **permissões ativas**. Cada permissão ativa define três
coisas:

- **Chaves e pesos** — quem pode assinar com ela;
- **Limiar** — quanto peso somado uma assinatura precisa;
- **Operações** — a lista exata de tipos de transação que essa permissão pode executar, guardada
  on-chain como um mapa de bits. Não é uma descrição. É uma lista.

Nada fora dessa lista de operações pode ser assinado com a permissão — a própria rede rejeita. Por
isso toda a questão de segurança se resume a um exercício: *ler a lista*.

## Como ler no tronscan

1. Abra a página da sua conta no tronscan (cole o seu endereço na busca).
2. Encontre a seção de **permissões** — ela lista cada permissão ativa com nome, limiar, chaves e as
   operações decodificadas.
3. Para cada permissão, confira três coisas:
   - **De quem é a chave** — uma chave que você reconhece (a do operador), com um limiar igual ao
     peso dela. Chaves extras que você não sabe explicar são sinal de pare.
   - **Quais operações são permitidas** — os nomes decodificados, um por um.
   - **Se algo extra entrou escondido** — veja abaixo.

Quer praticar com uma de verdade? [Aqui está uma conta real com exatamente a permissão de cinco
operações](https://tronscan.org/address/TTYhq9poiQzMsAuLz739SaKrwnmjiUuWPG/permissions) — abra e
compare a lista com este artigo.

## Do que um operador de rendimento precisa — e nada mais

Operar stake, votos e aluguel de energia exige exatamente cinco operações:

- `FreezeBalanceV2` — fazer staking
- `VoteWitness` — votar
- `WithdrawBalance` — resgatar recompensas
- `DelegateResource` — alugar a energia
- `UnDelegateResource` — recuperá-la

Essa é a caixa de ferramentas completa. Cada uma move valor *dentro* da sua conta ou de volta *para*
ela. Nenhuma consegue enviar nada para fora.

## Os sinais de alerta

- **`Transfer` / `TransferAsset`** — pode enviar seus TRX ou tokens para fora. Nenhum operador
  precisa disso. Nunca.
- **`UnfreezeBalanceV2`** — pode retirar o seu capital do staking, o primeiro passo para tirá-lo da
  carteira. Não é necessário para gerar rendimento.
- **`AccountPermissionUpdate`** — pode reescrever as próprias permissões, inclusive adicionar tudo o
  que está acima. Conceder isso é entregar a conta.
- **`TriggerSmartContract`** — o silencioso. Parece técnico e inofensivo, mas é a operação por trás
  de toda transferência TRC-20 — uma permissão com ele pode mover os seus **USDT**. Um operador de
  rendimento não tem nada a ver com ele.
- **Qualquer coisa que você não saiba nomear.** A lista é exata por design; uma lista de permissões
  que você não entende por completo é uma lista de bloqueio em que você não pode confiar. Operação a
  mais — vá embora. E nem precisaria dizer: nenhum serviço legítimo pede a sua frase-semente.

## O princípio da correspondência exata

A forma mais forte dessa verificação não é “nenhuma operação ruim” — é “**exatamente as operações
esperadas, bit a bit**”. Existem 256 tipos de transação possíveis, e uma lista de bloqueio não
consegue prever todos; uma lista de permissões exata não pode ser surpreendida. É assim que [a nossa
própria verificação funciona](/pt/tron-staking/#trust): a permissão precisa corresponder exatamente
ao conjunto de cinco operações, e um bit a mais a reprova.

## Como desfazer

A chave de proprietário sempre está acima de qualquer permissão ativa. Remover uma permissão é um
único `AccountPermissionUpdate` assinado por *você*, em qualquer carteira que edite permissões —
vale na hora, sem precisar de cooperação do operador. (O que acontece com o seu stake depois está em
[alugar a sua energia TRON é seguro?](/pt/learn/is-renting-out-tron-energy-safe/))

Não confie. Verifique — são dois minutos lendo uma lista.
