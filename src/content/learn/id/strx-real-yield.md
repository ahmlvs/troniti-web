---
title: "Hasil nyata sTRX pada 2026: berapa yang benar-benar didapat dari staked TRX JustLend"
description: "sTRX menghasilkan 4,3% per tahun selama 7, 30, dan 180 hari terakhir, dan 5,1% setahun penuh. Dibaca dari nilai tukar tokennya sendiri, 24 Desember 2026."
updated: 2026-12-24
publish: 2027-01-07
tags: ["staking", "markets"]
section: earn
order: 8
figure:
  title: "sTRX di JustLend, 24 Desember 2026"
  lines:
    - { l: "1 sTRX", r: "1,3307 TRX" }
    - { l: "30 hari terakhir, laju tahunan", r: "4,4%", tone: "ok" }
    - { l: "180 hari terakhir", r: "4,3%", tone: "ok" }
    - { l: "365 hari terakhir", r: "5,1%" }
    - { l: "voting sendiri", r: "sampai 3,3%" }
    - { l: "unstake", r: "14 hari" }
---

**Jawaban singkat:** sTRX menghasilkan sekitar **4,3% per tahun** sejak pertengahan 2026. Selama setahun penuh terakhir hasilnya **5,1%**, karena
paruh pertama tahun itu membayar lebih. Angka ini tidak kami ambil dari iklan: asalnya dari nilai tukar sTRX sendiri di jaringan, dan Anda bisa
mengeceknya dalam dua menit.

## Cara membaca hasil sTRX tanpa memercayai siapa pun

sTRX adalah TRX yang di-stake melalui JustLend. Anda memasukkan TRX dan mendapat sTRX; jumlah sTRX Anda tidak pernah berubah, tetapi setiap sTRX
bernilai sedikit lebih banyak TRX setiap hari. Jadi hasilnya adalah seberapa besar nilai tukarnya naik.

Pada 24 Desember 2026 satu sTRX bernilai **1,330750 TRX**. Inilah nilainya dulu, diambil dari deposit nyata pada hari-hari itu:

| hari ke belakang | nilai 1 sTRX | naik sejak itu | laju tahunan |
| --- | --- | --- | --- |
| 8 | 1,329497 TRX | 0,09% | **4,3%** |
| 31 | 1,325911 TRX | 0,36% | **4,4%** |
| 92 | 1,317065 TRX | 1,04% | **4,2%** |
| 181 | 1,303091 TRX | 2,12% | **4,3%** |
| 271 | 1,285749 TRX | 3,50% | **4,7%** |
| 366 | 1,265716 TRX | 5,14% | **5,1%** |

Laju tahunannya sudah termasuk efek majemuk, karena sTRX melipatgandakan hasilnya sendiri. Masukkan 10.000 TRX setahun lalu, dan sekarang Anda bisa
mengambil 10.514.

Paruh pertama tahun itu berjalan di sekitar 5,9%, paruh kedua 4,3%. Sejak Juni lajunya hampir tidak bergerak.

## Mengapa angka di situs web bisa berbeda

Hasil yang ditampilkan di sebuah halaman bisa berupa rata-rata periode panjang, dan masa lalu membayar lebih daripada sekarang. Pada 14 Agustus 2026
halaman JustLend menampilkan 6,17%; nilai tukar selama tujuh hari sebelumnya naik dengan laju 4,09% per tahun. Saat membandingkan penawaran, tanyakan
periode apa yang dicakup angkanya, atau hitung sendiri.

**Untuk mengeceknya:** buka kontrak sTRX di [Tronscan](https://tronscan.org), baca `exchangeRate`, catat, dan baca lagi seminggu kemudian. Kenaikan ÷
hari × 365 kira-kira adalah laju tahunannya.

## Dari mana hasilnya

- **Reward voting.** Pool men-stake sekitar 9,9 miliar TRX dan memberi suara dengannya. Jaringan membayar jumlah TRX yang tetap per hari kepada semua
  pemilih, jadi makin banyak TRX di-stake, makin sedikit bagian masing-masing. Karena itulah hasilnya turun perlahan.
- **Sewa energi.** Pool menyewakan energi. Pada 24 Desember 1,45 miliar TRX dari stake-nya didelegasikan kepada penyewa, naik dari 0,61 miliar pada
  Agustus. Itu 29% dari energi yang bisa disewakan pool
  ([berapa biaya menyewa di sana](/id/learn/justlend-energy-rental/)).

## sTRX atau staking sendiri?

| | per tahun | pekerjaan | TRX Anda |
| --- | --- | --- | --- |
| voting sendiri | sampai 3,3% | klaim dan voting ulang dengan tangan | di wallet Anda |
| sTRX | sekitar 4,3% | tidak ada | di kontrak JustLend, Anda memegang sTRX |
| staking + menyewakan energi | sekitar 12% | harian, atau dikerjakan layanan | di wallet Anda |

**Kelebihan sTRX:** tidak ada yang perlu dikerjakan, reward berlipat majemuk, bisa mulai dengan jumlah kecil, dan sTRX bisa dipakai sebagai jaminan di
JustLend.

**Yang perlu dipertimbangkan:** TRX Anda berada di smart contract, jadi Anda menanggung risiko kontrak itu. Keluarnya butuh 14 hari dari jaringan, atau
Anda menjual sTRX di exchange seketika dengan harga berapa pun yang dibayar hari itu.

**Baris ketiga** adalah TRX yang sama bekerja dua kali: ia memberi suara, dan energi yang dihasilkannya disewakan kepada pengirim USDT. Itulah yang kami
kerjakan di [Staking TRON](/id/tron-staking/), tanpa TRX meninggalkan wallet Anda. Ini paling cocok untuk kepemilikan besar, dan penghasilan sewanya
bergerak bersama pasar ([dari mana 12% itu](/id/learn/how-much-does-tron-energy-rental-pay/)).

*Cara kami mengukur: `exchangeRate()` dari kontrak sTRX pada 24 Desember 2026; nilai tukar lampau adalah TRX masuk ÷ sTRX keluar pada empat deposit
terbesar dari 50 deposit terakhir sebelum setiap tanggal. Voting: super representative terpilih terbaik di tabel harian kami. Hasil masa lalu tidak
menjanjikan hasil masa depan.*
