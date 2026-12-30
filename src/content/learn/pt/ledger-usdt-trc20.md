---
title: "Ledger e USDT TRC-20: receber, enviar e quanto TRX você precisa"
description: "A Ledger suporta USDT na TRON. Por que o USDT pode não aparecer, por que enviar pede TRX, se você precisa dos 100 TRX que a Ledger recomenda e como pagar menos."
updated: 2026-12-24
publish: 2027-03-22
tags: ["fees", "basics"]
section: move
order: 5
figure:
  title: "USDT TRC-20 numa Ledger"
  lines:
    - { l: "receber USDT", r: "grátis, 0 TRX", tone: "ok" }
    - { l: "antes de o USDT aparecer", r: "o endereço precisa de algum TRX", tone: "bad" }
    - { l: "enviar sem energia", r: "6,43 ou 13,03 TRX", tone: "bad" }
    - { l: "o que a Ledger recomenda manter", r: "100 TRX" }
    - { l: "o que uma transferência precisa com energia", r: "cerca de 3 TRX", tone: "accent" }
---

**A resposta curta:** uma Ledger pode guardar, receber e enviar USDT TRC-20. Você precisa do app Tron no dispositivo e de
uma conta Tron no aplicativo da Ledger. A conta precisa receber um pouco de TRX antes de o seu USDT aparecer. Enviar custa o
mesmo que de qualquer outra carteira: 6,43 ou 13,03 TRX sem energia, ou cerca de 2,85 TRX se você alugar energia antes.

## Configurar e receber

1. Instale o app **Tron** no dispositivo pelo próprio aplicativo da Ledger (Ledger Wallet, antes Ledger Live).
2. Adicione uma conta Tron. O endereço dela começa com `T`.
3. **Envie um pouco de TRX para ela primeiro.** A ajuda da Ledger diz que pelo menos 0,1 TRX ativa a conta. Sem isso, o app
   não mostra os tokens da conta, mesmo que o USDT já tenha chegado.
4. Toque em Receber e **compare o endereço na tela do dispositivo** com o do app. É para isso que serve uma carteira de
   hardware: um vírus pode trocar o endereço no computador, mas não no dispositivo.
5. Envie o USDT para ela pela rede TRC20. Ele aparece sozinho na conta Tron.

**O USDT chegou, mas o saldo está zerado?** Veja o endereço no [Tronscan](https://tronscan.org). Se o USDT está lá, ele está
seguro, e a conta só precisa do primeiro TRX.

## Enviar, e pagar menos

Uma transferência de USDT precisa de 64.285 de energia, ou de 130.285 se o destinatário não tem USDT. Uma conta da Ledger
não tem energia própria, então a rede queima TRX.

| | queimado sem energia | com energia alugada |
| --- | --- | --- |
| o destinatário tem USDT | 6,43 TRX | 2,5 TRX |
| o destinatário não tem | 13,03 TRX | 5 TRX |
| largura de banda, se os 600 grátis de hoje acabaram | 0,345 TRX | 0,345 TRX |

Para alugar para uma Ledger:

1. Da mesma conta Tron na Ledger, envie 2,5 ou 5 TRX em [Alugar energia TRON](/pt/rent-tron-energy/). É uma transferência
   comum de TRX; não há nada para conectar e nada mais para assinar.
2. Em cerca de 15 segundos a energia está no seu endereço da Ledger. Ela fica por uma hora.
3. Envie o USDT. Confira o destinatário e o valor na tela do dispositivo.

## Você precisa de 100 TRX?

A Ledger recomenda manter pelo menos 100 TRX para as taxas. É uma margem segura para muitas transferências. A rede não exige
isso. Para uma transferência com energia alugada, 3 TRX bastam; sem energia, 7 TRX, ou 14 para um destinatário sem USDT
([a tabela](/pt/learn/how-much-trx-to-send-usdt/)).

## Staking de TRX numa Ledger

O aplicativo da Ledger não faz staking de TRX sozinho. Você conecta o dispositivo ao [Tronscan](https://tronscan.org) e faz o
staking lá, e a chave continua no dispositivo. Duas coisas para saber:

- O TRX em staking **não aparece** no saldo da Ledger. Ele não se perdeu: veja o endereço no Tronscan.
- Ele leva **14 dias** para voltar, diga o que disser uma página de ajuda mais antiga
  ([como funciona o unstake](/pt/learn/unstake-trx/)).

## A segurança que depende de você

- **As 24 palavras nunca são digitadas** num computador, num celular ou num site, só no próprio dispositivo. A Ledger nunca
  vai pedi-las.
- **Leia o que você assina.** O dispositivo protege a chave, não a sua decisão. Se a tela mostra um *approve* ou uma mudança
  de permissão que você não esperava, recuse ([por quê](/pt/learn/revoke-tron-token-approval/)).
- **Teste com um valor pequeno** antes da primeira transferência grande.

A Trezor é outra opção: os modelos Safe 3, Safe 5, Safe 7 e Model T funcionam com a TRON e com tokens TRC-20.

*Fontes: as páginas de ajuda da Ledger e o guia da Trezor, lidos em 24 de dezembro de 2026; a energia por transferência,
medida em 19.661 transferências de USDT de 22 a 24 de dezembro. Não temos nenhuma ligação com a Ledger nem com a Trezor.*
