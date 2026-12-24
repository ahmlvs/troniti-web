---
title: "TRON enerjisi nasıl alınır: beş yol, maliyeti ve hızı"
description: "Bir saatliğine kiralamak, başka cüzdana satın almak, TRX stake etmek, öbür cüzdanınızdan aktarmak ya da işi uygulamaya bırakmak. Aralık 2026 fiyatları."
updated: 2026-12-24
publish: 2027-03-11
tags: ["energy", "basics"]
section: energy
order: 2
figure:
  title: "65.000 enerji, bir USDT transferi"
  lines:
    - { l: "onun yerine TRX yakmak", r: "6,43 TRX", tone: "bad" }
    - { l: "bir saat kiralamak", r: "1,5–5,3 TRX, saniyeler", tone: "ok" }
    - { l: "kendi stake'iniz", r: "6.674 TRX, günde bir kez" }
    - { l: "başka cüzdanınızdan", r: "stake varsa ücretsiz" }
    - { l: "troniti", r: "2,5 TRX, yaklaşık 15 saniye", tone: "accent" }
---

**Kısa cevap:** enerjiyi kimse bedava dağıtmaz ama almak kolaydır. Şimdi bir transfer için **bir saatliğine kiralayın**: burada 2,5 TRX, piyasada 1,5–5,3 TRX, saniyeler içinde gelir. Her gün gönderiyor ve TRX'i zaten tutuyorsanız **yaklaşık 6.700 TRX stake edin**, günde 65.000 alın. Hiç enerji yoksa ağ 6,43 TRX, alıcıda
USDT yoksa 13,03 TRX yakar.

## Beş yol

| yol | 65.000'in maliyeti | ne kadar hızlı | kime uygun |
| --- | --- | --- | --- |
| bir saat kiralamak | 1,5–5,3 TRX | yaklaşık 10–15 saniye | bir ya da birkaç transfer |
| başka adrese satın almak | aynı | aynı | TRX'i olmayan cüzdan |
| kendi TRX'inizi stake etmek | 6.674 TRX tutmak, geri almak 14 gün | hemen | günlük transferler |
| başka cüzdanınızdan | 0,28 TRX, çoğu zaman 0 | saniyeler | birkaç cüzdan, birinde stake |
| cüzdanın içindeki kiralama | Trust Wallet'ta yaklaşık 3,9 TRX | gönderme ekranında | ek adım istemeyenler |

## 1. Bir saatliğine kiralamak

Sağlayıcıya TRX ödersiniz, o da enerjiyi adresinize verir. Adresinizden başka bir şey vermezsiniz.

1. [Alıcıya bakın](/tr/learn/check-usdt-wallet-address/): biraz bile USDT varsa 65.000, yoksa 131.000 gerekir.
2. [TRON enerjisi kiralama](/tr/rent-tron-energy/) sayfasında, USDT göndereceğiniz cüzdandan 2,5 ya da 5 TRX gönderin.
3. Enerji cüzdanda görünene kadar bekleyin, USDT'yi bir saat içinde gönderin.

Fiyat sağlayıcıya ve saate göre değişir: dört haftada en ucuzu ortalama 1,49, en pahalısı 5,31 TRX'ti; UTC sabahları akşamlardan ucuzdu
([en ucuzu kim](/tr/learn/cheapest-tron-energy-rental/), [şimdiki fiyatlar](/tr/tron-energy-price/)).

## 2. Başka bir adrese satın almak

Ödeyen ile alan iki ayrı cüzdan olabilir. USDT, TRX'i olmayan bir cüzdandaysa işe yarar: [TRON enerjisi satın alma](/tr/buy-tron-energy/), bir transfer için 2,49 TRX. Alan adres etkinleştirilmiş olmalı, yani en az bir kez TRX almış olmalı.

## 3. Kendi TRX'inizi stake etmek

Cüzdanınızda TRX'i “enerji için” stake edin. Bir TRX günde yaklaşık 9,74 enerji verir; günlük bir transfer yaklaşık 6.600 TRX ister. TRX sizin kalır ama geri almak 14 gün sürer ve kullanılmayan enerji birikmez
([tam tablo](/tr/learn/tron-energy-per-trx-staked/)).

## 4. Öbür cüzdanınızdan aktarmak

Cüzdanlarınızdan birinde stake varsa enerjisini diğerine verebilir. Tek işlemdir ve istediğiniz zaman geri alabilirsiniz ([nasıl delege edilir](/tr/learn/delegate-tron-energy/)). Başkasından aldığınız enerji devredilemez.

## 5. İşi cüzdana bırakmak

Trust Wallet, yakmaktan ucuz olduğunda [Tronify üzerinden kiralar](/tr/learn/trust-wallet-usdt-trc20-fee/). En rahat yoldur, en ucuzu değil. TronLink'teki [GasFree](/tr/learn/gasfree-tronlink-fee/) daha da ileri gider: enerjiyi düşünmezsiniz, transfer başına 1,5 USDT.

Büyük ve düzenli miktarlar için [JustLend](/tr/learn/justlend-energy-rental/) de var: saniyeyle kiralayan ve iade edilen bir rezerv isteyen sözleşme.

## Neden yine de TRX yandı

- **Az geldi.** USDT'si olmayan alıcı için 65.000 yetmez.
- **Saat dolmuştu** ya da enerji henüz gelmemişti. Göndermeden önce cüzdandaki sayıya bakın.
- **Başka adrese gitti.** Kiralamada enerji, ödeyen cüzdana gelir.
- **Bant genişliğiydi.** 0,345 TRX [ayrı bir kaynaktır](/tr/learn/tron-energy-vs-bandwidth/).

## “Bedava enerji”

Bazı siteler bir kerelik deneme verir. Gerçektir ve genellikle azdır. “Size enerji vermek” için kurtarma ifadenizi, *approve* imzası ya da yetki değişikliği isteyen site ya da bot sizi soyuyordur. Gereken tek şey adresinizdir.

*Nasıl ölçtük: sağlayıcı fiyatları 27 Kasım – 24 Aralık 2026 arasında saatlik 646 okumadan; stake ve yakma rakamları ağın 24 Aralık'taki parametreleridir.*
