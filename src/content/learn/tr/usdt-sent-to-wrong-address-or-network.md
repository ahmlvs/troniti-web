---
title: "USDT yanlış adrese ya da ağa mı gitti? Ne geri alınabilir"
description: "TRON'da transfer iptal edilemez ama USDT her zaman kaybolmaz. Altı durum: yanlış ağ, kendi adresiniz, borsa, yabancı biri, token sözleşmesi."
updated: 2026-12-24
publish: 2027-03-08
tags: ["errors", "safety"]
section: safety
order: 4
figure:
  title: "USDT yanlış yere gitti"
  lines:
    - { l: "kendi adresiniz, başka ağ", r: "genellikle geri alınır", tone: "ok" }
    - { l: "borsa, yanlış ağ ya da token", r: "çoğu zaman, ücretle" }
    - { l: "yabancının adresi", r: "yalnızca o iade ederse", tone: "bad" }
    - { l: "USDT sözleşmesinin kendisi", r: "neredeyse hiç", tone: "bad" }
    - { l: "“kurtarma servisleri”", r: "asla peşin ödemeyin", tone: "accent" }
---

**Kısa cevap:** TRON'da bir transferi kimse iptal edemez, Tronscan da cüzdanınız da. Önemli olan, USDT'nin gittiği **adresin anahtarının kimde olduğudur**. Sizdeyse para oradadır, yalnızca başka ağdadır. Borsadaysa desteği çoğu zaman ücret karşılığı iade edebilir. Bir yabancıdaysa yalnızca o iade edebilir.

Önce transferi gezginde açın ve bakın: [başarılı mı](/tr/learn/check-usdt-trc20-transaction-tronscan/), hangi adrese, hangi ağda gitti. Başarısız transfer hiçbir şey taşımamıştır.

## Durum 1. Kendi cüzdanınız, yanlış ağ

*BNB Smart Chain ile çektiniz ama TRON'da bekliyordunuz.* Borsa bunun için `0x…` adresi isterdi, yani büyük olasılıkla kendi cüzdanınızdan birini yapıştırdınız. USDT oradadır: aynı cüzdanı açın, o ağa geçin ve USDT tokenını ekleyin. Taşımak için o ağın parasından biraz gerekir: BNB, ETH ya da başkası.

Ethereum, BNB Smart Chain, Polygon, Arbitrum ve benzeri ağlardaki `0x…` adreslerinin anahtarı tektir, hangisi olsa olur. `T…` adresi aynı kurtarma ifadesinden ama kendi yoluyla üretilir: USDT'yi gerçekten seçtiğiniz ağda arayın.

## Durum 2. Borsa adresi, yanlış ağ ya da token

Anahtar borsadadır, dolayısıyla onun kuralları ve fiyatı geçerlidir. Yardım merkezinde “yatırma hesaba geçmedi” ya da “kurtarma” diye arayın, TXID'yi hazır edin. Örneğin KuCoin'in tablosunda, desteklenen ağda listelenmeyen bir token için 80 USDT, desteklenmeyen ağ için 200–500 USDT yazar. Hiçbiri başarı sözü vermez.

Tutar bu ücretten küçükse uğraşmaya değmez.

## Durum 3. Alt sınırın altında yatırma

Bazı borsalar küçük yatırmaları alt sınıra ulaşana kadar biriktirir, bazıları hiç hesaba geçirmez. Daha fazla göndermeden kurallarını okuyun. Aralık 2026'da alt sınır KuCoin ve HTX'te 1, Binance ve Bitget'te 0,01 USDT'ydi.

## Durum 4. Bir yabancının adresi

USDT'yi yalnızca o adresin sahibi geri gönderebilir.

- Kim olduğunu biliyorsanız TXID ile yazın.
- Geçmişinizden aldığınız ve yalnızca doğrusuna benzeyen bir adresse, dolandırıcınındır
  ([bu numara nasıl işler](/tr/learn/usdt-trc20-address/)). TXID ile hızla polise gidin; aynısını Tether'e ve paranın sonra gittiği borsaya gönderin. Tether, genellikle polisin talebiyle USDT dondurabilir: yalnızca geçen ay TRON'da 419 adresi dondurdu.

Rastgele bir yazım hatası neredeyse imkânsızdır: TRON adresinde kontrol toplamı vardır, cüzdan yanlış yazılanı reddeder.

## Durum 5. USDT sözleşmesi ya da başka bir sözleşme

İnsanlar alıcının adresi yerine tokenın adresini, `TR7NHq…jLj6t`, kopyalıyor. 24 Aralık 2026'da orada 909.257 USDT vardı. O adresin anahtarı kimsede yok. Tether, geri almaya “bazı sınırlı durumlarda ve yalnızca kendi takdiriyle”, ücret karşılığı yardım edebileceğini yazıyor. Tutar büyükse tether.to üzerinden yazın. Küçükse
kayıp sayın.

## Durum 6. Hiç kullanılmamış bir adres

Bir sorun yok. USDT, etkinleştirilmemiş bir adrese de gelir. Adres sizinse [ona biraz TRX gönderin](/tr/learn/do-you-need-trx-to-receive-usdt/), çalışacaktır.

## “Kurtarma servislerine” dikkat

Böyle bir hatadan sonra “işlemi geri çevirmeyi” vaat edenler sizi hızla bulur: yorumlarda, sohbetlerde, özel mesajda. Yapamazlar. Peşin ödeme, kurtarma ifadeniz ya da imzanız peşindedirler. Parayı gerçekten geri verebilecekler yalnızca adresin sahibi, borsa ve nadiren Tether'dir.

## Bir daha olmaması için

1. Ağ ile adres uyuşsun: `T…` TRON'dur, `0x…` değildir.
2. Yapıştırdıktan sonra adresin tamamını karşılaştırın.
3. Yeni bir alıcıya [önce az gönderin](/tr/learn/withdraw-usdt-from-exchange-to-wallet/).

*Kaynaklar: KuCoin'in kurtarma ücretleri tablosu (16 Aralık 2025'te güncellendi) ve Tether'in ücret sayfası, 24 Aralık 2026'da okundu; en az yatırma tutarları borsaların açık verilerinden; sözleşmenin bakiyesi ve dondurma sayısı zincirden.*
