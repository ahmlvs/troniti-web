---
title: "Cara memverifikasi apa yang bisa dilakukan izin TRON"
description: "Sebelum memberi active permission kepada siapa pun, baca izinnya: kunci, threshold, daftar operasi — apa yang dicek di tronscan, dan tanda bahayanya."
updated: 2026-08-04
tags: ["security", "basics"]
order: 7
figure:
  title: "baca izinnya, bukan janjinya"
  lines:
    - { l: "stake, voting, klaim", r: "perlu ✓", tone: "ok" }
    - { l: "delegasi, tarik kembali", r: "perlu ✓", tone: "ok" }
    - { l: "Transfer / Unfreeze", r: "jangan pernah ✗", tone: "bad" }
    - { l: "AccountPermissionUpdate", r: "jangan pernah ✗", tone: "bad" }
    - { l: "ada tambahan apa pun", r: "tinggalkan", tone: "accent" }
---

Setiap layanan yang mengoperasikan wallet TRON Anda — termasuk troniti — bekerja melalui **active permission**: izin on-chain yang
membolehkan kunci tertentu menjalankan daftar operasi tertentu di akun Anda. Iklannya bisa berkata apa saja. Izinnya berkata persis apa
yang tertulis di dalamnya.

Berikut cara membacanya sebelum Anda menandatangani — dan cara memeriksa izin yang sudah Anda berikan.

## Apa sebenarnya sebuah izin

Akun TRON punya satu **owner permission** (kunci Anda, kuasa penuh, termasuk kuasa mengubah izin) dan paling banyak delapan **active
permission**. Setiap active permission menetapkan tiga hal:

- **Kunci dan bobot** — siapa yang bisa menandatangani dengannya;
- **Threshold** — berapa total bobot yang dibutuhkan sebuah tanda tangan;
- **Operasi** — daftar persis jenis transaksi yang boleh dijalankan izin itu, disimpan on-chain sebagai bitmap. Bukan deskripsi.
  Sebuah daftar.

Tidak ada apa pun di luar daftar itu yang bisa ditandatangani dengan izin tersebut — jaringannya sendiri yang menolak. Karena itu
seluruh pertanyaan keamanannya menyusut menjadi satu latihan: *baca daftarnya*.

## Cara membacanya di tronscan

1. Buka halaman akun Anda di tronscan (tempel alamat Anda di pencarian).
2. Temukan bagian **Permissions** — di sana tercantum setiap active permission dengan nama, threshold, kunci, dan operasi yang sudah
   diterjemahkan.
3. Untuk setiap izin, periksa tiga hal:
   - **Kunci siapa di dalamnya** — satu kunci yang Anda kenali (milik operator), dengan threshold yang sama dengan bobotnya. Kunci
     tambahan yang tidak bisa Anda jelaskan adalah tanda berhenti.
   - **Operasi apa yang dibolehkan** — nama-namanya, satu per satu.
   - **Apakah ada tambahan yang menyelinap** — lihat di bawah.

Ingin berlatih dengan yang nyata?
[Ini akun sungguhan yang menjalankan izin persis lima operasi](https://tronscan.org/address/TTYhq9poiQzMsAuLz739SaKrwnmjiUuWPG/permissions)
— buka dan cocokkan daftarnya dengan artikel ini.

## Yang dibutuhkan operator — dan tidak lebih

Menjalankan stake, voting, dan sewa energi butuh persis lima operasi:

- `FreezeBalanceV2` — stake
- `VoteWitness` — voting
- `WithdrawBalance` — klaim reward
- `DelegateResource` — menyewakan energi
- `UnDelegateResource` — menariknya kembali

Itu seluruh perkakasnya. Masing-masing memindahkan nilai *di dalam* akun Anda atau kembali *ke dalamnya*. Tidak satu pun bisa mengirim
apa pun keluar.

## Tanda bahaya

- **`Transfer` / `TransferAsset`** — bisa mengirim TRX atau token Anda keluar. Tidak ada operator yang membutuhkannya. Sama sekali.
- **`UnfreezeBalanceV2`** — bisa melakukan unstake pokok Anda, langkah pertama untuk membawanya pergi. Tidak diperlukan untuk
  menjalankan hasil.
- **`AccountPermissionUpdate`** — bisa menulis ulang izinnya sendiri, termasuk menambahkan semua yang di atas. Memberikannya berarti
  menyerahkan akun.
- **`TriggerSmartContract`** — yang tidak mencolok. Terlihat teknis dan tidak berbahaya, padahal inilah operasi di balik setiap transfer
  TRC-20 — izin yang memilikinya bisa memindahkan **USDT** Anda. Operator imbal hasil tidak punya urusan dengannya.
- **Apa pun yang tidak bisa Anda sebutkan fungsinya.** Daftarnya memang dirancang persis; daftar yang tidak sepenuhnya Anda pahami adalah
  daftar yang tidak bisa dipercaya. Ada operasi tambahan — tinggalkan. Dan seharusnya sudah jelas: layanan yang sah tidak pernah meminta
  seed phrase Anda.

## Prinsip kecocokan persis

Bentuk terkuat dari pemeriksaan ini bukan "tidak ada operasi yang buruk", melainkan "**persis operasi yang diharapkan, bit demi bit**". Ada
256 kemungkinan jenis transaksi, dan daftar larangan tidak bisa mengantisipasi semuanya; daftar izin yang persis tidak bisa dikejutkan.
Begitulah [verifikasi kami sendiri bekerja](/id/tron-staking/#trust): izinnya harus cocok persis dengan kumpulan lima operasi itu, dan satu
bit tambahan saja membuatnya gagal.

## Membatalkannya

Owner key selalu lebih tinggi dari active permission mana pun. Menghapus izin adalah satu `AccountPermissionUpdate` yang ditandatangani
*Anda*, di wallet mana pun yang bisa mengubah izin — langsung berlaku, tanpa perlu kerja sama operator. (Apa yang terjadi pada stake Anda
setelahnya dibahas di [apakah menyewakan energi TRON aman?](/id/learn/is-renting-out-tron-energy-safe/))

Jangan percaya. Verifikasi — hanya dua menit membaca satu daftar.
