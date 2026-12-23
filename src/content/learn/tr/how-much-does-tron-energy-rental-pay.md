---
title: "TRON enerjisini kiraya vermek gerçekte ne kadar kazandırır?"
description: "Cüzdan büyüklüğüne göre hesap: 10k, 100k ve 1M stake edilmiş TRX enerji kiralama ve oylamadan yılda ne kazanır — piyasa payları düşülmüş, oranı ne değiştirir."
updated: 2026-12-01
tags: ["energy", "markets"]
order: 3
figure:
  title: "bir stake'in yıllık kazancı"
  lines:
    - { l: "10.000 TRX", r: "~1.100 TRX/yıl" }
    - { l: "100.000 TRX", r: "~12.000 TRX/yıl", tone: "accent" }
    - { l: "1.000.000 TRX", r: "~120.000 TRX/yıl" }
    - { l: "bunun enerjiden gelen kısmı", r: "toplamın yaklaşık 3/4'ü" }
    - { l: "canlı bir model", r: "sabit APY değil ✗", tone: "bad" }
---

Kısa cevap: son piyasa oranlarıyla stake edilmiş TRX, herhangi bir operatör ücretinden önce
**toplamda yılda ~%12** kazandırır — kabaca ~%3,3'ü oylamadan, ~%8,7'si enerjiyi kiraya vermekten
(buna enerji *ödünç verme* dendiğini de görürsünüz — aynı mekanizma). Bunun cüzdan büyüklüğüne göre
gerçek TRX olarak neye benzediği ve rakamı neyin hareket ettirdiği şöyle.

## Örnek hesap: 100.000 TRX

- **Oylama ödülleri:** yılda ~3.300 TRX — her gün yaklaşık 9 TRX birikir, 24 saatte bir talep
  edilebilir; ancak biri her gün talep edip yeniden stake eder ve yeniden oy verirse bileşik büyür.
- **Enerji kiralama:** yılda net ~8.700 TRX — ortalama günde ~24 TRX diyebiliriz; düzgün bir damla
  gibi değil, işlemler gerçekleştikçe ödeme transferleri olarak gelir.
- **Toplam: yılda ~12.000 TRX**, ya da ayda ~1.000 TRX. Enerji toplamın neredeyse dörtte üçüdür —
  “sadece stake etmenin” paranın çoğunu masada bırakmasının nedeni budur.

Net önemlidir: emir defterleri brüt fiyat gösterir ve piyasalar her anlaşmanın %25–30'unu alır.
Yukarıdaki tüm rakamlar bu paylar düşüldükten sonradır — arkasındaki aritmetik [TRON enerji
piyasaları karşılaştırması](/tr/learn/tron-energy-markets-compared/) yazısında.

## Büyüklükle ne değişir

| stake | yıllık, kabaca | püf noktası |
| --- | --- | --- |
| 10.000 TRX | ~1.100 TRX | işlem büyüklüklerinizi daha az piyasa kabul eder |
| 100.000 TRX | ~12.000 TRX | model oranı — tüm piyasalar erişilebilir |
| 1.000.000 TRX | ~120.000 TRX | işlemler piyasalara ve günlere yayılır |

İlk satırın arkasındaki mekanik: piyasalar en düşük işlem büyüklükleri belirler (TronSave işlem
başına ~100k enerji, TEM ~50k), bu yüzden küçük bir stake yalnızca küçük emirlerin kabul edildiği
yerlerde satabilir — bu da efektif oranı modelin altına çeker. ~100.000 TRX'ten itibaren her şey
erişilebilirdir ve model oranı geçerlidir. Balina büyüklüklerinde soru talep derinliğine döner:
enerji satılır, sadece daha fazla emre ve piyasaya yayılarak.

## Bileşik büyüme bonusu

Tablo bilerek basit oranlı rakamlar gösterir — oranın kendisi bileşik büyümenin eklediğinden daha
fazla dalgalanır ve biz eksik söylemeyi tercih ederiz. Ama döngü bileşik büyür: motor her gün
cüzdanın tüm likit bakiyesini yeniden stake eder — talep edilen oylama ödüllerini de gelen kiralama
ödemelerini de — böylece dünün geliri bugün kazanmaya başlar. Model oranında çalıştırıldığında
günlük bileşik büyüme nominal ~%12'yi **~%12,7 efektif** orana çıkarır; 1.000.000 TRX'te bu,
tablonun üstüne kabaca **yılda +7.500 TRX** demektir. Bu, hiçbir günü atlamayan bir disiplinin
sessiz ödülüdür — döngü elle yürütüldüğünde ilk bozulan da tam olarak budur.

## Oranı ne hareket ettirir

Enerji fiyatları her piyasa gibi dalgalanır: USDT trafiği kızıştığında ve ucuz transfer talebi
arttığında yükselir, daha fazla TRX stake edilip arz genişlediğinde düşer. Alıcıların şu anda
sağlayıcı sağlayıcı ve saat saat ne ödediği [Bugün TRON enerjisi fiyatı](/tr/tron-energy-price/)
sayfasındadır. Oylama ödülleri daha istikrarlıdır ama onlar da ağdaki toplam stake ile kayar. Bu
yüzden buradaki her şey **bir APY vaadi değil, canlı bir modeldir** — onu okumanın dürüst yolu
“makine güncel fiyatlarla bunu kazanıyor” demektir, her gün yeniden ölçülerek.

## Kendi rakamınızı görmek

Genel hesap bir yere kadar götürür — [panel](/tr/tron-staking/#how) gerçek stake'inizi okur ve ne
ürettiğini gösterir; kaydettiği her kiralama, doğrulayabileceğiniz zincir üstü bir ödemeyle
desteklenir. Tüm bunların arkasındaki mekanizma için [TRON enerji kiralama nasıl
çalışır](/tr/learn/how-tron-energy-rental-works/) yazısından başlayın.
