---
title: "Energi vs bandwidth TRON: apa yang dibayar masing-masing dan mana yang Anda butuhkan"
description: "Energi membayar jalannya kontrak, bandwidth membayar ukuran transaksi. Yang dipakai transfer TRX atau USDT, apa yang gratis, dan mengapa tetap dikenai biaya."
updated: 2026-12-24
publish: 2027-03-04
tags: ["energy", "basics"]
section: energy
order: 1
figure:
  title: "yang dipakai satu transaksi di TRON"
  lines:
    - { l: "mengirim TRX", r: "sekitar 270 bandwidth, 0 energi", tone: "ok" }
    - { l: "mengirim USDT", r: "345 bandwidth + 64.285 energi", tone: "bad" }
    - { l: "mengirim USDT ke alamat kosong", r: "345 + 130.285", tone: "bad" }
    - { l: "gratis untuk setiap wallet", r: "600 bandwidth per hari", tone: "ok" }
    - { l: "energi gratis", r: "tidak ada", tone: "accent" }
---

**Jawaban singkat:** **bandwidth** membayar ukuran transaksi, dan setiap transaksi TRON membutuhkannya. **Energi** membayar jalannya smart contract, dan hanya panggilan kontrak yang membutuhkannya. Mengirim TRX hanya memakai bandwidth. Mengirim USDT memakai keduanya, karena
USDT adalah kontrak. Anda mendapat 600 bandwidth gratis setiap hari dan tidak ada energi gratis, karena itu mengirim USDT memakan TRX sedangkan mengirim TRX hampir gratis.

## Berdampingan

| | bandwidth | energi |
| --- | --- | --- |
| membayar | byte sebuah transaksi | kerja smart contract |
| dibutuhkan untuk | setiap transaksi | USDT, swap, approval, kontrak apa pun |
| gratis | 600 per hari per wallet aktif | tidak ada |
| harga saat habis | 1.000 SUN per unit (0,001 TRX) | 100 SUN per unit (0,0001 TRX) |
| dari satu TRX yang di-stake | 1,62 per hari | 9,74 per hari |
| pulihnya | bertahap selama 24 jam | bertahap selama 24 jam |
| bisa disewa | ya, jarang diperlukan | ya, inilah yang disewa orang |

## Yang dipakai tindakan umum

| tindakan | bandwidth | energi | dibakar tanpa sumber daya |
| --- | --- | --- | --- |
| mengirim TRX | 265–268 | 0 | 0,27 TRX |
| mengirim USDT, penerima punya USDT | 345 | 64.285 | 6,77 TRX |
| mengirim USDT, penerima tanpa USDT | 345 | 130.285 | 13,37 TRX |
| memberi approval ke kontrak untuk pertama kali | sekitar 345 | 99.764 | 10,3 TRX |
| meminjamkan energi ke wallet lain | 281 | 0 | 0,28 TRX |

Transaksi pertama hari itu biasanya muat dalam 600 gratis, jadi bandwidth-nya tidak berbiaya. Karena itu Anda melihat 6,43 TRX untuk transfer USDT pertama dan 6,77 untuk yang kedua.

## Aturan yang mengejutkan: bandwidth itu semua atau tidak sama sekali

Bandwidth berasal dari dua tempat terpisah: yang Anda stake (atau dipinjamkan kepada Anda), dan 600 gratis. Sebuah transaksi harus muat **seluruhnya** di salah satunya. Jika Anda punya 200 dari stake dan 300 gratis, transaksi 345 tidak muat di mana pun, dan Anda membakar
0,345 TRX untuk semuanya.

**Energi berbeda.** Jaringan mengambil energi berapa pun yang Anda punya dan membakar TRX untuk bagian yang kurang. Dengan 40.000 energi, transfer 64.285 membakar 2,43 TRX, bukan 6,43.

Ini menjelaskan dua pertanyaan umum:

- *"Saya punya energi, mengapa saya membayar 0,345 TRX?"* Itu bandwidth-nya. Jatah gratis 600 per hari cukup untuk satu transfer USDT, bukan dua.
- *"Saya menyewa 65.000 energi, mengapa TRX saya dibakar?"* Penerimanya tidak punya USDT dan transfernya butuh 130.285.

## Mana yang Anda butuhkan?

- **Anda hanya mengirim TRX:** tidak keduanya. Bandwidth gratis cukup untuk dua transfer per hari.
- **Anda mengirim USDT:** energi. Itu 95% dari biayanya. [Sewa 65.500 seharga 2,5 TRX](/id/rent-tron-energy/), dan sisakan 0,5 TRX untuk bandwidth.
- **Anda mengirim USDT berkali-kali sehari:** energi, lalu bandwidth juga: 0,345 TRX per transfer itu menumpuk. [Staking](/id/learn/tron-energy-per-trx-staked/) untuk bandwidth mulai sepadan.
- **Anda men-stake TRX untuk menghasilkan:** energi. Di situlah [permintaan sewanya](/id/learn/how-much-does-tron-energy-rental-pay/).

## Cara melihat milik Anda

Wallet seperti TronLink menampilkan kedua angkanya di bawah saldo. Di [Tronscan](https://tronscan.org), buka alamat Anda dan lihat Resources: yang Anda punya sekarang dan maksimum hariannya. "Energy 0" di wallet baru itu normal.
[Semua cara mendapatkan energi](/id/learn/how-to-get-tron-energy/).

*Cara kami mengukur: ukuran dan energi dari transaksi yang berhasil di 240 blok pada 22–24 Desember 2026; harga dan ukuran pool adalah parameter jaringan pada 24 Desember.*
