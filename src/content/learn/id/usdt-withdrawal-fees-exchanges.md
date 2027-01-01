---
title: "Biaya penarikan USDT TRC20: Binance, Bybit, OKX, KuCoin, dan lainnya"
description: "Menarik USDT lewat TRC20 berbiaya 1 sampai 2 USDT di exchange besar. Binance 2, Bybit 1,3. USDT yang sama lewat BEP-20 bisa 0,01. Tabel Desember 2026."
updated: 2026-12-31
publish: 2027-01-04
tags: ["fees", "markets"]
section: move
order: 1
figure:
  title: "menarik USDT lewat TRC20, Desember 2026"
  lines:
    - { l: "Binance, OKX", r: "2 USDT", tone: "bad" }
    - { l: "KuCoin", r: "1,99 USDT", tone: "bad" }
    - { l: "Bitget, Gate", r: "1,5 USDT" }
    - { l: "Bybit", r: "1,3 USDT" }
    - { l: "MEXC, HTX", r: "1,2 USDT" }
    - { l: "WhiteBIT, XT", r: "1 USDT", tone: "ok" }
---

**Jawaban singkat:** pada Desember 2026 exchange besar memungut **1 sampai 2 USDT** untuk menarik USDT lewat TRC20. Biayanya tetap: sama
untuk 20 USDT dan untuk 20.000. Di sebagian besar exchange, TRC20 kini salah satu jaringan yang **paling mahal**, bukan yang termurah.

## Biaya menurut exchange

| exchange | TRC20 | penarikan TRC20 terkecil | ERC-20 | BEP-20 | Solana | TON |
| --- | --- | --- | --- | --- | --- | --- |
| Binance | **2** | 5 | 0,7 | 0,01 | 0,7 | 0,3 |
| OKX* | **2** | 10 | 0,14 | — | 0,2 | 0,017 |
| KuCoin | **1,99** | 4 | 5,5 | 1 | 1,5 | 0,5 |
| Bitget | **1,5** | 5 | 1 | 0,01 | 0,5 | 0,15 |
| Gate* | **1,5** | 10 | 1 | 0,5 | 0,5 | 0,3 |
| LBank | **1,5** | 5 | 1 | 0,2 | 0,5 | 1 |
| Bybit* | **1,3** | 2,6 | 0,8 | 0,15 | 0,5 | 0,15 |
| MEXC* | **1,2** | 2 | 0,15 | 0,01 | 0,19 | — |
| HTX | **1,2** | 1 | 0,3 | 0,01 | 0,3 | 0,3 |
| Poloniex | **1,2** | 0,01 | 0,4 | 0,4 | 0,88 | — |
| WhiteBIT | **1** | 5 | 0,65 | 1 | 0,5 | 0,15 |
| XT | **1** | 10 | 1 | 0,5 | 1 | 1 |

Semua biaya dalam USDT. Exchange tanpa bintang kami baca dari antarmuka publik mereka sendiri pada 31 Desember 2026. OKX, Bybit, MEXC, dan
Gate menampilkannya dengan cara lain, jadi baris-baris itu berasal dari
[perbandingan Kevin Wu](https://kevin-wu.org/en/usdt-withdrawal-fees-en/), yang dicek pada 1–3 Desember terhadap halaman exchange; di tempat
kami bisa membandingkannya dengan pembacaan kami sendiri, keduanya selalu sama untuk TRC20.

**Biaya berubah tanpa pemberitahuan.** Binance memungut 4 USDT untuk TRC20 pada 3 November dan 2 USDT sebulan kemudian. Angka yang berlaku
adalah yang tampil di layar penarikan.

## Mengapa penarikan TRC20 lebih mahal daripada dulu

Transfer USDT di TRON butuh 64.285 energi, atau 130.285 jika penerima tidak memegang USDT. Exchange harus men-stake TRX, menyewa energi, atau
membakar TRX untuk itu. Lalu exchange menetapkan satu harga untuk semua orang dan membulatkannya ke atas.

Sementara itu jaringan lain menjadi murah: transfer USDT di Ethereum sendiri berbiaya sekitar $0,11 pada minggu sebelum Natal 2026
([kami mengukur setiap jaringan](/id/learn/cheapest-network-to-send-usdt/)).

## Artinya saat Anda menarik dana

- **Penerima yang menentukan jaringan, bukan biayanya.** Jika Anda diberi alamat yang diawali `T`, itu TRC20, dan hanya TRC20 yang bisa. USDT
  yang dikirim lewat jaringan lain tidak akan tiba di sana
  ([apa yang harus dilakukan jika terlanjur](/id/learn/usdt-sent-to-wrong-address-or-network/)).
- **Menarik ke wallet sendiri?** Berarti Anda yang memilih. BEP-20 atau TON dengan 0,01–0,3 USDT tidak masalah jika wallet Anda mendukungnya
  dan nanti Anda tidak butuh USDT itu di TRON.
- **Tarik sekali, bukan lima kali.** Biayanya tetap: untuk 50 USDT, 2 USDT itu 4%; untuk 1.000 USDT hanya 0,2%.
- **Penerima yang kosong tidak menambah biaya Anda.** Exchange memungut jumlah yang sama, entah alamatnya berisi USDT atau tidak. Dari wallet
  Anda sendiri, transfer itu akan membakar TRX dua kali lipat.
- **Perhatikan minimumnya.** Dengan minimum 10 USDT, sisa yang lebih kecil sama sekali tidak bisa ditarik lewat TRC20.

## Setelah penarikan: biaya yang kedua

Inilah bagian yang sering terlewat. Exchange membayar transfer **ke** wallet Anda. Untuk mengirim USDT itu lebih jauh, wallet Anda yang
membayar: 6,43 TRX ke alamat yang berisi USDT, 13,03 TRX ke yang kosong ([cara kerja biayanya](/id/learn/usdt-trc20-transfer-fee/)).

Jadi selagi masih di exchange, tarik juga beberapa TRX ke wallet yang sama. Itu mengaktifkan alamatnya dan menyisakan sesuatu untuk membayar.
Dengan [energi sewaan](/id/rent-tron-energy/) satu transfer berbiaya 2,5 TRX, bukan 6,43, dan sekitar 3 TRX di wallet sudah cukup.

*Cara kami mengecek: biaya dan minimum pada 31 Desember 2026 dari endpoint publik Binance, KuCoin, Bitget, HTX, LBank, Poloniex, WhiteBIT, dan
XT. Baris berbintang: perbandingan pihak ketiga tertanggal 1–3 Desember 2026.*
