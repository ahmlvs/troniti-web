---
title: "Super representative TRON: siapa yang dipilih dan berapa hasil voting"
description: "Voting untuk super representative TRON menghasilkan sekitar 3,0–3,3% per tahun dari TRX yang di-stake. Hasil tiap SR, dan dua pilihan yang membayar nol."
updated: 2026-12-24
publish: 2027-02-08
tags: ["staking", "basics"]
section: earn
order: 9
figure:
  title: "reward voting per tahun, 24 Desember 2026"
  lines:
    - { l: "super representative terbaik", r: "3,33%", tone: "ok" }
    - { l: "yang terbesar, peringkat 1", r: "3,14%" }
    - { l: "terendah di antara 27", r: "3,00%" }
    - { l: "yang menyimpan 100%", r: "0%", tone: "bad" }
    - { l: "di-stake, tetapi tidak voting", r: "0%", tone: "bad" }
    - { l: "jika energinya juga disewakan", r: "sekitar 12%", tone: "accent" }
---

**Jawaban singkat:** jika Anda men-stake TRX dan memberi suara, Anda mendapat sekitar **3,3% per tahun** dari hampir semua super representative yang baik. Jarak antara yang terbaik dan terburuk
dari 27 itu hanya sepertiga persen. Yang benar-benar merugikan adalah **tidak memberi suara sama sekali**, atau memilih kandidat yang menyimpan 100% reward. Keduanya membayar nol.

## Apa tugas super representative

27 super representative (SR) bergiliran membuat blok TRON. Pemegang TRX memilih mereka: setiap TRX yang di-stake memberi satu suara. Sebagai imbalannya jaringan membayar para pemilih, blok demi
blok:

- **128 TRX per blok** dibagi di antara 127 kandidat dengan suara terbanyak, sebanding dengan suaranya;
- **8 TRX per blok** untuk SR yang membuatnya. Hanya 27 teratas yang membuat blok.

Setiap kandidat menyimpan sebagian, disebut **brokerage**, dan sisanya untuk para pemilih. Brokerage bersifat publik, dan bisa berubah kapan saja.

## Yang mereka bayar pada 24 Desember 2026

| super representative | peringkat | menyimpan | hasil pemilih per tahun |
| --- | --- | --- | --- |
| okcoin.jp | 26 | 5% | 3,330% |
| metaversehome | 17 | 0% | 3,329% |
| tronspark.com | 18 | 2% | 3,329% |
| nansen.ai | 25 | 5% | 3,329% |
| Binance | 24 | 5% | 3,309% |
| OKX | 21 | 4% | 3,303% |
| p2p.org | 19 | 5% | 3,255% |
| Kraken | 27 | 10% | 3,215% |
| Poloniex | 1 | 0% | 3,138% |
| t.network | 2 | 5% | 3,000% |

Ini adalah reward untuk voting dari wallet Anda sendiri, bukan suku bunga produk "Earn" milik perusahaan yang sama.

**Mengapa yang terbesar membayar lebih sedikit?** Setiap SR membuat jumlah blok yang kira-kira sama. 8 TRX per blok itu dibagi di antara pemilihnya, jadi makin banyak suara sebuah SR, makin kecil
bagian setiap pemilih. Begitulah SR yang menyimpan 5% masih bisa membayar lebih daripada yang tidak menyimpan apa-apa.

Untuk 10.000 TRX, selisih antara baris pertama dan terakhir adalah 33 TRX per tahun. Tidak memberi suara merugikan 333.

## Dua pilihan yang membayar nol

- **Sudah stake, lupa voting.** Staking memberi Anda suara tetapi tidak menggunakannya. Di TronLink dan Tronscan, voting adalah langkah terpisah.
- **Kandidat dengan brokerage 100%.** Yang berada di peringkat 28 hari itu menyimpan semuanya. Lihat brokerage-nya sebelum mengonfirmasi.

## Cara voting

1. Stake TRX, untuk energi atau untuk bandwidth. Keduanya memberi satu suara per TRX.
2. Di wallet Anda atau di [Tronscan](https://tronscan.org), buka daftar super representative, pilih satu, dan berikan semua suara Anda. Suaranya bisa dibagi, tetapi hampir tidak ada alasannya.
3. Suaranya dihitung mulai siklus enam jam berikutnya.
4. **Klaim reward-nya sendiri.** Reward menunggu sampai Anda melakukannya, dan Anda bisa mengklaim sekali setiap 24 jam.
5. Stake reward-nya dan **voting lagi**. Stake baru menambah suara yang belum digunakan sampai Anda memberikannya, dan setiap voting baru menggantikan yang lama, jadi masukkan jumlah penuhnya.

Voting tidak mengunci TRX Anda lebih dari stake-nya, dan SR tidak pernah mendapat akses ke koin Anda. Menarik sebagian stake menghapus porsi suara yang sama
([cara kerja unstake](/id/learn/unstake-trx/)).

## Seberapa sering mengecek pilihan Anda

Sebulan sekali cukup. Periksa tiga hal: SR itu masih di antara 27 teratas, brokerage-nya tidak naik, dan hasilnya dekat dengan yang terbaik. Janji membayar lebih kepada pemilih di luar jaringan
hanya bergantung pada janjinya.

## Voting adalah bagian yang lebih kecil

TRX yang sama juga memberi energi, dan energi bisa disewakan. Voting menghasilkan sekitar 3,3% per tahun dan sewanya sekitar 8,7% lagi
([dari mana angkanya](/id/learn/how-much-does-tron-energy-rental-pay/)). Mengerjakannya sendiri berarti mengklaim, men-stake, voting, dan menyewakan setiap hari.
[Staking TRON](/id/tron-staking/) dari troniti mengerjakan semuanya dari wallet Anda sendiri, gratis, dan setiap hari memilih SR yang membayar paling baik.

*Cara kami mengukur: peringkat, suara, dan brokerage dibaca dari jaringan pada 24 Desember 2026, 16:00 UTC. Hasil tahunan adalah reward per suara per hari dikali 365, tanpa efek majemuk.*
