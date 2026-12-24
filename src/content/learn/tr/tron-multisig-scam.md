---
title: "TRON multisig dolandırıcılığı: içinde USDT olan ama taşınamayan cüzdan"
description: "Yabancı biri USDT dolu bir TRON cüzdanının kurtarma ifadesini paylaşıp ücret için TRX istiyor. Neden tuzak ve kendi yetkileriniz değiştiyse ne yapmalı."
updated: 2026-12-24
publish: 2027-03-25
tags: ["security", "safety"]
section: safety
order: 6
figure:
  title: "yem olan cüzdan"
  lines:
    - { l: "kurtarma ifadesi çalışıyor", r: "evet, yem budur" }
    - { l: "bakiyedeki USDT", r: "gerçek, görüyorsunuz" }
    - { l: "sahip anahtarı", r: "başka bir adres", tone: "bad" }
    - { l: "ücret için eklediğiniz TRX", r: "saniyeler içinde gider", tone: "bad" }
    - { l: "bir şey göndermeden önce bakın", r: "Tronscan'da yetkiler", tone: "accent" }
---

**Kısa cevap:** bir yabancı size binlerce USDT'li bir cüzdanın kurtarma ifadesini veriyor ve “ücret için azıcık TRX gerekiyor” diyorsa bu tuzaktır. Cüzdanın yetkileri değiştirilmiştir, o ifadeyle hiçbir şey gönderilemez. Hareket eden tek para sizin eklediğiniz TRX'tir ve dolandırıcıya gider.

## Tuzak nasıl işler

Her TRON hesabının yetkileri vardır: anahtarların ve her birinin ne yapabileceğinin listesi. En önemlisi **sahip** (owner) yetkisidir. Genellikle anahtarı adresin kendisidir ve fark etmezsiniz bile.

Dolandırıcı bir cüzdan açar, içine USDT koyar, sonra sahip yetkisini başka bir adrese verir. Ondan sonra kurtarma ifadesi cüzdanı açar ve bakiyeyi gösterir ama ağ imzasını kabul etmez. Ardından ifade, acemi biri yazmış gibi bir yoruma ya da sohbete bırakılır: *“2.400 USDT'm var, nasıl çekerim? Kelimelerim bunlar.”*

Ücret için 10 ya da 50 TRX eklersiniz. Cüzdanı izleyen bir program onu saniyeler içinde gönderir. USDT bir sonraki kişi için yem olarak kalır. Siz TRX'inizi kaybedersiniz; başkasının parasını almaya çalıştığınız için de pek az kişi şikâyet eder.

## Bir dakikada nasıl görülür

1. Adresi [Tronscan](https://tronscan.org)'da açın.
2. Hesapta **Permissions** bölümünü bulun.
3. Sahip yetkisine bakın. Oradaki anahtar **aynı adres değilse**, kurtarma ifadesi hiçbir şeyi yönetmez. İki anahtar varsa ve eşik ikisini de istiyorsa durum yine aynıdır.

Cüzdanınız “çoklu imza hesabı”, “yetki yok” ya da “imza hatası” gibi bir şey yazıyorsa sebep budur.

## Öbür taraf: kendi yetkileriniz değiştirildi

Aynı mekanizma sahiplere karşı da kullanılır. Bir site, bot ya da “destek görevlisi” size imzalayacak bir şey verir: “cüzdanı doğrula”, “enerji al”, “bonusu etkinleştir”. Aslında bu bir *Update account permission* işlemidir. İmzalarsanız sahip anahtarı onların olur. USDT'niz hâlâ ekrandadır ama artık gönderemezsiniz.

Ne işe yarar:

- **İmzalamadan önce işlemin adını okuyun.** `AccountPermissionUpdate` ya da “Update permission”ın para ya da enerji almakla ilgisi yoktur.
- **Ücrete bakın.** Bu işlem her zaman **100 TRX** tutar. 100 TRX isteyen “ücretsiz kontrol” son uyarınızdır.
- **Kurtarma ifadesini asla** bir siteye ya da sohbete yazmayın.
- **Yetkilerinize bir kez bakın** ve nasıl olması gerektiğini aklınızda tutun: sahip, tek anahtar, sizin adresiniz.

## Başınıza geldiyse

- **Bunu yalnızca yeni sahip anahtarı geri alabilir.** Tronscan da, cüzdan da, TRON da yapamaz. Para karşılığı vaat eden bir sonraki dolandırıcıdır.
- **O adrese artık TRX ya da USDT göndermeyin** ve size ödeme yapanlara haber verin.
- **Anahtarınız hâlâ çalışıyorsa** ve yalnızca sizin eklemediğiniz fazladan bir yetki varsa onu hemen kaldırın, paranızı yeni ifadeli yeni bir cüzdana taşıyın.
- **Polise ve Tether'e başvurun.** Tutar büyükse Tether, genellikle polisin talebiyle, bir adresteki USDT'yi dondurabilir
  ([dondurma nasıl işler](/tr/learn/usdt-blacklist-check-frozen-address/)).

## Her ek yetki kötü değildir

Şirketler, kimse parayı tek başına taşıyamasın diye bilerek birden çok imza kullanır. Aralık 2026'da okuduğumuz USDT transferlerinin yaklaşık %0,8'i birden fazla anahtarla imzalanmıştı.

Bir hizmete de ne yapabileceği kısa bir listeyle sınırlı bir **aktif yetki** verilebilir. Dürüst olanında transfer bulunmaz. [TRON Staking](/tr/tron-staking/) böyle çalışır: beş işlem, hiçbiri TRX ya da USDT çıkarmaz. İmzalamadan önce kontrol edin, bizimkini de: [bir yetki nasıl okunur](/tr/learn/verify-tron-permission/).

*Kaynaklar: 100 TRX ücret bir ağ parametresidir ve 240 blokluk örneğimizdeki (22–24 Aralık 2026) üç yetki değişikliğinin üçü de bunu ödedi; çok imzalı transferlerin payı aynı bloklardan, 19.699 transfer.*
