---
title: "Como alugar (vender) a sua energia TRON — passo a passo"
description: "O caminho manual: staking para energia, preço líquido, ordens da sua carteira, pagamentos conferidos on-chain — e nunca enviar TRX a ninguém."
updated: 2026-12-01
tags: ["energy", "basics"]
order: 5
figure:
  title: "o ciclo manual"
  lines:
    - { l: "staking → energia", r: "uma vez" }
    - { l: "preço pelo líquido", r: "bruto × parte do vendedor" }
    - { l: "executar ordens", r: "assinadas na SUA carteira ✓", tone: "ok" }
    - { l: "conferir pagamentos", r: "on-chain, um por um" }
    - { l: "enviar TRX a alguém", r: "nunca ✗", tone: "bad" }
---

Alugar a sua energia (emprestá-la, no vocabulário de alguns mercados) não exige operador nem acesso
especial — só uma carteira, TRX em staking e alguma disciplina diária. Aqui está o caminho manual
honesto, o mesmo ciclo que rodamos em software.

## Passo 1 — staking para energia

Ao fazer staking, escolha **energia** como recurso (os votos vêm com o stake de qualquer forma —
use-os, eles são a base de ~3,3%). A sua cota diária de energia é proporcional à sua parte do total
de TRX em staking; ela se regenera a cada 24 horas e expira se não for usada. O básico está em
[Stake 2.0 explicado](/pt/learn/tron-stake-2-0-explained/).

## Passo 2 — escolha o seu mercado

Livros de ofertas públicos (TronEnergize, TEM) deixam você executar ordens na hora; a TronSave
funciona com chaves de API para vendedores. Atenção aos pisos: a TronSave pede ~100k de energia por
negócio, a TEM ~50k — com um stake pequeno, comece onde negócios pequenos são aceitos. Os números
medidos de cada mercado estão em [Mercados de energia TRON
comparados](/pt/learn/tron-energy-markets-compared/).

## Passo 3 — precifique pelo líquido, não pelo livro

O preço anunciado é bruto; você recebe **bruto × parte do vendedor** (~70–75% conforme o mercado,
menos qualquer taxa fixa). Compare sempre os mercados pelo número líquido — um preço de vitrine
melhor pode pagar pior depois da parte do mercado.

## Passo 4 — assine a delegação na sua própria carteira

Um negócio é uma transação `DelegateResource` que **você assina na sua própria carteira** — a
energia é delegada ao comprador por um prazo fixo (dias; o protocolo limita os bloqueios a 30), e o
mercado paga você em TRX. Duas âncoras de segurança:

- Delegar não é transferir: seus TRX continuam em staking, na sua carteira, votando.
- **Alugar a sua energia nunca exige enviar TRX a ninguém.** Qualquer “taxa de ativação” ou
  “depósito para começar a ganhar” é golpe, ponto.

## Passo 5 — confira o pagamento on-chain

O pagamento chega como uma transferência de TRX a partir da carteira de pagamentos do mercado.
Compare com o líquido esperado — um pequeno desvio (frações de ponto percentual) é normal, já que os
mercados recalculam a energia creditada com a própria conversão. O painel do mercado é uma alegação;
a transferência na sua carteira é o fato.

## Passo 6 — a parte diária

Recupere as delegações vencidas, ofereça de novo a energia liberada, resgate as recompensas de
votação dentro da janela de 24 horas, reinvista, vote de novo e fique de olho nos preços de três
livros de ofertas. Cada passo é pequeno; a disciplina é a parte difícil — pule alguns dias e a
energia ociosa simplesmente evapora sem render nada.

## A alternativa à disciplina

Esse ciclo é exatamente o que [o motor da troniti](/pt/tron-staking/#engine) roda automaticamente —
os mesmos passos, precificados pelo líquido, conferidos on-chain, todos os dias. Se você entregar
isso a qualquer operador (nós incluídos), leia antes a permissão: [como verificar o que uma
permissão da TRON pode fazer](/pt/learn/verify-tron-permission/).
