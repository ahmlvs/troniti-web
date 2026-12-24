---
title: "USDT TRC-20 cüzdanı nasıl kontrol edilir: bakiye, geçmiş, dondurma, risk"
description: "Her TRON adresini herkes okuyabilir. USDT'si nasıl görülür, para gönderip almadan önce neye bakılır, gerçek USDT sahte tokendan nasıl ayırt edilir."
updated: 2026-12-24
publish: 2027-03-18
tags: ["safety", "basics"]
section: safety
order: 2
figure:
  title: "bir adresin herkese gösterdiği"
  lines:
    - { l: "USDT ve TRX bakiyesi", r: "evet", tone: "ok" }
    - { l: "iki yönde bütün transferler", r: "evet", tone: "ok" }
    - { l: "Tether dondurmuş mu", r: "evet", tone: "ok" }
    - { l: "sahibi kim", r: "hayır", tone: "bad" }
    - { l: "kontrol süresi", r: "2 dakika, ücretsiz", tone: "accent" }
---

**Kısa cevap:** adresi [Tronscan](https://tronscan.org)'a yapıştırın. USDT ve TRX bakiyesini, bütün transferlerini, ne zaman etkinleştiğini ve ne kadar enerjisi olduğunu görürsünüz. Hesap ya da cüzdan bağlantısı gerekmez. Sahibinin adını göstermez.

## USDT göndermeden önce: bir bakış ücretin yarısını kurtarır

Alıcının adresini açın ve USDT bakiyesine bakın.

- **Biraz USDT var:** transfer 64.285 enerji ister ya da 6,43 TRX yakar.
- **USDT sıfır:** 130.285 enerji ya da 13,03 TRX.

Bu yüzden [enerji kiralamadan](/tr/rent-tron-energy/) önce bakın: ilk durumda 2,5, ikincide 5 TRX. Adres yeni ve boşsa ama eski bir müşterinizin olması gerekiyorsa durun ve sorun: yanlış adres olabilir.

## Bir yabancıyla işlemden önce: beş kontrol

1. **Dondurulmuş mu?** USDT sözleşmesi bir dakikada yanıtlar ([nasıl bakılır](/tr/learn/usdt-blacklist-check-frozen-address/)). Dondurulmuş adrese giden USDT orada sıkışır.
2. **Ne kadar eski?** İlk transferin tarihine bakın. Geçen haftadan kalma adres kullanan “beş yıllık deneyimli döviz bürosu” yalan söylüyordur.
3. **Geçmişi nasıl?** Farklı tutarlarda düzenli ödemeler bir insana ya da işletmeye benzer. Gelen her tutarın hemen ve tamamen çıkması geçiş adresine benzer.
4. **Etiketi var mı?** Tronscan birçok borsayı ve hizmeti adlandırır, dolandırıcılık bildirilen bazı adresleri işaretler. Etiketin olmaması hiçbir şey kanıtlamaz.
5. **Kim yönetiyor?** Hesabın yetkilerinde sahip anahtarı adresin kendisi olmalı. Başka bir adresse kararı başkası veriyordur ([neden önemli](/tr/learn/tron-multisig-scam/)).

Bunlar işarettir, kanıt değil. Temiz bir geçmiş işlemi güvenli yapmaz; yabancıyla, iki taraf onaylayana kadar parayı tutan bir hizmet üzerinden çalışmak daha iyidir.

## Gerçek USDT mi?

Aynı logoyla USDT adında bir tokenı herkes çıkarabilir. Malı vermeden önce iki şeye bakın:

- Tokenın **sözleşmesi** `TR7NHqjeKQxGTCi8q8ZY4pL8otSzgjLj6t`. TRON'da başka hiçbir şey USDT değildir.
- **Transfer onaylı** ve sonucu Success ([nasıl okunur](/tr/learn/check-usdt-trc20-transaction-tronscan/)).

“Flash USDT”, “90 günde kaybolan USDT” ve bunları satan programların hepsi dolandırıcılıktır: elinize değersiz bir token geçer ya da hiçbir şey.

## Kendi adresinize de bakın

- **USDT eksik.** Giden transferlere bakın. Sizin yapmadıklarınız varsa birinde kurtarma ifadeniz ya da bir [token izni](/tr/learn/revoke-tron-token-approval/) vardır. Kalanı yeni bir cüzdana taşıyın.
- **Tronscan'daki ve cüzdandaki bakiye farklı.** Doğrusu Tronscan'dır. Cüzdana USDT (TRC20) tokenını ekleyin.
- **Tanımadığınız adreslerden çok küçük girişler.** Yanıtlamayın, o adresleri kopyalamayın ([ne işe yararlar](/tr/learn/usdt-trc20-address/)).

## Başkaları sizin hakkınızda ne görür

Ödeme yaptığınız herkes adresinizi açıp ne kadar paranız olduğunu ve kime ödediğinizi görebilir. Bu sizi rahatsız ediyorsa birikimi bir adreste tutun, ödemeleri başka adresten yapın. Ödemeden hemen önce aralarında para taşımayın: bağlantı görünür.

*Kaynaklar: transfer başına enerji, 22–24 Aralık 2026'daki 19.661 USDT transferinde ölçüldü. Gerisi, her TRON gezgininin gösterdiği açık verilerdir.*
