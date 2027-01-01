---
title: "Cara mendelegasikan energi TRON ke wallet lain, dan cara menariknya kembali"
description: "TRX yang di-stake bisa meminjamkan energinya ke alamat aktif mana pun. Caranya di Tronscan, berapa TRX yang didelegasikan, arti kunci, dan risikonya."
updated: 2026-12-24
publish: 2027-03-29
tags: ["energy", "staking"]
section: energy
order: 6
figure:
  title: "mendelegasikan energi, 24 Desember 2026"
  lines:
    - { l: "untuk satu transfer USDT per hari", r: "6.601 TRX dari stake Anda" }
    - { l: "TRX Anda", r: "tetap di-stake di wallet Anda", tone: "ok" }
    - { l: "penerima bisa memindahkan TRX Anda", r: "tidak", tone: "ok" }
    - { l: "tanpa kunci", r: "tarik kembali kapan saja", tone: "ok" }
    - { l: "dengan kunci", r: "bawaannya 3 hari, sampai 30", tone: "bad" }
    - { l: "biaya", r: "281 bandwidth, biasanya gratis", tone: "accent" }
---

**Jawaban singkat:** jika Anda punya TRX yang di-stake untuk energi, Anda bisa meminjamkan energinya ke alamat lain dalam satu transaksi. TRX-nya tetap di wallet Anda dan terus mendapat reward voting. Penerima hanya mendapat energinya dan tidak pernah bisa memindahkan koin Anda. Tanpa kunci, Anda bisa menarik
energinya kembali kapan saja.

## Yang Anda butuhkan

- **TRX yang di-stake untuk energi** di Stake 2.0. Stake untuk bandwidth tidak memberi energi, dan stake lama dari Stake 1.0 tidak bisa dipakai.
- **Penerima yang aktif.** Alamatnya harus pernah menerima TRX setidaknya sekali. Alamat itu tidak boleh kontrak, dan tidak boleh milik Anda yang sama.
- **Energi yang bebas.** Yang baru saja Anda pakai belum tersedia sampai pulih, dalam 24 jam.

## Berapa yang didelegasikan

Anda memilih jumlah **TRX**, bukan energi. Pada 24 Desember 2026 satu TRX membawa 9,74 energi per hari:

| penerima harus mendapat | delegasikan |
| --- | --- |
| 65.000 energi (transfer ke pemegang USDT) | 6.674 TRX |
| 131.000 energi (ke alamat tanpa USDT) | 13.452 TRX |
| 500.000 energi | 51.342 TRX |

Energinya terisi ulang setiap 24 jam selama delegasinya berlaku. Rasionya berubah sedikit setiap hari, jadi tambahkan satu atau dua persen.

## Langkah demi langkah di Tronscan

1. Buka [Tronscan](https://tronscan.org) dan hubungkan wallet Anda. Ketik alamat situsnya secara manual.
2. Di akun Anda, buka Resources, bagian Stake 2.0, dan temukan energi Anda.
3. Pilih mendelegasikan ke orang lain. Masukkan alamat penerima dan jumlahnya.
4. **Perhatikan tombol kuncinya (lock).** Jika aktif, Anda tidak bisa menarik energinya sampai waktunya habis, 3 hari kecuali Anda menetapkan yang lain. Jika meminjamkan ke wallet sendiri, biarkan mati.
5. Tanda tangani. Dalam beberapa detik penerima melihat energinya.

Di TronLink hal yang sama ada di bagian staking. Transaksinya memakai sekitar 281 bandwidth, biasanya tertutup oleh 600 gratis.

## Cara menariknya kembali

Di tempat yang sama tekan Reclaim (atau Undelegate) dan pilih penerimanya. Ada satu jebakan: **jika penerima baru saja memakai energinya, energi itu kembali kepada Anda dalam keadaan kosong** dan terisi ulang selama 24 jam, seolah-olah Anda sendiri yang memakainya.

Peminjaman tidak berakhir sendiri. Saat kuncinya habis, delegasinya tetap ada sampai Anda menariknya. Jika Anda lupa, penerima terus memakai energi Anda.

## Sebelum mendelegasikan ke orang lain

- **Mereka tidak bisa menyentuh TRX Anda.** Delegasi tidak memberi tanda tangan maupun izin.
- **Mereka bisa menahan energi Anda sampai kuncinya berakhir.** Pakai kunci hanya jika Anda dibayar untuk itu.
- **Anda tidak bisa unstake bagian itu** sampai energinya Anda tarik kembali, dan setelah itu baru [14 harinya](/id/learn/unstake-trx/) dimulai.
- **"Kirim energinya dulu, nanti saya bayar"** adalah permintaan dari orang asing. Anda tidak punya cara menagih pembayarannya.
- Jika seseorang meminta **tanda tangan atau izin** "untuk menerima energi", berhenti: penerima tidak perlu melakukan apa-apa.

## Pinjamkan, atau hasilkan darinya

Mendelegasikan ke wallet kedua Anda sendiri menghemat biayanya. Energi yang tidak pernah Anda pakai bisa **disewakan**: pembeli membayarnya lewat marketplace, sekitar 8,7% per tahun dari stake setelah potongan marketplace
([berapa hasilnya](/id/learn/how-much-does-tron-energy-rental-pay/), [cara mengerjakannya sendiri](/id/learn/how-to-rent-out-tron-energy/)). [Staking TRON](/id/tron-staking/) mengerjakan peminjaman, penarikan kembali, dan voting untuk Anda, gratis, dan dengan izin yang tidak bisa memindahkan TRX Anda.

Dan jika sebuah wallet hanya butuh energi hari ini, lebih sederhana [membelinya untuk alamat itu](/id/buy-tron-energy/) daripada men-stake.

*Cara kami mengukur: energi per TRX dan batas jaringan dibaca dari jaringan pada 24 Desember 2026. Ukuran transaksi adalah median dari 17.047 delegasi di blok 22–24 Desember. Aturannya dari dokumentasi TRON tentang delegasi.*
