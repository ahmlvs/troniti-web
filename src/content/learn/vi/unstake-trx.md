---
title: "Cách rút stake TRX: 14 ngày chờ, thứ gì dừng ngay, và cách hủy"
description: "TRX rút stake quay về sau 14 ngày, qua hai bước. Phiếu bầu và năng lượng dừng ngay ngày đầu. Cách rút một phần, cách hủy, và điều gì chặn việc rút."
updated: 2026-12-24
publish: 2027-03-15
tags: ["staking", "basics"]
section: earn
order: 10
figure:
  title: "rút stake TRX, Stake 2.0"
  lines:
    - { l: "chờ trước khi rút về được", r: "14 ngày", tone: "bad" }
    - { l: "phần thưởng và năng lượng của phần đó", r: "dừng ngay", tone: "bad" }
    - { l: "rút một phần", r: "được, tối đa 32 lần cùng lúc", tone: "ok" }
    - { l: "đổi ý", r: "hủy được, không bị phạt", tone: "ok" }
    - { l: "phí", r: "253 băng thông, thường miễn phí", tone: "accent" }
---

**Câu trả lời ngắn:** bấm Rút stake (Unstake) trong ví đang stake TRX, chờ **14 ngày**, rồi bấm Rút về (Withdraw). Bạn lấy lại phần nào cũng được. Phiếu bầu và năng lượng của phần đó dừng ngay ngày đầu, nên trong 14 ngày nó không sinh lời. Nếu đổi ý, bạn có thể hủy và mọi thứ quay lại trạng thái stake.

## Từng bước

1. **Nhận phần thưởng bỏ phiếu** nếu có. Đó là một nút riêng, và chỉ mỗi 24 giờ một lần.
2. **Lấy lại năng lượng đã cho mượn.** TRX đứng sau năng lượng bạn cho địa chỉ khác mượn không thể rút stake cho đến khi bạn thu hồi nó.
3. **Rút stake.** Chọn năng lượng hoặc băng thông, đúng thứ bạn đã stake để lấy, và số lượng.
4. **Chờ 14 ngày.** Mạng tính riêng cho từng khoản, kể từ giao dịch đó.
5. **Rút về.** TRX không tự quay lại. Sau 14 ngày sẽ có nút Rút về; cho đến khi bạn bấm, TRX nằm đó mà không sinh lời.

Trong TronLink và trên [Tronscan](https://tronscan.org), tất cả nằm ở mục Stake 2.0. Mỗi giao dịch dùng khoảng 253 băng thông, nên mỗi ngày một hai giao dịch vẫn nằm trong 600 miễn phí.

## Phần còn lại thì sao

- **Phiếu bầu.** Một TRX là một phiếu. Nếu bạn rút một phần và mọi phiếu của bạn đều đang dùng, mạng bớt phiếu ở mỗi siêu đại diện theo cùng tỷ lệ. Số phiếu còn lại vẫn tiếp tục sinh lời.
- **Năng lượng hoặc băng thông** giảm ngay theo phần bạn đã rút.
- **Phần thưởng bạn đã kiếm được** vẫn còn, và bạn có thể nhận sau.

## Ba giới hạn

- **Tối đa 32 lần rút stake được chờ cùng lúc.** Nếu mỗi ngày bạn rút một ít, bạn sẽ chạm giới hạn này.
- **Năng lượng cho mượn có khóa** chỉ quay về khi hết thời hạn khóa, tối đa 30 ngày. Sau đó 14 ngày mới bắt đầu.
- **14 ngày là một tham số của mạng.** Các siêu đại diện có thể bỏ phiếu để thay đổi nó. Ngày 24/12/2026, nó là 14.

## Đổi ý rồi?

Có một nút để hủy. Nó hủy **tất cả** các lần rút stake đang chờ cùng lúc: số TRX đó quay thẳng về trạng thái stake, cùng với phiếu và năng lượng. Phần nào đã chờ đủ 14 ngày thì được trả về số dư ngay lúc đó. Sau khi hủy, hãy kiểm tra phiếu của bạn: có thể bạn phải [bỏ phiếu lại](/vi/learn/tron-super-representatives-voting-rewards/).

## Có nhanh hơn được không?

**Từ khoản stake của chính bạn thì không.** Không ai rút ngắn được 14 ngày: ví không, siêu đại diện không, “nhân viên hỗ trợ” cũng không. Lời mời mở khóa TRX đã stake với một khoản phí là lừa đảo.

Thay vào đó, mọi người làm như sau:

- **Chỉ rút đúng số cần**, để phần còn lại tiếp tục sinh lời.
- **Tính trước:** rút stake ngày 1 cho khoản thanh toán ngày 15.
- **Giữ sTRX thay vì stake thông thường** nếu cần lấy ra nhanh. Nó bán được bất cứ lúc nào theo giá thị trường, nhưng nó là token của JustLend, và TRX nằm trong hợp đồng của họ ([sTRX thực sự trả bao nhiêu](/vi/learn/strx-real-yield/)).

## 14 ngày đó tốn bao nhiêu

Ở mức 3,3% mỗi năm, 10.000 TRX chờ 14 ngày mất khoảng 13 TRX phần thưởng bỏ phiếu. Nếu năng lượng cũng đang được cho thuê, tổng khoảng 12% mỗi năm, thì mất khoảng 46 TRX. Hãy nhớ điều này trước khi dời một khoản stake “vì lãi suất nhỉnh hơn một chút”: không cần rút stake để đổi phiếu bầu hay để bắt đầu cho thuê năng lượng.

*Nguồn: tài liệu của TRON về Stake 2.0 và các tham số của mạng ngày 24/12/2026; kích thước giao dịch từ các block từ ngày 22 đến 24/12.*
