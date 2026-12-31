---
title: "Cần bao nhiêu TRX để chuyển USDT: 100, 1.000 hay 50.000 USDT"
description: "Cần 6,8 TRX để chuyển USDT TRC20 với số tiền bất kỳ đến ví đang có USDT, và 13,4 TRX đến ví không có USDT. Đã kiểm tra trên 19.661 lần chuyển thật."
updated: 2026-12-24
publish: 2026-12-31
tags: ["fees", "basics"]
section: send
order: 6
figure:
  title: "TRX cần giữ cho một lần chuyển USDT"
  lines:
    - { l: "người nhận có USDT", r: "6,8 TRX" }
    - { l: "người nhận không có USDT", r: "13,4 TRX" }
    - { l: "100 USDT hay 50.000 USDT", r: "như nhau", tone: "ok" }
    - { l: "với năng lượng thuê", r: "khoảng 3 TRX", tone: "accent" }
---

**Câu trả lời ngắn:** hãy giữ **7 TRX** trong ví để chuyển USDT TRC20 đến địa chỉ đang có USDT, và **14
TRX** để chuyển đến địa chỉ không có USDT. Số USDT không quan trọng: 100, 1.000 và 50.000 USDT tốn như
nhau. Với năng lượng thuê, khoảng **3 TRX** là đủ.

## Con số chính xác

| người nhận | năng lượng | bị đốt cho năng lượng | + băng thông | giữ trong ví |
| --- | --- | --- | --- | --- |
| có USDT, bao nhiêu cũng được | 64.285 | 6,43 TRX | 0,345 TRX | **6,8 TRX** |
| số dư USDT bằng 0 | 130.285 | 13,03 TRX | 0,345 TRX | **13,4 TRX** |

Phần băng thông chỉ bị đốt nếu bạn đã gửi gì đó trong một ngày qua: mỗi tài khoản nhận 600 băng thông
miễn phí mỗi ngày, và một lần chuyển USDT dùng 345.

Cộng thêm **1 TRX** nếu lần chuyển có ghi chú (memo) hoặc ví cần nhiều hơn một chữ ký.

## Chuyển 1.000 USDT có tốn hơn chuyển 100 không?

Không. Chúng tôi đã đọc mọi lần chuyển USDT trong 240 block từ ngày 22 đến 24/12/2026, tổng cộng 19.661
lần thành công, và chia chúng theo số tiền:

| số tiền chuyển | số lần chuyển | năng lượng, đến ví có USDT | năng lượng, đến ví không có USDT |
| --- | --- | --- | --- |
| 1–10 USDT | 1.432 | 64.285 | 130.285 |
| 10–100 USDT | 4.432 | 64.285 | 130.285 |
| 100–1.000 USDT | 6.400 | 64.285 | 130.285 |
| 1.000–10.000 USDT | 4.650 | 64.285 | 130.285 |
| 10.000–100.000 USDT | 1.335 | 64.285 | 130.285 |
| trên 100.000 USDT | 300 | 64.285 | 130.285 |

Mọi lần chuyển, không trừ lần nào, đều dùng một trong hai con số đó. Phí trả cho việc chạy hợp đồng, và
hợp đồng làm cùng một việc với mọi số tiền. Vì vậy một lần chuyển lớn rẻ hơn nhiều so với vài lần nhỏ.

## Làm sao biết người nhận thuộc loại nào

Dán địa chỉ vào [Tronscan](https://tronscan.org) và xem số dư USDT của nó.

- **Có USDT, dù chỉ 0,01**: con số thấp hơn.
- **USDT bằng 0**: con số cao hơn. Trong đó có cả những địa chỉ từng có USDT nhưng đã chuyển đi hết, và
  phần lớn địa chỉ nạp của các sàn, nơi sàn gom hết tiền sau mỗi lần nạp.

Trong mẫu của chúng tôi, cứ năm lần chuyển thì một lần (20%) đến địa chỉ có số dư bằng 0. Nếu bạn không
kiểm tra được, hãy tính theo 14 TRX.

## Vì sao ví đòi nhiều hơn số thực sự bị đốt

Ví hiển thị một con số ước tính và thường cộng thêm phần dự phòng, nên có thể đòi 10, 15 hay thậm chí 30
TRX. Một số trang trợ giúp vẫn ghi 13,5 và 27 TRX. Đó là con số đúng cho đến ngày 29/8/2025, khi TRON hạ
giá năng lượng từ 210 xuống 100 SUN. Số thực sự bị đốt hôm nay nằm trong bảng ở trên. Phần TRX còn lại
vẫn ở trong ví của bạn.

Tuy vậy, đừng chuyển khi có ít hơn con số trong bảng. Lần chuyển cạn giữa chừng sẽ thất bại, và số TRX nó
đã đốt không được hoàn lại ([chuyện gì xảy ra khi đó](/vi/learn/tron-out-of-energy-error/)).

## Làm sao để cần ít TRX hơn

**Thuê năng lượng cho lần chuyển này.** Gửi 2,5 TRX từ chính ví đó trên
[Thuê năng lượng TRON](/vi/rent-tron-energy/), và 65.500 năng lượng sẽ về trong khoảng 15 giây. Nếu người
nhận không có USDT, hãy gửi 5 TRX để nhận 131.000. Giữ lại khoảng 0,35 TRX cho băng thông. Tổng cộng:
khoảng 2,85 TRX thay vì 6,43, hoặc 5,35 thay vì 13,03. Ở các nhà cung cấp khác, giá thay đổi trong ngày
([so sánh giá](/vi/tron-energy-price/)).

**Chuyển mỗi ngày?** Vậy hãy xem cách [stake TRX để có năng lượng](/vi/learn/tron-energy-per-trx-staked/): mỗi ngày một lần chuyển cần khoảng 6.600
TRX đã stake, và bạn lấy lại TRX khi rút stake.

**Không có chút TRX nào?** Có [ba cách chuyển USDT mà không cần TRX](/vi/learn/send-usdt-without-trx/).

*Cách chúng tôi đo: mọi lệnh gọi `transfer` đến hợp đồng USDT trong 240 block mainnet, cứ 240 block lấy
một, từ ngày 22 đến 24/12/2026, đọc kèm biên lai. Giá đốt là tham số hiện hành của mạng: 100 SUN cho mỗi
đơn vị năng lượng, 1.000 SUN cho mỗi byte băng thông.*
