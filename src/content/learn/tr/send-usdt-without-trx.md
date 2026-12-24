---
title: "TRX olmadan USDT nasıl gönderilir: üç yol ve her birinin maliyeti"
description: "TRON'da USDT var ama TRX yok mu? Başka bir cüzdandan gelen enerjiyle 0 TRX'e gider; GasFree 1,5 USDT alır. Her yolun maliyeti, zincirde ölçüldü."
updated: 2026-12-14
tags: ["fees", "energy"]
section: send
order: 3
figure:
  title: "USDT ve 0 TRX, Aralık 2026"
  lines:
    - { l: "enerji yok, TRX yok", r: "gönderilemez", tone: "bad" }
    - { l: "+ başka cüzdandan enerji", r: "gider, 0 TRX", tone: "ok" }
    - { l: "bant genişliği: günde 600 bedava", r: "bir transfer", tone: "ok" }
    - { l: "GasFree: ücret USDT ile", r: "1,5 USDT, ilki 3" }
    - { l: "troniti Satın Al, her adrese", r: "2,49 TRX", tone: "accent" }
---

*Hemen mi lazım? [TRON Enerjisi Satın Al](/tr/buy-tron-energy/) sayfasında adresiniz için enerji
sipariş edin ve TRX'i olan herhangi bir cüzdandan ödeyin: 2,49 TRX, USDT tutan bir adrese bir
transferi karşılar. Sonra cüzdanınız sıfır TRX ile gönderir.*

TRON'da USDT'niz var, TRX'iniz yok ve cüzdan göndermiyor. Bu bir hata değil. Bir USDT transferi bir
akıllı sözleşme çağrısıdır ve çağrı iki ağ kaynağına mal olur: sözleşmeyi çalıştırmak için
**enerji** ve işlemin baytları için **bant genişliği**. İkisi de olmayan bir cüzdan TRX yakarak öder
— TRX'i olmayan bir cüzdanın ise yakacak bir şeyi yoktur.

Ama transferin aslında TRX'e değil, kaynaklara ihtiyacı vardır. TRX'i olmayan bir cüzdandan USDT
çıkarmanın üç yolu, her birinin bugünkü maliyeti ve önce yapılması gereken tek kontrol şunlar.

## Kısa cevap

| | cüzdanınızın ihtiyacı | bir transferin maliyeti | cüzdandaki mevcut USDT için? |
| --- | --- | --- | --- |
| başka bir cüzdandan gönderilen enerji | etkinleştirilmiş olması | **2,49 TRX**, herhangi bir cüzdan öder | evet |
| GasFree: ücret USDT ile | hiçbir şey | **1,5 USDT**, ilk seferde 3 | hayır |
| biraz TRX, sonra enerji kiralamak | yaklaşık 3 TRX | 2,5 TRX + bant genişliği için 0,35 | evet |
| enerji yok: TRX yakmak | 6,43 TRX ya da fazlası | 6,43 TRX, + bant genişliği için 0,35 | evet |

Fiyatlar USDT tutan bir adrese yapılan transfer içindir. USDT'si olmayan bir adrese transfer iki kat
enerji ister: troniti'de 5 TRX, yakılırsa 13,03 TRX. GasFree her iki durumda da aynı 1,5 USDT'yi
alır.

## Önce: adres etkinleştirilmiş mi?

Bir TRON adresi zincirde ancak TRX (ya da TRON'un kendi token'larından birini) aldıktan sonra var
olur. USDT almak sayılmaz: USDT bakiyesi hesabınızda değil, USDT sözleşmesinin içinde bir kayıttır.
Örneğimizde, boş bir bakiyeye USDT ödeyen **291 transferden 42'si**, USDT geldikten sonra bile hâlâ
etkinleştirilmemiş adreslere gitti — bunlardan biri az önce 150.000 USDT almıştı.

Etkinleştirilmemiş bir adres hiçbir şey gönderemez, ücretsiz bant genişliği yoktur ve enerji bile
alamaz: TRON, var olmayan bir hesaba kaynak delege etmeyi reddeder. (Bazı enerji sağlayıcıları önce
adresi etkinleştirir ve maliyeti siparişinize ekler.)

Adres hiç TRX almadıysa etkin değildir. Çözüm, ona herhangi bir miktarda bir TRX transferidir.
Hesabı oluşturmak **gönderene** tutarın üstüne 1,1 TRX'e mal olur: oluşturmak için 1 TRX ve bant
genişliği için 0,1 TRX; gönderenin stake edilmiş bant genişliği varsa yalnızca 1 TRX. Aynı bloklarda
gördüğümüz bu türden 97 transferin 76'sı 1,1 TRX, 20'si 1 TRX ödedi.

## Yol 1: başka bir cüzdandan enerji — cüzdanınız 0 TRX harcar

Enerjinin sizin stake'inizden ya da sizin ödemenizden gelmesi gerekmez. Herkes onu herhangi bir
etkin adrese delege edebilir; kiraladığınızda bir enerji sağlayıcısının yaptığı da tam olarak budur.
Cüzdanınızda enerji varken USDT sözleşmesi çağrısı hiç TRX'e mal olmaz ve işlemin 345 baytlık bant
genişliği, her etkin hesabın günde ücretsiz aldığı 600 birimden karşılanır. Hiçbir şey yakılmaz, bu
yüzden sıfır bakiye hiçbir şeyi engellemez.

Cüzdanlar bunu her gün yapıyor. 14 Aralık 2026'da 12 blokta 688 USDT transferi hiç TRX yakmadı ve
**bunların 252'si**, dakikalar sonra baktığımızda 1 TRX'ten az tutan cüzdanlardan geldi; dördü tam
olarak 0 TRX tutan cüzdanlardan
([biri](https://tronscan.org/#/transaction/b1c4c0924158e2078bc11bc2fbead576eb5ba901e29c00b16a48384bcd5bb5b9):
500 USDT gönderildi, 0 TRX harcandı). Kontrol ettiğimizde bu 252 transferin arkasındaki 229
cüzdandan yalnızca birinin kendi stake ettiği enerji vardı, 1 TRX değerinde: geri kalanı başka
birinin onlara delege ettiği enerjiyle çalıştı.

troniti ile nasıl yapılır:

1. [TRON Enerjisi Satın Al](/tr/buy-tron-energy/) sayfasını açın, transferlerinizi seçin ve
   uygulamada devam edin. TronLink ile giriş yapın — bu bir imzadır, işlem değil, yani hiçbir
   maliyeti yoktur. TRX'i olmayan cüzdanın kendisiyle giriş yapabilirsiniz.
2. Alıcı sizin cüzdanınızdır. USDT tutan bir adrese transfer için 65.000 enerji (2,49 TRX), USDT
   tutmayan bir adrese transfer için 131.000 (5 TRX) sipariş edin.
3. Uygulama tam bir TRX tutarı ve ödeneceği bir adres gösterir. 15 dakika içinde **TRX'i olan
   herhangi bir cüzdandan** ödeyin: ikinci bir cüzdanınızdan ya da bir arkadaşınızınkinden.
4. Enerji yaklaşık 15 saniyede cüzdanınıza gelir ve bir saat sürer. USDT'yi gönderin.

[TRON Enerjisi Kirala](/tr/rent-tron-energy/) burada işe yaramaz: enerjiyi ödeyen cüzdana delege
eder, bu yüzden kendine ait yaklaşık 3 TRX'i olan bir cüzdana uyar (aşağıdaki 3. yol).

Transferi yine de üç şey durdurabilir:

- **Çok az enerji.** Yakacak TRX olmadığında enerjisi yetmeyen bir transfer başarısız olur ve
  kullandığı enerji gider ([bunun maliyeti](/tr/learn/tron-out-of-energy-error/)). Önce alıcıyı
  kontrol edin: üzerinde herhangi bir miktar USDT varsa 65.000 yeter; sıfır USDT ise 131.000 sipariş
  edin.
- **Bant genişliği zaten kullanılmış.** Günlük ücretsiz 600, bir USDT transferini (345) karşılar. 24
  saat içinde kademeli olarak geri gelir, bu yüzden TRX'i olmayan bir cüzdandan ikinci bir transfer
  ilkinden yaklaşık altı saat sonra geçer. O zamana kadar ağ onu zincire ulaşmadan reddeder: hiçbir
  şey kaybolmaz, ama hiçbir şey de gönderilmez.
- **Çoklu imzalı bir cüzdan ya da bir memo.** Her ikisi de enerjinin karşılamadığı 1 TRX'lik bir
  ücret ekler; yani TRX olmadan böyle bir transfer gidemez.

## Yol 2: GasFree — ücret USDT'nizden düşülür

[GasFree](/tr/learn/gasfree-tronlink-fee/), TRON'un USDT için kendi gas'sız hizmetidir. Transferi cüzdanınızda imzalarsınız; bir
aktarıcı (relayer) onu gönderir, enerjisini ve bant genişliğini öder; ücret USDT olarak alınır.
TronLink bunu destekler, başka birkaç cüzdan da.

14 Aralık 2026'da en son 400 GasFree transferini okuduk: sekiz dakikadan kısa sürede 400 transfer,
hepsi aynı aktarıcı tarafından gönderilmiş.

- **Her biri 1,5 USDT ödedi.** Bir cüzdanın ilk GasFree transferi **3 USDT** ödedi, çünkü aynı
  zamanda cüzdanın GasFree adresini zincirde kurar.
- **Ücret sabittir.** 5 USDT ya da 1.853.793 USDT: aynı 1,5. Enerjide olduğu gibi, USDT'si olmayan
  bir alıcı için ikiye katlanmaz.
- **Hiç TRX yok**, hiçbir cüzdanınızda.

Püf noktası, USDT'nin nerede olması gerektiğidir. GasFree, **GasFree adresinizden** harcar: cüzdanın
sizin için kurduğu ayrı bir adres, fonları yalnızca sizin imzanızla taşıyan küçük bir sözleşme. 400
transferin hepsinde USDT böyle bir sözleşmeden çıktı, asla sıradan bir cüzdandan değil. Sıradan
adresinizdeki USDT'nin önce oraya taşınması gerekir — ve bu taşıma, enerji ya da TRX gerektiren
sıradan bir USDT transferidir. Yani GasFree, bundan sonrası için USDT alıp göndermenin bir yoludur;
TRX'i olmayan bir cüzdanda zaten sıkışmış USDT'yi kurtarmanın yolu değil.

Fiyat karşılaştırması: TRX 0,279 dolar iken (14 Aralık) 1,5 USDT yaklaşık 5,4 TRX eder. Bu, USDT
tutan birine transfer için yakmaktan (6,43 TRX) biraz az ve troniti'deki enerjinin (2,49 TRX)
yaklaşık iki katıdır; ama USDT'si olmayan bir adrese transfer için gereken enerjiye (5 TRX) yakındır
— o transfer yakılırsa 13,03'e mal olur.

## Yol 3: cüzdana biraz TRX getirin

En basit çözüm: size USDT'yi gönderen kişiden biraz TRX eklemesini isteyin ya da bir borsadan adrese
TRX çekin. Adres etkin değilse bu, gönderenin masrafıyla onu da etkinleştirir.

Ne kadar istemeli:

- Bir transfer için enerji kiralamaya **yaklaşık 3 TRX**. O cüzdandan [TRON Enerjisi
  Kirala](/tr/rent-tron-energy/) sayfasında 2,5 TRX gönderin, 65.500 enerji ona gelir. Kalanı tutun:
  enerjinin ödemesi ücretsiz 600 bant genişliğinin yaklaşık 270'ini kullanır, bu yüzden USDT
  transferinin kendisi 345'i için 0,35 TRX yakar. USDT'si olmayan bir adres için 131.000 enerjiye 5
  TRX gönderin.
- Hiç enerji olmadan göndermek için **6,43 TRX** (USDT'si olmayan bir adres için 13,03), cüzdan
  bugün zaten bir şey gönderdiyse artı 0,35.

## Bilmeniz gereken bir tuzak

Sohbetlerde yabancılar bazen binlerce USDT tutan ama hiç TRX'i olmayan bir cüzdanın kurtarma
ifadesini paylaşır ve onu taşımak için yardım ister. Bu bir yemdir. Cüzdanın
[izinleri](/tr/learn/verify-tron-permission/), fonları yalnızca dolandırıcının anahtarı
taşıyabilecek şekilde ayarlanmıştır: ücret için TRX gönderirsiniz, USDT kımıldamaz ve bir bot
TRX'inizi saniyeler içinde süpürür. Bir cüzdana enerji getirmek için kimsenin kurtarma ifadesine,
bir onaya ya da bir “kilit açma ücretine” ihtiyacı yoktur. Enerjinin ihtiyacı yalnızca herkese açık
adrestir.

## Göndermeden önce kontrol listesi

- Adres hiç TRX aldı mı? Almadıysa önce birinin ona biraz göndermesi gerekir.
- Alıcı şu anda USDT tutuyor mu? Öyleyse 65.000 enerji; değilse ya da anlayamıyorsanız 131.000.
- Cüzdan son altı saatte bir şey gönderdi mi? TRX olmadan ücretsiz bant genişliğine ihtiyacı vardır.
- Enerji geldi mi? Gönder'e basmadan önce cüzdanın enerjisine [Tronscan](https://tronscan.org)'de ya
  da cüzdan uygulamasında bakın.
- Enerjinin sürdüğü bir saat içinde gönderin.

*Nasıl ölçtük: GasFree — 14 Aralık 2026, 14:52–15:00 UTC arasında GasFree denetleyici sözleşmesine
yapılan en son 400 çağrı, makbuzları ve USDT transfer kayıtlarıyla birlikte bir TronGrid tam
düğümünden okundu; ücret, her çağrının aktarıcının ücret adresine ödediği tutardır. Gönderenler ve
alıcılar — aynı öğleden sonra art arda 12 bloktaki her USDT ve TRX transferi; hesaplar (bakiye,
etkinleştirme, stake'ler) dakikalar sonra okundu. Etkinleştirme, memo ve çoklu imza ücretleri
zincirin güncel parametreleridir.*
