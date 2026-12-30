---
title: "Como enviar USDT sem TRX: três formas e quanto custa cada uma"
description: "Tem USDT na TRON, mas não tem TRX? Com energia de outra carteira, envia por 0 TRX; o GasFree cobra 1,5 USDT. Quanto custa cada forma, medido on-chain."
updated: 2026-12-14
tags: ["fees", "energy"]
section: send
order: 3
figure:
  title: "USDT e 0 TRX, dezembro de 2026"
  lines:
    - { l: "sem energia, sem TRX", r: "não sai", tone: "bad" }
    - { l: "+ energia de outra carteira", r: "sai, 0 TRX", tone: "ok" }
    - { l: "a largura de banda: 600 grátis por dia", r: "uma transferência", tone: "ok" }
    - { l: "GasFree: a taxa em USDT", r: "1,5 USDT, a primeira 3" }
    - { l: "compra na troniti, para qualquer endereço", r: "2,49 TRX", tone: "accent" }
---

*Precisa agora? Peça energia para o seu endereço em [Comprar energia TRON](/pt/buy-tron-energy/) e
pague de qualquer carteira que tenha TRX: 2,49 TRX cobrem uma transferência para um endereço que tem
USDT. Depois a sua carteira envia com zero TRX.*

Você tem USDT na TRON, não tem TRX, e a carteira não deixa enviar. Não é um bug. Uma transferência
de USDT é uma chamada a um contrato inteligente, e a chamada consome dois recursos da rede:
**energia** para executar o contrato e **largura de banda** para os bytes da transação. Uma carteira
que não tem nenhum dos dois paga queimando TRX — e uma carteira sem TRX não tem nada para queimar.

Mas a transferência não precisa de TRX em si. Precisa dos recursos. Aqui estão as três formas de
tirar USDT de uma carteira sem TRX, quanto cada uma custa hoje e a verificação a fazer primeiro.

## A resposta curta

| | sua carteira precisa | uma transferência custa | para USDT que já está nela? |
| --- | --- | --- | --- |
| energia enviada de outra carteira | estar ativada | **2,49 TRX**, pagos por qualquer carteira | sim |
| GasFree: a taxa em USDT | nada | **1,5 USDT**, 3 na primeira vez | não |
| alguns TRX e depois alugar energia | cerca de 3 TRX | 2,5 TRX + 0,35 de largura de banda | sim |
| sem energia: queimar TRX | 6,43 TRX ou mais | 6,43 TRX, + 0,35 de largura de banda | sim |

Os preços são para uma transferência para um endereço que tem USDT. Uma transferência para um
endereço sem USDT precisa do dobro de energia: 5 TRX na troniti, 13,03 TRX queimados. O GasFree
cobra os mesmos 1,5 USDT nos dois casos.

## Primeiro: o endereço está ativado?

Um endereço TRON só existe on-chain depois de receber TRX (ou outro token nativo da TRON). Receber
USDT não conta: um saldo de USDT é uma entrada dentro do contrato do USDT, não na sua conta. Na
nossa amostra, **42 das 291 transferências** que pagaram USDT para um saldo vazio foram para
endereços que continuavam sem ativação depois de recebê-lo — um deles tinha acabado de receber
150.000 USDT.

Um endereço sem ativação não consegue enviar nada, não tem largura de banda grátis e nem pode
receber energia: a TRON recusa delegar recursos a uma conta que não existe. (Alguns provedores de
energia ativam o endereço primeiro e somam o custo ao seu pedido.)

Se o endereço nunca recebeu TRX, ele não está ativado. A solução é uma transferência de TRX para
ele, de qualquer valor. Criar a conta custa ao **remetente** 1,1 TRX além do valor: 1 TRX pela
criação e 0,1 TRX de largura de banda, ou só 1 TRX se o remetente tiver largura de banda em staking.
Das 97 transferências desse tipo que vimos nos mesmos blocos, 76 pagaram 1,1 TRX e 20 pagaram 1 TRX.

## Forma 1: energia de outra carteira — a sua carteira gasta 0 TRX

A energia não precisa vir do seu próprio stake nem do seu próprio pagamento. Qualquer pessoa pode
delegá-la a qualquer endereço ativado; é só isso que um provedor de energia faz quando você aluga.
Com a energia na sua carteira, a chamada ao contrato do USDT não custa TRX, e os 345 bytes de
largura de banda da transação saem dos 600 que toda conta ativada recebe de graça por dia. Nada é
queimado, então um saldo zero não impede nada.

As carteiras fazem isso todos os dias. Em 12 blocos de 14 de dezembro de 2026, 688 transferências de
USDT não queimaram TRX nenhum, e **252 delas** saíram de carteiras que tinham menos de 1 TRX quando
olhamos minutos depois; quatro, de carteiras com exatamente 0 ([uma
delas](https://tronscan.org/#/transaction/b1c4c0924158e2078bc11bc2fbead576eb5ba901e29c00b16a48384bcd5bb5b9):
500 USDT enviados, 0 TRX gastos). Quando verificamos, só uma das 229 carteiras por trás dessas 252
tinha energia própria em staking, no valor de 1 TRX: as outras funcionaram com energia que outra
pessoa delegou a elas.

Como fazer com a troniti:

1. Abra [Comprar energia TRON](/pt/buy-tron-energy/), escolha suas transferências e continue no app.
   Entre com a TronLink — uma assinatura, não uma transação, então não custa nada. Você pode entrar
   com a própria carteira que não tem TRX.
2. O destinatário é a sua carteira. Peça 65.000 de energia (2,49 TRX) para uma transferência para um
   endereço que tem USDT, ou 131.000 (5 TRX) para uma para um endereço que não tem.
3. O app mostra um valor exato em TRX e um endereço para pagar. Pague em até 15 minutos de
   **qualquer carteira que tenha TRX**: uma segunda carteira sua, ou a de um amigo.
4. A energia chega na sua carteira em cerca de 15 segundos e dura uma hora. Envie os USDT.

[Alugar energia TRON](/pt/rent-tron-energy/) não serve aqui: ele delega a energia à carteira que
paga, então serve para uma carteira com cerca de 3 TRX próprios (forma 3, abaixo).

Três coisas ainda podem travar a transferência:

- **Energia de menos.** Sem TRX para queimar, uma transferência que fica sem energia falha, e a
  energia que ela usou se perde ([quanto isso custa](/pt/learn/tron-out-of-energy-error/)). Confira
  o destinatário antes: com algum USDT, 65.000 bastam; com zero USDT, peça 131.000.
- **Largura de banda já usada.** Os 600 grátis por dia cobrem uma transferência de USDT (345). Eles
  voltam aos poucos ao longo de 24 horas, então uma segunda transferência de uma carteira sem TRX
  passa cerca de seis horas depois da primeira. Até lá, a rede a recusa antes de chegar à
  blockchain: nada se perde, mas nada é enviado.
- **Uma carteira multiassinatura, ou um memo.** Qualquer um dos dois adiciona uma taxa de 1 TRX que
  a energia não cobre; então, sem TRX, essa transferência não sai.

## Forma 2: GasFree — a taxa sai dos seus USDT

O [GasFree](/pt/learn/gasfree-tronlink-fee/) é o serviço da própria TRON para enviar USDT sem gas. Você assina a transferência na sua
carteira; um retransmissor a envia e paga a energia e a largura de banda; a taxa é cobrada em USDT.
A TronLink suporta, e várias outras carteiras também.

Lemos as 400 transferências mais recentes do GasFree em 14 de dezembro de 2026: 400 em menos de oito
minutos, todas enviadas pelo mesmo retransmissor.

- **Todas pagaram 1,5 USDT.** A primeira transferência GasFree de uma carteira pagou **3 USDT**,
  porque também cria on-chain o endereço GasFree dessa carteira.
- **A taxa é fixa.** 5 USDT ou 1.853.793 USDT: os mesmos 1,5. Ela não dobra para um destinatário sem
  USDT, como acontece com a energia.
- **Nenhum TRX**, em nenhuma carteira sua.

O porém está em onde os USDT precisam estar. O GasFree gasta a partir do seu **endereço GasFree**:
um endereço separado que a carteira cria para você, um pequeno contrato que só move fundos com a sua
assinatura. Em todas as 400 transferências, os USDT saíram de um contrato assim, nunca de uma
carteira comum. USDT no seu endereço comum precisam ser movidos para lá antes — e esse movimento é
uma transferência de USDT comum, que precisa de energia ou de TRX. Então o GasFree é um jeito de
receber e enviar USDT daqui para a frente, não um jeito de liberar USDT já presos numa carteira sem
TRX.

O preço, comparado: com o TRX a US$ 0,279 (14 de dezembro), 1,5 USDT dá cerca de 5,4 TRX. É um pouco
menos do que queimar numa transferência para quem tem USDT (6,43 TRX) e cerca do dobro da energia na
troniti (2,49 TRX), mas fica perto da energia para uma transferência para um endereço sem USDT (5
TRX), que queimaria 13,03.

## Forma 3: coloque alguns TRX na carteira

A solução mais simples: peça a quem enviou os USDT que mande também alguns TRX, ou saque TRX de uma
exchange para o endereço. Se o endereço não estava ativado, isso também o ativa, por conta de quem
envia.

Quanto pedir:

- **Cerca de 3 TRX** para alugar energia para uma transferência. Envie 2,5 TRX dessa carteira em
  [Alugar energia TRON](/pt/rent-tron-energy/), e 65.500 de energia chegam nela. Guarde o resto:
  pagar pela energia usa cerca de 270 dos 600 de largura de banda grátis, então a própria
  transferência de USDT queima 0,35 TRX pelos seus 345. Para um endereço sem USDT, envie 5 TRX por
  131.000 de energia.
- **6,43 TRX** para enviar sem energia nenhuma (13,03 para um endereço sem USDT), mais 0,35 se a
  carteira já enviou algo hoje.

## Uma armadilha para conhecer

Desconhecidos em chats às vezes compartilham a frase de recuperação de uma carteira com milhares de
USDT e nenhum TRX, pedindo ajuda para movê-los. É isca. As
[permissões](/pt/learn/verify-tron-permission/) da carteira estão configuradas para que só a chave
do golpista possa mover os fundos: você envia TRX para a taxa, os USDT não se movem e um bot leva os
seus TRX em segundos. Ninguém precisa de frase de recuperação, aprovação ou “taxa de desbloqueio”
para levar energia a uma carteira. A energia só precisa do endereço público.

## Checklist antes de enviar

- O endereço já recebeu TRX alguma vez? Se não, alguém precisa enviar algum antes.
- O destinatário tem USDT agora mesmo? Então 65.000 de energia; se não, ou se você não sabe,
  131.000.
- A carteira enviou algo nas últimas seis horas? Sem TRX, ela precisa da largura de banda grátis.
- A energia chegou? Confira a energia da carteira no [Tronscan](https://tronscan.org) ou no app da
  carteira antes de enviar.
- Envie dentro da hora em que a energia dura.

*Como medimos: GasFree — as 400 chamadas mais recentes ao contrato controlador do GasFree em 14 de
dezembro de 2026, 14:52–15:00 UTC, lidas com seus recibos e os logs de transferências de USDT em um
nó completo da TronGrid; a taxa é o que cada chamada pagou ao endereço de taxas do retransmissor.
Remetentes e destinatários — cada transferência de USDT e de TRX em 12 blocos consecutivos na mesma
tarde, com as contas (saldo, ativação, stakes) lidas minutos depois. As taxas de ativação, de memo e
de multiassinatura são os parâmetros atuais da rede.*
