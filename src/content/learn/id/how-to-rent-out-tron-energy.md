---
title: "Cara menyewakan (menjual) energi TRON — langkah demi langkah"
description: "Jalur manual: stake untuk energi, hitung harga bersih, penuhi pesanan dari wallet sendiri, cek pembayaran on-chain — dan jangan pernah kirim TRX ke siapa pun."
updated: 2026-12-01
tags: ["energy", "basics"]
order: 5
figure:
  title: "siklus manual"
  lines:
    - { l: "stake → energi", r: "sekali" }
    - { l: "hitung harga bersih", r: "kotor × bagian penjual" }
    - { l: "penuhi pesanan", r: "ditandatangani dari wallet ANDA ✓", tone: "ok" }
    - { l: "cek pembayaran", r: "on-chain, setiap kali" }
    - { l: "kirim TRX ke siapa pun", r: "jangan pernah ✗", tone: "bad" }
---

Menyewakan energi (atau meminjamkannya, istilah di beberapa marketplace) tidak butuh operator dan tidak butuh akses khusus —
cukup wallet, TRX yang di-stake, dan sedikit disiplin harian. Inilah jalur manual yang jujur, siklus yang sama dengan yang
kami jalankan lewat perangkat lunak.

## Langkah 1 — stake untuk energi

Saat men-stake, pilih **energi** sebagai sumber dayanya (suara tetap Anda dapat, apa pun pilihannya — gunakan suaranya,
itulah dasar ~3,3%). Jatah energi harian Anda sebanding dengan porsi Anda dari seluruh TRX yang di-stake; ia pulih setiap 24
jam dan hangus jika tidak dipakai. Dasarnya ada di [Stake 2.0 dijelaskan](/id/learn/tron-stake-2-0-explained/).

## Langkah 2 — pilih tempatnya

Order book publik (TronEnergize, TEM) memungkinkan Anda langsung memenuhi pesanan; TronSave memakai API key untuk penjual.
Perhatikan batas bawahnya: TronSave meminta ~100.000 energi per pesanan, TEM ~50.000 — dengan stake kecil, mulailah di tempat
yang menerima pesanan kecil. Angka terukur untuk setiap tempat ada di
[perbandingan marketplace energi TRON](/id/learn/tron-energy-markets-compared/).

## Langkah 3 — hitung harga bersih, bukan harga di order book

Harga yang tertera adalah harga kotor; yang Anda terima adalah **harga kotor × bagian penjual** (~70–75% tergantung tempatnya,
dikurangi biaya tetap jika ada). Selalu bandingkan tempat dengan angka bersih — harga utama yang lebih bagus bisa membayar
lebih sedikit setelah potongan.

## Langkah 4 — penuhi pesanan: tandatangani delegasi dari wallet Anda sendiri

Memenuhi pesanan adalah transaksi `DelegateResource` yang **Anda tandatangani dari wallet Anda sendiri** — energinya
terdelegasi ke pembeli untuk jangka waktu tertentu (hitungan hari; protokol membatasi kunci 30 hari), dan marketplace membayar
Anda dalam TRX. Dua pegangan keamanan:

- Delegasi bukan transfer: TRX Anda tetap di-stake, di wallet Anda, dan tetap memberi suara.
- **Menyewakan energi tidak pernah mengharuskan Anda mengirim TRX ke siapa pun.** "Biaya aktivasi" atau "deposit untuk mulai
  menghasilkan" adalah penipuan, titik.

## Langkah 5 — cek pembayarannya on-chain

Pembayarannya datang sebagai transfer TRX dari wallet pembayar milik marketplace. Cocokkan dengan angka bersih yang Anda
perkirakan — selisih kecil (sepersekian persen) itu wajar, karena marketplace menghitung ulang energi yang dikreditkan dengan
konversinya sendiri. Dasbor marketplace adalah klaim; transfer di wallet Anda adalah fakta.

## Langkah 6 — bagian hariannya

Tarik kembali delegasi yang berakhir, tawarkan lagi energi yang bebas, klaim reward voting di dalam jendela 24 jam, stake ulang,
voting ulang, dan awasi harga di tiga order book. Setiap langkahnya kecil; disiplinnya yang sulit — lewatkan beberapa hari, dan
energi yang menganggur menguap begitu saja tanpa menghasilkan.

## Alternatif dari disiplin itu

Siklus itulah yang dijalankan [mesin troniti](/id/tron-staking/#engine) secara otomatis — langkah yang sama, dengan harga setelah
potongan, diverifikasi on-chain, setiap hari. Jika Anda menyerahkannya kepada operator mana pun (termasuk kami), baca dulu
izinnya: [cara memverifikasi apa yang bisa dilakukan izin TRON](/id/learn/verify-tron-permission/).
