---
title: "Biaya USDT di TronLink: berapa TRX yang terpakai dan cara menghematnya dengan energi"
description: "TronLink tidak menambah biaya sendiri: transfer USDT membakar 6,43 atau 13,03 TRX jika tanpa energi. Cara membaca layar konfirmasi dan mengirim lebih murah."
updated: 2026-12-24
publish: 2027-01-28
tags: ["fees", "energy"]
section: send
order: 8
figure:
  title: "mengirim USDT dari TronLink"
  lines:
    - { l: "biaya TronLink sendiri", r: "0", tone: "ok" }
    - { l: "tanpa energi, penerima punya USDT", r: "6,43 TRX", tone: "bad" }
    - { l: "tanpa energi, penerima tanpa USDT", r: "13,03 TRX", tone: "bad" }
    - { l: "bandwidth gratis habis", r: "+0,345 TRX" }
    - { l: "ada energi di wallet", r: "0 TRX", tone: "ok" }
    - { l: "sewa di troniti sebelum mengirim", r: "2,5 TRX", tone: "accent" }
---

**Jawaban singkat:** TronLink tidak memungut biaya transfer, yang memungut adalah jaringan TRON. Transfer USDT membakar **6,43 TRX** jika penerima memegang USDT dan **13,03 TRX** jika
tidak. Jika wallet Anda punya energi, jaringan memakainya lebih dulu dan tidak membakar apa pun. Jadi cara membayar lebih murah di TronLink adalah menyiapkan energinya **sebelum**
menekan Kirim.

## Energi dan bandwidth di TronLink

TronLink menampilkan dua sumber daya di dekat saldo Anda.

- **Energi** membayar jalannya kontrak USDT: 64.285 untuk penerima dengan USDT, 130.285 untuk yang tanpa. Wallet baru punya nol. Energi berasal dari men-stake TRX atau dari menyewa.
- **Bandwidth** membayar ukuran transaksinya, 345 untuk satu transfer USDT. Setiap wallet aktif mendapat 600 per hari secara gratis, cukup untuk satu.

Yang kurang dibakar dari TRX Anda: 100 SUN untuk satu unit energi, 1.000 SUN untuk satu unit bandwidth. Dari situlah 6,43 dan 0,345 berasal.

## Baca layar konfirmasi sebelum menandatangani

| yang ditampilkan TronLink | artinya |
| --- | --- |
| sekitar 6,4 TRX | tanpa energi; penerima punya USDT |
| sekitar 13 TRX | tanpa energi; penerima saat ini tidak punya USDT |
| sumber daya, dan 0 TRX | energi dan bandwidth Anda mencukupi |
| 0,345 TRX | energi cukup, bandwidth gratis hari ini sudah terpakai |
| peringatan TRX atau energi tidak cukup | berhenti: [transfer yang gagal tetap memakan biaya](/id/learn/tron-out-of-energy-error/) |

Angkanya adalah perkiraan untuk saat ini. Jika penerima menghabiskan USDT terakhirnya sebelum transfer Anda masuk, energi yang dibutuhkan menjadi dua kali lipat.

## Cara mengirim USDT dari TronLink dengan lebih murah

1. **Cek penerimanya.** Buka alamatnya di [Tronscan](https://tronscan.org). Ada USDT di sana: 65.000 energi cukup. Nol: Anda butuh 131.000.
2. **Sewa energi dari wallet yang sama ini.** Di [Sewa Energi TRON](/id/rent-tron-energy/) kirim 2,5 TRX untuk 65.500 energi atau 5 TRX untuk 131.000. Energinya tiba dalam sekitar 15
   detik dan bertahan satu jam.
3. **Lihat energinya di TronLink.** Tunggu sampai angkanya berubah.
4. **Kirim USDT-nya.** Layar konfirmasi sekarang seharusnya menampilkan sumber daya, bukan 6,43 TRX.

Sisakan sekitar 0,5 TRX di wallet untuk bandwidth. Totalnya sekitar 2,85 TRX, bukan 6,43, atau 5,35, bukan 13,03.

Mengirim dari wallet tanpa TRX? Masuk ke [Beli Energi TRON](/id/buy-tron-energy/) dengan TronLink, tetapkan wallet itu sebagai penerima, dan bayar dari wallet lain. Banyak transfer per
hari? Bandingkan [staking dan sewa](/id/learn/tron-energy-per-trx-staked/).

## GasFree di TronLink

TronLink juga mendukung GasFree: tidak butuh TRX, dan biayanya 1,5 USDT per transfer. Ini hanya berlaku untuk USDT yang disimpan di alamat GasFree terpisah. Untuk penerima yang memegang
USDT, biayanya sekitar dua kali energi sewaan; untuk yang tidak, kira-kira sama
([cara kerja GasFree](/id/learn/gasfree-tronlink-fee/)).

## Dua hal yang perlu diwaspadai

- **Tawaran "energi gratis" yang meminta Anda menandatangani.** Tidak ada yang butuh tanda tangan, izin, atau frasa pemulihan Anda untuk memberi energi. Alamatnya saja cukup. Permintaan
  menandatangani *approval* atau *permission update* adalah cara mengambil token Anda
  ([cara mengeceknya](/id/learn/revoke-tron-token-approval/)).
- **Aplikasi tiruan.** Pasang TronLink hanya dari tronlink.org atau tautan di sana menuju toko aplikasi Anda.

*Sumber: energi per transfer, dihitung dari 19.661 transfer USDT pada 22–24 Desember 2026: 80% memakai 64.285 dan 20% memakai 130.285. Harganya adalah parameter jaringan saat ini. Harga
kami sendiri ada di halaman Sewa.*
