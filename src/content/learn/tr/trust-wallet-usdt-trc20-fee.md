---
title: "Trust Wallet USDT TRC-20 ücreti: neden 6 ya da 13 TRX, nasıl düşer"
description: "Trust Wallet'tan USDT TRC-20 göndermek 6,43 TRX yakar, alıcıda USDT yoksa 13,03. Yerleşik Tronify kiralaması ne yapar ve nasıl daha az ödersiniz."
updated: 2026-12-24
publish: 2026-12-28
tags: ["fees", "energy"]
section: send
order: 5
figure:
  title: "Trust Wallet'tan USDT TRC-20"
  lines:
    - { l: "alıcıda USDT var", r: "6,43 TRX", tone: "bad" }
    - { l: "alıcıda USDT yok", r: "13,03 TRX", tone: "bad" }
    - { l: "yerleşik kiralama (Tronify)", r: "%40'a kadar daha az" }
    - { l: "enerji zaten cüzdanınızda", r: "0 TRX", tone: "ok" }
    - { l: "troniti Kirala, göndermeden önce", r: "2,5 TRX", tone: "accent" }
---

**Kısa cevap:** bu ücreti Trust Wallet değil, TRON ağı belirler. Adresinizde enerji yoksa bir USDT transferi,
alıcıda zaten USDT varsa **6,43 TRX**, yoksa **13,03 TRX** yakar. Bugün daha önce bir şey gönderdiyseniz buna
0,345 TRX eklenir. Adresinizde enerji varsa ağ önce onu kullanır ve o kısım için hiçbir şey yakmaz.

## Ekrandaki ücret ne anlama geliyor

| gördüğünüz ücret | nedeni |
| --- | --- |
| yaklaşık 6,4 TRX | alıcıda USDT var, sizin cüzdanınızda enerji yok |
| yaklaşık 6,8 TRX | aynı durum, ayrıca bugünün ücretsiz bant genişliği bitmiş |
| yaklaşık 13 TRX | alıcının USDT bakiyesi şu anda sıfır |
| yaklaşık 3–4 TRX ya da USDT olarak bir tutar | Trust Wallet enerjiyi sizin için kiralıyor |
| 0 ya da 0,345 TRX | cüzdanınızda zaten yeterli enerji var |

Gönderdiğiniz tutar hiçbir şeyi değiştirmez: 5 USDT de 50.000 USDT de aynı enerjiyi ister. Ücreti ikiye
katlayan, alıcının bakiyesidir. Sözleşmeye ilk USDT bakiyesini yazmak 64.285 yerine 130.285 enerji ister
([ücret nasıl oluşur](/tr/learn/usdt-trc20-transfer-fee/)).

## Trust Wallet enerjiyi kendisi kiralayabilir

Trust Wallet, 31 Ekim 2025'ten beri bir enerji sağlayıcısı olan Tronify ile çalışıyor. Kiralamak yakmaktan
ucuzsa uygulama bunu normal gönderme ekranında yapar, ödemenin TRX mi USDT mi olacağını seçer ve toplamı siz
onaylamadan önce gösterir. Trust Wallet'a göre tasarruf
[%40'a kadar](https://trustwallet.com/blog/announcements/smarter-tron-transfers). 6,43 TRX'lik bir transferde
bu yaklaşık 3,9 TRX demektir.

Kullanışlıdır, ayar gerektirmez. Ama en düşük fiyat değildir: bu ay en ucuz sağlayıcılar aynı enerji için
ortalama 1,5 TRX civarında istedi ([şu anki fiyatlar](/tr/tron-energy-price/)).

**“Renting energy with Tronify has failed.”** Uygulama bu kez enerjiyi alamadı. USDT'niz yerinde duruyor.
Yeterli TRX'iniz varsa (6,43 ya da 13,03, artı 0,35) normal ağ ücretiyle gönderebilir, daha sonra yeniden
deneyebilir ya da aşağıdaki gibi enerjiyi cüzdana kendiniz koyabilirsiniz.

## Daha az ödemek için: önce enerji, sonra gönder

1. **Alıcıya bakın**, [Tronscan](https://tronscan.org) üzerinden. Biraz bile USDT varsa 65.000 enerji gerekir.
   Sıfırsa 131.000.
2. **Enerjiyi aynı Trust Wallet adresinden kiralayın.** [TRON enerjisi kirala](/tr/rent-tron-energy/) sayfasında
   65.500 enerji için 2,5 TRX, 131.000 için 5 TRX gönderin. Enerji, ödemeyi yapan cüzdana yaklaşık 15 saniyede
   gelir ve bir saat kalır. Hesap açmak ya da cüzdan bağlamak gerekmez.
3. **Gönderme ekranını yeniden açın** ki uygulama ücreti baştan hesaplasın; onaylamadan önce kontrol edin.
4. USDT'yi bu bir saat içinde gönderin.

Üstüne yaklaşık 0,5 TRX bırakın: enerji ödemesi günlük ücretsiz bant genişliğinizin bir kısmını kullanır, bu
yüzden USDT transferinin kendisi 0,345 TRX yakar. Toplam, 6,43 yerine yaklaşık 2,85 TRX olur.

## Trust Wallet'ta hiç TRX yoksa

Yine de gönderebilirsiniz. Enerji adresiniz **için** satın alınıp başka herhangi bir cüzdandan ödenebilir:
[TRON enerjisi satın al](/tr/buy-tron-energy/) sayfasında alıcı olarak Trust Wallet adresinizi yazın. Adrese hiç
TRX gelmediyse önce etkinleştirilmesi gerekir
([TRX olmadan USDT göndermenin üç yolu](/tr/learn/send-usdt-without-trx/)).

## Onaylamadan önce

- **Ağ TRON olmalı.** Adres `T` ile başlar ve tokenın yanında TRC20 yazar. BNB Smart Chain ya da Ethereum
  üzerindeki USDT başka bir tokendır, ücreti de başkadır.
- **Adresi alıcıdan kopyalayın**, işlem geçmişinizden değil: dolandırıcılar oraya benzer adresler yerleştirir
  ([bir adres nasıl kontrol edilir](/tr/learn/usdt-trc20-address/)).
- **Yeterli enerji ya da TRX olmalı.** Eksik kalırsa transfer başarısız olur, harcanan enerji ve TRX geri
  gelmez ([başarısız bir transferin maliyeti](/tr/learn/tron-out-of-energy-error/)).

*Rakamların kaynağı: transfer başına enerji ve yakma fiyatı zincirden okundu (24 Aralık 2026: enerji birimi
başına 100 SUN). Tronify özelliği, Trust Wallet'ın 19 Ağustos 2026'da güncellenen sayfasında anlattığı
gibidir. Sağlayıcı fiyatları son dört haftadaki saatlik ölçümlerimizdir.*
