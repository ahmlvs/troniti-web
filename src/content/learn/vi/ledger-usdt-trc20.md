---
title: "Ledger và USDT TRC20: nhận, gửi, và cần bao nhiêu TRX"
description: "Ledger hỗ trợ USDT trên TRON. Vì sao USDT có thể không hiện, vì sao gửi lại đòi TRX, có cần 100 TRX như Ledger khuyên không, và cách trả ít hơn."
updated: 2026-12-24
publish: 2027-03-22
tags: ["fees", "basics"]
section: move
order: 5
figure:
  title: "USDT TRC20 trên Ledger"
  lines:
    - { l: "nhận USDT", r: "miễn phí, 0 TRX", tone: "ok" }
    - { l: "trước khi USDT hiện ra", r: "địa chỉ cần một ít TRX", tone: "bad" }
    - { l: "gửi khi không có năng lượng", r: "6,43 hoặc 13,03 TRX", tone: "bad" }
    - { l: "mức Ledger khuyên nên giữ", r: "100 TRX" }
    - { l: "một lần chuyển với năng lượng cần", r: "khoảng 3 TRX", tone: "accent" }
---

**Câu trả lời ngắn:** Ledger giữ, nhận và gửi được USDT TRC20. Bạn cần ứng dụng Tron trên thiết bị và một tài khoản Tron trong ứng dụng Ledger. Tài khoản phải nhận một ít TRX thì USDT của bạn mới hiện ra. Gửi đi tốn như từ mọi ví khác: 6,43 hoặc 13,03 TRX khi không có năng lượng, hoặc khoảng 2,85 TRX nếu bạn thuê năng lượng trước.

## Thiết lập và nhận

1. Cài ứng dụng **Tron** lên thiết bị qua ứng dụng của chính Ledger (Ledger Wallet, trước đây là Ledger Live).
2. Thêm một tài khoản Tron. Địa chỉ của nó bắt đầu bằng `T`.
3. **Gửi một ít TRX vào đó trước.** Trang trợ giúp của Ledger nói ít nhất 0,1 TRX sẽ kích hoạt tài khoản. Nếu chưa có, ứng dụng không hiển thị token của tài khoản, kể cả khi USDT đã đến.
4. Bấm Nhận (Receive) và **so địa chỉ trên màn hình thiết bị** với địa chỉ trong ứng dụng. Đây chính là lý do để dùng ví cứng: virus có thể đổi địa chỉ trên máy tính, nhưng không đổi được trên thiết bị.
5. Gửi USDT vào đó với mạng TRC20. Nó tự hiện ra dưới tài khoản Tron.

**USDT đã đến mà số dư vẫn bằng 0?** Hãy xem địa chỉ trên [Tronscan](https://tronscan.org). Nếu USDT nằm ở đó thì nó an toàn, tài khoản chỉ còn thiếu số TRX đầu tiên.

## Gửi đi, và trả ít hơn

Một lần chuyển USDT cần 64.285 năng lượng, hoặc 130.285 nếu người nhận không có USDT. Tài khoản Ledger tự nó không có năng lượng, nên mạng sẽ đốt TRX.

| | bị đốt khi không có năng lượng | với năng lượng thuê |
| --- | --- | --- |
| người nhận có USDT | 6,43 TRX | 2,5 TRX |
| người nhận không có USDT | 13,03 TRX | 5 TRX |
| băng thông, nếu đã dùng hết 600 miễn phí hôm nay | 0,345 TRX | 0,345 TRX |

Cách thuê cho Ledger:

1. Từ chính tài khoản Tron đó trên Ledger, gửi 2,5 hoặc 5 TRX trên trang [Thuê năng lượng TRON](/vi/rent-tron-energy/). Đó là một lần chuyển TRX bình thường: không phải kết nối gì, cũng không phải ký thêm gì.
2. Sau khoảng 15 giây, năng lượng đã ở trên địa chỉ Ledger của bạn. Nó ở đó một giờ.
3. Gửi USDT. Kiểm tra người nhận và số tiền trên màn hình thiết bị.

## Có cần 100 TRX không?

Ledger khuyên giữ ít nhất 100 TRX để trả phí. Đó là khoản dự phòng an toàn cho nhiều lần chuyển, còn mạng thì không đòi hỏi như vậy. Cho một lần chuyển với năng lượng thuê, 3 TRX là đủ; không có năng lượng thì 7 TRX, hoặc 14 nếu người nhận không có USDT ([xem bảng](/vi/learn/how-much-trx-to-send-usdt/)).

## Stake TRX trên Ledger

Ứng dụng Ledger không tự stake TRX được. Bạn kết nối thiết bị với [Tronscan](https://tronscan.org) rồi stake ở đó, còn khóa vẫn nằm trong thiết bị. Có hai điều cần biết:

- TRX đã stake **không hiện** trong số dư của Ledger. Nó không mất: hãy xem địa chỉ trên Tronscan.
- Phải mất **14 ngày** để lấy lại, dù một trang trợ giúp cũ nào đó nói gì ([rút stake hoạt động thế nào](/vi/learn/unstake-trx/)).

## Phần an toàn phụ thuộc vào bạn

- **24 từ không bao giờ được gõ** trên máy tính, điện thoại hay trang web, chỉ nhập trên chính thiết bị. Ledger sẽ không bao giờ hỏi chúng.
- **Đọc kỹ thứ bạn ký.** Thiết bị bảo vệ khóa, không bảo vệ quyết định của bạn. Nếu màn hình hiện một lệnh *approve* hoặc một thay đổi quyền mà bạn không chờ đợi, hãy từ chối ([vì sao](/vi/learn/revoke-tron-token-approval/)).
- **Thử với số tiền nhỏ** trước lần chuyển lớn đầu tiên.

Trezor là một lựa chọn khác: Safe 3, Safe 5, Safe 7 và Model T của hãng dùng được với TRON và các token TRC20.

*Nguồn: các trang trợ giúp của Ledger và hướng dẫn của Trezor, đọc ngày 24/12/2026; năng lượng mỗi lần chuyển đo trên 19.661 lần chuyển USDT từ ngày 22 đến 24/12. Chúng tôi không có liên hệ gì với Ledger hay Trezor.*
