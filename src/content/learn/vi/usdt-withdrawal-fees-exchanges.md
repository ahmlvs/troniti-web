---
title: "Phí rút USDT TRC20: Binance, Bybit, OKX, KuCoin và các sàn khác"
description: "Rút USDT qua TRC20 tốn 1 đến 2 USDT trên các sàn lớn. Binance thu 2, Bybit 1,3. Cũng số USDT đó qua BEP20 có thể chỉ tốn 0,01. Bảng tháng 12/2026."
updated: 2026-12-31
publish: 2027-01-04
tags: ["fees", "markets"]
section: move
order: 1
figure:
  title: "rút USDT qua TRC20, tháng 12/2026"
  lines:
    - { l: "Binance, OKX", r: "2 USDT", tone: "bad" }
    - { l: "KuCoin", r: "1,99 USDT", tone: "bad" }
    - { l: "Bitget, Gate", r: "1,5 USDT" }
    - { l: "Bybit", r: "1,3 USDT" }
    - { l: "MEXC, HTX", r: "1,2 USDT" }
    - { l: "WhiteBIT, XT", r: "1 USDT", tone: "ok" }
---

**Câu trả lời ngắn:** vào tháng 12/2026, các sàn lớn thu **1 đến 2 USDT** cho việc rút USDT qua TRC20. Phí cố
định: 20 USDT hay 20.000 đều như nhau. Trên phần lớn các sàn, TRC20 giờ là một trong những mạng **đắt nhất**,
không phải rẻ nhất.

## Phí theo từng sàn

| sàn | TRC20 | mức rút TRC20 tối thiểu | ERC20 | BEP20 | Solana | TON |
| --- | --- | --- | --- | --- | --- | --- |
| Binance | **2** | 5 | 0,7 | 0,01 | 0,7 | 0,3 |
| OKX* | **2** | 10 | 0,14 | — | 0,2 | 0,017 |
| KuCoin | **1,99** | 4 | 5,5 | 1 | 1,5 | 0,5 |
| Bitget | **1,5** | 5 | 1 | 0,01 | 0,5 | 0,15 |
| Gate* | **1,5** | 10 | 1 | 0,5 | 0,5 | 0,3 |
| LBank | **1,5** | 5 | 1 | 0,2 | 0,5 | 1 |
| Bybit* | **1,3** | 2,6 | 0,8 | 0,15 | 0,5 | 0,15 |
| MEXC* | **1,2** | 2 | 0,15 | 0,01 | 0,19 | — |
| HTX | **1,2** | 1 | 0,3 | 0,01 | 0,3 | 0,3 |
| Poloniex | **1,2** | 0,01 | 0,4 | 0,4 | 0,88 | — |
| WhiteBIT | **1** | 5 | 0,65 | 1 | 0,5 | 0,15 |
| XT | **1** | 10 | 1 | 0,5 | 1 | 1 |

Mọi mức phí tính bằng USDT. Các sàn không có dấu sao do chúng tôi tự đọc từ giao diện công khai của chính họ ngày
31/12/2026. OKX, Bybit, MEXC và Gate công bố phí theo cách khác, nên các dòng đó lấy từ
[bảng so sánh của Kevin Wu](https://kevin-wu.org/en/usdt-withdrawal-fees-en/), được đối chiếu với trang của các sàn
từ ngày 1 đến 3/12; ở những chỗ chúng tôi so được với số liệu của mình, phí TRC20 lần nào cũng khớp.

**Phí thay đổi không báo trước.** Binance thu 4 USDT cho TRC20 ngày 3/11, và một tháng sau là 2 USDT. Con số có giá
trị là con số trên màn hình rút tiền.

## Vì sao rút qua TRC20 đắt hơn trước

Một lần chuyển USDT trên TRON cần 64.285 năng lượng, hoặc 130.285 khi người nhận không có USDT. Sàn phải stake TRX,
thuê năng lượng hoặc đốt TRX cho việc đó. Rồi sàn đặt một mức giá chung cho mọi người và làm tròn lên.

Trong khi đó các mạng khác đã rẻ đi: ngay cả trên Ethereum, một lần chuyển USDT tốn khoảng $0,11 trong tuần trước
Giáng sinh 2026 ([chúng tôi đã đo từng mạng](/vi/learn/cheapest-network-to-send-usdt/)).

## Điều này có nghĩa gì khi bạn rút tiền

- **Người nhận quyết định mạng, không phải mức phí.** Nếu bạn được đưa địa chỉ bắt đầu bằng `T`, đó là TRC20, và chỉ
  TRC20 mới được. USDT gửi qua mạng khác sẽ không đến đó
  ([phải làm gì nếu chuyện đó đã xảy ra](/vi/learn/usdt-sent-to-wrong-address-or-network/)).
- **Rút về ví của chính bạn?** Khi đó bạn được chọn. BEP20 hoặc TON với 0,01–0,3 USDT là ổn, nếu ví của bạn hỗ trợ và
  sau này bạn không cần số USDT đó trên TRON.
- **Rút một lần, không phải năm lần.** Phí cố định: với 50 USDT, 2 USDT là 4%; với 1.000 USDT, chỉ 0,2%.
- **Người nhận không có USDT cũng không khiến bạn tốn thêm.** Sàn thu như nhau, dù địa chỉ có USDT hay không. Từ ví của
  chính bạn, lần chuyển đó sẽ đốt gấp đôi TRX.
- **Chú ý mức tối thiểu.** Với mức tối thiểu 10 USDT, bạn hoàn toàn không rút được phần lẻ nhỏ hơn qua TRC20.

## Sau khi rút: khoản phí thứ hai

Đây là phần mọi người hay bỏ sót. Sàn đã trả tiền cho lần chuyển **đến** ví của bạn. Để gửi số USDT đó đi tiếp, ví của
bạn phải trả: 6,43 TRX đến địa chỉ có USDT, 13,03 TRX đến địa chỉ không có
([phí hoạt động thế nào](/vi/learn/usdt-trc20-transfer-fee/)).

Vì vậy khi còn đang ở trên sàn, hãy rút thêm vài TRX về cùng ví đó. Việc này kích hoạt địa chỉ và để lại thứ để trả phí.
Với [năng lượng thuê](/vi/rent-tron-energy/), một lần chuyển tốn 2,5 TRX thay vì 6,43, và khoảng 3 TRX trong ví là đủ.

*Cách chúng tôi kiểm tra: phí và mức tối thiểu ngày 31/12/2026 từ giao diện công khai của Binance, KuCoin, Bitget, HTX,
LBank, Poloniex, WhiteBIT và XT. Các dòng có dấu sao: một bảng so sánh của bên thứ ba, ngày 1–3/12/2026.*
