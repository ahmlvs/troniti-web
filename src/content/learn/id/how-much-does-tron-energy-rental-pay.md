---
title: "Berapa sebenarnya hasil dari menyewakan energi TRON?"
description: "Hitungan menurut ukuran wallet: hasil 10 ribu, 100 ribu, dan 1 juta TRX per tahun dari sewa energi plus voting — bersih, dan apa yang menggerakkan angkanya."
updated: 2026-12-01
tags: ["energy", "markets"]
order: 3
figure:
  title: "hasil sebuah stake, per tahun"
  lines:
    - { l: "10.000 TRX", r: "~1.100 TRX/thn" }
    - { l: "100.000 TRX", r: "~12.000 TRX/thn", tone: "accent" }
    - { l: "1.000.000 TRX", r: "~120.000 TRX/thn" }
    - { l: "bagian dari energi", r: "sekitar 3/4 dari total" }
    - { l: "model yang terus berubah", r: "bukan APY tetap ✗", tone: "bad" }
---

Jawaban singkat: dengan tarif pasar belakangan ini, TRX yang di-stake menghasilkan **~12% per tahun secara gabungan**,
sebelum biaya operator mana pun — kira-kira ~3,3% dari voting dan ~8,7% dari menyewakan energi (kadang disebut
*meminjamkan* energi; mekanismenya sama). Berikut wujudnya dalam TRX, menurut ukuran wallet, dan apa yang membuat angkanya
bergerak.

## Contoh hitungan: 100.000 TRX

- **Reward voting:** ~3.300 TRX/thn — sekitar 9 TRX masuk setiap hari, bisa diklaim sekali per 24 jam, dan baru
  berlipat majemuk jika ada yang mengklaim, men-stake ulang, dan memberi suara ulang setiap hari.
- **Sewa energi:** ~8.700 TRX/thn bersih — rata-rata ~24 TRX/hari, datang sebagai transfer pembayaran saat pesanan
  terpenuhi, bukan aliran yang rata.
- **Gabungan: ~12.000 TRX/thn**, atau ~1.000 TRX per bulan. Energi hampir tiga perempat dari total — karena itu "staking
  saja" meninggalkan sebagian besar uangnya di meja.

Angka bersih itu penting: order book menampilkan harga kotor, dan marketplace menyimpan 25–30% dari setiap transaksi. Semua
angka di atas sudah setelah potongan itu — hitungannya ada di
[perbandingan marketplace energi TRON](/id/learn/tron-energy-markets-compared/).

## Apa yang berubah menurut ukuran

| stake         | per tahun, kira-kira | catatannya                                          |
| ------------- | -------------------- | --------------------------------------------------- |
| 10.000 TRX    | ~1.100 TRX           | lebih sedikit tempat menerima ukuran pesanan Anda   |
| 100.000 TRX   | ~12.000 TRX          | tarif model — semua tempat terjangkau               |
| 1.000.000 TRX | ~120.000 TRX         | pesanan tersebar di beberapa tempat dan hari        |

Mekanisme di balik baris pertama: marketplace menetapkan ukuran pesanan minimum (TronSave ~100.000 energi per pesanan, TEM
~50.000), jadi stake kecil hanya bisa menjual di tempat yang menerima pesanan kecil — dan itu memangkas tarif efektif di
bawah model. Dari ~100.000 TRX semuanya terjangkau dan tarif model berlaku. Di ukuran paus, pertanyaannya beralih ke
kedalaman permintaan: energinya tetap terjual, hanya tersebar di lebih banyak pesanan dan tempat.

## Bonus dari efek majemuk

Tabel di atas sengaja memakai bunga sederhana — tarifnya sendiri bergerak lebih besar daripada tambahan dari efek majemuk,
dan kami lebih suka menyebut angka yang lebih rendah. Tetapi siklusnya memang berlipat majemuk: mesin men-stake ulang
seluruh saldo likuid wallet setiap hari — reward voting yang diklaim maupun pembayaran sewa yang masuk — jadi penghasilan
kemarin mulai menghasilkan hari ini. Dengan tarif model, pelipatan harian mengangkat ~12% nominal menjadi **~12,7%
efektif**; pada 1.000.000 TRX itu kira-kira **+7.500 TRX per tahun** di atas tabel. Itulah imbalan diam-diam dari disiplin
yang tidak pernah bolong sehari pun — persis hal yang pertama rusak saat siklusnya dijalankan dengan tangan.

## Apa yang menggerakkan tarifnya

Harga energi bergerak seperti pasar mana pun: naik saat lalu lintas USDT ramai dan permintaan transfer murah tumbuh, turun
saat lebih banyak TRX di-stake dan pasokannya melebar. Yang dibayar pembeli saat ini, penyedia demi penyedia dan jam demi
jam, ada di [harga energi TRON hari ini](/id/tron-energy-price/). Reward voting lebih stabil, tetapi juga bergeser
mengikuti total stake jaringan. Karena itu semua di sini adalah **model yang terus berubah, bukan janji APY** — cara jujur
membacanya adalah "inilah hasil mesin ini dengan harga sekarang", diukur ulang setiap hari.

## Melihat angka Anda sendiri

Hitungan umum ada batasnya — [dasbor](/id/tron-staking/#how) membaca stake Anda yang sebenarnya dan menunjukkan apa yang
dihasilkannya, dan setiap sewa yang dicatat didukung pembayaran on-chain yang bisa Anda verifikasi. Untuk mekanisme di balik
semua ini, mulailah dari [cara kerja sewa energi TRON](/id/learn/how-tron-energy-rental-works/).
