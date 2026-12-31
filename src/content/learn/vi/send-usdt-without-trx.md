---
title: "Cách gửi USDT khi không có TRX: ba cách, và chi phí của từng cách"
description: "Có USDT trên TRON nhưng không có TRX? Với năng lượng từ ví khác, nó gửi đi với 0 TRX; GasFree lấy 1,5 USDT. Chi phí từng cách, đo on-chain."
updated: 2026-12-14
tags: ["fees", "energy"]
section: send
order: 3
figure:
  title: "USDT và 0 TRX, tháng 12/2026"
  lines:
    - { l: "không năng lượng, không TRX", r: "không gửi được", tone: "bad" }
    - { l: "+ năng lượng từ ví khác", r: "gửi được, 0 TRX", tone: "ok" }
    - { l: "băng thông của ví: 600 miễn phí/ngày", r: "một lần chuyển", tone: "ok" }
    - { l: "GasFree: phí bằng USDT", r: "1,5 USDT, lần đầu 3" }
    - { l: "mua qua troniti, cho mọi địa chỉ", r: "2,49 TRX", tone: "accent" }
---

*Cần ngay? Đặt năng lượng cho địa chỉ của bạn trên [Mua năng lượng TRON](/vi/buy-tron-energy/) và
thanh toán từ bất kỳ ví nào có TRX: 2,49 TRX đủ cho một lần chuyển đến địa chỉ có USDT. Sau đó ví
của bạn gửi đi với 0 TRX.*

Bạn có USDT trên TRON, không có TRX, và ví không chịu gửi. Đó không phải lỗi. Một lần chuyển USDT là
một lệnh gọi hợp đồng thông minh, và lệnh gọi đó tốn hai loại tài nguyên mạng: **năng lượng** để
chạy hợp đồng và **băng thông** cho số byte của giao dịch. Ví không có cả hai thì trả bằng cách đốt
TRX — và ví không có TRX thì không có gì để đốt.

Tuy vậy, bản thân lần chuyển không cần TRX. Nó cần tài nguyên. Dưới đây là ba cách đưa USDT ra khỏi
một ví không có TRX, chi phí hôm nay của từng cách, và một điều cần kiểm tra trước tiên.

## Câu trả lời ngắn

| | ví của bạn cần | một lần chuyển tốn | cho USDT đã có trên ví? |
| --- | --- | --- | --- |
| năng lượng gửi từ ví khác | đã được kích hoạt | **2,49 TRX**, bất kỳ ví nào trả | có |
| GasFree: phí bằng USDT | không cần gì | **1,5 USDT**, lần đầu 3 | không |
| một ít TRX, rồi thuê năng lượng | khoảng 3 TRX | 2,5 TRX + 0,35 cho băng thông | có |
| không có năng lượng: đốt TRX | 6,43 TRX trở lên | 6,43 TRX, + 0,35 cho băng thông | có |

Giá tính cho lần chuyển đến địa chỉ có USDT. Lần chuyển đến địa chỉ chưa có USDT cần gấp đôi năng
lượng: 5 TRX ở troniti, 13,03 TRX nếu đốt. GasFree tính cùng 1,5 USDT trong cả hai trường hợp.

## Trước tiên: địa chỉ đã được kích hoạt chưa?

Một địa chỉ TRON chỉ tồn tại on-chain khi nó đã nhận TRX (hoặc một token gốc khác của TRON). Nhận
USDT thì không tính: số dư USDT là một mục bên trong hợp đồng USDT, không nằm trên tài khoản của
bạn. Trong mẫu của chúng tôi, **42 trên 291 lần chuyển** trả USDT vào một số dư trống đã đi đến
những địa chỉ vẫn chưa được kích hoạt sau khi tiền đến — một trong số đó vừa nhận 150.000 USDT.

Một địa chỉ chưa được kích hoạt không gửi được gì, không có băng thông miễn phí, và thậm chí không
nhận được năng lượng: TRON từ chối ủy quyền tài nguyên cho một tài khoản không tồn tại. (Một số nhà
cung cấp năng lượng kích hoạt địa chỉ trước rồi cộng chi phí vào đơn hàng của bạn.)

Nếu địa chỉ chưa từng nhận TRX, nó chưa được kích hoạt. Cách khắc phục là một lần chuyển TRX đến nó,
với số lượng bất kỳ. Việc tạo tài khoản khiến **người gửi** tốn thêm 1,1 TRX ngoài số tiền chuyển: 1
TRX để tạo tài khoản và 0,1 TRX cho băng thông, hoặc chỉ 1 TRX nếu người gửi có băng thông stake.
Trong 97 lần chuyển như vậy mà chúng tôi thấy trong cùng các block, 76 lần trả 1,1 TRX và 20 lần trả
1 TRX.

## Cách 1: năng lượng từ ví khác — ví của bạn tiêu 0 TRX

Năng lượng không nhất thiết phải đến từ stake hay khoản thanh toán của chính bạn. Bất kỳ ai cũng có
thể ủy quyền nó cho bất kỳ địa chỉ đã kích hoạt nào; nhà cung cấp năng lượng làm đúng việc đó khi
bạn thuê. Khi năng lượng đã nằm trên ví, lệnh gọi hợp đồng USDT không tốn TRX nào, và 345 byte băng
thông của giao dịch được lấy từ 600 băng thông miễn phí mà mỗi tài khoản đã kích hoạt nhận được mỗi
ngày. Không có gì bị đốt, nên số dư bằng 0 không chặn được gì.

Các ví làm điều này mỗi ngày. Trong 12 block ngày 14/12/2026, có 688 lần chuyển USDT không đốt chút
TRX nào, và **252 lần trong số đó** đến từ những ví có dưới 1 TRX khi chúng tôi xem vài phút sau;
bốn lần từ ví có đúng 0 ([một trong số
đó](https://tronscan.org/#/transaction/b1c4c0924158e2078bc11bc2fbead576eb5ba901e29c00b16a48384bcd5bb5b9):
gửi 500 USDT, tiêu 0 TRX). Khi chúng tôi kiểm tra, chỉ một trong 229 ví đứng sau 252 lần chuyển đó
có năng lượng stake của riêng mình, trị giá 1 TRX: số còn lại chạy bằng năng lượng mà người khác đã
ủy quyền cho chúng.

Cách làm với troniti:

1. Mở [Mua năng lượng TRON](/vi/buy-tron-energy/), chọn số lần chuyển và tiếp tục trong ứng dụng.
   Đăng nhập bằng TronLink — một chữ ký, không phải giao dịch, nên không tốn gì. Bạn có thể đăng
   nhập bằng chính ví không có TRX.
2. Người nhận là ví của bạn. Đặt 65.000 năng lượng (2,49 TRX) cho lần chuyển đến địa chỉ có USDT,
   hoặc 131.000 (5 TRX) cho lần chuyển đến địa chỉ chưa có.
3. Ứng dụng hiển thị một số TRX chính xác và địa chỉ để thanh toán. Hãy thanh toán trong vòng 15
   phút từ **bất kỳ ví nào có TRX**: một ví khác của bạn, hoặc ví của một người bạn.
4. Năng lượng về ví của bạn trong khoảng 15 giây và dùng được một giờ. Hãy gửi USDT.

[Thuê năng lượng TRON](/vi/rent-tron-energy/) không dùng được ở đây: nó ủy quyền năng lượng cho
chính ví thanh toán, nên phù hợp với ví có khoảng 3 TRX của riêng mình (cách 3 bên dưới).

Ba điều vẫn có thể chặn lần chuyển:

- **Quá ít năng lượng.** Không có TRX để đốt, lần chuyển thiếu năng lượng sẽ thất bại, và số năng
  lượng nó đã dùng thì mất ([cái giá của điều đó](/vi/learn/tron-out-of-energy-error/)). Hãy kiểm
  tra người nhận trước: có USDT, 65.000 là đủ; không có USDT, hãy đặt 131.000.
- **Băng thông đã dùng hết.** 600 miễn phí mỗi ngày đủ cho một lần chuyển USDT (345). Nó hồi lại dần
  trong 24 giờ, nên lần chuyển thứ hai từ ví không có TRX chỉ đi được khoảng sáu giờ sau lần đầu.
  Trước đó, mạng từ chối nó trước khi lên chuỗi: không mất gì, nhưng cũng không gửi được gì.
- **Ví đa chữ ký, hoặc có memo.** Cả hai đều thêm một khoản phí 1 TRX mà năng lượng không bù được,
  nên không có TRX thì lần chuyển như vậy không đi được.

## Cách 2: GasFree — phí được trừ vào USDT của bạn

[GasFree](/vi/learn/gasfree-tronlink-fee/) là dịch vụ không cần gas của chính TRON dành cho USDT. Bạn ký lần chuyển trong ví; một
relayer gửi nó đi và trả năng lượng cùng băng thông; phí được thu bằng USDT. TronLink hỗ trợ nó, và
một số ví khác cũng vậy.

Chúng tôi đã đọc 400 lần chuyển GasFree gần nhất ngày 14/12/2026: 400 lần trong chưa đầy tám phút,
tất cả do cùng một relayer gửi.

- **Lần nào cũng trả 1,5 USDT.** Lần chuyển GasFree đầu tiên của một ví trả **3 USDT**, vì nó còn
  thiết lập địa chỉ GasFree của ví on-chain.
- **Phí cố định.** 5 USDT hay 1.853.793 USDT: cùng 1,5. Nó không tăng gấp đôi khi người nhận chưa có
  USDT, như năng lượng.
- **Hoàn toàn không cần TRX**, trên bất kỳ ví nào của bạn.

Điểm vướng là USDT phải nằm ở đâu. GasFree chi tiêu từ **địa chỉ GasFree** của bạn: một địa chỉ
riêng mà ví thiết lập cho bạn, một hợp đồng nhỏ chỉ chuyển tiền khi có chữ ký của bạn. Trong cả 400
lần chuyển, USDT đều rời đi từ một hợp đồng như vậy, không bao giờ từ một ví thông thường. USDT trên
địa chỉ thông thường của bạn phải được chuyển sang đó trước — và lần chuyển đó là một lần chuyển
USDT bình thường, cần năng lượng hoặc TRX. Vì vậy GasFree là cách nhận và gửi USDT từ nay về sau,
không phải cách giải phóng USDT đang kẹt trên một ví không có TRX.

So sánh giá: với TRX ở mức $0,279 (14/12), 1,5 USDT khoảng 5,4 TRX. Như vậy ít hơn một chút so với
đốt cho lần chuyển đến người có USDT (6,43 TRX) và khoảng gấp đôi năng lượng ở troniti (2,49 TRX),
nhưng gần bằng năng lượng cho lần chuyển đến địa chỉ chưa có USDT (5 TRX), vốn sẽ đốt 13,03.

## Cách 3: đưa một ít TRX vào ví

Cách khắc phục đơn giản nhất: nhờ người đã gửi USDT cho bạn thêm một ít TRX, hoặc rút TRX về địa chỉ
đó từ sàn giao dịch. Nếu địa chỉ chưa được kích hoạt, việc này cũng kích hoạt nó, do người gửi chịu
phí.

Nên xin bao nhiêu:

- **Khoảng 3 TRX** để thuê năng lượng cho một lần chuyển. Gửi 2,5 TRX từ ví đó trên [Thuê năng lượng
  TRON](/vi/rent-tron-energy/), và 65.500 năng lượng sẽ về ví. Giữ phần còn lại: việc thanh toán
  năng lượng dùng khoảng 270 trong 600 băng thông miễn phí, nên bản thân lần chuyển USDT sẽ đốt 0,35
  TRX cho 345 của nó. Cho địa chỉ chưa có USDT, gửi 5 TRX để nhận 131.000 năng lượng.
- **6,43 TRX** để gửi mà không có chút năng lượng nào (13,03 cho địa chỉ chưa có USDT), cộng 0,35
  nếu ví đã gửi gì đó hôm nay.

## Một cái bẫy cần biết

Người lạ trong các nhóm chat đôi khi chia sẻ cụm từ khôi phục của một ví có hàng nghìn USDT mà không
có TRX, nhờ giúp chuyển số tiền đó đi. Đó là mồi nhử. [Quyền](/vi/learn/verify-tron-permission/) của
ví được thiết lập sao cho chỉ khóa của kẻ lừa đảo mới chuyển được tiền: bạn gửi TRX để trả phí, USDT
không nhúc nhích, và một bot quét sạch TRX của bạn trong vài giây. Không ai cần cụm từ khôi phục,
một lệnh phê duyệt hay một "phí mở khóa" để đưa năng lượng vào ví. Năng lượng chỉ cần địa chỉ công
khai.

## Danh sách kiểm tra trước khi gửi

- Địa chỉ đã từng nhận TRX chưa? Nếu chưa, ai đó phải gửi cho nó một ít trước.
- Người nhận hiện có USDT không? Nếu có, 65.000 năng lượng; nếu không, hoặc bạn không rõ, 131.000.
- Ví đã gửi gì trong sáu giờ qua chưa? Không có TRX, nó cần băng thông miễn phí.
- Năng lượng đã về chưa? Hãy xem năng lượng của ví trên [Tronscan](https://tronscan.org) hoặc trong
  ứng dụng ví trước khi bấm gửi.
- Gửi trong vòng một giờ năng lượng còn hiệu lực.

*Cách chúng tôi đo: GasFree — 400 lệnh gọi gần nhất đến hợp đồng điều khiển GasFree ngày 14/12/2026,
14:52–15:00 UTC, đọc kèm biên lai và nhật ký chuyển USDT từ một full node của TronGrid; phí là số
mỗi lệnh gọi đã trả vào địa chỉ thu phí của relayer. Người gửi và người nhận — mọi lần chuyển USDT
và TRX trong 12 block liên tiếp cùng buổi chiều, với tài khoản (số dư, kích hoạt, stake) được đọc
vài phút sau. Phí kích hoạt, phí memo và phí đa chữ ký là các tham số hiện hành của chuỗi.*
