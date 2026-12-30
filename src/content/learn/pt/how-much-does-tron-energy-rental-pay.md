---
title: "Quanto rende de verdade alugar energia TRON?"
description: "Números por tamanho de carteira: quanto 10 mil, 100 mil e 1 milhão de TRX em staking rendem por ano com energia e votação, líquido, e o que move a taxa."
updated: 2026-12-01
tags: ["energy", "markets"]
order: 3
figure:
  title: "quanto um stake rende, por ano"
  lines:
    - { l: "10.000 TRX", r: "~1.100 TRX/ano" }
    - { l: "100.000 TRX", r: "~12.000 TRX/ano", tone: "accent" }
    - { l: "1.000.000 TRX", r: "~120.000 TRX/ano" }
    - { l: "disso, energia", r: "cerca de 3/4 do total" }
    - { l: "um modelo ao vivo", r: "não um APY fixo ✗", tone: "bad" }
---

Resposta curta: aos preços recentes de mercado, TRX em staking rendem **~12% ao ano no total**,
antes da taxa de qualquer operador — cerca de ~3,3% da votação e ~8,7% do aluguel da energia (você
também vai ver isso chamado de *empréstimo* de energia — é o mesmo mecanismo). Veja como isso fica
em TRX de verdade, por tamanho de carteira, e o que faz o número se mexer.

## O exemplo com números: 100.000 TRX

- **Recompensas de votação:** ~3.300 TRX/ano — cerca de 9 TRX chegando todo dia, resgatáveis uma vez
  a cada 24 horas, e que só se capitalizam se alguém resgatar, reinvestir e votar de novo todo dia.
- **Aluguel de energia:** ~8.700 TRX/ano líquidos — algo como ~24 TRX/dia em média, chegando como
  transferências de pagamento quando os negócios acontecem, não como um gotejamento constante.
- **Juntos: ~12.000 TRX/ano**, ou ~1.000 TRX por mês. A energia é quase três quartos do total — e é
  por isso que “só fazer staking” deixa a maior parte do dinheiro na mesa.

O líquido importa: os livros de ofertas cotam o bruto, e os mercados ficam com 25–30% de cada
negócio. Todos os números acima já são depois dessa parte — a conta por trás está em [Mercados de
energia TRON comparados](/pt/learn/tron-energy-markets-compared/).

## O que muda com o tamanho

| stake | por ano, aproximadamente | o porém |
| --- | --- | --- |
| 10.000 TRX | ~1.100 TRX | menos mercados aceitam o tamanho dos seus negócios |
| 100.000 TRX | ~12.000 TRX | a taxa do modelo — todos os mercados ao alcance |
| 1.000.000 TRX | ~120.000 TRX | os negócios se espalham por mercados e dias |

A mecânica por trás da primeira linha: os mercados definem tamanhos mínimos por negócio (TronSave
~100k de energia por negócio, TEM ~50k), então um stake pequeno só consegue vender onde ordens
pequenas são aceitas — o que corta a taxa efetiva para baixo do modelo. A partir de ~100.000 TRX,
tudo está ao alcance e vale a taxa do modelo. Nos tamanhos de baleia, a questão vira a profundidade
da demanda: a energia vende, só que espalhada por mais ordens e mercados.

## O bônus da capitalização

A tabela mostra números com taxa simples, de propósito — a própria taxa varia mais do que a
capitalização acrescenta, e preferimos subestimar. Mas o ciclo capitaliza sim: o motor reinveste
todo dia o saldo livre inteiro da carteira — tanto as recompensas de votação resgatadas quanto os
pagamentos de aluguel recebidos —, então a renda de ontem começa a render hoje. Na taxa do modelo,
capitalizar todo dia leva os ~12% nominais a **~12,7% efetivos**; com 1.000.000 TRX, isso dá cerca
de **+7.500 TRX por ano** além da tabela. É a recompensa discreta de uma disciplina que nunca pula
um dia — justamente o que quebra primeiro quando o ciclo é tocado à mão.

## O que move a taxa

Os preços da energia flutuam como qualquer mercado: sobem quando o tráfego de USDT esquenta e cresce
a demanda por transferências baratas, e caem quando mais TRX entram em staking e a oferta aumenta.
Quanto os compradores pagam agora, provedor por provedor e hora a hora, está em [Preço da energia
TRON hoje](/pt/tron-energy-price/). As recompensas de votação são mais estáveis, mas também variam
com o total em staking da rede. Por isso tudo aqui é um **modelo ao vivo, não uma promessa de APY**
— o jeito honesto de ler é “isto é o que a máquina rende aos preços atuais”, medido de novo todo
dia.

## O seu próprio número

A conta genérica só vai até certo ponto — o [painel](/pt/tron-staking/#how) lê o seu stake real e
mostra o que ele produz, e cada aluguel que ele registra é lastreado por um pagamento on-chain que
você pode verificar. Para o mecanismo por trás de tudo isso, comece por [como funciona o aluguel de
energia TRON](/pt/learn/how-tron-energy-rental-works/).
