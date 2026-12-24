---
title: "USDT TRC-20 transferi Tronscan'da nasıl kontrol edilir, neden gelmedi"
description: "TXID'yi Tronscan'a yapıştırıp dört alana bakın: sonuç, onaylar, alıcı ve token. Her durum ne anlama gelir ve USDT neden görünmeyebilir."
updated: 2026-12-24
publish: 2027-01-21
tags: ["basics", "errors"]
section: safety
order: 1
figure:
  title: "Tronscan'da bir USDT transferini okumak"
  lines:
    - { l: "sonuç SUCCESS + Confirmed", r: "USDT ulaştı", tone: "ok" }
    - { l: "başarılı, henüz onaysız", r: "bir dakika bekleyin" }
    - { l: "sonuç FAILED", r: "hiçbir şey taşınmadı", tone: "bad" }
    - { l: "böyle bir TXID yok", r: "hiç gönderilmedi", tone: "bad" }
    - { l: "mutlaka bakılacaklar", r: "alıcı ve token", tone: "accent" }
---

**Kısa cevap:** cüzdanınızdan ya da borsadan işlem hash'ini (TXID) kopyalayın, [Tronscan](https://tronscan.org) aramasına yapıştırın
ve sonuca bakın. **Başarılı ve onaylı** ise USDT alıcının adresindedir ve bunu kimse geri alamaz. **Failed** ise USDT hiç
hareket etmemiştir. Hiçbir şey bulunmuyorsa transfer henüz gönderilmemiştir.

## TXID nerede bulunur

64 harf ve rakamdan oluşan bir dizidir. Cüzdanda, geçmişte transferi açın: adı TXID, Hash ya da İşlem Kimliği'dir ve yanında çoğu
zaman Tronscan bağlantısı olur. Borsada çekim geçmişine bakın; TXID ancak borsa transferi gerçekten gönderdikten sonra görünür.

TXID yok mu? Bunun yerine **adresi** arayın, sizinkini ya da alıcınınkini, ve token transferleri listesini açın.

## Bakılacak dört şey

1. **Sonuç.** Success: sözleşme işini yaptı. Failed: yapmadı; nedeni yanında yazar, çoğu zaman `OUT_OF_ENERGY`.
2. **Onaylar.** Transfer saniyeler içinde bir bloğa girer ve 27 blok üreticisinden 19'u onun üzerine blok kurduğunda kesinleşir.
   24 Aralık 2026'da süreyi ölçtük: **54 ila 57 saniye**.
3. **Alıcının adresi.** Yalnızca uçlarını değil, tamamını size verilenle karşılaştırın. Bir USDT transferinde işlemin “kime” alanı
   USDT sözleşmesinin kendisidir, `TR7NHq…jLj6t`; gerçek alıcı aşağıdaki token transferi satırındadır.
4. **Token ve tutar.** Token, `TR7NHqjeKQxGTCi8q8ZY4pL8otSzgjLj6t` sözleşmeli Tether USD olmalıdır. Herkes bir token oluşturup
   adına USDT diyebilir.

## Hangi görüntü ne demek

| gördüğünüz | anlamı | ne yapmalı |
| --- | --- | --- |
| başarılı, onaylı | USDT o adreste | hiçbir şey, transfer tamam |
| başarılı, onaysız | bir blokta ama henüz kesin değil | bir dakika bekleyin |
| Failed, `OUT_OF_ENERGY` | enerji ya da TRX yetmedi | [enerji alın](/tr/learn/tron-out-of-energy-error/) ve yeniden gönderin |
| Failed, `REVERT` | sözleşme reddetti | bakiyeyi kontrol edin; adres [dondurulmuş](/tr/learn/usdt-blacklist-check-frozen-address/) olabilir |
| hiçbir şey bulunamadı | transfer gönderilmedi | TXID'yi ve ağı kontrol edin ya da borsayı bekleyin |

Başarısızlık nadirdir: 22–24 Aralık 2026 bloklarında okuduğumuz 19.699 USDT transferinden 38'i başarısız oldu, yaklaşık 500'de bir.

## Tronscan başarılı diyor ama USDT yok

O hâlde transfer yapılmıştır, soru nereye bakılacağıdır.

- **Borsa hemen hesaba geçirmez.** Birden birkaç düzineye kadar onay bekler ve ilk yatırmayı kontrol için tutabilir. 30 dakika verin,
  sonra TXID ile desteğe yazın.
- **Tutar borsanın en az yatırma sınırının altındadır.** Küçük yatırmalar hiç hesaba geçmeyebilir.
- **Cüzdan tokenı göstermiyordur.** USDT adrestedir ama uygulama gizler. Token listesine USDT (TRC20) ekleyin. Tronscan bakiyeyi
  gösteriyorsa para oradadır.
- **Yanlış ağ seçilmiştir.** `0x` ile başlayan bir adres Tronscan'da hiç olmaz: Etherscan ya da BscScan'da arayın
  ([ne geri alınabilir](/tr/learn/usdt-sent-to-wrong-address-or-network/)).
- **Benzer bir adrese gitmiştir.** Size verilenle karakter karakter karşılaştırın.

## Size var olmayan bir transfer gösteriliyorsa

Ekran görüntüsü hiçbir şey kanıtlamaz. TXID'yi isteyin ve Tronscan'ın adresini elle yazarak kendiniz açın: sahte gezginler de var.
Yukarıdaki dört alana, en çok da alıcının sizin adresiniz olduğuna ve transferin onaylandığına bakın. O zamana kadar malı da nakdi de
vermeyin.

*Nasıl ölçtük: kesinleşme, en yeni blok ile geri döndürülemez en yeni blok arasındaki farktır; 24 Aralık 2026'da 12 kez okundu.
Başarısızlıklar: 22–24 Aralık'taki 240 blokta 24 `OUT_OF_ENERGY` ve 14 `REVERT`.*
