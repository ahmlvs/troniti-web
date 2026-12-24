---
title: "USDT göndermek için kaç TRX gerekir: 100, 1.000 ya da 50.000 USDT"
description: "USDT'si olan bir cüzdana herhangi bir tutarda USDT TRC-20 göndermek 6,8 TRX ister, olmayana 13,4. 19.661 gerçek transferde kontrol edildi."
updated: 2026-12-24
publish: 2026-12-31
tags: ["fees", "basics"]
section: send
order: 6
figure:
  title: "bir USDT transferi için tutulacak TRX"
  lines:
    - { l: "alıcıda USDT var", r: "6,8 TRX" }
    - { l: "alıcıda USDT yok", r: "13,4 TRX" }
    - { l: "100 USDT ya da 50.000 USDT", r: "aynı", tone: "ok" }
    - { l: "kiralık enerjiyle", r: "yaklaşık 3 TRX", tone: "accent" }
---

**Kısa cevap:** zaten USDT tutan bir adrese USDT TRC-20 göndermek için cüzdanda **7 TRX**, USDT tutmayan bir
adres için **14 TRX** bulundurun. USDT tutarının önemi yoktur: 100, 1.000 ve 50.000 USDT aynı ücrete gider.
Kiralık enerjiyle yaklaşık **3 TRX** yeter.

## Kesin rakamlar

| alıcı | enerji | enerji için yakılan | + bant genişliği | cüzdanda tutun |
| --- | --- | --- | --- | --- |
| biraz bile USDT'si var | 64.285 | 6,43 TRX | 0,345 TRX | **6,8 TRX** |
| USDT'si sıfır | 130.285 | 13,03 TRX | 0,345 TRX | **13,4 TRX** |

Bant genişliği kısmı yalnızca son bir gün içinde bir şey gönderdiyseniz yakılır: her hesap günde 600 ücretsiz
bant genişliği alır, bir USDT transferi 345 kullanır.

Transfer bir not (memo) taşıyorsa ya da cüzdan birden fazla imza istiyorsa **1 TRX** ekleyin.

## 1.000 USDT göndermek 100 USDT'den pahalı mı?

Hayır. 22–24 Aralık 2026 arasındaki 240 bloktaki tüm USDT transferlerini okuduk, 19.661 başarılı transfer, ve
tutara göre grupladık:

| gönderilen tutar | transfer | USDT'si olan cüzdana enerji | olmayana enerji |
| --- | --- | --- | --- |
| 1–10 USDT | 1.432 | 64.285 | 130.285 |
| 10–100 USDT | 4.432 | 64.285 | 130.285 |
| 100–1.000 USDT | 6.400 | 64.285 | 130.285 |
| 1.000–10.000 USDT | 4.650 | 64.285 | 130.285 |
| 10.000–100.000 USDT | 1.335 | 64.285 | 130.285 |
| 100.000 USDT üzeri | 300 | 64.285 | 130.285 |

Her transfer bu iki rakamdan birini kullandı, başka rakam çıkmadı. Ücret sözleşmeyi çalıştırmak içindir ve
sözleşme her tutar için aynı işi yapar. Bu yüzden tek bir büyük transfer, birkaç küçük transferden çok daha
ucuzdur.

## Alıcınızın hangisi olduğunu nasıl anlarsınız

Adresi [Tronscan](https://tronscan.org)'e yapıştırın ve USDT bakiyesine bakın.

- **Biraz bile USDT varsa**, 0,01 bile olsa: düşük rakam.
- **Sıfırsa**: yüksek rakam. Daha önce USDT tutup hepsini göndermiş adresler ve borsaların yatırma adreslerinin
  çoğu da buraya girer; borsa her yatırmadan sonra onları boşaltır.

Örneğimizde her beş transferden biri (%20) sıfır bakiyeye gitti. Kontrol edemiyorsanız 14 TRX'e göre plan yapın.

## Cüzdan neden yaktığından fazlasını ister

Cüzdanlar bir tahmin gösterir ve çoğu zaman pay ekler; bu yüzden 10, 15, hatta 30 TRX isteyebilirler. Bazı
yardım sayfaları hâlâ 13,5 ve 27 TRX yazıyor. Bunlar, TRON'un enerji fiyatını 210'dan 100 SUN'a indirdiği 29
Ağustos 2025'e kadar doğru rakamlardı. Bugün gerçekte yakılan tutar yukarıdaki tablodadır. TRX'inizin gerisi
cüzdanda kalır.

Ama tablodan daha azıyla göndermeyin. Yarı yolda biten bir transfer başarısız olur ve yaktığı TRX geri gelmez
([o zaman ne olur](/tr/learn/tron-out-of-energy-error/)).

## Daha az TRX ile göndermek

**Bu transfer için enerji kiralayın.** [TRON enerjisi kirala](/tr/rent-tron-energy/) sayfasında aynı cüzdandan 2,5
TRX gönderin; yaklaşık 15 saniyede 65.500 enerji gelir. USDT'si olmayan bir alıcı için 131.000 enerjiye 5 TRX
gönderin. Bant genişliği için yaklaşık 0,35 TRX bırakın. Toplam, 6,43 yerine yaklaşık 2,85 TRX ya da 13,03
yerine 5,35 TRX olur. Diğer sağlayıcılarda fiyat gün içinde değişir ([karşılaştırın](/tr/tron-energy-price/)).

**Her gün mü gönderiyorsunuz?** O zaman [enerji için TRX stake etmeye](/tr/learn/tron-energy-per-trx-staked/) bakın:
günde bir transfer yaklaşık 6.600 TRX stake ister ve stake'i çözdüğünüzde TRX'inizi geri alırsınız.

**Hiç TRX'iniz yok mu?** [TRX olmadan USDT göndermenin üç yolu](/tr/learn/send-usdt-without-trx/) var.

*Nasıl ölçtük: ana ağda 22–24 Aralık 2026 arasında her 240 bloktan biri olmak üzere 240 bloktaki USDT
sözleşmesine yapılan tüm `transfer` çağrıları, makbuzlarıyla birlikte. Yakma fiyatları ağın geçerli
parametreleridir: enerji birimi başına 100 SUN, bant genişliğinin baytı başına 1.000 SUN.*
