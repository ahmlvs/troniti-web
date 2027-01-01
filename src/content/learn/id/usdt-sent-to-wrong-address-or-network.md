---
title: "Salah kirim USDT ke alamat atau jaringan lain? Apa yang bisa dipulihkan"
description: "Transfer TRON tidak bisa dibatalkan, tetapi USDT tidak selalu hilang. Enam kasus: salah jaringan, alamat sendiri, exchange, orang asing, kontrak token."
updated: 2026-12-24
publish: 2027-03-08
tags: ["errors", "safety"]
section: safety
order: 4
figure:
  title: "USDT masuk ke tempat yang salah"
  lines:
    - { l: "alamat Anda sendiri, jaringan lain", r: "biasanya kembali milik Anda", tone: "ok" }
    - { l: "exchange, salah jaringan atau token", r: "sering bisa, dengan biaya" }
    - { l: "alamat orang asing", r: "hanya jika ia mengembalikan", tone: "bad" }
    - { l: "kontrak USDT itu sendiri", r: "hampir tidak pernah", tone: "bad" }
    - { l: "\"jasa pemulihan\"", r: "jangan bayar di muka", tone: "accent" }
---

**Jawaban singkat:** tidak ada yang bisa membatalkan transfer di TRON, bahkan Tronscan atau wallet Anda. Yang penting adalah **siapa yang memegang kunci alamat** tujuan USDT itu. Jika itu Anda, uangnya ada, hanya di jaringan lain. Jika itu exchange, dukungannya sering bisa
mengembalikannya dengan biaya. Jika itu orang asing, hanya dia yang bisa.

Pertama, buka transfernya di explorer dan lihat: [apakah memang berhasil](/id/learn/check-usdt-trc20-transaction-tronscan/), ke alamat mana, dan di jaringan apa. Transfer yang gagal tidak memindahkan apa pun.

## Kasus 1. Wallet Anda sendiri, jaringan yang salah

*Anda menarik lewat BNB Smart Chain dan mengira TRON.* Exchange pasti meminta alamat `0x…`, jadi kemungkinan Anda menempel alamat dari wallet Anda sendiri. USDT-nya ada di sana: buka wallet yang sama, pindah ke jaringan itu, dan tambahkan token USDT. Untuk memindahkannya,
Anda butuh sedikit koin jaringan itu: BNB, ETH, atau lainnya.

Alamat `0x…` di Ethereum, BNB Smart Chain, Polygon, Arbitrum, dan jaringan serupa memakai satu kunci yang sama, jadi yang mana pun bisa dibuka. Alamat `T…` dibuat dari frasa pemulihan yang sama tetapi dengan cara tersendiri: cari USDT-nya di jaringan yang benar-benar Anda
pilih.

## Kasus 2. Alamat deposit exchange, jaringan atau token yang salah

Exchange yang memegang kuncinya, jadi ini soal aturan dan harganya. Cari "deposit not credited" atau "recovery" di pusat bantuannya, dan siapkan TXID-nya. Misalnya, tabel KuCoin menyebut 80 USDT untuk token yang tidak terdaftar di jaringan yang didukung, dan 200–500 USDT untuk
jaringan yang tidak didukung. Tidak satu pun menjanjikan keberhasilan.

Jika jumlahnya lebih kecil dari biayanya, tidak ada gunanya.

## Kasus 3. Deposit exchange di bawah minimum

Beberapa exchange menjumlahkan deposit kecil sampai minimumnya tercapai, sebagian tidak mengkreditkannya sama sekali. Baca aturan deposit exchange sebelum mengirim lagi. Pada Desember 2026 minimumnya 1 USDT di KuCoin dan HTX serta 0,01 di Binance dan Bitget.

## Kasus 4. Alamat orang asing

Hanya pemilik alamat itu yang bisa mengirim USDT-nya kembali.

- Jika Anda tahu siapa dia, hubungi dengan menyertakan TXID.
- Jika itu alamat dari riwayat Anda yang hanya mirip dengan yang benar, alamat itu milik penipu
  ([cara kerja triknya](/id/learn/usdt-trc20-address/)). Segera lapor ke polisi dengan TXID-nya, dan kirim hal yang sama ke Tether serta ke exchange tujuan uang itu berikutnya. Tether bisa membekukan USDT, biasanya atas permintaan polisi: di TRON ia membekukan 419 alamat dalam
  sebulan terakhir saja.

Salah ketik acak hampir mustahil: alamat TRON memuat checksum, dan wallet menolak alamat yang salah ketik.

## Kasus 5. Kontrak USDT atau kontrak lain

Ada yang menyalin `TR7NHq…jLj6t`, alamat tokennya, alih-alih alamat penerima. Pada 24 Desember 2026 ada 909.257 USDT di sana. Tidak ada yang memegang kunci alamat itu. Tether menyatakan bisa membantu pemulihan "dalam kasus terbatas tertentu dan atas kebijakannya sendiri", dengan
biaya. Untuk jumlah besar, hubungi mereka melalui tether.to. Untuk jumlah kecil, anggap hilang.

## Kasus 6. Alamat yang belum pernah dipakai

Tidak ada yang salah. USDT bisa diterima di alamat yang belum aktif. Jika itu milik Anda, [kirim sedikit TRX ke sana](/id/learn/do-you-need-trx-to-receive-usdt/), dan alamatnya akan berfungsi.

## Waspadai "jasa pemulihan"

Setelah kesalahan seperti ini, orang yang berjanji "membalikkan transaksi" cepat menemukan Anda: di komentar, di grup chat, di pesan pribadi. Mereka tidak bisa. Yang mereka mau adalah pembayaran di muka, frasa pemulihan, atau tanda tangan Anda. Yang benar-benar bisa mengembalikan
uangnya hanyalah pemilik alamat, exchange, dan kadang-kadang Tether.

## Agar tidak terulang

1. Jaringan dan alamatnya cocok: `T…` berarti TRON, `0x…` bukan.
2. Bandingkan seluruh alamat setelah Anda menempelnya.
3. Untuk penerima baru, [kirim jumlah kecil dulu](/id/learn/withdraw-usdt-from-exchange-to-wallet/).

*Sumber: tabel biaya pemulihan KuCoin (diperbarui 16 Desember 2025) dan halaman biaya Tether, dibaca pada 24 Desember 2026; deposit minimum dari data publik exchange; saldo kontrak dan jumlah pembekuan dari jaringan.*
