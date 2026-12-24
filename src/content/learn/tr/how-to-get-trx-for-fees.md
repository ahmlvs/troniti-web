---
title: "Ücretler için TRX nasıl bulunur ve aslında ne kadar az gerekir"
description: "USDT TRC-20 göndermek için birkaç TRX yeter. Nereden bulunur, borsalar TRX çekiminden ne alır ve hiç TRX gerekmediği durum."
updated: 2026-12-24
publish: 2027-02-25
tags: ["fees", "basics"]
section: send
order: 10
figure:
  title: "bir USDT transferi için TRX"
  lines:
    - { l: "kiralık enerjiyle", r: "yaklaşık 3 TRX", tone: "ok" }
    - { l: "enerji olmadan", r: "7 TRX", tone: "bad" }
    - { l: "USDT'si olmayan adrese", r: "13,4 TRX", tone: "bad" }
    - { l: "borsadan TRX çekmek", r: "1–3 TRX ücret, en az 0,8–20" }
    - { l: "hiç TRX yok", r: "başka cüzdandan ödenen enerji", tone: "accent" }
---

**Kısa cevap:** bir USDT transferi için önce enerji kiralarsanız **yaklaşık 3 TRX**, doğrudan yakarsanız 7 TRX gerekir (alıcıda USDT yoksa 13,4). Alışılmış yol, borsadan TRX alıp cüzdanınıza **TRON ağı** üzerinden çekmektir. Başkası ödeyebiliyorsa
hiç TRX gerekmeyebilir.

## Önce ne kadar gerektiği

| ne yapıyorsunuz | cüzdanda tutun |
| --- | --- |
| bir USDT transferi, 2,5 TRX'e kiralık enerjiyle | 3 TRX |
| enerji olmadan bir USDT transferi | 7 TRX |
| aynısı, alıcıda USDT yok | 14 TRX |
| TRX transferi | günlük ücretsiz hak içinde 0, yoksa 0,3 TRX |
| kiralık enerjiyle on USDT transferi | yaklaşık 30 TRX |

Tek bir transfer için “ne olur ne olmaz” diye 100 TRX almayın. Ayrıntı: [USDT göndermek için kaç TRX gerekir](/tr/learn/how-much-trx-to-send-usdt/).

## TRX bulmanın beş yolu

**1. Borsadan çekmek.** En yaygın yol. En küçük tutarda TRX alın, Çek'i seçin, ağ olarak **TRON (TRC20)** deyin ve `T` ile başlayan adresinizi yapıştırın. Aralık 2026'da şu kadar tutuyordu:

| borsa | TRX çekim ücreti | en az çekim |
| --- | --- | --- |
| Poloniex | 1 TRX | 10 TRX |
| KuCoin | en az 1,2 TRX | 5 TRX |
| HTX | 1,5 TRX | 0,8 TRX |
| LBank, WhiteBIT | 1,5 TRX | 5 TRX |
| Bitget | 1,5 TRX | 17,5 TRX |
| Binance | 2 TRX | 20 TRX |
| XT | 3 TRX | 11 TRX |

**Ağa dikkat edin.** Binance, TRX'i BNB Smart Chain ve Ethereum üzerinden de sunar ve daha ucuzdur. O TRX başka ağdaki bir tokendır, TRON'da hiçbir şeyin ücretini ödemez.

**2. Size ödeme yapandan istemek.** USDT gönderen kişi 3–5 TRX de ekleyebilir. Adresiniz yeniyse bu onu etkinleştirir de; etkinleştirme gönderene 1,1 TRX'e mal olur.

**3. Kendi başka cüzdanınızdan göndermek** ya da bir arkadaştan istemek. Etkin bir adrese TRX transferi günlük ücretsiz hakka sığar ya da 0,27 TRX tutar.

**4. Cüzdanın içinde kartla TRX almak.** Hemen olur ama sağlayıcıların çoğu zaman onlarca dolarlık bir alt sınırı ve yüzde birkaç ücreti vardır. TRX'i zaten istiyorsanız iyi, tek transfer için pahalıdır.

**5. Biraz USDT'yi TRX'e çevirmek.** Borsada kolaydır. TRON cüzdanının içinde ise takas da bir sözleşme çağrısıdır ve transferden fazla enerji ister; sıfır TRX ile geçmez.

## Belki TRX'e ihtiyacınız yok

Transferin ihtiyacı TRX değil, enerji ve bant genişliğidir. Adresiniz daha önce bir kez TRX aldıysa biri
[enerjisini başka bir cüzdandan ödeyebilir](/tr/buy-tron-energy/): bir transfer için 2,49 TRX. Cüzdanınız o zaman hiçbir şey yakmadan gönderir. Üç seçeneğin hepsi
[TRX olmadan USDT nasıl gönderilir](/tr/learn/send-usdt-without-trx/) yazısında.

Hiç TRX tutmak istemiyorsanız [GasFree](/tr/learn/gasfree-tronlink-fee/) 1,5 USDT ücretini USDT'nin kendisinden alır.

## İki tuzak

- **“Bedava TRX” ve “TRX çekilişi”.** Kurtarma ifadenizi, cüzdan bağlantısı ya da küçük bir “etkinleştirme” ödemesi isteyen site hiçbir şey vermez.
- **Yabancı birinin kurtarma ifadesini paylaştığı, içinde USDT olan cüzdan** ve ücret için TRX eklemenizi istemesi. USDT taşınamaz, TRX'iniz saniyeler içinde gider
  ([bu dolandırıcılık nasıl işler](/tr/learn/tron-multisig-scam/)).

*Nasıl ölçtük: çekim ücretleri borsaların 24 Aralık 2026'daki kendi açık verilerinden; haber verilmeden değişir. Yakılan tutar, 100 SUN'dan 64.285 ve 130.285 enerji artı bant genişliği için 0,345 TRX, yukarı yuvarlanmış.*
