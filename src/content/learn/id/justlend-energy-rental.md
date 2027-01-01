---
title: "Sewa energi JustLend: cara kerja dan biaya yang sebenarnya"
description: "JustLend menyewakan energi TRON harian dengan tarif mengambang, 19,2% per tahun hari ini. Sewanya, depositnya, biaya panggilannya, dan kapan sepadan."
updated: 2026-12-24
publish: 2027-02-01
tags: ["energy", "markets"]
section: energy
order: 5
figure:
  title: "65.000 energi di JustLend, 24 Desember 2026"
  lines:
    - { l: "satu jam, habis terpakai", r: "sekitar 2,8 TRX" }
    - { l: "satu hari", r: "6,1 TRX" }
    - { l: "30 hari, satu transfer per hari", r: "108 TRX = 3,6 per transfer" }
    - { l: "cadangan yang kembali kepada Anda", r: "20 TRX atau lebih" }
    - { l: "dua panggilan kontrak", r: "mulai 1,4 TRX tambahan", tone: "bad" }
    - { l: "sewa di troniti, satu jam", r: "2,5 TRX", tone: "accent" }
---

**Jawaban singkat:** JustLend menyewakan energi dari pool TRX besarnya dengan tarif yang mengambang. Pada 24 Desember 2026 tarifnya **19,2% per tahun** dari TRX di balik energi
itu. Ini masuk akal jika Anda memakai energi **setiap hari selama berminggu-minggu**, atau butuh dalam jumlah besar. Untuk satu transfer USDT, biayanya lebih tinggi daripada sewa
biasa per jam, karena Anda juga membayar dua panggilan kontrak dan mengunci cadangan.

## Cara kerjanya

Anda tidak membeli unit energi. Anda menyewa sebuah stake: JustLend mendelegasikan sejumlah TRX yang di-stake ke alamat Anda, dan stake itu memberi energi yang terisi ulang selama 24
jam. Hari ini satu TRX yang di-stake memberi sekitar 9,74 energi per hari, jadi 65.000 energi butuh stake **6.674 TRX**. Anda tidak pernah memiliki atau memegang TRX itu. Anda membayar
sewanya.

Pembayaran yang Anda kirim terdiri dari tiga bagian:

- **Sewanya**, dihitung per detik dengan tarif saat itu. Tarifnya adalah yang lebih tinggi antara tarif langsung dan tarif yang diratakan, dan bergerak bersama permintaan. Selama
  empat minggu terakhir kami melihatnya antara 13,8% dan 26,5% per tahun.
- **Sewa satu hari tambahan**, ditahan karena energi yang terpakai butuh sehari untuk terisi ulang.
- **Cadangan setidaknya 20 TRX.** Cadangan ini kembali saat Anda mengakhiri sewanya sendiri.

Jadi sekitar **24 TRX keluar dari wallet Anda** untuk menyewa 65.000 energi selama satu jam, dan sebagian besar kembali saat Anda menutup pesanannya.

## Berapa biaya akhirnya

| 65.000 energi untuk | sewa pada 19,2% | per transfer USDT, satu per hari |
| --- | --- | --- |
| 1 jam, habis terpakai | 2,8 TRX | 2,8 TRX |
| 1 hari | 6,1 TRX | 6,1 TRX |
| 3 hari | 13,2 TRX | 4,4 TRX |
| 30 hari | 108 TRX | 3,6 TRX |

Hari terakhir energi yang Anda pakai tetap ditagih sampai terisi ulang, karena itu satu hari saja terlihat mahal.

**Lalu ada biaya panggilannya.** Menyewa adalah panggilan kontrak, begitu juga mengakhiri sewa: sekitar 69.300 dan 74.100 energi. Kontrak JustLend membayar sampai 90% dari itu dengan
energinya sendiri jika ada. Dalam 13 penyewaan yang kami baca, bagian pengguna berkisar dari 6.900 energi sampai 65.000. Jika Anda tidak punya energi, itu **0,7 sampai sekitar 6,5 TRX
per panggilan**, dua kali.

## Bandingkan dengan alternatifnya

Satu transfer USDT ke penerima yang memegang USDT:

| cara | TRX |
| --- | --- |
| membakar TRX | 6,43 |
| JustLend satu jam, dengan kedua panggilan | 4,2 atau lebih |
| [Sewa Energi TRON](/id/rent-tron-energy/), satu jam | 2,5 |
| penyedia termurah, rata-rata empat minggu | 1,49 |

Satu transfer **setiap hari** selama sebulan hasilnya lebih dekat. Pada 19,2%, JustLend berbiaya 3,6 TRX per transfer, masih lebih mahal daripada sewa per jam. JustLend menang saat
tarifnya turun: di bawah sekitar 13% per tahun, satu transfer harian berbiaya kurang dari 2,5 TRX. Pada batas bawah 8%, tempat tarif dasarnya berada sejak September 2025, biayanya akan
1,5 TRX. Jadi lihat tarifnya dulu. Kami mencatatnya setiap jam bersama enam penyedia lain ([harga sekarang](/id/tron-energy-price/)).

## Kapan JustLend pilihan yang tepat

- Anda memakai energi dalam jumlah stabil setiap hari, selama berminggu-minggu, dan tarifnya rendah.
- Anda butuh jutaan unit sekaligus: pool-nya yang terbesar di TRON, 1,45 miliar TRX di antaranya sedang disewakan.
- Anda lebih suka berhadapan dengan kontrak daripada perusahaan.

Dan kapan tidak: satu transfer sekarang, wallet dengan kurang dari 30 TRX, atau alamat yang tidak akan diurus siapa pun.

## Cara menyewa, dan cara agar cadangannya tidak hilang

1. Buka JustLend DAO, hubungkan wallet, dan pilih Energy Rental. Ketik alamat situsnya secara manual: situs penyewaan sering ditiru.
2. Masukkan penerima (wallet Anda atau wallet aktif lain, bukan kontrak), jumlahnya, dan waktunya, sampai 30 hari.
3. Periksa tarif, pembayaran di muka, dan bagian yang bisa kembali. Lalu tanda tangani.
4. **Akhiri sewanya sendiri saat selesai.** Sewa berjalan sampai Anda mengembalikan energinya, bukan sampai Anda berhenti memakainya.
5. **Jangan biarkan depositnya habis.** Saat deposit tidak lagi menutup sewanya, siapa pun boleh menutup pesanan itu dan mengambil cadangannya.

*Cara kami mengukur: tarif dan biayanya dibaca dari kontrak sewa JustLend, per jam sejak 27 November dan pada 24 Desember 2026; rumusnya dari dokumentasi pengembangnya. Panggilan: 13
penyewaan dan 6 pengembalian di 240 blok pada 22–24 Desember, plus dua pengembalian yang gagal.*
