---
title: "Berapa energi dari 1 TRX yang di-stake, dan berapa stake per transfer"
description: "Satu TRX yang di-stake memberi sekitar 9,74 energi per hari. Satu transfer USDT harian butuh stake 6.600 TRX. Rumus, tabel, dan kapan sewa lebih murah."
updated: 2026-12-24
publish: 2027-02-18
tags: ["energy", "staking"]
section: energy
order: 4
figure:
  title: "energi dari staking, 24 Desember 2026"
  lines:
    - { l: "1 TRX", r: "9,74 energi per hari" }
    - { l: "satu transfer USDT per hari", r: "6.601 TRX" }
    - { l: "ke alamat tanpa USDT", r: "13.378 TRX", tone: "bad" }
    - { l: "10.000 TRX", r: "97.387 energi per hari" }
    - { l: "menyewa untuk transfer yang sama", r: "2,5 TRX", tone: "accent" }
---

**Jawaban singkat:** pada 24 Desember 2026 satu TRX yang di-stake untuk energi memberi **9,74 energi per hari**. Transfer USDT ke orang yang memegang USDT butuh 64.285 energi, jadi satu transfer gratis per hari butuh stake
**sekitar 6.600 TRX**. Jika penerimanya tidak punya USDT, sekitar 13.400.

## Berapa energi dari stake Anda

| di-stake untuk energi | energi per hari | transfer USDT per hari |
| --- | --- | --- |
| 1.000 TRX | 9.739 | 15% dari satu |
| 6.601 TRX | 64.285 | 1 |
| 10.000 TRX | 97.387 | 1,5 |
| 50.000 TRX | 486.935 | 7,6 |
| 100.000 TRX | 973.870 | 15 |
| 1.000.000 TRX | 9.738.700 | 151 |

Transfernya ke penerima yang memegang USDT. Bagi dua angkanya untuk yang tidak.

## Rumusnya

Energi Anda per hari = **180 miliar × stake Anda ÷ stake semua orang untuk energi**.

Jaringan membagikan 180 miliar energi per hari, selalu sama. Pada 24 Desember 18,48 miliar TRX di-stake untuk energi, dan 180 ÷ 18,48 adalah 9,74. Saat orang lain men-stake lebih banyak, bagian Anda mengecil: angkanya
berubah sedikit setiap hari. Akhir Juli 2026 angkanya 9,60.

Bandwidth bekerja dengan cara yang sama dari pool-nya sendiri: 43,2 miliar per hari dibagi 26,65 miliar TRX, atau **1,62 per TRX**. Satu transfer USDT butuh 345, jadi jika 600 gratis per hari tidak cukup, setiap transfer
tambahan butuh sekitar 213 TRX yang di-stake untuk bandwidth.

## Tiga hal yang mengejutkan orang

- **Energi tidak menumpuk.** Angkanya adalah batas atas. Jika sebulan tidak dipakai, Anda tetap hanya punya jatah satu hari.
- **Pulihnya selama 24 jam, bukan pada tengah malam.** Habiskan semuanya pada tengah hari, dan pada pukul enam sore seperempatnya sudah kembali.
- **Kurang bukan berarti nol.** Jika transfer butuh lebih dari yang Anda punya, jaringan mengambil yang ada dan membakar TRX untuk sisanya.

## Stake atau sewa?

TRX yang di-stake tidak dibelanjakan: Anda bisa mengambilnya kembali setelah menunggu 14 hari. Tetapi itu uang yang bisa bekerja. Stake 6.601 TRX bernilai sekitar $1.900 pada $0,287.

Stake yang sama mendapat reward voting, apa pun pilihannya. Energinya, jika tidak Anda pakai, bisa disewakan dengan hasil sekitar 8,7% per tahun, atau 574 TRX. Jadi memakai energi sendiri berarti kehilangan uang sewa yang
tidak Anda terima:

| Anda mengirim | biaya energi sendiri, per transfer | biaya menyewa |
| --- | --- | --- |
| setiap hari | 1,6 TRX | 2,5 TRX |
| 230 kali setahun | 2,5 TRX | 2,5 TRX |
| seminggu sekali | 11 TRX | 2,5 TRX |
| sebulan sekali | 48 TRX | 2,5 TRX |

**Mengirim hampir setiap hari dan memang menyimpan TRX: stake.** Mengirim sesekali: [sewa energi untuk satu jam](/id/rent-tron-energy/), 2,5 TRX untuk 65.500, dan biarkan TRX-nya menghasilkan.

## Jika Anda sudah punya stake

- Periksa **untuk apa** stake itu. Stake untuk bandwidth tidak memberi energi, dan pilihannya dibuat di setiap stake.
- Energi yang tidak Anda pakai bisa [dipinjamkan ke wallet lain](/id/learn/delegate-tron-energy/) atau disewakan ([berapa hasilnya](/id/learn/how-much-does-tron-energy-rental-pay/)).
- Jangan lupa voting: TRX yang sama juga menghasilkan sekitar 3,3% per tahun
  ([siapa yang dipilih](/id/learn/tron-super-representatives-voting-rewards/)).

*Cara kami mengukur: total energi, total stake, dan harga jaringan, dibaca dari jaringan pada 24 Desember 2026. Hasil sewa 8,7% per tahun adalah angka perencanaan untuk wallet yang kami kelola sendiri, setelah potongan
marketplace.*
