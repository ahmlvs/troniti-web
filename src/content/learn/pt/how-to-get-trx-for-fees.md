---
title: "Como conseguir TRX para as taxas, e de quão pouco você precisa de verdade"
description: "Alguns TRX bastam para enviar USDT TRC-20. Onde consegui-los, quanto as corretoras cobram para sacar TRX, e o caso em que você não precisa de TRX nenhum."
updated: 2026-12-24
publish: 2027-02-25
tags: ["fees", "basics"]
section: send
order: 10
figure:
  title: "TRX para uma transferência de USDT"
  lines:
    - { l: "com energia alugada", r: "cerca de 3 TRX", tone: "ok" }
    - { l: "sem energia", r: "7 TRX", tone: "bad" }
    - { l: "para um endereço sem USDT", r: "13,4 TRX", tone: "bad" }
    - { l: "sacar TRX de uma corretora", r: "taxa de 1–3 TRX, mín. 0,8–20" }
    - { l: "nenhum TRX", r: "energia paga de outra carteira", tone: "accent" }
---

**A resposta curta:** para uma transferência de USDT você precisa de **cerca de 3 TRX** se alugar energia antes, ou de 7
TRX se simplesmente queimar (13,4 se o destinatário não tem USDT). O jeito comum de conseguir é comprar TRX numa corretora e
sacá-lo para a sua carteira pela **rede TRON**. Se outra pessoa puder pagar, talvez você não precise de TRX nenhum.

## Primeiro, de quanto você precisa

| o que você faz | manter na carteira |
| --- | --- |
| uma transferência de USDT, energia alugada por 2,5 TRX | 3 TRX |
| uma transferência de USDT sem energia | 7 TRX |
| o mesmo, o destinatário não tem USDT | 14 TRX |
| uma transferência de TRX | 0 dentro da cota grátis do dia, senão 0,3 TRX |
| dez transferências de USDT com energia alugada | cerca de 30 TRX |

Não compre 100 TRX "por via das dúvidas" para uma transferência. Mais detalhes:
[quanto TRX é preciso para enviar USDT](/pt/learn/how-much-trx-to-send-usdt/).

## Cinco formas de conseguir TRX

**1. Saque de uma corretora.** É o jeito mais comum. Compre TRX pelo menor valor, escolha Sacar, a rede **TRON (TRC20)**, e
cole o seu endereço `T`. Em dezembro de 2026 custava:

| corretora | taxa para TRX | saque mínimo |
| --- | --- | --- |
| Poloniex | 1 TRX | 10 TRX |
| KuCoin | 1,2 TRX ou mais | 5 TRX |
| HTX | 1,5 TRX | 0,8 TRX |
| LBank, WhiteBIT | 1,5 TRX | 5 TRX |
| Bitget | 1,5 TRX | 17,5 TRX |
| Binance | 2 TRX | 20 TRX |
| XT | 3 TRX | 11 TRX |

**Atenção à rede.** A Binance também oferece TRX pela BNB Smart Chain e pela Ethereum, e sai mais barato. Esse TRX é um
token em outra rede. Ele não paga nada na TRON.

**2. Peça a quem paga você.** Quem lhe envia USDT pode somar 3–5 TRX. Se o seu endereço é novo, isso também o ativa, e a
ativação custa 1,1 TRX a essa pessoa.

**3. Envie de outra carteira sua**, ou peça a um amigo. Uma transferência de TRX para um endereço ativo usa a cota grátis
do dia ou 0,27 TRX.

**4. Compre TRX dentro da carteira** com cartão. Funciona na hora, mas os provedores têm um mínimo, muitas vezes dezenas
de dólares, e uma taxa de alguns por cento. Tudo bem se você quer TRX de qualquer jeito; caro para uma transferência.

**5. Troque um pouco de USDT por TRX.** Numa corretora é fácil. Dentro de uma carteira TRON, uma troca já é uma chamada a
um contrato e precisa de mais energia que uma transferência, então com zero TRX ela não passa.

## Talvez você não precise de TRX

Uma transferência precisa de energia e largura de banda, não de TRX em si. Se o seu endereço já recebeu TRX alguma vez,
alguém pode [pagar a energia para ele a partir de outra carteira](/pt/buy-tron-energy/): 2,49 TRX por uma transferência.
A sua carteira então envia sem queimar nada. As três opções estão em
[como enviar USDT sem TRX](/pt/learn/send-usdt-without-trx/).

Se você não quer nunca ter TRX, o [GasFree](/pt/learn/gasfree-tronlink-fee/) cobra a taxa de 1,5 USDT do próprio USDT.

## Duas armadilhas

- **"TRX grátis" e "sorteios de TRX".** Um site que pede a sua frase de recuperação, a conexão da carteira ou um pequeno
  pagamento de "ativação" não dá nada.
- **Uma carteira com USDT cuja frase de recuperação um desconhecido compartilha**, pedindo que você coloque TRX para a
  taxa. O USDT não pode ser movido, e o seu TRX some em segundos
  ([como esse golpe funciona](/pt/learn/tron-multisig-scam/)).

*Como medimos: as taxas de saque vêm dos dados públicos das próprias corretoras em 24 de dezembro de 2026; elas mudam sem
aviso. Os valores queimados são 64.285 e 130.285 de energia a 100 SUN, mais 0,345 TRX de largura de banda, arredondados
para cima.*
