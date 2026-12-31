---
title: "Lừa đảo đa chữ ký trên TRON: ví có USDT mà bạn không chuyển đi được"
description: "Người lạ chia sẻ cụm từ khôi phục của ví TRON đầy USDT và xin TRX trả phí. Vì sao đó là bẫy, và phải làm gì nếu quyền của ví bạn đã bị đổi."
updated: 2026-12-24
publish: 2027-03-25
tags: ["security", "safety"]
section: safety
order: 6
figure:
  title: "cái ví làm mồi nhử"
  lines:
    - { l: "cụm từ khôi phục dùng được", r: "đúng, đó chính là mồi" }
    - { l: "USDT trong số dư", r: "có thật, bạn nhìn thấy" }
    - { l: "khóa chủ (owner)", r: "một địa chỉ khác", tone: "bad" }
    - { l: "TRX bạn thêm để trả phí", r: "mất trong vài giây", tone: "bad" }
    - { l: "kiểm tra trước khi gửi bất cứ thứ gì", r: "quyền trên Tronscan", tone: "accent" }
---

**Câu trả lời ngắn:** nếu một người lạ đưa bạn cụm từ khôi phục của một ví có hàng nghìn USDT và “chỉ cần một ít TRX trả phí”, đó là bẫy. Quyền của ví đã bị thay đổi, nên cụm từ đó không gửi được gì. Khoản tiền duy nhất di chuyển là số TRX bạn thêm vào, và nó đến tay kẻ lừa đảo.

## Cái bẫy hoạt động thế nào

Mỗi tài khoản TRON có các quyền: một danh sách khóa và mỗi khóa được làm gì. Quyền chính là quyền **owner** (chủ). Thông thường khóa của nó chính là địa chỉ đó, và bạn không bao giờ để ý.

Kẻ lừa đảo tạo một ví, bỏ USDT vào, rồi giao quyền owner cho một địa chỉ khác. Sau đó cụm từ khôi phục vẫn mở được ví và hiện số dư, nhưng mạng từ chối chữ ký của nó. Rồi cụm từ được đăng trong bình luận hoặc nhóm chat, giả làm người mới: *“Tôi có 2.400 USDT, rút thế nào vậy? Đây là các từ của tôi.”*

Bạn thêm 10 hoặc 50 TRX để trả phí. Một chương trình theo dõi ví chuyển số đó đi trong vài giây. USDT ở lại làm mồi cho người tiếp theo. Bạn mất TRX, mà bạn lại đang định lấy tiền của người khác, nên ít ai khiếu nại.

## Cách nhận ra trong một phút

1. Mở địa chỉ trên [Tronscan](https://tronscan.org).
2. Tìm mục **Permissions** (quyền) của tài khoản.
3. Xem quyền owner. Nếu khóa ở đó **không phải chính địa chỉ này**, cụm từ khôi phục không kiểm soát được gì. Cũng như vậy khi có hai khóa và ngưỡng đòi cả hai.

Nếu ví của bạn báo kiểu như “tài khoản này là đa chữ ký”, “không có quyền” hoặc “lỗi chữ ký”, thì đó cũng là chuyện này.

## Mặt khác: chính quyền của bạn bị thay đổi

Cùng cơ chế đó được dùng để chống lại chủ ví. Một trang web, một bot hay một “nhân viên hỗ trợ” đưa bạn thứ gì đó để ký: “xác minh ví”, “nhận năng lượng”, “kích hoạt phần thưởng”. Thực ra đó là giao dịch *Update account permission*. Ký nó, và khóa owner trở thành của chúng. USDT của bạn vẫn hiện trên màn hình, nhưng bạn không gửi đi được nữa.

Điều gì giúp được:

- **Đọc tên thao tác trước khi ký.** `AccountPermissionUpdate` hay “Update permission” không liên quan gì đến việc nhận tiền hay năng lượng.
- **Nhìn khoản phí.** Thao tác này luôn tốn **100 TRX**. Một “phép kiểm tra miễn phí” đòi 100 TRX là lời cảnh báo cuối cùng cho bạn.
- **Không bao giờ nhập cụm từ khôi phục** trên trang web hay trong nhóm chat.
- **Xem quyền của bạn một lần** và nhớ chúng phải như thế nào: owner, một khóa, địa chỉ của bạn.

## Nếu chuyện đã xảy ra

- **Chỉ khóa owner mới đổi lại được.** Tronscan, ví hay TRON đều không làm được. Ai hứa làm việc đó để lấy tiền là kẻ lừa đảo tiếp theo.
- **Đừng gửi TRX hay USDT đến địa chỉ đó nữa**, và báo cho những người đang trả tiền cho bạn.
- **Nếu khóa của bạn vẫn dùng được** và đó chỉ là một quyền phụ mà bạn không thêm, hãy xóa nó ngay, và chuyển tiền sang ví mới với cụm từ mới.
- **Tìm đến Tether và cảnh sát.** Với số tiền lớn, Tether có thể đóng băng USDT trên một địa chỉ, thường theo yêu cầu của cảnh sát
  ([đóng băng hoạt động thế nào](/vi/learn/usdt-blacklist-check-frozen-address/)).

## Không phải quyền phụ nào cũng xấu

Các công ty cố ý dùng nhiều chữ ký để không ai một mình chuyển được tiền. Vào tháng 12/2026, khoảng 0,8% số lần chuyển USDT chúng tôi đọc được ký bằng nhiều hơn một khóa.

Một dịch vụ cũng có thể được cấp **quyền active** với một danh sách ngắn những việc được làm. Một quyền trung thực không thể bao gồm việc chuyển tiền. [Staking TRON](/vi/tron-staking/) hoạt động như vậy: năm thao tác, không thao tác nào đưa TRX hay USDT ra ngoài. Hãy kiểm tra trước khi ký, cả của chúng tôi nữa: [cách đọc một quyền](/vi/learn/verify-tron-permission/).

*Nguồn: khoản phí 100 TRX là tham số của mạng, và cả ba lần đổi quyền trong mẫu 240 block của chúng tôi (22–24/12/2026) đều đã trả nó; tỷ lệ các lần chuyển đa chữ ký lấy từ cùng các block đó, 19.699 lần chuyển.*
