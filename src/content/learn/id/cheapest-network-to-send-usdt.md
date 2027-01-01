---
title: "Jaringan termurah untuk mengirim USDT: TRC20, ERC-20, BEP-20, dan TON dibandingkan"
description: "Biaya transfer USDT terukur: BNB Smart Chain dan Polygon di bawah satu sen, Ethereum sekitar $0,11, TRON $1,84 tanpa energi. Mana yang dipilih, dan mengapa."
updated: 2026-12-24
publish: 2027-01-18
tags: ["fees", "basics"]
section: move
order: 2
figure:
  title: "satu transfer USDT dari wallet Anda sendiri"
  lines:
    - { l: "BNB Smart Chain, Polygon", r: "di bawah $0,01", tone: "ok" }
    - { l: "Ethereum (ERC-20)", r: "sekitar $0,11", tone: "ok" }
    - { l: "TRON, energi sewaan termurah", r: "sekitar $0,50" }
    - { l: "TRON, tanpa energi", r: "$1,84, atau $3,74", tone: "bad" }
---

**Jawaban singkat:** pada Desember 2026 tempat termurah untuk memindahkan USDT adalah **BNB Smart Chain dan Polygon**, dengan biaya transfer kurang dari satu sen dolar.
**Ethereum**, yang lama dikenal mahal, berbiaya sekitar **$0,11**. **TRON berbiaya $1,84**, atau $3,74 ke alamat kosong, jika wallet Anda tidak punya energi, dan mulai
sekitar $0,50 dengan energi sewaan.

Kami menjual energi TRON, jadi akan lebih menguntungkan bagi kami untuk berkata lain. Tetapi aturan pertama lebih penting daripada harga mana pun: **kirim lewat jaringan
yang diberikan penerima**. Jaringan yang lebih murah tetapi tidak bisa diterima penerima akan membuat Anda kehilangan semuanya.

## Biaya dari wallet Anda sendiri

| jaringan | token | satu transfer USDT | dari mana kami tahu |
| --- | --- | --- | --- |
| BNB Smart Chain | BEP-20 | $0,002 | 118 transfer, 24 Desember |
| Polygon | — | $0,001 | 121 transfer, 24 Desember |
| Ethereum | ERC-20 | **$0,11** (dari $0,02 sampai $0,51) | 332 transfer selama 7 hari |
| TRON, dengan energi dari penyedia termurah | TRC20 | sekitar $0,50 | 1,5 TRX, plus 0,35 untuk bandwidth |
| TRON, energi dari toko tanpa akun | TRC20 | sekitar $0,80 | 2,5 TRX, plus 0,35 untuk bandwidth |
| TRON, tanpa energi, penerima punya USDT | TRC20 | **$1,84** | 6,43 TRX |
| TRON, tanpa energi, penerima tanpa USDT | TRC20 | **$3,74** | 13,03 TRX |

Saat itu TRX $0,287 dan ETH $1.543. Biaya di Ethereum mengikuti keramaiannya: di hari yang padat transfer yang sama bisa berbiaya beberapa dolar, seperti selama
bertahun-tahun dulu. Biaya TRON dalam TRX sama di jam berapa pun dan hanya berubah jika TRON mengubahnya lewat pemungutan suara.

## Biaya saat menarik dari exchange

Exchange memungut harganya sendiri, dan itu hampir tidak ada hubungannya dengan biaya jaringan.

| jaringan | Binance | Bybit | OKX | KuCoin |
| --- | --- | --- | --- | --- |
| TRC20 | 2 | 1,3 | 2 | 1,99 |
| ERC-20 | 0,4 | 0,8 | 0,14 | 5,5 |
| BEP-20 | 0,01 | 0,15 | — | 1 |
| Solana | 0,7 | 0,5 | 0,2 | 1,5 |
| TON | 0,3 | 0,15 | 0,017 | 0,5 |

Dalam USDT, Desember 2026. [Tabel lengkap 12 exchange](/id/learn/usdt-withdrawal-fees-exchanges/).

## Lalu mengapa semua orang masih meminta TRC20?

Karena semua orang lain memakainya. Penukar kripto, toko, pekerja lepas, dan pedagang P2P di negara-negara CIS, Asia, Amerika Latin, dan Afrika menyimpan USDT mereka di
TRON, dan pembayaran harus tiba di tempat wallet pihak lain berada. Jika Anda dibayar dengan TRC20 dan membayar orang lain dengan TRC20, pindah ke jaringan lain lalu
kembali lebih mahal daripada yang dihemat.

Biayanya juga bisa diperkirakan: transfernya terkonfirmasi dalam sekitar satu menit
([berapa lama waktunya](/id/learn/how-long-does-usdt-trc20-transfer-take/)), dan biayanya tidak melonjak.

## Cara memilih

1. **Penerima menyebut jaringannya?** Pakai itu. Alamat yang diawali `T` adalah TRON; yang diawali `0x` bisa Ethereum, BNB Smart Chain, atau Polygon, jadi tanyakan yang
   mana.
2. **Kedua wallet milik Anda, atau penerima menerima apa saja?** BNB Smart Chain atau Polygon. Di sana Anda butuh BNB atau POL senilai beberapa sen untuk membayar
   biayanya.
3. **Jumlah besar yang akan disimpan lama?** Banyak orang memilih Ethereum: di sana Tether sendiri yang menerbitkan USDT. Di BNB Smart Chain tokennya adalah versi
   terbitan Binance, yang dijamin dengan USDT yang dipegangnya.
4. **Harus TRC20?** Kalau begitu pangkas biayanya, bukan jaringannya: [sewa energi](/id/rent-tron-energy/) sebelum mengirim, dan transfernya berbiaya 2,5 TRX, bukan 6,43.

## Yang jangan dilakukan

- **Jangan mengirim USDT TRC20 ke alamat `0x` atau sebaliknya.** Kebanyakan wallet akan menolak, tetapi formulir exchange dengan pilihan jaringan yang salah mungkin tidak
  ([apa yang masih bisa diselamatkan](/id/learn/usdt-sent-to-wrong-address-or-network/)).
- **Jangan berpindah jaringan lewat bridge untuk satu pembayaran.** Bridge memungut biayanya sendiri, dan itu satu hal lagi yang bisa salah.
- **Jangan menilai dari nama jaringan di exchange.** "TRX", "Tron", dan "TRC20" adalah satu jaringan; "BSC" dan "BEP20" jaringan yang lain.

*Cara kami mengukur: median dari transfer USDT nyata yang berhasil, dari node publik Ethereum (17–24 Desember 2026), BNB Smart Chain, dan Polygon (24 Desember); harga burn
TRON adalah parameter jaringan. Energi sewaan: pembacaan kami per jam dari para penyedia. Biaya exchange: lihat tabel lengkapnya untuk tanggalnya.*
