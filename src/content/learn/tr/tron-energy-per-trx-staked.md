---
title: "1 TRX stake ne kadar enerji verir, transfer başına ne kadar stake gerekir"
description: "Stake edilen bir TRX günde yaklaşık 9,74 enerji verir. Günde bir USDT transferi yaklaşık 6.600 TRX ister. Formül, tablo ve kiralamanın ucuz olduğu durum."
updated: 2026-12-24
publish: 2027-02-18
tags: ["energy", "staking"]
section: energy
order: 4
figure:
  title: "stake'ten gelen enerji, 24 Aralık 2026"
  lines:
    - { l: "1 TRX", r: "günde 9,74 enerji" }
    - { l: "günde bir USDT transferi", r: "6.601 TRX" }
    - { l: "USDT'si olmayan adrese", r: "13.378 TRX", tone: "bad" }
    - { l: "10.000 TRX", r: "günde 97.387 enerji" }
    - { l: "aynı transfer için kiralamak", r: "2,5 TRX", tone: "accent" }
---

**Kısa cevap:** 24 Aralık 2026'da enerji için stake edilen bir TRX **günde 9,74 enerji** veriyordu. USDT'si olan birine transfer 64.285 enerji ister; yani günde bir ücretsiz transfer için **yaklaşık 6.600 TRX** stake gerekir. Alıcıda USDT
yoksa yaklaşık 13.400.

## Stake'iniz ne kadar enerji verir

| enerji için stake | günde enerji | günde USDT transferi |
| --- | --- | --- |
| 1.000 TRX | 9.739 | yaklaşık 7 günde bir |
| 6.601 TRX | 64.285 | 1 |
| 10.000 TRX | 97.387 | 1,5 |
| 50.000 TRX | 486.935 | 7,6 |
| 100.000 TRX | 973.870 | 15 |
| 1.000.000 TRX | 9.738.700 | 151 |

Transferler USDT'si olan alıcılaradır. Olmayanlar için sayıyı ikiye bölün.

## Formül

Günlük enerjiniz = **180 milyar × sizin stake'iniz ÷ enerji için yapılan bütün stake**.

Ağ günde hep aynı miktarı, 180 milyar enerjiyi dağıtır. 24 Aralık'ta enerji için 18,48 milyar TRX stake edilmişti ve 180 ÷ 18,48 = 9,74. Başkaları daha çok stake ettikçe payınız küçülür; sayı her gün biraz değişir. Temmuz 2026 sonunda
9,60'tı.

Bant genişliği de kendi havuzundan aynı şekilde çalışır: 26,65 milyar TRX'e günde 43,2 milyar, yani **TRX başına 1,62**. Bir USDT transferi 345 ister; günlük ücretsiz 600 yetmiyorsa her ek transfer için bant genişliğine yaklaşık 213 TRX
stake gerekir.

## İnsanları şaşırtan üç şey

- **Enerji birikmez.** Bu sayı bir tavandır. Bir ay hiç kullanmasanız da elinizde bir günlük enerji olur.
- **Gece yarısı değil, 24 saat boyunca geri gelir.** Öğlen hepsini harcarsanız akşam altıda dörtte biri geri gelmiş olur.
- **Az, sıfır demek değildir.** Transfer elinizdekinden fazlasını isterse ağ olanı kullanır, kalanı için TRX yakar.

## Stake mi, kiralama mı?

Stake edilen TRX harcanmaz: 14 gün bekleyerek geri alabilirsiniz. Ama bu, çalışabilecek paradır. 6.601 TRX, 0,287 $'dan yaklaşık 1.900 $ eder.

Aynı stake her durumda oy ödülü kazanır. Enerjisini kullanmıyorsanız yılda yaklaşık %8,7'ye, yani 574 TRX'e kiraya verebilirsiniz. Demek ki kendi enerjinizi kullanmak, almadığınız kiraya mal olur:

| ne sıklıkla gönderiyorsunuz | kendi enerjiniz, transfer başına | kiralamak |
| --- | --- | --- |
| her gün | 1,6 TRX | 2,5 TRX |
| yılda 230 kez | 2,5 TRX | 2,5 TRX |
| haftada bir | 11 TRX | 2,5 TRX |
| ayda bir | 48 TRX | 2,5 TRX |

**Neredeyse her gün gönderiyor ve TRX'i zaten tutuyorsanız stake edin.** Ara sıra gönderiyorsanız [enerjiyi bir saatliğine kiralayın](/tr/rent-tron-energy/), 65.500 enerji 2,5 TRX, TRX'iniz de kazanmaya devam etsin.

## Zaten stake'iniz varsa

- **Ne için** stake edildiğine bakın. Bant genişliği için yapılan stake enerji vermez ve seçim her stake'te yeniden yapılır.
- Kullanmadığınız enerjiyi [başka bir cüzdana verebilir](/tr/learn/delegate-tron-energy/) ya da kiraya verebilirsiniz ([ne kadar kazandırır](/tr/learn/how-much-does-tron-energy-rental-pay/)).
- Oy vermeyi unutmayın: aynı TRX yılda yaklaşık %3,3 daha kazandırır
  ([kime oy verilir](/tr/learn/tron-super-representatives-voting-rewards/)).

*Nasıl ölçtük: ağın toplam enerjisi, toplam stake ve fiyatlar 24 Aralık 2026'da zincirden okundu. Yıllık %8,7 kira geliri, pazarların payından sonra, yönettiğimiz cüzdanlar için esas aldığımız orandır.*
