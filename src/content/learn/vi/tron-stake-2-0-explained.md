---
title: "Giải thích TRON Stake 2.0: stake, phần thưởng bỏ phiếu, sTRX"
description: "Stake TRX với Stake 2.0: phiếu bầu và phần thưởng (~3,3%/năm), năng lượng hoặc băng thông mỗi ngày, rút sau 14 ngày — so với sTRX của JustLend và bên vận hành."
updated: 2026-12-01
tags: ["basics", "staking"]
order: 1
figure:
  title: "stake 2.0 — bạn nhận được gì"
  lines:
    - { l: "bạn stake TRX", r: "vẫn nằm trong ví bạn ✓", tone: "ok" }
    - { l: "bạn nhận phiếu bầu", r: "phần thưởng ~3,3%/năm" }
    - { l: "bạn nhận tài nguyên", r: "năng lượng / băng thông · mỗi ngày" }
    - { l: "bạn rút stake", r: "chờ 14 ngày theo giao thức" }
    - { l: "nửa lớn hơn", r: "tài nguyên", tone: "accent" }
---

TRX để không thì không tạo ra gì. Khi được stake, chính số TRX đó vẫn nằm trong ví của bạn — và bắt
đầu tạo ra hai thứ cùng lúc. Đây là toàn bộ mô hình trong một lần đọc.

## Stake trên TRON không gửi TRX của bạn đi đâu cả

Với Stake 2.0 — mô hình stake của TRON từ năm 2023 — stake là một thao tác ví của bạn tự thực hiện
trên chính nó. TRX được đóng băng tại chỗ, trong tài khoản của bạn: không có hợp đồng stake nào để
gửi tiền vào và không có validator nào giữ coin của bạn. Rút stake chỉ cách một giao dịch (cộng một
khoảng thời gian chờ — xem bên dưới).

Điều này đáng dừng lại, vì nó khác với hầu hết các chuỗi: trên TRON, "đã stake" không bao giờ có
nghĩa là "đã gửi đi đâu đó".

Những gì Stake 2.0 thay đổi so với mô hình "đóng băng" (freeze) cũ: bạn stake một lần và nhận cả
phiếu bầu *lẫn* tài nguyên; bạn có thể cho bất kỳ địa chỉ nào mượn tài nguyên đó và lấy lại mà không
cần rút stake; và bạn có thể rút bất kỳ phần nào của khoản stake vào bất kỳ lúc nào, với thời gian
chờ 14 ngày.

## Thứ nhất: phiếu bầu

Mỗi TRX đã stake cho bạn một phiếu bầu. Bạn bỏ phiếu cho các [siêu đại diện](/vi/learn/tron-super-representatives-voting-rewards/) — những bên
sản xuất block — và mạng trả phần thưởng bỏ phiếu cho việc ủng hộ họ. Trên thực tế, con số đó vào
khoảng **~3,3% mỗi năm**, chênh lệch đôi chút tùy validator và mức hoa hồng của họ.

Hai cơ chế mà mọi người hay bỏ sót:

- Phần thưởng không chảy về liên tục — chúng tích lũy và phải được **nhận** (claim), và mỗi khung 24
  giờ chỉ được nhận một lần.
- Phần thưởng không tự lãi kép. Lãi kép nghĩa là nhận thưởng → stake lại → bỏ phiếu lại, và làm việc
  đó mỗi ngày. Đó chính là loại việc lặp đi lặp lại mà lặng lẽ không ai làm.

## Thứ hai: tài nguyên

Khi stake, bạn chọn khoản stake tạo ra gì: **năng lượng** hay **băng thông**. Tỷ lệ của bạn trong
tổng số TRX đã stake quyết định lượng tài nguyên tái tạo cho bạn sau mỗi 24 giờ.

- **Băng thông** trả cho các giao dịch đơn giản, như chuyển TRX. Mỗi tài khoản còn nhận một hạn mức
  miễn phí nhỏ mỗi ngày (600 điểm — khoảng một lần chuyển mỗi ngày), nên các ví dùng thỉnh thoảng
  hiếm khi cần thêm.
- **Năng lượng** trả cho các lệnh gọi hợp đồng thông minh — bao gồm mọi lần chuyển USDT trên TRON.
  Đây là nơi có nhu cầu thật, hằng ngày của mạng.

Nếu mục tiêu của bạn là lợi suất, lựa chọn không hề khó: năng lượng là nửa có thể được [cho thuê để
có thu nhập thật](/vi/learn/how-tron-energy-rental-works/) — thường là nguồn lớn hơn, bên cạnh phiếu
bầu mà bạn vẫn giữ trong cả hai trường hợp.

## Rút ra: chờ 14 ngày

Bạn có thể rút stake bất kỳ lượng nào, vào bất kỳ lúc nào. Có hai quy tắc về thời gian, đều ở cấp
giao thức:

- TRX đã rút stake phải chờ [14 ngày](/vi/learn/unstake-trx/) trước khi rút về được. Phiếu bầu và tài nguyên của nó dừng
  ngay lập tức — thời gian chờ áp dụng cho tiền, không phải cho mức độ tham gia của bạn.
- Năng lượng bạn đã ủy quyền ra ngoài phải quay về trước: một lần ủy quyền chạy đến hết thời hạn
  (tính bằng ngày, tối đa 30) trước khi phần stake đó có thể được rút.

Không quyền nào, không bên vận hành nào, không thị trường nào thay đổi được những điều này — đó là
cách giao thức hoạt động với tất cả mọi người.

## Tự stake, sTRX, hay bên vận hành

Có ba cách phổ biến để nắm giữ TRX đã stake. Chúng khác nhau ở chỗ TRX nằm ở đâu và ai làm công việc
hằng ngày:

| | Tự stake với Stake 2.0 | sTRX (JustLend DAO) | Bên vận hành |
|---|---|---|---|
| TRX nằm ở đâu | ví của bạn | hợp đồng của JustLend — bạn giữ sTRX | ví của bạn |
| Phần thưởng bỏ phiếu | nếu bạn nhận thưởng và bỏ phiếu lại | nằm trong tỷ suất sTRX | nhận, stake lại, bỏ phiếu lại mỗi ngày |
| Năng lượng | bạn tự dùng, hoặc tự cho thuê bằng tay | gộp chung; phần lớn không được cho thuê | được cho thuê thay bạn |
| Thu nhập | ~3,3%/năm (bỏ phiếu) | ~4,1%/năm, thực nhận | bỏ phiếu + cho thuê năng lượng |
| Lấy lại TRX | rút stake: 14 ngày | đổi lại (chờ 14 ngày) hoặc bán sTRX | rút stake: 14 ngày |

- **sTRX** là token stake thanh khoản: bạn gửi TRX vào hợp đồng của JustLend và nhận sTRX, token này
  tăng giá so với TRX khi pool có thu nhập. Nó đơn giản và bạn có thể bán bất cứ lúc nào — nhưng TRX
  rời khỏi ví của bạn. Phép đo của chúng tôi vào tháng 8/2026 cho thấy lợi suất thực nhận 7 ngày của
  nó là **4,09%**, trong khi trang của JustLend hiển thị 6,17%: sTRX kiếm được đúng những gì chuỗi
  trả cho pool, và phần lớn năng lượng của pool không được cho thuê.
- **Bên vận hành** làm việc thông qua một quyền hạn chế trên ví *của bạn*. Họ nhận thưởng, stake
  lại, bỏ phiếu và cho thuê năng lượng của bạn mỗi ngày, và quyền đó không thể chuyển TRX của bạn.
  Đó là những gì troniti làm — [trang stake](/vi/tron-staking/) cho thấy các con số và cách kiểm tra
  quyền.

## Điểm vướng thầm lặng

Mọi điều ở trên chỉ xảy ra khi có ai đó vận hành. Phần thưởng nằm đó không ai nhận, năng lượng nhàn
rỗi hết hạn mỗi ngày, phiếu bầu lệch đi khi validator thay đổi điều kiện. Đó là lý do phần lớn người
nắm giữ dừng ở ~3% — không phải vì không có nhiều hơn, mà vì nắm bắt được nó là [việc vận hành hằng
ngày](/vi/tron-staking/#engine).

Dù vậy, giờ bạn đã nắm được cơ chế: hai nguồn thu, một ví, có thể đảo ngược.
