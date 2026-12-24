---
title: "JustLend enerji kiralama: nasıl çalışır, gerçekte ne kadar tutar"
description: "JustLend, TRON enerjisini değişken oranla kiralar; bugün yıllık %19,2. Kira, depozito, sözleşme çağrılarının maliyeti ve ne zaman değdiği."
updated: 2026-12-24
publish: 2027-02-01
tags: ["energy", "markets"]
section: energy
order: 5
figure:
  title: "JustLend'de 65.000 enerji, 24 Aralık 2026"
  lines:
    - { l: "bir saat, tamamı harcanmış", r: "yaklaşık 2,8 TRX" }
    - { l: "bir gün", r: "6,1 TRX" }
    - { l: "30 gün, günde bir transfer", r: "108 TRX = transfer başına 3,6" }
    - { l: "geri aldığınız rezerv", r: "20 TRX ya da fazlası" }
    - { l: "iki sözleşme çağrısı", r: "ayrıca en az 1,4 TRX", tone: "bad" }
    - { l: "troniti, bir saat", r: "2,5 TRX", tone: "accent" }
---

**Kısa cevap:** JustLend, büyük TRX havuzunun enerjisini değişken bir oranla kiraya verir. 24 Aralık 2026'da oran, enerjinin arkasındaki
TRX'in **yıllık %19,2'siydi**. **Haftalarca her gün** enerji kullanıyorsanız ya da çok fazlasına ihtiyacınız varsa anlamlıdır. Tek bir USDT
transferi için sıradan saatlik kiralamadan pahalıdır, çünkü iki sözleşme çağrısı daha öder ve bir rezerv kilitlersiniz.

## Nasıl çalışır

Enerji birimi satın almazsınız. Bir stake kiralarsınız: JustLend, stake ettiği TRX'in bir kısmını adresinize delege eder ve bu stake 24 saatte
yenilenen enerji verir. Bugün stake edilmiş bir TRX günde yaklaşık 9,74 enerji verir; 65.000 enerji için **6.674 TRX** stake gerekir. O TRX
hiçbir zaman sizin olmaz, siz onun kirasını ödersiniz.

Gönderdiğiniz ödeme üç parçadan oluşur:

- **Kira**, güncel oranla saniye saniye işler. Anlık ve yumuşatılmış iki orandan yüksek olanı uygulanır ve talebe göre değişir. Son dört
  haftada yıllık %13,8 ile %26,5 arasında gördük.
- **Bir günlük ek kira**, çünkü kullanılan enerji bir günde yenilenir.
- **En az 20 TRX rezerv.** Kiralamayı kendiniz bitirdiğinizde geri gelir.

Yani 65.000 enerjiyi bir saatliğine kiralamak için **cüzdanınızdan yaklaşık 24 TRX çıkar** ve kapattığınızda çoğu geri döner.

## Sonunda ne kadar tutar

| 65.000 enerji, süre | %19,2 ile kira | günde bir USDT transferinde, transfer başına |
| --- | --- | --- |
| 1 saat, tamamı harcanmış | 2,8 TRX | 2,8 TRX |
| 1 gün | 6,1 TRX | 6,1 TRX |
| 3 gün | 13,2 TRX | 4,4 TRX |
| 30 gün | 108 TRX | 3,6 TRX |

Son harcadığınız enerji yenilenene kadar ücretlendirilir; tek bir gün bu yüzden pahalı görünür.

**Bir de çağrılar var.** Kiralamak bir sözleşme çağrısıdır, bitirmek de: yaklaşık 69.300 ve 74.100 enerji. JustLend'in sözleşmesi, enerjisi
kaldığında bunun %90'ına kadarını kendisi öder. Okuduğumuz 13 kiralamada kullanıcının payı 6.900 ile 65.000 enerji arasında
değişti. Enerjiniz yoksa bu, **çağrı başına 0,7 ile yaklaşık 6,5 TRX** demektir, hem de iki kez.

## Diğer yollarla karşılaştırın

USDT'si olan birine bir USDT transferi:

| yol | TRX |
| --- | --- |
| TRX yakmak | 6,43 |
| JustLend, bir saat, iki çağrıyla | en az 4,2 |
| [TRON enerjisi kiralama](/tr/rent-tron-energy/), bir saat | 2,5 |
| en ucuz sağlayıcı, dört haftalık ortalama | 1,49 |

Bir ay boyunca **her gün** bir transferde fark azalır. %19,2 ile JustLend'de transfer 3,6 TRX tutar, yine de saatlik kiralamadan pahalıdır.
Oranı düştüğünde kazanır: yıllık yaklaşık %13,7'nin altında günlük bir transfer 2,5 TRX'ten ucuza gelir. Eylül 2025'ten beri taban oran olan
%8'de 1,5 TRX olurdu. Bu yüzden önce orana bakın. Biz onu her saat altı başka sağlayıcıyla birlikte kaydediyoruz
([şimdiki fiyatlar](/tr/tron-energy-price/)).

## JustLend ne zaman doğru seçim

- Haftalarca her gün düzenli miktarda enerji kullanıyorsanız ve oran düşükse.
- Bir seferde milyonlarca birim gerekiyorsa: TRON'un en büyük havuzudur, şu anda 1,45 milyar TRX'i kirada.
- Karşınızda şirket değil, sözleşme olmasını istiyorsanız.

Şu an tek bir transfer yapacaksanız, cüzdanda 30 TRX'ten az varsa ya da kiralamayı takip edecek kimse yoksa doğru seçim değildir.

## Nasıl kiralanır ve rezerv nasıl kaybedilmez

1. JustLend DAO'yu açın, cüzdanı bağlayın ve Energy Rental'ı seçin. Site adresini elle yazın: bu siteler sık taklit edilir.
2. Alıcıyı (kendi cüzdanınız ya da etkinleştirilmiş başka bir cüzdan, sözleşme değil), miktarı ve süreyi girin; en fazla 30 gün.
3. Oranı, ön ödemeyi ve geri dönecek kısmı kontrol edin. Sonra imzalayın.
4. **İşiniz bitince kiralamayı kendiniz bitirin.** Kira, kullanmayı bıraktığınızda değil, enerjiyi geri verdiğinizde durur.
5. **Depozitonun bitmesine izin vermeyin.** Kirayı karşılamaz hâle gelince herkes siparişi kapatıp rezervi alabilir.

*Nasıl ölçtük: oran ve ücretler JustLend'in kiralama sözleşmesinden, 27 Kasım'dan beri saatte bir ve 24 Aralık 2026'da okundu; formül,
geliştirici belgelerindendir. Çağrılar: 22–24 Aralık'taki 240 blokta 13 kiralama ve 6 bitirme, ayrıca başarısız olan iki bitirme.*
