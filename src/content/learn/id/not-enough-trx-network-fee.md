---
title: "\"TRX tidak cukup untuk biaya jaringan\": apa yang harus dilakukan"
description: "Wallet Anda berisi USDT tapi TRX tidak cukup untuk biaya jaringan. Berapa TRX yang kurang, mengapa USDT tak bisa membayarnya, dan empat cara mengirim."
updated: 2026-12-24
publish: 2027-01-14
tags: ["errors", "fees"]
section: send
order: 7
figure:
  title: "\"TRX tidak cukup untuk biaya jaringan\""
  lines:
    - { l: "apakah USDT-nya hilang?", r: "tidak, tidak ada yang terkirim", tone: "ok" }
    - { l: "TRX yang dibutuhkan", r: "6,8, atau 13,4", tone: "bad" }
    - { l: "sewa energinya", r: "sekitar 3 TRX", tone: "accent" }
    - { l: "energi dibayar dari wallet lain", r: "0 TRX di wallet Anda", tone: "ok" }
---

**Artinya:** USDT Anda aman, tidak ada yang terkirim. Wallet menghitung biaya jaringan TRON, melihat TRX Anda kurang dari itu, lalu berhenti ("Not enough TRX
to cover the network fee"). Anda butuh **6,8 TRX** di wallet untuk mengirim USDT ke alamat yang sudah berisi USDT, atau **13,4 TRX** ke alamat tanpa USDT. Atau
Anda bisa mengirim dengan **sekitar 3 TRX**, bahkan tanpa TRX sama sekali, jika wallet-nya punya energi.

Biaya ini hanya bisa dibayar dengan TRX. Jaringan tidak mengambilnya dari USDT Anda, sebanyak apa pun yang Anda punya.

## Pilih keadaan Anda

| yang Anda punya | jalan keluar tercepat |
| --- | --- |
| ada TRX, tetapi kurang dari 6,8 | sewa energi: 2,5 TRX, plus 0,35 untuk bandwidth |
| tidak ada TRX di sini, tetapi ada di wallet lain atau di teman | beli energi untuk alamat ini dan bayar dari sana |
| tidak ada TRX di mana pun, ada USDT di exchange | tarik beberapa TRX dari exchange ke alamat ini |
| tidak ada yang bisa dimintai, dan Anda akan menerima USDT lagi | GasFree: biayanya diambil dalam USDT |

### 1. Anda punya sekitar 3 TRX

Kirim 2,5 TRX dari wallet ini di [Sewa Energi TRON](/id/rent-tron-energy/). Dalam sekitar 15 detik 65.500 energi tiba, cukup untuk satu transfer ke alamat yang
berisi USDT. Lalu buka layar Kirim lagi. Jika penerimanya tidak punya USDT, Anda butuh 131.000 energi, seharga 5 TRX.

### 2. Anda tidak punya TRX di wallet ini

Energi bisa dibeli untuk alamat aktif mana pun dan dibayar dari alamat lain: di [Beli Energi TRON](/id/buy-tron-energy/) masukkan alamat Anda sebagai penerima.
Dengan energi dan bandwidth gratis harian, transfernya butuh 0 TRX.

### 3. Isi TRX

Cara paling sederhana, sekaligus paling mahal: 7 TRX untuk penerima dengan USDT, 14 TRX untuk yang tanpa
([dari mana mendapatkannya](/id/learn/how-to-get-trx-for-fees/)).

### 4. GasFree

TronLink dan beberapa wallet lain bisa mengambil biayanya dalam USDT. Ini hanya berlaku untuk USDT yang berada di alamat GasFree terpisah, jadi tidak akan
membebaskan USDT yang sedang Anda lihat sekarang ([berapa biayanya](/id/learn/gasfree-tronlink-fee/)).

## "Tapi saya punya TRX"

Pesan ini sering muncul di wallet yang sebenarnya berisi TRX. Penyebab yang biasa:

- **Saldo USDT penerima nol.** Biayanya 13,03 TRX, bukan 6,43. Cek alamatnya di [Tronscan](https://tronscan.org).
- **TRX Anda sedang di-stake.** TRX yang di-stake milik Anda, tetapi biayanya tidak diambil dari sana. Di sisi lain, TRX yang di-stake untuk energi memberi energi
  setiap hari; jika di-stake untuk bandwidth, itu tidak membantu untuk USDT.
- **Wallet menahan cadangan.** Beberapa wallet meminta jauh lebih banyak dari biayanya. Halaman bantuan Binance US menjelaskan wallet yang meminta
  [13,5 atau 26,7 TRX lebih](https://support.binance.us/en/articles/18573176-sending-usdt-on-tron-trx-fees-minimums-and-the-reserve). Angka itu sesuai dengan harga
  energi sebelum 29 Agustus 2025, saat masih 210 SUN; sekarang 100. Jaringan akan membakar 6,43 atau 13,03, tetapi wallet tidak membiarkan Anda mulai dengan kurang
  dari yang dimintanya. Energi di alamat itu biasanya menurunkan permintaannya.
- **TRX-nya ada di alamat atau jaringan lain.** Aplikasi wallet bisa memuat beberapa alamat TRON. TRX-nya harus ada di alamat yang memegang USDT.
- **Anda sedang mengirim TRX sekaligus.** Jumlah yang dikirim dan biayanya bersama-sama harus muat dalam saldo.

## Jika wallet membiarkan Anda mengirim, lalu transfernya gagal

Itu kasus lain. Transfernya sudah dimulai, TRX-nya habis di tengah jalan, dan yang sudah dibakar hilang. Dalam sampel kami dari 19.699 transfer USDT pada 22–24
Desember 2026, ini terjadi pada 24 transfer ([berapa biayanya dan cara memperbaikinya](/id/learn/tron-out-of-energy-error/)).

## Jangan membayar siapa pun untuk "membuka kunci" wallet

Kurang biaya bukan berarti diblokir. Jika ada "petugas dukungan" yang meminta Anda mengirim TRX untuk mencairkan USDT, atau meminta frasa pemulihan untuk membantu,
itu penipuan. Sama halnya dengan wallet berisi USDT yang dibagikan di grup chat dan "hanya butuh sedikit TRX"
([cara kerja jebakannya](/id/learn/tron-multisig-scam/)).

*Angka: energi per transfer dan harga burn berasal dari jaringan sendiri, dibaca pada 24 Desember 2026.*
