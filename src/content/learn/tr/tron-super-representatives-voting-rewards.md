---
title: "TRON süper temsilcileri: kime oy verilir, oy vermek ne kazandırır"
description: "Bir TRON süper temsilcisine oy vermek, stake edilen TRX'e yılda yaklaşık %3,0–3,3 kazandırır. Kim ne ödedi ve hiçbir şey ödemeyen iki seçim."
updated: 2026-12-24
publish: 2027-02-08
tags: ["staking", "basics"]
section: earn
order: 9
figure:
  title: "oy ödülü, yıllık, 24 Aralık 2026"
  lines:
    - { l: "en iyi süper temsilci", r: "%3,33", tone: "ok" }
    - { l: "en büyüğü, 1. sıra", r: "%3,14" }
    - { l: "27'nin en düşüğü", r: "%3,00" }
    - { l: "%100'ünü kendine ayıran", r: "%0", tone: "bad" }
    - { l: "stake edip oy vermemek", r: "%0", tone: "bad" }
    - { l: "enerji de kiraya verilirse", r: "yaklaşık %12", tone: "accent" }
---

**Kısa cevap:** TRX stake edip oy verirseniz, hemen her iyi süper temsilciden yılda yaklaşık **%3,3** kazanırsınız. 27'nin en iyisi ile en kötüsü arasında
yalnızca üçte bir puan fark var. Asıl pahalıya gelen, **hiç oy vermemek** ya da ödülün %100'ünü kendine ayıran bir adaya oy vermektir. İkisi de sıfır öder.

## Süper temsilci ne yapar

27 süper temsilci (SR) sırayla TRON bloklarını üretir. Onları TRX sahipleri seçer: stake edilen her TRX bir oy verir. Karşılığında ağ, oy verenlere blok blok
ödeme yapar:

- **Blok başına 128 TRX**, en çok oy alan 127 aday arasında oylarıyla orantılı bölüşülür;
- **Blok başına 8 TRX**, bloğu üreten SR'ye gider. Yalnızca ilk 27 blok üretir.

Her aday bir payı kendine ayırır, buna **brokerage** denir; kalanı oy verenlere gider. Bu oran herkese açıktır ve her an değişebilir.

## 24 Aralık 2026'da ne ödediler

| süper temsilci | sıra | kendine ayırdığı | oy verenin yıllık kazancı |
| --- | --- | --- | --- |
| okcoin.jp | 26 | %5 | %3,330 |
| metaversehome | 17 | %0 | %3,329 |
| tronspark.com | 18 | %2 | %3,329 |
| nansen.ai | 25 | %5 | %3,329 |
| Binance | 24 | %5 | %3,309 |
| OKX | 21 | %4 | %3,303 |
| p2p.org | 19 | %5 | %3,255 |
| Kraken | 27 | %10 | %3,215 |
| Poloniex | 1 | %0 | %3,138 |
| t.network | 2 | %5 | %3,000 |

Bunlar kendi cüzdanınızdan oy vermenin ödülüdür, aynı şirketlerin “Earn” ürünlerinin oranları değildir.

**En büyüğü neden daha az ödüyor?** Her SR aşağı yukarı aynı sayıda blok üretir. Blok başına 8 TRX ona oy verenler arasında bölünür; oy ne kadar çoksa kişi
başına düşen o kadar azdır. Kendine %5 ayıran bir SR bu yüzden hiç ayırmayandan fazla ödeyebilir.

10.000 TRX'te ilk satır ile son satır arasındaki fark yılda 33 TRX'tir. Oy vermemenin bedeli 333'tür.

## Hiçbir şey ödemeyen iki seçim

- **Stake edip oy vermeyi unutmak.** Stake size oy verir ama onları kullanmaz. TronLink'te de Tronscan'da da oy vermek ayrı bir adımdır.
- **Brokerage'ı %100 olan aday.** O gün 28. sırada olan her şeyi kendine ayırıyordu. Onaylamadan önce bu orana bakın.

## Nasıl oy verilir

1. Enerji ya da bant genişliği için TRX stake edin. İkisinde de TRX başına bir oy alırsınız.
2. Cüzdanınızda ya da [Tronscan](https://tronscan.org)'da süper temsilciler listesini açın, birini seçin ve bütün oylarınızı ona verin. Oyları bölebilirsiniz
   ama pek anlamı yoktur.
3. Oylar bir sonraki altı saatlik döngüden itibaren sayılır.
4. **Ödülü kendiniz talep edin.** Siz alana kadar bekler; 24 saatte bir kez alabilirsiniz.
5. Ödülü stake edin ve **yeniden oy verin**. Yeni stake, siz oy verene kadar boşta duran oylar ekler. Her yeni oy öncekinin yerine geçer; bu yüzden toplam
   sayıyı yazın.

Oy vermek TRX'inizi stake'in ötesinde kilitlemez ve SR paralarınıza asla erişemez. Stake'in bir kısmını çekerseniz oyların da aynı oranı gider
([stake'ten çıkış nasıl çalışır](/tr/learn/unstake-trx/)).

## Seçiminize ne sıklıkla bakmalı

Ayda bir yeter. Üç şeye bakın: hâlâ ilk 27'de mi, brokerage'ı arttı mı, oranı en iyiye yakın mı. Oy verenlere ağ dışında fazladan ödeme vaatleri yalnızca
vaade dayanır.

## Oy, gelirin küçük yarısı

Aynı stake edilmiş TRX enerji de verir ve enerji kiraya verilebilir. Oy yılda yaklaşık %3,3, kira ise üzerine yaklaşık %8,7 getirir
([bu rakamlar nereden geliyor](/tr/learn/how-much-does-tron-energy-rental-pay/)). Elle yapmak her gün talep etmek, stake etmek, oy vermek ve kiraya vermek
demektir. troniti'nin [TRON Staking](/tr/tron-staking/) hizmeti bunların hepsini kendi cüzdanınızdan, ücretsiz yapar ve her gün en çok ödeyen SR'yi seçer.

*Nasıl ölçtük: sıralar, oylar ve brokerage 24 Aralık 2026, 16:00 UTC'de zincirden okundu. Yıllık oran, oy başına günlük ödülün 365 ile çarpımıdır;
yeniden yatırım dahil değildir.*
