---
title: "GasFree trong TronLink: phí bao nhiêu, hoạt động thế nào, khi nào đáng dùng"
description: "GasFree chuyển USDT TRC20 mà không cần TRX và thu phí bằng USDT: 1,5 mỗi lần, 3 cho lần đầu. Khi nào nó lợi hơn trả bằng TRX, và khi nào không."
updated: 2026-12-24
publish: 2027-01-25
tags: ["fees", "basics"]
section: send
order: 11
figure:
  title: "một lần chuyển USDT, 24/12/2026"
  lines:
    - { l: "GasFree", r: "1,5 USDT ≈ 5,2 TRX" }
    - { l: "GasFree, lần đầu", r: "3 USDT ≈ 10,5 TRX", tone: "bad" }
    - { l: "đốt TRX, người nhận có USDT", r: "6,43 TRX", tone: "bad" }
    - { l: "đốt TRX, người nhận không có USDT", r: "13,03 TRX", tone: "bad" }
    - { l: "năng lượng thuê, cho hai trường hợp đó", r: "2,5 / 5 TRX", tone: "accent" }
---

**Câu trả lời ngắn:** GasFree cho phép bạn chuyển USDT trên TRON mà không cần giữ TRX. Phí được trừ vào chính USDT: **1,5 USDT mỗi
lần chuyển, và 3 USDT cho lần đầu tiên**. Nó hợp với bạn nếu bạn không bao giờ muốn đụng đến TRX. Nếu bạn có một ít TRX, thuê năng
lượng tốn khoảng một nửa khi người nhận đã có USDT, và ngang bằng khi họ không có.

## GasFree là gì

Bạn ký lần chuyển trong ví mà không gửi giao dịch. Một relayer gửi nó thay bạn, trả năng lượng và băng thông cho mạng, và giữ lại một
khoản phí bằng USDT. TronLink hỗ trợ nó, và một số ví khác cũng vậy.

USDT phải nằm trên một **địa chỉ GasFree** riêng. Ví hiển thị nó bên cạnh địa chỉ thông thường. Đó là một hợp đồng thông minh nhỏ gắn
với khóa của bạn: cùng cụm từ khôi phục điều khiển nó, và nó chỉ chuyển tiền khi bạn ký.

## Chi phí

Chúng tôi đã đọc 50 lần chuyển GasFree liên tiếp ngày 24/12/2026. 45 lần trả 1,5 USDT và năm lần trả 3 USDT: lần chuyển đầu tiên còn
thiết lập địa chỉ GasFree của bạn. Mười ngày trước đó, trong 400 lần chuyển, phí cũng như vậy.

| | GasFree | đốt TRX | năng lượng thuê |
| --- | --- | --- | --- |
| người nhận có USDT | 1,5 USDT ($1,50) | 6,43 TRX ($1,85) | 2,5 TRX ($0,72) |
| người nhận không có USDT | 1,5 USDT ($1,50) | 13,03 TRX ($3,74) | 5 TRX ($1,44) |
| bạn cần TRX | không | có | có |

Giá đô la tính ở mức $0,287 mỗi TRX. Phí cố định, nên 10 USDT hay 100.000 cũng như nhau. Nó cũng không gắn với giá TRX: khi TRX dưới
khoảng $0,23, đốt TRX thông thường để gửi đến người có USDT sẽ rẻ hơn GasFree.

## Khi nào GasFree là lựa chọn đúng

- **Bạn chỉ có USDT** và không muốn mua TRX.
- **Bạn hay trả tiền cho địa chỉ mới.** Lượng năng lượng gấp đôi cho người nhận không có USDT là việc của relayer, không phải của bạn.
- **Bạn hiếm khi gửi**, và thích một mức phí biết trước.

## Khi nào thì không

- **USDT của bạn nằm trên địa chỉ thông thường.** Nó phải được chuyển sang địa chỉ GasFree trước, và đó là một lần chuyển bình thường,
  cần năng lượng hoặc TRX. Với USDT đã bị kẹt, hãy xem [cách gửi nó khi không có TRX](/vi/learn/send-usdt-without-trx/).
- **Bạn gửi số tiền nhỏ.** 1,5 USDT trên 10 là 15%.
- **Bạn gửi thường xuyên.** Mười lần chuyển là 15 USDT, khoảng 52 TRX. Cũng mười lần đó với năng lượng thuê là 25 TRX, khi người nhận
  có USDT.

## Trước khi dùng địa chỉ GasFree

1. **Nhận thử một số tiền nhỏ trước**, rồi gửi nó đi. Khoản phí 3 USDT đầu tiên là giá của lần thử.
2. **Chỉ gửi vào đó các token được hỗ trợ.** Cho các token khác, GasFree có trang rút riêng, gasfree.io/withdraw.
3. **Chừa chỗ cho phí.** Địa chỉ cần có số tiền gửi cộng 1,5 USDT. Để rút hết, hãy gửi số dư trừ đi khoản phí.
4. **Biết mình đang tin vào ai.** Lần chuyển đi qua hợp đồng của GasFree, chủ của nó có thể nâng cấp, và trong các mẫu của chúng tôi,
   một relayer duy nhất gửi mọi lần chuyển. Nếu nó dừng, USDT vẫn là của bạn nhưng phải chờ. Với khoản tiết kiệm lớn, địa chỉ thông
   thường đơn giản hơn.
5. **Nhìn kỹ địa chỉ.** Nó bắt đầu bằng `T` như mọi địa chỉ khác, nên hãy chép nó từ ví, không phải từ lịch sử.

## Cách rẻ hơn nếu bạn có một ít TRX

Gửi 2,5 TRX từ ví của bạn trên [Thuê năng lượng TRON](/vi/rent-tron-energy/), và 65.500 năng lượng sẽ về trong khoảng 15 giây. Nếu người
nhận không có USDT, hãy gửi 5 TRX. Rồi thực hiện một lần chuyển USDT thông thường trong vòng một giờ. Giữ lại khoảng 0,5 TRX cho băng
thông. Không có chút TRX nào? Hãy [mua năng lượng](/vi/buy-tron-energy/) cho địa chỉ của bạn từ bất kỳ ví nào khác.

*Cách chúng tôi đo: 50 lần chuyển GasFree gần nhất ngày 24/12/2026, 20:10–20:13 UTC, và 400 lần ngày 14/12, đọc từ chuỗi. Phí là số mà
mỗi lần chuyển đã trả cho relayer.*
