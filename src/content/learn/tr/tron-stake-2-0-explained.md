---
title: "TRON Stake 2.0 açıklaması: staking, oylama ödülleri, sTRX"
description: "Stake 2.0 ile TRX stake etmek: oylar ve ödüller (yılda ~%3,3), günlük enerji ya da bant genişliği, 14 günlük çıkış; JustLend sTRX'i ve bir operatörle kıyas."
updated: 2026-12-01
tags: ["basics", "staking"]
order: 1
figure:
  title: "stake 2.0 — ne alırsınız"
  lines:
    - { l: "TRX stake edersiniz", r: "cüzdanınızda kalır ✓", tone: "ok" }
    - { l: "oy alırsınız", r: "ödüller ~%3,3/yıl" }
    - { l: "bir kaynak alırsınız", r: "enerji / bant genişliği · günlük" }
    - { l: "unstake edersiniz", r: "14 gün protokol beklemesi" }
    - { l: "büyük yarı", r: "kaynak", tone: "accent" }
---

Düz TRX hiçbir şey üretmez. Stake edildiğinde aynı TRX cüzdanınızda durmaya devam eder — ve aynı
anda iki şey üretmeye başlar. Tüm model, tek okumada burada.

## TRON'da staking, TRX'inizi hiçbir yere göndermez

Stake 2.0'da — TRON'un 2023'ten beri staking modeli — staking, cüzdanınızın kendi üzerinde yaptığı
bir işlemdir. TRX olduğu yerde, kendi hesabınızda dondurulur: içine yatırılacak bir staking
sözleşmesi ya da coinlerinizi tutan bir doğrulayıcı yoktur. Unstake bir işlem uzaklıktadır (artı bir
bekleme süresi — aşağıda).

Bu, üzerinde durmaya değer, çünkü çoğu zincirden farklıdır: TRON'da “stake edilmiş” hiçbir zaman
“bir yere gönderilmiş” demek değildir.

Stake 2.0'ın eski “dondurma” (freeze) modeline göre değiştirdikleri: bir kez stake edersiniz ve
oylar *ile* bir kaynak alırsınız; o kaynağı unstake etmeden herhangi bir adrese ödünç verip geri
alabilirsiniz; ve stake'inizin herhangi bir kısmını istediğiniz an, 14 günlük bir beklemeyle unstake
edebilirsiniz.

## Birinci şey: oylar

Stake edilen her TRX size bir oy verir. Oylarınızı [süper temsilcilere](/tr/learn/tron-super-representatives-voting-rewards/) — blok üreticilerine —
verirsiniz ve ağ onları desteklediğiniz için oylama ödülleri öder. Pratikte bu, doğrulayıcıya ve
komisyonuna göre biraz değişerek **yılda ~%3,3** civarına denk gelir.

İnsanların gözden kaçırdığı iki mekanik:

- Ödüller akış halinde gelmez — birikir ve **talep edilmeleri** gerekir; talep 24 saatlik pencere
  başına bir kez yapılabilir.
- Ödüller kendiliğinden bileşik büyümez. Bileşik büyüme; talep → yeniden stake → yeniden oy demektir
  ve bunu her gün yapmak gerekir. Bu tam da sessizce yapılmadan kalan türden bir angaryadır.

## İkinci şey: bir kaynak

Stake ederken stake'in ne üreteceğini seçersiniz: **enerji** ya da **bant genişliği**. Stake edilmiş
tüm TRX içindeki payınız, her 24 saatte sizin için ne kadarının yenileneceğini belirler.

- **Bant genişliği**, TRX transferleri gibi düz işlemlerin bedelini öder. Her hesap ayrıca küçük bir
  günlük ücretsiz hak alır (600 puan — kabaca günde bir transfer), bu yüzden sıradan cüzdanların
  nadiren daha fazlasına ihtiyacı olur.
- **Enerji**, akıllı sözleşme çağrılarının bedelini öder — TRON'daki her USDT transferi dahil. Ağın
  gerçek, günlük talebi buradadır.

Amacınız getiriyse seçim zor değil: enerji, [gerçek gelir için kiraya
verilebilen](/tr/learn/how-tron-energy-rental-works/) yarıdır — her durumda koruduğunuz oyların
üstüne, genellikle daha büyük akış.

## Ayrılmak: 14 günlük çıkış

İstediğiniz miktarı, istediğiniz an unstake edebilirsiniz. İkisi de protokol düzeyinde olan iki
zamanlama kuralı geçerlidir:

- Unstake edilen TRX, çekilebilmeden önce [14 gün](/tr/learn/unstake-trx/) bekler. Oyları ve kaynağı hemen durur — bekleme
  paraya uygulanır, maruziyetinize değil.
- Dışarıya delege ettiğiniz enerjinin önce geri gelmesi gerekir: bir delegasyon, stake'in o dilimi
  unstake edilebilmeden önce süresinin sonuna kadar (günler, en fazla 30) devam eder.

Hiçbir izin, hiçbir operatör, hiçbir piyasa bunların hiçbirini değiştirmez — protokol herkes için
böyle çalışır.

## Kendiniz stake etmek, sTRX ya da bir operatör

Stake edilmiş TRX tutmanın üç yaygın yolu vardır. TRX'in nerede durduğu ve günlük işi kimin yaptığı
bakımından ayrılırlar:

| | Kendiniz Stake 2.0 | sTRX (JustLend DAO) | Bir operatör |
|---|---|---|---|
| TRX nerede | cüzdanınızda | JustLend sözleşmesinde — siz sTRX tutarsınız | cüzdanınızda |
| Oylama ödülleri | talep edip yeniden oy verirseniz | sTRX oranının içinde | her gün talep edilir, yeniden stake edilir, yeniden oylanır |
| Enerji | sizin kullanımınızda ya da elle kiraya verirsiniz | havuzda; çoğu kiralanmadan durur | sizin için kiraya verilir |
| Ne kazandırır | yılda ~%3,3 (oylama) | yılda ~%4,1, gerçekleşen | oylama + enerji kiralama |
| TRX'i geri almak | unstake: 14 gün | itfa (14 gün bekleme) ya da sTRX satmak | unstake: 14 gün |

- **sTRX** likit bir staking token'ıdır: JustLend sözleşmesine TRX yatırırsınız ve havuz kazandıkça
  TRX karşısında değeri artan sTRX alırsınız. Basittir ve istediğiniz an satabilirsiniz — ama TRX
  cüzdanınızdan çıkar. Ağustos 2026'daki ölçümümüz, gerçekleşen 7 günlük getirisini **%4,09** olarak
  buldu; JustLend'in sitesi ise %6,17 gösteriyordu: sTRX, zincirin havuza ödediğini kazanır ve
  havuzun enerjisinin çoğu kiralanmaz.
- **Bir operatör**, *sizin* cüzdanınızdaki kısıtlı bir izin üzerinden çalışır. Her gün talep eder,
  yeniden stake eder, oy verir ve enerjinizi kiraya verir; izin TRX'inizi taşıyamaz. troniti'nin
  yaptığı budur — [staking sayfası](/tr/tron-staking/) rakamları ve iznin nasıl kontrol edileceğini
  gösterir.

## Sessiz püf noktası

Yukarıdakilerin hepsi ancak biri onu yürütürse gerçekleşir. Ödüller talep edilmeden durur, atıl
enerji her gün sona erer, doğrulayıcılar şartlarını değiştirdikçe oylar kayar. Bu yüzden çoğu sahip
~%3'te kalır — daha fazlası olmadığı için değil, onu yakalamak [her gün yapılan bir operasyon
işi](/tr/tron-staking/#engine) olduğu için.

Ama mekanik artık sizin: iki akış, bir cüzdan, geri alınabilir.
