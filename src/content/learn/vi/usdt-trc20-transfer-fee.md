---
title: "Phí chuyển USDT TRC20: bạn trả bao nhiêu, và cách trả ít hơn"
description: "Một lần chuyển USDT trên TRON đốt 6,43 TRX (13,03 nếu người nhận chưa có USDT) cộng 0,345 cho băng thông. Đo trên 14.408 lần chuyển; bốn cách trả ít hơn."
updated: 2026-12-10
tags: ["fees", "energy"]
section: send
order: 1
figure:
  title: "một lần chuyển USDT, tháng 12/2026"
  lines:
    - { l: "người nhận có USDT", r: "64.285 năng lượng" }
    - { l: "người nhận chưa có USDT", r: "130.285 năng lượng" }
    - { l: "không có năng lượng: bị đốt", r: "6,43 / 13,03 TRX", tone: "bad" }
    - { l: "+ băng thông, nếu hết 600 miễn phí", r: "0,345 TRX", tone: "bad" }
    - { l: "năng lượng thuê, tuần này", r: "~1–2 TRX", tone: "ok" }
    - { l: "thuê qua troniti, không đăng ký", r: "2,5 TRX", tone: "accent" }
---

*Số liệu hôm nay nằm trên [trang giá năng lượng TRON](/vi/tron-energy-price/), cập nhật mỗi giờ. Bài
viết này giải thích chúng đến từ đâu.*

Trên TRON không có “phí USDT” cố định. Một lần chuyển là một lệnh gọi đến hợp đồng thông minh USDT,
và lệnh gọi đó tốn [hai loại tài nguyên mạng](/vi/learn/tron-energy-vs-bandwidth/): **năng lượng** để chạy hợp đồng và **băng thông** cho
số byte của giao dịch. Nếu ví của bạn có sẵn chúng, lần chuyển không tốn TRX nào. Nếu không, mạng sẽ
đốt TRX từ ví của bạn để bù phần còn thiếu.

Vì vậy, phí thực chất là câu hỏi bạn bù hai tài nguyên đó bằng cách nào. Dưới đây là chi phí của
từng lựa chọn, đo on-chain.

## Câu trả lời ngắn

| | năng lượng cần | bị đốt khi không có năng lượng | với năng lượng thuê |
| --- | --- | --- | --- |
| đến địa chỉ có USDT | 64.285 | **6,43 TRX** | ~1–2 TRX ở các nhà cung cấp rẻ nhất |
| đến địa chỉ chưa có USDT | 130.285 | **13,03 TRX** | khoảng gấp đôi |
| băng thông, mỗi lần chuyển | 345 | 0,345 TRX, nếu đã dùng hết 600 miễn phí trong ngày | — |

Giá đốt do cơ chế quản trị của TRON quy định: 100 SUN (0,0001 TRX) cho mỗi đơn vị năng lượng kể từ
ngày 29/8/2025, và 0,001 TRX cho mỗi byte băng thông. Nhân ra, bạn được 6,43 và 13,03 TRX mà các ví
hiển thị là phí.

## Vì sao cùng một lần chuyển có thể tốn gấp đôi

Mỗi lần chuyển USDT đến địa chỉ đã có USDT cần đúng **64.285** năng lượng. Lần chuyển đến địa chỉ có
số dư USDT bằng 0 cần **130.285**: hợp đồng phải tạo một mục số dư mới cho địa chỉ đó, và ghi dữ
liệu mới tốn hơn cập nhật dữ liệu có sẵn.

Điểm mà hầu hết các bài giải thích hiểu sai: vấn đề không nằm ở địa chỉ *mới*. Điều quan trọng là số
dư **tại thời điểm chuyển**. Chúng tôi đã kiểm tra người nhận của 20 lần chuyển 130.285 năng lượng
chọn ngẫu nhiên: **12 người trong số đó từng nhận USDT trước đây.** Số dư của họ chỉ đơn giản là đã
bị rút hết — một ví chuyển hết ra ngoài, một sàn gom tiền từ địa chỉ nạp. Mỗi lần như vậy, người gửi
lại phải trả giá gấp đôi.

Trong mẫu của chúng tôi, **24% tổng số lần chuyển USDT** đi đến địa chỉ có số dư bằng 0. Nếu bạn trả
tiền cho người khác hoặc nạp vào sàn, hãy tính theo 130.285 trừ khi bạn biết chắc người nhận đang
giữ USDT — bạn có thể kiểm tra số dư của họ trên [Tronscan](https://tronscan.org).

## Băng thông: 0,345 TRX còn lại

Mỗi lần chuyển USDT khoảng 345 byte, nên cần 345 băng thông. Mỗi tài khoản TRON nhận 600 băng thông
miễn phí mỗi ngày — đủ cho **một** lần chuyển. Lần chuyển thứ hai trong cùng ngày không dùng được
255 còn lại: mạng sẽ đốt trọn 0,345 TRX thay vào đó.

Băng thông hồi lại trong 24 giờ, và TRX đã stake có thể bổ sung thêm. Trong mẫu của chúng tôi, **41%
số lần chuyển USDT** đã trả khoản đốt băng thông 0,345 TRX.

Thêm hai chi tiết. Lần chuyển được ký bởi nhiều hơn một khóa (ví đa chữ ký) hoặc kèm ghi chú (memo)
phải trả **thêm 1 TRX**, bất kể năng lượng: 1,1% số lần chuyển trong mẫu của chúng tôi như vậy. Và
việc trả tiền mua năng lượng cũng dùng băng thông. Một giao dịch thanh toán TRX chiếm khoảng 265
trong 600 băng thông miễn phí của bạn, nên nếu bạn thuê năng lượng và chuyển USDT từ cùng một ví
trong cùng một ngày, hãy dự tính bản thân lần chuyển sẽ đốt 0,345 TRX cho băng thông.

## Ai thực sự bị đốt

Chúng tôi đã đọc mọi lần chuyển USDT trong 200 block rải đều từ ngày 8 đến 10/12/2026: **14.408 lần
chuyển**.

- **8,6%** không có chút năng lượng nào và bị đốt trọn giá: 6,43 hoặc 13,03 TRX.
- **9,9%** bị đốt ít nhất một phần TRX cho năng lượng; mức đốt trung vị là 6,43 TRX.
- Phần còn lại — khoảng chín trên mười — được trả hoàn toàn bằng năng lượng stake hoặc thuê.

Cứ mười một lần chuyển thì có một lần như vậy, và con số đó cộng dồn lại. Theo tỷ lệ trong mẫu của
chúng tôi, người gửi đốt khoảng **1,6 triệu TRX mỗi ngày** cho những lần chuyển USDT lẽ ra có thể bù
bằng năng lượng.

## Bốn cách trả ít hơn

**1. Thuê năng lượng cho lần chuyển.** Các nhà cung cấp năng lượng ủy quyền năng lượng đến địa chỉ
của bạn trong thời gian ngắn — thường là một giờ — với giá chỉ bằng một phần nhỏ chi phí đốt. Tuần
này, 65.000 năng lượng rẻ nhất trong một giờ có giá từ 0,98 đến 2,08 TRX, thường khoảng 1,4 TRX; mức
giữa thị trường khoảng 2,1. [Trang giá](/vi/tron-energy-price/) hiển thị giá của từng nhà cung cấp,
kiểm tra mỗi giờ. Phần lớn nhà cung cấp yêu cầu tài khoản hoặc tiền đặt cọc.

Trên trang [Thuê năng lượng TRON](/vi/rent-tron-energy/), bạn gửi 2,5 TRX từ bất kỳ ví nào và 65.500
năng lượng sẽ về ví đó trong khoảng 15 giây — không cần đăng ký. 5 TRX được 131.000, đủ cho một lần
chuyển đến địa chỉ chưa có USDT. Để gửi năng lượng đến địa chỉ khác, hoặc một lượng chính xác, hãy
dùng [máy tính năng lượng](/vi/buy-tron-energy/).

**2. Stake TRX để có năng lượng.** Với [Stake 2.0](/vi/learn/tron-stake-2-0-explained/), hiện mỗi
TRX đã stake cho khoảng 9,8 năng lượng mỗi ngày. Một lần chuyển mỗi ngày đến người có USDT cần
khoảng 6.600 TRX stake; đến địa chỉ trống, khoảng 13.400. Cách này đáng giá khi khối lượng đều và
lớn — và khoản stake còn tiếp tục [nhận phần thưởng bỏ phiếu](/vi/tron-staking/) bên cạnh đó.

**3. Trả phí bằng USDT.** Một số ví hỗ trợ GasFree, thu phí bằng USDT thay vì TRX: 1,5 USDT mỗi lần
chuyển, và 3 cho lần đầu tiên của một ví, trong toàn bộ 400 lần chuyển GasFree mà chúng tôi đọc ngày
14/12. Bạn hoàn toàn không cần TRX, nhưng USDT phải nằm trên địa chỉ GasFree riêng của ví ([cách
hoạt động, và điểm vướng](/vi/learn/send-usdt-without-trx/)). Với giá hôm nay, cách này rẻ hơn đốt
nhưng đắt hơn thuê năng lượng.

**4. Chuyển ít lần hơn, mỗi lần nhiều hơn.** Phí không phụ thuộc vào số tiền: 10 USDT và 100.000
USDT tốn cùng lượng năng lượng. Gộp các khoản chi trả giúp giảm phí trên mỗi đô la được chuyển.

## Đừng mắc sai lầm đắt giá

Một lần chuyển thiếu năng lượng không chỉ tốn hơn. Nếu ví không đủ TRX để đốt bù phần thiếu, lần
chuyển **thất bại, và mọi thứ nó đã dùng vẫn bị tiêu mất**. Con đường phổ biến nhất dẫn đến đó: thuê
65.000 năng lượng, rồi chuyển đến địa chỉ chưa có USDT. Chúng tôi đã xem các lần chuyển thất bại
thực tế tốn bao nhiêu trong bài [OUT_OF_ENERGY trên TRON](/vi/learn/tron-out-of-energy-error/).

## Danh sách kiểm tra trước khi chuyển

- Người nhận hiện có USDT không? Nếu không, hoặc bạn không biết, hãy tính theo 130.285 năng lượng.
- Ví gửi có năng lượng không — của chính bạn, hoặc thuê trong một giờ qua?
- Đây có phải lần chuyển đầu tiên hôm nay từ ví đó không? Nếu không, hãy để sẵn 0,345 TRX cho băng
  thông.
- Không có năng lượng và cũng không có kế hoạch? Hãy giữ ít nhất 6,43 TRX (13,03 cho địa chỉ trống)
  cộng 0,35 cho băng thông — và thêm 1 TRX cho ví đa chữ ký hoặc memo — nếu không lần chuyển có thể
  thất bại.

*Cách chúng tôi đo: mọi lệnh gọi `transfer` đến hợp đồng USDT trong 200 block mainnet, cứ 300 block
lấy một, từ ngày 8 đến 10/12/2026, đọc kèm biên lai từ một full node của TronGrid. Năng lượng mỗi
lần chuyển, khoản đốt và băng thông lấy trực tiếp từ biên lai. Giá đốt là tham số hiện hành của
chuỗi.*
