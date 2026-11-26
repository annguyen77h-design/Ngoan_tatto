# Bảng Quyết định Thiết kế – Website Cơm Thố Đại Nam

> Phiên bản: 1.0 | Ngày: 2026-11-26 | Học phần: FIT4014

---

| # | Quyết định | Yêu cầu liên quan | Lý do / Đánh đổi |
|---|-----------|------------------|-----------------|
| D1 | **Single-page** (một trang, anchor scroll) thay vì multi-page | R4, R5 | Phù hợp website nhỏ 4 section; không cần reload; điều hướng nhanh. Đánh đổi: URL không thay đổi khi chuyển mục (không phù hợp SEO multi-page, nhưng không ảnh hưởng A3). |
| D2 | **Nav ngang** (inline, flex) không dùng hamburger JS | R4 | 4 mục ngắn vừa một dòng header; không cần JS; trên mobile tự wrap xuống dòng bằng CSS. Đánh đổi: trên màn < 380 px nav xuống 2 dòng, header cao hơn. |
| D3 | **CSS Grid `auto-fit minmax(240px,1fr)`** cho thực đơn | R1, R5 | Tự động co từ 4 cột (desktop) → 1 cột (mobile) không cần thêm breakpoint. Đánh đổi: trên 500–700 px có thể còn 2 cột lẻ. |
| D4 | **Màu chính `#d35400`** (cam đất) cho header và accent | R5 | Liên tưởng thực phẩm ấm nóng, nổi bật; contrast chữ trắng trên nền này ≈ 4.57:1 (vừa đạt WCAG AA). Đánh đổi: cần kiểm tra cẩn thận contrast theo WCAG. |
| D5 | **Giá tiền màu `#e74c3c`** (đỏ) trên nền trắng | R1 | Nổi bật, dễ nhận ra nhanh; contrast #e74c3c/#fff ≈ 3.99:1 – **chưa đạt AA** cho text thường → cần sửa sang `#c0392b` (contrast ≈ 5.08:1). | 
| D6 | **`scroll-padding-top`** cho html | R4 | Bù header sticky (≈ 55 px) để anchor scroll không bị che. Nếu thiếu: nội dung bị header đè khi bấm menu. |
| D7 | **`<label for="…">`** cho mọi input form | R3 | Tiêu chuẩn HTML accessibility; screen reader đọc được; bấm label focus vào input. |
| D8 | **CSS custom properties (variables)** cho màu và spacing | R5 | Dễ thay đổi theme, dễ bảo trì. Không có trong code gốc → thêm trong GĐ3. |
| D9 | **Ảnh nội bộ** (tải về images/) thay vì URL Unsplash ngoài | R5 | Không phụ thuộc mạng; chạy được offline và trên GitHub Pages. Nếu dùng URL ngoài: ảnh lỗi khi mất kết nối, ảnh thay đổi ngoài ý muốn. |
| D10 | **`focus-visible`** rõ ràng cho nav và button | R4, R5 | Người dùng bàn phím nhìn thấy focus; yêu cầu WCAG AA. Code gốc thiếu focus style nổi bật. |

---

## Tóm tắt Lỗi Thiết kế Cần Sửa (đầu vào cho GĐ3)

| Lỗi | Mức độ | Quyết định liên quan |
|-----|--------|---------------------|
| Giá tiền `#e74c3c` contrast 3.99:1 < 4.5:1 (không đạt WCAG AA) | Cao | D5 |
| Chữ trắng trên `#e67e22` (nút .btn) contrast ≈ 2.9:1 < 4.5:1 | Cao | D4 |
| Form input thiếu `<label>` | Cao | D7 |
| Thiếu `scroll-padding-top` → header che nội dung | Trung bình | D6 |
| Thiếu focus-visible rõ ràng cho nav và button | Trung bình | D10 |
| Ảnh dùng URL Unsplash ngoài → không offline | Trung bình | D9 |
| Chưa có CSS variables | Thấp | D8 |
| Footer thiếu "Phiên bản: v1.0.0" | Thấp | — |
