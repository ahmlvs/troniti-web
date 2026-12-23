---
title: "TRON enerji kiralama nasıl çalışır — ve stake edilmiş TRX neden ~%12 kazandırır"
description: "TRON'da her USDT transferi enerji yakar. Stake edilmiş TRX onu her gün üretir, atıl enerji sona erer — kiracılar ona gerçek TRX öder. Mekanik, piyasa, hesap."
updated: 2026-12-01
tags: ["energy", "basics"]
order: 2
figure:
  title: "enerji → gelir"
  lines:
    - { l: "USDT transferi", r: "enerji yakar" }
    - { l: "stake edilmiş TRX'iniz", r: "enerji üretir · her gün" }
    - { l: "atıl kalırsa", r: "sona erer ✗", tone: "bad" }
    - { l: "kiraya verilirse", r: "cüzdanınıza TRX ✓", tone: "ok" }
    - { l: "oran, net", r: "~%8,7/yıl", tone: "accent" }
---

*Kendi USDT transferiniz için enerji mi arıyorsunuz? Bu makale stake edilmiş TRX'ten kazanç
hakkındadır. Enerji almak için [TRON enerjisi kiralayın](/tr/rent-tron-energy/) — bir transfer için
2,5 TRX, yaklaşık 15 saniyede — ya da her sağlayıcıdaki [bugünün enerji
fiyatlarına](/tr/tron-energy-price/) bakın.*

Stake edilmiş TRX'iniz varsa her gün bir kaynak üretirsiniz. Çoğu sahip onu kullanılmadan sona
ermeye bırakır — bu, kabaca bir daireye sahip olup onu boş tutmak gibidir.

TRON getirisinin en büyük kısmının arkasındaki mekanizma, en baştan şöyle işler.

## Enerji, TRON'un en yoğun trafiğinin yakıtıdır

TRON, diğer tüm zincirlerden daha fazla USDT işlemini sonuçlandırır. Her USDT transferi bir akıllı
sözleşme çağrısıdır ve akıllı sözleşme çağrıları **enerji** tüketir — TRON'un iki yenilenebilir
kaynağından biri (diğeri, bant genişliği, düz işlemlerin bedelini öder).

Tek bir USDT transferi, alıcı adreste USDT olup olmadığına bağlı olarak kabaca 65.000–130.000 enerji
yakar. Enerjisi olmayan da öder — çok daha kötü bir oranda TRX yakarak. Günde yüzlerce transfer
yapan bir işletme için bu fark gerçek bir gider kalemidir.

Yani enerjiye sürekli, yapısal bir talep var — borsalardan, ödeme işlemcilerinden, satıcılardan,
botlardan. Spekülasyon değil: işletme maliyeti.

## Enerji nereden gelir

[Stake 2.0](/tr/learn/tron-stake-2-0-explained/) ile TRX stake etmek size aynı anda iki şey verir:

- **Oylar** — bir doğrulayıcıyı (süper temsilci) desteklersiniz ve ağ bunun için yılda yaklaşık %3–4
  oylama ödülü öder.
- **Bir kaynak payı** — enerji ya da bant genişliği seçersiniz. Stake edilmiş tüm TRX içindeki
  payınız, her 24 saatte sizin için ne kadarının yenileneceğini belirler.

Püf noktası — ve asıl mesele bu: **atıl enerji sona erer**. Kullansanız da kullanmasanız da her gün
yenilenir; hiçbir şey birikmez, hiçbir şey ertesi güne devretmez. Kullanılmayan enerji, bedelini
(stake ederek) zaten ödediğiniz ve sonra çöpe attığınız getiridir.

## Kiralama piyasası

TRON'un kaynağınızı ödünç vermek için yerleşik bir işlemi vardır: `DelegateResource`. Enerjinizin
*kullanımını* — asla TRX'in kendisini değil — sabit bir süre için başka bir adrese verir. Protokol
her delegasyon kilidini en fazla 30 günle sınırlar; süre dolduğunda enerji kendiliğinden geri gelir.

Pazar yerleri (TronSave, TronEnergize, TEM ve diğerleri) sahiplerle alıcılar arasında durur: alıcı
bir emir verir ve TRX öder, piyasa onu mevcut enerjiyle eşleştirir, delegasyon zincir üstünde
imzalanır ve ödeme **doğrudan sahibin cüzdanına** gelir.

Üzerinde durmaya değer iki özellik:

- **Delegasyon bir transfer değildir.** Stake'iniz stake edilmiş olarak cüzdanınızda kalır ve oy
  vermeye devam eder. Kiracı enerjiyi harcayabilir — başka hiçbir şeyi değil.
- **Gelir, başkalarının işletme ücretleridir.** Kimse token basmaz, kimse mevduatları havuzda
  toplamaz. Bu yüzden bu getirinin olağan “aslında nereden geliyor” sorunu yoktur.

## Hesap

Oranlar arz ve talebe göre değişir, bu yüzden bunu bir söz değil, canlı bir model olarak düşünün —
ama şekli istikrarlıdır:

| akış | onu ne belirler | yıllık, kabaca |
| --- | --- | --- |
| oylama ödülleri | ağın seçmenlere emisyonu | ~%3,3 |
| enerji kiralama | USDT gönderenlerin ödediği ücretler | ~%8,7 |
| **toplam** | | **~%12** |

Çoğu ilanın atladığı bir dürüstlük notu: piyasa emir defterlerinde gördüğünüz fiyatlar **brüttür**.
Piyasalar her anlaşmadan bir pay alır — genellikle %25–30 — bu yüzden gerçek gelir *net* rakamdır.
~%8,7 dediğimizde bu, defter fiyatlarına değil ölçülmüş işlemlere dayanan, piyasa payları düşülmüş
net rakamdır. Piyasa piyasa ölçülmüş paylar: [TRON enerji piyasaları
karşılaştırması](/tr/learn/tron-energy-markets-compared/).

## Püf noktası: bu her gün yapılan bir operasyon işi

Bunu elle iyi yapmak; oylama ödüllerini 24 saatlik pencere içinde talep etmek, yeniden stake etmek,
yeniden oy vermek, birkaç piyasanın fiyatlarını izlemek, emirleri makul oranlarla karşılamak, süresi
dolan delegasyonları geri almak — ve bunların hiçbiri ücretlerle TRX'inizi yakmasın diye bant
genişliğini bütçelemek demektir. Her gün.

[troniti'nin motorunun](/tr/tron-staking/#engine) otomatikleştirdiği iş budur; stake edebilen, oy
verebilen, talep edebilen ve delege edebilen — ve asla fon taşıyamayan — [kısıtlı bir zincir üstü
izin](/tr/tron-staking/#trust) aracılığıyla. Ama yukarıdaki mekanizma sadece TRON'dur: onu kendiniz
çalıştırabilirsiniz ve her durumda, kimseye bir şey vermeden önce onu anlamalısınız.

## Güvenli mi?

Başarısızlık biçimleri tasarım gereği dardır. Anaparanız cüzdanınızdan asla çıkmaz — delegasyon
TRX'i değil, kaynağı taşır. Protokol kilitleri 30 günle sınırlar, bu yüzden kötü bir delegasyonun en
kötü sonucu kaybedilmiş sermaye değil, kaynak getirisinin gecikmiş bir dilimidir. Sizin adınıza
işlem yapan kişi ortadan kaybolursa delegasyonlar kendiliğinden sona erer ve stake'iniz düz oylama
ödülleri kazanmaya geri döner.

Asıl kontrol edilmesi gereken şey *ne imzaladığınızdır*: düzgün bir operatör izni tam olarak beş
işleme izin verir — stake, oy, talep, delege etme, geri alma — başka hiçbir şeye değil. Transfer
yok, unstake yok, hesap değişikliği yok. [Bizimki burada, zincir üstünde
doğrulanabilir.](/tr/tron-staking/#trust)

Risk risk daha uzun hali: [TRON enerjinizi kiraya vermek güvenli
mi?](/tr/learn/is-renting-out-tron-energy-safe/)
