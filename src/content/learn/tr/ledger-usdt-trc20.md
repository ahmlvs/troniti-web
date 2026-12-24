---
title: "Ledger ve USDT TRC-20: alma, gönderme ve kaç TRX gerektiği"
description: "Ledger, TRON'daki USDT'yi destekler. USDT neden görünmeyebilir, gönderirken neden TRX ister, önerilen 100 TRX gerçekten gerekli mi, nasıl az ödenir."
updated: 2026-12-24
publish: 2027-03-22
tags: ["fees", "basics"]
section: move
order: 5
figure:
  title: "Ledger'da USDT TRC-20"
  lines:
    - { l: "USDT almak", r: "ücretsiz, 0 TRX", tone: "ok" }
    - { l: "USDT görünmeden önce", r: "adrese biraz TRX gerekir", tone: "bad" }
    - { l: "enerjisiz göndermek", r: "6,43 ya da 13,03 TRX", tone: "bad" }
    - { l: "Ledger'ın tutmanızı önerdiği", r: "100 TRX" }
    - { l: "enerjiyle bir transferin istediği", r: "yaklaşık 3 TRX", tone: "accent" }
---

**Kısa cevap:** Ledger USDT TRC-20 saklayabilir, alabilir ve gönderebilir. Cihazda Tron uygulaması, Ledger uygulamasında bir Tron hesabı gerekir. USDT'nizin görünmesi için hesabın önce biraz TRX alması gerekir. Göndermek başka her cüzdandakiyle aynıdır: enerjisiz 6,43 ya da 13,03 TRX, önce enerji kiralarsanız yaklaşık 2,85
TRX.

## Kurulum ve alma

1. Ledger'ın kendi uygulamasından (Ledger Wallet, eski adıyla Ledger Live) cihaza **Tron** uygulamasını kurun.
2. Bir Tron hesabı ekleyin. Adresi `T` ile başlar.
3. **Önce ona biraz TRX gönderin.** Ledger'ın yardım sayfası en az 0,1 TRX'in hesabı etkinleştirdiğini söylüyor. Bu olmadan USDT gelmiş olsa bile uygulama tokenları göstermez.
4. Al'a basın ve **cihazın ekranındaki adresi** uygulamadakiyle karşılaştırın. Donanım cüzdanı bunun içindir: virüs bilgisayardaki adresi değiştirebilir, cihazdakini değiştiremez.
5. Ona TRC20 ağıyla USDT gönderin. Tron hesabının altında kendiliğinden görünür.

**USDT geldi ama bakiye sıfır mı?** Adrese [Tronscan](https://tronscan.org)'da bakın. USDT oradaysa güvendedir, hesabın yalnızca ilk TRX'i eksiktir.

## Gönderme ve daha az ödeme

USDT transferi 64.285 enerji, alıcıda USDT yoksa 130.285 enerji ister. Ledger hesabının kendi enerjisi yoktur, bu yüzden ağ TRX yakar.

| | enerjisiz yanan | kiralık enerjiyle |
| --- | --- | --- |
| alıcıda USDT var | 6,43 TRX | 2,5 TRX |
| alıcıda USDT yok | 13,03 TRX | 5 TRX |
| bugünün ücretsiz 600'ü bittiyse bant genişliği | 0,345 TRX | 0,345 TRX |

Ledger için enerji kiralamak:

1. Ledger'daki aynı Tron hesabından [TRON enerjisi kiralama](/tr/rent-tron-energy/) sayfasında 2,5 ya da 5 TRX gönderin. Sıradan bir TRX transferidir; bağlanacak ya da ayrıca imzalanacak bir şey yoktur.
2. Yaklaşık 15 saniyede enerji Ledger adresinize gelir. Bir saat kalır.
3. USDT'yi gönderin. Alıcıyı ve tutarı cihazın ekranında kontrol edin.

## 100 TRX gerekli mi?

Ledger ücretler için en az 100 TRX tutmayı önerir. Bu, birçok transfer için rahat bir paydır, ağın şartı değildir. Kiralık enerjiyle bir transfere 3 TRX yeter; enerjisiz 7, alıcıda USDT yoksa 14 TRX ([tablo](/tr/learn/how-much-trx-to-send-usdt/)).

## Ledger ile TRX stake etmek

Ledger uygulaması TRX'i kendisi stake etmez. Cihazı [Tronscan](https://tronscan.org)'a bağlar, orada stake edersiniz; anahtar cihazda kalır. Bilmeniz gereken iki şey:

- Stake edilen TRX Ledger bakiyesinde **görünmez**. Kaybolmamıştır: adrese Tronscan'da bakın.
- Eski bir yardım sayfası ne derse desin, geri almak **14 gün** sürer ([çıkış nasıl çalışır](/tr/learn/unstake-trx/)).

## Size bağlı olan güvenlik

- **24 kelime asla** bilgisayara, telefona ya da siteye yazılmaz, yalnızca cihazın kendisine yazılır. Ledger onları asla sormaz.
- **Ne imzaladığınızı okuyun.** Cihaz anahtarı korur, kararınızı değil. Ekranda beklemediğiniz bir *approve* ya da yetki değişikliği varsa reddedin ([neden](/tr/learn/revoke-tron-token-approval/)).
- İlk büyük transferden önce **küçük bir tutarla deneyin.**

Trezor başka bir seçenektir: Safe 3, Safe 5, Safe 7 ve Model T, TRON ve TRC-20 tokenlarıyla çalışır.

*Kaynaklar: Ledger'ın yardım sayfaları ve Trezor'un kılavuzu, 24 Aralık 2026'da okundu; transfer başına enerji 22–24 Aralık'taki 19.661 USDT transferinde ölçüldü. Ledger ve Trezor ile bir bağlantımız yok.*
