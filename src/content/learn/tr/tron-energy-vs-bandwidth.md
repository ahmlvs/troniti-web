---
title: "TRON'da enerji ve bant genişliği: hangisi neyi öder, size hangisi gerekir"
description: "Enerji sözleşmenin çalışmasını, bant genişliği işlemin boyutunu öder. TRX ve USDT transferi ne harcar, ne ücretsizdir ve neden yine de ücret alınır."
updated: 2026-12-24
publish: 2027-03-04
tags: ["energy", "basics"]
section: energy
order: 1
figure:
  title: "TRON'da bir işlem ne harcar"
  lines:
    - { l: "TRX göndermek", r: "yaklaşık 270 bant genişliği, 0 enerji", tone: "ok" }
    - { l: "USDT göndermek", r: "345 + 64.285 enerji", tone: "bad" }
    - { l: "boş adrese USDT göndermek", r: "345 + 130.285", tone: "bad" }
    - { l: "her cüzdana ücretsiz", r: "günde 600 bant genişliği", tone: "ok" }
    - { l: "ücretsiz enerji", r: "yok", tone: "accent" }
---

**Kısa cevap:** **bant genişliği** bir işlemin boyutunu öder ve her işlem ister. **Enerji** akıllı sözleşmenin çalışmasını öder ve yalnızca sözleşme çağrıları ister. TRX göndermek sadece bant genişliği kullanır. USDT göndermek ikisini de kullanır, çünkü USDT bir sözleşmedir. Her gün 600 bant genişliği
ücretsizdir, enerji ise hiç ücretsiz değildir; USDT göndermenin TRX'e mal olması, TRX göndermenin neredeyse bedava olması bu yüzdendir.

## Yan yana

| | bant genişliği | enerji |
| --- | --- | --- |
| neyi öder | işlemin baytlarını | akıllı sözleşmenin işini |
| nerede gerekir | her işlemde | USDT, takas, izin, her sözleşme |
| ücretsiz | etkin cüzdan başına günde 600 | yok |
| bitince fiyatı | birim başına 1.000 SUN (0,001 TRX) | birim başına 100 SUN (0,0001 TRX) |
| stake edilen bir TRX verir | günde 1,62 | günde 9,74 |
| geri gelir | 24 saatte yavaş yavaş | 24 saatte yavaş yavaş |
| kiralanabilir mi | evet, nadiren gerekir | evet, insanların kiraladığı budur |

## Sık yapılan işlemler ne harcar

| işlem | bant genişliği | enerji | kaynak yoksa yanan |
| --- | --- | --- | --- |
| TRX göndermek | 265–268 | 0 | 0,27 TRX |
| USDT, alıcıda USDT var | 345 | 64.285 | 6,77 TRX |
| USDT, alıcıda USDT yok | 345 | 130.285 | 13,37 TRX |
| bir sözleşmeye ilk izin (approve) | yaklaşık 345 | 99.764 | 10,3 TRX |
| başka cüzdana enerji vermek | 281 | 0 | 0,28 TRX |

Günün ilk işlemi genellikle ücretsiz 600'e sığar, bant genişliği bir şeye mal olmaz. İlk USDT transferinde 6,43 TRX, ikincisinde 6,77 görmenizin nedeni budur.

## Şaşırtan kural: bant genişliği ya hep ya hiç

Bant genişliği iki ayrı yerden gelir: stake ettiğiniz (ya da size verilen) ve ücretsiz 600. Bir işlem bunlardan birine **bütünüyle** sığmalıdır. 200 stake'ten, 300 ücretsiz varsa 345'lik işlem hiçbirine sığmaz ve tamamı için 0,345 TRX yakarsınız.

**Enerji farklıdır.** Ağ elinizdeki enerjiyi alır, yalnızca eksik kısım için TRX yakar. 40.000 enerjiyle 64.285'lik transfer 6,43 yerine 2,43 TRX yakar.

Bu, iki sık soruyu açıklar:

- *“Enerjim var, neden 0,345 TRX ödedim?”* O bant genişliğiydi. Günlük ücretsiz 600 bir USDT transferine yeter, ikiye yetmez.
- *“65.000 enerji kiraladım, neden TRX yandı?”* Alıcıda USDT yoktu ve transfer 130.285 istedi.

## Size hangisi gerekir

- **Yalnızca TRX gönderiyorsanız:** hiçbiri. Ücretsiz bant genişliği günde iki transfere yeter.
- **USDT gönderiyorsanız:** enerji. Maliyetin %95'i odur. [65.500 enerjiyi 2,5 TRX'e kiralayın](/tr/rent-tron-energy/), bant genişliği için 0,5 TRX ayırın.
- **Günde birçok kez USDT gönderiyorsanız:** enerji, sonra bant genişliği de: transfer başına 0,345 TRX birikir. Bant genişliği için [stake](/tr/learn/tron-energy-per-trx-staked/) kârlı olmaya başlar.
- **Kazanmak için TRX stake ediyorsanız:** enerji. [Kiralama talebi](/tr/learn/how-much-does-tron-energy-rental-pay/) oradadır.

## Kendinizinkini nasıl görürsünüz

TronLink gibi cüzdanlar iki sayıyı da bakiyenin altında gösterir. [Tronscan](https://tronscan.org)'da adresinizi açıp Resources bölümüne bakın: şu anda olan ve günlük azami miktar. Yeni cüzdanda “Enerji 0” normaldir.
[Enerji bulmanın bütün yolları](/tr/learn/how-to-get-tron-energy/).

*Nasıl ölçtük: boyutlar ve enerji, 22–24 Aralık 2026'daki 240 blokta başarılı işlemlerden; fiyatlar ve havuz büyüklükleri ağın 24 Aralık'taki parametreleridir.*
