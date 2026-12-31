---
title: "Gửi USDT nhầm địa chỉ hoặc nhầm mạng? Những gì lấy lại được"
description: "Giao dịch TRON không hủy được, nhưng USDT không phải lúc nào cũng mất. Sáu trường hợp: nhầm mạng, địa chỉ của bạn, sàn, người lạ, hợp đồng token."
updated: 2026-12-24
publish: 2027-03-08
tags: ["errors", "safety"]
section: safety
order: 4
figure:
  title: "USDT đã đi nhầm chỗ"
  lines:
    - { l: "địa chỉ của chính bạn, mạng khác", r: "thường lấy lại được", tone: "ok" }
    - { l: "sàn, nhầm mạng hoặc nhầm token", r: "nhiều khi được, có phí" }
    - { l: "địa chỉ của người lạ", r: "chỉ khi họ trả lại", tone: "bad" }
    - { l: "chính hợp đồng USDT", r: "gần như không bao giờ", tone: "bad" }
    - { l: "“dịch vụ lấy lại tiền”", r: "đừng bao giờ trả trước", tone: "accent" }
---

**Câu trả lời ngắn:** không ai hủy được một giao dịch trên TRON, kể cả Tronscan hay ví của bạn. Điều quan trọng là **ai có khóa của địa chỉ** mà USDT đã đến. Nếu là bạn, tiền vẫn ở đó, chỉ là trên mạng khác. Nếu là sàn, bộ phận hỗ trợ thường có thể trả lại với một khoản phí. Nếu là người lạ, chỉ họ mới trả lại được.

Trước tiên, hãy mở giao dịch trong trình tra cứu và xem: [nó có thành công không](/vi/learn/check-usdt-trc20-transaction-tronscan/), đã đến địa chỉ nào, và trên mạng nào. Giao dịch thất bại không chuyển gì cả.

## Trường hợp 1. Ví của chính bạn, nhầm mạng

*Bạn rút qua BNB Smart Chain mà lại chờ trên TRON.* Sàn hẳn đã đòi một địa chỉ `0x…`, nên có lẽ bạn đã dán địa chỉ từ chính ví của mình. USDT đang ở đó: hãy mở đúng ví ấy, chuyển sang mạng đó và thêm token USDT. Để chuyển nó đi, bạn cần một ít coin của mạng đó: BNB, ETH hoặc coin khác.

Các địa chỉ `0x…` trên Ethereum, BNB Smart Chain, Polygon, Arbitrum và các mạng tương tự dùng chung một khóa, nên mạng nào trong số đó cũng được. Địa chỉ `T…` được tạo từ cùng cụm từ khôi phục nhưng theo cách riêng: hãy tìm USDT ở mạng mà bạn thực sự đã chọn.

## Trường hợp 2. Địa chỉ nạp của sàn, nhầm mạng hoặc nhầm token

Sàn giữ khóa, nên mọi thứ tùy vào quy định và mức giá của sàn. Hãy tìm mục “khoản nạp chưa được cộng” hoặc “khôi phục” trong trung tâm trợ giúp, và chuẩn bị sẵn TXID. Ví dụ, bảng phí của KuCoin ghi 80 USDT cho token sàn không niêm yết trên mạng được hỗ trợ, và 200–500 USDT cho mạng không được hỗ trợ. Không sàn nào hứa chắc sẽ thành công.

Nếu số tiền nhỏ hơn khoản phí thì không đáng làm.

## Trường hợp 3. Khoản nạp vào sàn dưới mức tối thiểu

Một số sàn cộng dồn các khoản nạp nhỏ cho đến khi đủ mức tối thiểu, một số không cộng chút nào. Hãy đọc quy định nạp của sàn trước khi gửi thêm. Vào tháng 12/2026, mức tối thiểu là 1 USDT trên KuCoin và HTX, và 0,01 trên Binance và Bitget.

## Trường hợp 4. Địa chỉ của người lạ

Chỉ chủ của địa chỉ đó mới gửi lại USDT được.

- Nếu bạn biết đó là ai, hãy viết cho họ kèm TXID.
- Nếu đó là một địa chỉ từ lịch sử của bạn, chỉ trông giống địa chỉ đúng, thì nó thuộc về kẻ lừa đảo
  ([mánh khóe đó hoạt động thế nào](/vi/learn/usdt-trc20-address/)). Hãy nhanh chóng đến cảnh sát với TXID, và gửi cùng thông tin đó cho Tether và cho sàn mà tiền đi đến tiếp theo. Tether có thể đóng băng USDT, thường theo yêu cầu của cảnh sát: riêng tháng vừa qua, họ đã đóng băng 419 địa chỉ trên TRON.

Gõ nhầm ngẫu nhiên thì gần như không thể: địa chỉ TRON có mã kiểm tra, và ví từ chối địa chỉ gõ sai.

## Trường hợp 5. Hợp đồng USDT hoặc hợp đồng khác

Có người sao chép `TR7NHq…jLj6t`, địa chỉ của token, thay vì địa chỉ người nhận. Ngày 24/12/2026 có 909.257 USDT nằm trên đó. Không ai giữ khóa của địa chỉ ấy. Tether nói rằng họ có thể giúp lấy lại “trong một số trường hợp hạn chế và hoàn toàn theo quyết định của mình”, có thu phí. Với số tiền lớn, hãy viết cho họ qua tether.to. Với số tiền nhỏ, hãy coi như đã mất.

## Trường hợp 6. Địa chỉ chưa từng được dùng

Không có gì sai cả. Địa chỉ chưa kích hoạt vẫn nhận được USDT. Nếu nó là của bạn, hãy [gửi một ít TRX vào đó](/vi/learn/do-you-need-trx-to-receive-usdt/), và nó sẽ hoạt động.

## Cẩn thận với “dịch vụ lấy lại tiền”

Sau một sai lầm như vậy, những người hứa “đảo ngược giao dịch” tìm đến bạn rất nhanh: trong bình luận, nhóm chat, tin nhắn riêng. Họ không làm được. Họ muốn khoản trả trước, cụm từ khôi phục hoặc chữ ký của bạn. Chỉ có chủ của địa chỉ, sàn giao dịch và, hiếm khi, Tether mới thực sự trả lại được tiền.

## Để chuyện này không lặp lại

1. Mạng và địa chỉ khớp nhau: `T…` nghĩa là TRON, `0x…` thì không phải.
2. So toàn bộ địa chỉ sau khi dán.
3. Với người nhận mới, hãy [gửi một khoản nhỏ trước](/vi/learn/withdraw-usdt-from-exchange-to-wallet/).

*Nguồn: bảng phí khôi phục của KuCoin (cập nhật ngày 16/12/2025) và trang phí của Tether, đọc ngày 24/12/2026; mức nạp tối thiểu từ dữ liệu công khai của các sàn; số dư của hợp đồng và số lần đóng băng đọc từ chuỗi.*
