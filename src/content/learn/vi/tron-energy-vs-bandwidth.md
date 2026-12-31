---
title: "Năng lượng và băng thông TRON: mỗi thứ trả cho việc gì, bạn cần cái nào"
description: "Năng lượng trả cho việc chạy hợp đồng, băng thông trả cho kích thước giao dịch. Chuyển TRX hay USDT dùng gì, cái gì miễn phí, và vì sao vẫn bị trừ TRX."
updated: 2026-12-24
publish: 2027-03-04
tags: ["energy", "basics"]
section: energy
order: 1
figure:
  title: "một giao dịch trên TRON dùng gì"
  lines:
    - { l: "gửi TRX", r: "khoảng 270 băng thông, 0 năng lượng", tone: "ok" }
    - { l: "gửi USDT", r: "345 băng thông + 64.285 năng lượng", tone: "bad" }
    - { l: "gửi USDT đến địa chỉ trống", r: "345 + 130.285", tone: "bad" }
    - { l: "miễn phí cho mọi ví", r: "600 băng thông mỗi ngày", tone: "ok" }
    - { l: "năng lượng miễn phí", r: "không có", tone: "accent" }
---

**Câu trả lời ngắn:** **băng thông** trả cho kích thước của giao dịch, và mọi giao dịch TRON đều cần một ít. **Năng lượng** trả cho việc chạy hợp đồng thông minh, và chỉ các lệnh gọi hợp đồng mới cần. Gửi TRX chỉ dùng băng thông. Gửi USDT dùng cả hai, vì USDT là một hợp đồng. Mỗi ngày bạn được 600 băng thông miễn phí và không có năng lượng miễn phí nào, vì vậy gửi USDT tốn TRX còn gửi TRX gần như miễn phí.

## Đặt cạnh nhau

| | băng thông | năng lượng |
| --- | --- | --- |
| trả cho | số byte của giao dịch | công việc của hợp đồng thông minh |
| cần cho | mọi giao dịch | USDT, hoán đổi, phê duyệt, mọi hợp đồng |
| miễn phí | 600 mỗi ngày cho mỗi ví đã kích hoạt | không có |
| giá khi bạn hết | 1.000 SUN mỗi đơn vị (0,001 TRX) | 100 SUN mỗi đơn vị (0,0001 TRX) |
| một TRX đã stake cho | 1,62 mỗi ngày | 9,74 mỗi ngày |
| hồi lại | dần dần trong 24 giờ | dần dần trong 24 giờ |
| thuê được không | được, hiếm khi cần | được, đây là thứ mọi người thuê |

## Các thao tác thường gặp dùng bao nhiêu

| thao tác | băng thông | năng lượng | bị đốt khi không có tài nguyên |
| --- | --- | --- | --- |
| gửi TRX | 265–268 | 0 | 0,27 TRX |
| gửi USDT, người nhận có USDT | 345 | 64.285 | 6,77 TRX |
| gửi USDT, người nhận không có USDT | 345 | 130.285 | 13,37 TRX |
| phê duyệt một hợp đồng lần đầu | khoảng 345 | 99.764 | 10,3 TRX |
| cho ví khác mượn năng lượng | 281 | 0 | 0,28 TRX |

Giao dịch đầu tiên trong ngày thường nằm gọn trong 600 miễn phí, nên băng thông của nó không tốn gì. Vì vậy bạn thấy 6,43 TRX cho lần chuyển USDT đầu tiên và 6,77 cho lần thứ hai.

## Quy tắc khiến nhiều người bất ngờ: băng thông là được cả hoặc mất cả

Băng thông đến từ hai nơi tách biệt: phần bạn stake (hoặc được cho mượn), và 600 miễn phí. Một giao dịch phải nằm **trọn vẹn** trong một trong hai nơi đó. Nếu bạn có 200 từ stake và 300 miễn phí, giao dịch 345 không vừa nơi nào, và bạn đốt 0,345 TRX cho toàn bộ.

**Năng lượng thì khác.** Mạng lấy hết số năng lượng bạn có và đốt TRX cho phần còn thiếu. Với 40.000 năng lượng, lần chuyển 64.285 đốt 2,43 TRX thay vì 6,43.

Điều này giải thích hai câu hỏi thường gặp:

- *“Tôi có năng lượng, sao vẫn mất 0,345 TRX?”* Đó là băng thông. 600 miễn phí mỗi ngày đủ cho một lần chuyển USDT, không phải hai.
- *“Tôi đã thuê 65.000 năng lượng, sao vẫn bị đốt TRX?”* Người nhận không có USDT, và lần chuyển cần 130.285.

## Bạn cần cái nào?

- **Bạn chỉ gửi TRX:** không cần cái nào. Băng thông miễn phí đủ cho hai lần chuyển mỗi ngày.
- **Bạn gửi USDT:** năng lượng. Nó chiếm 95% chi phí. [Thuê 65.500 với 2,5 TRX](/vi/rent-tron-energy/), và giữ 0,5 TRX cho băng thông.
- **Bạn gửi USDT nhiều lần mỗi ngày:** năng lượng, rồi đến cả băng thông: 0,345 TRX mỗi lần chuyển cộng dồn lại. [Stake](/vi/learn/tron-energy-per-trx-staked/) để lấy băng thông bắt đầu có lợi.
- **Bạn stake TRX để kiếm lời:** năng lượng. [Nhu cầu thuê](/vi/learn/how-much-does-tron-energy-rental-pay/) nằm ở đó.

## Xem của bạn ở đâu

Các ví như TronLink hiển thị cả hai con số dưới số dư. Trên [Tronscan](https://tronscan.org), hãy mở địa chỉ của bạn và xem mục Resources: hiện có bao nhiêu và mức tối đa mỗi ngày. “Năng lượng 0” trên ví mới là chuyện bình thường.
[Mọi cách để có năng lượng](/vi/learn/how-to-get-tron-energy/).

*Cách chúng tôi đo: kích thước và năng lượng từ các giao dịch thành công trong 240 block từ ngày 22 đến 24/12/2026; giá và quy mô các quỹ tài nguyên là tham số của mạng ngày 24/12.*
