---
title: "Cho thuê năng lượng TRON hoạt động thế nào — và vì sao TRX đã stake sinh lời ~12%"
description: "Mỗi lần chuyển USDT trên TRON tiêu năng lượng. TRX đã stake tạo ra nó mỗi ngày, phần nhàn rỗi hết hạn — và người thuê trả TRX thật cho nó. Cơ chế và phép tính."
updated: 2026-12-01
tags: ["energy", "basics"]
order: 2
figure:
  title: "năng lượng → thu nhập"
  lines:
    - { l: "chuyển USDT", r: "tiêu năng lượng" }
    - { l: "TRX đã stake của bạn", r: "tạo năng lượng · mỗi ngày" }
    - { l: "để nhàn rỗi", r: "hết hạn ✗", tone: "bad" }
    - { l: "cho thuê", r: "TRX về ví bạn ✓", tone: "ok" }
    - { l: "lợi suất ròng", r: "~8,7%/năm", tone: "accent" }
---

*Bạn tìm năng lượng cho lần chuyển USDT của chính mình? Bài viết này nói về việc kiếm thu nhập từ
TRX đã stake. Để có năng lượng, hãy [thuê năng lượng TRON](/vi/rent-tron-energy/) — 2,5 TRX cho một
lần chuyển, trong khoảng 15 giây — hoặc xem [giá năng lượng hôm nay](/vi/tron-energy-price/) ở mọi
nhà cung cấp.*

Nếu bạn có TRX đã stake, mỗi ngày bạn đều tạo ra một loại tài nguyên. Phần lớn người nắm giữ để nó
hết hạn mà không dùng — gần giống như sở hữu một căn hộ rồi để trống.

Đây là cơ chế đứng sau phần lớn nhất của lợi suất TRON, giải thích từ gốc.

## Năng lượng là thứ vận hành dòng giao dịch đông nhất của TRON

TRON thanh toán nhiều USDT hơn bất kỳ chuỗi nào khác. Mỗi lần chuyển USDT là một lệnh gọi hợp đồng
thông minh, và lệnh gọi hợp đồng thông minh tiêu **năng lượng** — một trong hai tài nguyên tái tạo
của TRON (tài nguyên còn lại, băng thông, trả cho các giao dịch đơn giản).

Một lần chuyển USDT tiêu khoảng 65.000–130.000 năng lượng, tùy theo địa chỉ nhận hiện có USDT hay
không. Ai không có năng lượng vẫn phải trả — bằng cách đốt TRX với tỷ giá tệ hơn nhiều. Với một
doanh nghiệp thực hiện hàng trăm lần chuyển mỗi ngày, khoản chênh lệch đó là một dòng chi phí thật.

Vì vậy, nhu cầu về năng lượng luôn có và mang tính cấu trúc — từ các sàn giao dịch, đơn vị xử lý
thanh toán, người bán hàng, bot. Không phải đầu cơ: là chi phí vận hành.

## Năng lượng đến từ đâu

Với [Stake 2.0](/vi/learn/tron-stake-2-0-explained/), stake TRX mang lại cho bạn hai thứ cùng lúc:

- **Phiếu bầu** — bạn ủng hộ một validator (một super representative), và mạng trả phần thưởng bỏ
  phiếu cho việc đó, khoảng 3–4% mỗi năm.
- **Một phần tài nguyên** — bạn chọn năng lượng hoặc băng thông. Tỷ lệ của bạn trong tổng số TRX đã
  stake quyết định lượng tài nguyên tái tạo cho bạn sau mỗi 24 giờ.

Điểm mấu chốt — và đó là toàn bộ vấn đề: **năng lượng nhàn rỗi sẽ hết hạn**. Nó tái tạo mỗi ngày dù
bạn có dùng hay không; không có gì tích lũy, không có gì chuyển sang hôm sau. Năng lượng không dùng
là lợi suất bạn đã trả tiền (bằng việc stake) rồi vứt đi.

## Thị trường cho thuê

TRON có một thao tác gốc để cho mượn tài nguyên: `DelegateResource`. Nó trao *quyền sử dụng* năng
lượng của bạn — không bao giờ là bản thân TRX — cho một địa chỉ khác trong một thời hạn cố định.
Giao thức giới hạn mọi khóa ủy quyền ở 30 ngày; khi hết hạn, năng lượng tự quay về.

Các sàn (TronSave, TronEnergize, TEM và những sàn khác) đứng giữa người nắm giữ và người mua: người
mua đăng lệnh và trả TRX, sàn khớp lệnh với năng lượng sẵn có, việc ủy quyền được ký on-chain, và
khoản thanh toán về **thẳng ví của người nắm giữ**.

Hai đặc điểm đáng dừng lại:

- **Ủy quyền không phải là chuyển tiền.** Khoản stake của bạn vẫn được stake, nằm trong ví của bạn,
  và vẫn bỏ phiếu. Người thuê có thể dùng năng lượng — ngoài ra không gì khác.
- **Thu nhập là phí vận hành của người khác.** Không ai in token, không ai gom tiền gửi. Vì thế lợi
  suất này không có vấn đề quen thuộc "rốt cuộc tiền từ đâu ra".

## Phép tính

Lợi suất dao động theo cung và cầu, nên hãy xem đây là mô hình sống, không phải lời hứa — nhưng hình
dạng của nó ổn định:

| nguồn | yếu tố quyết định | một năm, xấp xỉ |
| --- | --- | --- |
| phần thưởng bỏ phiếu | phát hành của mạng cho người bỏ phiếu | ~3,3% |
| cho thuê năng lượng | phí do người chuyển USDT trả | ~8,7% |
| **tổng cộng** | | **~12%** |

Một lưu ý trung thực mà hầu hết các danh sách bỏ qua: giá bạn thấy trên sổ lệnh của sàn là giá
**gộp**. Các sàn giữ lại một phần của mỗi giao dịch — thường 25–30% — nên thu nhập thực là con số
*ròng*. Khi chúng tôi nói ~8,7%, đó là con số đã trừ phần của sàn, dựa trên các lệnh khớp đã đo,
không phải giá trên sổ lệnh. Phần của từng sàn, đã đo: [So sánh các thị trường năng lượng
TRON](/vi/learn/tron-energy-markets-compared/).

## Điểm vướng: đây là việc vận hành hằng ngày

Làm tốt việc này bằng tay nghĩa là nhận thưởng bỏ phiếu trong khung 24 giờ, stake lại, bỏ phiếu lại,
theo dõi giá ở nhiều sàn, khớp lệnh ở mức giá hợp lý, thu hồi các ủy quyền đã hết hạn — và tính toán
băng thông để không bước nào đốt TRX của bạn làm phí. Mỗi ngày.

Đó là công việc mà [cỗ máy của troniti](/vi/tron-staking/#engine) tự động hóa, thông qua một [quyền
on-chain hạn chế](/vi/tron-staking/#trust) có thể stake, bỏ phiếu, nhận thưởng và ủy quyền — và
không bao giờ chuyển được tiền. Nhưng cơ chế trên chỉ là TRON: bạn có thể tự vận hành, và dù thế nào
bạn cũng nên hiểu nó trước khi cấp quyền cho bất kỳ ai.

## Có an toàn không?

Các khả năng thất bại được thu hẹp ngay từ thiết kế. Vốn gốc của bạn không bao giờ rời ví — ủy quyền
chuyển tài nguyên, không chuyển TRX. Giao thức giới hạn khóa ở 30 ngày, nên trường hợp xấu nhất của
một lần ủy quyền tồi là một phần lợi suất tài nguyên bị chậm lại, không phải mất vốn. Và nếu bên vận
hành thay bạn biến mất, các ủy quyền chỉ đơn giản là hết hạn và khoản stake của bạn quay về nhận
phần thưởng bỏ phiếu thông thường.

Điều thật sự cần kiểm tra là *bạn ký cái gì*: một quyền vận hành đúng chuẩn cho phép đúng năm thao
tác — stake, bỏ phiếu, nhận thưởng, ủy quyền, thu hồi — và không gì khác. Không chuyển tiền, không
rút stake, không thay đổi tài khoản. [Đây là quyền của chúng tôi, kiểm chứng được
on-chain.](/vi/tron-staking/#trust)

Bản dài hơn, từng rủi ro một: [Cho thuê năng lượng TRON có an toàn
không?](/vi/learn/is-renting-out-tron-energy-safe/)
