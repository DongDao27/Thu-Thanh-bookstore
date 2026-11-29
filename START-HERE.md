# Bắt đầu làm việc

Đợt 29/11: GRADING-ROUND-TWO dựa trên main `cda41df`. Đọc HANDOFF và bảng đối chiếu. PR #33 có 32 E2E đạt; nhánh tài liệu bổ sung minh chứng VNPAY và demo tổng. PR #35 đã có ID Resend đầy đủ cho thư bản tin và bằng chứng Delivered. Hai PR chờ review thật.

Đọc [README](README.md), [trạng thái](docs/STATUS.json), [bàn giao](docs/HANDOFF.md), tiến độ mới nhất và quyết định trước khi thay đổi. Khi sửa nghiệp vụ, đọc thêm PRD, domain rules, API và database.

Repo chính: `DongDao27/Thu-Thanh-bookstore`. Website: https://nhasachthuthanh.id.vn. Source đã có ứng dụng và dữ liệu; không bootstrap lại hoặc tạo lại APP_KEY trên môi trường đang chạy. Giữ `.runtime`, `.env`, uploads và backup ngoài Git.

GRADING-FIX đã hoàn tất qua PR #26: clone mới, backend/coverage, frontend/build, hosted browser tests và kiểm live đạt. VPS đã kích hoạt c9bd205; không cần chạy lại activation. Kết quả và giới hạn được ghi trong HANDOFF/SECURITY-PERFORMANCE.

Chủ dự án chấp nhận VNPAY Sandbox và yêu cầu không điều tra QueryDr 99 (D119). Không tự bật scheduler tài chính hoặc thay đổi dữ liệu thật. Theo D120, bản nộp môn web chỉ cần GitHub và domain; Next.js đã được thầy chấp nhận theo xác nhận chủ dự án. Không dùng kết quả kiểm kỹ thuật để cam kết điểm 10 chính thức.

SECURITY-NEWSLETTER đã kích hoạt625a042 và kiểm live (PR #28). Không chạy lại activation. Chủ dự án đã nhận email thử, issue #27/Project đã nghiệm thu; đọc HANDOFF.

Bản nộp môn web đã chốt theo D122: GitHub/domain kiểm được,Project4đóng,22/22itemClosed (18completed/4notplanned có lýdo). Không cần deploy lại để đổi metadata. HANDOFF nêu các giới hạn ngoài phạm vi bản nộp.
