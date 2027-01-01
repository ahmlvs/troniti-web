---
title: "OUT_OF_ENERGY di TRON: mengapa transfer USDT gagal, dan berapa yang tetap hilang"
description: "Transfer yang gagal dengan OUT_OF_ENERGY tidak memindahkan USDT, tapi energi dan TRX-nya tetap habis. Contoh nyata, kerugiannya, dan cara menghindarinya."
updated: 2026-12-10
tags: ["errors", "fees"]
section: send
order: 2
figure:
  title: "transfer gagal yang nyata, 8 Des 2026"
  lines:
    - { l: "penerima tidak punya USDT", r: "butuh 130.285" }
    - { l: "pengirim punya", r: "65.004 energi + 1 TRX" }
    - { l: "hasil", r: "OUT_OF_ENERGY ✗", tone: "bad" }
    - { l: "USDT yang berpindah", r: "0", tone: "bad" }
    - { l: "tetap habis", r: "65.004 energi + 1 TRX", tone: "bad" }
    - { l: "yang seharusnya cukup", r: "131.000 energi · 5 TRX", tone: "accent" }
---

*Butuh energi sekarang? [Sewa energi TRON](/id/rent-tron-energy/): 2,5 TRX untuk satu transfer ke alamat yang berisi
USDT, 5 TRX untuk alamat tanpa USDT. Lalu kirim lagi.*

Anda mengirim USDT di TRON, wallet menampilkan biayanya, lalu transaksinya kembali dengan status **gagal**. Tronscan
menulis `OUT_OF_ENERGY`. USDT Anda masih di wallet — tetapi TRX atau energi yang Anda punya sudah hilang.

Berikut apa yang terjadi, berapa kerugian orang-orang yang mengalaminya minggu ini, dan cara memastikan transfer
berikutnya berhasil.

## Arti OUT_OF_ENERGY

Transfer USDT adalah panggilan smart contract, dan panggilan itu dibayar dengan **energi**: 64.285 untuk transfer ke
alamat yang berisi USDT, 130.285 ke alamat tanpa USDT
([mengapa berbeda](/id/learn/usdt-trc20-transfer-fee/)).

Jaringan mengambil energi itu dari tiga tempat, berurutan:

1. energi di wallet Anda — dari stake atau sewaan;
2. TRX yang dibakar dari wallet Anda, 0,0001 TRX per unit energi yang kurang;
3. tetapi tidak pernah lebih dari **fee limit** transaksi, batas yang ditetapkan wallet untuk TRX yang boleh dibakar satu
   panggilan.

Jika ketiganya bersama-sama tidak cukup untuk panggilan itu, energinya habis di tengah jalan. Kontraknya berhenti,
USDT-nya tidak berpindah, dan transaksinya tercatat gagal dengan `OUT_OF_ENERGY`.

## Mengapa transfer yang gagal tetap memakan biaya

Energinya sudah dipakai untuk menjalankan kontrak sampai titik berhentinya — jadi tidak dikembalikan. Transfer yang
gagal dengan `OUT_OF_ENERGY` menghabiskan **semua yang bisa dipakai**: seluruh energi di wallet, dan TRX yang boleh
dibakarnya. Bandwidth dibayar seperti biasa.

## Kegagalan nyata, diukur

Kami membaca 14.408 transfer USDT di 200 blok yang tersebar pada 8–10 Desember 2026. Sepuluh gagal dengan
`OUT_OF_ENERGY`, sekitar satu dari 1.400. Bersama-sama mereka menghabiskan 40,8 TRX dan hampir 130.000 energi, tanpa
memindahkan USDT sedikit pun. Lima di antaranya:

| yang dimiliki wallet | yang dibutuhkan transfer | yang hilang |
| --- | --- | --- |
| 65.004 energi, 1 TRX | 130.285 — penerima tidak punya USDT | seluruh energi dan 1 TRX ([tx](https://tronscan.org/#/transaction/50fd44cb78507e0b62ffdd38684dc9246936dce893b668abcb3ef8d360b25204)) |
| tanpa energi, 14,29 TRX, dua tanda tangan | 130.285 — setelah biaya multi-tanda tangan 1 TRX dan 0,41 untuk bandwidth, kurang 0,15 TRX | 14,29 TRX ([tx](https://tronscan.org/#/transaction/b3d0f901c6a42a1264eb3f1e7a14713212f9c6731ffb5b53948df02b8d31d284)) |
| tanpa energi, 9,55 TRX | 130.285 — TRX-nya cukup untuk pemegang USDT, bukan untuk ini | 9,55 TRX ([tx](https://tronscan.org/#/transaction/b24f2c56f9eb474538cc7bf9ebd01c8dac2f914bc1e0a8e8011beb3c925f80fd)) |
| 64.255 energi, tanpa TRX | setidaknya 64.285 — kurang 30 energi | seluruh 64.255 energi ([tx](https://tronscan.org/#/transaction/6c75b83e7f8d720beabceca85d7220289e05dd36fe914396322ffc482910450b)) |
| tanpa energi, 3,97 TRX | setidaknya senilai 6,43 TRX | 3,97 TRX ([tx](https://tronscan.org/#/transaction/6956bf89382bf8570c7d032199132f188c5080e1841f9476fd0fcfc14a869ebe)) |

Empat pola yang menonjol:

- **Tidak satu pun dari sepuluh itu terbentur fee limit.** Batasnya 30 sampai 225 TRX, jauh di atas yang dibakar. Semuanya
  murni kehabisan energi dan TRX.
- **Penerimanya tidak punya USDT.** Dalam tiga dari lima di atas, pengirim punya cukup untuk transfer normal — sekitar
  satu paket 65.000, atau 9,5 TRX — tetapi saldo penerima nol, sehingga energinya dua kali lipat. Alamat itu bisa saja
  dulu berisi USDT: yang dihitung adalah saldo pada saat transfer.
- **Kurang sedikit, hilang semua.** Kurang tiga puluh energi, atau kurang 0,15 TRX, biayanya sama dengan kurang
  segalanya: seluruh percobaan itu terbuang.
- **Biaya tetap dipotong lebih dulu.** Transaksi yang ditandatangani lebih dari satu kunci membayar 1 TRX biaya
  multi-tanda tangan, dan yang membawa catatan (memo) 1 TRX biaya memo, sebelum TRX dibakar untuk energi. Wallet 14,29 TRX
  di atas akan berhasil tanpa 1 TRX itu.

## Cara memperbaikinya

**1. Cari tahu berapa yang dibutuhkan transfernya.** Buka penerima di [Tronscan](https://tronscan.org) dan lihat saldo
USDT-nya. Ada USDT: 64.285 energi. Nol: 130.285. Tidak yakin: siapkan 130.285.

**2. Isi energi di wallet pengirim.** Energi sewaan adalah cara termurah: minggu ini 65.000 energi untuk satu jam
berharga sekitar 1–2 TRX di penyedia termurah ([harga hari ini](/id/tron-energy-price/)). Di
[Sewa Energi TRON](/id/rent-tron-energy/), kirim 2,5 TRX untuk 65.500 energi atau 5 TRX untuk 131.000 dari wallet yang
akan mengirim USDT; energinya tiba dalam sekitar 15 detik dan bertahan satu jam. Untuk wallet lain, atau jumlah persis,
pakai [kalkulator energi](/id/buy-tron-energy/).

**3. Atau simpan TRX yang cukup.** Tanpa energi sama sekali, wallet harus bisa membakar 6,43 TRX (13,03 untuk penerima
tanpa USDT), plus sekitar 0,35 TRX untuk bandwidth jika hari ini sudah mengirim transaksi, plus 1 TRX jika wallet-nya
multi-tanda tangan atau transfernya membawa memo. Simpan sedikit lebih dari itu.

**4. Kirim lagi.** Transfer yang gagal tidak memindahkan apa pun, jadi tidak ada yang perlu dibatalkan. Setelah wallet
punya cukup energi atau TRX, kirim transfer yang sama lagi. Yang sudah habis di transfer gagal tidak dikembalikan.

**5. Jika masalahnya fee limit.** Itu tidak terjadi pada satu pun kegagalan yang kami temukan, tetapi aplikasi atau skrip
bisa menetapkan fee limit sendiri. Batas di bawah yang akan dibakar transfer akan gagal dengan cara yang sama, jadi tanpa
energi nilainya harus setidaknya 13,03 TRX untuk penerima tanpa USDT.

## Bukan OUT_OF_ENERGY: REVERT

Transfer juga bisa gagal dengan `REVERT`. Itu berarti kontrak USDT menolak panggilannya — misalnya mengirim USDT lebih
dari yang dipegang wallet, atau dari alamat yang dibekukan Tether. Energi tidak membantu di sini. Kegagalannya terjadi
lebih awal dan lebih murah: dalam sampel kami setiap `REVERT` memakai 8.624 energi, yaitu 0,86 TRX jika dibakar tanpa
energi, plus bandwidth.

*Cara kami mengukur: setiap panggilan `transfer` ke kontrak USDT di 200 blok mainnet, satu dari setiap 300 blok antara 8
dan 10 Desember 2026, dibaca beserta bukti transaksinya dari full node TronGrid. Angka di tabel adalah bukti transaksi
masing-masing; ikuti tautannya untuk melihatnya di Tronscan.*
