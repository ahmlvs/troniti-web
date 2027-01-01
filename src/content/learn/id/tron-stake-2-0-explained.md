---
title: "TRON Stake 2.0 dijelaskan: staking, reward voting, sTRX"
description: "Staking TRX di Stake 2.0: suara dan reward (~3,3% per tahun), energi atau bandwidth harian, unstake 14 hari — dibandingkan dengan sTRX JustLend dan operator."
updated: 2026-12-01
tags: ["basics", "staking"]
order: 1
figure:
  title: "stake 2.0 — yang Anda dapat"
  lines:
    - { l: "Anda men-stake TRX", r: "tetap di wallet Anda ✓", tone: "ok" }
    - { l: "Anda mendapat suara", r: "reward ~3,3%/thn" }
    - { l: "Anda mendapat sumber daya", r: "energi / bandwidth · harian" }
    - { l: "Anda melakukan unstake", r: "tunggu 14 hari (protokol)" }
    - { l: "bagian yang lebih besar", r: "sumber dayanya", tone: "accent" }
---

TRX biasa tidak menghasilkan apa-apa. Setelah di-stake, TRX yang sama tetap berada di wallet Anda — dan mulai menghasilkan dua hal
sekaligus. Berikut seluruh modelnya dalam satu bacaan.

## Staking di TRON tidak mengirim TRX Anda ke mana pun

Di Stake 2.0 — model staking TRON sejak 2023 — staking adalah operasi yang dilakukan wallet Anda terhadap dirinya sendiri. TRX-nya
dibekukan di tempat, di akun Anda sendiri: tidak ada kontrak staking untuk menyetor dana dan tidak ada validator yang memegang koin
Anda. Unstake hanya berjarak satu transaksi (plus masa tunggu — lihat di bawah).

Ini patut diperhatikan, karena berbeda dari kebanyakan jaringan: di TRON, "di-stake" tidak pernah berarti "dikirim ke suatu tempat".

Yang diubah Stake 2.0 dibandingkan model "freeze" lama: Anda men-stake sekali dan mendapat suara *sekaligus* sumber daya; Anda bisa
meminjamkan sumber daya itu ke alamat mana pun dan menariknya kembali tanpa unstake; dan Anda bisa melakukan unstake bagian mana pun
kapan saja, dengan masa tunggu 14 hari.

## Hal pertama: suara

Setiap TRX yang di-stake memberi Anda satu suara. Anda memberikan suara kepada
[super representative](/id/learn/tron-super-representatives-voting-rewards/) — para pembuat blok — dan jaringan membayar reward voting
atas dukungan itu. Praktiknya sekitar **~3,3% per tahun**, sedikit berbeda menurut validator dan komisinya.

Dua mekanisme yang sering terlewat:

- Reward tidak mengalir otomatis — ia menumpuk dan harus **diklaim**, dan klaim hanya boleh sekali per jendela 24 jam.
- Reward tidak berlipat majemuk sendiri. Untuk itu perlu klaim → stake ulang → voting ulang, setiap hari. Persis jenis pekerjaan rutin
  yang diam-diam tidak pernah dikerjakan.

## Hal kedua: sumber daya

Saat men-stake, Anda memilih apa yang dihasilkan stake itu: **energi** atau **bandwidth**. Porsi Anda dari seluruh TRX yang di-stake
menentukan berapa banyak yang pulih untuk Anda setiap 24 jam.

- **Bandwidth** membayar transaksi biasa, seperti transfer TRX. Setiap akun juga mendapat jatah harian gratis yang kecil (600 poin —
  kira-kira satu transfer per hari), jadi wallet biasa jarang butuh lebih.
- **Energi** membayar panggilan smart contract — termasuk setiap transfer USDT di TRON. Di sinilah permintaan nyata harian jaringan
  berada.

Jika tujuan Anda adalah hasil, pilihannya jelas: energi adalah bagian yang bisa
[disewakan untuk penghasilan nyata](/id/learn/how-tron-energy-rental-works/) — biasanya aliran yang lebih besar, di luar suara yang
tetap Anda miliki.

## Keluar: 14 hari

Anda bisa melakukan unstake berapa pun, kapan pun. Dua aturan waktu berlaku, keduanya di tingkat protokol:

- TRX yang di-unstake menunggu [14 hari](/id/learn/unstake-trx/) sebelum bisa ditarik. Suara dan sumber dayanya berhenti seketika —
  masa tunggu itu berlaku untuk uangnya, sementara hasilnya sudah berhenti.
- Energi yang Anda delegasikan harus kembali dulu: delegasi berjalan sampai akhir masanya (hitungan hari, paling lama 30) sebelum
  bagian stake itu bisa di-unstake.

Tidak ada izin, operator, atau marketplace yang mengubah hal ini — begitulah protokolnya bekerja untuk semua orang.

## Stake sendiri, sTRX, atau operator

Ada tiga cara umum memegang TRX yang di-stake. Bedanya ada pada letak TRX-nya dan siapa yang mengerjakan tugas hariannya:

| | Stake 2.0 sendiri | sTRX (JustLend DAO) | Operator |
|---|---|---|---|
| Di mana TRX-nya | wallet Anda | kontrak JustLend — Anda memegang sTRX | wallet Anda |
| Reward voting | jika Anda mengklaim dan voting ulang | sudah di dalam nilai sTRX | diklaim, di-stake ulang, voting ulang setiap hari |
| Energi | bisa Anda pakai, atau sewakan sendiri | digabung di pool; sebagian besar tidak tersewa | disewakan untuk Anda |
| Hasilnya | ~3,3% per tahun (voting) | ~4,1% per tahun, terealisasi | voting + sewa energi |
| Mengambil TRX kembali | unstake: 14 hari | tukar kembali (tunggu 14 hari) atau jual sTRX | unstake: 14 hari |

- **sTRX** adalah token liquid staking: Anda menyetor TRX ke kontrak JustLend dan mendapat sTRX, yang nilainya naik terhadap TRX
  seiring pendapatan pool. Sederhana, dan bisa Anda jual kapan saja — tetapi TRX-nya meninggalkan wallet Anda. Pengukuran kami pada
  Agustus 2026 menunjukkan hasil 7 hari terealisasinya **4,09%**, sementara situs JustLend menampilkan 6,17%: sTRX menghasilkan apa
  yang dibayar jaringan kepada pool, dan sebagian besar energi pool tidak tersewa.
- **Operator** bekerja melalui izin terbatas di wallet *Anda*. Ia mengklaim, men-stake ulang, voting, dan menyewakan energi Anda setiap
  hari, dan izinnya tidak bisa memindahkan TRX Anda. Itulah yang dilakukan troniti — [halaman staking](/id/tron-staking/) menunjukkan
  angkanya dan cara mengecek izinnya.

## Jebakan yang sunyi

Semua di atas hanya terjadi jika ada yang menjalankannya. Reward dibiarkan tidak diklaim, energi yang menganggur hangus setiap hari,
suara menjadi usang saat validator mengubah ketentuannya. Karena itu kebanyakan pemegang berhenti di ~3% — bukan karena tidak ada yang
lebih, melainkan karena mendapatkannya adalah [pekerjaan operasional harian](/id/tron-staking/#engine).

Tetapi mekanismenya kini sudah Anda pahami: dua aliran, satu wallet, bisa dibalikkan.
