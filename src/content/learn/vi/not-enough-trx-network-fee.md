---
title: "Không đủ TRX để trả phí mạng: phải làm gì"
description: "Ví có USDT nhưng báo không đủ TRX để trả phí mạng. Bạn thiếu bao nhiêu TRX, vì sao không trả được bằng USDT, và bốn cách để gửi."
updated: 2026-12-24
publish: 2027-01-14
tags: ["errors", "fees"]
section: send
order: 7
figure:
  title: "“Không đủ TRX để trả phí mạng”"
  lines:
    - { l: "USDT có mất không?", r: "không, chưa gửi gì cả", tone: "ok" }
    - { l: "TRX cần có", r: "6,8 hoặc 13,4", tone: "bad" }
    - { l: "thuê năng lượng", r: "khoảng 3 TRX", tone: "accent" }
    - { l: "ví khác trả tiền năng lượng", r: "0 TRX trên ví của bạn", tone: "ok" }
---

**Thông báo này nghĩa là gì:** USDT của bạn an toàn, chưa có gì được gửi đi. Ví đã tính phí mạng TRON, thấy bạn có
ít TRX hơn mức đó và dừng lại. Bạn cần **6,8 TRX** trong ví để gửi USDT đến địa chỉ đang có USDT, hoặc **13,4 TRX**
đến địa chỉ không có. Hoặc bạn có thể gửi với **khoảng 3 TRX**, thậm chí không cần TRX nào, nếu ví có năng lượng.

Phí chỉ trả được bằng TRX. Mạng không trừ phí vào USDT của bạn, dù bạn có bao nhiêu đi nữa.

## Chọn trường hợp của bạn

| bạn có gì | lối ra nhanh nhất |
| --- | --- |
| có TRX, nhưng ít hơn 6,8 | thuê năng lượng: 2,5 TRX, cộng 0,35 cho băng thông |
| ví này không có TRX, nhưng ví khác hoặc bạn bè có | mua năng lượng cho địa chỉ này và thanh toán từ đó |
| không có TRX ở đâu cả, có USDT trên sàn | rút vài TRX từ sàn về địa chỉ này |
| không nhờ được ai, và bạn sẽ còn nhận USDT | GasFree: phí thu bằng USDT |

### 1. Bạn có khoảng 3 TRX

Gửi 2,5 TRX từ ví này trên [Thuê năng lượng TRON](/vi/rent-tron-energy/). Sau khoảng 15 giây, 65.500 năng lượng sẽ
về, đủ cho một lần chuyển đến địa chỉ có USDT. Rồi mở lại màn hình Gửi. Nếu người nhận không có USDT, bạn cần
131.000 năng lượng, giá 5 TRX.

### 2. Ví này không có chút TRX nào

Có thể mua năng lượng cho bất kỳ địa chỉ nào đã kích hoạt và trả tiền từ bất kỳ địa chỉ nào khác: trên
[Mua năng lượng TRON](/vi/buy-tron-energy/), hãy nhập địa chỉ của bạn làm người nhận. Với năng lượng và băng thông
miễn phí hằng ngày, lần chuyển cần 0 TRX.

### 3. Nạp thêm TRX

Cách đơn giản nhất, và đắt nhất: 7 TRX cho người nhận có USDT, 14 TRX cho người không có
([lấy TRX ở đâu](/vi/learn/how-to-get-trx-for-fees/)).

### 4. GasFree

TronLink và một số ví khác có thể thu phí bằng USDT. Cách này chỉ dùng được với USDT nằm trên một địa chỉ GasFree
riêng, nên nó không giải phóng được số USDT bạn đang nhìn thấy lúc này
([chi phí của nó](/vi/learn/gasfree-tronlink-fee/)).

## “Nhưng tôi có TRX mà”

Thông báo này thường hiện cả trên ví có TRX. Các lý do hay gặp:

- **Số dư USDT của người nhận bằng 0.** Phí là 13,03 TRX, không phải 6,43. Hãy kiểm tra địa chỉ trên
  [Tronscan](https://tronscan.org).
- **TRX của bạn đang được stake.** TRX đã stake vẫn là của bạn, nhưng phí không được trừ vào đó. Mặt khác, TRX stake
  để lấy năng lượng cho năng lượng mỗi ngày; còn nếu stake để lấy băng thông thì nó không giúp gì cho USDT.
- **Ví giữ lại một khoản dự phòng.** Một số ví đòi nhiều hơn mức phí khá xa. Trang trợ giúp của Binance tại Mỹ mô tả
  một ví đòi [thêm 13,5 hoặc 26,7 TRX](https://support.binance.us/en/articles/18573176-sending-usdt-on-tron-trx-fees-minimums-and-the-reserve).
  Các con số này khớp với giá năng lượng trước ngày 29/8/2025, khi giá là 210 SUN; bây giờ là 100. Mạng sẽ đốt 6,43
  hoặc 13,03, nhưng ví không cho bạn bắt đầu nếu có ít hơn mức nó muốn. Có năng lượng trên địa chỉ thường làm giảm
  mức nó đòi.
- **TRX nằm ở địa chỉ khác hoặc mạng khác.** Một ứng dụng ví có thể chứa nhiều địa chỉ TRON. TRX phải nằm trên đúng
  địa chỉ đang giữ USDT.
- **Bạn đang gửi chính TRX.** Số tiền gửi và phí cộng lại phải nằm trong số dư.

## Nếu ví cho gửi, nhưng lần chuyển thất bại

Đó là trường hợp khác. Lần chuyển đã bắt đầu, TRX cạn giữa chừng, và phần đã đốt thì mất. Trong mẫu 19.699 lần chuyển
USDT từ ngày 22 đến 24/12/2026 của chúng tôi, chuyện này xảy ra với 24 lần
([tốn bao nhiêu và cách khắc phục](/vi/learn/tron-out-of-energy-error/)).

## Đừng trả tiền cho ai để “mở khóa” ví

Thiếu phí không phải là bị khóa. Nếu một “nhân viên hỗ trợ” bảo bạn gửi TRX để giải phóng USDT, hoặc hỏi cụm từ khôi
phục để giúp bạn, đó là lừa đảo. Những ví được chia sẻ trong các nhóm chat, có USDT và “chỉ cần một ít TRX”, cũng vậy
([cái bẫy đó hoạt động thế nào](/vi/learn/tron-multisig-scam/)).

*Số liệu: năng lượng mỗi lần chuyển và giá đốt là của chính mạng, đọc ngày 24/12/2026.*
