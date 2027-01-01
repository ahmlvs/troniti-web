---
title: "Cara cek transaksi USDT TRC20 di Tronscan, dan mengapa belum masuk"
description: "Tempel TXID di Tronscan dan lihat empat hal: hasil, konfirmasi, penerima, dan token. Arti setiap status dan mengapa USDT belum muncul di wallet."
updated: 2026-12-24
publish: 2027-01-21
tags: ["basics", "errors"]
section: safety
order: 1
figure:
  title: "membaca transfer USDT di Tronscan"
  lines:
    - { l: "Result: SUCCESS + Confirmed", r: "USDT sudah tiba", tone: "ok" }
    - { l: "Success, belum terkonfirmasi", r: "tunggu sekitar satu menit" }
    - { l: "Result: FAILED", r: "tidak ada yang berpindah", tone: "bad" }
    - { l: "TXID tidak ditemukan", r: "belum pernah dikirim", tone: "bad" }
    - { l: "yang harus dipastikan", r: "penerima dan token", tone: "accent" }
---

**Jawaban singkat:** salin hash transaksi (TXID) dari wallet atau exchange Anda, tempel di pencarian [Tronscan](https://tronscan.org), dan lihat hasilnya. **Success dan
confirmed** berarti USDT-nya sudah di alamat penerima dan tidak ada yang bisa menariknya kembali. **Failed** berarti USDT-nya tidak pernah berpindah. Jika tidak ditemukan
apa pun, transfernya belum dikirim.

## Di mana menemukan TXID

TXID adalah deretan 64 huruf dan angka. Di wallet, buka transfernya di riwayat: namanya TXID, Hash, atau Transaction ID, dan biasanya ada tautan "View on Tronscan". Di
exchange, lihat riwayat penarikan; TXID baru muncul setelah exchange benar-benar mengirim transfernya.

Tidak ada TXID? Cari **alamatnya** saja, milik Anda atau penerima, dan buka daftar transfer tokennya.

## Empat hal yang dilihat

1. **Hasilnya.** Success: kontraknya selesai bekerja. Failed: tidak, dan alasannya tertulis di sampingnya, paling sering `OUT_OF_ENERGY`.
2. **Konfirmasinya.** Transfer masuk ke blok dalam hitungan detik, dan menjadi final setelah 19 dari 27 pembuat blok membangun di atasnya. Kami mengukurnya pada 24 Desember
   2026: **54 sampai 57 detik**.
3. **Alamat penerima.** Bandingkan seluruhnya dengan yang diberikan kepada Anda, bukan hanya ujungnya. Dalam transfer USDT, "to" pada transaksinya adalah kontrak USDT itu
   sendiri, `TR7NHq…jLj6t`; penerima sebenarnya ada di baris transfer token di bawahnya.
4. **Token dan jumlahnya.** Tokennya harus Tether USD dengan kontrak `TR7NHqjeKQxGTCi8q8ZY4pL8otSzgjLj6t`. Siapa pun bisa membuat token dan menamainya USDT.

## Arti setiap tampilan

| yang Anda lihat | artinya | yang harus dilakukan |
| --- | --- | --- |
| success, confirmed | USDT ada di alamat itu | tidak ada, transfernya selesai |
| success, unconfirmed | sudah di blok, tetapi belum final | tunggu satu menit |
| failed, `OUT_OF_ENERGY` | energi atau TRX tidak cukup | [dapatkan energi](/id/learn/tron-out-of-energy-error/) dan kirim lagi |
| failed, `REVERT` | kontraknya menolak | cek saldonya; alamatnya mungkin [dibekukan](/id/learn/usdt-blacklist-check-frozen-address/) |
| tidak ditemukan | transfernya belum dikirim | cek TXID, jaringannya, atau tunggu exchange |

Kegagalan itu jarang: dari 19.699 transfer USDT yang kami baca di blok 22–24 Desember 2026, 38 gagal, sekitar satu dari 500.

## Tronscan menulis success, tetapi USDT-nya tidak ada

Berarti transfernya sudah selesai, dan pertanyaannya adalah di mana mencarinya.

- **Exchange menunggu sebelum mengkreditkan.** Exchange menghitung konfirmasi, biasanya dari satu sampai beberapa puluh, dan bisa menahan deposit pertama untuk diperiksa. Beri
  waktu 30 menit, lalu hubungi dukungannya dengan TXID.
- **Jumlahnya di bawah deposit minimum exchange.** Deposit kecil bisa jadi tidak dikreditkan sama sekali.
- **Wallet tidak menampilkan tokennya.** USDT-nya ada di alamat itu, tetapi aplikasinya menyembunyikannya. Tambahkan USDT (TRC20) di daftar token. Jika Tronscan menunjukkan
  saldonya, uangnya ada.
- **Jaringan yang dipilih salah.** Alamat yang diawali `0x` tidak akan pernah ada di Tronscan: cari di Etherscan atau BscScan
  ([apa yang bisa dipulihkan](/id/learn/usdt-sent-to-wrong-address-or-network/)).
- **Masuk ke alamat yang mirip.** Bandingkan karakter demi karakter dengan yang diberikan kepada Anda.

## Seseorang menunjukkan transfer yang tidak ada

Tangkapan layar tidak membuktikan apa pun. Minta TXID-nya dan buka sendiri, dengan mengetik alamat Tronscan secara manual: ada situs explorer palsu. Cek keempat hal di atas, dan
yang terpenting, penerimanya adalah alamat Anda dan transfernya sudah terkonfirmasi. Sebelum itu, jangan serahkan barang atau uang tunainya.

*Cara kami mengukur: finalitas adalah jarak antara blok terbaru dan blok terbaru yang tidak bisa dibalikkan, dibaca 12 kali pada 24 Desember 2026. Kegagalan: 24
`OUT_OF_ENERGY` dan 14 `REVERT` di 240 blok pada 22–24 Desember.*
