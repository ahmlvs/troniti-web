---
title: "Penipuan multisig TRON: wallet berisi USDT yang tidak bisa Anda pindahkan"
description: "Orang asing membagikan frasa pemulihan wallet TRON penuh USDT dan meminta TRX untuk biaya. Mengapa ini jebakan, dan langkahnya jika izin Anda diubah."
updated: 2026-12-24
publish: 2027-03-25
tags: ["security", "safety"]
section: safety
order: 6
figure:
  title: "wallet yang menjadi umpan"
  lines:
    - { l: "frasa pemulihannya berfungsi", r: "ya, itulah umpannya" }
    - { l: "USDT di saldonya", r: "asli, Anda bisa melihatnya" }
    - { l: "owner key", r: "alamat lain", tone: "bad" }
    - { l: "TRX yang Anda tambahkan untuk biaya", r: "hilang dalam hitungan detik", tone: "bad" }
    - { l: "cek sebelum mengirim apa pun", r: "permissions di Tronscan", tone: "accent" }
---

**Jawaban singkat:** jika orang asing memberi Anda frasa pemulihan (seed phrase) sebuah wallet berisi ribuan USDT dan "hanya butuh sedikit TRX untuk biaya", itu jebakan. Izin wallet-nya sudah diubah, jadi frasa itu tidak bisa mengirim apa pun. Satu-satunya uang yang bergerak adalah TRX yang Anda
tambahkan, dan itu masuk ke penipunya.

## Cara kerja jebakannya

Setiap akun TRON punya izin: daftar kunci dan apa yang boleh dilakukan masing-masing. Yang utama adalah izin **owner**. Biasanya kuncinya adalah alamat itu sendiri, dan Anda tidak pernah menyadarinya.

Penipu membuat sebuah wallet, mengisinya dengan USDT, lalu menyerahkan izin owner ke alamat lain. Setelah itu frasa pemulihannya membuka wallet dan menampilkan saldonya, tetapi jaringan menolak tanda tangannya. Lalu frasa itu diunggah di komentar atau grup chat, seolah-olah oleh pemula: *"Saya punya
2.400 USDT, bagaimana cara menariknya? Ini kata-kata saya."*

Anda menambahkan 10 atau 50 TRX untuk biaya. Program yang mengawasi wallet itu mengirimnya keluar dalam hitungan detik. USDT-nya tetap di sana sebagai umpan untuk orang berikutnya. Anda kehilangan TRX, dan karena Anda mencoba mengambil uang orang lain, sedikit korban yang melapor.

## Cara melihatnya dalam satu menit

1. Buka alamatnya di [Tronscan](https://tronscan.org).
2. Temukan **Permissions** di akun itu.
3. Lihat izin owner-nya. Jika kunci di sana **bukan alamat yang sama**, frasa pemulihannya tidak mengendalikan apa pun. Sama halnya jika ada dua kunci dan threshold-nya butuh keduanya.

Jika wallet Anda menulis sesuatu seperti "this account is multisig", "no permission", atau "signature error", itu hal yang sama.

## Sisi lainnya: izin Anda sendiri yang diubah

Mekanisme yang sama dipakai terhadap pemilik wallet. Sebuah situs, bot, atau "petugas dukungan" memberi Anda sesuatu untuk ditandatangani: "verifikasi wallet", "terima energi", "aktifkan bonus". Padahal itu transaksi *Update account permission*. Tanda tangani, dan owner key menjadi milik mereka. USDT Anda masih
terlihat di layar, tetapi Anda tidak bisa lagi mengirimnya.

Yang membantu:

- **Baca nama operasinya sebelum menandatangani.** `AccountPermissionUpdate` atau "Update permission" tidak ada hubungannya dengan menerima uang atau energi.
- **Lihat biayanya.** Operasi ini berbiaya **100 TRX**, selalu. "Pengecekan gratis" yang meminta 100 TRX adalah peringatan terakhir Anda.
- **Jangan pernah memasukkan frasa pemulihan** di situs atau grup chat.
- **Lihat izin Anda sekali** dan ingat seperti apa seharusnya: owner, satu kunci, alamat Anda.

## Jika sudah terjadi

- **Hanya owner key yang baru yang bisa mengembalikannya.** Tronscan, wallet, maupun TRON tidak bisa. Siapa pun yang menjanjikannya dengan bayaran adalah penipu berikutnya.
- **Jangan kirim TRX atau USDT lagi ke alamat itu**, dan beri tahu orang yang membayar Anda.
- **Jika kunci Anda masih berfungsi** dan izinnya hanya tambahan yang bukan Anda buat, hapus sekarang juga, lalu pindahkan uang Anda ke wallet baru dengan frasa baru.
- **Hubungi Tether dan polisi.** Untuk jumlah besar, Tether bisa membekukan USDT di sebuah alamat, biasanya atas permintaan polisi
  ([cara kerja pembekuan](/id/learn/usdt-blacklist-check-frozen-address/)).

## Tidak semua izin tambahan itu buruk

Perusahaan sengaja memakai beberapa tanda tangan, agar tidak ada satu orang pun yang bisa memindahkan uangnya sendirian. Pada Desember 2026 sekitar 0,8% dari transfer USDT yang kami baca ditandatangani lebih dari satu kunci.

Sebuah layanan juga bisa diberi **active permission** dengan daftar pendek tentang apa yang boleh dilakukannya. Izin yang jujur tidak mungkin memuat transfer. Begitulah [Staking TRON](/id/tron-staking/) bekerja: lima operasi, tidak satu pun memindahkan TRX atau USDT keluar. Periksa sebelum menandatangani, termasuk izin
kami: [cara membaca sebuah izin](/id/learn/verify-tron-permission/).

*Sumber: biaya 100 TRX adalah parameter jaringan, dan ketiga perubahan izin dalam sampel 240 blok kami (22–24 Desember 2026) membayarnya; porsi transfer multi-tanda tangan berasal dari blok yang sama, 19.699 transfer.*
