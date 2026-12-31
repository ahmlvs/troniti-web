---
title: "So sánh các thị trường năng lượng TRON: người bán thực sự nhận được bao nhiêu"
description: "TronSave, TronEnergize và TEM báo giá gộp — người bán thực nhận 70–75%. Tỷ lệ đã đo, phí cố định, cỡ khớp tối thiểu, và cách tiền thanh toán thực sự về ví."
updated: 2026-12-01
tags: ["markets", "energy"]
order: 4
figure:
  title: "người bán thực sự giữ được bao nhiêu"
  lines:
    - { l: "TronEnergize", r: "~75% giá trên sổ lệnh" }
    - { l: "TronSave", r: "~75% − 0,3 TRX mỗi lệnh" }
    - { l: "TEM", r: "~70% giá trên sổ lệnh" }
    - { l: "sổ lệnh", r: "báo giá gộp ✗", tone: "bad" }
    - { l: "ví của bạn", r: "nhận giá ròng ✓", tone: "ok" }
---

Sổ lệnh của thị trường năng lượng hiển thị một con số. Ví của bạn nhận một con số khác. Khoảng chênh
là phần của sàn — và không sàn nào in nó bên cạnh giá. (Cho thuê, cho mượn năng lượng — các sàn dùng
cả hai từ; cơ chế và phần bị cắt là như nhau.)

Các tỷ lệ dưới đây không phải phỏng đoán hay khảo cổ điều khoản dịch vụ: chúng được đo trên chính
các lệnh khớp thật của chúng tôi cho đến giữa năm 2026, và được đo lại liên tục, vì mỗi ngày chúng
tôi định giá dựa trên chúng. (Trang này là phía người bán. Người mua trả bao nhiêu cho năng lượng
của một lần chuyển ở mọi nhà cung cấp, kiểm tra mỗi giờ, có trên [Giá năng lượng TRON hôm
nay](/vi/tron-energy-price/).)

## Con số không ai in ra

Khi người mua trả, chẳng hạn, 45 SUN cho mỗi đơn vị năng lượng mỗi ngày, người bán không nhận 45
SUN. Sàn giữ lại một phần của mỗi giao dịch — theo phép đo của chúng tôi, **25–30% tùy sàn** — và
một số sàn còn thu thêm một khoản phí cố định cho mỗi lệnh khớp.

Điều đó có nghĩa là hai điều cần thấm:

- **Giá trên sổ lệnh thổi phồng thu nhập của bạn từ một phần tư trở lên.** Mọi ước tính lợi suất dựa
  trên giá sổ lệnh đều là hư cấu cho đến khi được nhân với tỷ lệ của người bán.
- **Xếp hạng các sàn theo giá sổ lệnh là sai lầm.** Giá gộp cao hơn ở một sàn 70% có thể trả ít hơn
  giá gộp thấp hơn ở một sàn 75%. Con số duy nhất quan trọng là giá ròng.

## Ba thị trường, đã đo

| sàn | người bán giữ | phí cố định | mức sàn thực tế |
| --- | --- | --- | --- |
| TronEnergize | ~75% | — | nhận lệnh nhỏ |
| TronSave | ~75% | ~0,3 TRX/lệnh | ~100 nghìn năng lượng/lệnh |
| TEM | ~70% | — | ~50 nghìn năng lượng/lệnh |

Vài lưu ý không vừa trong bảng:

- **Phí cố định của TronSave quan trọng ở đầu nhỏ.** 0,3 TRX là không đáng kể với một lệnh lớn và là
  một nhát cắn thật với một lệnh rất nhỏ — lệnh nhỏ ở đó có thể thu ròng ít hơn tỷ lệ cho thấy.
- **Mức sàn quyết định ai được chơi ở đâu.** Với một khoản stake nhỏ, mức tối thiểu ~100 nghìn năng
  lượng mỗi lệnh của TronSave có thể đơn giản là ngoài tầm, và ~50 nghìn của TEM cũng vậy — còn lại
  TronEnergize là sàn nhận những lệnh nhỏ mà các sàn khác không nhận.
- **Cách truy cập khác nhau.** TronEnergize và TEM là sổ lệnh công khai; TronSave dùng mô hình API
  key cho người bán. Không sàn nào giữ TRX của bạn — dù thế nào, lệnh khớp cũng là các lần ủy quyền
  on-chain.

## Tiền thanh toán thực sự về như thế nào

Các khoản thanh toán về dưới dạng những lần chuyển TRX thông thường từ ví thanh toán của sàn, thường
ngay sau khi lần ủy quyền được xác nhận. Hai thói quen giúp việc này minh bạch:

- **Chờ đợi một chút sai lệch, kiểm tra trong ngưỡng cho phép.** Các sàn tính lại lượng năng lượng
  được ghi nhận theo tỷ lệ quy đổi của riêng họ, nên khoản thanh toán có thể chênh với ước tính của
  bạn một phần nhỏ của một phần trăm. Chúng tôi đối chiếu mọi khoản thanh toán on-chain với giá trị
  ròng dự kiến và gắn cờ mọi chênh lệch vượt quá ~0,1%.
- **Đừng tin phản hồi đăng ký, hãy tin chuỗi.** Phản hồi API của sàn là một lời khẳng định; lần ủy
  quyền xuất hiện on-chain và khoản chuyển về ví mới là sự thật. Chu kỳ của chúng tôi xác nhận cả
  hai trước khi ghi nhận bất kỳ khoản thu nhập nào.

## Điều này thay đổi chiến lược thế nào

Định giá theo giá ròng thay đổi bức tranh theo những cách mà việc nhìn sổ lệnh không bao giờ cho
thấy. Một sàn có giá tiêu đề tốt nhất có thể là sàn trả kém nhất sau khi cắt phần của mình; một sàn
"kém hơn" có thể thắng ở lệnh nhỏ vì không thu phí cố định; và khi giá dao động, chênh lệch giữa giá
*ròng* của các sàn là thứ quyết định lần ủy quyền tiếp theo sẽ đi đâu.

Làm việc này bằng tay nghĩa là theo dõi ba sổ lệnh, ba mô hình phí và ba mức sàn, mỗi ngày. Việc so
sánh đó là một phần lớn những gì [cỗ máy](/vi/tron-staking/#engine) tự động hóa — mọi lệnh khớp đều
được định giá ròng sau phần của sàn trước khi đặt.

Mới làm quen với bản thân cơ chế? Hãy bắt đầu từ [cách cho thuê năng lượng TRON hoạt
động](/vi/learn/how-tron-energy-rental-works/) — còn danh sách trung thực những gì có thể và không
thể sai nằm ở [Cho thuê năng lượng TRON có an toàn
không?](/vi/learn/is-renting-out-tron-energy-safe/)

*Các tỷ lệ và mức sàn là phép đo của chúng tôi, giữa năm 2026, trên các lệnh khớp thật. Các sàn có
thể thay đổi điều khoản — khi đó, trang này được cập nhật, không phải bào chữa.*
