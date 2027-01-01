---
title: "Cara cek wallet USDT TRC20: saldo, riwayat, pembekuan, dan risiko"
description: "Alamat TRON mana pun bisa dibaca siapa saja. Cara melihat USDT-nya, apa yang dicek sebelum mengirim atau menerima uang, dan membedakan USDT asli dari palsu."
updated: 2026-12-24
publish: 2027-03-18
tags: ["safety", "basics"]
section: safety
order: 2
figure:
  title: "yang diperlihatkan sebuah alamat kepada semua orang"
  lines:
    - { l: "saldo USDT dan TRX", r: "ya", tone: "ok" }
    - { l: "setiap transfer, masuk dan keluar", r: "ya", tone: "ok" }
    - { l: "dibekukan Tether atau tidak", r: "ya", tone: "ok" }
    - { l: "siapa pemiliknya", r: "tidak", tone: "bad" }
    - { l: "waktu untuk mengecek", r: "2 menit, gratis", tone: "accent" }
---

**Jawaban singkat:** tempel alamatnya di [Tronscan](https://tronscan.org). Anda akan melihat saldo USDT dan TRX-nya, semua transfernya, kapan alamat itu aktif, dan energi yang dimilikinya. Anda tidak butuh akun dan tidak perlu menghubungkan wallet. Nama pemiliknya tidak akan terlihat.

## Sebelum mengirim USDT: satu kali lihat menghemat separuh biaya

Buka alamat penerima dan lihat saldo USDT-nya.

- **Ada USDT:** transfernya butuh 64.285 energi, atau membakar 6,43 TRX.
- **Nol USDT:** 130.285 energi, atau 13,03 TRX.

Jadi cek dulu sebelum [menyewa energi](/id/rent-tron-energy/): 2,5 TRX untuk kasus pertama, 5 untuk yang kedua. Jika alamatnya baru dan kosong padahal seharusnya milik pelanggan lama, berhenti dan tanyakan: bisa jadi alamatnya salah.

## Sebelum bertransaksi dengan orang asing: lima pengecekan

1. **Apakah dibekukan?** Kontrak USDT menjawabnya dalam satu menit ([cara mengeceknya](/id/learn/usdt-blacklist-check-frozen-address/)). USDT yang dikirim ke alamat yang dibekukan akan tertahan.
2. **Berapa umurnya?** Lihat tanggal transfer pertamanya. "Exchange dengan pengalaman lima tahun" yang memakai alamat dari minggu lalu sedang berbohong.
3. **Seperti apa riwayatnya?** Pembayaran rutin dengan jumlah berbeda-beda terlihat seperti orang atau bisnis. Banyak uang masuk yang langsung keluar seluruhnya terlihat seperti alamat perantara.
4. **Apakah ada labelnya?** Tronscan menandai banyak exchange dan layanan, serta beberapa alamat yang dilaporkan karena penipuan. Tidak adanya label tidak membuktikan apa pun.
5. **Siapa yang mengendalikannya?** Di bagian permissions akun itu, owner key seharusnya alamat itu sendiri. Jika alamat lain, orang lain yang menentukan ([mengapa ini penting](/id/learn/tron-multisig-scam/)).

Ini petunjuk, bukan bukti. Riwayat yang bersih tidak menjadikan transaksinya aman, dan berdagang dengan orang asing paling baik dilakukan lewat layanan yang menahan uangnya sampai kedua pihak mengonfirmasi.

## Apakah USDT-nya asli?

Siapa pun bisa menerbitkan token bernama USDT, dengan logo yang sama. Sebelum menyerahkan barang, lihat dua hal:

- **Kontrak** tokennya adalah `TR7NHqjeKQxGTCi8q8ZY4pL8otSzgjLj6t`. Selain itu bukan USDT di TRON.
- **Transfernya terkonfirmasi**, dengan hasil Success ([cara membacanya](/id/learn/check-usdt-trc20-transaction-tronscan/)).

"Flash USDT", "USDT yang hilang dalam 90 hari", dan program yang menjualnya semuanya penipuan: yang Anda dapat adalah token tak bernilai atau tidak ada sama sekali.

## Cek juga alamat Anda sendiri

- **USDT hilang.** Lihat transfer keluarnya. Jika ada yang bukan Anda lakukan, seseorang memegang frasa pemulihan Anda atau sebuah [approval](/id/learn/revoke-tron-token-approval/). Pindahkan sisanya ke wallet baru.
- **Saldo di Tronscan dan di wallet berbeda.** Tronscan yang benar. Di wallet, tambahkan token USDT (TRC20).
- **Transfer masuk sangat kecil dari alamat tak dikenal.** Jangan dibalas dan jangan salin alamatnya ([untuk apa transfer itu](/id/learn/usdt-trc20-address/)).

## Yang dilihat orang lain tentang Anda

Setiap orang yang Anda bayar bisa membuka alamat Anda dan melihat berapa yang Anda pegang dan siapa yang Anda bayar. Jika ini mengganggu, simpan tabungan di satu alamat dan lakukan pembayaran dari alamat lain. Jangan memindahkan uang di antara keduanya tepat sebelum pembayaran:
kaitannya terlihat.

*Sumber: energi per transfer diukur dari 19.661 transfer USDT pada 22–24 Desember 2026. Sisanya adalah data publik yang ditampilkan explorer TRON mana pun.*
