---
title: "Cara mencabut approval USDT di TRON (dan cek siapa yang bisa mengambil token Anda)"
description: "Approval membolehkan kontrak mengambil USDT dari wallet Anda, kadang tanpa batas. Cara melihatnya di Tronscan, mencabutnya, dan biayanya: 3,38 TRX."
updated: 2026-12-24
publish: 2027-04-01
tags: ["security", "safety"]
section: safety
order: 7
figure:
  title: "approval di TRON"
  lines:
    - { l: "yang dibolehkan sebuah approval", r: "mengambil USDT Anda nanti, tanpa bertanya", tone: "bad" }
    - { l: "yang tanpa batas", r: "13 dari 42 dalam sampel kami", tone: "bad" }
    - { l: "cabut = ubah menjadi 0", r: "33.764 energi, 3,38 TRX", tone: "ok" }
    - { l: "apakah transfer biasa membutuhkannya", r: "tidak", tone: "ok" }
    - { l: "menghentikan pencurian yang sudah terjadi", r: "tidak", tone: "accent" }
---

**Jawaban singkat:** buka alamat Anda di [Tronscan](https://tronscan.org), temukan daftar **approval**, dan ubah menjadi nol yang tidak Anda kenali atau tidak lagi Anda pakai. Masing-masing adalah transaksi kecil: 33.764 energi, atau sekitar 3,38 TRX jika Anda tidak punya energi. Jika USDT sudah diambil tanpa persetujuan
Anda, pindahkan dulu sisanya ke wallet baru, baru cabut.

## Apa itu approval

Approval adalah persetujuan Anda agar alamat lain boleh mengambil sebuah token dari wallet Anda. Anda menandatanganinya sekali, dan setelah itu ia bisa mengambil tokennya **tanpa bertanya kepada Anda**, sampai batas yang Anda tandatangani. Exchange yang dibangun di atas kontrak (SunSwap dan lainnya) membutuhkannya. Transfer
biasa tidak.

Bahayanya ada pada dua kata: **tanpa batas** dan **terlupakan**. Di blok yang kami baca, 13 dari 42 approval sama sekali tidak punya batas, dan hanya dua yang berupa pencabutan. Approval tanpa batas yang ditandatangani dua tahun lalu masih berlaku hari ini, juga untuk USDT yang Anda terima besok.

Penipu tidak butuh frasa pemulihan Anda jika Anda menandatangani approval untuk mereka. Biasanya disembunyikan di balik "hubungkan wallet untuk mengecek USDT Anda", "klaim airdrop", atau "terima energi".

## Cara mengecek

1. Buka alamat Anda di [Tronscan](https://tronscan.org). Ketik alamat situsnya secara manual: banyak tiruan menawarkan "cabut approval".
2. Di akun itu, buka bagian token dan temukan **Approval**.
3. Untuk setiap baris lihat tiga hal: **siapa** yang boleh mengambil, **token apa**, **berapa banyak**. "Unlimited" dan alamat tanpa nama adalah yang pertama harus disingkirkan.

Untuk melihat, Anda tidak perlu menghubungkan wallet, hanya untuk mengubah sesuatu.

## Cara mencabut

1. Hubungkan wallet di Tronscan.
2. Tekan Revoke (atau ubah jumlahnya menjadi 0) di samping approval itu.
3. **Lihat layar konfirmasinya:** operasinya `approve`, kontraknya USDT (`TR7NHqjeKQxGTCi8q8ZY4pL8otSzgjLj6t`), jumlahnya **0**. Jika ada angka lain, tolak.
4. Tanda tangani, tunggu satu menit, dan segarkan daftarnya.

| | energi | dibakar tanpa energi |
| --- | --- | --- |
| approval pertama | 99.764 | 9,98 TRX |
| mengubah atau mencabutnya | 33.764 | 3,38 TRX |

Plus 0,345 TRX untuk bandwidth jika 600 gratis hari ini habis. Jika mencabut beberapa, [sewa energi dulu](/id/rent-tron-energy/): 65.500 cukup untuk satu dan sebagian besar yang kedua, 131.000 cukup untuk tiga.

## Jika USDT sudah mulai menghilang

1. **Lihat bagaimana ia keluar.** Di Tronscan buka transfer keluarnya. Jika transaksinya ditandatangani **alamat lain**, itu approval. Jika ditandatangani **alamat Anda**, seseorang memegang frasa pemulihan Anda, dan mencabut approval tidak akan membantu.
2. **Pindahkan sisanya dulu**, ke wallet dengan frasa pemulihan baru. Program pencuri lebih cepat daripada daftar approval.
3. **Baru cabut**, jika Anda masih ingin memakai alamat itu.
4. **Simpan TXID-nya** untuk polisi, untuk Tether, dan untuk exchange tujuan uang itu
   ([apa yang bisa dipulihkan](/id/learn/usdt-sent-to-wrong-address-or-network/)).

Mencabut tidak mengembalikan apa pun. Itu hanya menutup pintunya.

## Agar Anda lebih jarang membutuhkannya

- **Setujui jumlah yang persis**, bukan "unlimited". Kebanyakan wallet membolehkan Anda mengubah angkanya.
- **Simpan tabungan di alamat yang tidak pernah terhubung ke situs mana pun**, dan pakai alamat lain untuk swap.
- **Untuk menerima USDT, TRX, atau energi, Anda tidak menandatangani apa pun.** Jika ada yang meminta, itu pencurian.
- Lihat daftarnya setiap beberapa bulan.
- **Izin akun** yang diubah adalah jenis jebakan lain: [penipuan multisig](/id/learn/tron-multisig-scam/).

*Cara kami mengukur: 42 approval USDT di 240 blok pada 22–24 Desember 2026: 37 yang pertama dengan 99.764 energi, empat perubahan dengan 33.764, dan satu yang gagal karena kekurangan energi. Harga burn 100 SUN per unit.*
