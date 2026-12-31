---
title: "Địa chỉ USDT TRC20: trông thế nào, tìm ở đâu, cần kiểm tra gì"
description: "Địa chỉ USDT TRC20 bắt đầu bằng T và có 34 ký tự. Cách tìm địa chỉ của bạn, phân biệt với mạng khác và tránh địa chỉ gần giống trong lịch sử."
updated: 2026-12-24
publish: 2027-03-01
tags: ["safety", "basics"]
section: safety
order: 3
figure:
  title: "một địa chỉ USDT TRC20"
  lines:
    - { l: "ký tự đầu tiên", r: "T" }
    - { l: "độ dài", r: "34 ký tự" }
    - { l: "cùng địa chỉ cho TRX và token TRC20 khác", r: "đúng", tone: "ok" }
    - { l: "memo hay tag", r: "không cần", tone: "ok" }
    - { l: "0x… thay vì T…", r: "mạng khác", tone: "bad" }
    - { l: "khoản siêu nhỏ từ địa chỉ gần giống", r: "đừng chép từ lịch sử", tone: "accent" }
---

**Câu trả lời ngắn:** địa chỉ USDT TRC20 là một địa chỉ TRON bình thường. Nó **bắt đầu bằng chữ T hoa và có 34 ký tự**, gồm chữ cái và chữ số. Một địa chỉ chứa cả TRX, USDT và mọi token khác của bạn trên TRON. Nếu địa chỉ bắt đầu bằng `0x`, `UQ`, `EQ` hoặc `bc1`, nó thuộc về mạng khác.

## Cách nhận biết

| địa chỉ bắt đầu bằng | mạng | gửi USDT TRC20 đến đó được không |
| --- | --- | --- |
| `T`, 34 ký tự | TRON | được |
| `0x`, 42 ký tự | Ethereum, BNB Smart Chain, Polygon và các mạng khác | không |
| `UQ` hoặc `EQ` | TON | không |
| `1`, `3`, `bc1` | Bitcoin | không |
| 32–44 ký tự, không có phần đầu cố định | Solana | không |

Chữ hoa và chữ thường là khác nhau. Các ký tự `0`, `O`, `I` và `l` không bao giờ có trong địa chỉ TRON, vì chúng dễ bị nhầm. Vài ký tự cuối là mã kiểm tra, nên nếu bạn gõ sai một chữ, ví sẽ từ chối địa chỉ thay vì gửi tiền cho người lạ.

## Tìm địa chỉ của bạn ở đâu

- **Trong ví:** mở USDT có nhãn TRC20 (hoặc TRON), bấm Nhận. TronLink, Trust Wallet và Ledger hiển thị cùng địa chỉ `T…` đó cho TRX.
- **Trên sàn:** Nạp, USDT, mạng TRC20. Đây là địa chỉ của sàn dành cho tài khoản của bạn. Hãy kiểm tra lại mỗi lần, vì sàn có thể đổi địa chỉ.

Có cần TRX để nhận không? [Không](/vi/learn/do-you-need-trx-to-receive-usdt/).

## Hai loại địa chỉ không phải của bạn

**Hợp đồng USDT**, `TR7NHqjeKQxGTCi8q8ZY4pL8otSzgjLj6t`. Đây là địa chỉ của chính token. Bạn cần nó để thêm token vào ví hoặc để kiểm tra USDT có thật không. **Đừng bao giờ gửi USDT đến đó.** Vẫn có người làm vậy: ngày 24/12/2026 có **909.257 USDT** nằm trên địa chỉ của chính hợp đồng, và không ai có khóa của nó.

**Địa chỉ gần giống trong lịch sử của bạn.** Kẻ lừa đảo tạo một địa chỉ có các ký tự cuối giống địa chỉ bạn hay dùng, rồi gửi cho bạn một khoản siêu nhỏ từ đó. Chúng hy vọng lần sau bạn sẽ chép địa chỉ từ lịch sử.

Chúng tôi đã xem chuyện này phổ biến đến đâu. Trong 28.856 lần chuyển TRX ở các block từ ngày 22 đến 24/12/2026, **65% có giá trị dưới 0,01 TRX**. Chúng tôi chọn ngẫu nhiên 60 lần trong số đó, và ở **27** lần, địa chỉ người gửi kết thúc bằng đúng ba ký tự như của một người mà người nhận vừa giao dịch, thường là trong vòng hai phút sau giao dịch đó. Nếu là ngẫu nhiên, chuyện này chỉ xảy ra khoảng một lần trong 195.000.

## Kiểm tra trước khi gửi

1. **Lấy địa chỉ từ người nhận**, hoặc từ sổ địa chỉ của bạn, không bao giờ từ danh sách các giao dịch cũ.
2. **So toàn bộ địa chỉ, hoặc ít nhất sáu ký tự đầu và sáu ký tự cuối.** Địa chỉ gần giống trùng ở phần cuối, và một số trùng cả phần đầu.
3. **So sau khi dán**, không phải trước: có phần mềm độc hại đổi địa chỉ ngay trong bộ nhớ tạm.
4. **Gửi thử một số tiền nhỏ trước** nếu khoản tiền quan trọng, và hỏi xem đã đến chưa.
5. Với địa chỉ của người lạ, hãy [kiểm tra xem Tether có đóng băng nó không](/vi/learn/usdt-blacklist-check-frozen-address/) và
   [xem bạn còn biết được gì nữa](/vi/learn/check-usdt-wallet-address/).

Giao dịch trên TRON không thể rút lại. Nếu tiền đã đi nhầm chỗ, hãy đọc
[những gì vẫn còn làm được](/vi/learn/usdt-sent-to-wrong-address-or-network/).

*Cách chúng tôi đo: số dư trên địa chỉ của chính hợp đồng USDT, ngày 24/12/2026. Địa chỉ gần giống: mọi lần chuyển TRX trong 240 block từ ngày 22 đến 24/12; với 60 khoản nhận ngẫu nhiên dưới 0,01 TRX, chúng tôi so người gửi với những đối tác USDT và TRX gần nhất của người nhận.*
