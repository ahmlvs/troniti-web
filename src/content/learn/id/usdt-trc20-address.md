---
title: "Alamat USDT TRC20: bentuknya, di mana menemukan milik Anda, apa yang dicek"
description: "Alamat USDT TRC20 diawali T dan terdiri dari 34 karakter. Cara menemukan milik Anda, membedakannya dari jaringan lain, dan menghindari alamat yang mirip."
updated: 2026-12-24
publish: 2027-03-01
tags: ["safety", "basics"]
section: safety
order: 3
figure:
  title: "alamat USDT TRC20"
  lines:
    - { l: "karakter pertama", r: "T" }
    - { l: "panjang", r: "34 karakter" }
    - { l: "alamat yang sama untuk TRX dan TRC20 lain", r: "ya", tone: "ok" }
    - { l: "memo atau tag", r: "tidak perlu", tone: "ok" }
    - { l: "0x… alih-alih T…", r: "jaringan lain", tone: "bad" }
    - { l: "transfer kecil dari alamat mirip", r: "jangan salin dari riwayat", tone: "accent" }
---

**Jawaban singkat:** alamat USDT TRC20 adalah alamat TRON biasa. Alamatnya **diawali huruf besar T dan terdiri dari 34 karakter**, huruf dan angka. Satu alamat memuat TRX, USDT, dan semua token TRON lainnya milik Anda. Jika alamatnya diawali `0x`, `UQ`, `EQ`, atau
`bc1`, itu milik jaringan lain.

## Cara mengenalinya

| alamatnya diawali | jaringan | bisa dikirimi USDT TRC20 |
| --- | --- | --- |
| `T`, 34 karakter | TRON | ya |
| `0x`, 42 karakter | Ethereum, BNB Smart Chain, Polygon, dan lainnya | tidak |
| `UQ` atau `EQ` | TON | tidak |
| `1`, `3`, `bc1` | Bitcoin | tidak |
| 32–44 karakter, tanpa awalan tetap | Solana | tidak |

Huruf besar dan kecil berpengaruh. Karakter `0`, `O`, `I`, dan `l` tidak pernah dipakai dalam alamat TRON, karena mudah tertukar. Beberapa karakter terakhir adalah checksum, jadi jika Anda salah mengetik satu huruf, wallet akan menolak alamatnya, bukan mengirim uangnya ke
orang asing.

## Di mana menemukan milik Anda

- **Di wallet:** buka USDT dengan tanda TRC20 (atau TRON), tekan Terima (Receive). TronLink, Trust Wallet, dan Ledger menampilkan alamat `T…` yang sama untuk TRX.
- **Di exchange:** Deposit, USDT, jaringan TRC20. Ini alamat milik exchange untuk akun Anda. Periksa setiap kali, karena exchange kadang menggantinya.

Apakah perlu TRX untuk menerima? [Tidak](/id/learn/do-you-need-trx-to-receive-usdt/).

## Dua alamat yang bukan milik Anda

**Kontrak USDT**, `TR7NHqjeKQxGTCi8q8ZY4pL8otSzgjLj6t`. Ini alamat tokennya sendiri. Anda membutuhkannya untuk menambahkan token ke wallet atau memastikan USDT-nya asli. **Jangan pernah mengirim USDT ke sana.** Ada yang melakukannya: pada 24 Desember 2026 terdapat **909.257
USDT** di alamat kontrak itu sendiri, dan tidak ada yang punya kuncinya.

**Alamat mirip di riwayat Anda.** Penipu membuat alamat dengan karakter akhir yang sama dengan alamat yang Anda pakai, lalu mengirim transfer sangat kecil dari sana. Mereka berharap lain kali Anda menyalinnya dari riwayat.

Kami meneliti seberapa umum ini. Dari 28.856 transfer TRX di blok 22–24 Desember 2026, **65% di bawah 0,01 TRX**. Kami memilih 60 di antaranya secara acak, dan pada **27** di antaranya alamat pengirim berakhir dengan tiga karakter yang sama dengan pihak yang baru saja
bertransaksi dengan penerima, biasanya dalam dua menit dari transfer itu. Secara kebetulan, hal itu hanya terjadi sekali dalam sekitar 195.000.

## Periksa sebelum mengirim

1. **Ambil alamatnya dari penerima**, atau dari buku alamat Anda, jangan dari daftar transfer lama.
2. **Bandingkan seluruhnya, atau setidaknya enam pertama dan enam terakhir.** Alamat mirip cocok di akhir, dan sebagian juga cocok di awal.
3. **Bandingkan setelah menempel**, bukan sebelumnya: beberapa malware menukar alamat di clipboard.
4. **Kirim jumlah kecil dulu** jika nilainya penting, dan tanyakan apakah sudah masuk.
5. Untuk alamat orang asing, [cek apakah Tether membekukannya](/id/learn/usdt-blacklist-check-frozen-address/) dan
   [apa lagi yang bisa dilihat](/id/learn/check-usdt-wallet-address/).

Transfer di TRON tidak bisa ditarik kembali. Jika sudah terlanjur ke tempat yang salah, baca
[apa yang masih bisa dilakukan](/id/learn/usdt-sent-to-wrong-address-or-network/).

*Cara kami mengukur: saldo alamat kontrak USDT itu sendiri, 24 Desember 2026. Alamat mirip: semua transfer TRX di 240 blok pada 22–24 Desember; untuk 60 penerimaan acak di bawah 0,01 TRX kami membandingkan pengirimnya dengan pihak terakhir yang bertransaksi USDT dan TRX
dengan penerima.*
