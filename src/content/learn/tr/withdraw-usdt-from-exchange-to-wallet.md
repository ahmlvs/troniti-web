---
title: "Borsadan kendi cüzdanınıza USDT nasıl çekilir (TRC-20)"
description: "Binance, Bybit, OKX ya da başka borsadan TRON cüzdanınıza USDT çekmenin altı adımı: ağ, adres, ücret ve yanında ne çekmeli."
updated: 2026-12-24
publish: 2027-02-22
tags: ["basics", "fees"]
section: move
order: 3
figure:
  title: "borsadan cüzdanınıza"
  lines:
    - { l: "ağ", r: "cüzdan adresinizin ağı" }
    - { l: "TRC-20 adresi", r: "T ile başlar, 34 karakter" }
    - { l: "borsanın TRC-20 ücreti", r: "tutar ne olursa olsun 1–2 USDT" }
    - { l: "ilk çekim", r: "küçük bir deneme", tone: "ok" }
    - { l: "yanında çekin", r: "sonrası için yaklaşık 10 TRX", tone: "accent" }
---

**Kısa cevap:** cüzdanda TRON'daki USDT adresinizi kopyalayın (`T` ile başlar). Borsada Çek'e basın, USDT'yi ve **TRC20** ağını seçin, adresi yapıştırın, küçük bir deneme, sonra kalanını gönderin. Borsa 1–2 USDT alır. Cüzdanınızın almak için TRX'e ihtiyacı
yoktur ama sonra göndermek için olacaktır; bu yüzden biraz da TRX çekin.

## Başlamadan önce

- **TRON'u destekleyen bir cüzdan**: TronLink, Trust Wallet, Ledger ve birçoğu. Kurtarma ifadesini kâğıda yazın. O kimdeyse USDT de ondadır.
- **Borsa sizi bekletebilir.** Yeni parola, yeni cihaz ya da kartla ilk yatırmadan sonra çekim çoğu zaman bir gün ya da daha uzun kapanır. Paraya ihtiyacınız olmadan önce kontrol edin.

## Adım adım

1. **Cüzdanda adresinizi kopyalayın.** TRC20 işaretli USDT'yi açın, Al'a basın, kopyalayın. `T` ile başlar, 34 karakterdir.
2. **Borsada Çekim'i açıp USDT'yi seçin.** Sonra genellikle ağ sorulur. **TRON (TRC20)** seçin. Ağ, adresinizin ağı olmalı: `T…` TRON'dur; `0x…` Ethereum, BNB Smart Chain ve benzerleridir.
3. **Adresi yapıştırın ve tamamını** cüzdandakiyle karşılaştırın, yalnızca başını ve sonunu değil. TRC-20 için memo gerekmez.
4. **Ücrete ve alt sınıra bakın.** Ücret sabittir: Aralık 2026'da Binance ve OKX'te 2, Bybit'te 1,3, MEXC ve HTX'te 1,2 USDT ([tam tablo](/tr/learn/usdt-withdrawal-fees-exchanges/)). Genellikle elinize geçecek tutardan düşülür.
5. **Önce izin verilen en küçük tutarı gönderin.** Cüzdana ulaşınca kalanını yollayın. Deneme ikinci bir ücrete mal olur. 1.000 USDT'de ucuz bir sigortadır, 30 USDT'de değmez.
6. Telefonunuza ya da e-postanıza gelen kodla **onaylayın** ve bekleyin. Ağ [yaklaşık bir dakika](/tr/learn/how-long-does-usdt-trc20-transfer-take/) sürer; borsanın kendi kontrolü daha uzun olabilir.

## Yanında biraz TRX de çekin

Unutulan adım budur. USDT boş cüzdana sorunsuz gelir ama sonra çıkamaz, çünkü göndermek enerji ya da TRX ister. Aynı gün TRON ağıyla **yaklaşık 10 TRX** çekin. Ücret 1–3 TRX, Binance'te alt sınır 20 TRX'tir
([borsalara göre ücretler](/tr/learn/how-to-get-trx-for-fees/)).

Bu, yeni adresi de etkinleştirir. 3 TRX ile daha sonra [TRON enerjisi kiralayıp](/tr/rent-tron-energy/) USDT'yi 6,43 TRX yakmak yerine 2,5 TRX'e gönderebilirsiniz.

## TRC-20 mi, başka ağ mı?

TRC-20 artık borsadan çıkmanın en ucuz yolu değil. USDT kendi cüzdanınızda kalacaksa ve cüzdan destekliyorsa BNB Smart Chain ya da TON çoğu zaman 0,3 USDT'nin altında tutar. Şu durumlarda TRC-20 seçin:

- ödeme yaptığınız kişiler TRC-20 istiyorsa;
- USDT'yi yalnızca TRC-20 kabul eden bir yere göndereceksiniz;
- sonraki ücret için BNB ya da ETH tutmak istemiyorsanız.

Bütün rakamlar [USDT göndermek için en ucuz ağ](/tr/learn/cheapest-network-to-send-usdt/) yazısında.

## Gelmezse

1. Borsanın geçmişinde çekime bakın. **TXID yoksa** henüz gönderilmemiştir: bekleyin ya da desteğe yazın.
2. TXID varsa [Tronscan'da bakın](/tr/learn/check-usdt-trc20-transaction-tronscan/). Başarılı yazıyor ve adres sizinse USDT oradadır, cüzdan göstermiyordur. USDT (TRC20) tokenını ekleyin.
3. Başka ağ seçtiniz. Adres kendinizinse USDT genellikle güvendedir:
   [ne yapmalı](/tr/learn/usdt-sent-to-wrong-address-or-network/).

*Kaynaklar: çekim ücretleri ve alt sınırlar borsaların 24 Aralık 2026'daki kendi açık verilerinden; Bybit, OKX ve MEXC için 1–3 Aralık'ta kontrol edilmiş bir karşılaştırmadan. Haber verilmeden değişirler; çekim ekranı ne diyorsa o geçerlidir.*
