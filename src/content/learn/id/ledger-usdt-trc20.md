---
title: "Ledger dan USDT TRC20: menerima, mengirim, dan berapa TRX yang dibutuhkan"
description: "Ledger mendukung USDT di TRON. Mengapa USDT tidak muncul, mengapa mengirim butuh TRX, apakah perlu 100 TRX seperti saran Ledger, dan cara lebih hemat."
updated: 2026-12-24
publish: 2027-03-22
tags: ["fees", "basics"]
section: move
order: 5
figure:
  title: "USDT TRC20 di Ledger"
  lines:
    - { l: "menerima USDT", r: "gratis, 0 TRX", tone: "ok" }
    - { l: "sebelum USDT muncul", r: "alamatnya butuh sedikit TRX", tone: "bad" }
    - { l: "mengirim tanpa energi", r: "6,43 atau 13,03 TRX", tone: "bad" }
    - { l: "saran Ledger untuk disimpan", r: "100 TRX" }
    - { l: "satu transfer dengan energi", r: "sekitar 3 TRX", tone: "accent" }
---

**Jawaban singkat:** Ledger bisa menyimpan, menerima, dan mengirim USDT TRC20. Anda butuh aplikasi Tron di perangkatnya dan akun Tron di aplikasi Ledger. Akun itu harus menerima sedikit TRX sebelum USDT Anda terlihat. Biaya mengirimnya sama seperti dari wallet lain: 6,43 atau 13,03 TRX tanpa
energi, atau sekitar 2,85 TRX jika Anda menyewa energi dulu.

## Siapkan dan terima

1. Pasang aplikasi **Tron** di perangkat melalui aplikasi Ledger sendiri (Ledger Wallet, dulu Ledger Live).
2. Tambahkan akun Tron. Alamatnya diawali `T`.
3. **Kirim sedikit TRX ke sana dulu.** Halaman bantuan Ledger menyebut setidaknya 0,1 TRX mengaktifkan akunnya. Tanpa itu, aplikasi tidak menampilkan token akun tersebut, meskipun USDT-nya sudah tiba.
4. Tekan Terima (Receive), dan **bandingkan alamat di layar perangkat** dengan yang di aplikasi. Inilah alasan punya hardware wallet: virus bisa mengubah alamat di komputer, tetapi tidak di perangkatnya.
5. Kirim USDT ke sana dengan jaringan TRC20. USDT-nya muncul sendiri di bawah akun Tron.

**USDT sudah tiba tetapi saldonya nol?** Lihat alamatnya di [Tronscan](https://tronscan.org). Jika USDT-nya ada di sana, berarti aman, dan akunnya hanya butuh TRX pertamanya.

## Kirim, dan bayar lebih murah

Transfer USDT butuh 64.285 energi, atau 130.285 jika penerima tidak punya USDT. Akun Ledger tidak punya energi sendiri, jadi jaringan membakar TRX.

| | dibakar tanpa energi | dengan energi sewaan |
| --- | --- | --- |
| penerima punya USDT | 6,43 TRX | 2,5 TRX |
| penerima tanpa USDT | 13,03 TRX | 5 TRX |
| bandwidth, jika 600 gratis hari ini habis | 0,345 TRX | 0,345 TRX |

Cara menyewanya untuk Ledger:

1. Dari akun Tron yang sama di Ledger, kirim 2,5 atau 5 TRX di [Sewa Energi TRON](/id/rent-tron-energy/). Itu transfer TRX biasa; tidak ada yang perlu dihubungkan dan tidak ada lagi yang perlu ditandatangani.
2. Dalam sekitar 15 detik energinya ada di alamat Ledger Anda. Energinya bertahan satu jam.
3. Kirim USDT-nya. Periksa penerima dan jumlahnya di layar perangkat.

## Apakah Anda butuh 100 TRX?

Ledger menyarankan menyimpan setidaknya 100 TRX untuk biaya. Itu cadangan aman untuk banyak transfer. Jaringan tidak mewajibkannya. Untuk satu transfer dengan energi sewaan, 3 TRX cukup; tanpa energi, 7 TRX, atau 14 untuk penerima tanpa USDT ([tabelnya](/id/learn/how-much-trx-to-send-usdt/)).

## Staking TRX di Ledger

Aplikasi Ledger sendiri tidak men-stake TRX. Anda menghubungkan perangkatnya ke [Tronscan](https://tronscan.org) dan men-stake di sana, sementara kuncinya tetap di perangkat. Dua hal yang perlu diketahui:

- TRX yang di-stake **tidak ditampilkan** dalam saldo Ledger. TRX itu tidak hilang: lihat alamatnya di Tronscan.
- Butuh **14 hari** untuk mendapatkannya kembali, apa pun yang tertulis di halaman bantuan lama ([cara kerja unstake](/id/learn/unstake-trx/)).

## Keamanan yang bergantung pada Anda

- **24 kata tidak pernah diketik** di komputer, ponsel, atau situs web, hanya di perangkatnya sendiri. Ledger tidak akan pernah memintanya.
- **Baca apa yang Anda tandatangani.** Perangkat melindungi kuncinya, bukan keputusan Anda. Jika layarnya menampilkan *approve* atau perubahan izin yang tidak Anda duga, tolak ([mengapa](/id/learn/revoke-tron-token-approval/)).
- **Uji dengan jumlah kecil** sebelum transfer besar pertama.

Trezor adalah pilihan lain: Safe 3, Safe 5, Safe 7, dan Model T-nya bekerja dengan TRON dan token TRC20.

*Sumber: halaman bantuan Ledger dan panduan Trezor, dibaca pada 24 Desember 2026; energi per transfer diukur dari 19.661 transfer USDT pada 22–24 Desember. Kami tidak punya hubungan dengan Ledger atau Trezor.*
