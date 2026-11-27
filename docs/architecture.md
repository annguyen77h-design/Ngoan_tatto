# Kiến trúc hệ thống — Ngoạn Tattoo Studio

> Phiên bản tài liệu: `v1.0.0` | Học phần: FIT4014

---

## 1. Tổng quan kiến trúc đa trang (Multi-Page Static Architecture)

Website được tổ chức theo mô hình đa trang tĩnh gồm 1 trang chủ (`index.html`) và 3 trang chuyên biệt trong thư mục `pages/`:

| Tệp | Vai trò | Yêu cầu đáp ứng |
|-----|---------|-----------------|
| `index.html` | Giới thiệu thương hiệu, tác phẩm tiêu biểu, tóm tắt quy trình, điều hướng tới đặt lịch | R1, R2, R3 |
| `pages/portfolio.html` | Trưng bày 6 tác phẩm theo phong cách, bộ lọc nhanh bằng JS thuần | R1, R3 |
| `pages/process.html` | Quy trình 5 bước, bảng giá tham khảo, cam kết vô trùng & chăm sóc sau xăm | R2, R3 |
| `pages/booking.html` | Thông tin liên hệ studio & biểu mẫu đặt lịch tư vấn có kiểm tra dữ liệu | R2, R3 |

### Nguyên tắc đường dẫn tương đối
- Từ `index.html` ở gốc: gọi tài nguyên qua `assets/...` và sang trang con qua `pages/...`.
- Từ các tệp trong `pages/`: gọi tài nguyên qua `../assets/...`, quay về trang chủ qua `../index.html`, sang trang con khác qua tên tệp cùng cấp (`portfolio.html`, `process.html`, `booking.html`).
- Nhờ không dùng đường dẫn tuyệt đối bắt đầu bằng `/`, website chạy đồng nhất cả khi mở trực tiếp bằng `file://`, Live Server hoặc deploy tại subpath `https://<user>.github.io/<repo>/`.

---

## 2. Kiến trúc CSS phân tầng (Modular CSS)

Thay vì gộp vào một tệp CSS lớn, mã nguồn CSS được tách thành 5 lớp rõ ràng theo thứ tự nạp:

1. `tokens.css`: Khai báo toàn bộ CSS Custom Properties (`--color-*`, `--font-*`, `--text-*`, `--space-*`, `--radius-*`, `--shadow-*`). Giúp đổi bảng màu hoặc cỡ chữ toàn site tại một nơi duy nhất.
2. `base.css`: Thiết lập `box-sizing: border-box`, kiểu chữ nền, `scroll-padding-top` bù chiều cao header, `.skip-link`, `.visually-hidden`, và vòng `:focus-visible` tương phản cao.
3. `layout.css`: Định nghĩa `.container`, `.site-header`, `.site-nav` (có đánh dấu `[aria-current="page"]`), hệ thống lưới `.grid-cards` (`repeat(auto-fit, minmax(260px, 1fr))`), `.grid-two` và `.site-footer`.
4. `components.css`: Định nghĩa `.hero`, `.page-banner`, `.card`, `.filter-bar`, `.process-list`, `.pricing-table`, `.info-panel` và `.booking-form` (kèm trạng thái `:user-invalid` / `[aria-invalid="true"]`).
5. `responsive.css`: Chứa media queries cho màn hình hẹp (`<= 768px`), màn hình rộng (`>= 1200px`), thiết bị cảm ứng (`@media (pointer: coarse)`) và `prefers-reduced-motion: reduce`.

---

## 3. Tương tác JavaScript thuần (`assets/js/main.js`)

Tệp `main.js` được nạp với thuộc tính `defer`, đóng gói trong IIFE (`"use strict"`), thực hiện 3 tác vụ gọn nhẹ:

1. **Menu mobile (`<= 768px`):** Toggle thuộc tính `hidden` trên `#primary-nav` và cập nhật `aria-expanded` trên `.nav-toggle`, hỗ trợ phím `Escape` để đóng menu và đồng bộ lại khi thay đổi kích thước màn hình.
2. **Lọc danh mục Portfolio:** Đọc `data-filter` trên nút bấm, cập nhật `aria-pressed` và ẩn/hiện các thẻ `[data-style]`, đồng thời thông báo số lượng qua `#filter-status` (`aria-live="polite"`).
3. **Kiểm tra biểu mẫu đặt lịch:** Xác thực từng trường khi người dùng rời ô (`blur`) và xóa lỗi ngay khi sửa đúng (`input`); khi gửi (`submit`), đưa focus về trường lỗi đầu tiên hoặc hiển thị thông báo thành công trong vùng `role="status"`.

---

## 4. Khả năng tiếp cận (Accessibility)

- Cấu trúc landmark chuẩn HTML5: `<header>`, `<nav aria-label="Điều hướng chính">`, `<main id="main-content" tabindex="-1">`, `<section>`, `<article>`, `<footer>`.
- Mỗi trang có duy nhất một thẻ `<h1>`, thứ tự heading tuần tự (`h1` → `h2` → `h3`).
- Độ tương phản màu chữ chính (`#1a1816` trên `#faf7f2`) và màu nhấn (`#ffffff` trên `#b33a2b`) đều đạt chuẩn WCAG AA (`>= 4.5:1`).
- Toàn bộ hình ảnh `<img>` có `alt` mô tả rõ ràng; các phần tử trang trí (`logo-seal`) gắn `aria-hidden="true"`.
