---
title: "Berapa TRX untuk mengirim USDT: 100, 1.000, atau 50.000 USDT"
description: "Anda butuh 6,8 TRX untuk mengirim USDT TRC20 berapa pun ke wallet yang berisi USDT, dan 13,4 TRX ke yang kosong. Dicek pada 19.661 transfer nyata."
updated: 2026-12-24
publish: 2026-12-31
tags: ["fees", "basics"]
section: send
order: 6
figure:
  title: "TRX yang disiapkan untuk satu transfer USDT"
  lines:
    - { l: "penerima punya USDT", r: "6,8 TRX" }
    - { l: "penerima tidak punya USDT", r: "13,4 TRX" }
    - { l: "100 USDT atau 50.000 USDT", r: "sama saja", tone: "ok" }
    - { l: "dengan energi sewaan", r: "sekitar 3 TRX", tone: "accent" }
---

**Jawaban singkat:** siapkan **7 TRX** di wallet untuk mengirim USDT TRC20 ke alamat yang sudah berisi USDT, dan
**14 TRX** ke alamat yang tidak berisi USDT. Jumlah USDT-nya tidak berpengaruh: biaya 100, 1.000, dan 50.000 USDT
sama saja. Dengan energi sewaan, sekitar **3 TRX** sudah cukup.

## Angka persisnya

| penerima | energi | dibakar untuk energi | + bandwidth | siapkan di wallet |
| --- | --- | --- | --- | --- |
| punya USDT, berapa pun | 64.285 | 6,43 TRX | 0,345 TRX | **6,8 TRX** |
| nol USDT | 130.285 | 13,03 TRX | 0,345 TRX | **13,4 TRX** |

Bagian bandwidth hanya dibakar jika Anda sudah mengirim sesuatu dalam sehari terakhir: setiap akun mendapat 600
bandwidth gratis per hari, dan satu transfer USDT memakai 345.

Tambahkan **1 TRX** jika transfernya membawa catatan (memo) atau wallet-nya butuh lebih dari satu tanda tangan.

## Apakah mengirim 1.000 USDT lebih mahal daripada 100?

Tidak. Kami membaca setiap transfer USDT di 240 blok antara 22 dan 24 Desember 2026, 19.661 yang berhasil, lalu
mengelompokkannya menurut jumlah:

| jumlah yang dikirim | transfer | energi ke wallet dengan USDT | energi ke wallet tanpa USDT |
| --- | --- | --- | --- |
| 1–10 USDT | 1.432 | 64.285 | 130.285 |
| 10–100 USDT | 4.432 | 64.285 | 130.285 |
| 100–1.000 USDT | 6.400 | 64.285 | 130.285 |
| 1.000–10.000 USDT | 4.650 | 64.285 | 130.285 |
| 10.000–100.000 USDT | 1.335 | 64.285 | 130.285 |
| lebih dari 100.000 USDT | 300 | 64.285 | 130.285 |

Setiap transfer memakai salah satu dari dua angka itu. Biayanya adalah untuk menjalankan kontrak, dan kontraknya
mengerjakan hal yang sama untuk jumlah berapa pun. Karena itu satu transfer besar jauh lebih murah daripada
beberapa transfer kecil.

## Cara mengetahui penerima Anda termasuk yang mana

Tempel alamatnya di [Tronscan](https://tronscan.org) dan lihat saldo USDT-nya.

- **Ada USDT**, walau hanya 0,01: angka yang lebih rendah.
- **Nol USDT**: angka yang lebih tinggi. Ini termasuk alamat yang dulu berisi USDT lalu mengirim semuanya, dan
  sebagian besar alamat deposit exchange, yang dikosongkan exchange setelah setiap deposit.

Dalam sampel kami, satu dari lima transfer (20%) menuju saldo nol. Jika tidak bisa mengecek, siapkan 14 TRX.

## Mengapa wallet meminta lebih dari yang dibakar

Wallet menampilkan perkiraan dan sering menambahkan cadangan, jadi bisa saja meminta 10, 15, bahkan 30 TRX.
Beberapa halaman bantuan masih menyebut 13,5 dan 27 TRX. Angka itu benar sampai 29 Agustus 2025, saat TRON
memangkas harga energi dari 210 menjadi 100 SUN. Yang benar-benar dibakar sekarang ada di tabel di atas. Sisa
TRX Anda tetap di wallet.

Tetapi jangan mengirim dengan TRX kurang dari tabel. Transfer yang kehabisan di tengah jalan akan gagal, dan TRX
yang sudah dibakar tidak kembali ([apa yang terjadi kemudian](/id/learn/tron-out-of-energy-error/)).

## Cara agar butuh TRX lebih sedikit

**Sewa energi untuk transfer ini.** Kirim 2,5 TRX dari wallet yang sama di
[Sewa Energi TRON](/id/rent-tron-energy/), dan 65.500 energi tiba dalam sekitar 15 detik. Untuk penerima tanpa
USDT, kirim 5 TRX untuk 131.000. Sisakan sekitar 0,35 TRX untuk bandwidth. Totalnya sekitar 2,85 TRX, bukan 6,43,
atau 5,35, bukan 13,03. Di penyedia lain harganya bergerak sepanjang hari
([bandingkan](/id/tron-energy-price/)).

**Mengirim setiap hari?** Pertimbangkan [men-stake TRX untuk energi](/id/learn/tron-energy-per-trx-staked/): satu
transfer sehari butuh sekitar 6.600 TRX yang di-stake, dan TRX-nya kembali saat Anda melakukan unstake.

**Tidak punya TRX sama sekali?** Ada [tiga cara mengirim USDT tanpa TRX](/id/learn/send-usdt-without-trx/).

*Cara kami mengukur: setiap panggilan `transfer` ke kontrak USDT di 240 blok mainnet, satu dari setiap 240 blok
pada 22 sampai 24 Desember 2026, beserta bukti transaksinya. Harga burn adalah parameter jaringan saat ini: 100 SUN
per energi, 1.000 SUN per byte bandwidth.*
