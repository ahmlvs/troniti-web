---
title: "Phí chuyển USDT trên TronLink: tốn bao nhiêu TRX, và cách giảm nhờ năng lượng"
description: "TronLink không thu thêm gì: một lần chuyển USDT đốt 6,43 hoặc 13,03 TRX khi không có năng lượng. Cách đọc màn hình xác nhận và gửi với chi phí thấp hơn."
updated: 2026-12-24
publish: 2027-01-28
tags: ["fees", "energy"]
section: send
order: 8
figure:
  title: "gửi USDT từ TronLink"
  lines:
    - { l: "phí của chính TronLink", r: "0", tone: "ok" }
    - { l: "không năng lượng, người nhận có USDT", r: "6,43 TRX", tone: "bad" }
    - { l: "không năng lượng, người nhận không có", r: "13,03 TRX", tone: "bad" }
    - { l: "đã hết băng thông miễn phí", r: "+0,345 TRX" }
    - { l: "ví có năng lượng", r: "0 TRX", tone: "ok" }
    - { l: "thuê ở troniti trước khi gửi", r: "2,5 TRX", tone: "accent" }
---

**Câu trả lời ngắn:** TronLink không thu phí chuyển tiền, mạng TRON mới thu. Một lần chuyển USDT đốt **6,43 TRX** khi người nhận có USDT
và **13,03 TRX** khi họ không có. Nếu ví của bạn có năng lượng, mạng dùng nó trước và không đốt gì. Vậy cách để trả ít hơn trong TronLink
là có sẵn năng lượng ở đó **trước khi** bấm Gửi.

## Năng lượng và băng thông trong TronLink

TronLink hiển thị hai loại tài nguyên bên cạnh số dư.

- **Năng lượng** trả cho việc chạy hợp đồng USDT: 64.285 cho người nhận có USDT, 130.285 cho người không có. Ví mới có 0. Nó đến từ việc
  stake TRX hoặc từ việc thuê.
- **Băng thông** trả cho kích thước giao dịch, 345 cho một lần chuyển USDT. Mỗi ví đã kích hoạt nhận 600 miễn phí mỗi ngày, đủ cho một lần.

Phần nào thiếu sẽ bị đốt từ TRX của bạn: 100 SUN cho một đơn vị năng lượng, 1.000 SUN cho một đơn vị băng thông. 6,43 và 0,345 là từ đó
mà ra.

## Đọc màn hình xác nhận trước khi ký

| TronLink hiển thị gì | nghĩa là gì |
| --- | --- |
| khoảng 6,4 TRX | không có năng lượng; người nhận có USDT |
| khoảng 13 TRX | không có năng lượng; người nhận hiện không có USDT |
| tài nguyên, và 0 TRX | năng lượng và băng thông của bạn đủ trả |
| 0,345 TRX | đủ năng lượng, băng thông miễn phí hôm nay đã hết |
| cảnh báo không đủ TRX hoặc năng lượng | dừng lại: [lần chuyển thất bại vẫn tốn tiền](/vi/learn/tron-out-of-energy-error/) |

Con số đó là ước tính cho thời điểm này. Nếu người nhận tiêu hết số USDT cuối cùng trước khi khoản của bạn đến, lần chuyển sẽ cần gấp đôi
năng lượng.

## Cách gửi USDT từ TronLink với chi phí thấp hơn

1. **Kiểm tra người nhận.** Mở địa chỉ trên [Tronscan](https://tronscan.org). Có USDT, dù bao nhiêu: 65.000 năng lượng là đủ. Bằng 0: bạn
   cần 131.000.
2. **Thuê năng lượng từ chính ví này.** Trên [Thuê năng lượng TRON](/vi/rent-tron-energy/), gửi 2,5 TRX để nhận 65.500 năng lượng hoặc 5
   TRX để nhận 131.000. Nó về trong khoảng 15 giây và ở lại một giờ.
3. **Xem năng lượng trong TronLink.** Chờ đến khi con số thay đổi.
4. **Gửi USDT.** Màn hình xác nhận lúc này phải hiện tài nguyên thay vì 6,43 TRX.

Hãy để lại khoảng 0,5 TRX trong ví cho băng thông. Tổng cộng là khoảng 2,85 TRX thay vì 6,43, hoặc 5,35 thay vì 13,03.

Gửi từ ví không có TRX? Đăng nhập vào [Mua năng lượng TRON](/vi/buy-tron-energy/) bằng TronLink, đặt ví đó làm người nhận, và thanh toán từ
ví khác. Nhiều lần chuyển mỗi ngày? Hãy so sánh [stake và thuê](/vi/learn/tron-energy-per-trx-staked/).

## GasFree trong TronLink

TronLink cũng hỗ trợ GasFree: không cần TRX, và phí là 1,5 USDT mỗi lần chuyển. Nó chỉ dùng được với USDT nằm trên một địa chỉ GasFree
riêng. Với người nhận có USDT, nó tốn khoảng gấp đôi năng lượng thuê; với người không có thì ngang nhau
([GasFree hoạt động thế nào](/vi/learn/gasfree-tronlink-fee/)).

## Hai điều cần cẩn thận

- **Lời mời “năng lượng miễn phí” đòi bạn ký.** Không ai cần chữ ký, quyền hay cụm từ khôi phục của bạn để đưa năng lượng cho bạn. Địa chỉ
  là đủ. Yêu cầu ký một lệnh *approval* hoặc *permission update* là cách để lấy token của bạn
  ([cách kiểm tra](/vi/learn/revoke-tron-token-approval/)).
- **Ứng dụng giả mạo.** Chỉ cài TronLink từ tronlink.org hoặc từ liên kết ở đó đến cửa hàng ứng dụng của bạn.

*Nguồn: năng lượng mỗi lần chuyển, đếm trên 19.661 lần chuyển USDT từ ngày 22 đến 24/12/2026: 80% dùng 64.285 và 20% dùng 130.285. Giá là
tham số hiện hành của chuỗi. Giá của chúng tôi nằm trên trang Thuê.*
