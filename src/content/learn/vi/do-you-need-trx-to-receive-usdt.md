---
title: "Có cần TRX để nhận USDT TRC20 không? Không, nhưng cần để gửi đi"
description: "Nhận USDT trên TRON là miễn phí và không cần TRX, kể cả trên địa chỉ mới tinh. Bạn cần gì để gửi tiếp, và cách giảm phí cho người trả tiền."
updated: 2026-12-24
publish: 2027-02-15
tags: ["fees", "basics"]
section: send
order: 9
figure:
  title: "USDT TRC20: nhận và gửi"
  lines:
    - { l: "nhận USDT, ví có 0 TRX", r: "được", tone: "ok" }
    - { l: "nhận trên địa chỉ mới tinh", r: "được", tone: "ok" }
    - { l: "ai trả phí", r: "người gửi" }
    - { l: "gửi tiếp từ địa chỉ mới", r: "phải kích hoạt trước", tone: "bad" }
    - { l: "gửi tiếp khi không có TRX", r: "năng lượng từ ví khác", tone: "accent" }
---

**Câu trả lời ngắn:** không. Nhận USDT TRC20 không tốn của bạn đồng nào và không cần TRX. Người gửi trả toàn bộ phí. TRX, hoặc năng lượng, chỉ cần khi **chính bạn** muốn
gửi số USDT đó đi nơi khác.

## Chuyện gì xảy ra khi USDT đến

Số dư USDT của bạn là một dòng bên trong hợp đồng USDT, cạnh địa chỉ của bạn. Lần chuyển của người gửi thay đổi dòng đó và trả tiền cho việc ấy. Ví của bạn không làm gì cả,
thậm chí không cần kết nối mạng.

Điều này đúng cả với địa chỉ chưa ai từng dùng. Trong 12 block chúng tôi đọc ngày 14/12/2026, 291 lần chuyển đưa USDT vào số dư bằng 0, và 42 địa chỉ trong số đó sau đó vẫn
chưa được kích hoạt trên mạng. USDT vẫn nằm ở đó như thường.

## Cần gì trước khi gửi tiếp

| bạn cần gì | vì sao | lấy thế nào |
| --- | --- | --- |
| địa chỉ **đã kích hoạt** | mạng không biết địa chỉ chưa từng nhận TRX | bất kỳ khoản TRX nào gửi đến; người gửi trả 1,1 TRX cho việc kích hoạt |
| **năng lượng**, hoặc 6,43 TRX để đốt | hợp đồng USDT phải chạy; 13,03 TRX nếu người nhận của bạn không có USDT | [thuê với 2,5 TRX](/vi/rent-tron-energy/) hoặc đốt |
| **băng thông** 345 | kích thước của giao dịch | miễn phí mỗi ngày một lần, hoặc 0,345 TRX |

Vì vậy trước khi nhờ ai gửi USDT vào ví mới, hãy xin thêm vài TRX, hoặc rút chúng từ sàn:
[cách lấy TRX để trả phí](/vi/learn/how-to-get-trx-for-fees/). Khoảng 3 TRX là đủ nếu bạn thuê năng lượng.

**USDT đã ở đó mà TRX thì chưa?** Bạn vẫn đưa nó ra được. Nếu địa chỉ từng nhận TRX, có thể
[mua năng lượng cho nó từ bất kỳ ví nào khác](/vi/buy-tron-energy/), và khi đó lần chuyển không đốt gì:
[ba cách gửi USDT khi không có TRX](/vi/learn/send-usdt-without-trx/).

## Giúp người trả tiền cho bạn tốn ít hơn

Phí của người gửi phụ thuộc vào số dư **của bạn**. Nếu bạn có USDT, dù bao nhiêu, lần chuyển cần 64.285 năng lượng; nếu bạn có 0, cần 130.285. Tính bằng TRX bị đốt, đó là 6,43 so
với 13,03.

Nếu bạn được trả tiền thường xuyên, hãy **để lại một ít USDT trên địa chỉ**. Chỉ 0,01 USDT cũng đủ giữ mức giá thấp. Cứ năm lần chuyển chúng tôi đọc trong tháng 12 thì một lần đi
đến số dư trống và khiến người gửi tốn gấp đôi.

## Kiểm tra trước khi đưa địa chỉ cho người khác

- **Mạng là TRON (TRC20)**, và địa chỉ bắt đầu bằng `T`. Nếu người trả gửi qua mạng khác, USDT sẽ không có ở đó
  ([khi đó thì sao](/vi/learn/usdt-sent-to-wrong-address-or-network/)).
- **Đó là địa chỉ ví của chính bạn hoặc địa chỉ nạp của bạn trên sàn.** Sàn có thể có mức nạp tối thiểu, ví dụ 1 USDT trên KuCoin và HTX.
- **Bạn đã sao chép, không gõ tay**, và người trả đã so toàn bộ địa chỉ.
- **USDT TRC20 không cần memo hay tag.**

## Nếu ai đó nói bạn phải trả tiền mới được nhận

“Gửi 50 TRX để mở khóa USDT đang đến”, “trả phí kích hoạt để giải phóng khoản tiền”, “ví phải có 100 USDT mới nhận được”. Tất cả đều là lừa đảo. Mạng không bao giờ đòi người nhận
bất cứ thứ gì. Hãy hỏi mã giao dịch và [tra nó trên Tronscan](/vi/learn/check-usdt-trc20-transaction-tronscan/): nếu nó không có ở đó, chưa ai gửi gì cả.

*Cách chúng tôi đo: việc kích hoạt lấy từ 12 block ngày 14/12/2026, với các tài khoản được đọc vài phút sau; năng lượng mỗi lần chuyển lấy từ 19.661 lần chuyển USDT từ ngày 22 đến
24/12, 20% trong số đó đến số dư bằng 0.*
