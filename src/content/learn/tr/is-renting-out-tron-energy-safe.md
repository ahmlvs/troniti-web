---
title: "TRON enerjinizi kiraya vermek güvenli mi?"
description: "Cüzdanınızdan gerçekte ne çıkar (hiçbir şey), bir delegasyon neyi yapabilir ve yapamaz, 30 günlük sınır ve sizin adınıza çalışan birini nasıl denetlersiniz."
updated: 2026-08-01
tags: ["safety", "energy"]
order: 6
figure:
  title: "risk haritası"
  lines:
    - { l: "TRX anaparanız", r: "asla hareket etmez ✓", tone: "ok" }
    - { l: "delege edilen enerji", r: "≤ 30 gün meşgul" }
    - { l: "kötü operatör, en kötü durum", r: "gecikmiş getiri ✗", tone: "bad" }
    - { l: "operatör kaybolur", r: "delegasyonlar sona erer ✓", tone: "ok" }
    - { l: "temel kural", r: "kimseye asla TRX göndermeyin", tone: "accent" }
---

“Kiraya vermek” birine paranızı ödünç vermek gibi geliyor. Değil — ve bu fark cevabın büyük
kısmıdır. Gerçek risk alanlarını, sınırlarıyla birlikte tek tek inceleyelim.

## Cüzdanınızdan gerçekte ne çıkar

Hiçbir şey. Enerjiyi kiraya vermek zincir üstü bir delegasyondur (`DelegateResource`): enerjinizin
**kullanımını** sabit bir süre için başka bir adrese verir. TRX'iniz stake edilmiş olarak
cüzdanınızda kalır, hâlâ oy verir, hâlâ sizindir.

Kiracı TRX'inizi taşıyamaz, kilidi uzatamaz, enerjiyi başkasına aktaramaz ve hesabınızdaki başka
hiçbir şeye dokunamaz. Süre dolduğunda delegasyon kendiliğinden sona erer — iki taraftan da işlem
gerekmez.

## Risk 1: kaynağınız bir süre meşgul kalır

Bir delegasyon, stake'inizin o dilimini süresi dolana kadar kilitler. Protokol her kilidi en fazla
**30 günle** sınırlar; pratikte piyasa anlaşmaları çok daha kısa sürer. Delege edildiği sürece o
dilim unstake edilemez ve enerjisini siz harcayamazsınız.

Bunun ne olduğuna dikkat edin: bir kayıp riski değil — tam da size parası ödenen hizmettir. Yalnızca
likidite planlaması için önemlidir: hızlı bir çıkışa ihtiyacınız olabilirse, sıranın önce delegasyon
süresi, sonra [TRON'un kendi 14 günlük unstake beklemesi](/tr/learn/tron-stake-2-0-explained/)
olduğunu unutmayın.

## Risk 2: emanet değil, ekonomi

Enerjiyi kötü bir fiyata kiraya verebilirsiniz. Emir defterleri **brüt** fiyat gösterir — piyasalar
her anlaşmadan genellikle %25–30 pay tutar — ve oranlar arz ve talebe göre dalgalanır. Çok ucuza
kiralamak ya da brütü net sanmak getiriyi sessizce törpüler. ([Piyasa ve hesap gerçekte nasıl
işler.](/tr/learn/how-tron-energy-rental-works/))

Bunların hiçbiri anaparanıza dokunmaz. Yalnızca getiri rakamını değiştirir, başka bir şeyi değil.

## Risk 3: sizin adınıza çalışan

Elle kiraya vermek tasarım gereği güvenlidir — ama her gün yapılan bir iştir, bu yüzden birçok sahip
onu bir operatöre devreder. O anda bütün soru şuna dönüşür: **tam olarak neyi imzaladınız?**

Güvenli bir operatör izni tam olarak beş işleme izin verir — stake, oy, talep, delege etme, geri
alma — başka hiçbir şeye değil. `Transfer` yok. `UnfreezeBalanceV2` yok. `AccountPermissionUpdate`
yok. Zincir üstünde incelenebilir ve her saniye kendi anahtarınızla iptal edilebilir. ([Canlı bir
örnek olarak bizimki burada.](/tr/tron-staking/#trust))

Böyle şekillenmiş bir izinle en kötü durumlar dardır:

- **Operatör hacklenir** — saldırgan yine de fon taşıyamaz; yapabileceği en fazla şey, kaynak
  getirinizin bir dilimini 30 günlük sınırın izin verdiği kadar geciktirmektir.
- **Operatör ortadan kaybolur** — delegasyonlar kendiliğinden sona erer ve stake'iniz, siz iptal
  edene ya da devralana kadar düz oylama ödülleri kazanmaya geri döner.

Buna karşılık kırmızı bayraklar: çekim ya da unstake hakları isteyen, TRX'inizi “tutmak” isteyen ya
da kurtarma ifadesi (seed phrase) isteyen her hizmet. Uzaklaşın — bir stake'i işletmek için bunların
hiçbiri gerekmez.

## Risk 4: hiçbir şeyin sizi korumadığı şey

Dürüstlük bölümü. Enerji kiralamak TRX fiyatına karşı koruma sağlamaz — sermayeniz her durumda
TRX'tedir. Kiralama oranları da bir piyasadır: stake edilmiş toplam enerji USDT trafiğinden hızlı
büyürse oranlar aşağı kayar. Bu bir güvenlik açığı değil, getiri dalgalanmasıdır.

Gerçek bir güvenlik kuralı, çünkü dolandırıcılar bu nişi sever: **enerjiyi kiraya vermek asla
kimseye TRX göndermeyi gerektirmez.** Her “etkinleştirme ücreti”, “kilit açma ödemesi” ya da
“kazanmaya başlamak için depozito”, ek adımlı bir hırsızlıktır.

## Her hizmete sorulacak beş soru

1. Fonlarımı transfer edebilir mi? — *hayır, kanıtlanabilir şekilde* olmalı.
2. Anaparamı unstake edebilir mi? — *hayır*.
3. Hesabımın izinlerini değiştirebilir mi? — *hayır*.
4. Bunların hepsini zincir üstünde kendim doğrulayabilir miyim? — *evet*.
5. Hizmet yarın ortadan kaybolursa ne olur? — *delegasyonlar sona erer, stake düz oylamaya döner,
   hiçbir şey ortada kalmaz*.

Bir hizmet beşini de tek ekranda cevaplayamıyorsa, cevap budur. Güvenmeyin — doğrulayın.
