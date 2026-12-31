---
title: "Cách kiểm tra một ví USDT TRC20: số dư, lịch sử, đóng băng và rủi ro"
description: "Ai cũng đọc được mọi địa chỉ TRON. Cách xem USDT của nó, cần kiểm tra gì trước khi gửi hoặc nhận tiền, và cách phân biệt USDT thật với token giả."
updated: 2026-12-24
publish: 2027-03-18
tags: ["safety", "basics"]
section: safety
order: 2
figure:
  title: "một địa chỉ cho mọi người thấy gì"
  lines:
    - { l: "số dư USDT và TRX", r: "có", tone: "ok" }
    - { l: "mọi lần chuyển, cả hai chiều", r: "có", tone: "ok" }
    - { l: "có bị Tether đóng băng không", r: "có", tone: "ok" }
    - { l: "ai là chủ", r: "không", tone: "bad" }
    - { l: "thời gian kiểm tra", r: "2 phút, miễn phí", tone: "accent" }
---

**Câu trả lời ngắn:** dán địa chỉ vào [Tronscan](https://tronscan.org). Bạn sẽ thấy số dư USDT và TRX, mọi lần chuyển, nó bắt đầu hoạt động khi nào, và có bao nhiêu năng lượng. Bạn không cần tài khoản hay kết nối ví. Nó không cho biết tên của chủ.

## Trước khi gửi USDT: một lần nhìn tiết kiệm nửa khoản phí

Mở địa chỉ người nhận và xem số dư USDT.

- **Có USDT:** lần chuyển cần 64.285 năng lượng, hoặc đốt 6,43 TRX.
- **USDT bằng 0:** 130.285 năng lượng, hoặc 13,03 TRX.

Vậy hãy kiểm tra trước khi [thuê năng lượng](/vi/rent-tron-energy/): 2,5 TRX trong trường hợp đầu, 5 trong trường hợp sau. Nếu địa chỉ còn mới và trống mà đáng ra phải là của một khách hàng cũ, hãy dừng lại và hỏi: có thể đó là địa chỉ sai.

## Trước khi giao dịch với người lạ: năm điều cần kiểm tra

1. **Nó có bị đóng băng không?** Hợp đồng USDT trả lời trong một phút ([cách tra](/vi/learn/usdt-blacklist-check-frozen-address/)). USDT gửi đến địa chỉ bị đóng băng sẽ bị kẹt.
2. **Nó bao nhiêu tuổi?** Hãy xem ngày của lần chuyển đầu tiên. Một “điểm đổi tiền có năm năm kinh nghiệm” mà dùng địa chỉ từ tuần trước là đang nói dối.
3. **Lịch sử trông thế nào?** Những khoản thanh toán đều đặn với số tiền khác nhau trông giống một người hoặc một doanh nghiệp. Nhiều khoản tiền vào rồi lập tức ra hết trông giống một địa chỉ trung chuyển.
4. **Nó có nhãn không?** Tronscan gắn nhãn cho nhiều sàn và dịch vụ, và đánh dấu một số địa chỉ bị báo cáo lừa đảo. Không có nhãn thì không chứng minh được gì.
5. **Ai kiểm soát nó?** Trong phần quyền của tài khoản, khóa chủ (owner) phải là chính địa chỉ đó. Nếu là địa chỉ khác, người khác đang quyết định ([vì sao điều này quan trọng](/vi/learn/tron-multisig-scam/)).

Đây là dấu hiệu, không phải bằng chứng. Lịch sử sạch không làm cho giao dịch an toàn, và mua bán với người lạ tốt nhất nên qua một dịch vụ giữ tiền cho đến khi cả hai bên xác nhận.

## Đó có phải USDT thật không?

Ai cũng có thể phát hành một token tên USDT, với cùng logo. Trước khi giao hàng, hãy xem hai thứ:

- **Hợp đồng** của token là `TR7NHqjeKQxGTCi8q8ZY4pL8otSzgjLj6t`. Không có gì khác là USDT trên TRON.
- **Giao dịch đã được xác nhận**, với kết quả Success ([cách đọc](/vi/learn/check-usdt-trc20-transaction-tronscan/)).

“Flash USDT”, “USDT biến mất sau 90 ngày” và các phần mềm bán chúng đều là lừa đảo: thứ bạn nhận được là một token vô giá trị hoặc không gì cả.

## Hãy kiểm tra cả địa chỉ của chính bạn

- **Thiếu USDT.** Hãy xem các lần chuyển đi. Nếu có lần nào không phải do bạn, ai đó đang có cụm từ khôi phục của bạn hoặc một [lệnh phê duyệt](/vi/learn/revoke-tron-token-approval/). Hãy chuyển phần còn lại sang ví mới.
- **Số dư trên Tronscan và trong ví khác nhau.** Tronscan đúng. Trong ví, hãy thêm token USDT (TRC20).
- **Những khoản siêu nhỏ đến từ địa chỉ lạ.** Đừng trả lời và đừng sao chép địa chỉ của chúng ([chúng để làm gì](/vi/learn/usdt-trc20-address/)).

## Người khác thấy gì về bạn

Bất kỳ ai được bạn trả tiền đều có thể mở địa chỉ của bạn và xem bạn có bao nhiêu và trả cho ai. Nếu điều đó làm bạn khó chịu, hãy để tiền tiết kiệm ở một địa chỉ và thanh toán từ địa chỉ khác. Đừng chuyển tiền giữa hai địa chỉ ngay trước khi thanh toán: mối liên hệ đó nhìn thấy được.

*Nguồn: năng lượng mỗi lần chuyển đo trên 19.661 lần chuyển USDT từ ngày 22 đến 24/12/2026. Phần còn lại là dữ liệu công khai mà mọi trình tra cứu TRON đều hiển thị.*
