---
title: "Phí chuyển USDT TRC20 trên Trust Wallet: vì sao là 6 hay 13 TRX, và cách giảm"
description: "Chuyển USDT TRC20 từ Trust Wallet đốt 6,43 TRX, hoặc 13,03 nếu người nhận không có USDT. Tính năng thuê năng lượng Tronify làm gì và cách trả ít hơn."
updated: 2026-12-24
publish: 2026-12-28
tags: ["fees", "energy"]
section: send
order: 5
figure:
  title: "USDT TRC20 từ Trust Wallet"
  lines:
    - { l: "người nhận có USDT", r: "6,43 TRX", tone: "bad" }
    - { l: "người nhận không có USDT", r: "13,03 TRX", tone: "bad" }
    - { l: "Trust Wallet tự thuê (Tronify)", r: "rẻ hơn tới 40%" }
    - { l: "ví đã có sẵn năng lượng", r: "0 TRX", tone: "ok" }
    - { l: "thuê ở troniti trước khi gửi", r: "2,5 TRX", tone: "accent" }
---

**Câu trả lời ngắn:** khoản phí này không do Trust Wallet đặt ra, mà do mạng TRON. Khi địa chỉ của bạn
không có năng lượng, một lần chuyển USDT đốt **6,43 TRX** nếu người nhận đang có USDT và **13,03 TRX** nếu
họ không có. Cộng 0,345 TRX nếu hôm nay bạn đã gửi gì đó. Nếu địa chỉ có sẵn năng lượng, mạng dùng nó trước
và không đốt gì cho phần đó.

## Khoản phí trên màn hình nghĩa là gì

| phí bạn thấy | vì sao |
| --- | --- |
| khoảng 6,4 TRX | người nhận có USDT; ví của bạn không có năng lượng |
| khoảng 6,8 TRX | như trên, và băng thông miễn phí hôm nay đã dùng hết |
| khoảng 13 TRX | số dư USDT của người nhận hiện bằng 0 |
| khoảng 3–4 TRX, hoặc một số tiền bằng USDT | Trust Wallet đang thuê năng lượng cho bạn |
| 0 hoặc 0,345 TRX | ví của bạn đã có đủ năng lượng |

Số tiền bạn gửi không thay đổi gì: 5 USDT và 50.000 USDT cần cùng lượng năng lượng. Thứ khiến phí tăng gấp
đôi là số dư của người nhận. Ghi số dư USDT đầu tiên vào hợp đồng tốn 130.285 năng lượng thay vì 64.285
([phí được tính thế nào](/vi/learn/usdt-trc20-transfer-fee/)).

## Trust Wallet có thể tự thuê năng lượng

Từ ngày 31/10/2025, Trust Wallet hợp tác với Tronify, một nhà cung cấp năng lượng. Khi thuê rẻ hơn đốt, ứng
dụng tự làm việc đó ngay trong màn hình Gửi thông thường, chọn TRX hoặc USDT làm cách thanh toán, và hiển
thị tổng số tiền trước khi bạn xác nhận. Trust Wallet nói rằng cách này tiết kiệm
[tới 40%](https://trustwallet.com/blog/announcements/smarter-tron-transfers). Với lần chuyển 6,43 TRX, tức
là còn khoảng 3,9 TRX.

Đó là một lựa chọn mặc định hợp lý: không phải thiết lập gì. Nhưng đó không phải giá thấp nhất. Tháng này,
các nhà cung cấp rẻ nhất lấy trung bình khoảng 1,5 TRX cho cùng lượng năng lượng
([giá hiện tại](/vi/tron-energy-price/)).

**"Renting energy with Tronify has failed."** Thông báo này nghĩa là lần này ứng dụng không thuê được năng
lượng. USDT của bạn chưa đi đâu cả. Bạn có thể gửi với phí mạng thông thường nếu có đủ TRX (6,43 hoặc 13,03,
cộng 0,35), thử lại sau, hoặc tự đưa năng lượng vào ví như hướng dẫn bên dưới.

## Cách trả ít hơn: năng lượng trước, rồi mới Gửi

1. **Xem địa chỉ người nhận** trên [Tronscan](https://tronscan.org). Có USDT, dù bao nhiêu: bạn cần 65.000
   năng lượng. Bằng 0: 131.000.
2. **Thuê năng lượng từ chính địa chỉ Trust Wallet đó.** Trên [Thuê năng lượng TRON](/vi/rent-tron-energy/),
   gửi 2,5 TRX để nhận 65.500 năng lượng, hoặc 5 TRX để nhận 131.000. Năng lượng về ví đã thanh toán trong
   khoảng 15 giây và ở đó một giờ. Không cần tài khoản, không cần kết nối ví.
3. **Mở lại màn hình Gửi** để ứng dụng tính lại phí, và kiểm tra trước khi xác nhận.
4. Gửi USDT trong vòng một giờ đó.

Hãy giữ thêm khoảng 0,5 TRX: việc thanh toán năng lượng dùng một phần băng thông miễn phí trong ngày của
bạn, nên lần chuyển USDT sẽ đốt 0,345 TRX. Khi đó cả lần chuyển tốn khoảng 2,85 TRX thay vì 6,43.

## Trust Wallet không có chút TRX nào

Bạn vẫn gửi được. Có thể mua năng lượng **cho** địa chỉ của bạn và thanh toán từ bất kỳ ví nào khác: trên
[Mua năng lượng TRON](/vi/buy-tron-energy/), hãy nhập địa chỉ Trust Wallet của bạn làm người nhận. Nếu địa
chỉ chưa từng nhận TRX, nó phải được kích hoạt trước
([cả ba cách gửi USDT khi không có TRX](/vi/learn/send-usdt-without-trx/)).

## Trước khi xác nhận

- **Mạng là TRON.** Địa chỉ bắt đầu bằng `T`, và token có nhãn TRC20. USDT trên BNB Smart Chain hay Ethereum
  là token khác, với mức phí khác.
- **Địa chỉ được sao chép từ người nhận**, không phải từ lịch sử giao dịch của bạn: kẻ lừa đảo cài những địa
  chỉ trông gần giống vào đó ([cách kiểm tra một địa chỉ](/vi/learn/usdt-trc20-address/)).
- **Có đủ năng lượng hoặc TRX.** Lần chuyển thiếu sẽ thất bại, và số năng lượng cùng TRX nó đã dùng thì mất
  ([một lần chuyển thất bại tốn bao nhiêu](/vi/learn/tron-out-of-energy-error/)).

*Nguồn: năng lượng mỗi lần chuyển và giá đốt được đọc từ chuỗi (24/12/2026: 100 SUN cho mỗi đơn vị năng
lượng). Tính năng Tronify theo mô tả của Trust Wallet, trang cập nhật ngày 19/8/2026. Giá của các nhà cung
cấp là số liệu chúng tôi đọc mỗi giờ trong bốn tuần qua.*
