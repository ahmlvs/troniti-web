---
title: "Bir TRON izninin neler yapabileceği nasıl doğrulanır"
description: "Birine aktif izin vermeden önce iznin kendisini okuyun: anahtarlar, eşik, işlem listesi — tronscan'de neye bakılır ve kırmızı bayraklar neler."
updated: 2026-08-04
tags: ["security", "basics"]
order: 7
figure:
  title: "vaadi değil, izni okuyun"
  lines:
    - { l: "stake, oy, talep", r: "gerekli ✓", tone: "ok" }
    - { l: "delege, geri alma", r: "gerekli ✓", tone: "ok" }
    - { l: "Transfer / Unfreeze", r: "asla ✗", tone: "bad" }
    - { l: "AccountPermissionUpdate", r: "asla ✗", tone: "bad" }
    - { l: "fazladan herhangi bir şey", r: "uzaklaşın", tone: "accent" }
---

TRON cüzdanınızı işleten her hizmet — troniti dahil — bir **aktif izin** üzerinden çalışır: belirli
bir anahtarın hesabınızda belirli bir işlem listesini gerçekleştirmesine izin veren zincir üstü bir
yetki. Pazarlama her şeyi söyleyebilir. İzin ise tam olarak yazdığını söyler.

İmzalamadan önce bir izni nasıl okuyacağınız — ve zaten verdiğiniz bir izni nasıl denetleyeceğiniz
şöyle.

## Bir izin aslında nedir

Bir TRON hesabının bir **sahip izni** (owner permission: sizin anahtarınız, izinleri değiştirme
yetkisi dahil tam yetki) ve en fazla sekiz **aktif izni** vardır. Her aktif izin üç şey tanımlar:

- **Anahtarlar ve ağırlıklar** — onunla kimin imza atabileceği;
- **Eşik** — bir imzanın ne kadar toplam ağırlığa ihtiyaç duyduğu;
- **İşlemler** — bu iznin yürütebileceği işlem türlerinin tam listesi; zincirde bir bit eşlemi
  (bitmap) olarak saklanır. Bir açıklama değil. Bir liste.

O işlem listesinin dışındaki hiçbir şey bu izinle imzalanamaz — ağın kendisi onu reddeder. Bu yüzden
bütün güvenlik sorusu tek bir alıştırmaya iner: *listeyi okuyun*.

## Tronscan'de nasıl okunur

1. Tronscan'de hesap sayfanızı açın (adresinizi arama kutusuna yapıştırın).
2. **İzinler** (permissions) bölümünü bulun — her aktif izni adı, eşiği, anahtarları ve çözülmüş
   işlemleriyle listeler.
3. Her izin için üç şeyi kontrol edin:
   - **İçinde kimin anahtarı var** — tanıdığınız tek bir anahtar (operatörünki), eşiği ağırlığıyla
     eşleşen. Açıklayamadığınız fazladan anahtarlar bir dur işaretidir.
   - **Hangi işlemlere izin verilmiş** — çözülmüş adlar, tek tek.
   - **Fazladan bir şey gizlice girmiş mi** — aşağıya bakın.

Canlı bir izin üzerinde pratik yapmak ister misiniz? [Tam olarak beş işlemli izinle çalışan gerçek
bir hesap burada](https://tronscan.org/address/TTYhq9poiQzMsAuLz739SaKrwnmjiUuWPG/permissions) —
açın ve listeyi bu makaleyle karşılaştırarak okuyun.

## Bir getiri operatörünün ihtiyacı — ve başka hiçbir şey

Stake, oylar ve enerji kiralamayı yürütmek tam olarak beş işlem gerektirir:

- `FreezeBalanceV2` — stake
- `VoteWitness` — oy
- `WithdrawBalance` — ödülleri talep etmek
- `DelegateResource` — enerjiyi kiraya vermek
- `UnDelegateResource` — onu geri almak

Bu, alet çantasının tamamıdır. Her biri değeri hesabınızın *içinde* ya da hesabınıza *geri* taşır.
Hiçbiri dışarıya bir şey gönderemez.

## Kırmızı bayraklar

- **`Transfer` / `TransferAsset`** — TRX'inizi ya da token'larınızı başka yere gönderebilir. Hiçbir
  operatörün buna ihtiyacı yoktur. Asla.
- **`UnfreezeBalanceV2`** — anaparanızı unstake edebilir; onu dışarı çıkarmanın ilk adımı. Getiriyi
  yürütmek için gerekmez.
- **`AccountPermissionUpdate`** — izinlerin kendisini yeniden yazabilir, yukarıdakilerin hepsini
  eklemek dahil. Onu vermek hesabı teslim etmektir.
- **`TriggerSmartContract`** — sessiz olanı. Teknik ve zararsız görünür, ama her TRC-20 transferinin
  arkasındaki işlemdir — onu içeren bir izin **USDT**'nizi taşıyabilir. Bir getiri operatörünün
  onunla işi yoktur.
- **Adını koyamadığınız her şey.** Liste tasarım gereği kesindir; tam olarak anlamadığınız bir izin
  listesi, güvenemeyeceğiniz bir engel listesidir. Fazladan işlem — uzaklaşın. Söylemeye gerek yok
  ama: hiçbir meşru hizmet kurtarma ifadenizi istemez.

## Tam eşleşme ilkesi

Bu kontrolün en güçlü biçimi “kötü işlem yok” değil — “**tam olarak beklenen işlemler, bit bit**”
ilkesidir. 256 olası işlem türü vardır ve bir engel listesi hepsini öngöremez; kesin bir izin
listesi ise sürprize uğramaz. [Kendi doğrulamamız](/tr/tron-staking/#trust) böyle çalışır: izin beş
işlemli kümeyle tam olarak eşleşmelidir ve fazladan tek bir bit onu başarısız kılar.

## Geri almak

Sahip anahtarı her zaman herhangi bir aktif izinden üstündür. Bir izni kaldırmak, izinleri
düzenleyen herhangi bir cüzdanda *sizin* imzaladığınız tek bir `AccountPermissionUpdate` işlemidir —
hemen yürürlüğe girer, operatörün iş birliği gerekmez. (Sonrasında stake'inize ne olduğu [TRON
enerjinizi kiraya vermek güvenli mi?](/tr/learn/is-renting-out-tron-energy-safe/) yazısında
anlatılıyor.)

Güvenmeyin. Doğrulayın — tek bir listenin iki dakikalık okumasıdır.
