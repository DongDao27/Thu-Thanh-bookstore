# Bắt đầu làm việc

Đợt 29/11: PR #33/#35 đã được Thiện duyệt và merge. CI main và giao diện trên domain chính đã kiểm. Đọc HANDOFF và bộ ảnh/video bản nộp; thư viện ảnh theo issue #36.

Đọc [README](README.md), [trạng thái](docs/STATUS.json), [bàn giao](docs/HANDOFF.md), tiến độ mới nhất và quyết định trước khi thay đổi. Khi sửa nghiệp vụ, đọc thêm PRD, domain rules, API và database.

Repo chính: `DongDao27/Thu-Thanh-bookstore`. Website: https://nhasachthuthanh.id.vn. Source đã có ứng dụng và dữ liệu; không bootstrap lại hoặc tạo lại APP_KEY trên môi trường đang chạy. Giữ `.runtime`, `.env`, uploads và backup ngoài Git.

GRADING-FIX đã hoàn tất qua PR #26: clone mới, backend/coverage, frontend/build, hosted browser tests và kiểm live đạt. VPS đã kích hoạt c9bd205; không cần chạy lại activation. Kết quả và giới hạn được ghi trong HANDOFF/SECURITY-PERFORMANCE.

Chủ dự án chấp nhận VNPAY Sandbox và yêu cầu không điều tra QueryDr 99 (D119). D124 đã kích hoạt timer VPS cho đơn đủ điều kiện hết hạn và giám sát. Các tác vụ đối soát tự động tiếp tục tắt. Theo D120, bản nộp môn web chỉ cần GitHub và domain; Next.js đã được thầy chấp nhận theo xác nhận chủ dự án. Không dùng kết quả kiểm kỹ thuật để cam kết điểm 10 chính thức.

SECURITY-NEWSLETTER đã kích hoạt625a042 và kiểm live (PR #28). Không chạy lại activation. Chủ dự án đã nhận email thử, issue #27/Project đã nghiệm thu; đọc HANDOFF.

Bản nộp môn web đã chốt theo D122: GitHub/domain kiểm được,Project4đóng,22/22itemClosed (18completed/4notplanned có lýdo). Không cần deploy lại để đổi metadata. HANDOFF nêu các giới hạn ngoài phạm vi bản nộp.
