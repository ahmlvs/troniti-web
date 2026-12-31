---
title: "Cách kiểm tra một quyền TRON có thể làm gì"
description: "Trước khi cấp active permission cho ai, hãy đọc chính quyền đó: khóa, ngưỡng, danh sách thao tác — cần kiểm tra gì trên tronscan, và các dấu hiệu đáng ngờ."
updated: 2026-08-04
tags: ["security", "basics"]
order: 7
figure:
  title: "đọc quyền được cấp, không phải lời hứa"
  lines:
    - { l: "stake, bỏ phiếu, nhận thưởng", r: "cần ✓", tone: "ok" }
    - { l: "ủy quyền, thu hồi", r: "cần ✓", tone: "ok" }
    - { l: "Transfer / Unfreeze", r: "không bao giờ ✗", tone: "bad" }
    - { l: "AccountPermissionUpdate", r: "không bao giờ ✗", tone: "bad" }
    - { l: "bất cứ thứ gì thừa", r: "hãy rời đi", tone: "accent" }
---

Mọi dịch vụ vận hành ví TRON của bạn — kể cả troniti — đều làm việc thông qua một **active
permission** (quyền hoạt động): một quyền được cấp on-chain cho phép một khóa cụ thể thực hiện một
danh sách thao tác cụ thể trên tài khoản của bạn. Lời quảng cáo có thể nói bất cứ điều gì. Quyền
được cấp thì nói đúng những gì nó ghi.

Đây là cách đọc một quyền trước khi bạn ký — và cách kiểm tra lại một quyền bạn đã cấp.

## Quyền thực chất là gì

Một tài khoản TRON có một **owner permission** (quyền chủ sở hữu: khóa của bạn, toàn quyền, kể cả
quyền thay đổi các quyền) và tối đa tám **active permission**. Mỗi active permission xác định ba
thứ:

- **Khóa và trọng số** — ai có thể ký bằng nó;
- **Ngưỡng** — một chữ ký cần tổng trọng số bao nhiêu;
- **Thao tác** — danh sách chính xác các loại giao dịch mà quyền này được phép thực hiện, lưu
  on-chain dưới dạng bitmap. Không phải một bản mô tả. Một danh sách.

Không gì nằm ngoài danh sách thao tác đó có thể được ký bằng quyền này — chính mạng sẽ từ chối. Đó
là lý do toàn bộ câu hỏi bảo mật thu gọn lại thành một việc: *đọc danh sách*.

## Cách đọc trên tronscan

1. Mở trang tài khoản của bạn trên tronscan (dán địa chỉ vào ô tìm kiếm).
2. Tìm mục **permissions** — nó liệt kê mọi active permission cùng tên, ngưỡng, khóa và các thao tác
   đã được giải mã.
3. Với mỗi quyền, kiểm tra ba điều:
   - **Khóa của ai nằm trong đó** — một khóa bạn nhận ra (của bên vận hành), với ngưỡng khớp với
     trọng số của nó. Khóa thừa mà bạn không giải thích được là tín hiệu dừng lại.
   - **Những thao tác nào được cho phép** — từng tên đã giải mã, lần lượt.
   - **Có gì thừa lọt vào không** — xem bên dưới.

Muốn thực hành trên một quyền đang hoạt động? [Đây là một tài khoản thật chạy đúng quyền năm thao
tác](https://tronscan.org/address/TTYhq9poiQzMsAuLz739SaKrwnmjiUuWPG/permissions) — hãy mở ra và đối
chiếu danh sách với bài viết này.

## Bên vận hành lợi suất cần gì — và không gì khác

Vận hành stake, bỏ phiếu và cho thuê năng lượng cần đúng năm thao tác:

- `FreezeBalanceV2` — stake
- `VoteWitness` — bỏ phiếu
- `WithdrawBalance` — nhận thưởng
- `DelegateResource` — cho thuê năng lượng
- `UnDelegateResource` — lấy lại năng lượng

Đó là toàn bộ bộ công cụ. Mỗi thao tác đều dịch chuyển giá trị *bên trong* tài khoản của bạn hoặc
quay *về* nó. Không thao tác nào có thể gửi thứ gì ra ngoài.

## Các dấu hiệu đáng ngờ

- **`Transfer` / `TransferAsset`** — có thể gửi TRX hoặc token của bạn đi. Không bên vận hành nào
  cần nó. Không bao giờ.
- **`UnfreezeBalanceV2`** — có thể rút stake vốn gốc của bạn, bước đầu tiên để đưa nó ra ngoài.
  Không cần để vận hành lợi suất.
- **`AccountPermissionUpdate`** — có thể viết lại chính các quyền, kể cả thêm mọi thứ ở trên. Cấp nó
  là trao luôn tài khoản.
- **`TriggerSmartContract`** — kẻ thầm lặng. Trông nó có vẻ kỹ thuật và vô hại, nhưng đó là thao tác
  đứng sau mọi lần chuyển TRC20 — một quyền có nó có thể chuyển **USDT** của bạn. Bên vận hành lợi
  suất không có lý do gì để dùng nó.
- **Bất cứ thứ gì bạn không gọi được tên.** Danh sách được thiết kế để chính xác; một danh sách cho
  phép mà bạn không hiểu hết là một danh sách chặn mà bạn không thể tin. Thừa một thao tác — hãy rời
  đi. Và hẳn không cần nói: không dịch vụ hợp pháp nào hỏi cụm từ khôi phục của bạn.

## Nguyên tắc khớp đúng

Hình thức mạnh nhất của việc kiểm tra này không phải là "không có thao tác xấu" — mà là "**đúng các
thao tác mong đợi, khớp từng bit**". Có 256 loại giao dịch khả dĩ, và một danh sách chặn không thể
lường trước tất cả; một danh sách cho phép chính xác thì không thể bị bất ngờ. Đó là cách [việc kiểm
tra của chính chúng tôi hoạt động](/vi/tron-staking/#trust): quyền phải khớp chính xác với bộ năm
thao tác, và thừa một bit là không đạt.

## Hủy bỏ

Khóa chủ sở hữu luôn đứng trên mọi active permission. Gỡ một quyền đã cấp là một giao dịch
`AccountPermissionUpdate` do *bạn* ký, trong bất kỳ ví nào chỉnh sửa được quyền — có hiệu lực ngay
lập tức, không cần bên vận hành hợp tác. (Điều gì xảy ra với khoản stake của bạn sau đó được nói
trong [Cho thuê năng lượng TRON có an toàn không?](/vi/learn/is-renting-out-tron-energy-safe/))

Đừng tin. Hãy kiểm chứng — chỉ mất hai phút để đọc một danh sách.
