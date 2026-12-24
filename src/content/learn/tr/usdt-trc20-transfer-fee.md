---
title: "USDT TRC-20 transfer ücreti: ne ödersiniz ve nasıl daha az ödersiniz"
description: "TRON'da bir USDT transferi 6,43 TRX yakar (alıcıda USDT yoksa 13,03) + bant genişliği için 0,345. 14.408 transferde ölçüldü; daha az ödemenin 4 yolu."
updated: 2026-12-10
tags: ["fees", "energy"]
section: send
order: 1
figure:
  title: "bir USDT transferi, Aralık 2026"
  lines:
    - { l: "alıcıda USDT var", r: "64.285 enerji" }
    - { l: "alıcıda USDT yok", r: "130.285 enerji" }
    - { l: "enerji yok: yakılan", r: "6,43 / 13,03 TRX", tone: "bad" }
    - { l: "+ bant genişliği, ücretsiz 600 bittiyse", r: "0,345 TRX", tone: "bad" }
    - { l: "kiralık enerji, bu hafta", r: "~1–2 TRX", tone: "ok" }
    - { l: "troniti Kirala, kayıt yok", r: "2,5 TRX", tone: "accent" }
---

*Bugünün rakamları, her saat güncellenen [TRON enerjisi fiyat sayfasında](/tr/tron-energy-price/)
yer alır. Bu makale onların nereden geldiğini açıklar.*

TRON'da sabit bir “USDT ücreti” yoktur. Bir transfer, USDT akıllı sözleşmesine yapılan bir çağrıdır
ve bu çağrı [iki ağ kaynağına](/tr/learn/tron-energy-vs-bandwidth/) mal olur: sözleşmeyi çalıştırmak için **enerji** ve işlemin baytları
için **bant genişliği**. Cüzdanınızda bunlar varsa transfer hiç TRX'e mal olmaz. Yoksa ağ, eksik
olanı karşılamak için cüzdanınızdan TRX yakar.

Yani ücret aslında bu iki kaynağı nasıl karşıladığınız sorusudur. Her seçeneğin zincir üstünde
ölçülmüş maliyeti şöyle.

## Kısa cevap

| | gereken enerji | enerji yoksa yakılan | kiralık enerjiyle |
| --- | --- | --- | --- |
| USDT tutan bir adrese | 64.285 | **6,43 TRX** | en ucuz sağlayıcılarda ~1–2 TRX |
| USDT tutmayan bir adrese | 130.285 | **13,03 TRX** | bunun yaklaşık iki katı |
| bant genişliği, her transferde | 345 | günlük ücretsiz 600 bittiyse 0,345 TRX | — |

Yakma fiyatını TRON yönetişimi belirler: 29 Ağustos 2025'ten beri enerji birimi başına 100 SUN
(0,0001 TRX) ve bant genişliğinin baytı başına 0,001 TRX. Çarptığınızda cüzdanların ücret olarak
gösterdiği 6,43 ve 13,03 TRX'i bulursunuz.

## Aynı transfer neden iki katına mal olabilir

Zaten USDT tutan bir adrese yapılan her USDT transferi tam olarak **64.285** enerji ister. USDT
bakiyesi sıfır olan bir adrese yapılan transfer ise **130.285** ister: sözleşme onun için yeni bir
bakiye kaydı oluşturur ve yeni depolama yazmak, var olanı güncellemekten daha pahalıdır.

Çoğu açıklamanın yanlış anladığı nokta şu: mesele *yeni* adresler değil. Önemli olan, **transfer
anındaki** bakiyedir. Rastgele seçtiğimiz 20 adet 130.285 enerjilik transferin alıcılarını kontrol
ettik: **12'si daha önce USDT almıştı.** Bakiyeleri yalnızca boşaltılmıştı — bir cüzdan her şeyi
dışarı göndermiş, bir borsa bir yatırma adresini süpürmüştü. Her biri gönderene yeniden çift fiyata
mal oldu.

Örneğimizde **tüm USDT transferlerinin %24'ü** bakiyesi sıfır olan bir adrese gitti. İnsanlara ödeme
yapıyor ya da borsalara para yatırıyorsanız, alıcının şu anda USDT tuttuğunu bilmiyorsanız 130.285'e
göre plan yapın — bakiyesini [Tronscan](https://tronscan.org)'de kontrol edebilirsiniz.

## Bant genişliği: diğer 0,345 TRX

Her USDT transferi yaklaşık 345 bayttır, bu yüzden 345 bant genişliği ister. Her TRON hesabı günde
600 ücretsiz bant genişliği alır — **bir** transfere yeter. Aynı gün ikinci bir transfer kalan 255'i
kullanamaz: ağ bunun yerine 0,345 TRX'in tamamını yakar.

Bant genişliği 24 saat içinde geri gelir ve stake edilmiş TRX daha fazlasını ekleyebilir.
Örneğimizde **USDT transferlerinin %41'i** 0,345 TRX'lik bant genişliği yakmasını ödedi.

İki ayrıntı daha. Birden fazla anahtarla imzalanan (çoklu imzalı cüzdan) ya da bir not (memo)
taşıyan bir transfer, enerjisi ne olursa olsun **1 TRX fazla** öder: örneğimizdeki transferlerin
%1,1'i böyleydi. Enerji için ödeme yapmak da bant genişliği kullanır. Bir TRX ödemesi ücretsiz 600
birimin yaklaşık 265'ini alır; yani aynı gün aynı cüzdandan hem enerji kiralayıp hem USDT
gönderirseniz, transferin kendisinin bant genişliği için 0,345 TRX yakmasını bekleyin.

## Kim gerçekten yakıyor

8–10 Aralık 2026'ya yayılmış 200 bloktaki her USDT transferini okuduk: **14.408 transfer**.

- **%8,6'sı** hiç enerji olmadan gitti ve tam fiyatı yaktı: 6,43 ya da 13,03 TRX.
- **%9,9'u** enerji için en azından bir miktar TRX yaktı; medyan yakma 6,43 TRX idi.
- Geri kalanı — yaklaşık onda dokuzu — tamamen stake edilmiş ya da kiralık enerjiyle ödendi.

On bir transferden biri az gibi görünse de birikir. Örneğimizdeki oranla gönderenler, enerjiyle
karşılayabilecekleri USDT transferlerinde günde kabaca **1,6 milyon TRX** yakıyor.

## Daha az ödemenin dört yolu

**1. Transfer için enerji kiralayın.** Enerji sağlayıcıları, yakmanın küçük bir kısmı karşılığında
adresinize kısa bir süre — genellikle bir saat — enerji delege eder. Bu hafta en ucuz 65.000 enerji
bir saatliğine 0,98 ile 2,08 TRX arasındaydı, tipik olarak yaklaşık 1,4 TRX; piyasanın ortası
yaklaşık 2,1 idi. [Fiyat sayfası](/tr/tron-energy-price/) her sağlayıcının saatlik kontrol edilen
fiyatını gösterir. Çoğu sağlayıcı bir hesap ya da depozito ister.

[TRON Enerjisi Kirala](/tr/rent-tron-energy/) sayfasında herhangi bir cüzdandan 2,5 TRX
gönderirsiniz ve 65.500 enerji yaklaşık 15 saniyede o cüzdana gelir — kayıt yok. 5 TRX ile 131.000
alırsınız; USDT'si olmayan bir adrese bir transfer için yeter. Başka bir adrese ya da tam bir miktar
enerji göndermek için [enerji hesaplayıcıyı](/tr/buy-tron-energy/) kullanın.

**2. Enerji için TRX stake edin.** [Stake 2.0](/tr/learn/tron-stake-2-0-explained/) ile bugün stake
edilen her TRX günde yaklaşık 9,8 enerji verir. USDT tutan birine günde bir transfer yaklaşık 6.600
TRX stake gerektirir; boş bir adrese bir transfer yaklaşık 13.400. Düzenli ve yüksek hacimde
karşılığını verir — üstelik stake bunun üstüne [oylama ödülleri kazanmaya](/tr/tron-staking/) devam
eder.

**3. Ücreti USDT ile ödeyin.** Bazı cüzdanlar, ücreti TRX yerine USDT olarak alan GasFree'yi
destekler: 14 Aralık'ta okuduğumuz 400 GasFree transferinin her birinde transfer başına 1,5 USDT,
bir cüzdanın ilk transferinde 3. Hiç TRX'e ihtiyacınız olmaz, ama USDT'nin cüzdanın ayrı GasFree
adresinde durması gerekir ([nasıl çalışır ve püf noktası](/tr/learn/send-usdt-without-trx/)).
Bugünkü fiyatlarla bu, yakmaktan ucuz, enerji kiralamaktan pahalıdır.

**4. Daha az ama daha büyük transferler gönderin.** Ücret tutara bağlı değildir: 10 USDT ile 100.000
USDT aynı enerjiye mal olur. Ödemeleri toplu yapmak, taşınan her dolar başına ücreti düşürür.

## Pahalı hatayı yapmayın

Enerjisi yetmeyen bir transfer yalnızca daha pahalıya gelmez. Cüzdan açığı kapatacak kadar TRX
yakamazsa transfer **başarısız olur ve harcadığı her şey yine de harcanmış olur**. Oraya varmanın en
yaygın yolu: 65.000 enerji kiralayıp USDT tutmayan bir adrese göndermek. Gerçek başarısız
transferlerin neye mal olduğuna [TRON'da OUT_OF_ENERGY](/tr/learn/tron-out-of-energy-error/)
yazısında baktık.

## Göndermeden önce kontrol listesi

- Alıcı şu anda USDT tutuyor mu? Tutmuyorsa ya da bilmiyorsanız 130.285 enerjiye göre plan yapın.
- Gönderen cüzdanda enerji var mı — kendinizin ya da son bir saatte kiralanmış?
- Bu, o cüzdandan bugünkü ilk transferiniz mi? Değilse bant genişliği için 0,345 TRX ayırın.
- Enerji yok ve plan da yok mu? En az 6,43 TRX (boş bir adres için 13,03) artı bant genişliği için
  0,35 tutun — çoklu imzalı bir cüzdan ya da memo için 1 TRX daha — yoksa transfer başarısız
  olabilir.

*Nasıl ölçtük: 8–10 Aralık 2026 arasında her 300 bloktan biri olmak üzere 200 mainnet bloğunda USDT
sözleşmesine yapılan her `transfer` çağrısı, makbuzlarıyla birlikte bir TronGrid tam düğümünden
okundu. Transfer başına enerji, yakmalar ve bant genişliği doğrudan makbuzlardan gelir. Yakma
fiyatları zincirin güncel parametreleridir.*
