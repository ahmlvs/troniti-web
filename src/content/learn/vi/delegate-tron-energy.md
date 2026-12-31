---
title: "Cách ủy quyền năng lượng TRON cho ví khác, và cách lấy lại"
description: "TRX đã stake có thể cho mọi địa chỉ đã kích hoạt mượn năng lượng. Cách làm trên Tronscan, cần ủy quyền bao nhiêu TRX, khóa nghĩa là gì, và rủi ro."
updated: 2026-12-24
publish: 2027-03-29
tags: ["energy", "staking"]
section: energy
order: 6
figure:
  title: "ủy quyền năng lượng, 24/12/2026"
  lines:
    - { l: "cho mỗi ngày một lần chuyển USDT", r: "6.601 TRX từ khoản stake" }
    - { l: "TRX của bạn", r: "vẫn stake trong ví của bạn", tone: "ok" }
    - { l: "người nhận chuyển được TRX của bạn", r: "không", tone: "ok" }
    - { l: "không khóa", r: "lấy lại bất cứ lúc nào", tone: "ok" }
    - { l: "có khóa", r: "mặc định 3 ngày, tối đa 30", tone: "bad" }
    - { l: "phí", r: "281 băng thông, thường miễn phí", tone: "accent" }
---

**Câu trả lời ngắn:** nếu bạn có TRX stake để lấy năng lượng, bạn có thể cho địa chỉ khác mượn năng lượng đó bằng một giao dịch. TRX ở lại trong ví của bạn và tiếp tục nhận phần thưởng bỏ phiếu. Người nhận chỉ được năng lượng và không bao giờ chuyển được coin của bạn. Nếu không khóa, bạn lấy lại năng lượng bất cứ lúc nào.

## Bạn cần gì

- **TRX stake để lấy năng lượng** theo Stake 2.0. Stake lấy băng thông không cho năng lượng, và các khoản stake cũ của Stake 1.0 thì không dùng được.
- **Người nhận đã kích hoạt.** Địa chỉ phải từng nhận TRX ít nhất một lần. Nó không thể là hợp đồng, và không thể là chính địa chỉ của bạn.
- **Năng lượng đang rảnh.** Phần bạn vừa dùng chưa sẵn sàng cho đến khi hồi lại, trong vòng 24 giờ.

## Ủy quyền bao nhiêu

Bạn chọn một lượng **TRX**, không phải lượng năng lượng. Ngày 24/12/2026, một TRX mang 9,74 năng lượng mỗi ngày:

| người nhận cần có | ủy quyền |
| --- | --- |
| 65.000 năng lượng (một lần chuyển đến người có USDT) | 6.674 TRX |
| 131.000 năng lượng (đến địa chỉ không có USDT) | 13.452 TRX |
| 500.000 năng lượng | 51.342 TRX |

Năng lượng hồi đầy mỗi 24 giờ, chừng nào lệnh ủy quyền còn hiệu lực. Tỷ lệ thay đổi một chút mỗi ngày, nên hãy cộng thêm một hai phần trăm.

## Từng bước trên Tronscan

1. Mở [Tronscan](https://tronscan.org) và kết nối ví. Hãy tự gõ địa chỉ trang.
2. Trong tài khoản của bạn, mở Resources, phần Stake 2.0, và tìm năng lượng của bạn.
3. Chọn ủy quyền cho người khác. Nhập địa chỉ người nhận và số lượng.
4. **Xem công tắc khóa.** Khi bật, bạn không lấy lại được năng lượng cho đến khi hết hạn, 3 ngày nếu bạn không đặt khác. Nếu cho ví của chính mình mượn, hãy để tắt.
5. Ký. Vài giây sau, người nhận thấy năng lượng.

Trong TronLink, phần này nằm ở mục staking. Giao dịch dùng khoảng 281 băng thông, thường nằm trong 600 miễn phí.

## Cách lấy lại

Cũng ở chỗ đó, bấm Reclaim (hoặc Undelegate) và chọn người nhận. Có một điểm cần biết: **nếu người nhận vừa dùng năng lượng, nó quay về với bạn trong tình trạng cạn** và hồi lại trong 24 giờ, như thể chính bạn đã dùng.

Việc cho mượn không tự kết thúc. Khi hết hạn khóa, lệnh ủy quyền vẫn còn đó cho đến khi bạn thu hồi. Nếu bạn quên, người nhận tiếp tục dùng năng lượng của bạn.

## Trước khi ủy quyền cho người khác

- **Họ không đụng được vào TRX của bạn.** Ủy quyền không trao chữ ký hay quyền nào.
- **Họ có thể giữ năng lượng của bạn đến khi hết hạn khóa.** Chỉ dùng khóa khi bạn được trả tiền cho việc đó.
- **Bạn không rút stake phần đó được** cho đến khi lấy lại năng lượng, và sau đó [14 ngày](/vi/learn/unstake-trx/) mới bắt đầu.
- **“Gửi năng lượng cho tôi trước, tôi trả tiền sau”** là lời đề nghị từ một người lạ. Bạn không có cách nào đòi được khoản tiền đó.
- Nếu ai đó đòi **chữ ký hoặc quyền** “để nhận năng lượng”, hãy dừng lại: người nhận không phải làm gì cả.

## Cho mượn, hay dùng nó để kiếm tiền

Ủy quyền cho ví thứ hai của chính bạn giúp ví đó tiết kiệm phí. Năng lượng bạn không bao giờ dùng có thể **cho thuê**: người mua trả tiền qua các chợ, khoảng 8,7% mỗi năm trên khoản stake sau khi trừ phần của chợ
([được bao nhiêu](/vi/learn/how-much-does-tron-energy-rental-pay/), [cách tự làm](/vi/learn/how-to-rent-out-tron-energy/)). [Staking TRON](/vi/tron-staking/) lo việc cho mượn, lấy lại và bỏ phiếu thay bạn, miễn phí, với một quyền không thể chuyển TRX của bạn.

Còn nếu một ví chỉ cần năng lượng trong hôm nay, [mua cho địa chỉ đó](/vi/buy-tron-energy/) đơn giản hơn stake.

*Cách chúng tôi đo: năng lượng trên mỗi TRX và các giới hạn của mạng đọc từ chuỗi ngày 24/12/2026. Kích thước giao dịch là trung vị của 17.047 lệnh ủy quyền trong các block từ ngày 22 đến 24/12. Các quy tắc lấy từ tài liệu của TRON về ủy quyền.*
