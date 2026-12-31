---
title: "Cách cho thuê (bán) năng lượng TRON — từng bước"
description: "Cách thủ công: stake lấy năng lượng, định giá theo giá ròng, khớp lệnh từ ví của bạn, kiểm tra tiền về on-chain — và điều không bao giờ làm: gửi TRX cho ai."
updated: 2026-12-01
tags: ["energy", "basics"]
order: 5
figure:
  title: "vòng lặp thủ công"
  lines:
    - { l: "stake → năng lượng", r: "một lần" }
    - { l: "định giá theo giá ròng", r: "giá gộp × tỷ lệ người bán" }
    - { l: "khớp lệnh", r: "ký từ ví CỦA BẠN ✓", tone: "ok" }
    - { l: "kiểm tra tiền về", r: "on-chain, từng khoản" }
    - { l: "gửi TRX cho bất kỳ ai", r: "không bao giờ ✗", tone: "bad" }
---

Cho thuê năng lượng (theo cách gọi của một số sàn là cho mượn) không cần bên vận hành hay quyền truy
cập đặc biệt nào — chỉ cần một ví, TRX đã stake và một chút kỷ luật hằng ngày. Đây là con đường thủ
công trung thực, đúng vòng lặp mà chúng tôi chạy bằng phần mềm.

## Bước 1 — stake lấy năng lượng

Khi stake, hãy chọn **năng lượng** làm tài nguyên (phiếu bầu luôn đi kèm khoản stake — hãy bỏ phiếu,
đó là mức nền ~3,3%). Lượng năng lượng hằng ngày của bạn tỷ lệ với phần của bạn trong tổng số TRX đã
stake; nó tái tạo sau mỗi 24 giờ và hết hạn nếu không dùng. Những điều cơ bản có trong [Giải thích
Stake 2.0](/vi/learn/tron-stake-2-0-explained/).

## Bước 2 — chọn sàn

Các sổ lệnh công khai (TronEnergize, TEM) cho phép bạn khớp lệnh ngay; TronSave hoạt động bằng API
key cho người bán. Hãy để ý mức sàn: TronSave muốn ~100 nghìn năng lượng mỗi lệnh, TEM ~50 nghìn —
với khoản stake nhỏ, hãy bắt đầu ở nơi nhận lệnh nhỏ. Các con số đã đo của từng sàn có trong [So
sánh các thị trường năng lượng TRON](/vi/learn/tron-energy-markets-compared/).

## Bước 3 — định giá theo giá ròng, không theo sổ lệnh

Giá niêm yết là giá gộp; bạn nhận **giá gộp × tỷ lệ người bán** (~70–75% tùy sàn, trừ đi phí cố định
nếu có). Luôn so sánh các sàn theo con số ròng — giá tiêu đề tốt hơn có thể trả kém hơn sau khi bị
cắt phần.

## Bước 4 — khớp lệnh: ký lần ủy quyền từ chính ví của bạn

Một lệnh khớp là một giao dịch `DelegateResource` **do bạn ký từ chính ví của mình** — năng lượng
được ủy quyền cho người mua trong một thời hạn cố định (tính bằng ngày; giao thức giới hạn khóa ở
30), và sàn trả TRX cho bạn. Hai điểm tựa an toàn:

- Ủy quyền không phải là chuyển tiền: TRX của bạn vẫn được stake, nằm trong ví của bạn, vẫn bỏ
  phiếu.
- **Cho thuê năng lượng không bao giờ đòi hỏi gửi TRX cho bất kỳ ai.** Mọi "phí kích hoạt" hay "tiền
  gửi để bắt đầu kiếm tiền" đều là lừa đảo, chấm hết.

## Bước 5 — kiểm tra khoản thanh toán on-chain

Khoản thanh toán về dưới dạng một lần chuyển TRX từ ví thanh toán của sàn. Hãy đối chiếu nó với giá
trị ròng bạn dự kiến — sai lệch nhỏ (một phần nhỏ của một phần trăm) là bình thường, vì các sàn tính
lại lượng năng lượng được ghi nhận theo tỷ lệ quy đổi của riêng họ. Bảng điều khiển của sàn là một
lời khẳng định; khoản chuyển trong ví của bạn mới là sự thật.

## Bước 6 — phần việc hằng ngày

Thu hồi các ủy quyền đã hết hạn, đăng bán lại năng lượng được giải phóng, nhận thưởng bỏ phiếu trong
khung 24 giờ, stake lại, bỏ phiếu lại, và để mắt đến giá trên ba sổ lệnh. Mỗi bước đều nhỏ; phần khó
là kỷ luật — bỏ qua vài ngày và năng lượng nhàn rỗi đơn giản là bốc hơi mà không mang lại gì.

## Lựa chọn thay cho kỷ luật

Vòng lặp đó chính là những gì [cỗ máy của troniti](/vi/tron-staking/#engine) chạy tự động — cùng các
bước, định giá ròng sau phần của sàn, kiểm chứng on-chain, mỗi ngày. Nếu bạn giao nó cho bất kỳ bên
vận hành nào (kể cả chúng tôi), hãy đọc quyền được cấp trước: [cách kiểm tra một quyền TRON có thể
làm gì](/vi/learn/verify-tron-permission/).
