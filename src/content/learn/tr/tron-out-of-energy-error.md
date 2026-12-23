---
title: "TRON'da OUT_OF_ENERGY: USDT transferi neden başarısız oldu ve yine de neye mal oldu"
description: "OUT_OF_ENERGY ile başarısız olan bir transfer USDT taşımaz ama enerjisini ve TRX'ini yine harcar. Zincirden gerçek hatalar, kayıplar ve önleme yolları."
updated: 2026-12-10
tags: ["errors", "fees"]
section: send
order: 2
figure:
  title: "gerçek bir başarısız transfer, 8 Ara 2026"
  lines:
    - { l: "alıcıda USDT yoktu", r: "130.285 gerekir" }
    - { l: "gönderende olan", r: "65.004 enerji + 1 TRX" }
    - { l: "sonuç", r: "OUT_OF_ENERGY ✗", tone: "bad" }
    - { l: "taşınan USDT", r: "0", tone: "bad" }
    - { l: "yine de harcanan", r: "65.004 enerji + 1 TRX", tone: "bad" }
    - { l: "işe yarayacak olan", r: "131.000 enerji · 5 TRX", tone: "accent" }
---

*Hemen enerji mi lazım? [TRON enerjisi kiralayın](/tr/rent-tron-energy/): USDT tutan bir adrese bir
transfer için 2,5 TRX, USDT tutmayan bir adrese bir transfer için 5 TRX. Sonra yeniden gönderin.*

TRON'da USDT gönderdiniz, cüzdan bir ücret gösterdi ve işlem **başarısız** olarak döndü. Tronscan
`OUT_OF_ENERGY` diyor. USDT'niz hâlâ cüzdanınızda — ama sahip olduğunuz TRX ya da enerji gitti.

Ne olduğunu, bu hafta başına gelenlere neye mal olduğunu ve bir sonraki transferin geçmesini nasıl
sağlayacağınızı anlatıyoruz.

## OUT_OF_ENERGY ne demek

Bir USDT transferi bir akıllı sözleşme çağrısıdır ve çağrının bedeli **enerjiyle** ödenir: USDT
tutan bir adrese transfer için 64.285, USDT tutmayan bir adrese 130.285 ([farkın
nedeni](/tr/learn/usdt-trc20-transfer-fee/)).

Ağ bu enerjiyi sırasıyla üç yerden alır:

1. cüzdanınızdaki enerji — stake edilmiş ya da kiralık;
2. cüzdanınızdan yakılan TRX, eksik her enerji birimi için 0,0001 TRX;
3. ama asla işlemin **ücret limitinden** (fee limit) fazla TRX değil; bu, cüzdanınızın tek bir
   çağrının yakabileceği miktara koyduğu üst sınırdır.

Üçü birlikte çağrıyı karşılayamazsa, çağrı yarı yolda biter. Sözleşme durur, USDT taşınmaz ve işlem
`OUT_OF_ENERGY` ile başarısız olarak kaydedilir.

## Başarısız bir transfer neden yine de size mal olur

Enerji, sözleşmeyi durduğu noktaya kadar çalıştırmak için harcandı — bu yüzden geri verilmez.
`OUT_OF_ENERGY` ile başarısız olan bir transfer **harcayabildiği her şeyi** harcar: cüzdandaki tüm
enerjiyi ve yakmasına izin verilen TRX'i. Bant genişliği her zamanki gibi ödenir.

## Gerçek hatalar, ölçülmüş

8–10 Aralık 2026'ya yayılmış 200 blokta 14.408 USDT transferi okuduk. Bunlardan 10'u `OUT_OF_ENERGY`
ile başarısız oldu, yaklaşık 1.400'de bir. Toplamda 40,8 TRX ve neredeyse 130.000 enerji harcadılar
ve hiç USDT taşımadılar. Bunlardan beşi:

| cüzdanda olan | transferin ihtiyacı | kaybettiği |
| --- | --- | --- |
| 65.004 enerji, 1 TRX | 130.285 — alıcıda USDT yoktu | tüm enerji ve 1 TRX ([işlem](https://tronscan.org/#/transaction/50fd44cb78507e0b62ffdd38684dc9246936dce893b668abcb3ef8d360b25204)) |
| enerji yok, 14,29 TRX, iki imza | 130.285 — 1 TRX çoklu imza ücreti ve bant genişliği için 0,41'den sonra 0,15 TRX eksik | 14,29 TRX ([işlem](https://tronscan.org/#/transaction/b3d0f901c6a42a1264eb3f1e7a14713212f9c6731ffb5b53948df02b8d31d284)) |
| enerji yok, 9,55 TRX | 130.285 — USDT tutan birine yetecek TRX vardı, buna yetmedi | 9,55 TRX ([işlem](https://tronscan.org/#/transaction/b24f2c56f9eb474538cc7bf9ebd01c8dac2f914bc1e0a8e8011beb3c925f80fd)) |
| 64.255 enerji, TRX yok | en az 64.285 — 30 enerji eksik | 64.255 enerjinin tamamı ([işlem](https://tronscan.org/#/transaction/6c75b83e7f8d720beabceca85d7220289e05dd36fe914396322ffc482910450b)) |
| enerji yok, 3,97 TRX | en az 6,43 TRX değerinde | 3,97 TRX ([işlem](https://tronscan.org/#/transaction/6956bf89382bf8570c7d032199132f188c5080e1841f9476fd0fcfc14a869ebe)) |

Dört örüntü öne çıkıyor:

- **On işlemden hiçbiri ücret limitine takılmadı.** Limitler 30 ile 225 TRX arasındaydı,
  transferlerin yaktığından çok yukarıda. Her biri yalnızca enerjisi ve TRX'i tükendiği için
  başarısız oldu.
- **Alıcıda USDT yoktu.** Yukarıdaki beş işlemin üçünde gönderende normal bir transfer için
  yeterince vardı — yaklaşık bir 65.000'lik paket ya da 9,5 TRX — ama alıcının bakiyesi sıfırdı ve
  bu da enerjiyi ikiye katlar. O adres daha önce pekâlâ USDT tutmuş olabilir: önemli olan transfer
  anındaki bakiyedir.
- **Kıl payı eksik, hepsi kayıp.** 30 enerji ya da 0,15 TRX eksik olmak, her şeyin eksik olmasıyla
  aynı maliyete sahiptir: denemenin tamamı harcanır.
- **Ücretler en baştan düşülür.** Birden fazla anahtarla imzalanan bir işlem 1 TRX çoklu imza
  ücreti, not (memo) taşıyan bir işlem 1 TRX memo ücreti öder — enerji için herhangi bir TRX
  yakılmadan önce. Yukarıdaki 14,29 TRX'lik cüzdan o 1 TRX olmasa başaracaktı.

## Nasıl düzeltilir

**1. Transferin neye ihtiyacı olduğunu öğrenin.** Alıcıyı [Tronscan](https://tronscan.org)'de açın
ve USDT bakiyesine bakın. Herhangi bir miktar USDT varsa: 64.285 enerji. Sıfırsa: 130.285. Emin
değilseniz: 130.285'e göre plan yapın.

**2. Enerjiyi gönderen cüzdana getirin.** En ucuz yol kiralık enerjidir: bu hafta 65.000 enerji bir
saatliğine en ucuz sağlayıcılarda yaklaşık 1–2 TRX'ti ([bugünün fiyatları](/tr/tron-energy-price/)).
[TRON Enerjisi Kirala](/tr/rent-tron-energy/) sayfasında, USDT'yi gönderecek cüzdandan 65.500 enerji
için 2,5 TRX ya da 131.000 için 5 TRX gönderin; enerji yaklaşık 15 saniyede gelir ve bir saat sürer.
Başka bir cüzdan ya da tam bir miktar için [enerji hesaplayıcıyı](/tr/buy-tron-energy/) kullanın.

**3. Ya da yeterince TRX tutun.** Hiç enerji yoksa cüzdan 6,43 TRX (USDT'si olmayan bir alıcı için
13,03) yakabilmelidir; bugün zaten bir işlem gönderdiyse bant genişliği için yaklaşık 0,35 TRX ve
cüzdan çoklu imzalıysa ya da transfer memo taşıyorsa 1 TRX daha. Bundan biraz fazlasını tutun.

**4. Yeniden gönderin.** Başarısız transfer hiçbir şeyi taşımadı, bu yüzden geri alınacak ya da
iptal edilecek bir şey yok. Cüzdanda yeterli enerji ya da TRX olduğunda aynı transferi yeniden
gönderin. Başarısız olanın harcadığı iade edilmez.

**5. Sorun ücret limitiyse.** Bulduğumuz hiçbir hatada değildi, ama bir uygulama ya da betik kendi
ücret limitini koyabilir. Transferin yakacağından düşük bir limit de aynı şekilde başarısız olur;
yani hiç enerji yoksa, USDT'si olmayan bir alıcı için limit en az 13,03 TRX olmalıdır.

## OUT_OF_ENERGY değil: REVERT

Bir transfer `REVERT` ile de başarısız olabilir. Bu, USDT sözleşmesinin çağrıyı reddetmesidir —
örneğin cüzdanda olandan fazla USDT göndermek ya da Tether'in dondurduğu bir adresten göndermek.
Orada enerji işe yaramaz. Erken başarısız olur ve daha ucuza gelir: örneğimizde her `REVERT` 8.624
enerji kullandı; enerji olmadan bu, yakılan 0,86 TRX artı bant genişliği demektir.

*Nasıl ölçtük: 8–10 Aralık 2026 arasında her 300 bloktan biri olmak üzere 200 mainnet bloğunda USDT
sözleşmesine yapılan her `transfer` çağrısı, makbuzlarıyla birlikte bir TronGrid tam düğümünden
okundu. Tablodaki rakamlar her işlemin kendi makbuzundandır; Tronscan'de görmek için bağlantıları
izleyin.*
