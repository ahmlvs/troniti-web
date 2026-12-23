---
title: "TRON enerjisi nasıl kiraya verilir (satılır) — adım adım"
description: "Elle yol: enerji için stake, net üzerinden fiyat, kendi cüzdanınızdan işlem, zincirde ödeme kontrolü — ve asla yapılmayacak tek şey: kimseye TRX göndermek."
updated: 2026-12-01
tags: ["energy", "basics"]
order: 5
figure:
  title: "elle döngü"
  lines:
    - { l: "stake → enerji", r: "bir kez" }
    - { l: "net üzerinden fiyat", r: "brüt × satıcı payı" }
    - { l: "emirleri karşılamak", r: "SİZİN cüzdanınızdan imzalı ✓", tone: "ok" }
    - { l: "ödemeleri doğrulamak", r: "zincirde, tek tek" }
    - { l: "birine TRX göndermek", r: "asla ✗", tone: "bad" }
---

Enerjiyi kiraya vermek (bazı piyasaların ifadesiyle ödünç vermek) ne bir operatör ne de özel bir
erişim gerektirir — sadece bir cüzdan, stake edilmiş TRX ve biraz günlük disiplin. İşte dürüst elle
yol; yazılımda çalıştırdığımız döngünün aynısı.

## Adım 1 — enerji için stake edin

Stake ederken kaynak olarak **enerjiyi** seçin (oylar her durumda stake ile gelir — kullanın, bu
~%3,3'lük temel getiridir). Günlük enerji payınız, stake edilmiş tüm TRX içindeki payınızla
orantılıdır; her 24 saatte yenilenir ve kullanılmazsa sona erer. Temel bilgiler [TRON Stake 2.0
açıklaması](/tr/learn/tron-stake-2-0-explained/) yazısında.

## Adım 2 — piyasanızı seçin

Herkese açık emir defterleri (TronEnergize, TEM) emirleri hemen karşılamanıza izin verir; TronSave
satıcılar için API anahtarlarıyla çalışır. Alt sınırlara dikkat edin: TronSave işlem başına ~100k
enerji ister, TEM ~50k — küçük bir stake ile küçük işlemlerin kabul edildiği yerden başlayın. Her
piyasanın ölçülmüş rakamları [TRON enerji piyasaları
karşılaştırması](/tr/learn/tron-energy-markets-compared/) yazısında.

## Adım 3 — deftere göre değil, nete göre fiyatlayın

Listelenen fiyat brüttür; siz **brüt × satıcı payı** alırsınız (piyasaya göre ~%70–75, eksi varsa
sabit ücret). Piyasaları her zaman net rakam üzerinden karşılaştırın — daha iyi bir vitrin fiyatı,
pay düşüldükten sonra daha kötü ödeyebilir.

## Adım 4 — işlemi karşılayın: delegasyonu kendi cüzdanınızdan imzalayın

Bir işlem, **kendi cüzdanınızdan imzaladığınız** bir `DelegateResource` işlemidir — enerji sabit bir
süre için alıcıya delege edilir (günler; protokol kilitleri en fazla 30 ile sınırlar) ve piyasa size
TRX öder. İki güvenlik çapası:

- Delegasyon bir transfer değildir: TRX'iniz stake edilmiş olarak cüzdanınızda kalır, hâlâ oy verir.
- **Enerjiyi kiraya vermek asla kimseye TRX göndermeyi gerektirmez.** Her “etkinleştirme ücreti” ya
  da “kazanmaya başlamak için depozito” dolandırıcılıktır, nokta.

## Adım 5 — ödemeyi zincir üstünde doğrulayın

Ödeme, piyasanın ödeme cüzdanından bir TRX transferi olarak gelir. Onu beklediğiniz netle
karşılaştırın — küçük sapma (yüzde birin kesirleri) normaldir, çünkü piyasalar kredilendirilen
enerjiyi kendi dönüşüm oranlarıyla yeniden hesaplar. Piyasanın paneli bir iddiadır; cüzdanınızdaki
transfer ise olgudur.

## Adım 6 — günlük kısım

Süresi dolan delegasyonları geri alın, serbest kalan enerjiyi yeniden listeleyin, oylama ödüllerini
24 saatlik pencere içinde talep edin, yeniden stake edin, yeniden oy verin ve üç emir defterinin
fiyatlarına göz kulak olun. Her adım küçüktür; zor olan disiplindir — birkaç gün atlayın, atıl
enerji hiçbir şey kazanmadan buharlaşır.

## Disiplinin alternatifi

Bu döngü tam olarak [troniti'nin motorunun](/tr/tron-staking/#engine) otomatik olarak çalıştırdığı
şeydir — aynı adımlar, pay düşülmüş net üzerinden fiyatlanır, zincirde doğrulanır, her gün. Bunu
herhangi bir operatöre (biz dahil) devrederseniz önce verdiğiniz izni okuyun: [bir TRON izninin
neler yapabileceği nasıl doğrulanır](/tr/learn/verify-tron-permission/).
