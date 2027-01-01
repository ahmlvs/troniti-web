---
title: "Cara kerja sewa energi TRON — dan mengapa TRX yang di-stake menghasilkan ~12%"
description: "Setiap transfer USDT di TRON memakai energi. TRX yang di-stake memproduksinya tiap hari, dan penyewa membayar TRX untuk itu. Mekanisme, pasar, dan hitungannya."
updated: 2026-12-01
tags: ["energy", "basics"]
order: 2
figure:
  title: "energi → penghasilan"
  lines:
    - { l: "transfer USDT", r: "memakai energi" }
    - { l: "TRX Anda yang di-stake", r: "membuat energi · tiap hari" }
    - { l: "dibiarkan menganggur", r: "hangus ✗", tone: "bad" }
    - { l: "disewakan", r: "TRX di wallet Anda ✓", tone: "ok" }
    - { l: "hasilnya, bersih", r: "~8,7%/thn", tone: "accent" }
---

*Mencari energi untuk transfer USDT Anda sendiri? Artikel ini membahas cara mendapat hasil dari TRX yang
di-stake. Untuk mendapatkan energi, [sewa energi TRON](/id/rent-tron-energy/) — 2,5 TRX untuk satu transfer,
dalam sekitar 15 detik — atau lihat [harga energi hari ini](/id/tron-energy-price/) di setiap penyedia.*

Jika Anda punya TRX yang di-stake, Anda memproduksi sebuah sumber daya setiap hari. Kebanyakan orang
membiarkannya hangus tanpa terpakai — kira-kira seperti punya apartemen dan membiarkannya kosong.

Inilah mekanisme di balik bagian terbesar dari imbal hasil TRON, dijelaskan dari dasarnya.

## Lalu lintas tersibuk TRON berjalan dengan energi

TRON menyelesaikan lebih banyak USDT daripada jaringan lain. Setiap transfer USDT adalah panggilan smart
contract, dan panggilan smart contract memakai **energi** — salah satu dari dua sumber daya TRON yang pulih
sendiri (yang lain, bandwidth, membayar transaksi biasa).

Satu transfer USDT memakai kira-kira 65.000–130.000 energi, tergantung apakah alamat penerima memegang USDT
pada saat itu. Yang tidak punya energi tetap membayar — dengan membakar TRX, dengan harga yang jauh lebih
buruk. Bagi bisnis yang mengirim ratusan transfer sehari, selisih itu benar-benar terasa di pembukuan.

Jadi permintaan energi selalu ada dan bersifat struktural — dari exchange, pemroses pembayaran, pedagang,
bot. Bukan spekulasi, melainkan biaya operasional.

## Dari mana energi berasal

Di [Stake 2.0](/id/learn/tron-stake-2-0-explained/), men-stake TRX memberi Anda dua hal sekaligus:

- **Suara** — Anda mendukung sebuah validator (super representative), dan jaringan membayar reward voting
  untuk itu, sekitar 3–4% per tahun.
- **Jatah sumber daya** — Anda memilih energi atau bandwidth. Porsi Anda dari seluruh TRX yang di-stake
  menentukan berapa banyak yang pulih untuk Anda setiap 24 jam.

Jebakannya — dan justru ini intinya: **energi yang menganggur hangus**. Ia pulih setiap hari, entah Anda
memakainya atau tidak; tidak ada yang menumpuk, tidak ada yang dibawa ke hari berikutnya. Energi yang tidak
terpakai adalah hasil yang sudah Anda bayar (dengan men-stake) lalu Anda buang.

## Pasar penyewaan

TRON punya operasi bawaan untuk meminjamkan sumber daya Anda: `DelegateResource`. Operasi ini menyerahkan
*pemakaian* energi Anda — tidak pernah TRX-nya — kepada alamat lain untuk jangka waktu tertentu. Protokol
membatasi kunci delegasi paling lama 30 hari; saat masanya habis, energinya kembali dengan sendirinya.

Marketplace (TronSave, TronEnergize, TEM, dan lainnya) berada di antara pemegang dan pembeli: pembeli memasang
pesanan dan membayar TRX, marketplace mencocokkannya dengan energi yang tersedia, delegasinya ditandatangani
on-chain, dan pembayarannya masuk **langsung ke wallet pemegang**.

Dua sifat yang patut diperhatikan:

- **Delegasi bukan transfer.** Stake Anda tetap di-stake, di wallet Anda, dan tetap memberi suara. Penyewa bisa
  memakai energinya — tidak lebih.
- **Penghasilannya adalah biaya operasional orang lain.** Tidak ada yang mencetak token, tidak ada yang
  mengumpulkan deposit. Karena itu imbal hasil ini tidak punya masalah umum "sebenarnya uangnya dari mana".

## Hitungannya

Tarifnya mengikuti penawaran dan permintaan, jadi anggap ini model yang terus berubah, bukan janji — tetapi
bentuknya stabil:

| sumber          | penggeraknya                     | per tahun, kira-kira |
| --------------- | -------------------------------- | -------------------- |
| reward voting   | emisi jaringan kepada pemilih    | ~3,3%                |
| sewa energi     | biaya dari para pengirim USDT    | ~8,7%                |
| **gabungan**    |                                  | **~12%**             |

Satu catatan jujur yang dilewatkan kebanyakan sumber: harga yang Anda lihat di order book adalah harga
**kotor**. Marketplace mengambil bagian dari setiap transaksi — biasanya 25–30% — jadi penghasilan nyata adalah
angka *bersih*. Saat kami menyebut ~8,7%, itu sudah dikurangi potongan marketplace, berdasarkan pesanan yang
benar-benar terpenuhi, bukan harga order book. Potongan tiap marketplace, hasil pengukuran:
[perbandingan marketplace energi TRON](/id/learn/tron-energy-markets-compared/).

## Jebakannya: ini pekerjaan harian

Mengerjakannya dengan baik secara manual berarti mengklaim reward voting di dalam jendela 24 jam, men-stake
ulang, memberi suara ulang, memantau harga di beberapa marketplace, memenuhi pesanan dengan tarif yang masuk
akal, menarik kembali delegasi yang berakhir — dan mengatur bandwidth agar semua itu tidak membakar TRX Anda
untuk biaya. Setiap hari.

Itulah pekerjaan yang diotomatiskan oleh [mesin troniti](/id/tron-staking/#engine), melalui
[izin on-chain terbatas](/id/tron-staking/#trust) yang bisa stake, voting, klaim, dan mendelegasikan — dan tidak
pernah bisa memindahkan dana. Tetapi mekanisme di atas hanyalah TRON biasa: Anda bisa menjalankannya sendiri,
dan sebaiknya memahaminya dulu sebelum memberi izin apa pun kepada siapa pun.

## Apakah aman?

Kemungkinan gagalnya memang sempit sejak rancangannya. Pokok Anda tidak pernah meninggalkan wallet — delegasi
memindahkan sumber dayanya, bukan TRX-nya. Protokol membatasi kunci delegasi 30 hari, jadi kasus terburuk dari
delegasi yang buruk adalah sebagian hasil sumber daya yang tertunda, bukan modal yang hilang. Dan jika pihak
yang mengoperasikan untuk Anda menghilang, delegasinya berakhir begitu saja dan stake Anda kembali
menghasilkan reward voting biasa.

Yang benar-benar perlu dicek adalah *apa yang Anda tandatangani*: izin operator yang benar hanya membolehkan
lima operasi — stake, voting, klaim, delegasi, tarik kembali — dan tidak lebih. Tanpa transfer, tanpa unstake,
tanpa perubahan akun. [Ini izin kami, bisa diverifikasi on-chain.](/id/tron-staking/#trust)

Versi yang lebih panjang, risiko demi risiko:
[apakah menyewakan energi TRON aman?](/id/learn/is-renting-out-tron-energy-safe/)
