---
title: "Cách kiểm tra giao dịch USDT TRC20 trên Tronscan, và vì sao tiền đến chậm"
description: "Dán TXID vào Tronscan và xem bốn mục: kết quả, xác nhận, người nhận và token. Mỗi trạng thái nghĩa là gì, và vì sao USDT có thể không hiện."
updated: 2026-12-24
publish: 2027-01-21
tags: ["basics", "errors"]
section: safety
order: 1
figure:
  title: "đọc một lần chuyển USDT trên Tronscan"
  lines:
    - { l: "Result: SUCCESS + Confirmed", r: "USDT đã đến", tone: "ok" }
    - { l: "thành công, chưa xác nhận", r: "chờ khoảng một phút" }
    - { l: "Result: FAILED", r: "không có gì được chuyển", tone: "bad" }
    - { l: "không có TXID đó", r: "chưa từng được gửi", tone: "bad" }
    - { l: "cần kiểm tra cho chắc", r: "người nhận và token", tone: "accent" }
---

**Câu trả lời ngắn:** sao chép mã giao dịch (TXID) từ ví hoặc sàn, dán vào ô tìm kiếm trên [Tronscan](https://tronscan.org) và
xem kết quả. **Thành công và đã xác nhận** nghĩa là USDT đang ở địa chỉ người nhận và không ai lấy lại được. **Thất bại** nghĩa
là USDT chưa hề di chuyển. Nếu không tìm thấy gì, giao dịch chưa được gửi.

## Tìm TXID ở đâu

Đó là một chuỗi 64 chữ cái và chữ số. Trong ví, hãy mở giao dịch trong lịch sử: nó được gọi là TXID, Hash hoặc Transaction ID, và
thường có liên kết “Xem trên Tronscan”. Trên sàn, hãy xem lịch sử rút tiền; TXID chỉ xuất hiện khi sàn đã thực sự gửi giao dịch.

Không có TXID? Hãy tìm theo **địa chỉ**, của bạn hoặc của người nhận, và mở danh sách chuyển token của nó.

## Bốn thứ cần xem

1. **Kết quả.** Thành công: hợp đồng đã làm xong việc của nó. Thất bại: chưa, và lý do được ghi ngay bên cạnh, thường gặp nhất là
   `OUT_OF_ENERGY`.
2. **Số xác nhận.** Giao dịch vào block trong vài giây, và trở thành không thể đảo ngược khi 19 trong 27 nhà sản xuất block đã xây
   tiếp lên trên. Chúng tôi đã bấm giờ ngày 24/12/2026: **54 đến 57 giây**.
3. **Địa chỉ người nhận.** Hãy so toàn bộ với địa chỉ bạn được đưa, không chỉ hai đầu. Trong một lần chuyển USDT, mục “to” của
   giao dịch là chính hợp đồng USDT, `TR7NHq…jLj6t`; người nhận thật nằm ở dòng chuyển token bên dưới.
4. **Token và số tiền.** Token phải là Tether USD với hợp đồng `TR7NHqjeKQxGTCi8q8ZY4pL8otSzgjLj6t`. Ai cũng có thể tạo một token
   và gọi nó là USDT.

## Mỗi tình huống nghĩa là gì

| bạn thấy gì | nghĩa là gì | cần làm gì |
| --- | --- | --- |
| thành công, đã xác nhận | USDT đang ở địa chỉ đó | không cần làm gì, giao dịch đã xong |
| thành công, chưa xác nhận | đã vào block, nhưng chưa chung cuộc | chờ một phút |
| thất bại, `OUT_OF_ENERGY` | không đủ năng lượng hoặc TRX | [lấy năng lượng](/vi/learn/tron-out-of-energy-error/) rồi gửi lại |
| thất bại, `REVERT` | hợp đồng từ chối | kiểm tra số dư; địa chỉ có thể đã [bị đóng băng](/vi/learn/usdt-blacklist-check-frozen-address/) |
| không tìm thấy gì | giao dịch chưa được gửi | kiểm tra TXID, mạng, hoặc chờ sàn |

Thất bại rất hiếm: trong 19.699 lần chuyển USDT chúng tôi đọc ở các block từ ngày 22 đến 24/12/2026, 38 lần thất bại, khoảng một
trên 500.

## Tronscan ghi thành công, nhưng không thấy USDT

Vậy giao dịch đã xong, và câu hỏi là tìm ở đâu.

- **Sàn chờ trước khi cộng tiền.** Sàn đếm số xác nhận, thường từ một đến vài chục, và có thể giữ khoản nạp đầu tiên để kiểm tra.
  Hãy chờ 30 phút, rồi gửi TXID cho bộ phận hỗ trợ của sàn.
- **Số tiền thấp hơn mức nạp tối thiểu của sàn.** Các khoản nạp nhỏ có thể không được cộng.
- **Ví không hiển thị token.** USDT nằm trên địa chỉ, nhưng ứng dụng giấu nó đi. Hãy thêm USDT (TRC20) trong danh sách token. Nếu
  Tronscan hiện số dư thì tiền đang ở đó.
- **Đã chọn sai mạng.** Địa chỉ bắt đầu bằng `0x` sẽ không bao giờ có trên Tronscan: hãy xem trên Etherscan hoặc BscScan
  ([còn lấy lại được gì](/vi/learn/usdt-sent-to-wrong-address-or-network/)).
- **Tiền đã đến một địa chỉ gần giống.** Hãy so từng ký tự với địa chỉ bạn được đưa.

## Ai đó cho bạn xem một giao dịch không có thật

Ảnh chụp màn hình không chứng minh được gì. Hãy hỏi TXID và tự mở nó, bằng cách tự gõ địa chỉ của Tronscan: có những trang tra cứu
giả. Hãy kiểm tra bốn mục ở trên, và quan trọng nhất là người nhận đúng là địa chỉ của bạn và giao dịch đã được xác nhận. Trước lúc
đó, đừng giao hàng hay tiền mặt.

*Cách chúng tôi đo: thời gian chung cuộc là khoảng cách giữa block mới nhất và block không thể đảo ngược mới nhất, đọc 12 lần ngày
24/12/2026. Thất bại: 24 `OUT_OF_ENERGY` và 14 `REVERT` trong 240 block từ ngày 22 đến 24/12.*
