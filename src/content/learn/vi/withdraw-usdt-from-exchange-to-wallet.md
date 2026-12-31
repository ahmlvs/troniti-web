---
title: "Cách rút USDT từ sàn về ví cá nhân (TRC20)"
description: "Sáu bước chuyển USDT từ Binance, Bybit, OKX hay sàn khác về ví TRON của bạn: chọn mạng, địa chỉ, phí, và nên rút kèm thứ gì."
updated: 2026-12-24
publish: 2027-02-22
tags: ["basics", "fees"]
section: move
order: 3
figure:
  title: "từ sàn về ví của bạn"
  lines:
    - { l: "mạng", r: "mạng của địa chỉ ví bạn" }
    - { l: "địa chỉ TRC20", r: "bắt đầu bằng T, 34 ký tự" }
    - { l: "phí của sàn qua TRC20", r: "1–2 USDT, mọi số tiền" }
    - { l: "lần rút đầu tiên", r: "thử số tiền nhỏ", tone: "ok" }
    - { l: "rút kèm", r: "khoảng 10 TRX để dùng sau", tone: "accent" }
---

**Câu trả lời ngắn:** trong ví, sao chép địa chỉ USDT của bạn trên TRON (bắt đầu bằng `T`). Trên sàn, bấm Rút, chọn USDT, mạng **TRC20**, dán địa chỉ, rút thử một khoản nhỏ, rồi rút phần còn lại. Sàn lấy 1 đến 2 USDT. Ví của bạn không cần TRX để nhận, nhưng sẽ cần một ít để gửi đi sau này, nên hãy rút kèm một ít TRX.

## Trước khi bắt đầu

- **Một ví hỗ trợ TRON**: TronLink, Trust Wallet, Ledger và nhiều ví khác. Hãy viết cụm từ khôi phục ra giấy. Ai có nó thì người đó có USDT.
- **Sàn có thể tạm chặn bạn.** Sau khi đổi mật khẩu, dùng thiết bị mới hoặc nạp tiền lần đầu bằng thẻ, việc rút thường bị khóa một ngày hoặc lâu hơn. Hãy kiểm tra điều này trước khi bạn cần tiền.

## Từng bước

1. **Sao chép địa chỉ trong ví.** Mở USDT có nhãn TRC20, bấm Nhận, sao chép. Địa chỉ bắt đầu bằng `T` và có 34 ký tự.
2. **Trên sàn, mở Rút và chọn USDT.** Ở nhiều sàn, bước tiếp theo là chọn mạng. Hãy chọn **TRON (TRC20)**. Đó phải là mạng của địa chỉ bạn: `T…` là TRON, `0x…` là Ethereum, BNB Smart Chain và các mạng tương tự.
3. **Dán địa chỉ và so toàn bộ** với địa chỉ trong ví, không chỉ vài ký tự đầu và cuối. TRC20 không cần memo.
4. **Xem phí và mức rút tối thiểu.** Phí cố định: 2 USDT trên Binance và OKX, 1,3 trên Bybit, 1,2 trên MEXC và HTX vào tháng 12/2026 ([bảng đầy đủ](/vi/learn/usdt-withdrawal-fees-exchanges/)). Phí thường được trừ vào số tiền về ví.
5. **Rút số tiền nhỏ nhất được phép trước.** Khi nó đã về ví, hãy rút phần còn lại. Lần thử tốn thêm một khoản phí. Với 1.000 USDT, đó là khoản bảo hiểm rẻ; với 30 USDT thì không đáng.
6. **Xác nhận** bằng mã từ điện thoại hoặc email, rồi chờ. Mạng mất [khoảng một phút](/vi/learn/how-long-does-usdt-trc20-transfer-take/); khâu kiểm tra của chính sàn có thể lâu hơn.

## Rút kèm một ít TRX

Đây là bước mọi người hay quên. USDT về ví trống không gặp trở ngại gì, nhưng sau đó không đi ra được, vì gửi đi cần năng lượng hoặc TRX. Hãy rút **khoảng 10 TRX** trong cùng ngày, qua mạng TRON. Phí là 1 đến 3 TRX, và mức tối thiểu của Binance là 20 TRX ([phí theo từng sàn](/vi/learn/how-to-get-trx-for-fees/)).

Việc này cũng kích hoạt địa chỉ mới. Với 3 TRX, sau này bạn có thể [thuê năng lượng](/vi/rent-tron-energy/) và gửi USDT với 2,5 TRX thay vì đốt 6,43.

## TRC20 hay mạng khác?

TRC20 không còn là đường ra rẻ nhất khỏi sàn. Nếu USDT sẽ nằm lại trong ví của bạn và ví hỗ trợ, BNB Smart Chain hoặc TON thường tốn dưới 0,3 USDT. Hãy chọn TRC20 khi:

- người bạn trả tiền yêu cầu TRC20;
- bạn sẽ chuyển tiếp đến một nơi chỉ nhận TRC20;
- bạn không muốn giữ BNB hay ETH cho khoản phí tiếp theo.

Mọi con số nằm trong bài [mạng rẻ nhất để chuyển USDT](/vi/learn/cheapest-network-to-send-usdt/).

## Nếu tiền không đến

1. Xem lệnh rút trong lịch sử của sàn. **Không có TXID** nghĩa là chưa được gửi: hãy chờ, hoặc viết cho bộ phận hỗ trợ.
2. Có TXID: [tra nó trên Tronscan](/vi/learn/check-usdt-trc20-transaction-tronscan/). Nếu giao dịch thành công và đúng địa chỉ của bạn, USDT đang ở đó, chỉ là ví không hiển thị. Hãy thêm token USDT (TRC20).
3. Bạn đã chọn mạng khác. Nếu địa chỉ là của chính bạn, USDT thường vẫn an toàn:
   [cần làm gì](/vi/learn/usdt-sent-to-wrong-address-or-network/).

*Nguồn: phí rút và mức tối thiểu từ dữ liệu công khai của chính các sàn, ngày 24/12/2026; riêng Bybit, OKX và MEXC lấy từ một bảng so sánh kiểm tra ngày 1–3/12. Phí thay đổi không báo trước, nên hãy tin vào con số trên màn hình rút tiền.*
