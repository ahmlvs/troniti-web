---
title: "sTRX'in 2026'daki gerçek getirisi: JustLend'de TRX ne kazandırdı"
description: "sTRX son 7, 30 ve 180 günde yıllık %4,3, tam yılda %5,1 kazandırdı. 24 Aralık 2026'da tokenın zincirdeki kendi değişim oranından okundu."
updated: 2026-12-24
publish: 2027-01-07
tags: ["staking", "markets"]
section: earn
order: 8
figure:
  title: "JustLend'de sTRX, 24 Aralık 2026"
  lines:
    - { l: "1 sTRX", r: "1,3307 TRX" }
    - { l: "son 30 gün, yıllık oran", r: "%4,4", tone: "ok" }
    - { l: "son 180 gün", r: "%4,3", tone: "ok" }
    - { l: "son 365 gün", r: "%5,1" }
    - { l: "kendiniz oy verirseniz", r: "en fazla %3,3" }
    - { l: "stake'ten çıkış", r: "14 gün" }
---

**Kısa cevap:** sTRX 2026 yazından beri yılda yaklaşık **%4,3** kazandırıyor. Son tam yılda **%5,1** kazandırdı,
çünkü o yılın ilk yarısı daha çok ödüyordu. Bu rakamları bir reklamdan almadık: sTRX'in zincirdeki kendi değişim
oranından geliyorlar ve iki dakikada kontrol edebilirsiniz.

## Kimseye güvenmeden sTRX getirisi nasıl okunur

sTRX, JustLend üzerinden stake edilmiş TRX'tir. TRX verir, sTRX alırsınız. Elinizdeki sTRX sayısı değişmez, ama her
biri her gün biraz daha fazla TRX eder. Yani getiri, değişim oranının ne kadar büyüdüğüdür.

24 Aralık 2026'da bir sTRX **1,330750 TRX** ediyordu. Daha önce ne ettiği, o günlerdeki gerçek yatırmalardan:

| kaç gün önce | 1 sTRX | o günden beri artış | yıllık oran |
| --- | --- | --- | --- |
| 8 | 1,329497 TRX | %0,09 | **%4,3** |
| 31 | 1,325911 TRX | %0,36 | **%4,4** |
| 92 | 1,317065 TRX | %1,04 | **%4,2** |
| 181 | 1,303091 TRX | %2,12 | **%4,3** |
| 271 | 1,285749 TRX | %3,50 | **%4,7** |
| 366 | 1,265716 TRX | %5,14 | **%5,1** |

Yıllık oran bileşik getiriyi içerir, çünkü sTRX kendi kendine bileşiklenir. Bir yıl önce 10.000 TRX koysaydınız
şimdi 10.514 TRX çekebilirdiniz.

O yılın ilk yarısı yaklaşık %5,9, ikinci yarısı %4,3 ile geçti. Hazirandan beri oran neredeyse hiç değişmedi.

## Bir web sitesindeki rakam neden farklı olabilir

Bir sayfada gösterilen getiri uzun bir dönemin ortalaması olabilir ve geçmiş bugünden fazla ödüyordu. 14 Ağustos
2026'da JustLend sayfası %6,17 gösteriyordu; ondan önceki yedi günde değişim oranı yıllık %4,09 hızla büyümüştü.
Teklifleri karşılaştırırken rakamın hangi dönemi kapsadığını sorun ya da hesabı kendiniz yapın.

**Kontrol etmek için:** [Tronscan](https://tronscan.org)'de sTRX sözleşmesini açın, `exchangeRate` değerini okuyup
not edin ve bir hafta sonra yeniden bakın. Artış ÷ gün × 365, yaklaşık yıllık orandır.

## Getiri nereden geliyor

- **Oy ödülleri.** Havuz yaklaşık 9,9 milyar TRX stake eder ve onunla oy verir. Ağ, oy veren herkese günde sabit
  miktarda TRX öder; ne kadar çok TRX stake edilirse her birine o kadar az düşer. Getirilerin gerilemesinin nedeni
  budur.
- **Enerji kiralama.** Havuz enerjisini kiraya verir. 24 Aralık'ta stake'inin 1,45 milyar TRX'i kiracılara delege
  edilmişti; Ağustos'ta bu 0,61 milyardı. Bu, havuzun kiralayabileceği enerjinin %29'udur
  ([orada kiralamak ne tutar](/tr/learn/justlend-energy-rental/)).

## sTRX mi, kendi stake'iniz mi?

| | yıllık | iş | TRX'iniz |
| --- | --- | --- | --- |
| kendiniz oy vermek | en fazla %3,3 | ödülü elle talep edip yeniden oy vermek | cüzdanınızda |
| sTRX | yaklaşık %4,3 | yok | JustLend sözleşmesinde, sizde sTRX var |
| stake + enerjinizi kiraya vermek | yaklaşık %12 | her gün, ya da bir hizmet yapar | cüzdanınızda |

**sTRX'in iyi yanı:** yapacak bir şey yok, ödüller bileşiklenir, küçük bir tutarla başlayabilir ve sTRX'i JustLend'de
teminat olarak kullanabilirsiniz.

**Tartmanız gereken:** TRX'iniz bir akıllı sözleşmede durur, yani o sözleşmenin riskini taşırsınız. Çıkış ağın 14
gününü alır ya da sTRX'i bir borsada o günkü fiyattan hemen satarsınız.

**Üçüncü satır**, aynı TRX'in iki kez çalışmasıdır: oy verir ve ürettiği enerji USDT gönderenlere kiralanır.
[TRON Staking](/tr/tron-staking/) ile yaptığımız budur; TRX cüzdanınızdan çıkmaz. En çok büyük tutarlara uyar ve kira
geliri piyasayla birlikte değişir ([%12 nereden geliyor](/tr/learn/how-much-does-tron-energy-rental-pay/)).

*Nasıl ölçtük: 24 Aralık 2026'da sTRX sözleşmesinin `exchangeRate()` değeri; geçmiş oranlar, her tarihten önceki son
50 yatırmanın en büyük dördünde yatırılan TRX ÷ alınan sTRX. Oy: günlük tablomuzdaki en iyi seçilmiş temsilci. Geçmiş
getiri gelecek için söz değildir.*
