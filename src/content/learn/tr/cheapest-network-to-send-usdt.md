---
title: "USDT göndermek için en ucuz ağ: TRC-20, ERC-20, BEP-20 ve TON"
description: "USDT transfer ücretlerini ölçtük: BNB Smart Chain ve Polygon bir sentten az, Ethereum yaklaşık 0,11 $, enerjisiz TRON 1,84 $. Hangi ağ seçilmeli, neden."
updated: 2026-12-24
publish: 2027-01-18
tags: ["fees", "basics"]
section: move
order: 2
figure:
  title: "kendi cüzdanınızdan bir USDT transferi"
  lines:
    - { l: "BNB Smart Chain, Polygon", r: "0,01 $'dan az", tone: "ok" }
    - { l: "Ethereum (ERC-20)", r: "yaklaşık 0,11 $", tone: "ok" }
    - { l: "TRON, en ucuz kiralık enerji", r: "yaklaşık 0,50 $" }
    - { l: "TRON, enerji yok", r: "1,84 $ ya da 3,74 $", tone: "bad" }
---

**Kısa cevap:** Aralık 2026'da USDT taşımanın en ucuz yeri **BNB Smart Chain ve Polygon**: transfer bir sentten az tutuyor. Yıllarca
pahalı olan **Ethereum** yaklaşık **0,11 dolar** tuttu. **TRON**, cüzdanınızda enerji yoksa **1,84 dolar**, boş bir adrese 3,74 dolar;
kiralık enerjiyle yaklaşık 0,50 dolardan başlar.

Biz TRON enerjisi satıyoruz, yani başka türlü yazmak işimize gelirdi. Ama bir kural her fiyattan önemlidir: **alıcının size verdiği
ağdan gönderin**. Alıcının alamayacağı daha ucuz bir ağ, size tutarın tamamına mal olabilir.

## Kendi cüzdanınızdan ücretler

| ağ | standart | bir USDT transferi | kaynağı |
| --- | --- | --- | --- |
| BNB Smart Chain | BEP-20 | 0,002 $ | 118 transfer, 24 Aralık |
| Polygon | — | 0,001 $ | 121 transfer, 24 Aralık |
| Ethereum | ERC-20 | **0,11 $** (0,02 ile 0,51 arası) | 7 günde 332 transfer |
| TRON, en ucuz sağlayıcıdan enerji | TRC-20 | yaklaşık 0,50 $ | 1,5 TRX, artı bant genişliği için 0,35 |
| TRON, hesap istemeyen yerden enerji | TRC-20 | yaklaşık 0,80 $ | 2,5 TRX, artı bant genişliği için 0,35 |
| TRON, enerji yok, alıcıda USDT var | TRC-20 | **1,84 $** | 6,43 TRX |
| TRON, enerji yok, alıcıda USDT yok | TRC-20 | **3,74 $** | 13,03 TRX |

O sırada TRX 0,287 dolar, ETH 1.543 dolardı. Ethereum'un ücreti yoğunluğa bağlıdır: yoğun bir günde aynı transfer, yıllarca olduğu
gibi, birkaç dolar tutabilir. TRON'un TRX cinsinden ücreti her saatte aynıdır ve yalnızca ağ oylayınca değişir.

## Borsadan çekerken ücretler

Borsa kendi fiyatını koyar ve bunun ağın fiyatıyla pek ilgisi yoktur.

| ağ | Binance | Bybit | OKX | KuCoin |
| --- | --- | --- | --- | --- |
| TRC-20 | 2 | 1,3 | 2 | 1,99 |
| ERC-20 | 0,4 | 0,8 | 0,14 | 5,5 |
| BEP-20 | 0,01 | 0,15 | — | 1 |
| Solana | 0,7 | 0,5 | 0,2 | 1,5 |
| TON | 0,3 | 0,15 | 0,017 | 0,5 |

USDT olarak, Aralık 2026. [12 borsanın tam tablosu](/tr/learn/usdt-withdrawal-fees-exchanges/).

## O zaman herkes neden hâlâ TRC-20 istiyor?

Çünkü herkeste o var. BDT, Asya, Latin Amerika ve Afrika'daki döviz büroları, dükkânlar, serbest çalışanlar ve P2P satıcıları
USDT'lerini TRON'da tutar ve ödeme, karşı tarafın cüzdanının olduğu yere varmalıdır. TRC-20 ile alıp TRC-20 ile ödüyorsanız başka
bir ağa geçip dönmek, kazandırdığından fazlasına mal olur.

Üstelik öngörülebilirdir: transfer yaklaşık bir dakikada onaylanır
([ne kadar sürer](/tr/learn/how-long-does-usdt-trc20-transfer-take/)) ve ücret sıçramaz.

## Nasıl seçmeli

1. **Alıcı bir ağ mı söyledi?** Onu kullanın. `T` ile başlayan adres TRON'dur; `0x` ile başlayan Ethereum, BNB Smart Chain ya da
   Polygon olabilir, hangisi olduğunu sorun.
2. **İki cüzdan da sizin mi, ya da alıcı için fark etmez mi?** BNB Smart Chain ya da Polygon. Ücret için orada birkaç sentlik BNB ya da
   POL gerekir.
3. **Uzun süre duracak büyük bir tutar mı?** Birçok kişi Ethereum'u tercih eder: orada USDT'yi Tether'in kendisi çıkarır. BNB Smart
   Chain'deki token, Binance'in elinde tuttuğu USDT karşılığında çıkardığı bir sürümdür.
4. **TRC-20 olmak zorunda mı?** O zaman ağı değil ücreti düşürün: göndermeden önce [enerji kiralayın](/tr/rent-tron-energy/), transfer
   6,43 yerine 2,5 TRX tutsun.

## Yapmamanız gerekenler

- **TRC-20 USDT'yi `0x` adresine ya da tersine göndermeyin.** Çoğu cüzdan izin vermez, ama yanlış ağın seçildiği bir borsa formu izin
  verebilir ([ne kurtarılabilir](/tr/learn/usdt-sent-to-wrong-address-or-network/)).
- **Tek bir ödeme için köprüyle ağ değiştirmeyin.** Köprü kendi ücretini alır ve ters gidebilecek bir şey daha ekler.
- **Borsadaki adlar sizi şaşırtmasın.** “TRX”, “Tron” ve “TRC20” tek bir ağdır; “BSC” ve “BEP20” başka bir ağ.

*Nasıl ölçtük: Ethereum (17–24 Aralık 2026), BNB Smart Chain ve Polygon'un (24 Aralık) herkese açık düğümlerinden okunan gerçek ve
başarılı USDT transferlerinin medyanı; TRON'un yakma fiyatı ağın parametresidir. Kiralık enerji: sağlayıcıların saatlik ölçümlerimiz.
Borsa ücretlerinin tarihleri tam tablodadır.*
