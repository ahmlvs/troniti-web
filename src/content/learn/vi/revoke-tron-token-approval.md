---
title: "Cách thu hồi phê duyệt USDT trên TRON (và xem ai có thể lấy token của bạn)"
description: "Một lệnh phê duyệt cho hợp đồng lấy USDT từ ví bạn, có khi không giới hạn. Cách xem các lệnh của bạn trên Tronscan, thu hồi, và chi phí: 3,38 TRX."
updated: 2026-12-24
publish: 2027-04-01
tags: ["security", "safety"]
section: safety
order: 7
figure:
  title: "phê duyệt (approval) trên TRON"
  lines:
    - { l: "phê duyệt cho phép điều gì", r: "lấy USDT của bạn về sau, không hỏi", tone: "bad" }
    - { l: "loại không giới hạn", r: "13 trên 42 trong mẫu", tone: "bad" }
    - { l: "thu hồi = đặt về 0", r: "33.764 năng lượng, 3,38 TRX", tone: "ok" }
    - { l: "chuyển tiền thường có cần không", r: "không", tone: "ok" }
    - { l: "chặn được vụ trộm đã xảy ra", r: "không", tone: "accent" }
---

**Câu trả lời ngắn:** mở địa chỉ của bạn trên [Tronscan](https://tronscan.org), tìm danh sách **phê duyệt** (approval), và đặt về 0 những mục bạn không nhận ra hoặc không còn dùng. Mỗi lần là một giao dịch nhỏ: 33.764 năng lượng, hoặc khoảng 3,38 TRX nếu bạn không có năng lượng. Nếu USDT đã bị lấy đi mà không có sự đồng ý của bạn, trước tiên hãy chuyển phần còn lại sang ví mới, rồi mới thu hồi.

## Phê duyệt là gì

Phê duyệt là việc bạn cho phép một địa chỉ khác lấy token từ ví của bạn. Bạn ký một lần, và sau đó nó có thể lấy token **mà không hỏi bạn**, đến mức giới hạn bạn đã ký. Các sàn chạy bằng hợp đồng (SunSwap và những nơi khác) cần nó. Chuyển tiền thông thường thì không.

Nguy hiểm nằm ở hai từ: **không giới hạn** và **bị quên**. Trong các block chúng tôi đã đọc, 13 trên 42 lệnh phê duyệt hoàn toàn không có giới hạn, và chỉ hai lệnh là thu hồi. Một lệnh phê duyệt không giới hạn ký hai năm trước vẫn có hiệu lực hôm nay, kể cả với số USDT bạn nhận vào ngày mai.

Kẻ lừa đảo không cần cụm từ khôi phục nếu bạn ký cho chúng một lệnh phê duyệt. Nó thường được giấu sau câu “kết nối ví để kiểm tra USDT của bạn”, “nhận airdrop” hoặc “nhận năng lượng”.

## Cách kiểm tra

1. Mở địa chỉ của bạn trên [Tronscan](https://tronscan.org). Hãy tự gõ địa chỉ trang: nhiều trang giả mời bạn “thu hồi phê duyệt”.
2. Trong tài khoản, mở phần token và tìm **Approval**.
3. Với mỗi dòng, hãy xem ba thứ: **ai** được lấy, **token nào**, **bao nhiêu**. “Unlimited” (không giới hạn) và địa chỉ không có tên là những mục nên bỏ đầu tiên.

Bạn không cần kết nối ví để xem, chỉ cần khi thay đổi.

## Cách thu hồi

1. Kết nối ví trên Tronscan.
2. Bấm Revoke (hoặc đặt số lượng về 0) bên cạnh lệnh phê duyệt.
3. **Xem màn hình xác nhận:** thao tác là `approve`, hợp đồng là USDT (`TR7NHqjeKQxGTCi8q8ZY4pL8otSzgjLj6t`), số lượng là **0**. Nếu có bất kỳ con số nào khác, hãy từ chối.
4. Ký, chờ một phút, và làm mới danh sách.

| | năng lượng | bị đốt khi không có năng lượng |
| --- | --- | --- |
| phê duyệt lần đầu | 99.764 | 9,98 TRX |
| thay đổi hoặc thu hồi | 33.764 | 3,38 TRX |

Cộng 0,345 TRX cho băng thông nếu đã dùng hết 600 miễn phí hôm nay. Nếu bạn thu hồi vài lệnh, hãy [thuê năng lượng trước](/vi/rent-tron-energy/): 65.500 đủ cho một lệnh và phần lớn lệnh thứ hai, 131.000 đủ cho ba lệnh.

## Nếu USDT đang biến mất

1. **Xem nó đã đi thế nào.** Trên Tronscan, mở lần chuyển đi. Nếu giao dịch được ký bởi **địa chỉ khác**, đó là do phê duyệt. Nếu được ký bởi **địa chỉ của bạn**, ai đó đang có cụm từ khôi phục, và thu hồi không giúp được gì.
2. **Chuyển phần còn lại đi trước**, sang ví có cụm từ khôi phục mới. Chương trình của kẻ trộm nhanh hơn việc bạn dọn danh sách phê duyệt.
3. **Rồi mới thu hồi**, nếu bạn còn muốn dùng địa chỉ này.
4. **Giữ lại các TXID** cho cảnh sát, cho Tether và cho sàn mà tiền đã đến
   ([những gì lấy lại được](/vi/learn/usdt-sent-to-wrong-address-or-network/)).

Thu hồi không mang lại gì đã mất. Nó chỉ đóng cửa lại.

## Để hiếm khi cần đến việc này

- **Phê duyệt đúng số cần dùng**, không phải “không giới hạn”. Phần lớn ví cho bạn sửa con số.
- **Để tiền tiết kiệm ở một địa chỉ không bao giờ kết nối với trang web nào**, và dùng địa chỉ khác để hoán đổi.
- **Để nhận USDT, TRX hay năng lượng, bạn không phải ký gì.** Nếu ai đó đòi, đó là trộm cắp.
- Xem lại danh sách vài tháng một lần.
- **Quyền của tài khoản** bị thay đổi là một loại bẫy khác: [lừa đảo đa chữ ký](/vi/learn/tron-multisig-scam/).

*Cách chúng tôi đo: 42 lệnh phê duyệt USDT trong 240 block từ ngày 22 đến 24/12/2026: 37 lệnh lần đầu ở mức 99.764 năng lượng, bốn lần thay đổi ở mức 33.764, và một lệnh thất bại vì thiếu năng lượng. Giá đốt là 100 SUN mỗi đơn vị.*
