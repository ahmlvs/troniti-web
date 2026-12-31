---
title: "OUT_OF_ENERGY trên TRON: vì sao lần chuyển USDT thất bại, và bạn vẫn mất gì"
description: "Lần chuyển thất bại với OUT_OF_ENERGY không chuyển USDT nào nhưng vẫn tiêu năng lượng và TRX. Các lỗi thực tế on-chain, mỗi lần mất gì, cách tránh."
updated: 2026-12-10
tags: ["errors", "fees"]
section: send
order: 2
figure:
  title: "một lần chuyển thất bại thật, 8/12/2026"
  lines:
    - { l: "người nhận chưa có USDT", r: "cần 130.285" }
    - { l: "người gửi có", r: "65.004 năng lượng + 1 TRX" }
    - { l: "kết quả", r: "OUT_OF_ENERGY ✗", tone: "bad" }
    - { l: "USDT đã chuyển", r: "0", tone: "bad" }
    - { l: "vẫn bị tiêu", r: "65.004 năng lượng + 1 TRX", tone: "bad" }
    - { l: "điều lẽ ra đã thành công", r: "131.000 năng lượng · 5 TRX", tone: "accent" }
---

*Cần năng lượng ngay? [Thuê năng lượng TRON](/vi/rent-tron-energy/): 2,5 TRX cho một lần chuyển đến
địa chỉ có USDT, 5 TRX cho một lần đến địa chỉ chưa có. Rồi gửi lại.*

Bạn gửi USDT trên TRON, ví hiển thị một khoản phí, và giao dịch trả về **thất bại**. Tronscan ghi
`OUT_OF_ENERGY`. USDT của bạn vẫn nằm trong ví — nhưng TRX hoặc năng lượng bạn có đã mất.

Dưới đây là chuyện gì đã xảy ra, những người gặp phải tuần này đã mất bao nhiêu, và cách chắc chắn
lần chuyển tiếp theo sẽ thành công.

## OUT_OF_ENERGY nghĩa là gì

Một lần chuyển USDT là một lệnh gọi hợp đồng thông minh, và lệnh gọi đó được trả bằng **năng
lượng**: 64.285 cho lần chuyển đến địa chỉ có USDT, 130.285 đến địa chỉ chưa có ([vì sao có sự chênh
lệch](/vi/learn/usdt-trc20-transfer-fee/)).

Mạng lấy năng lượng đó từ ba nguồn, theo thứ tự:

1. năng lượng trên ví của bạn — stake hoặc thuê;
2. TRX bị đốt từ ví của bạn, 0,0001 TRX cho mỗi đơn vị năng lượng còn thiếu;
3. nhưng không bao giờ đốt nhiều TRX hơn **giới hạn phí** (fee limit) của giao dịch — mức trần mà ví
   của bạn đặt cho số TRX một lệnh gọi được phép đốt.

Nếu cả ba nguồn cộng lại vẫn không đủ cho lệnh gọi, nó cạn giữa chừng. Hợp đồng dừng lại, USDT không
được chuyển, và giao dịch được ghi nhận là thất bại với `OUT_OF_ENERGY`.

## Vì sao lần chuyển thất bại vẫn tốn tiền

Năng lượng đã được dùng để chạy hợp đồng cho đến điểm nó dừng — nên không được trả lại. Một lần
chuyển thất bại với `OUT_OF_ENERGY` tiêu **mọi thứ nó có thể**: toàn bộ năng lượng trên ví, và số
TRX nó được phép đốt. Băng thông vẫn được trả như thường.

## Các lần thất bại thực tế, đã đo

Chúng tôi đã đọc 14.408 lần chuyển USDT trong 200 block rải đều từ ngày 8 đến 10/12/2026. Mười lần
thất bại với `OUT_OF_ENERGY`, khoảng một trên 1.400. Cộng lại, chúng đã tiêu 40,8 TRX và gần 130.000
năng lượng, mà không chuyển được USDT nào. Năm trong số đó:

| ví có gì | lần chuyển cần gì | đã mất gì |
| --- | --- | --- |
| 65.004 năng lượng, 1 TRX | 130.285 — người nhận chưa có USDT | toàn bộ năng lượng và 1 TRX ([tx](https://tronscan.org/#/transaction/50fd44cb78507e0b62ffdd38684dc9246936dce893b668abcb3ef8d360b25204)) |
| không có năng lượng, 14,29 TRX, hai chữ ký | 130.285 — sau phí đa chữ ký 1 TRX và 0,41 cho băng thông, thiếu 0,15 TRX | 14,29 TRX ([tx](https://tronscan.org/#/transaction/b3d0f901c6a42a1264eb3f1e7a14713212f9c6731ffb5b53948df02b8d31d284)) |
| không có năng lượng, 9,55 TRX | 130.285 — đủ TRX cho người có USDT, nhưng không đủ cho lần này | 9,55 TRX ([tx](https://tronscan.org/#/transaction/b24f2c56f9eb474538cc7bf9ebd01c8dac2f914bc1e0a8e8011beb3c925f80fd)) |
| 64.255 năng lượng, không có TRX | ít nhất 64.285 — thiếu 30 năng lượng | toàn bộ 64.255 năng lượng ([tx](https://tronscan.org/#/transaction/6c75b83e7f8d720beabceca85d7220289e05dd36fe914396322ffc482910450b)) |
| không có năng lượng, 3,97 TRX | ít nhất tương đương 6,43 TRX | 3,97 TRX ([tx](https://tronscan.org/#/transaction/6956bf89382bf8570c7d032199132f188c5080e1841f9476fd0fcfc14a869ebe)) |

Bốn quy luật nổi bật:

- **Không lần nào trong mười lần chạm giới hạn phí.** Các giới hạn từ 30 đến 225 TRX, cao hơn nhiều
  so với số TRX các lần chuyển đã đốt. Tất cả chỉ đơn giản là cạn năng lượng và TRX.
- **Người nhận chưa có USDT.** Trong ba trên năm trường hợp ở trên, người gửi có đủ cho một lần
  chuyển bình thường — khoảng một gói 65.000, hoặc 9,5 TRX — nhưng số dư của người nhận bằng 0,
  khiến năng lượng cần tăng gấp đôi. Địa chỉ đó rất có thể từng có USDT: điều quan trọng là số dư
  tại thời điểm chuyển.
- **Thiếu một chút, mất tất cả.** Thiếu ba mươi năng lượng, hay thiếu 0,15 TRX, cũng tốn y như thiếu
  tất cả: toàn bộ lần thử bị tiêu mất.
- **Các khoản phí bị trừ trước.** Giao dịch được ký bởi nhiều hơn một khóa phải trả phí đa chữ ký 1
  TRX, và giao dịch có ghi chú (memo) phải trả phí memo 1 TRX, trước khi bất kỳ TRX nào bị đốt cho
  năng lượng. Ví 14,29 TRX ở trên lẽ ra đã thành công nếu không có 1 TRX đó.

## Cách khắc phục

**1. Xác định lần chuyển cần gì.** Mở địa chỉ người nhận trên [Tronscan](https://tronscan.org) và
xem số dư USDT. Có USDT: 64.285 năng lượng. Bằng 0: 130.285. Không chắc: hãy tính theo 130.285.

**2. Đưa năng lượng vào ví gửi.** Năng lượng thuê là cách rẻ nhất: tuần này 65.000 năng lượng trong
một giờ có giá khoảng 1–2 TRX ở các nhà cung cấp rẻ nhất ([giá hôm nay](/vi/tron-energy-price/)).
Trên [Thuê năng lượng TRON](/vi/rent-tron-energy/), hãy gửi 2,5 TRX để nhận 65.500 năng lượng hoặc 5
TRX để nhận 131.000 từ chính ví sẽ gửi USDT; năng lượng về trong khoảng 15 giây và dùng được một
giờ. Cho ví khác, hoặc một lượng chính xác, hãy dùng [máy tính năng lượng](/vi/buy-tron-energy/).

**3. Hoặc giữ đủ TRX.** Không có chút năng lượng nào, ví phải đốt được 6,43 TRX (13,03 cho người
nhận chưa có USDT), cộng khoảng 0,35 TRX cho băng thông nếu ví đã gửi một giao dịch hôm nay, cộng 1
TRX nếu ví là đa chữ ký hoặc lần chuyển có memo. Hãy giữ nhiều hơn một chút.

**4. Gửi lại.** Lần chuyển thất bại không chuyển gì cả, nên không có gì phải hoàn tác hay hủy. Khi
ví đã đủ năng lượng hoặc TRX, hãy gửi lại đúng lần chuyển đó. Những gì lần thất bại đã tiêu sẽ không
được hoàn lại.

**5. Nếu vấn đề là giới hạn phí.** Không lần thất bại nào chúng tôi tìm thấy là do nó, nhưng một ứng
dụng hay một script có thể tự đặt giới hạn phí riêng. Giới hạn thấp hơn số TRX lần chuyển sẽ đốt
cũng thất bại y như vậy, nên khi không có năng lượng, nó cần ít nhất 13,03 TRX cho người nhận chưa
có USDT.

## Không phải OUT_OF_ENERGY: REVERT

Một lần chuyển cũng có thể thất bại với `REVERT`. Đó là hợp đồng USDT từ chối lệnh gọi — ví dụ, gửi
nhiều USDT hơn số ví đang có, hoặc gửi từ một địa chỉ đã bị Tether đóng băng. Năng lượng không giúp
được gì ở đây. Nó thất bại sớm và tốn ít hơn: trong mẫu của chúng tôi, mỗi `REVERT` dùng 8.624 năng
lượng, tức 0,86 TRX bị đốt khi không có năng lượng, cộng băng thông.

*Cách chúng tôi đo: mọi lệnh gọi `transfer` đến hợp đồng USDT trong 200 block mainnet, cứ 300 block
lấy một, từ ngày 8 đến 10/12/2026, đọc kèm biên lai từ một full node của TronGrid. Các con số trong
bảng là biên lai riêng của từng giao dịch; theo các liên kết để xem chúng trên Tronscan.*
