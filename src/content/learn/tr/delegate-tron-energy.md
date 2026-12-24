---
title: "TRON enerjisi başka cüzdana nasıl delege edilir, nasıl geri alınır"
description: "Stake edilmiş TRX, enerjisini etkin her adrese verebilir. Tronscan'da nasıl yapılır, kaç TRX delege edilir, kilit ne demek ve neyi riske atarsınız."
updated: 2026-12-24
publish: 2027-03-29
tags: ["energy", "staking"]
section: energy
order: 6
figure:
  title: "enerji delege etmek, 24 Aralık 2026"
  lines:
    - { l: "günde bir USDT transferi için", r: "stake'inizden 6.601 TRX" }
    - { l: "TRX'iniz", r: "cüzdanınızda stake'te kalır", tone: "ok" }
    - { l: "alıcı TRX'inizi taşıyabilir mi", r: "hayır", tone: "ok" }
    - { l: "kilitsiz", r: "istediğiniz an geri alırsınız", tone: "ok" }
    - { l: "kilitli", r: "varsayılan 3 gün, en çok 30", tone: "bad" }
    - { l: "ücret", r: "281 bant genişliği, genellikle ücretsiz", tone: "accent" }
---

**Kısa cevap:** enerji için stake edilmiş TRX'iniz varsa, o enerjiyi tek işlemle başka bir adrese verebilirsiniz. TRX cüzdanınızda kalır ve oy ödülü kazanmaya devam eder. Alıcı yalnızca enerjiyi alır, paralarınızı asla taşıyamaz. Kilit yoksa enerjiyi istediğiniz an geri alabilirsiniz.

## Ne gerekir

- Stake 2.0 ile **enerji için stake edilmiş TRX.** Bant genişliği için yapılan stake enerji vermez, eski Stake 1.0 stake'leri kullanılamaz.
- **Etkinleştirilmiş bir alıcı.** Adres en az bir kez TRX almış olmalı. Sözleşme olamaz, kendi adresiniz de olamaz.
- **Boşta enerji.** Az önce kullandığınız kısım, en çok 24 saatte yenilenene kadar verilemez.

## Ne kadar delege edilir

Enerji değil, **TRX** miktarı seçersiniz. 24 Aralık 2026'da bir TRX günde 9,74 enerji taşıyordu:

| alıcıda olması gereken | delege edin |
| --- | --- |
| 65.000 enerji (USDT'si olana transfer) | 6.674 TRX |
| 131.000 enerji (USDT'si olmayan adrese) | 13.452 TRX |
| 500.000 enerji | 51.342 TRX |

Delegasyon sürdükçe enerji her 24 saatte yenilenir. Oran her gün biraz değişir, yüzde bir iki fazlasını verin.

## Tronscan'da adım adım

1. [Tronscan](https://tronscan.org)'ı açın ve cüzdanınızı bağlayın. Site adresini elle yazın.
2. Hesabınızda Resources'u, Stake 2.0 kısmını açın ve enerjinizi bulun.
3. Başkalarına delege etmeyi seçin. Alıcının adresini ve miktarı girin.
4. **Kilit düğmesine bakın.** Açıksa süre dolana kadar enerjiyi geri alamazsınız; başka süre yazmazsanız 3 gün. Kendi cüzdanınıza veriyorsanız kapalı bırakın.
5. İmzalayın. Birkaç saniye içinde alıcı enerjiyi görür.

TronLink'te aynısı stake bölümündedir. İşlem yaklaşık 281 bant genişliği kullanır, normalde ücretsiz 600 bunu karşılar.

## Nasıl geri alınır

Aynı yerde Reclaim'e (ya da Undelegate'e) basın ve alıcıyı seçin. Bir ayrıntı var: **alıcı enerjiyi az önce kullandıysa size boş döner** ve siz kullanmışsınız gibi 24 saatte yenilenir.

Delegasyon kendiliğinden bitmez. Kilit dolduğunda da siz geri alana kadar sürer. Unutursanız alıcı enerjinizi kullanmaya devam eder.

## Başkasına delege etmeden önce

- **TRX'inize dokunamaz.** Delege etmek ne imza ne de yetki verir.
- **Kilit bitene kadar enerjinizi elinde tutabilir.** Kilidi yalnızca karşılığında ödeme alıyorsanız kullanın.
- Enerjiyi geri almadan **o kısmı stake'ten çıkaramazsınız**; [14 gün](/tr/learn/unstake-trx/) ondan sonra başlar.
- **“Önce enerjiyi ver, sonra öderim”** bir yabancının isteğidir. Ödemeyi talep edecek bir yolunuz yoktur.
- “Enerji almak için” **imza ya da yetki** isteniyorsa durun: alıcının hiçbir şey yapması gerekmez.

## Vermek mi, kazanmak mı

Kendi ikinci cüzdanınıza delege etmek onun ücretlerinden tasarruf ettirir. Hiç kullanmadığınız enerji ise **kiraya verilebilir**: alıcılar pazarlar üzerinden öder, pazarların payından sonra stake üzerinden yılda yaklaşık %8,7 kalır
([ne kadar kazandırır](/tr/learn/how-much-does-tron-energy-rental-pay/), [elle nasıl yapılır](/tr/learn/how-to-rent-out-tron-energy/)). [TRON Staking](/tr/tron-staking/) kiraya vermeyi, geri almayı ve oy vermeyi sizin yerinize, ücretsiz ve TRX'inizi taşıyamayan bir yetkiyle yapar.

Bir cüzdana enerji yalnızca bugün gerekiyorsa, stake etmektense [o adrese satın almak](/tr/buy-tron-energy/) daha kolaydır.

*Nasıl ölçtük: TRX başına enerji ve ağın sınırları 24 Aralık 2026'da zincirden okundu. İşlem boyutu, 22–24 Aralık bloklarındaki 17.047 delegasyonun medyanıdır. Kurallar TRON'un delegasyon belgelerindendir.*
