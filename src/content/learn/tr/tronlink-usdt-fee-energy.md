---
title: "TronLink USDT gönderme ücreti: kaç TRX gerekir, nasıl daha az ödenir"
description: "TronLink kendisi ücret almaz: enerji yoksa USDT transferi 6,43 ya da 13,03 TRX yakar. Onay ekranı nasıl okunur ve daha ucuza nasıl gönderilir."
updated: 2026-12-24
publish: 2027-01-28
tags: ["fees", "energy"]
section: send
order: 8
figure:
  title: "TronLink'ten USDT göndermek"
  lines:
    - { l: "TronLink'in kendi ücreti", r: "0", tone: "ok" }
    - { l: "enerji yok, alıcıda USDT var", r: "6,43 TRX", tone: "bad" }
    - { l: "enerji yok, alıcıda USDT yok", r: "13,03 TRX", tone: "bad" }
    - { l: "ücretsiz bant genişliği bitti", r: "+0,345 TRX" }
    - { l: "cüzdanda enerji var", r: "0 TRX", tone: "ok" }
    - { l: "göndermeden önce troniti", r: "2,5 TRX", tone: "accent" }
---

**Kısa cevap:** Transfer için TronLink değil, TRON ağı ücret alır. Alıcıda USDT varsa transfer **6,43 TRX**, yoksa **13,03 TRX** yakar.
Cüzdanınızda enerji varsa ağ önce onu kullanır ve hiç TRX yakmaz. Yani TronLink'te daha az ödemenin yolu, enerjinin Gönder'e basmadan
**önce** orada olmasıdır.

## TronLink'te enerji ve bant genişliği

TronLink bakiyenizin yanında iki kaynak gösterir.

- **Enerji**, USDT sözleşmesinin çalışmasını öder: USDT'si olan alıcı için 64.285, olmayan için 130.285. Yeni bir cüzdanda sıfırdır.
  TRX stake ederek ya da kiralayarak elde edilir.
- **Bant genişliği**, işlemin boyutunu öder; USDT transferi için 345. Etkinleştirilmiş her cüzdan günde 600 birimi ücretsiz alır, bu
  bir transfere yeter.

Eksik kalan kısım TRX'inizden yakılır: enerji birimi başına 100 SUN, bant genişliği birimi başına 1.000 SUN. 6,43 ve 0,345 buradan gelir.

## İmzalamadan önce onay ekranını okuyun

| TronLink ne gösteriyor | anlamı |
| --- | --- |
| yaklaşık 6,4 TRX | enerji yok; alıcıda USDT var |
| yaklaşık 13 TRX | enerji yok; alıcıda şu anda USDT yok |
| kaynaklar ve 0 TRX | enerjiniz ve bant genişliğiniz yetiyor |
| 0,345 TRX | enerji yetiyor, bugünkü ücretsiz bant genişliği bitmiş |
| TRX ya da enerji yetersiz uyarısı | durun: [başarısız transfer de para yakar](/tr/learn/tron-out-of-energy-error/) |

Bu, o anın tahminidir. Alıcı, transferiniz ulaşmadan son USDT'sini harcarsa iki kat enerji gerekir.

## TronLink'ten USDT nasıl daha ucuza gönderilir

1. **Alıcıya bakın.** Adresi [Tronscan](https://tronscan.org)'da açın. Biraz bile USDT varsa 65.000 enerji yeter. Sıfırsa 131.000 gerekir.
2. **Enerjiyi aynı cüzdandan kiralayın.** [TRON enerjisi kiralama](/tr/rent-tron-energy/) sayfasında 65.500 enerji için 2,5 TRX ya da
   131.000 için 5 TRX gönderin. Yaklaşık 15 saniyede gelir ve bir saat kalır.
3. **TronLink'te enerjiye bakın.** Sayı değişene kadar bekleyin.
4. **USDT'yi gönderin.** Onay ekranında artık 6,43 TRX yerine kaynaklar görünmelidir.

Bant genişliği için cüzdanda yaklaşık 0,5 TRX bırakın. Toplam, 6,43 yerine yaklaşık 2,85 TRX ya da 13,03 yerine 5,35 TRX eder.

TRX'i olmayan bir cüzdandan mı gönderiyorsunuz? [TRON enerjisi satın alma](/tr/buy-tron-energy/) sayfasına TronLink ile girin, alıcı olarak o
cüzdanı yazın ve başka bir cüzdandan ödeyin. Günde çok transfer mi var? [Stake ile kiralamayı](/tr/learn/tron-energy-per-trx-staked/)
karşılaştırın.

## TronLink'te GasFree

TronLink GasFree'yi de destekler: TRX gerekmez, ücret transfer başına 1,5 USDT'dir. Yalnızca ayrı bir GasFree adresinde duran USDT ile
çalışır. Alıcıda USDT varsa kiralık enerjinin yaklaşık iki katına, yoksa hemen hemen aynı fiyata gelir ([GasFree nasıl çalışır](/tr/learn/gasfree-tronlink-fee/)).

## Dikkat edilecek iki şey

- **İmza isteyen “bedava enerji” teklifleri.** Size enerji vermek için kimsenin imzanıza, izninize ya da kurtarma ifadenize ihtiyacı
  yoktur. Adres yeter. *Approve* ya da *yetki değişikliği* imzalama isteği, tokenlarınızı alma yoludur
  ([nasıl kontrol edilir](/tr/learn/revoke-tron-token-approval/)).
- **Sahte uygulamalar.** TronLink'i yalnızca tronlink.org'dan ya da oradaki uygulama mağazası bağlantısından kurun.

*Kaynaklar: transfer başına enerji, 22–24 Aralık 2026'daki 19.661 USDT transferi üzerinden sayıldı: %80'i 64.285, %20'si 130.285 kullandı.
Fiyatlar ağın geçerli parametreleridir. Kendi fiyatımız kiralama sayfasındadır.*
