---
title: "Apakah menyewakan energi TRON aman?"
description: "Apa yang benar-benar keluar dari wallet Anda (tidak ada), yang bisa dan tidak bisa dilakukan delegasi, batas 30 hari, dan cara menilai pihak yang mengelola."
updated: 2026-08-01
tags: ["safety", "energy"]
order: 6
figure:
  title: "peta risiko"
  lines:
    - { l: "pokok TRX Anda", r: "tidak pernah berpindah ✓", tone: "ok" }
    - { l: "energi yang didelegasikan", r: "terpakai ≤ 30 hari" }
    - { l: "operator buruk, kasus terburuk", r: "hasil tertunda ✗", tone: "bad" }
    - { l: "operator menghilang", r: "delegasi berakhir ✓", tone: "ok" }
    - { l: "aturan praktis", r: "jangan kirim TRX ke siapa pun", tone: "accent" }
---

"Menyewakan" terdengar seperti meminjamkan uang Anda kepada orang lain. Padahal bukan — dan perbedaan itulah sebagian besar
jawabannya. Mari telusuri risiko yang sebenarnya, satu per satu, beserta batasnya.

## Apa yang benar-benar keluar dari wallet Anda

Tidak ada. Menyewakan energi adalah delegasi on-chain (`DelegateResource`): ia memberikan **pemakaian** energi Anda kepada alamat
lain untuk jangka waktu tertentu. TRX Anda tetap di-stake, di wallet Anda, tetap memberi suara, tetap milik Anda.

Penyewa tidak bisa memindahkan TRX Anda, tidak bisa memperpanjang kuncinya, tidak bisa meneruskan energinya ke orang lain, dan
tidak bisa menyentuh apa pun di akun Anda. Saat masanya habis, delegasinya berakhir sendiri — tidak ada tindakan yang diperlukan
dari kedua pihak.

## Risiko 1: sumber daya Anda sibuk untuk sementara

Delegasi mengunci bagian stake itu sampai masanya habis. Protokol membatasi kunci mana pun di **30 hari**; praktiknya transaksi
di marketplace jauh lebih pendek. Selama didelegasikan, bagian itu tidak bisa di-unstake dan energinya bukan milik Anda untuk
dipakai.

Perhatikan apa ini sebenarnya: bukan risiko kerugian — justru inilah layanan yang dibayar untuk Anda. Ini hanya penting untuk
perencanaan likuiditas: jika Anda mungkin perlu keluar cepat, ingat urutannya: masa delegasi dulu, lalu [masa tunggu unstake 14
hari dari TRON sendiri](/id/learn/tron-stake-2-0-explained/).

## Risiko 2: soal ekonomi, bukan kustodi

Anda bisa menyewakan energi dengan harga yang buruk. Order book menampilkan harga **kotor** — marketplace menyimpan sebagian dari
setiap transaksi, biasanya 25–30% — dan tarifnya mengikuti penawaran dan permintaan. Menyewakan terlalu murah, atau membaca harga
kotor sebagai bersih, diam-diam menggerus hasilnya.
([Cara kerja pasar dan hitungannya.](/id/learn/how-tron-energy-rental-works/))

Semua ini tidak menyentuh pokok Anda. Yang bergerak hanya angka hasilnya.

## Risiko 3: siapa pun yang mengoperasikan untuk Anda

Menyewakan sendiri memang aman sejak rancangannya — tetapi itu pekerjaan harian, jadi banyak pemegang menyerahkannya kepada
operator. Saat itu seluruh pertanyaannya menjadi: **apa persisnya yang Anda tandatangani?**

Izin operator yang aman hanya membolehkan lima operasi — stake, voting, klaim, delegasi, tarik kembali — dan tidak lebih. Tanpa
`Transfer`. Tanpa `UnfreezeBalanceV2`. Tanpa `AccountPermissionUpdate`. Izinnya bisa diperiksa on-chain dan bisa dicabut dengan
kunci Anda sendiri kapan saja. ([Ini izin kami, sebagai contoh nyata.](/id/tron-staking/#trust))

Dengan izin berbentuk seperti itu, kasus terburuknya sempit:

- **Operator diretas** — penyerang tetap tidak bisa memindahkan dana; paling jauh ia menunda sebagian hasil sumber daya Anda,
  dibatasi oleh batas 30 hari.
- **Operator menghilang** — delegasinya berakhir sendiri, dan stake Anda kembali menghasilkan reward voting biasa sampai Anda
  mencabut izinnya atau mengelolanya sendiri.

Sebaliknya, tanda bahaya: layanan yang meminta hak penarikan atau unstake, ingin "memegang" TRX Anda, atau meminta seed phrase.
Tinggalkan — tidak satu pun dari itu dibutuhkan untuk mengoperasikan sebuah stake.

## Risiko 4: yang tidak bisa dilindungi apa pun

Bagian yang jujur. Menyewakan energi tidak melindungi dari harga TRX — modal Anda tetap dalam TRX. Dan tarif sewa adalah pasar:
jika total energi dari stake tumbuh lebih cepat daripada lalu lintas USDT, tarifnya turun. Itu naik turunnya hasil, bukan lubang
keamanan.

Satu aturan keamanan yang sungguh penting, karena penipu menyukai bidang ini: **menyewakan energi tidak pernah mengharuskan Anda
mengirim TRX ke siapa pun.** "Biaya aktivasi", "pembayaran buka kunci", atau "deposit untuk mulai menghasilkan" hanyalah pencurian
dengan beberapa langkah tambahan.

## Lima pertanyaan untuk layanan mana pun

1. Bisakah ia mentransfer dana saya? — harus *tidak, dan bisa dibuktikan*.
2. Bisakah ia melakukan unstake pokok saya? — *tidak*.
3. Bisakah ia mengubah izin akun saya? — *tidak*.
4. Bisakah saya memverifikasi semua itu on-chain, sendiri? — *ya*.
5. Apa yang terjadi jika layanannya hilang besok? — *delegasi berakhir, stake kembali ke voting biasa, tidak ada yang tertahan*.

Jika sebuah layanan tidak bisa menjawab kelimanya dalam satu layar, itulah jawabannya. Jangan percaya — verifikasi.
