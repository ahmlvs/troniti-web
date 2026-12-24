---
title: "USDT adresi dondurulmuş mu? Tether kara listesi TRON'da nasıl kontrol edilir"
description: "Tether, TRON'daki her adreste USDT'yi dondurabilir: bugün 8.738 adres dondurulmuş. Nasıl ücretsiz kontrol edilir, neyi engeller, ne yapılır."
updated: 2026-12-24
publish: 2027-02-04
tags: ["safety", "basics"]
section: safety
order: 5
figure:
  title: "TRON'da USDT dondurmaları, 24 Aralık 2026"
  lines:
    - { l: "2020'den beri dondurulan adres", r: "9.748" }
    - { l: "hâlâ dondurulmuş", r: "8.738", tone: "bad" }
    - { l: "son 30 günde", r: "419", tone: "bad" }
    - { l: "şimdiye kadar çözülen", r: "1.024 kez", tone: "ok" }
    - { l: "dondurma sonrası yok edilen USDT", r: "1,18 milyar", tone: "bad" }
    - { l: "bir adresi kontrol etmek", r: "ücretsiz, cüzdansız", tone: "accent" }
---

**Kısa cevap:** [Tronscan](https://tronscan.org/#/contract/TR7NHqjeKQxGTCi8q8ZY4pL8otSzgjLj6t)'da USDT sözleşmesini açın, Contract, ardından Read
Contract bölümüne girin, `isBlackListed` satırını bulun, adresi yapıştırıp sorguyu çalıştırın. **True** (ya da 1), Tether'in adresi dondurduğu
anlamına gelir. **False** (ya da 0), şu anda dondurulmadığını gösterir. Ücretsizdir ve cüzdan bağlamanız gerekmez.

## Dondurma nedir

USDT, Tether'in yönettiği bir sözleşmedir ve sözleşmede bir kara liste vardır. Tether buna istediği adresi ekleyebilir; bunu genellikle polisin,
mahkemenin talebiyle ya da yaptırım listesi nedeniyle yapar. TRON ağı bunu yapmaz ve geri alamaz.

Adresin sahibi için durum şöyledir:

| işlem | dondurulmuş adreste |
| --- | --- |
| USDT göndermek | ne kadar ücret öderseniz ödeyin başarısız olur |
| USDT almak | çalışır, yeni USDT de orada sıkışır |
| TRX ve başka token göndermek | çalışır |
| USDT bakiyesini görmek | Tether yok edene kadar görünür |

Enerji, TRX ya da başka bir cüzdan uygulaması işe yaramaz: reddeden sözleşmenin kendisidir.

## Ne kadar sık olur

TRON'daki USDT sözleşmesinin Haziran 2020'den beri kaydettiği bütün dondurmaları okuduk.

| yıl | dondurma |
| --- | --- |
| 2020–2021 | 38 |
| 2022 | 315 |
| 2023 | 275 |
| 2024 | 1.225 |
| 2025 | 3.509 |
| 2026, 24 Aralık'a kadar | 4.425 |

Toplamda 9.748 adres için 9.787 dondurma: bazıları iki kez donduruldu. Son bir ayda günde yaklaşık 14 oldu. USDT tutan milyonlarca adresin
yanında nadirdir ama 2024'ten beri her yıl artıyor.

- **Bazıları kaldırılır.** Listeden 1.024 çıkarma oldu, 732'si 2026'da. Yarısı 49 günden kısa sürdü.
- **Bazıları kalıcı biter.** Tether, dondurulmuş adreslerdeki USDT'yi 1.359 kez yok etti; toplam 1,18 milyar, çoğu zaman başkasına yeniden çıkarmak
  için. Bunların yarısı dondurmadan sonraki 153 gün içinde oldu.

## Bir adres adım adım nasıl kontrol edilir

1. Adresi kopyalayın. `T` ile başlar.
2. Tronscan'da USDT sözleşmesini açın: `TR7NHqjeKQxGTCi8q8ZY4pL8otSzgjLj6t`. Sözleşme adresinin tamamını karşılaştırın; sahte USDT tokenları var.
3. Contract → Read Contract → `isBlackListed`.
4. Adresi yapıştırın, sorguyu çalıştırın, true mu false mu bakın.

**Büyük ya da alışılmadık bir işlemden önce kontrol edin**: tanımadığınız birinden USDT almadan, nakitle satın almadan ya da büyük tutar göndermeden önce.
**Gönderdiğiniz** adrese de bakın: dondurulmuş adrese giden USDT iki taraf için de orada sıkışır. Aynı kontrolü biz de yapıyoruz:
[enerji mağazamız](/tr/buy-tron-energy/) dondurulmuş adrese enerji satmaz, çünkü transfer zaten başarısız olur.

## Bu kontrol neyi söylemez

“False”, “şu anda dondurulmamış” demektir. USDT'nin nereden geldiğini söylemez. Size çalıntı USDT ulaştıysa dondurma daha sonra gelebilir. Ücretli “AML
kontrolleri” bir risk puanı verir; bu bir tahmindir, güvence değildir.

**Sahte kontrol araçlarına dikkat edin.** Gerçek kontrol için adres yeter. “USDT'nizin temiz olduğunu doğrulamak” için cüzdan bağlamanızı, bir şey
imzalamanızı ya da deneme ödemesi göndermenizi isteyen site ya da bot, USDT'nizi almak için oradadır.

## Kendi adresiniz dondurulduysa

1. **O adrese artık USDT almayın** ve size ödeme yapanlara haber verin.
2. **TRX'inizi ve başka tokenlarınızı taşıyın**, gerekiyorsa. Onlar dondurulmamıştır.
3. **Belgeleri toplayın**: USDT'nin kaynağı, sözleşmeler, borsa dökümleri, yazışmalar, işlem hash'leri.
4. **Tether'e tether.to üzerinden yazın** ve dondurmayı hangi makamın istediğini sorun. Bir makam varsa çözüm oradadır ve avukat işe yarar.
5. **Çözmeyi vaat eden kimseye para vermeyin.** Bir adresi listeden yalnızca Tether çıkarabilir.

*Nasıl ölçtük: TRON'daki USDT sözleşmesinin 26 Haziran 2020 – 24 Aralık 2026 arasındaki bütün `AddedBlackList`, `RemovedBlackList` ve
`DestroyedBlackFunds` olayları. Son olayı dondurma olan adres hâlâ dondurulmuş sayılır. Sorguyu bir dondurulmuş, bir temiz adreste denedik.*
