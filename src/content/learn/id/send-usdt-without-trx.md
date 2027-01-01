---
title: "Cara mengirim USDT tanpa TRX: tiga cara, dan biaya masing-masing"
description: "Punya USDT di TRON tapi tanpa TRX? Dengan energi dari wallet lain, USDT terkirim dengan 0 TRX; GasFree mengambil 1,5 USDT. Biaya setiap cara, diukur on-chain."
updated: 2026-12-14
tags: ["fees", "energy"]
section: send
order: 3
figure:
  title: "ada USDT, 0 TRX, Desember 2026"
  lines:
    - { l: "tanpa energi, tanpa TRX", r: "tidak bisa kirim", tone: "bad" }
    - { l: "+ energi dari wallet lain", r: "terkirim, 0 TRX", tone: "ok" }
    - { l: "bandwidth-nya: 600 gratis per hari", r: "satu transfer", tone: "ok" }
    - { l: "GasFree: biaya dalam USDT", r: "1,5 USDT, pertama 3" }
    - { l: "beli di troniti, untuk alamat mana pun", r: "2,49 TRX", tone: "accent" }
---

*Butuh sekarang? Pesan energi untuk alamat Anda di [Beli Energi TRON](/id/buy-tron-energy/) dan bayar dari wallet
mana pun yang punya TRX: 2,49 TRX cukup untuk satu transfer ke alamat yang berisi USDT. Setelah itu wallet Anda
mengirim dengan nol TRX.*

Anda punya USDT di TRON, tidak punya TRX, dan wallet menolak mengirim. Itu bukan bug. Transfer USDT adalah panggilan
smart contract, dan panggilan itu memakai dua sumber daya jaringan: **energi** untuk menjalankan kontrak dan
**bandwidth** untuk ukuran transaksinya. Wallet yang tidak punya keduanya membayar dengan membakar TRX — dan wallet
tanpa TRX tidak punya apa-apa untuk dibakar.

Tetapi transfernya sendiri tidak butuh TRX. Yang dibutuhkan adalah sumber dayanya. Berikut tiga cara mengeluarkan USDT
dari wallet tanpa TRX, biaya masing-masing saat ini, dan satu hal yang perlu dicek lebih dulu.

## Jawaban singkat

| | wallet Anda butuh | biaya satu transfer | untuk USDT yang sudah ada di sana? |
| --- | --- | --- | --- |
| energi dikirim dari wallet lain | sudah aktif | **2,49 TRX**, dibayar wallet mana pun | ya |
| GasFree: biaya dalam USDT | tidak ada | **1,5 USDT**, 3 untuk yang pertama | tidak |
| sedikit TRX, lalu sewa energi | sekitar 3 TRX | 2,5 TRX + 0,35 untuk bandwidth | ya |
| tanpa energi: membakar TRX | 6,43 TRX atau lebih | 6,43 TRX, + 0,35 untuk bandwidth | ya |

Harga di atas untuk transfer ke alamat yang berisi USDT. Transfer ke alamat tanpa USDT butuh energi dua kali lipat:
5 TRX di troniti, 13,03 TRX jika dibakar. GasFree mengambil 1,5 USDT yang sama untuk keduanya.

## Pertama: apakah alamatnya sudah aktif?

Alamat TRON baru ada di jaringan setelah menerima TRX (atau token asli TRON lainnya). Menerima USDT tidak dihitung:
saldo USDT adalah catatan di dalam kontrak USDT, bukan di akun Anda. Dalam sampel kami, **42 dari 291 transfer** yang
mengirim USDT ke saldo kosong menuju alamat yang tetap belum aktif setelah USDT-nya tiba — salah satunya baru saja
menerima 150.000 USDT.

Alamat yang belum aktif tidak bisa mengirim apa pun, tidak punya bandwidth gratis, bahkan tidak bisa menerima energi:
TRON menolak mendelegasikan sumber daya ke akun yang belum ada. (Beberapa penyedia energi mengaktifkan alamatnya dulu
dan menambahkan biayanya ke pesanan Anda.)

Jika alamat itu belum pernah menerima TRX, berarti belum aktif. Solusinya adalah transfer TRX ke sana, berapa pun
jumlahnya. Membuat akun itu memakan **dari pengirim** 1,1 TRX di luar jumlah yang dikirim: 1 TRX untuk membuatnya dan
0,1 TRX untuk bandwidth, atau hanya 1 TRX jika pengirim punya bandwidth dari stake. Dari 97 transfer seperti itu yang
kami lihat di blok yang sama, 76 membayar 1,1 TRX dan 20 membayar 1 TRX.

## Cara 1: energi dari wallet lain — wallet Anda mengeluarkan 0 TRX

Energi tidak harus berasal dari stake atau pembayaran Anda sendiri. Siapa pun bisa mendelegasikannya ke alamat aktif
mana pun; itulah yang dilakukan penyedia energi saat Anda menyewa. Dengan energi di wallet Anda, panggilan kontrak USDT
tidak memakan TRX, dan 345 byte bandwidth transaksinya diambil dari 600 yang didapat setiap akun aktif secara gratis
setiap hari. Tidak ada yang dibakar, jadi saldo nol tidak menghalangi apa pun.

Wallet melakukan ini setiap hari. Di 12 blok pada 14 Desember 2026, 688 transfer USDT tidak membakar TRX sama sekali,
dan **252 di antaranya** berasal dari wallet yang memegang kurang dari 1 TRX saat kami cek beberapa menit kemudian;
empat dari wallet yang memegang persis 0
([salah satunya](https://tronscan.org/#/transaction/b1c4c0924158e2078bc11bc2fbead576eb5ba901e29c00b16a48384bcd5bb5b9):
500 USDT terkirim, 0 TRX keluar). Saat kami cek, hanya satu dari 229 wallet di balik 252 transfer itu yang punya energi
dari stake sendiri, senilai 1 TRX: sisanya berjalan dengan energi yang didelegasikan orang lain.

Cara melakukannya dengan troniti:

1. Buka [Beli Energi TRON](/id/buy-tron-energy/), pilih transfer Anda, dan lanjutkan di aplikasi. Masuk dengan
   TronLink — tanda tangan, bukan transaksi, jadi tidak ada biayanya. Anda bisa masuk dengan wallet yang tidak punya
   TRX itu sendiri.
2. Penerimanya adalah wallet Anda. Pesan 65.000 energi (2,49 TRX) untuk transfer ke alamat yang berisi USDT, atau
   131.000 (5 TRX) untuk alamat tanpa USDT.
3. Aplikasi menampilkan jumlah TRX yang persis dan alamat tujuannya. Bayar dalam 15 menit dari **wallet mana pun yang
   punya TRX**: wallet kedua Anda, atau milik teman.
4. Energinya tiba di wallet Anda dalam sekitar 15 detik dan bertahan satu jam. Kirim USDT-nya.

[Sewa Energi TRON](/id/rent-tron-energy/) tidak cocok di sini: layanan itu mendelegasikan energi ke wallet yang
membayar, jadi cocok untuk wallet yang punya sekitar 3 TRX sendiri (cara 3 di bawah).

Tiga hal masih bisa menghentikan transfernya:

- **Energi terlalu sedikit.** Tanpa TRX untuk dibakar, transfer yang kekurangan akan gagal, dan energi yang dipakainya
  hilang ([berapa biayanya](/id/learn/tron-out-of-energy-error/)). Cek penerimanya dulu: ada USDT di sana, 65.000 cukup;
  nol USDT, pesan 131.000.
- **Bandwidth sudah terpakai.** Jatah gratis 600 per hari cukup untuk satu transfer USDT (345). Ia pulih bertahap selama
  24 jam, jadi transfer kedua dari wallet tanpa TRX bisa lewat sekitar enam jam setelah yang pertama. Sebelum itu
  jaringan menolaknya sebelum masuk ke blok: tidak ada yang hilang, tetapi tidak ada yang terkirim.
- **Wallet multi-tanda tangan, atau memo.** Keduanya menambah biaya 1 TRX yang tidak ditutup energi, jadi tanpa TRX
  transfer seperti itu tidak bisa jalan.

## Cara 2: GasFree — biayanya diambil dari USDT Anda

[GasFree](/id/learn/gasfree-tronlink-fee/) adalah layanan TRON sendiri untuk USDT tanpa gas. Anda menandatangani
transfernya di wallet; sebuah relayer mengirimkannya serta membayar energi dan bandwidth-nya; biayanya diambil dalam
USDT. TronLink mendukungnya, begitu juga beberapa wallet lain.

Kami membaca 400 transfer GasFree terbaru pada 14 Desember 2026: 400 dalam kurang dari delapan menit, semuanya dikirim
oleh relayer yang sama.

- **Semuanya membayar 1,5 USDT.** Transfer GasFree pertama dari sebuah wallet membayar **3 USDT**, karena sekaligus
  menyiapkan alamat GasFree wallet itu di jaringan.
- **Biayanya tetap.** 5 USDT atau 1.853.793 USDT: 1,5 yang sama. Biayanya tidak berlipat dua untuk penerima tanpa USDT,
  tidak seperti energi.
- **Tanpa TRX sama sekali**, di wallet Anda yang mana pun.

Jebakannya ada pada letak USDT-nya. GasFree membelanjakan dari **alamat GasFree** Anda: alamat terpisah yang disiapkan
wallet untuk Anda, sebuah kontrak kecil yang memindahkan dana hanya dengan tanda tangan Anda. Dalam semua 400 transfer,
USDT keluar dari kontrak seperti itu, tidak pernah dari wallet biasa. USDT di alamat biasa Anda harus dipindahkan ke
sana dulu — dan pemindahan itu adalah transfer USDT biasa, yang butuh energi atau TRX. Jadi GasFree adalah cara menerima
dan mengirim USDT mulai sekarang, bukan cara membebaskan USDT yang sudah tertahan di wallet tanpa TRX.

Perbandingan harganya: dengan TRX di $0,279 (14 Desember), 1,5 USDT setara sekitar 5,4 TRX. Itu sedikit lebih murah
daripada membakar untuk transfer ke pemegang USDT (6,43 TRX) dan sekitar dua kali harga energi di troniti (2,49 TRX),
tetapi mendekati energi untuk transfer ke alamat tanpa USDT (5 TRX), yang jika dibakar memakan 13,03.

## Cara 3: isi wallet dengan sedikit TRX

Solusi paling sederhana: minta orang yang mengirimi Anda USDT menambahkan sedikit TRX, atau tarik TRX dari exchange ke
alamat itu. Jika alamatnya belum aktif, ini sekaligus mengaktifkannya, dengan biaya pengirim.

Berapa yang perlu diminta:

- **Sekitar 3 TRX** untuk menyewa energi bagi satu transfer. Kirim 2,5 TRX dari wallet itu di
  [Sewa Energi TRON](/id/rent-tron-energy/), dan 65.500 energi tiba di sana. Simpan sisanya: membayar energi memakai
  sekitar 270 dari 600 bandwidth gratis, jadi transfer USDT-nya sendiri membakar 0,35 TRX untuk 345 miliknya. Untuk
  alamat tanpa USDT, kirim 5 TRX untuk 131.000 energi.
- **6,43 TRX** untuk mengirim tanpa energi sama sekali (13,03 untuk alamat tanpa USDT), plus 0,35 jika wallet itu sudah
  mengirim sesuatu hari ini.

## Jebakan yang perlu diketahui

Orang asing di grup chat kadang membagikan frasa pemulihan (seed phrase) sebuah wallet yang berisi ribuan USDT tanpa
TRX, dan meminta bantuan memindahkannya. Itu umpan. [Izin](/id/learn/verify-tron-permission/) wallet itu diatur agar
hanya kunci si penipu yang bisa memindahkan dana: Anda mengirim TRX untuk biaya, USDT-nya tidak bergerak, dan sebuah bot
menyapu TRX Anda dalam hitungan detik. Tidak ada yang butuh frasa pemulihan, approval, atau "biaya buka kunci" untuk
mengirim energi ke sebuah wallet. Energi hanya butuh alamat publiknya.

## Daftar periksa sebelum mengirim

- Apakah alamat itu pernah menerima TRX? Jika belum, seseorang harus mengirim sedikit ke sana dulu.
- Apakah penerima memegang USDT saat ini? Jika ya, 65.000 energi; jika tidak, atau Anda tidak tahu, 131.000.
- Apakah wallet itu mengirim sesuatu dalam enam jam terakhir? Tanpa TRX, ia butuh bandwidth gratisnya.
- Apakah energinya sudah tiba? Lihat energi wallet di [Tronscan](https://tronscan.org) atau di aplikasi wallet sebelum
  menekan kirim.
- Kirim selagi energinya masih berlaku, dalam satu jam.

*Cara kami mengukur: GasFree — 400 panggilan terbaru ke kontrak pengendali GasFree pada 14 Desember 2026, 14:52–15:00
UTC, dibaca beserta bukti transaksi dan log transfer USDT-nya dari full node TronGrid; biayanya adalah yang dibayar
setiap panggilan ke alamat biaya relayer. Pengirim dan penerima — setiap transfer USDT dan TRX di 12 blok berurutan
pada sore yang sama, dengan akun-akunnya (saldo, aktivasi, stake) dibaca beberapa menit kemudian. Biaya aktivasi, memo,
dan multi-tanda tangan adalah parameter jaringan saat ini.*
