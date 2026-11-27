# Release Notes — Ngoạn Tattoo Studio

## v1.0.0 (2026-11-26)

### Tính năng chính
- **Trang chủ (`index.html`):** Hero giới thiệu studio **Ngoạn**, 3 thông số cam kết, 3 tác phẩm tiêu biểu, tóm tắt quy trình 4 bước và khối điều hướng đặt lịch.
- **Trang Tác phẩm (`pages/portfolio.html`):** Trưng bày 6 tác phẩm thuộc 5 phong cách (`Fine-line`, `Blackwork`, `Á Đông`, `Botanical`, `Hình học`) kèm bộ lọc tương tác bằng JavaScript thuần.
- **Trang Quy trình & Bảng giá (`pages/process.html`):** Quy trình xăm 5 bước, bảng giá tham khảo theo kích thước, cam kết vô trùng y tế và hướng dẫn chăm sóc sau xăm.
- **Trang Liên hệ & Đặt lịch (`pages/booking.html`):** Thông tin liên hệ studio, chính sách đặt lịch và biểu mẫu đăng ký tư vấn có kiểm tra hợp lệ và thông báo trạng thái.

### Kiến trúc & Chuẩn chất lượng
- Tách CSS thành 5 module (`tokens.css`, `base.css`, `layout.css`, `components.css`, `responsive.css`) sử dụng CSS Custom Properties, Flexbox và CSS Grid.
- Hỗ trợ responsive cho màn hình hẹp (`<= 768px`) với menu mobile toggle và màn hình rộng (`>= 1200px`).
- Đáp ứng các tiêu chí accessibility cơ bản: HTML5 semantic landmarks, skip-link, `:focus-visible`, `aria-current="page"`, `label for/id` và `aria-live`.
- Toàn bộ đường dẫn tài nguyên và liên kết nội bộ sử dụng đường dẫn tương đối để tương thích GitHub Pages subpath.
