---
title: "Cara mendapatkan TRX untuk biaya, dan betapa sedikit yang Anda butuhkan"
description: "Beberapa TRX cukup untuk mengirim USDT TRC20. Dari mana mendapatkannya, berapa biaya penarikan TRX di exchange, dan kapan Anda tidak butuh TRX sama sekali."
updated: 2026-12-24
publish: 2027-02-25
tags: ["fees", "basics"]
section: send
order: 10
figure:
  title: "TRX untuk satu transfer USDT"
  lines:
    - { l: "dengan energi sewaan", r: "sekitar 3 TRX", tone: "ok" }
    - { l: "tanpa energi", r: "7 TRX", tone: "bad" }
    - { l: "ke alamat tanpa USDT", r: "13,4 TRX", tone: "bad" }
    - { l: "menarik TRX dari exchange", r: "biaya 1–3 TRX, min 0,8–20" }
    - { l: "tanpa TRX sama sekali", r: "energi dibayar dari wallet lain", tone: "accent" }
---

**Jawaban singkat:** untuk satu transfer USDT Anda butuh **sekitar 3 TRX** jika menyewa energi dulu, atau 7 TRX jika membakar begitu saja (13,4 jika penerima tidak punya USDT). Cara yang biasa adalah membeli TRX di exchange dan menariknya ke wallet Anda lewat
**jaringan TRON**. Jika ada orang lain yang bisa membayar, Anda mungkin tidak butuh TRX sama sekali.

## Pertama, berapa yang Anda butuhkan

| yang Anda lakukan | siapkan di wallet |
| --- | --- |
| satu transfer USDT, energi disewa seharga 2,5 TRX | 3 TRX |
| satu transfer USDT tanpa energi | 7 TRX |
| sama, penerima tidak punya USDT | 14 TRX |
| transfer TRX | 0 dalam jatah gratis harian, selebihnya 0,3 TRX |
| sepuluh transfer USDT dengan energi sewaan | sekitar 30 TRX |

Jangan membeli 100 TRX "untuk berjaga-jaga" demi satu transfer. Rinciannya: [berapa TRX untuk mengirim USDT](/id/learn/how-much-trx-to-send-usdt/).

## Lima cara mendapatkan TRX

**1. Tarik dari exchange.** Cara paling umum. Beli TRX dengan jumlah terkecil, pilih Withdraw (Tarik), jaringan **TRON (TRC20)**, dan tempel alamat `T` Anda. Pada Desember 2026 biayanya:

| exchange | biaya untuk TRX | penarikan terkecil |
| --- | --- | --- |
| Poloniex | 1 TRX | 10 TRX |
| KuCoin | 1,2 TRX atau lebih | 5 TRX |
| HTX | 1,5 TRX | 0,8 TRX |
| LBank, WhiteBIT | 1,5 TRX | 5 TRX |
| Bitget | 1,5 TRX | 17,5 TRX |
| Binance | 2 TRX | 20 TRX |
| XT | 3 TRX | 11 TRX |

**Perhatikan jaringannya.** Binance juga menawarkan TRX lewat BNB Smart Chain dan Ethereum, dan itu lebih murah. TRX itu adalah token di jaringan lain. Ia tidak bisa membayar apa pun di TRON.

**2. Minta kepada orang yang membayar Anda.** Orang yang mengirimi Anda USDT bisa menambahkan 3–5 TRX. Jika alamat Anda baru, itu sekaligus mengaktifkannya, dan aktivasinya memakan 1,1 TRX dari mereka.

**3. Kirim dari wallet Anda yang lain**, atau minta teman. Transfer TRX ke alamat aktif memakai jatah gratis harian atau 0,27 TRX.

**4. Beli TRX di dalam wallet** dengan kartu. Langsung jadi, tetapi penyedianya punya minimum, sering puluhan dolar, dan biaya beberapa persen. Boleh jika Anda memang ingin TRX, mahal untuk satu transfer.

**5. Tukar sedikit USDT menjadi TRX.** Di exchange ini mudah. Di dalam wallet TRON, swap sendiri adalah panggilan kontrak dan butuh energi lebih banyak daripada transfer, jadi dengan nol TRX tidak akan berhasil.

## Mungkin Anda tidak butuh TRX

Transfer butuh energi dan bandwidth, bukan TRX itu sendiri. Jika alamat Anda pernah menerima TRX, orang lain bisa [membayar energi untuknya dari wallet lain](/id/buy-tron-energy/): 2,49 TRX untuk satu transfer. Wallet Anda lalu mengirim tanpa membakar apa pun.
Ketiga pilihannya ada di [cara mengirim USDT tanpa TRX](/id/learn/send-usdt-without-trx/).

Jika Anda tidak pernah ingin memegang TRX, [GasFree](/id/learn/gasfree-tronlink-fee/) mengambil biaya 1,5 USDT-nya dari USDT itu sendiri.

## Dua jebakan

- **"TRX gratis" dan "bagi-bagi TRX".** Situs yang meminta frasa pemulihan, sambungan wallet, atau pembayaran "aktivasi" kecil tidak memberi apa pun.
- **Wallet berisi USDT yang frasa pemulihannya dibagikan orang asing**, lalu meminta Anda menambahkan TRX untuk biaya. USDT-nya tidak bisa dipindahkan, dan TRX Anda hilang dalam hitungan detik
  ([cara kerja penipuan itu](/id/learn/tron-multisig-scam/)).

*Cara kami mengukur: biaya penarikan dari data publik exchange sendiri pada 24 Desember 2026; biayanya berubah tanpa pemberitahuan. Jumlah burn adalah 64.285 dan 130.285 energi dengan 100 SUN, plus 0,345 TRX untuk bandwidth, dibulatkan ke atas.*
