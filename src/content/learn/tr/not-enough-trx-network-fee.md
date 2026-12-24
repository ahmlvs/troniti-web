---
title: "“Ağ ücretini karşılamak için yeterli TRX yok”: ne yapmalı"
description: "Cüzdanınızda USDT var ama ağ ücreti için TRX yetersiz diyor. Kaç TRX eksik, ücret neden USDT ile ödenemez ve göndermenin dört yolu."
updated: 2026-12-24
publish: 2027-01-14
tags: ["errors", "fees"]
section: send
order: 7
figure:
  title: "“Ağ ücreti için yeterli TRX yok”"
  lines:
    - { l: "USDT gitti mi?", r: "hayır, hiçbir şey gönderilmedi", tone: "ok" }
    - { l: "gereken TRX", r: "6,8 ya da 13,4", tone: "bad" }
    - { l: "enerji kiralamak", r: "yaklaşık 3 TRX", tone: "accent" }
    - { l: "enerjiyi başka cüzdandan ödemek", r: "sizinkinde 0 TRX", tone: "ok" }
---

**Ne anlama geliyor:** USDT'niz güvende, hiçbir şey gönderilmedi. Cüzdan TRON ağının ücretini hesapladı, TRX'inizin
bundan az olduğunu gördü ve durdu. Zaten USDT tutan bir adrese göndermek için cüzdanda **6,8 TRX**, tutmayan bir adrese
göndermek için **13,4 TRX** gerekir. Cüzdanda enerji varsa **yaklaşık 3 TRX** ile, hatta hiç TRX olmadan da
gönderebilirsiniz.

Ücret yalnızca TRX ile ödenir. Ne kadar USDT'niz olursa olsun ağ onu USDT'den düşmez.

## Durumunuzu bulun

| elinizde ne var | en hızlı çıkış |
| --- | --- |
| biraz TRX, ama 6,8'den az | enerji kiralamak: 2,5 TRX, artı bant genişliği için 0,35 |
| burada TRX yok, ama başka bir cüzdanda ya da bir arkadaşta var | bu adres için enerji alıp oradan ödemek |
| hiçbir yerde TRX yok, borsada bakiye var | borsadan bu adrese birkaç TRX çekmek |
| isteyecek kimse yok ve yine USDT alacaksınız | GasFree: ücret USDT olarak alınır |

### 1. Yaklaşık 3 TRX'iniz var

[TRON enerjisi kirala](/tr/rent-tron-energy/) sayfasında bu cüzdandan 2,5 TRX gönderin. Yaklaşık 15 saniyede 65.500 enerji
gelir; USDT tutan bir adrese bir transfere yeter. Sonra gönderme ekranını yeniden açın. Alıcıda USDT yoksa 131.000
enerji gerekir, o da 5 TRX'tir.

### 2. Bu cüzdanda TRX yok

Enerji, etkinleştirilmiş herhangi bir adres için alınıp başka herhangi bir adresten ödenebilir:
[TRON enerjisi satın al](/tr/buy-tron-energy/) sayfasında alıcı olarak kendi adresinizi yazın. Enerji ve günlük ücretsiz
bant genişliğiyle transfer 0 TRX ister.

### 3. TRX yükleyin

En basit ve en pahalı yol: alıcıda USDT varsa 7 TRX, yoksa 14 TRX
([nereden bulunur](/tr/learn/how-to-get-trx-for-fees/)).

### 4. GasFree

TronLink ve bazı başka cüzdanlar ücreti USDT olarak alabilir. Yalnızca ayrı bir GasFree adresinde duran USDT için
çalışır; yani şu anda baktığınız USDT'yi kurtarmaz ([ne tutar](/tr/learn/gasfree-tronlink-fee/)).

## “Ama TRX'im var”

Bu mesaj çoğu zaman biraz TRX'i olan cüzdanlarda da çıkar. Olağan nedenler:

- **Alıcının USDT bakiyesi sıfırdır.** Ücret 6,43 değil 13,03 TRX'tir. Adrese [Tronscan](https://tronscan.org)'de bakın.
- **TRX'iniz stake edilmiştir.** O TRX sizindir ama ücret oradan alınmaz. Enerji için stake edilmişse her gün enerji
  verir ve işe yarar; bant genişliği için stake edilmişse USDT'de yardımı olmaz.
- **Cüzdan pay bırakıyordur.** Bazıları ücretten belirgin biçimde fazlasını ister. Binance'in ABD yardım sayfası,
  [13,5 ya da 26,7 TRX daha](https://support.binance.us/en/articles/18573176-sending-usdt-on-tron-trx-fees-minimums-and-the-reserve)
  isteyen bir cüzdanı anlatıyor. Bu rakamlar 29 Ağustos 2025'ten önceki enerji fiyatına uyar: o zaman 210 SUN'dı, şimdi
  100. Ağ 6,43 ya da 13,03 yakar, ama cüzdan istediğinden azıyla başlatmaz. Adreste enerji olması genellikle istediği
  tutarı düşürür.
- **TRX başka bir adreste ya da başka bir ağdadır.** Bir uygulamada birden fazla TRON adresi olabilir. TRX, USDT'nin
  durduğu adreste olmalıdır.
- **TRX'in kendisini gönderiyorsunuzdur.** Tutar ve ücret birlikte bakiyeye sığmalıdır.

## Cüzdan gönderdiyse ve transfer başarısız olduysa

Bu başka bir durumdur. Transfer başladı, TRX yarıda bitti ve yakılan geri gelmez. 22–24 Aralık 2026 tarihli 19.699 USDT
transferlik örneğimizde bu 24 kez oldu ([maliyeti ve çözümü](/tr/learn/tron-out-of-energy-error/)).

## Cüzdanın “kilidini açmak” için kimseye ödeme yapmayın

Ücretin eksik olması bir engelleme değildir. Bir “destek görevlisi” USDT'nizi çözmek için TRX göndermenizi ya da yardım
etmek için kurtarma ifadenizi istiyorsa bu bir dolandırıcılıktır. İçinde USDT olan ve “sadece biraz TRX'e ihtiyacı olan”
sohbetlerde paylaşılan cüzdanlar da öyledir ([bu tuzak nasıl işler](/tr/learn/tron-multisig-scam/)).

*Rakamlar: transfer başına enerji ve yakma fiyatları ağın kendi değerleridir, 24 Aralık 2026'da okundu.*
