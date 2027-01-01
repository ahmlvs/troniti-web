---
title: "Perbandingan marketplace energi TRON: berapa yang benar-benar diterima penjual"
description: "TronSave, TronEnergize, dan TEM menampilkan harga kotor — penjual menerima 70–75%. Potongan terukur, biaya tetap, pesanan minimum, dan cara pembayaran tiba."
updated: 2026-12-01
tags: ["markets", "energy"]
order: 4
figure:
  title: "yang benar-benar disimpan penjual"
  lines:
    - { l: "TronEnergize", r: "~75% dari harga order book" }
    - { l: "TronSave", r: "~75% − 0,3 TRX per pesanan" }
    - { l: "TEM", r: "~70% dari harga order book" }
    - { l: "order book", r: "menampilkan harga kotor ✗", tone: "bad" }
    - { l: "wallet Anda", r: "menerima harga bersih ✓", tone: "ok" }
---

Order book marketplace energi menampilkan satu angka. Wallet Anda menerima angka lain. Selisihnya adalah potongan marketplace —
dan tidak ada marketplace yang menuliskannya di samping harga. (Menyewakan atau meminjamkan energi — kedua kata itu dipakai;
mekanisme dan potongannya sama.)

Angka di bawah bukan tebakan dan bukan hasil membongkar syarat layanan: semuanya diukur dari pesanan produksi kami sendiri sampai
pertengahan 2026, dan terus diukur ulang, karena kami menetapkan harga dengannya setiap hari. (Halaman ini dari sisi penjual. Yang
dibayar pembeli untuk energi satu transfer di setiap penyedia, dicek per jam, ada di
[harga energi TRON hari ini](/id/tron-energy-price/).)

## Angka yang tidak dicetak siapa pun

Saat pembeli membayar, misalnya, 45 SUN per unit energi per hari, penjual tidak menerima 45 SUN. Marketplace menyimpan bagian dari
setiap transaksi — dalam pengukuran kami, **25–30% tergantung tempatnya** — dan sebagian menambahkan biaya tetap per pesanan.

Artinya ada dua hal yang perlu diingat:

- **Harga order book melebih-lebihkan penghasilan Anda seperempat atau lebih.** Perkiraan hasil yang dibangun dari harga order book
  adalah fiksi sampai dikalikan dengan bagian penjual.
- **Memeringkat marketplace menurut harga order book adalah kesalahan.** Harga kotor yang lebih tinggi di tempat 70% bisa membayar
  lebih sedikit daripada harga kotor yang lebih rendah di tempat 75%. Satu-satunya angka yang penting adalah angka bersih.

## Tiga marketplace, diukur

| marketplace  | penjual menyimpan | biaya tetap        | batas bawah praktis      |
| ------------ | ----------------- | ------------------ | ------------------------ |
| TronEnergize | ~75%              | —                  | menerima pesanan kecil   |
| TronSave     | ~75%              | ~0,3 TRX/pesanan   | ~100.000 energi/pesanan  |
| TEM          | ~70%              | —                  | ~50.000 energi/pesanan   |

Beberapa catatan yang tidak muat di tabel:

- **Biaya tetap TronSave terasa di ukuran kecil.** 0,3 TRX tidak berarti pada pesanan besar, tetapi menggigit pada yang kecil —
  pesanan kecil di sana bisa menghasilkan kurang dari yang terlihat dari persentasenya.
- **Batas bawah menentukan siapa yang bisa ikut di mana.** Dengan stake kecil, minimum TronSave ~100.000 energi per pesanan bisa jadi
  tidak terjangkau, begitu juga ~50.000 di TEM — sehingga TronEnergize menjadi tempat yang menerima pesanan kecil yang ditolak yang
  lain.
- **Aksesnya berbeda.** TronEnergize dan TEM adalah order book publik; TronSave memakai model API key untuk penjual. Tidak satu pun
  pernah memegang TRX Anda — semuanya berupa delegasi on-chain.

## Bagaimana pembayarannya tiba

Pembayaran masuk sebagai transfer TRX biasa dari wallet pembayar milik marketplace, biasanya tidak lama setelah delegasinya
terkonfirmasi. Dua kebiasaan menjaga ini tetap jujur:

- **Maklumi selisih kecil, verifikasi dalam toleransi.** Marketplace menghitung ulang energi yang dikreditkan dengan tarif
  konversinya sendiri, jadi pembayarannya bisa berbeda sepersekian persen dari perkiraan Anda. Kami mencocokkan setiap pembayaran
  on-chain dengan angka bersih yang diharapkan dan menandai yang melenceng lebih dari ~0,1%.
- **Jangan percaya catatannya, percayai jaringannya.** Jawaban API marketplace adalah klaim; delegasi yang tercatat on-chain dan
  transfer yang tiba di wallet adalah fakta. Siklus kami memastikan keduanya sebelum penghasilan dicatat.

## Pengaruhnya terhadap strategi

Menghitung dengan harga bersih mengubah gambaran dengan cara yang tidak terlihat dari order book. Tempat dengan harga utama terbaik
bisa menjadi pembayar terburuk setelah potongannya; tempat yang "lebih buruk" bisa menang di pesanan kecil karena tidak memungut biaya
tetap; dan saat tarif bergerak, selisih harga *bersih* antar tempatlah yang menentukan ke mana delegasi berikutnya pergi.

Mengerjakannya dengan tangan berarti mengawasi tiga order book, tiga model biaya, dan tiga batas bawah, setiap hari. Membandingkan
harga seperti itu adalah bagian besar dari yang diotomatiskan [mesin kami](/id/tron-staking/#engine) — setiap pesanan dihitung setelah
potongan sebelum dipenuhi.

Baru mengenal mekanismenya? Mulailah dari [cara kerja sewa energi TRON](/id/learn/how-tron-energy-rental-works/) — dan daftar jujur
tentang apa yang bisa dan tidak bisa salah ada di
[apakah menyewakan energi TRON aman?](/id/learn/is-renting-out-tron-energy-safe/)

*Potongan dan batas bawah adalah pengukuran kami, pertengahan 2026, pada pesanan nyata. Marketplace bisa mengubah ketentuannya — jika
itu terjadi, halaman ini diperbarui, bukan dibela.*
