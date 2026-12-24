---
title: "USDT TRC-20 almak için TRX gerekir mi? Hayır, göndermek için gerekir"
description: "TRON'da USDT almak ücretsizdir ve TRX istemez, yepyeni bir adreste bile. Sonra göndermek için ne gerekir, size ödeyene nasıl ucuza gelir."
updated: 2026-12-24
publish: 2027-02-15
tags: ["fees", "basics"]
section: send
order: 9
figure:
  title: "USDT TRC-20: almak ve göndermek"
  lines:
    - { l: "0 TRX varken USDT almak", r: "çalışır", tone: "ok" }
    - { l: "yepyeni bir adrese almak", r: "çalışır", tone: "ok" }
    - { l: "ücreti kim öder", r: "gönderen" }
    - { l: "yeni adresten göndermek", r: "önce etkinleştirin", tone: "bad" }
    - { l: "TRX olmadan göndermek", r: "başka cüzdandan enerji", tone: "accent" }
---

**Kısa cevap:** hayır. USDT TRC-20 almak size hiçbir şeye mal olmaz ve TRX gerektirmez. Bütün ücreti gönderen öder. TRX ya da enerji, yalnızca o USDT'yi **siz** başka bir yere göndermek istediğinizde
gerekir.

## USDT geldiğinde ne olur

USDT bakiyeniz, USDT sözleşmesinin içinde adresinizin yanındaki bir satırdır. Gönderenin transferi o satırı değiştirir ve bunun bedelini öder. Cüzdanınız hiçbir şey yapmaz, çevrimiçi olması bile
gerekmez.

Bu, daha önce kimsenin kullanmadığı bir adres için de geçerlidir. 14 Aralık 2026'da okuduğumuz 12 blokta 291 transfer sıfır bakiyeye USDT gönderdi ve bu adreslerin 42'si sonrasında da ağda
etkinleştirilmemişti. USDT yine de oradaydı.

## Göndermek için ne gerekir

| ne gerekir | neden | nasıl bulunur |
| --- | --- | --- |
| **etkinleştirilmiş** adres | ağ, hiç TRX almamış bir adresi tanımaz | adrese gönderilen herhangi bir miktar TRX; etkinleştirme için gönderen 1,1 TRX öder |
| **enerji** ya da yakılacak 6,43 TRX | USDT sözleşmesi çalışmalı; alıcınızda USDT yoksa 13,03 TRX | [2,5 TRX'e kiralayın](/tr/rent-tron-energy/) ya da yakın |
| **bant genişliği** 345 | işlemin boyutu | günde bir kez ücretsiz, yoksa 0,345 TRX |

Bu yüzden yeni bir cüzdana USDT istemeden önce biraz da TRX isteyin ya da borsadan çekin:
[ücretler için TRX nasıl bulunur](/tr/learn/how-to-get-trx-for-fees/). Enerji kiralarsanız yaklaşık 3 TRX yeter.

**USDT geldi ama TRX yok mu?** Yine de çıkarabilirsiniz. Adres daha önce bir kez olsun TRX aldıysa ona
[başka herhangi bir cüzdandan enerji satın alınabilir](/tr/buy-tron-energy/) ve transfer hiçbir şey yakmaz:
[TRX olmadan USDT göndermenin üç yolu](/tr/learn/send-usdt-without-trx/).

## Size ödeyene daha ucuza getirin

Gönderenin ücreti **sizin** bakiyenize bağlıdır. Biraz USDT'niz varsa transfer 64.285, sıfırsa 130.285 enerji ister. Yakılan TRX olarak 6,43'e karşı 13,03.

Düzenli ödeme alıyorsanız **adreste biraz USDT bırakın**. 0,01 USDT bile düşük fiyatı korur. Aralık'ta okuduğumuz her beş transferden biri boş bakiyeye gitti ve gönderene iki katına mal oldu.

## Adresi vermeden önce bakın

- **Ağ TRON (TRC20)** olmalı ve adres `T` ile başlamalı. Ödeyen başka ağdan gönderirse USDT orada olmaz
  ([o zaman ne yapılır](/tr/learn/usdt-sent-to-wrong-address-or-network/)).
- **Kendi cüzdanınızın ya da borsa yatırma adresinizin adresi** olmalı. Borsanın en az yatırma sınırı olabilir; örneğin KuCoin ve HTX'te 1 USDT.
- **Elle yazmadınız, kopyaladınız** ve ödeyen tamamını karşılaştırdı.
- **USDT TRC-20 için memo ya da tag gerekmez.**

## Biri almak için ödeme yapmanız gerektiğini söylüyorsa

“Gelen USDT'nizi açmak için 50 TRX gönderin”, “transferin serbest kalması için etkinleştirme ücreti ödeyin”, “alabilmek için cüzdanda 100 USDT olmalı”. Hepsi dolandırıcılıktır. Ağ alıcıdan hiçbir şey
istemez. İşlem hash'ini isteyin ve [Tronscan'da kontrol edin](/tr/learn/check-usdt-trc20-transaction-tronscan/): orada yoksa kimse bir şey göndermemiştir.

*Nasıl ölçtük: etkinleştirme, 14 Aralık 2026'daki 12 bloktan, hesaplar birkaç dakika sonra okunarak; transfer başına enerji, 22–24 Aralık'taki 19.661 USDT transferinden, %20'si sıfır bakiyeye.*
