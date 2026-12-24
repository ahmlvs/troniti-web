---
title: "USDT TRC-20 adresi: nasıl görünür, sizinki nerede, neye bakmalı"
description: "USDT TRC-20 adresi T ile başlar, 34 karakterdir. Kendinizinkini bulma, başka ağlardan ayırma ve geçmişteki benzer adreslerden korunma."
updated: 2026-12-24
publish: 2027-03-01
tags: ["safety", "basics"]
section: safety
order: 3
figure:
  title: "bir USDT TRC-20 adresi"
  lines:
    - { l: "ilk karakter", r: "T" }
    - { l: "uzunluk", r: "34 karakter" }
    - { l: "TRX ve diğer TRC-20 için aynı adres", r: "evet", tone: "ok" }
    - { l: "memo ya da tag", r: "gerekmez", tone: "ok" }
    - { l: "T… yerine 0x…", r: "başka ağ", tone: "bad" }
    - { l: "benzer adresten gelen kuruşlar", r: "geçmişten kopyalamayın", tone: "accent" }
---

**Kısa cevap:** USDT TRC-20 adresi sıradan bir TRON adresidir. **Büyük T ile başlar ve 34 karakterdir**, harf ve rakam. Aynı adreste TRX'iniz, USDT'niz ve TRON'daki bütün tokenlarınız durur. Adres `0x`, `UQ`, `EQ` ya da `bc1` ile başlıyorsa başka bir ağa aittir.

## Nasıl tanınır

| adresin başı | ağ | USDT TRC-20 gönderilebilir mi |
| --- | --- | --- |
| `T`, 34 karakter | TRON | evet |
| `0x`, 42 karakter | Ethereum, BNB Smart Chain, Polygon ve diğerleri | hayır |
| `UQ` ya da `EQ` | TON | hayır |
| `1`, `3`, `bc1` | Bitcoin | hayır |
| 32–44 karakter, sabit başlangıç yok | Solana | hayır |

Büyük ve küçük harf fark eder. `0`, `O`, `I` ve `l` karakterleri bir TRON adresinde hiç kullanılmaz, çünkü karıştırılırlar. Son birkaç karakter kontrol toplamıdır: bir harfi yanlış yazarsanız cüzdan parayı bir yabancıya göndermek yerine adresi reddeder.

## Kendi adresiniz nerede

- **Cüzdanda:** TRC20 (ya da TRON) işaretli USDT'yi açın, Al'a basın. TronLink, Trust Wallet ve Ledger, TRX için olanla aynı `T…` adresini gösterir.
- **Borsada:** Yatır, USDT, ağ TRC20. Bu, borsanın sizin hesabınıza ayırdığı adrestir. Her seferinde kontrol edin, borsalar adresleri değiştirir.

Almak için TRX gerekir mi? [Hayır](/tr/learn/do-you-need-trx-to-receive-usdt/).

## Göndermemeniz gereken iki adres

**USDT sözleşmesi**, `TR7NHqjeKQxGTCi8q8ZY4pL8otSzgjLj6t`. Tokenın kendi adresidir. Tokenı cüzdana eklemek ya da USDT'nin gerçek olduğunu görmek için gerekir. **Ona asla USDT göndermeyin.** Gönderenler var: 24 Aralık 2026'da sözleşmenin kendi adresinde **909.257 USDT** duruyordu ve anahtarı
kimsede yok.

**Geçmişinizdeki benzer adres.** Dolandırıcılar, kullandığınız bir adresle son karakterleri aynı olan bir adres üretip oradan size çok küçük bir transfer gönderir. Bir dahaki sefere geçmişten kopyalamanızı beklerler.

Bunun ne kadar yaygın olduğuna baktık. 22–24 Aralık 2026 bloklarındaki 28.856 TRX transferinin **%65'i 0,01 TRX'in altındaydı**. Bunlardan rastgele 60 tanesini aldık; **27'sinde** gönderen adres, alıcının az önce işlem yaptığı bir adresle aynı üç karakterle bitiyordu, çoğu zaman o transferden
sonraki iki dakika içinde. Bu, tesadüfen yaklaşık 195.000'de bir olurdu.

## Göndermeden önce kontrol edin

1. **Adresi alıcıdan** ya da adres defterinizden alın, asla geçmiş transferler listesinden değil.
2. **Tamamını, en azından ilk altı ve son altı karakteri karşılaştırın.** Benzer adreslerin sonu, bazılarının başı da uyar.
3. Yapıştırmadan önce değil, **yapıştırdıktan sonra karşılaştırın**: bazı zararlı yazılımlar panodaki adresi değiştirir.
4. Tutar önemliyse **önce az gönderin** ve ulaşıp ulaşmadığını sorun.
5. Yabancı bir adresse [Tether'in dondurup dondurmadığına](/tr/learn/usdt-blacklist-check-frozen-address/) ve
   [başka neler görülebildiğine](/tr/learn/check-usdt-wallet-address/) bakın.

TRON'da transfer geri alınamaz. Yanlış yere gittiyse
[hâlâ ne yapılabileceğini](/tr/learn/usdt-sent-to-wrong-address-or-network/) okuyun.

*Nasıl ölçtük: USDT sözleşmesinin kendi adresinin bakiyesi, 24 Aralık 2026. Benzer adresler: 22–24 Aralık'taki 240 blokta bütün TRX transferleri; 0,01 TRX'in altındaki rastgele 60 girişte göndereni, alıcının son USDT ve TRX karşı taraflarıyla karşılaştırdık.*
