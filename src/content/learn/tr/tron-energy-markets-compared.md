---
title: "TRON enerji piyasaları karşılaştırması: satıcının gerçekte eline geçen"
description: "TronSave, TronEnergize ve TEM brüt fiyat gösterir — satıcının eline bunun %70–75'i geçer. Ölçülmüş paylar, sabit ücretler, alt sınırlar ve ödemelerin gelişi."
updated: 2026-12-01
tags: ["markets", "energy"]
order: 4
figure:
  title: "satıcıların gerçekte tuttuğu"
  lines:
    - { l: "TronEnergize", r: "defter fiyatının ~%75'i" }
    - { l: "TronSave", r: "~%75 − işlem başına 0,3 TRX" }
    - { l: "TEM", r: "defter fiyatının ~%70'i" }
    - { l: "emir defterleri", r: "brüt gösterir ✗", tone: "bad" }
    - { l: "cüzdanınız", r: "net alır ✓", tone: "ok" }
---

Enerji piyasası emir defterleri bir rakam gösterir. Cüzdanınız başka bir rakam alır. Aradaki fark
piyasanın payıdır — ve hiçbir piyasa onu fiyatın yanına yazmaz. (Kiraya vermek, enerji ödünç vermek
— piyasalar iki ifadeyi de kullanır; mekanik ve paylar aynıdır.)

Aşağıdaki paylar tahmin ya da kullanım koşulları arkeolojisi değildir: 2026 ortasına kadar kendi
üretim işlemlerimizde ölçüldüler ve sürekli yeniden ölçülüyorlar, çünkü her gün onlara göre
fiyatlıyoruz. (Bu sayfa satıcı tarafıdır. Alıcıların her sağlayıcıda bir transferin enerjisi için ne
ödediği, saatlik kontrol edilerek, [Bugün TRON enerjisi fiyatı](/tr/tron-energy-price/)
sayfasındadır.)

## Kimsenin yazmadığı rakam

Bir alıcı, diyelim ki enerji birimi başına günde 45 SUN ödediğinde, satıcı 45 SUN almaz. Piyasa her
anlaşmadan bir pay tutar — ölçümlerimizde **piyasaya göre %25–30** — ve bazıları bunun üstüne işlem
başına sabit bir ücret ekler.

Bu, içselleştirmeye değer iki şey demektir:

- **Defter fiyatları gelirinizi dörtte bir ya da daha fazla abartır.** Emir defteri fiyatları
  üzerine kurulan her getiri tahmini, satıcı payıyla çarpılana kadar kurgudur.
- **Piyasaları defter fiyatına göre sıralamak bir hatadır.** %70'lik bir piyasadaki daha yüksek
  brüt, %75'lik birindeki daha düşük brütten daha az ödeyebilir. Önemli olan tek rakam nettir.

## Üç piyasa, ölçülmüş

| piyasa | satıcının payı | sabit ücretler | pratik alt sınır |
| --- | --- | --- | --- |
| TronEnergize | ~%75 | — | küçük işlemleri kabul eder |
| TronSave | ~%75 | ~0,3 TRX/işlem | ~100k enerji/işlem |
| TEM | ~%70 | — | ~50k enerji/işlem |

Tabloya sığmayan birkaç not:

- **TronSave'in sabit ücreti küçük tarafta önemlidir.** 0,3 TRX büyük bir işlemde gürültüdür, küçük
  bir işlemde ise gerçek bir ısırık — oradaki küçük emirler payın düşündürdüğünden daha az net
  getirebilir.
- **Alt sınırlar kimin nerede oynayabileceğini belirler.** Küçük bir stake ile TronSave'in işlem
  başına ~100k enerjilik alt sınırı basitçe erişilemez olabilir, TEM'in ~50k'sı da — bu da
  diğerlerinin almadığı küçük emirleri kabul eden piyasa olarak TronEnergize'ı bırakır.
- **Erişim farklıdır.** TronEnergize ve TEM herkese açık emir defterleridir; TronSave satıcılar için
  API anahtarı modeliyle çalışır. Hiçbiri TRX'inizi asla tutmaz — işlemler her durumda zincir üstü
  delegasyonlardır.

## Ödemeler gerçekte nasıl gelir

Ödemeler, piyasanın ödeme cüzdanından düz TRX transferleri olarak, genellikle delegasyon
onaylandıktan kısa süre sonra gelir. İki alışkanlık bunu dürüst tutar:

- **Küçük sapma bekleyin, tolerans içinde doğrulayın.** Piyasalar kredilendirilen enerjiyi kendi
  dönüşüm oranlarıyla yeniden hesaplar, bu yüzden ödeme tahmininizden yüzde birin kesirleri kadar
  farklı olabilir. Her ödemeyi zincir üstünde beklenen netle eşleştirir ve ~%0,1'in ötesindeki her
  şeyi işaretleriz.
- **Kayda güvenmeyin, zincire güvenin.** Bir piyasanın API yanıtı bir iddiadır; zincire düşen
  delegasyon ve cüzdana gelen transfer olgudur. Döngümüz, herhangi bir gelir kaydedilmeden önce
  ikisini de doğrular.

## Bunun stratejiye etkisi

Net üzerinden fiyatlamak tabloyu, defter izlemenin hiç göstermediği şekillerde değiştirir. En iyi
vitrin fiyatlarına sahip bir piyasa, payını aldıktan sonra en kötü ödeyen olabilir; “daha kötü” bir
piyasa sabit ücret almadığı için küçük işlemlerde kazanabilir; ve oranlar dalgalandığında bir
sonraki delegasyonun nereye gideceğini piyasaların *net* fiyatları arasındaki fark belirler.

Bunu elle yapmak; her gün üç defteri, üç ücret modelini ve üç alt sınırı izlemek demektir. Bu
karşılaştırmalı alışveriş, [motorun](/tr/tron-staking/#engine) otomatikleştirdiği şeyin büyük bir
parçasıdır — her işlem, verilmeden önce pay düşülmüş net üzerinden fiyatlanır.

Mekanizmanın kendisinde yeni misiniz? [TRON enerji kiralama nasıl
çalışır](/tr/learn/how-tron-energy-rental-works/) yazısıyla başlayın — neyin ters gidip
gidemeyeceğinin dürüst listesi de [TRON enerjinizi kiraya vermek güvenli
mi?](/tr/learn/is-renting-out-tron-energy-safe/) yazısında.

*Paylar ve alt sınırlar, 2026 ortasında gerçek işlemlerde yaptığımız ölçümlerdir. Piyasalar
şartlarını değiştirebilir — değiştirdiklerinde bu sayfa savunulmaz, güncellenir.*
