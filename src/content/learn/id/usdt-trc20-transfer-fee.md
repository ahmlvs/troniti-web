---
title: "Biaya transfer USDT TRC20: berapa yang Anda bayar, dan cara membayar lebih murah"
description: "Transfer USDT di TRON membakar 6,43 TRX (13,03 jika penerima tak punya USDT) plus 0,345 untuk bandwidth. Diukur dari 14.408 transfer; empat cara lebih hemat."
updated: 2026-12-10
tags: ["fees", "energy"]
section: send
order: 1
figure:
  title: "satu transfer USDT, Desember 2026"
  lines:
    - { l: "penerima punya USDT", r: "64.285 energi" }
    - { l: "penerima tidak punya USDT", r: "130.285 energi" }
    - { l: "tanpa energi: dibakar", r: "6,43 / 13,03 TRX", tone: "bad" }
    - { l: "+ bandwidth, jika jatah gratis 600 habis", r: "0,345 TRX", tone: "bad" }
    - { l: "energi sewaan, minggu ini", r: "~1–2 TRX", tone: "ok" }
    - { l: "sewa di troniti, tanpa daftar", r: "2,5 TRX", tone: "accent" }
---

*Angka hari ini ada di [halaman harga energi TRON](/id/tron-energy-price/), diperbarui setiap jam. Artikel ini
menjelaskan dari mana angka itu berasal.*

Tidak ada "biaya USDT" yang tetap di TRON. Transfer adalah panggilan ke smart contract USDT, dan panggilan itu
memakai [dua sumber daya jaringan](/id/learn/tron-energy-vs-bandwidth/): **energi** untuk menjalankan kontrak dan
**bandwidth** untuk ukuran transaksi dalam byte. Jika wallet Anda memilikinya, transfernya tidak memakan TRX sama
sekali. Jika tidak, jaringan membakar TRX dari wallet Anda untuk menutup kekurangannya.

Jadi soal biaya sebenarnya adalah soal bagaimana Anda menutup dua sumber daya itu. Berikut biaya setiap pilihan,
diukur on-chain.

## Jawaban singkat

| | energi yang dibutuhkan | dibakar tanpa energi | dengan energi sewaan |
| --- | --- | --- | --- |
| ke alamat yang berisi USDT | 64.285 | **6,43 TRX** | ~1–2 TRX di penyedia termurah |
| ke alamat tanpa USDT | 130.285 | **13,03 TRX** | sekitar dua kalinya |
| bandwidth, setiap transfer | 345 | 0,345 TRX, jika jatah gratis 600 per hari habis | — |

Harga burn ditetapkan oleh tata kelola TRON: 100 SUN (0,0001 TRX) per unit energi sejak 29 Agustus 2025, dan
0,001 TRX per byte bandwidth. Kalikan, dan Anda mendapat 6,43 dan 13,03 TRX yang ditampilkan wallet sebagai biaya.

## Mengapa transfer yang sama bisa dua kali lebih mahal

Setiap transfer USDT ke alamat yang sudah berisi USDT butuh persis **64.285** energi. Transfer ke alamat yang saldo
USDT-nya nol butuh **130.285**: kontraknya membuat catatan saldo baru untuk alamat itu, dan menulis penyimpanan baru
lebih mahal daripada memperbarui yang sudah ada.

Yang sering salah dijelaskan: ini bukan soal alamat *baru*. Yang dihitung adalah saldo **pada saat transfer**. Kami
mengecek penerima dari 20 transfer 130.285 energi yang dipilih acak: **12 di antaranya pernah menerima USDT
sebelumnya.** Saldonya hanya sudah dikosongkan — wallet yang mengirim semuanya keluar, exchange yang menyapu alamat
deposit. Masing-masing membuat pengirimnya kembali membayar harga ganda.

Dalam sampel kami, **24% dari semua transfer USDT** menuju alamat dengan saldo nol. Jika Anda membayar orang atau
deposit ke exchange, siapkan 130.285 kecuali Anda tahu penerimanya memegang USDT saat ini — saldonya bisa dicek di
[Tronscan](https://tronscan.org).

## Bandwidth: 0,345 TRX yang satunya

Setiap transfer USDT berukuran sekitar 345 byte, jadi butuh 345 bandwidth. Setiap akun TRON mendapat 600 bandwidth
gratis per hari — cukup untuk **satu** transfer. Transfer kedua di hari yang sama tidak bisa memakai sisa 255:
jaringan membakar 0,345 TRX penuh.

Bandwidth pulih selama 24 jam, dan TRX yang di-stake bisa menambahnya. Dalam sampel kami, **41% dari transfer USDT**
membayar burn bandwidth 0,345 TRX.

Dua rincian lagi. Transfer yang ditandatangani lebih dari satu kunci (wallet multi-tanda tangan) atau membawa catatan
(memo) membayar **1 TRX lebih**, berapa pun energinya: 1,1% transfer dalam sampel kami demikian. Dan membayar untuk
energi juga memakai bandwidth. Pembayaran TRX memakan sekitar 265 dari 600 gratis Anda, jadi jika Anda menyewa energi
dan mengirim USDT dari wallet yang sama di hari yang sama, transfernya sendiri akan membakar 0,345 TRX untuk bandwidth.

## Siapa yang sebenarnya membakar

Kami membaca setiap transfer USDT di 200 blok yang tersebar pada 8–10 Desember 2026: **14.408 transfer**.

- **8,6%** tidak punya energi sama sekali dan membakar harga penuh: 6,43 atau 13,03 TRX.
- **9,9%** membakar setidaknya sebagian TRX untuk energi; median burn-nya 6,43 TRX.
- Sisanya — sekitar sembilan dari sepuluh — dibayar sepenuhnya dengan energi dari stake atau sewaan.

Satu dari sebelas transfer itu menumpuk. Dengan laju dalam sampel kami, para pengirim membakar sekitar **1,6 juta TRX
per hari** untuk transfer USDT yang bisa mereka tutup dengan energi.

## Empat cara membayar lebih murah

**1. Sewa energi untuk transfernya.** Penyedia energi mendelegasikan energi ke alamat Anda untuk waktu singkat —
biasanya satu jam — dengan sebagian kecil dari biaya burn. Minggu ini 65.000 energi termurah untuk satu jam berharga
antara 0,98 dan 2,08 TRX, biasanya sekitar 1,4 TRX; nilai tengah pasar sekitar 2,1.
[Halaman harga](/id/tron-energy-price/) menampilkan harga setiap penyedia, dicek per jam. Kebanyakan penyedia meminta
akun atau deposit.

Di [Sewa Energi TRON](/id/rent-tron-energy/) Anda mengirim 2,5 TRX dari wallet mana pun dan 65.500 energi tiba di
wallet itu dalam sekitar 15 detik — tanpa daftar. 5 TRX mendapat 131.000, cukup untuk transfer ke alamat tanpa USDT.
Untuk mengirim energi ke alamat lain, atau dalam jumlah persis, pakai [kalkulator energi](/id/buy-tron-energy/).

**2. Stake TRX untuk energi.** Di [Stake 2.0](/id/learn/tron-stake-2-0-explained/) setiap TRX yang di-stake memberi
sekitar 9,8 energi per hari saat ini. Satu transfer per hari ke pemegang USDT butuh sekitar 6.600 TRX di-stake; ke
alamat kosong, sekitar 13.400. Ini menguntungkan untuk volume besar yang stabil — dan stake-nya tetap
[mendapat reward voting](/id/tron-staking/).

**3. Bayar biayanya dengan USDT.** Beberapa wallet mendukung GasFree, yang mengambil biaya dalam USDT, bukan TRX:
1,5 USDT per transfer, dan 3 untuk yang pertama dari sebuah wallet, pada semua 400 transfer GasFree yang kami baca
pada 14 Desember. Anda tidak butuh TRX sama sekali, tetapi USDT-nya harus berada di alamat GasFree terpisah milik
wallet ([cara kerjanya, dan jebakannya](/id/learn/send-usdt-without-trx/)). Dengan harga saat ini, itu lebih murah
daripada membakar dan lebih mahal daripada menyewa energi.

**4. Kirim lebih sedikit, tetapi lebih besar.** Biayanya tidak bergantung pada jumlah: 10 USDT dan 100.000 USDT
memakan energi yang sama. Menggabungkan pembayaran memangkas biaya per dolar yang dikirim.

## Jangan membuat kesalahan yang mahal

Transfer yang kekurangan energi bukan hanya lebih mahal. Jika wallet tidak bisa membakar cukup TRX untuk menutup
kekurangannya, transfernya **gagal, dan semua yang sudah dipakai tetap hilang**. Jalan paling umum ke sana: menyewa
65.000 energi, lalu mengirim ke alamat yang tidak berisi USDT. Kami meneliti berapa biaya transfer gagal yang nyata di
[OUT_OF_ENERGY di TRON](/id/learn/tron-out-of-energy-error/).

## Daftar periksa sebelum mengirim

- Apakah penerima memegang USDT saat ini? Jika tidak, atau Anda tidak tahu, siapkan 130.285 energi.
- Apakah energinya ada di wallet pengirim — milik sendiri, atau disewa dalam satu jam terakhir?
- Apakah ini transfer pertama Anda dari wallet itu hari ini? Jika bukan, sisakan 0,345 TRX untuk bandwidth.
- Tidak ada energi dan tidak ada rencana? Siapkan setidaknya 6,43 TRX (13,03 untuk alamat kosong) plus 0,35 untuk
  bandwidth — dan 1 TRX lagi untuk wallet multi-tanda tangan atau memo — atau transfernya bisa gagal.

*Cara kami mengukur: setiap panggilan `transfer` ke kontrak USDT di 200 blok mainnet, satu dari setiap 300 blok antara
8 dan 10 Desember 2026, dibaca beserta bukti transaksinya dari full node TronGrid. Energi per transfer, burn, dan
bandwidth langsung berasal dari bukti transaksi. Harga burn adalah parameter jaringan saat ini.*
