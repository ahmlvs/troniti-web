---
title: "Cách lấy TRX để trả phí, và thật ra bạn cần ít đến mức nào"
description: "Vài TRX là đủ để chuyển USDT TRC20. Lấy ở đâu, các sàn thu bao nhiêu khi rút TRX, và trường hợp bạn không cần TRX nào cả."
updated: 2026-12-24
publish: 2027-02-25
tags: ["fees", "basics"]
section: send
order: 10
figure:
  title: "TRX cho một lần chuyển USDT"
  lines:
    - { l: "với năng lượng thuê", r: "khoảng 3 TRX", tone: "ok" }
    - { l: "không có năng lượng", r: "7 TRX", tone: "bad" }
    - { l: "đến địa chỉ không có USDT", r: "13,4 TRX", tone: "bad" }
    - { l: "rút TRX từ sàn", r: "phí 1–3 TRX, tối thiểu 0,8–20" }
    - { l: "không có chút TRX nào", r: "ví khác trả tiền năng lượng", tone: "accent" }
---

**Câu trả lời ngắn:** cho một lần chuyển USDT, bạn cần **khoảng 3 TRX** nếu thuê năng lượng trước, hoặc 7 TRX nếu chỉ đốt (13,4 nếu người nhận không có USDT). Cách thường dùng là mua TRX trên sàn rồi rút về ví qua **mạng TRON**. Nếu người khác trả được thay bạn, có khi bạn không cần TRX nào cả.

## Trước hết, bạn cần bao nhiêu

| bạn làm gì | giữ trong ví |
| --- | --- |
| một lần chuyển USDT, năng lượng thuê với 2,5 TRX | 3 TRX |
| một lần chuyển USDT không có năng lượng | 7 TRX |
| như trên, người nhận không có USDT | 14 TRX |
| một lần chuyển TRX | 0 nếu còn trong mức miễn phí hằng ngày, nếu không thì 0,3 TRX |
| mười lần chuyển USDT với năng lượng thuê | khoảng 30 TRX |

Đừng mua 100 TRX “cho chắc” chỉ vì một lần chuyển. Chi tiết hơn: [cần bao nhiêu TRX để chuyển USDT](/vi/learn/how-much-trx-to-send-usdt/).

## Năm cách lấy TRX

**1. Rút từ sàn.** Cách phổ biến nhất. Mua TRX với số tiền nhỏ nhất, chọn Rút, mạng **TRON (TRC20)**, và dán địa chỉ `T` của bạn. Vào tháng 12/2026, chi phí là:

| sàn | phí rút TRX | mức rút tối thiểu |
| --- | --- | --- |
| Poloniex | 1 TRX | 10 TRX |
| KuCoin | từ 1,2 TRX | 5 TRX |
| HTX | 1,5 TRX | 0,8 TRX |
| LBank, WhiteBIT | 1,5 TRX | 5 TRX |
| Bitget | 1,5 TRX | 17,5 TRX |
| Binance | 2 TRX | 20 TRX |
| XT | 3 TRX | 11 TRX |

**Chú ý mạng.** Binance còn cho rút TRX qua BNB Smart Chain và Ethereum, và như vậy rẻ hơn. Nhưng TRX đó là token trên mạng khác. Nó không trả được gì trên TRON.

**2. Nhờ người trả tiền cho bạn.** Ai gửi USDT cho bạn cũng có thể gửi thêm 3–5 TRX. Nếu địa chỉ của bạn còn mới, việc này đồng thời kích hoạt nó, và người gửi tốn thêm 1,1 TRX cho việc kích hoạt.

**3. Gửi từ ví khác của chính bạn**, hoặc nhờ bạn bè. Một lần chuyển TRX đến địa chỉ đang hoạt động dùng mức miễn phí hằng ngày, hoặc tốn 0,27 TRX.

**4. Mua TRX ngay trong ví** bằng thẻ. Có ngay lập tức, nhưng nhà cung cấp đặt mức tối thiểu, thường là vài chục đô la, và thu vài phần trăm. Ổn nếu đằng nào bạn cũng muốn có TRX, đắt nếu chỉ cho một lần chuyển.

**5. Đổi một ít USDT lấy TRX.** Trên sàn thì dễ. Còn trong ví TRON, bản thân việc đổi là một lệnh gọi hợp đồng và cần nhiều năng lượng hơn một lần chuyển, nên có 0 TRX thì không đổi được.

## Có thể bạn không cần TRX

Một lần chuyển cần năng lượng và băng thông, không phải bản thân TRX. Nếu địa chỉ của bạn từng nhận TRX, ai đó có thể [trả tiền năng lượng cho nó từ ví khác](/vi/buy-tron-energy/): 2,49 TRX cho một lần chuyển. Khi đó ví của bạn gửi đi mà không đốt gì. Cả ba cách nằm trong bài [cách gửi USDT khi không có TRX](/vi/learn/send-usdt-without-trx/).

Nếu bạn không bao giờ muốn giữ TRX, [GasFree](/vi/learn/gasfree-tronlink-fee/) trừ khoản phí 1,5 USDT vào chính số USDT.

## Hai cái bẫy

- **“TRX miễn phí” và “tặng TRX”.** Trang nào hỏi cụm từ khôi phục, đòi kết nối ví hoặc xin một khoản “kích hoạt” nhỏ thì không cho bạn gì cả.
- **Ví có USDT mà người lạ chia sẻ cụm từ khôi phục**, nhờ bạn thêm TRX để trả phí. USDT đó không chuyển đi được, còn TRX của bạn biến mất trong vài giây
  ([trò lừa đó hoạt động thế nào](/vi/learn/tron-multisig-scam/)).

*Cách chúng tôi đo: phí rút lấy từ dữ liệu công khai của chính các sàn ngày 24/12/2026; phí thay đổi không báo trước. Số TRX bị đốt là 64.285 và 130.285 năng lượng với giá 100 SUN, cộng 0,345 TRX cho băng thông, làm tròn lên.*
