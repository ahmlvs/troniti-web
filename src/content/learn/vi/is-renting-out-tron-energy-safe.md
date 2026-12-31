---
title: "Cho thuê năng lượng TRON có an toàn không?"
description: "Thứ gì thực sự rời khỏi ví của bạn (không gì cả), một lần ủy quyền làm được và không làm được gì, giới hạn 30 ngày, và cách thẩm định bất kỳ bên vận hành nào."
updated: 2026-08-01
tags: ["safety", "energy"]
order: 6
figure:
  title: "bản đồ rủi ro"
  lines:
    - { l: "vốn gốc TRX của bạn", r: "không bao giờ dịch chuyển ✓", tone: "ok" }
    - { l: "năng lượng đã ủy quyền", r: "bận ≤ 30 ngày" }
    - { l: "bên vận hành tồi, tệ nhất", r: "lợi suất bị chậm ✗", tone: "bad" }
    - { l: "bên vận hành biến mất", r: "ủy quyền tự hết hạn ✓", tone: "ok" }
    - { l: "nguyên tắc", r: "không bao giờ gửi TRX cho ai", tone: "accent" }
---

"Cho thuê" nghe như cho ai đó mượn tiền của bạn. Không phải vậy — và sự khác biệt đó gần như là toàn
bộ câu trả lời. Hãy lần lượt đi qua từng bề mặt rủi ro thực sự, cùng giới hạn của chúng.

## Thứ gì thực sự rời khỏi ví của bạn

Không gì cả. Cho thuê năng lượng là một lần ủy quyền on-chain (`DelegateResource`): nó trao **quyền
sử dụng** năng lượng của bạn cho một địa chỉ khác trong một thời hạn cố định. TRX của bạn vẫn được
stake, nằm trong ví của bạn, vẫn bỏ phiếu, vẫn là của bạn.

Người thuê không thể chuyển TRX của bạn, không thể kéo dài khóa, không thể chuyển năng lượng cho
người khác, và không thể chạm vào bất cứ thứ gì khác trong tài khoản của bạn. Khi hết hạn, lần ủy
quyền tự kết thúc — không bên nào cần làm gì.

## Rủi ro 1: tài nguyên của bạn bận một thời gian

Một lần ủy quyền khóa phần stake đó cho đến khi hết hạn. Giao thức giới hạn mọi khóa ở **30 ngày**;
trên thực tế, các giao dịch trên sàn ngắn hơn nhiều. Trong thời gian được ủy quyền, phần đó không
thể rút stake và năng lượng của nó không phải để bạn tiêu.

Hãy để ý đây là gì: không phải rủi ro mất mát — mà chính là dịch vụ bạn đang được trả tiền. Nó chỉ
quan trọng khi tính toán thanh khoản: nếu bạn có thể cần rút ra nhanh, hãy nhớ thứ tự là thời hạn ủy
quyền trước, rồi đến [thời gian chờ rút stake 14 ngày của chính
TRON](/vi/learn/tron-stake-2-0-explained/).

## Rủi ro 2: kinh tế, không phải lưu ký

Bạn có thể cho thuê năng lượng với giá tệ. Sổ lệnh hiển thị giá **gộp** — các sàn giữ một phần của
mỗi giao dịch, thường 25–30% — và giá dao động theo cung và cầu. Cho thuê quá rẻ, hoặc đọc giá gộp
thành giá ròng, sẽ lặng lẽ bào mòn lợi suất. ([Thị trường và phép tính thực sự hoạt động thế
nào.](/vi/learn/how-tron-energy-rental-works/))

Không điều nào trong số này chạm đến vốn gốc của bạn. Nó chỉ làm thay đổi con số lợi suất, ngoài ra
không gì khác.

## Rủi ro 3: bên vận hành thay bạn

Tự cho thuê bằng tay vốn an toàn từ thiết kế — nhưng đó là việc hằng ngày, nên nhiều người nắm giữ
giao nó cho một bên vận hành. Ở thời điểm đó, toàn bộ câu hỏi trở thành: **chính xác thì bạn đã ký
cái gì?**

Một quyền vận hành an toàn cho phép đúng năm thao tác — stake, bỏ phiếu, nhận thưởng, ủy quyền, thu
hồi — và không gì khác. Không `Transfer`. Không `UnfreezeBalanceV2`. Không
`AccountPermissionUpdate`. Nó kiểm tra được on-chain và có thể thu hồi bằng chính khóa của bạn vào
bất kỳ giây nào. ([Đây là quyền của chúng tôi, một ví dụ đang hoạt động.](/vi/tron-staking/#trust))

Với một quyền được cấp theo dạng đó, các trường hợp xấu nhất rất hẹp:

- **Bên vận hành bị hack** — kẻ tấn công vẫn không thể chuyển tiền; tối đa họ có thể làm là trì hoãn
  một phần lợi suất tài nguyên của bạn, trong giới hạn 30 ngày.
- **Bên vận hành biến mất** — các ủy quyền tự hết hạn, và khoản stake của bạn quay về nhận phần
  thưởng bỏ phiếu thông thường cho đến khi bạn thu hồi quyền hoặc tự tiếp quản.

Ngược lại, các dấu hiệu đáng ngờ: bất kỳ dịch vụ nào đòi quyền rút tiền hay rút stake, muốn "giữ"
TRX của bạn, hoặc hỏi cụm từ khôi phục. Hãy rời đi — không điều nào trong số đó cần thiết để vận
hành một khoản stake.

## Rủi ro 4: những gì không gì bảo vệ được bạn

Phần trung thực. Cho thuê năng lượng không phòng hộ được giá TRX — dù thế nào vốn của bạn vẫn là
TRX. Và giá cho thuê là một thị trường: nếu tổng năng lượng được stake tăng nhanh hơn lưu lượng
USDT, giá sẽ trôi xuống. Đó là biến động lợi suất, không phải lỗ hổng an toàn.

Một quy tắc an toàn thật sự, vì lừa đảo rất thích ngách này: **cho thuê năng lượng không bao giờ đòi
hỏi gửi TRX cho bất kỳ ai.** Mọi "phí kích hoạt", "khoản thanh toán mở khóa" hay "tiền gửi để bắt
đầu kiếm tiền" đều là trộm cắp được thêm vài bước.

## Năm câu hỏi để hỏi bất kỳ dịch vụ nào

1. Nó có chuyển được tiền của tôi không? — phải là *không, và chứng minh được*.
2. Nó có rút stake vốn gốc của tôi được không? — *không*.
3. Nó có thay đổi được quyền của tài khoản tôi không? — *không*.
4. Tôi có tự kiểm chứng được tất cả những điều đó on-chain không? — *có*.
5. Điều gì xảy ra nếu dịch vụ biến mất ngày mai? — *các ủy quyền hết hạn, khoản stake quay về bỏ
   phiếu thông thường, không gì bị mắc kẹt*.

Nếu một dịch vụ không trả lời được cả năm câu trên một màn hình, thì đó chính là câu trả lời. Đừng
tin — hãy kiểm chứng.
