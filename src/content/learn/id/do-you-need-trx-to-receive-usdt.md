---
title: "Apakah perlu TRX untuk menerima USDT TRC20? Tidak, tetapi perlu untuk mengirimnya"
description: "Menerima USDT di TRON gratis dan tidak butuh TRX, bahkan di alamat baru. Apa yang Anda perlukan sebelum mengirimnya lagi, dan cara meringankan si pembayar."
updated: 2026-12-24
publish: 2027-02-15
tags: ["fees", "basics"]
section: send
order: 9
figure:
  title: "USDT TRC20: menerima dan mengirim"
  lines:
    - { l: "menerima USDT, 0 TRX di wallet", r: "bisa", tone: "ok" }
    - { l: "menerima di alamat yang benar-benar baru", r: "bisa", tone: "ok" }
    - { l: "siapa yang membayar biayanya", r: "pengirim" }
    - { l: "mengirim lagi dari alamat baru", r: "aktifkan dulu", tone: "bad" }
    - { l: "mengirim lagi tanpa TRX", r: "energi dari wallet lain", tone: "accent" }
---

**Jawaban singkat:** tidak. Menerima USDT TRC20 tidak memakan biaya dan tidak butuh TRX. Pengirim membayar seluruh biayanya. TRX, atau energi, hanya dibutuhkan saat **Anda** ingin mengirim USDT itu ke tempat
lain.

## Apa yang terjadi saat USDT tiba

Saldo USDT Anda adalah sebuah baris di dalam kontrak USDT, di samping alamat Anda. Transfer si pengirim mengubah baris itu dan membayarnya. Wallet Anda tidak melakukan apa-apa, bahkan tidak perlu online.

Ini berlaku untuk alamat yang belum pernah dipakai siapa pun. Di 12 blok yang kami baca pada 14 Desember 2026, 291 transfer mengirim USDT ke saldo nol, dan 42 dari alamat itu masih belum aktif di jaringan
setelahnya. USDT-nya tetap ada di sana.

## Sebelum Anda bisa mengirimnya lagi

| yang Anda butuhkan | mengapa | cara mendapatkannya |
| --- | --- | --- |
| alamat yang **aktif** | jaringan tidak mengenal alamat yang belum pernah menerima TRX | TRX berapa pun yang dikirim ke sana; pengirim membayar 1,1 TRX untuk aktivasinya |
| **energi**, atau 6,43 TRX untuk dibakar | kontrak USDT harus dijalankan; 13,03 TRX jika penerima Anda tidak punya USDT | [sewa seharga 2,5 TRX](/id/rent-tron-energy/) atau bakar |
| **bandwidth** 345 | ukuran transaksinya | gratis sekali sehari, atau 0,345 TRX |

Jadi sebelum meminta USDT ke wallet baru, minta juga beberapa TRX, atau tarik dari exchange:
[cara mendapatkan TRX untuk biaya](/id/learn/how-to-get-trx-for-fees/). Sekitar 3 TRX cukup jika Anda menyewa energi.

**USDT-nya sudah ada dan TRX-nya tidak?** Anda tetap bisa mengeluarkannya. Jika alamat itu pernah menerima TRX, energi bisa
[dibeli untuknya dari wallet lain mana pun](/id/buy-tron-energy/), dan transfernya lalu tidak membakar apa pun:
[tiga cara mengirim USDT tanpa TRX](/id/learn/send-usdt-without-trx/).

## Ringankan biaya orang yang membayar Anda

Biaya pengirim bergantung pada saldo **Anda**. Jika Anda memegang USDT berapa pun, transfernya butuh 64.285 energi; jika nol, 130.285. Jika dibakar sebagai TRX, itu 6,43 berbanding 13,03.

Jika Anda dibayar secara rutin, **sisakan sedikit USDT di alamat itu**. Bahkan 0,01 USDT menjaganya di harga yang lebih rendah. Satu dari lima transfer yang kami baca pada Desember menuju saldo kosong dan membuat
pengirimnya membayar dua kali lipat.

## Periksa ini sebelum memberikan alamat

- **Jaringannya TRON (TRC20)**, dan alamatnya diawali `T`. Jika pembayar mengirim lewat jaringan lain, USDT-nya tidak akan ada di sana
  ([lalu bagaimana](/id/learn/usdt-sent-to-wrong-address-or-network/)).
- **Itu alamat wallet Anda sendiri atau alamat deposit exchange Anda.** Exchange bisa punya deposit minimum, misalnya 1 USDT di KuCoin dan HTX.
- **Anda menyalinnya, bukan mengetiknya**, dan pembayar membandingkan seluruhnya.
- **USDT TRC20 tidak butuh memo atau tag.**

## Jika ada yang berkata Anda harus membayar untuk menerima

"Kirim 50 TRX untuk membuka USDT Anda yang masuk", "bayar biaya aktivasi untuk melepas transfernya", "wallet Anda harus berisi 100 USDT untuk menerima". Semuanya penipuan. Jaringan tidak pernah meminta apa pun dari
penerima. Minta hash transaksinya dan [cek di Tronscan](/id/learn/check-usdt-trc20-transaction-tronscan/): jika tidak ada di sana, tidak ada yang mengirim apa pun.

*Cara kami mengukur: aktivasi dari 12 blok pada 14 Desember 2026 dengan akun yang dibaca beberapa menit kemudian; energi per transfer dari 19.661 transfer USDT pada 22–24 Desember, 20% di antaranya ke saldo nol.*
