# Bàn giao

## 29/11/2026 — VPS Symfony và scheduler (#38)

- D124 đã nghiệm thu trên VPS release `bf9f12e`, đã review trước merge tại PR #39. Symfony http-kernel/mailer/routing 7.4.24, Composer audit không advisory. Nginx, PHP-FPM, worker active. Web, API health và catalog trả 200; guest admin operations trả 401.
- Timer systemd active/enabled dưới `www-data`, gọi `orders:expire --skip-provider-query` và `ops:monitor`. Hai lượt tự động 15:11 và 15:12 UTC+7 exit 0. Đã nhả giữ chỗ của 8 đơn (11 sản phẩm); 3 đơn pending vẫn giữ chỗ. Hai lượt ghi mẫu CPU, RAM, đĩa và mạng. Email nhận cảnh báo chưa cấu hình.
- Giữ release `04a9251` để quay lui, giữ shared env/APP_KEY, database, uploads và backups. D119/D124 tiếp tục giới hạn Sandbox và phạm vi đối soát. Xác minh lại bằng `systemctl list-timers thu-thanh-scheduler.timer` và `systemctl show -p Result -p ExecMainStartTimestamp -p ExecMainStatus thu-thanh-scheduler.service`.
- #37 đã được Thiện duyệt, merge vào `04a9251`; CI ba workflow main đạt và #36 đã đóng. [Thư viện ảnh](SUBMISSION-SCREENSHOTS.md).

## 29/11/2026 — Bản nộp sau review

- PR #33 và #35 đã được Thiện duyệt, merge lên `main` thành `c6928cd` và `eb317d0`. Issues #31/#32/#34 đã đóng. [Đối chiếu rubric](GRADING-ROUND-TWO.md).
- Backend, Frontend và E2E trên `eb317d0` đạt: 188 backend tests, 32 Chromium E2E và coverage Next 76,51% lines/73,77% statements. Domain chính trả HTTP 200 cho trang chủ/danh mục/API health; Chromium 375/1440 xác nhận header Tailwind, bộ chọn danh mục và form đăng nhập.
- Video tổng 63 giây và ba video provider đầy đủ đều giải mã thành công. [Thư viện 18 ảnh](SUBMISSION-SCREENSHOTS.md) đã có trên main theo #36. Kiểm lại bằng `python3 scripts/check-repository.py` và `git diff --check`.
- Giữ ảnh và video gốc riêng, backup, socket PostgreSQL test, env, APP_KEY, uploads và dữ liệu app. Deploy backend VPS và bật scheduler vẫn cần quyết định vận hành riêng theo D119.

## Task hiện tại: GRADING-FEEDBACK — 26/11/2026

Yêu cầu: hoàn thiện theo bản chấm thử 8,25/10 rồi chấm lại. Theo D123, source sửa trên nhánh `fix/grading-feedback-20261126`, từ main8190455. Issue #29 và PR #30 dùng theo dõi đợt này. Source CI đã đạt; hoàn thiện checkpoint này rồi chuyển PR ready cho chủ dự án review. Chưa merge hoặc triển khai production.

Các thay đổi source:

- 24771a1: cache catalog40 sản phẩm trong snapshot, thu hẹp invalidation đơn/receipt, thêm cảnh báo IPN, đồng bộ API/OpenAPI và regression tests.
- dcf634e: Tailwind cho layout hiện có, intent prefetch, public static/ISR một giờ. Chặn utility container trùng tên để giữ chiều rộng/lề cũ.
- b62d315: React component tests, đo coverage toàn source trên Chromium production và workflow lưu report; 0056cd0: PR template/policy nối issue.
- 7aa6a3b: patch Symfony7.4.24 và dependency tương thích sau khi CI phát hiện5 advisory mới ngày25/11. Laravel12.73.0/PHP8.4 giữ nguyên. Composer validate/platform/audit sạch, backend188/2312 đạt sau patch; hosted CI của7aa6a3b đã đạt.

Kiểm local:188backend/2312assertions;15React/unit;16API client;build/check/Pint vànpm audit đạt. Full production E2E30 và1test responsive bổ sung đạt; kiểm375/768/1024/1440 không tràn và giữ lề, đã xem ảnh375/1440. Browser toàn65file:75,80%lines/73,12%statements. Không cộng lặp coverage unit và browser.

Hosted source7aa6a3b đã đạt Backend/Frontend/E2E/PRpolicy:188tests/2312assertions,coverage91,62%,HTTP22/ops smoke;31/31E2E,Nextcoverage76,27%lines/73,56%statements trên65file. SupabasePreview skipped, không tínhpassed. Backend CI đầu aeedd94 lỗi5advisory được giữ lịch sử riêng; đã sửa bằng patch7aa6a3b vàkiểm lại. Dev-run đầu29/30 doFastRefresh khôngtínhpassed; productionQRđãđạt.

Minh chứng: `docs/evidence/grading-feedback`; báo cáo `docs/GRADING-REASSESSMENT.md`; checklistvideo `docs/DEMO-EVIDENCE.md`. Log/report đầy đủ private ở`.runtime/grading-feedback` và`output/coverage`. Kết quả chấm ứng viên 9,75/10 chỉ là tự đánh giá; chưa xác nhận bài nộp main đã thay đổi.

Lệnh tiếp theo khi chủ dự án tiếp tục: `gh pr checks 30 --repo DongDao27/Thu-Thanh-bookstore`, đọc diff PR30 và xin chỉ định rõ về merge/production theoAGENTS trước activation. Source7aa6a3b đã có CI đầy đủ; commitcheckpoint cuối chỉ sửa tài liệu. Không tự tick review người khác. GitHub plugin trả403 với write issue/PR, nên đã dùnggh đăng nhập hiện hành; repo description đã cập nhật và đọc lại.

## Chờ chủ dự án và giới hạn vận hành

Ba video do chủ dự án cung cấp đã được kiểm và lưu dưới dạng MP4 đủ thời lượng đã che vùng nhạy cảm cùng clip ngắn tại `docs/evidence/provider-demos`. Mục 3(f) đủ căn cứ cộng 0,5 điểm trong bản tự chấm. Giữ các tệp gốc trong thư mục Screencasts của chủ dự án. PR #30 chờ review và merge.


D119 giữ nguyên: không queryVNPAY/điều traQueryDr99, seed/migrate production hoặc tự bật scheduler tài chính. Production/deploy cần yêu cầu riêng theoAGENTS. Release live được nghiệm thu trước đây625a042; không chạy lạiactivation cũ. Giữenv/APP_KEY/database/uploads/backups/private runtime.

IP thật/rate-limit quaVercel/Cloudflare, scheduler, cachelock503, search trên dữ liệu lớn vàscale ngang cần phạm vi/kiểm riêng; đọcSECURITY-PERFORMANCE. Backendgate vẫnexternally_blocked vềvận hành24/7/tải lớn; không dùng điểm dự kiến thay cho gateproduction.

Project4 đã đóng theoD122 trước đợt này; không tự mở lại hoặc đổi metadata để thay bằng chứng. Task giữin_progress khi còn chờreview/phạm vi xuất bản.

Cluster test riêng fresh-pgdata đã được dừng sau kiểm tra; dữ liệu và fresh-settings/run.py vẫn ở .runtime, không ảnh hưởng PostgreSQL hệ thống. Khi cần tái kiểm local, khởi động lại cluster socket theo .runtime/grading-feedback/run.py và cấu hình fresh-settings; không dùng database app để chạytest.
