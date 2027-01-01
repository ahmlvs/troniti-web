---
title: "Cara unstake TRX: 14 hari, apa yang langsung berhenti, dan cara membatalkan"
description: "TRX yang di-unstake kembali setelah 14 hari, dalam dua langkah. Suara dan energi berhenti sejak hari pertama. Cara unstake sebagian, batal, dan penghalangnya."
updated: 2026-12-24
publish: 2027-03-15
tags: ["staking", "basics"]
section: earn
order: 10
figure:
  title: "unstake TRX, Stake 2.0"
  lines:
    - { l: "menunggu sebelum bisa ditarik", r: "14 hari", tone: "bad" }
    - { l: "reward dan energi bagian itu", r: "langsung berhenti", tone: "bad" }
    - { l: "unstake sebagian", r: "bisa, sampai 32 sekaligus", tone: "ok" }
    - { l: "berubah pikiran", r: "batalkan, tanpa denda", tone: "ok" }
    - { l: "biaya", r: "253 bandwidth, biasanya gratis", tone: "accent" }
---

**Jawaban singkat:** tekan Unstake di wallet tempat TRX-nya di-stake, tunggu **14 hari**, lalu tekan Withdraw. Anda bisa mengambil bagian mana pun. Suara dan energi dari bagian itu berhenti sejak hari pertama, jadi selama 14 hari tidak menghasilkan apa pun. Jika berubah pikiran, Anda
bisa membatalkannya dan semuanya kembali ke stake.

## Langkah demi langkah

1. **Klaim reward voting Anda** jika ada. Tombolnya terpisah, dan hanya sekali setiap 24 jam.
2. **Tarik kembali energi yang dipinjamkan.** TRX di balik energi yang Anda pinjamkan ke alamat lain tidak bisa di-unstake sampai Anda menariknya kembali.
3. **Unstake.** Pilih energi atau bandwidth, sesuai tujuan stake-nya, dan jumlahnya.
4. **Tunggu 14 hari.** Jaringan menghitungnya sejak transaksi itu, terpisah untuk setiap jumlah.
5. **Tarik.** TRX-nya tidak kembali sendiri. Setelah 14 hari ada tombol Withdraw; sampai Anda menekannya, TRX-nya diam di sana tanpa menghasilkan.

Di TronLink dan [Tronscan](https://tronscan.org) semua ini ada di bagian Stake 2.0. Setiap transaksi memakai sekitar 253 bandwidth, jadi satu atau dua per hari muat dalam 600 gratis.

## Apa yang terjadi pada sisanya

- **Suara.** Satu TRX adalah satu suara. Jika Anda melakukan unstake sebagian dan semua suara Anda sedang dipakai, jaringan mengurangi porsi suara yang sama dari setiap super representative. Suara yang tersisa terus menghasilkan.
- **Energi atau bandwidth** menyusut sebesar bagian yang di-unstake, seketika.
- **Reward yang sudah Anda dapat** tetap ada, dan bisa diklaim nanti.

## Tiga batas

- **Paling banyak 32 unstake bisa menunggu bersamaan.** Jika Anda mengambil sedikit setiap hari, Anda akan mencapainya.
- **Energi yang dipinjamkan dengan kunci** baru kembali setelah kuncinya berakhir, paling lama 30 hari. Setelah itu baru 14 harinya dimulai.
- **14 hari adalah parameter jaringan.** Super representative bisa mengubahnya lewat voting. Pada 24 Desember 2026 angkanya 14.

## Berubah pikiran?

Ada tombol untuk membatalkan. Tombol itu membatalkan **semua** unstake yang menunggu sekaligus: TRX-nya langsung kembali ke stake, beserta suara dan energinya. Yang sudah melewati 14 harinya dibayarkan ke saldo pada saat yang sama. Setelah membatalkan, periksa suara Anda: mungkin Anda perlu
[voting lagi](/id/learn/tron-super-representatives-voting-rewards/).

## Bisakah lebih cepat?

**Tidak dari stake Anda sendiri.** Tidak ada yang bisa memperpendek 14 hari itu: bukan wallet, bukan super representative, bukan "petugas dukungan". Tawaran membuka TRX yang di-stake dengan bayaran adalah penipuan.

Yang dilakukan orang sebagai gantinya:

- **Unstake hanya yang dibutuhkan**, dan membiarkan sisanya menghasilkan.
- **Merencanakan lebih awal:** unstake pada tanggal 1 untuk pembayaran tanggal 15.
- **Memegang sTRX alih-alih stake biasa** jika akses cepat itu penting. sTRX bisa dijual kapan saja dengan harga pasar, tetapi itu token JustLend, dan TRX-nya ada di kontrak mereka ([berapa hasil sTRX sebenarnya](/id/learn/strx-real-yield/)).

## Berapa harga 14 hari itu

Pada 3,3% per tahun, 10.000 TRX yang menunggu 14 hari kehilangan sekitar 13 TRX reward voting. Jika energinya juga disewakan, pada sekitar 12% per tahun, sekitar 46 TRX. Ini patut diingat sebelum memindahkan stake "demi tarif yang sedikit lebih baik": unstake tidak diperlukan untuk
mengganti pilihan suara atau mulai menyewakan energi Anda.

*Sumber: dokumentasi TRON tentang Stake 2.0 dan parameter jaringan pada 24 Desember 2026; ukuran transaksi dari blok 22–24 Desember.*
