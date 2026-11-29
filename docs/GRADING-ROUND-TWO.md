# Đối chiếu phiếu chấm lần hai

Ngày 27/11/2026, phiếu chấm thử ghi **9/10** trên `cda41df`. Bảng này dẫn tới những thay đổi sau bản chấm. Các thay đổi bắt đầu từ đúng commit được chấm.

| Rubric | Điểm còn có thể lấy lại | Bằng chứng |
|---|---:|---|
| 1(b) Commit | 0,125 | PR giao diện gồm từng commit riêng cho header, form, card, admin và kiểm thử. Lịch sử trước đó được giữ nguyên. [Danh sách commit](https://github.com/DongDao27/Thu-Thanh-bookstore/pull/33/commits) |
| 1(c) Issues | 0,125 | Khôi phục nội dung riêng của 21 issue từ phần lịch sử, dựng lại issue #2 theo Project và README. Nội dung lịch sử và trạng thái đóng được giữ ở các issue cũ. Xem các ví dụ [trang chủ và tìm kiếm](https://github.com/DongDao27/Thu-Thanh-bookstore/issues/6), [thanh toán](https://github.com/DongDao27/Thu-Thanh-bookstore/issues/11), [quản lý sản phẩm](https://github.com/DongDao27/Thu-Thanh-bookstore/issues/14). |
| 1(d) PR và review | 0,125 | `main` yêu cầu 1 phê duyệt từ thành viên khác và 4 check `backend`, `frontend`, `browser`, `metadata`. [PR #33](https://github.com/DongDao27/Thu-Thanh-bookstore/pull/33) và [PR #35](https://github.com/DongDao27/Thu-Thanh-bookstore/pull/35) đều được Thiện phê duyệt rồi tự merge. GitHub giữ các commit theo phạm vi. |
| 3(a) Tailwind | 0,125 | Header/tìm kiếm, form tài khoản, thẻ sản phẩm và màn quản trị sản phẩm dùng tiện ích Tailwind. Kiểm kích thước 375/768/1024/1440, focus bàn phím, bảng cuộn trong vùng riêng. [Report CI](https://github.com/DongDao27/Thu-Thanh-bookstore/actions/runs/46199949312) |
| 3(f) API ngoài | 0,5 | Đã đối chiếu `vnp_TransactionNo` với video Sandbox và biên nhận IPN; hai video email đã có. Dashboard Resend xác nhận hai thư đã được giao. Message ID đầy đủ của thư xác nhận bản tin đã được đối chiếu với ảnh dashboard. [Bằng chứng provider](DEMO-EVIDENCE.md#video-minh-chứng-dịch-vụ-ngoài) · [Issue Resend](https://github.com/DongDao27/Thu-Thanh-bookstore/issues/34) |

[Demo tổng theo mốc thời gian](DEMO-EVIDENCE.md#video-demo-tổng) minh họa mua hàng, VNPAY Sandbox, quản trị, giám sát và tối ưu tải.

Kết quả trên PR #33 tại head `5c35fdc`: 32 E2E đạt, coverage browser 76,69% lines và 73,94% statements trên toàn source. Backend, Frontend và PR policy đạt. [Danh sách kiểm tra PR](https://github.com/DongDao27/Thu-Thanh-bookstore/pull/33/checks)

Bản sau merge `eb317d0` đã qua 188 backend tests / 2.312 assertions và 32 E2E. Coverage trên main: backend 91,62% statements; frontend 76,51% lines và 73,77% statements. Domain chính hiển thị header Tailwind và qua smoke Chromium trên 375/1440 px. [Backend CI](https://github.com/DongDao27/Thu-Thanh-bookstore/actions/runs/46231591228) · [E2E CI](https://github.com/DongDao27/Thu-Thanh-bookstore/actions/runs/46231591205) · [Thư viện ảnh](SUBMISSION-SCREENSHOTS.md).

Điểm chính thức do giảng viên xác nhận trên `main` tại hạn nộp. Bản vá Symfony đã có trong source. Triển khai VPS và bật scheduler tài chính cần quyết định vận hành riêng theo D119.
