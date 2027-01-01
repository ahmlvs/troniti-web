---
title: "Biaya kirim USDT TRC20 di Trust Wallet: mengapa 6 atau 13 TRX, dan cara menguranginya"
description: "Mengirim USDT TRC20 dari Trust Wallet membakar 6,43 TRX, atau 13,03 jika penerima tak punya USDT. Apa fungsi sewa energi Tronify dan cara membayar lebih murah."
updated: 2026-12-24
publish: 2026-12-28
tags: ["fees", "energy"]
section: send
order: 5
figure:
  title: "USDT TRC20 dari Trust Wallet"
  lines:
    - { l: "penerima punya USDT", r: "6,43 TRX", tone: "bad" }
    - { l: "penerima tidak punya USDT", r: "13,03 TRX", tone: "bad" }
    - { l: "sewa energi bawaan Trust Wallet (Tronify)", r: "hemat sampai 40%" }
    - { l: "energi sudah ada di wallet", r: "0 TRX", tone: "ok" }
    - { l: "sewa di troniti sebelum mengirim", r: "2,5 TRX", tone: "accent" }
---

**Jawaban singkat:** biaya ini bukan ditentukan Trust Wallet, melainkan jaringan TRON. Tanpa energi di alamat
Anda, satu transfer USDT membakar **6,43 TRX** jika penerima sudah memegang USDT dan **13,03 TRX** jika tidak.
Tambahkan 0,345 TRX jika hari ini Anda sudah mengirim sesuatu. Jika ada energi di alamat Anda, jaringan memakainya
lebih dulu dan tidak membakar apa pun untuk bagian itu.

## Arti biaya yang tampil di layar

| biaya yang Anda lihat | mengapa |
| --- | --- |
| sekitar 6,4 TRX | penerima punya USDT; wallet Anda tidak punya energi |
| sekitar 6,8 TRX | sama, dan bandwidth gratis hari ini sudah habis |
| sekitar 13 TRX | saldo USDT penerima saat ini nol |
| sekitar 3–4 TRX, atau jumlah dalam USDT | Trust Wallet sedang menyewakan energi untuk Anda |
| 0, atau 0,345 TRX | wallet Anda sudah punya cukup energi |

Jumlah yang Anda kirim tidak mengubah apa pun: 5 USDT dan 50.000 USDT butuh energi yang sama. Yang membuat biaya
berlipat dua adalah saldo penerima. Menulis saldo USDT pertama ke dalam kontrak memakan 130.285 energi, bukan
64.285 ([bagaimana biaya ini terbentuk](/id/learn/usdt-trc20-transfer-fee/)).

## Trust Wallet bisa menyewa energi sendiri

Sejak 31 Oktober 2025 Trust Wallet bekerja sama dengan Tronify, sebuah penyedia energi. Jika menyewa lebih murah
daripada membakar, aplikasi melakukannya langsung di layar Kirim biasa, memilih pembayaran dengan TRX atau USDT, dan
menampilkan totalnya sebelum Anda mengonfirmasi. Trust Wallet menyebut hematnya
[sampai 40%](https://trustwallet.com/blog/announcements/smarter-tron-transfers). Untuk transfer 6,43 TRX, itu
sekitar 3,9 TRX.

Itu pilihan bawaan yang wajar: tidak ada yang perlu diatur. Tetapi bukan harga terendah. Bulan ini penyedia
termurah meminta rata-rata sekitar 1,5 TRX untuk energi yang sama
([harga sekarang](/id/tron-energy-price/)).

**"Renting energy with Tronify has failed" (sewa energi lewat Tronify gagal).** Kali ini aplikasi tidak bisa
mendapatkan energinya. USDT Anda tidak berpindah. Anda bisa mengirim dengan biaya jaringan biasa jika TRX Anda cukup
(6,43 atau 13,03, plus 0,35), mencoba lagi nanti, atau mengisi energi wallet sendiri seperti di bawah ini.

## Cara membayar lebih murah: energi dulu, baru Kirim

1. **Lihat penerimanya** di [Tronscan](https://tronscan.org). Ada USDT di sana: Anda butuh 65.000 energi. Nol:
   131.000.
2. **Sewa energi dari alamat Trust Wallet yang sama.** Di [Sewa Energi TRON](/id/rent-tron-energy/) kirim 2,5 TRX
   untuk 65.500 energi, atau 5 TRX untuk 131.000. Energinya tiba di wallet yang membayar, dalam sekitar 15 detik,
   dan bertahan satu jam. Tanpa akun dan tanpa menghubungkan wallet.
3. **Buka layar Kirim lagi** agar aplikasi menghitung ulang biayanya, dan periksa sebelum mengonfirmasi.
4. Kirim USDT dalam jam itu.

Sisakan sekitar 0,5 TRX lagi: pembayaran untuk energi memakai sebagian bandwidth gratis harian Anda, jadi transfer
USDT-nya akan membakar 0,345 TRX. Seluruh transfer lalu berbiaya sekitar 2,85 TRX, bukan 6,43.

## Tidak ada TRX sama sekali di Trust Wallet

Anda tetap bisa mengirim. Energi bisa dibeli **untuk** alamat Anda dan dibayar dari wallet lain mana pun: di
[Beli Energi TRON](/id/buy-tron-energy/) masukkan alamat Trust Wallet Anda sebagai penerima. Jika alamat itu belum
pernah menerima TRX, alamatnya harus diaktifkan dulu
([ketiga cara mengirim USDT tanpa TRX](/id/learn/send-usdt-without-trx/)).

## Sebelum Anda mengonfirmasi

- **Jaringannya TRON.** Alamatnya diawali `T`, dan tokennya bertanda TRC20. USDT di BNB Smart Chain atau Ethereum
  adalah token lain dengan biaya lain.
- **Alamatnya disalin dari penerima**, bukan dari riwayat transaksi Anda: penipu menaruh alamat yang mirip di sana
  ([cara mengecek alamat](/id/learn/usdt-trc20-address/)).
- **Energi atau TRX-nya cukup.** Transfer yang kekurangan akan gagal, dan energi serta TRX yang dipakainya hilang
  ([berapa biaya transfer yang gagal](/id/learn/tron-out-of-energy-error/)).

*Sumber: energi per transfer dan harga burn dibaca dari jaringan (24 Desember 2026: 100 SUN per unit energi). Fitur
Tronify sesuai penjelasan Trust Wallet, halaman yang diperbarui 19 Agustus 2026. Harga penyedia adalah pembacaan
kami per jam selama empat minggu terakhir.*
