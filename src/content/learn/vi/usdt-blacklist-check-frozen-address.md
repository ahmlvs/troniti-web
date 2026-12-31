---
title: "Địa chỉ USDT có bị đóng băng không? Cách tra danh sách đen của Tether trên TRON"
description: "Tether có thể đóng băng USDT trên mọi địa chỉ TRON: hiện 8.738 địa chỉ bị đóng băng. Cách tra miễn phí trong một phút, điều gì bị chặn, và nên làm gì."
updated: 2026-12-24
publish: 2027-02-04
tags: ["safety", "basics"]
section: safety
order: 5
figure:
  title: "đóng băng USDT trên TRON, 24/12/2026"
  lines:
    - { l: "địa chỉ bị đóng băng từ 2020", r: "9.748" }
    - { l: "vẫn đang bị đóng băng", r: "8.738", tone: "bad" }
    - { l: "bị đóng băng trong 30 ngày qua", r: "419", tone: "bad" }
    - { l: "được gỡ đóng băng, từ trước đến nay", r: "1.024 lần", tone: "ok" }
    - { l: "USDT bị hủy sau khi đóng băng", r: "1,18 tỷ", tone: "bad" }
    - { l: "tra một địa chỉ", r: "miễn phí, không cần ví", tone: "accent" }
---

**Câu trả lời ngắn:** mở hợp đồng USDT trên [Tronscan](https://tronscan.org/#/contract/TR7NHqjeKQxGTCi8q8ZY4pL8otSzgjLj6t), vào Contract, rồi
Read Contract, tìm `isBlackListed`, dán địa chỉ và chạy. **True** (hoặc 1) nghĩa là Tether đã đóng băng nó. **False** (hoặc 0) nghĩa là hiện nó
không bị đóng băng. Việc này miễn phí, và bạn không phải kết nối ví.

## Đóng băng là gì

USDT là một hợp đồng do Tether kiểm soát, và hợp đồng có một danh sách đen. Tether có thể thêm bất kỳ địa chỉ nào vào đó, thường theo yêu cầu
của cảnh sát, tòa án hoặc một danh sách trừng phạt. Mạng TRON không làm việc này và cũng không thể đảo ngược nó.

Với người giữ địa chỉ, mọi thứ trông như sau:

| hành động | trên địa chỉ bị đóng băng |
| --- | --- |
| gửi USDT | thất bại, dù phí bao nhiêu |
| nhận USDT | được, và số USDT mới cũng bị kẹt |
| gửi TRX và token khác | được |
| giữ số dư USDT | vẫn hiển thị, cho đến khi Tether hủy nó |

Năng lượng, TRX hay ứng dụng ví khác đều không giúp được: chính hợp đồng từ chối.

## Chuyện này phổ biến đến đâu

Chúng tôi đã đọc mọi lần đóng băng mà hợp đồng USDT trên TRON ghi lại từ tháng 6/2020.

| năm | số lần đóng băng |
| --- | --- |
| 2020–2021 | 38 |
| 2022 | 315 |
| 2023 | 275 |
| 2024 | 1.225 |
| 2025 | 3.509 |
| 2026, đến 24/12 | 4.425 |

Tổng cộng 9.787 lần đóng băng trên 9.748 địa chỉ: một số ít bị đóng băng hai lần. Trong tháng vừa qua là khoảng 14 lần mỗi ngày. So với hàng
triệu địa chỉ có USDT thì hiếm, nhưng từ năm 2024 con số này tăng mỗi năm.

- **Một số được gỡ.** Đã có 1.024 lần gỡ, trong đó 732 lần vào năm 2026. Một nửa mất chưa đến 49 ngày.
- **Một số kết thúc vĩnh viễn.** Tether đã 1.359 lần hủy USDT trên các địa chỉ bị đóng băng, tổng cộng 1,18 tỷ, thường là để phát hành lại cho
  người khác. Một nửa trong số đó diễn ra trong vòng 153 ngày sau khi đóng băng.

## Tra một địa chỉ, từng bước

1. Sao chép địa chỉ. Nó bắt đầu bằng `T`.
2. Mở hợp đồng USDT trên Tronscan: `TR7NHqjeKQxGTCi8q8ZY4pL8otSzgjLj6t`. Hãy so toàn bộ địa chỉ hợp đồng, vì có những token USDT giả.
3. Contract → Read Contract → `isBlackListed`.
4. Dán địa chỉ, chạy truy vấn, đọc true hoặc false.

**Hãy tra trước một giao dịch lớn hoặc khác thường**: trước khi nhận USDT từ người lạ, mua nó bằng tiền mặt, hoặc gửi một khoản lớn. Hãy tra cả
địa chỉ bạn sắp gửi **đến**: USDT gửi đến địa chỉ bị đóng băng sẽ kẹt với cả hai bên. Chính chúng tôi cũng tra như vậy, và
[cửa hàng năng lượng của chúng tôi](/vi/buy-tron-energy/) từ chối bán năng lượng cho địa chỉ bị đóng băng, vì lần chuyển đằng nào cũng thất bại.

## Phép tra này không cho biết điều gì

“False” nghĩa là “lúc này không bị đóng băng”. Nó không nói USDT đến từ đâu. Nếu USDT bị đánh cắp đi qua tay bạn, việc đóng băng có thể đến sau.
Các dịch vụ “kiểm tra AML” trả phí đưa ra một điểm rủi ro, đó là ước tính chứ không phải lời bảo đảm.

**Cẩn thận với công cụ tra giả.** Một phép tra thật chỉ cần địa chỉ. Trang web hoặc bot nào đòi bạn kết nối ví, ký thứ gì đó hoặc gửi một khoản
thử để “xác minh USDT của bạn sạch” thì có mặt ở đó để lấy tiền của bạn.

## Nếu chính địa chỉ của bạn bị đóng băng

1. **Đừng gửi thêm USDT vào đó**, và báo cho mọi người đang trả tiền cho bạn.
2. **Chuyển TRX và các token khác đi** nếu bạn cần. Chúng không bị đóng băng.
3. **Thu thập giấy tờ**: USDT đến từ đâu, hợp đồng, sao kê của sàn, tin nhắn, mã giao dịch.
4. **Viết cho Tether** qua tether.to, và hỏi cơ quan nào đã yêu cầu đóng băng. Nếu có một cơ quan như vậy, câu trả lời nằm ở đó, và luật sư sẽ
   có ích.
5. **Đừng trả tiền cho ai hứa sẽ gỡ đóng băng.** Chỉ Tether mới đưa được một địa chỉ ra khỏi danh sách.

*Cách chúng tôi đo: mọi sự kiện `AddedBlackList`, `RemovedBlackList` và `DestroyedBlackFunds` của hợp đồng USDT trên TRON, từ 26/6/2020 đến
24/12/2026. Một địa chỉ được tính là vẫn bị đóng băng khi sự kiện cuối cùng của nó là đóng băng. Chúng tôi đã thử chính phép tra này trên một địa
chỉ bị đóng băng và một địa chỉ sạch.*
