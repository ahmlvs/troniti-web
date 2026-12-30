---
title: "Alugar a sua energia TRON é seguro?"
description: "O que realmente sai da sua carteira (nada), o que uma delegação pode e não pode fazer, o limite de 30 dias e como avaliar quem opera para você."
updated: 2026-08-01
tags: ["safety", "energy"]
order: 6
figure:
  title: "mapa de riscos"
  lines:
    - { l: "seu capital em TRX", r: "nunca se move ✓", tone: "ok" }
    - { l: "energia delegada", r: "ocupada ≤ 30 dias" }
    - { l: "operador ruim, pior caso", r: "rendimento atrasado ✗", tone: "bad" }
    - { l: "o operador some", r: "as delegações expiram ✓", tone: "ok" }
    - { l: "regra de ouro", r: "nunca envie TRX a ninguém", tone: "accent" }
---

“Alugar a sua energia” soa como emprestar o seu dinheiro a alguém. Não é — e essa diferença é quase
toda a resposta. Vamos percorrer as superfícies de risco reais, uma por uma, com os seus limites.

## O que realmente sai da sua carteira

Nada. Alugar energia é uma delegação on-chain (`DelegateResource`): ela concede o **uso** da sua
energia a outro endereço por um prazo fixo. Seus TRX continuam em staking, na sua carteira, votando,
e continuam sendo seus.

Quem aluga não pode mover seus TRX, não pode estender o bloqueio, não pode repassar a energia a
outra pessoa e não pode tocar em mais nada da sua conta. Quando o prazo termina, a delegação expira
sozinha — sem que nenhum dos lados precise fazer nada.

## Risco 1: o seu recurso fica ocupado por um tempo

Uma delegação bloqueia aquela parte do seu stake até o fim do prazo. O protocolo limita qualquer
bloqueio a **30 dias**; na prática, os negócios do mercado são bem mais curtos. Enquanto está
delegada, essa parte não pode sair do staking e a energia dela não é sua para gastar.

Repare no que isso é: não um risco de perda — é exatamente o serviço pelo qual você está sendo pago.
Só importa para planejar a liquidez: se você pode precisar sair rápido, lembre que a ordem é
primeiro o prazo da delegação e depois a [espera de 14 dias da própria TRON para retirar o
staking](/pt/learn/tron-stake-2-0-explained/).

## Risco 2: economia, não custódia

Você pode alugar energia a um preço ruim. Os livros de ofertas mostram preços **brutos** — os
mercados ficam com uma parte de cada negócio, normalmente 25–30% —, e as taxas flutuam com a oferta
e a demanda. Alugar barato demais, ou ler o bruto como líquido, corta o rendimento sem fazer
barulho. ([Como o mercado e as contas funcionam de fato.](/pt/learn/how-tron-energy-rental-works/))

Nada disso toca o seu capital. Mexe no número do rendimento, e só.

## Risco 3: quem opera para você

Alugar à mão é seguro por construção — mas é um trabalho diário, então muitos detentores entregam
isso a um operador. Nesse momento, a pergunta inteira vira: **o que exatamente você assinou?**

Uma permissão de operador segura permite exatamente cinco operações — staking, votar, resgatar,
delegar, recuperar — e nada mais. Sem `Transfer`. Sem `UnfreezeBalanceV2`. Sem
`AccountPermissionUpdate`. Ela pode ser inspecionada on-chain e revogada com a sua própria chave a
qualquer segundo. ([Aqui está a nossa, como exemplo ao vivo.](/pt/tron-staking/#trust))

Com uma permissão nesse formato, os piores casos são estreitos:

- **O operador é hackeado** — o atacante continua sem poder mover fundos; o máximo que ele pode
  fazer é atrasar uma parte do rendimento do seu recurso, dentro do limite de 30 dias.
- **O operador desaparece** — as delegações expiram sozinhas, e o seu stake volta a render só as
  recompensas de votação até você revogar a permissão ou assumir.

Sinais de alerta, por outro lado: qualquer serviço que peça direitos de saque ou de retirada do
staking, que queira “guardar” os seus TRX ou que peça uma frase-semente. Vá embora — nada disso é
necessário para operar um stake.

## Risco 4: do que nada protege você

Seção de honestidade. Alugar energia não protege do preço do TRX — o seu capital está em TRX de
qualquer jeito. E as taxas de aluguel são um mercado: se a energia total em staking crescer mais
rápido do que o tráfego de USDT, as taxas caem. Isso é variação de rendimento, não uma brecha de
segurança.

Uma regra de segurança de verdade, porque golpistas adoram este nicho: **alugar a sua energia nunca
exige enviar TRX a ninguém.** Qualquer “taxa de ativação”, “pagamento de desbloqueio” ou “depósito
para começar a ganhar” é roubo com passos extras.

## As cinco perguntas a fazer a qualquer serviço

1. Ele pode transferir os meus fundos? — tem de ser *não, comprovadamente*.
2. Ele pode retirar o meu capital do staking? — *não*.
3. Ele pode mudar as permissões da minha conta? — *não*.
4. Eu consigo verificar tudo isso on-chain, sozinho? — *sim*.
5. O que acontece se o serviço sumir amanhã? — *as delegações expiram, o stake volta à votação
   simples, nada fica preso*.

Se um serviço não consegue responder às cinco numa tela só, essa é a resposta. Não confie —
verifique.
