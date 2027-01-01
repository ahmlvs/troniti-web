---
title: "Cara menarik USDT dari exchange ke wallet sendiri (TRC20)"
description: "Enam langkah memindahkan USDT dari Binance, Bybit, OKX, atau exchange lain ke wallet TRON Anda: jaringan, alamat, biaya, dan apa yang ikut ditarik."
updated: 2026-12-24
publish: 2027-02-22
tags: ["basics", "fees"]
section: move
order: 3
figure:
  title: "dari exchange ke wallet Anda"
  lines:
    - { l: "jaringan", r: "yang sesuai alamat wallet Anda" }
    - { l: "alamat TRC20", r: "diawali T, 34 karakter" }
    - { l: "biaya exchange lewat TRC20", r: "1–2 USDT, berapa pun jumlahnya" }
    - { l: "penarikan pertama", r: "uji coba kecil", tone: "ok" }
    - { l: "bawa juga", r: "sekitar 10 TRX untuk nanti", tone: "accent" }
---

**Jawaban singkat:** di wallet, salin alamat USDT Anda di TRON (diawali `T`). Di exchange tekan Withdraw (Tarik), pilih USDT, jaringan **TRC20**, tempel alamatnya, kirim uji coba kecil, lalu sisanya. Exchange mengambil 1 sampai 2 USDT. Wallet
Anda tidak butuh TRX untuk menerima, tetapi akan butuh untuk mengirim nanti, jadi tarik juga sedikit TRX.

## Sebelum mulai

- **Wallet yang mendukung TRON**: TronLink, Trust Wallet, Ledger, dan banyak lagi. Tulis frasa pemulihannya di kertas. Siapa pun yang memilikinya, memiliki USDT-nya.
- **Exchange bisa menahan Anda.** Setelah kata sandi baru, perangkat baru, atau deposit pertama dengan kartu, penarikan sering diblokir selama sehari atau lebih. Periksa ini sebelum Anda membutuhkan uangnya.

## Langkah demi langkah

1. **Salin alamat Anda di wallet.** Buka USDT dengan tanda TRC20, tekan Terima (Receive), salin. Alamatnya diawali `T` dan terdiri dari 34 karakter.
2. **Di exchange, buka Withdraw dan pilih USDT.** Di banyak exchange, berikutnya Anda memilih jaringan. Pilih **TRON (TRC20)**. Harus jaringan dari alamat Anda: `T…` adalah TRON, `0x…` adalah Ethereum, BNB Smart Chain, dan sejenisnya.
3. **Tempel alamatnya dan bandingkan seluruhnya** dengan yang di wallet, bukan hanya karakter pertama dan terakhir. TRC20 tidak butuh memo.
4. **Lihat biaya dan minimumnya.** Biayanya tetap: 2 USDT di Binance dan OKX, 1,3 di Bybit, 1,2 di MEXC dan HTX pada Desember 2026 ([tabel lengkap](/id/learn/usdt-withdrawal-fees-exchanges/)). Biasanya dipotong dari jumlah yang tiba.
5. **Kirim dulu jumlah terkecil yang dibolehkan.** Setelah masuk ke wallet, kirim sisanya. Uji coba ini memakan biaya kedua. Untuk 1.000 USDT itu asuransi yang murah, untuk 30 USDT tidak sepadan.
6. **Konfirmasi** dengan kode dari ponsel atau email Anda, lalu tunggu. Jaringannya butuh [sekitar satu menit](/id/learn/how-long-does-usdt-trc20-transfer-take/); pemeriksaan exchange sendiri bisa lebih lama.

## Bawa juga sedikit TRX

Inilah langkah yang sering terlupa. USDT tiba di wallet kosong tanpa masalah, tetapi setelah itu tidak bisa keluar, karena mengirim memakan energi atau TRX. Tarik **sekitar 10 TRX** di hari yang sama, lewat jaringan TRON. Biayanya 1 sampai 3 TRX, dan
minimum Binance 20 TRX ([biaya menurut exchange](/id/learn/how-to-get-trx-for-fees/)).

Itu sekaligus mengaktifkan alamat baru. Dengan 3 TRX nanti Anda bisa [menyewa energi](/id/rent-tron-energy/) dan mengirim USDT seharga 2,5 TRX, bukan membakar 6,43.

## TRC20 atau jaringan lain?

TRC20 bukan lagi jalan keluar termurah dari exchange. Jika USDT-nya akan tetap di wallet Anda sendiri dan wallet itu mendukungnya, BNB Smart Chain atau TON sering berbiaya di bawah 0,3 USDT. Pilih TRC20 jika:

- orang yang Anda bayar meminta TRC20;
- Anda akan memindahkannya ke tempat yang hanya menerima TRC20;
- Anda tidak ingin menyimpan BNB atau ETH untuk biaya berikutnya.

Semua angkanya ada di [jaringan termurah untuk mengirim USDT](/id/learn/cheapest-network-to-send-usdt/).

## Jika tidak tiba

1. Lihat penarikannya di riwayat exchange. **Tidak ada TXID** berarti belum dikirim: tunggu, atau hubungi dukungannya.
2. Ada TXID: [cari di Tronscan](/id/learn/check-usdt-trc20-transaction-tronscan/). Jika tertulis success dan alamatnya milik Anda, USDT-nya ada di sana, hanya wallet yang tidak menampilkannya. Tambahkan token USDT (TRC20).
3. Anda memilih jaringan lain. Jika alamatnya milik Anda sendiri, USDT-nya biasanya aman:
   [apa yang harus dilakukan](/id/learn/usdt-sent-to-wrong-address-or-network/).

*Sumber: biaya dan minimum penarikan dari data publik exchange sendiri, 24 Desember 2026; untuk Bybit, OKX, dan MEXC dari perbandingan yang dicek pada 1–3 Desember. Angkanya berubah tanpa pemberitahuan, jadi percayai layar penarikannya.*
