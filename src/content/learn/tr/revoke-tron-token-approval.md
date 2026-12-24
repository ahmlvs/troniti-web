---
title: "TRON'da USDT izni nasıl iptal edilir, tokenlarınızı kim alabilir"
description: "İzin (approve), bir sözleşmenin cüzdanınızdan bazen sınırsız USDT çekmesini sağlar. Tronscan'da izinleri görme, iptal etme ve maliyeti: 3,38 TRX."
updated: 2026-12-24
publish: 2027-04-01
tags: ["security", "safety"]
section: safety
order: 7
figure:
  title: "TRON'da token izinleri"
  lines:
    - { l: "izin neyi sağlar", r: "USDT'nizi sonra, sormadan almayı", tone: "bad" }
    - { l: "sınırsız olanlar", r: "örneğimizde 42'de 13", tone: "bad" }
    - { l: "iptal = 0 yapmak", r: "33.764 enerji, 3,38 TRX", tone: "ok" }
    - { l: "normal transfere gerekir mi", r: "hayır", tone: "ok" }
    - { l: "olmuş hırsızlığı geri alır mı", r: "hayır", tone: "accent" }
---

**Kısa cevap:** adresinizi [Tronscan](https://tronscan.org)'da açın, **izinler** (Approval) listesini bulun, tanımadıklarınızı ve artık kullanmadıklarınızı sıfırlayın. Her biri küçük bir işlemdir: 33.764 enerji, enerjiniz yoksa yaklaşık 3,38 TRX. USDT'niz rızanız olmadan çoktan alındıysa önce kalanı yeni bir cüzdana taşıyın, sonra iptal
edin.

## İzin nedir

Başka bir adresin cüzdanınızdan token almasına verdiğiniz onaydır. Bir kez imzalarsınız; ondan sonra imzaladığınız sınıra kadar tokenı **size sormadan** alabilir. Sözleşme üzerinde çalışan borsalar (SunSwap ve diğerleri) buna ihtiyaç duyar. Sıradan transferler duymaz.

Tehlike iki kelimede: **sınırsız** ve **unutulmuş**. Okuduğumuz bloklarda 42 iznin 13'ünde hiç sınır yoktu ve yalnızca ikisi iptaldi. İki yıl önce imzalanmış sınırsız bir izin bugün de çalışır, yarın alacağınız USDT için de.

Dolandırıcıya izin imzalarsanız kurtarma ifadenize ihtiyacı kalmaz. Genellikle “USDT'nizi kontrol etmek için cüzdanı bağlayın”, “airdrop'u alın” ya da “enerji alın” sözlerinin arkasına gizlenir.

## Nasıl kontrol edilir

1. Adresinizi [Tronscan](https://tronscan.org)'da açın. Site adresini elle yazın: “izinleri iptal et” diyen çok taklit var.
2. Hesapta token bölümünü açın ve **Approval**'ı bulun.
3. Her satırda üç şeye bakın: **kim** alabilir, **hangi token**, **ne kadar**. Önce “sınırsız” olanlar ve adı olmayan adresler gitmeli.

Bakmak için cüzdan bağlamak gerekmez, yalnızca bir şeyi değiştirmek için gerekir.

## Nasıl iptal edilir

1. Tronscan'da cüzdanı bağlayın.
2. İznin yanındaki Revoke'a basın (ya da miktarı 0 yapın).
3. **Onay ekranına bakın:** işlem `approve`, sözleşme USDT (`TR7NHqjeKQxGTCi8q8ZY4pL8otSzgjLj6t`), miktar **0**. Başka bir sayı varsa reddedin.
4. İmzalayın, bir dakika bekleyin, listeyi yenileyin.

| | enerji | enerjisiz yanan |
| --- | --- | --- |
| ilk izin | 99.764 | 9,98 TRX |
| değiştirmek ya da iptal etmek | 33.764 | 3,38 TRX |

Bugünün ücretsiz 600'ü bittiyse bant genişliği için 0,345 TRX daha. Birkaç tane iptal edecekseniz [önce enerji kiralayın](/tr/rent-tron-energy/): 65.500 birine ve ikincinin çoğuna, 131.000 üçüne yeter.

## USDT şimdiden kayboluyorsa

1. **Nasıl çıktığına bakın.** Tronscan'da giden transferi açın. İşlemi **başka bir adres** imzaladıysa izin kullanılmıştır. **Sizin adresiniz** imzaladıysa birinde kurtarma ifadeniz vardır ve iptal işe yaramaz.
2. **Önce kalanı taşıyın**, yeni kurtarma ifadeli bir cüzdana. Hırsızın programı izin listesinden hızlıdır.
3. Adresi kullanmaya devam etmek istiyorsanız **sonra iptal edin**.
4. Polis, Tether ve paranın gittiği borsa için **TXID'leri saklayın**
   ([ne geri alınabilir](/tr/learn/usdt-sent-to-wrong-address-or-network/)).

İptal hiçbir şeyi geri getirmez, yalnızca kapıyı kapatır.

## Daha az gereksin diye

- “Sınırsız” değil, **tam miktarı onaylayın**. Çoğu cüzdanda sayı değiştirilebilir.
- **Birikimi hiçbir siteye bağlanmayan bir adreste tutun**, takas için başka adres kullanın.
- **USDT, TRX ya da enerji almak için hiçbir şey imzalanmaz.** İstiyorlarsa bu hırsızlıktır.
- Listeye birkaç ayda bir bakın.
- Değiştirilmiş **hesap yetkisi** başka türden bir tuzaktır: [multisig dolandırıcılığı](/tr/learn/tron-multisig-scam/).

*Nasıl ölçtük: 22–24 Aralık 2026'daki 240 blokta 42 USDT izni: 37'si ilk izin, 99.764 enerji; dördü değişiklik, 33.764; biri enerji yetmediği için başarısız. Yakma fiyatı birim başına 100 SUN'dır.*
