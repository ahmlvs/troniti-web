---
title: "Apakah alamat USDT dibekukan? Cara mengecek daftar hitam Tether di TRON"
description: "Tether bisa membekukan USDT di alamat TRON mana pun: 8.738 dibekukan saat ini. Cara mengeceknya gratis dalam semenit, apa yang diblokir, dan langkahnya."
updated: 2026-12-24
publish: 2027-02-04
tags: ["safety", "basics"]
section: safety
order: 5
figure:
  title: "pembekuan USDT di TRON, 24 Desember 2026"
  lines:
    - { l: "alamat yang dibekukan sejak 2020", r: "9.748" }
    - { l: "masih dibekukan", r: "8.738", tone: "bad" }
    - { l: "dibekukan dalam 30 hari terakhir", r: "419", tone: "bad" }
    - { l: "pernah dicairkan", r: "1.024 kali", tone: "ok" }
    - { l: "USDT dimusnahkan setelah dibekukan", r: "1,18 miliar", tone: "bad" }
    - { l: "mengecek sebuah alamat", r: "gratis, tanpa wallet", tone: "accent" }
---

**Jawaban singkat:** buka kontrak USDT di [Tronscan](https://tronscan.org/#/contract/TR7NHqjeKQxGTCi8q8ZY4pL8otSzgjLj6t), pilih Contract, lalu Read Contract, temukan
`isBlackListed`, tempel alamatnya, dan jalankan. **True** (atau 1) berarti Tether telah membekukannya. **False** (atau 0) berarti saat ini tidak dibekukan. Gratis, dan Anda tidak perlu
menghubungkan wallet.

## Apa itu pembekuan

USDT adalah kontrak yang dikendalikan Tether, dan kontrak itu punya daftar hitam. Tether bisa menambahkan alamat mana pun ke dalamnya, biasanya atas permintaan polisi, pengadilan, atau
daftar sanksi. Jaringan TRON tidak melakukannya dan tidak bisa membatalkannya.

Bagi pemegang alamatnya, tampilannya seperti ini:

| tindakan | di alamat yang dibekukan |
| --- | --- |
| mengirim USDT | gagal, berapa pun biayanya |
| menerima USDT | bisa, dan USDT yang baru ikut tertahan |
| mengirim TRX dan token lain | bisa |
| menyimpan saldo USDT | tetap terlihat, sampai Tether memusnahkannya |

Energi, TRX, atau aplikasi wallet lain tidak akan membantu: kontraknya sendiri yang menolak.

## Seberapa sering terjadi

Kami membaca setiap pembekuan yang dicatat kontrak USDT di TRON sejak Juni 2020.

| tahun | pembekuan |
| --- | --- |
| 2020–2021 | 38 |
| 2022 | 315 |
| 2023 | 275 |
| 2024 | 1.225 |
| 2025 | 3.509 |
| 2026, sampai 24 Desember | 4.425 |

Totalnya 9.787 pembekuan atas 9.748 alamat: beberapa dibekukan dua kali. Dalam sebulan terakhir sekitar 14 per hari. Dibandingkan dengan jutaan alamat yang memegang USDT, ini jarang,
tetapi sejak 2024 jumlahnya naik setiap tahun.

- **Sebagian dicabut.** Ada 1.024 pencabutan, 732 di antaranya pada 2026. Setengahnya butuh kurang dari 49 hari.
- **Sebagian berakhir selamanya.** Tether memusnahkan USDT di alamat yang dibekukan 1.359 kali, total 1,18 miliar, biasanya untuk menerbitkannya kembali kepada orang lain. Setengahnya
  terjadi dalam 153 hari sejak pembekuan.

## Cara mengecek alamat, langkah demi langkah

1. Salin alamatnya. Alamat itu diawali `T`.
2. Buka kontrak USDT di Tronscan: `TR7NHqjeKQxGTCi8q8ZY4pL8otSzgjLj6t`. Bandingkan seluruh alamat kontraknya, karena ada token USDT palsu.
3. Contract → Read Contract → `isBlackListed`.
4. Tempel alamatnya, jalankan, baca true atau false.

**Cek sebelum transaksi yang besar atau tidak biasa**: sebelum menerima USDT dari orang asing, membelinya dengan uang tunai, atau mengirim jumlah besar. Cek juga alamat **tujuan** Anda:
USDT yang dikirim ke alamat yang dibekukan akan tertahan bagi Anda berdua. Kami menjalankan pengecekan yang sama, dan [toko energi kami](/id/buy-tron-energy/) menolak menjual energi ke
alamat yang dibekukan, karena transfernya akan gagal.

## Yang tidak diberitahukan pengecekan ini

"False" berarti "tidak dibekukan saat ini". Itu tidak mengatakan dari mana USDT-nya berasal. Jika USDT curian sampai ke tangan Anda, pembekuannya bisa datang belakangan. "Cek AML"
berbayar memberi skor risiko, yang merupakan perkiraan, bukan janji.

**Waspadai pengecek palsu.** Pengecekan yang asli hanya butuh alamatnya. Situs atau bot yang meminta Anda menghubungkan wallet, menandatangani sesuatu, atau mengirim pembayaran uji untuk
"memverifikasi USDT Anda bersih" ada untuk mengambilnya.

## Jika alamat Anda sendiri dibekukan

1. **Jangan kirim USDT lagi ke sana**, dan beri tahu siapa pun yang membayar Anda.
2. **Pindahkan TRX dan token lain** jika Anda membutuhkannya. Keduanya tidak dibekukan.
3. **Kumpulkan dokumen**: dari mana USDT-nya, kontrak, riwayat dari exchange, percakapan, hash transaksi.
4. **Hubungi Tether** melalui tether.to, dan tanyakan otoritas mana yang meminta pembekuan. Jika ada, jawabannya ada di sana, dan pengacara akan membantu.
5. **Jangan membayar siapa pun yang berjanji mencairkannya.** Hanya Tether yang bisa menghapus alamat dari daftar.

*Cara kami mengukur: semua peristiwa `AddedBlackList`, `RemovedBlackList`, dan `DestroyedBlackFunds` dari kontrak USDT di TRON, 26 Juni 2020 sampai 24 Desember 2026. Sebuah alamat dihitung
masih dibekukan jika peristiwa terakhirnya adalah pembekuan. Kami menguji pengecekannya sendiri pada satu alamat yang dibekukan dan satu yang bersih.*
