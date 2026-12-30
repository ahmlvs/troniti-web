---
title: "Mercados de energia TRON comparados: quanto o vendedor recebe de fato"
description: "TronSave, TronEnergize e TEM cotam preços brutos — o vendedor recebe 70–75% deles. Partes medidas, taxas fixas, mínimos e como os pagamentos chegam."
updated: 2026-12-01
tags: ["markets", "energy"]
order: 4
figure:
  title: "o que o vendedor realmente fica"
  lines:
    - { l: "TronEnergize", r: "~75% do preço do livro" }
    - { l: "TronSave", r: "~75% − 0,3 TRX por negócio" }
    - { l: "TEM", r: "~70% do preço do livro" }
    - { l: "livros de ofertas", r: "cotam o bruto ✗", tone: "bad" }
    - { l: "sua carteira", r: "recebe o líquido ✓", tone: "ok" }
---

Os livros de ofertas dos mercados de energia mostram um número. A sua carteira recebe outro. A
diferença é a parte do mercado — e nenhum mercado a imprime ao lado do preço. (Alugar a energia,
emprestar a energia — os mercados usam as duas palavras; a mecânica e as taxas são as mesmas.)

As partes abaixo não são palpites nem arqueologia de termos de serviço: foram medidas nos nossos
próprios negócios em produção até meados de 2026, e são medidas de novo continuamente, porque
precificamos com elas todos os dias. (Esta página é o lado de quem vende. Quanto os compradores
pagam pela energia de uma transferência em cada provedor, verificado a cada hora, está em [Preço da
energia TRON hoje](/pt/tron-energy-price/).)

## O número que ninguém imprime

Quando um comprador paga, digamos, 45 SUN por unidade de energia por dia, o vendedor não recebe 45
SUN. O mercado fica com uma parte de cada negócio — nas nossas medições, **25–30%, dependendo do
mercado** — e alguns ainda cobram uma taxa fixa por negócio.

Isso significa duas coisas que vale internalizar:

- **Os preços do livro superestimam a sua renda em um quarto ou mais.** Qualquer estimativa de
  rendimento feita com preços do livro de ofertas é ficção até ser multiplicada pela parte do
  vendedor.
- **Classificar os mercados pelo preço do livro é um erro.** Um bruto maior num mercado de 70% pode
  pagar menos do que um bruto menor num de 75%. O único número que importa é o líquido.

## Os três mercados, medidos

| mercado | o vendedor fica com | taxas fixas | piso prático |
| --- | --- | --- | --- |
| TronEnergize | ~75% | — | aceita negócios pequenos |
| TronSave | ~75% | ~0,3 TRX/negócio | ~100k de energia/negócio |
| TEM | ~70% | — | ~50k de energia/negócio |

Algumas notas que não cabem numa tabela:

- **A taxa fixa da TronSave pesa no tamanho pequeno.** 0,3 TRX é ruído num negócio grande e uma
  mordida real num minúsculo — lá, ordens pequenas podem render menos líquido do que a parte sugere.
- **Os pisos decidem quem joga onde.** Com um stake pequeno, o mínimo de ~100k de energia por
  negócio da TronSave pode simplesmente ficar fora de alcance, e o de ~50k da TEM também — o que
  deixa a TronEnergize como o mercado que aceita as ordens pequenas que os outros não aceitam.
- **O acesso é diferente.** TronEnergize e TEM são livros de ofertas públicos; a TronSave funciona
  com chaves de API para vendedores. Nenhum deles fica com os seus TRX — os negócios são delegações
  on-chain em todos os casos.

## Como os pagamentos chegam de fato

Os pagamentos chegam como transferências comuns de TRX a partir da carteira de pagamentos do
mercado, normalmente pouco depois de a delegação ser confirmada. Dois hábitos mantêm isso honesto:

- **Espere pequenos desvios, verifique com tolerância.** Os mercados recalculam a energia creditada
  pela própria taxa de conversão, então o pagamento pode diferir da sua estimativa em uma fração de
  ponto percentual. Conferimos cada pagamento on-chain contra o líquido esperado e sinalizamos
  qualquer coisa acima de ~0,1%.
- **Desconfie do registro, confie na blockchain.** A resposta da API de um mercado é uma alegação; a
  delegação que chega on-chain e a transferência que chega na carteira são fatos. Nosso ciclo
  confirma os dois antes de registrar qualquer renda.

## O que isso muda na estratégia

Precificar pelo líquido muda o quadro de formas que olhar o livro nunca mostra. Um mercado com os
melhores preços de vitrine pode ser o pior pagador depois da sua parte; um mercado “pior” pode
ganhar em negócios pequenos porque não cobra taxa fixa; e quando as taxas flutuam, a diferença entre
os preços *líquidos* dos mercados é o que decide para onde vai a próxima delegação.

Fazer isso à mão significa acompanhar três livros, três modelos de taxa e três pisos, todos os dias.
Essa comparação é boa parte do que [o motor](/pt/tron-staking/#engine) automatiza — cada negócio é
precificado líquido da parte do mercado antes de ser feito.

Novo no mecanismo em si? Comece por [como funciona o aluguel de energia
TRON](/pt/learn/how-tron-energy-rental-works/) — e a lista honesta do que pode e do que não pode dar
errado está em [alugar a sua energia TRON é seguro?](/pt/learn/is-renting-out-tron-energy-safe/)

*As partes e os pisos são medições nossas, de meados de 2026, em negócios reais. Os mercados podem
mudar as condições — quando mudam, esta página é atualizada, não defendida.*
