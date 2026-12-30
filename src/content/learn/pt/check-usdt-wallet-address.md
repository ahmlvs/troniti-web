---
title: "Como verificar uma carteira USDT TRC-20: saldo, histórico, congelamento e risco"
description: "Qualquer um pode ler um endereço TRON. Como ver o USDT dele, o que conferir antes de enviar ou aceitar dinheiro, e como distinguir o USDT real de um falso."
updated: 2026-12-24
publish: 2027-03-18
tags: ["safety", "basics"]
section: safety
order: 2
figure:
  title: "o que um endereço mostra para todos"
  lines:
    - { l: "saldo de USDT e TRX", r: "sim", tone: "ok" }
    - { l: "todas as transferências, nos dois sentidos", r: "sim", tone: "ok" }
    - { l: "congelado pela Tether ou não", r: "sim", tone: "ok" }
    - { l: "quem é o dono", r: "não", tone: "bad" }
    - { l: "tempo para verificar", r: "2 minutos, grátis", tone: "accent" }
---

**A resposta curta:** cole o endereço no [Tronscan](https://tronscan.org). Você vai ver o saldo de USDT e TRX, todas as
transferências, quando ele ficou ativo e que energia tem. Não precisa de conta nem de conectar carteira. Ele não mostra o
nome do dono.

## Antes de enviar USDT: uma olhada economiza metade da taxa

Abra o endereço do destinatário e veja o saldo de USDT.

- **Há algum USDT:** a transferência precisa de 64.285 de energia, ou queima 6,43 TRX.
- **Zero USDT:** 130.285 de energia, ou 13,03 TRX.

Então confira antes de [alugar energia](/pt/rent-tron-energy/): 2,5 TRX no primeiro caso, 5 no segundo. Se o endereço é
novo e vazio, mas deveria ser de um cliente antigo, pare e pergunte: pode ser o endereço errado.

## Antes de negociar com um desconhecido: cinco verificações

1. **Está congelado?** O contrato do USDT responde em um minuto
   ([como verificar](/pt/learn/usdt-blacklist-check-frozen-address/)). USDT enviado a um endereço congelado fica travado.
2. **Quantos anos ele tem?** A data da primeira transferência. Uma "casa de câmbio com cinco anos de experiência" que usa um
   endereço da semana passada está mentindo.
3. **Como é o histórico?** Pagamentos regulares de valores diferentes parecem uma pessoa ou uma empresa. Muitas entradas que
   saem na hora, inteiras, parecem um endereço de passagem.
4. **Ele tem uma etiqueta?** O Tronscan marca muitas corretoras e serviços, e marca alguns endereços denunciados por
   fraude. Não ter etiqueta não prova nada.
5. **Quem o controla?** Nas permissões da conta, a chave de dono (owner) deve ser o próprio endereço. Se for outro
   endereço, quem decide é outra pessoa ([por que isso importa](/pt/learn/tron-multisig-scam/)).

São sinais, não provas. Um histórico limpo não torna um negócio seguro, e uma troca com um desconhecido é melhor feita por
um serviço que segura o dinheiro até os dois lados confirmarem.

## É USDT de verdade?

Qualquer pessoa pode emitir um token chamado USDT, com o mesmo logo. Antes de entregar a mercadoria, olhe duas coisas:

- **O contrato** do token é `TR7NHqjeKQxGTCi8q8ZY4pL8otSzgjLj6t`. Nada mais é USDT na TRON.
- **A transferência está confirmada**, com o resultado Success
  ([como ler](/pt/learn/check-usdt-trc20-transaction-tronscan/)).

"Flash USDT", "USDT que some em 90 dias" e programas que o vendem são todos fraude: o que você recebe é um token sem valor
ou nada.

## Verifique o seu próprio endereço também

- **Sumiu USDT.** Olhe as transferências de saída. Se há alguma que você não fez, alguém tem a sua frase de recuperação ou
  uma [aprovação](/pt/learn/revoke-tron-token-approval/). Mova o resto para uma carteira nova.
- **O saldo no Tronscan e na carteira não batem.** O Tronscan está certo. Na carteira, adicione o token USDT (TRC20).
- **Transferências minúsculas de endereços desconhecidos.** Não responda e não copie os endereços delas
  ([para que servem](/pt/learn/usdt-trc20-address/)).

## O que os outros veem de você

Todo mundo a quem você paga pode abrir o seu endereço e ver quanto você tem e a quem paga. Se isso incomoda, guarde as
economias num endereço e faça os pagamentos de outro. Não mova dinheiro entre eles logo antes de um pagamento: a ligação
fica visível.

*Fontes: a energia por transferência, medida em 19.661 transferências de USDT de 22 a 24 de dezembro de 2026. O resto são
dados públicos que qualquer explorador da TRON mostra.*
