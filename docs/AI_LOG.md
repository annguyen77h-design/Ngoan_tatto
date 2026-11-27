# Nhật ký sử dụng AI (AI_LOG) — Bài tập lớn A3 (FIT4014)

> **Dự án:** Website tĩnh Portfolio & Giới thiệu nghệ thuật xăm hình "Ngoạn"  
> **Ngày ghi nhận:** 2026-11-26  
> **Mục đích:** Khai báo minh bạch các hạng mục có sự hỗ trợ của công cụ AI, phần con người kiểm tra/chỉnh sửa và trách nhiệm đối với mã nguồn cuối cùng.

---

| STT | Hạng mục | Vai trò của AI | Phần sinh viên tự kiểm tra & chịu trách nhiệm |
|-----|----------|----------------|------------------------------------------------|
| 1 | Phân tích yêu cầu & cấu trúc đa trang | Đề xuất phương án giao diện, wireframe màn hình rộng/hẹp và bảng quyết định thiết kế cho chủ đề "Ngoạn" | Đối chiếu lại với yêu cầu A3 của học phần FIT4014, xác nhận phạm vi và chọn phương án chính |
| 2 | Kiến trúc CSS (`tokens.css`, `base.css`, `layout.css`, `components.css`, `responsive.css`) | Sinh mã CSS3 thuần phân tầng với CSS Custom Properties, Grid/Flexbox, `:focus-visible` và media queries | Kiểm tra trực quan trên trình duyệt ở các độ rộng `375px`, `768px`, `1200px+` để xác nhận không tràn ngang, không vỡ bố cục |
| 3 | Mã HTML5 (`index.html`, `pages/portfolio.html`, `pages/process.html`, `pages/booking.html`) | Sinh cấu trúc semantic HTML5, nội dung tiếng Việt chủ đề xăm hình, các thuộc tính ARIA và liên kết tương đối | Kiểm tra chính tả, thông tin hiển thị, test tab bàn phím và đối chiếu từng liên kết điều hướng |
| 4 | Minh họa SVG (`assets/images/*.svg`) | Tạo 7 tệp đồ họa vector SVG minh họa cho từng phong cách xăm để thay thế ảnh ngoài | Mở từng trang để xác nhận ảnh hiển thị đúng tỷ lệ, rõ nét và có `alt` mô tả phù hợp |
| 5 | Tương tác JS (`assets/js/main.js`) | Viết script Vanilla JS cho menu mobile toggle, bộ lọc portfolio và kiểm tra form đặt lịch | Chạy thử thực tế thao tác mở/đóng menu mobile, bấm từng nút lọc và gửi form thiếu/đủ thông tin |
| 6 | Tài liệu (`README.md`, `docs/architecture.md`, `docs/release-notes.md`, `docs/AI_LOG.md`) | Soạn khung tài liệu kỹ thuật, hướng dẫn deploy GitHub Pages và bảng checklist kiểm thử | Tự thực hiện kiểm thử trên trình duyệt thật & GitHub Pages, điền cột `[Thực tế]` và đính kèm ảnh chụp minh chứng |
