# Ảnh minh chứng bản nộp

[Video demo tổng (1:03)](evidence/round-two/demo-thu-thanh.mp4) · [Bằng chứng dịch vụ ngoài](DEMO-EVIDENCE.md) · [Đối chiếu phiếu chấm lần hai](GRADING-ROUND-TWO.md)

## Giao diện ở bốn kích thước

Ảnh chụp bằng Chromium trên build production của PR #33, với PostgreSQL và dữ liệu demo cô lập. Phần source ứng dụng của bản chụp trùng với phần đã merge lên `main`. Các kích thước là chiều rộng viewport tính bằng pixel. [Kết quả E2E trên main](https://github.com/DongDao27/Thu-Thanh-bookstore/actions/runs/46231591205)

| Màn hình | 375 px | 768 px | 1024 px | 1440 px |
|---|---|---|---|---|
| Header, danh mục và thẻ sản phẩm | [375](screenshots/final-submission/catalog-375.png) | [768](screenshots/final-submission/catalog-768.png) | [1024](screenshots/final-submission/catalog-1024.png) | [1440](screenshots/final-submission/catalog-1440.png) |
| Form đăng nhập | [375](screenshots/final-submission/login-375.png) | [768](screenshots/final-submission/login-768.png) | [1024](screenshots/final-submission/login-1024.png) | [1440](screenshots/final-submission/login-1440.png) |
| Bộ lọc và bảng sản phẩm quản trị | [375](screenshots/final-submission/admin-products-375.png) | [768](screenshots/final-submission/admin-products-768.png) | [1024](screenshots/final-submission/admin-products-1024.png) | [1440](screenshots/final-submission/admin-products-1440.png) |

## Checkout, dịch vụ ngoài và vận hành

| Ảnh | Nội dung kiểm chứng |
|---|---|
| [Checkout](screenshots/final-submission/checkout.png) | Chọn hình thức giao hàng với giỏ dữ liệu thử. Trích từ kịch bản Chromium về giao hàng và thanh toán. |
| [VNPAY Sandbox thành công](screenshots/final-submission/vnpay-success.png) | Khung hình trong video VNPAY Sandbox công khai đã che thông tin riêng. Đối chiếu mã giao dịch trong [biên nhận IPN](evidence/provider-demos/vnpay-receipt.json). |
| [Thư đặt lại mật khẩu](screenshots/final-submission/resend-reset.png) | Thư đến hộp thư. Khung hình trích từ video Resend đã che dữ liệu. |
| [Thư xác nhận bản tin](screenshots/final-submission/resend-newsletter.png) | Thư xác nhận bản tin đến hộp thư. Xem [message ID và trạng thái Delivered](DEMO-EVIDENCE.md#đối-chiếu-thư-resend) từ dashboard do chủ dự án đối chiếu. |
| [Giám sát tài nguyên](screenshots/final-submission/monitoring.png) | Khung kết quả đo CPU, RAM, đĩa và lưu lượng mạng trên máy kiểm thử, trích từ video demo tổng. |
| [Tải ban đầu của trang chủ](screenshots/final-submission/initial-render.png) | Khung hình từ kịch bản giữ phản hồi API catalog để kiểm tra banner có sẵn trong HTML ban đầu. |

Ảnh gốc dashboard Resend có địa chỉ người nhận và liên kết đặt lại mật khẩu, được giữ riêng. Hai ảnh thư công khai được trích từ video đã che dữ liệu.
