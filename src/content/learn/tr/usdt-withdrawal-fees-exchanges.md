---
title: "USDT TRC-20 çekim ücreti: Binance, Bybit, OKX, KuCoin ve diğerleri"
description: "USDT'yi TRC-20 ile çekmek büyük borsalarda 1–2 USDT tutar: Binance 2, Bybit 1,3 alır. Aynı USDT, BEP-20 ile 0,01'e çekilebilir. Aralık 2026 tablosu."
updated: 2026-12-24
publish: 2027-01-04
tags: ["fees", "markets"]
section: move
order: 1
figure:
  title: "TRC-20 ile USDT çekmek, Aralık 2026"
  lines:
    - { l: "Binance, OKX", r: "2 USDT", tone: "bad" }
    - { l: "KuCoin", r: "1,99 USDT", tone: "bad" }
    - { l: "Bitget, Gate", r: "1,5 USDT" }
    - { l: "Bybit", r: "1,3 USDT" }
    - { l: "MEXC, HTX", r: "1,2 USDT" }
    - { l: "WhiteBIT, XT", r: "1 USDT", tone: "ok" }
---

**Kısa cevap:** Aralık 2026'da büyük borsalar USDT'yi TRC-20 ile çekmek için **1 ila 2 USDT** alıyor. Ücret
sabittir: 20 USDT için de 20.000 USDT için de aynıdır. Çoğu borsada TRC-20 artık en ucuz değil, **en pahalı**
ağlardan biri.

## Borsalara göre ücretler

| borsa | TRC-20 | TRC-20'de en az çekim | ERC-20 | BEP-20 | Solana | TON |
| --- | --- | --- | --- | --- | --- | --- |
| Binance | **2** | 5 | 0,4 | 0,01 | 0,7 | 0,3 |
| OKX* | **2** | 10 | 0,14 | — | 0,2 | 0,017 |
| KuCoin | **1,99** | 4 | 5,5 | 1 | 1,5 | 0,5 |
| Bitget | **1,5** | 5 | 1 | 0,01 | 0,5 | 0,15 |
| Gate* | **1,5** | 10 | 1 | 0,5 | 0,5 | 0,3 |
| LBank | **1,5** | 5 | 1 | 0,2 | 0,5 | 1 |
| Bybit* | **1,3** | 2,6 | 0,8 | 0,15 | 0,5 | 0,15 |
| MEXC* | **1,2** | 2 | 0,15 | 0,01 | 0,19 | — |
| HTX | **1,2** | 1 | 0,3 | 0,01 | 0,3 | 0,3 |
| Poloniex | **1,2** | 0,01 | 0,34 | 0,4 | 0,88 | — |
| WhiteBIT | **1** | 5 | 0,66 | 1 | 0,5 | 0,15 |
| XT | **1** | 10 | 1 | 0,5 | 1 | 1 |

Hepsi USDT olarak. Yıldızsız borsaları 24 Aralık 2026'da kendi herkese açık arayüzlerinden biz okuduk. OKX,
Bybit, MEXC ve Gate ücretlerini farklı gösteriyor; o satırlar
[Kevin Wu'nun karşılaştırmasından](https://kevin-wu.org/en/usdt-withdrawal-fees-en/) alındı ve 1–3 Aralık'ta
borsaların sayfalarıyla karşılaştırıldı. Kendi okumalarımızla kıyaslayabildiğimiz her yerde TRC-20 ücreti aynı
çıktı.

**Ücretler haber verilmeden değişir.** Binance 3 Kasım'da TRC-20 için 4 USDT alıyordu, bir ay sonra 2 USDT.
Geçerli olan, çekim ekranındaki rakamdır.

## TRC-20 ile çekmek neden eskisi kadar ucuz değil

TRON'da bir USDT transferi 64.285 enerji ister, alıcıda USDT yoksa 130.285. Borsa bunun için TRX stake etmek,
enerji kiralamak ya da TRX yakmak zorundadır. Sonra herkes için tek bir fiyat belirler ve yukarı yuvarlar.

Bu arada diğer ağlar ucuzladı: 2026 Noel'inden önceki haftada Ethereum'un kendisinde bir USDT transferi
yaklaşık 0,11 dolardı ([her ağı ölçtük](/tr/learn/cheapest-network-to-send-usdt/)).

## Çekim yaparken bunun anlamı

- **Ağı ücret değil, alıcı belirler.** Size `T` ile başlayan bir adres verildiyse bu TRC-20'dir ve yalnızca
  TRC-20 olur. Başka bir ağdan gönderilen USDT oraya ulaşmaz
  ([olduysa ne yapmalı](/tr/learn/usdt-sent-to-wrong-address-or-network/)).
- **Kendi cüzdanınıza mı çekiyorsunuz?** O zaman siz seçersiniz. Cüzdanınız destekliyorsa ve o USDT'ye TRON'da
  ihtiyacınız olmayacaksa 0,01–0,3 USDT'ye BEP-20 ya da TON uygundur.
- **Beş kez değil, bir kez çekin.** Ücret sabittir: 50 USDT'de 2 USDT %4 eder, 1.000 USDT'de %0,2.
- **Boş alıcı için fazladan ödemezsiniz.** Borsa, adreste USDT olsa da olmasa da aynı ücreti alır. Kendi
  cüzdanınızdan aynı transfer iki kat TRX yakardı.
- **En az tutara bakın.** Alt sınır 10 USDT ise daha küçük bir kalan TRC-20 ile hiç çekilemez.

## Çekimden sonra: ikinci ücret

İnsanların gözden kaçırdığı kısım budur. Borsa, cüzdanınıza **gelen** transferi ödedi. O USDT'yi başka yere
göndermek için cüzdanınız öder: USDT tutan bir adrese 6,43 TRX, tutmayana 13,03 TRX
([ücret nasıl işler](/tr/learn/usdt-trc20-transfer-fee/)).

Bu yüzden borsadayken aynı cüzdana birkaç TRX de çekin. Bu adresi etkinleştirir ve ödeyecek bir şey bırakır.
[Kiralık enerjiyle](/tr/rent-tron-energy/) bir transfer 6,43 yerine 2,5 TRX tutar ve cüzdanda yaklaşık 3 TRX yeter.

*Nasıl kontrol ettik: 24 Aralık 2026 tarihli ücretler ve alt sınırlar Binance, KuCoin, Bitget, HTX, LBank,
Poloniex, WhiteBIT ve XT'nin herkese açık arayüzlerinden. Yıldızlı satırlar: 1–3 Aralık 2026 tarihli bir üçüncü
taraf karşılaştırması.*
