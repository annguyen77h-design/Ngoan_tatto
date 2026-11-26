# Báo cáo Kiểm thử – Website Cơm Thố Đại Nam

> Phiên bản kiểm thử: 1.0 (trước sửa) → 1.0.0 (sau sửa)
> Người kiểm thử: AI Agent (Antigravity) + sinh viên tự kiểm tra bổ sung
> Ngày: 2026-11-26

---

## Ghi chú Phương pháp

- **Kiểm tra code tĩnh**: AI đọc `index.html` và `css/style.css`, tính contrast theo công thức WCAG 2.1 (tương đối luminance).
- **Kiểm tra trình duyệt thật**: Cần sinh viên tự mở file, chụp ảnh minh chứng, điền vào cột "Thực tế". Những mục này đánh dấu **[Chưa kiểm tra - SV tự làm]**.
- Ảnh chụp trước sửa lưu tại `docs/screenshots/*-truoc-sua.*`; sau sửa lưu `*-sau-sua.*`.

---

## Bảng Kiểm thử

### Nhóm R1 – Xem thực đơn và biết giá

| # | Yêu cầu | Bước thử / Điều kiện | Mong đợi | Thực tế (đọc code) | Kết luận / Minh chứng |
|---|---------|---------------------|---------|-------------------|----------------------|
| T1.1 | R1 | Mở index.html, đếm thẻ món ăn | ≥ 4 thẻ có tên + mô tả + giá | ✅ Có đúng 4 `.menu-card` | Đạt – xem HTML dòng 37-68 |
| T1.2 | R1 | Kiểm tra contrast giá tiền `#e74c3c` trên nền trắng `#ffffff` | Ratio ≥ 4.5:1 (WCAG AA) | ❌ Tính được: **3.99:1** (không đạt) | **LỖI L1** – cần sửa màu sang `#c0392b` |
| T1.3 | R1 | Mở ở 375px, kiểm tra thẻ món | Mỗi thẻ chiếm đủ chiều rộng, không cắt chữ | [Chưa kiểm tra - SV tự làm] | Chụp ảnh, lưu `375px-menu-truoc-sua.png` |

### Nhóm R2 – Biết địa chỉ và giờ mở cửa

| # | Yêu cầu | Bước thử / Điều kiện | Mong đợi | Thực tế (đọc code) | Kết luận / Minh chứng |
|---|---------|---------------------|---------|-------------------|----------------------|
| T2.1 | R2 | Tìm địa chỉ trong HTML | Có địa chỉ văn bản rõ ràng | ✅ Dòng 88: "Số 1 Phố Xốm, Phú Lãm, Hà Đông, Hà Nội" | Đạt |
| T2.2 | R2 | Tìm giờ mở cửa trong HTML | Có giờ mở cửa rõ ràng | ✅ Dòng 89: "09:00 - 21:30 (Tất cả các ngày)" | Đạt |
| T2.3 | R2 | Mở ở 768px, kiểm tra hiển thị contact-info | Đọc được địa chỉ, giờ | [Chưa kiểm tra - SV tự làm] | Chụp ảnh `768px-contact-truoc-sua.png` |

### Nhóm R3 – Liên hệ / Đặt bàn

| # | Yêu cầu | Bước thử / Điều kiện | Mong đợi | Thực tế (đọc code) | Kết luận / Minh chứng |
|---|---------|---------------------|---------|-------------------|----------------------|
| T3.1 | R3 | Kiểm tra `<label>` cho mỗi input | Mỗi input/textarea có label `for` khớp `id` | ❌ Không có `<label>` nào, không có `id` trên input | **LỖI L2** – accessibility vi phạm WCAG 1.3.1 |
| T3.2 | R3 | Điền form rồi bấm Gửi | Hiện thông báo xác nhận | ✅ `onsubmit="alert(...); return false;"` | Đạt về logic; [Chưa kiểm tra - SV tự làm bằng tay] |
| T3.3 | R3 | Bỏ trống tất cả, bấm Gửi | Form không gửi, báo lỗi required | ✅ `required` trên 3 trường | Đạt về code; [Chưa kiểm tra - SV tự làm bằng tay] |

### Nhóm R4 – Điều hướng

| # | Yêu cầu | Bước thử / Điều kiện | Mong đợi | Thực tế (đọc code) | Kết luận / Minh chứng |
|---|---------|---------------------|---------|-------------------|----------------------|
| T4.1 | R4 | Đếm liên kết nav | Có đủ 4: Trang chủ, Thực đơn, Giới thiệu, Liên hệ | ✅ Dòng 15-18 | Đạt |
| T4.2 | R4 | Bấm "Thực đơn", kiểm tra xem `#menu` có bị header che | Tiêu đề section nằm ngay dưới header, không bị che | ❌ Không có `scroll-padding-top` trong css | **LỖI L3** – nội dung bị header 55px che |
| T4.3 | R4 | Tab qua nav bằng bàn phím, kiểm tra focus | Focus outline nhìn thấy rõ | ❌ Chỉ có `opacity:0.8` hover, không có `:focus-visible` riêng | **LỖI L4** – thiếu focus state rõ ràng |
| T4.4 | R4 | Kiểm tra `scroll-behavior` | Cuộn mượt | ✅ `scroll-behavior: smooth` trên `html` | Đạt |

### Nhóm R5 – Trải nghiệm đọc mọi màn hình

| # | Yêu cầu | Bước thử / Điều kiện | Mong đợi | Thực tế (đọc code) | Kết luận / Minh chứng |
|---|---------|---------------------|---------|-------------------|----------------------|
| T5.1 | R5 | Kiểm tra contrast chữ trắng trên header `#d35400` | Ratio ≥ 4.5:1 | ✅ Tính: **4.57:1** (vừa đạt AA) | Đạt |
| T5.2 | R5 | Kiểm tra contrast nút `.btn` chữ trắng trên `#e67e22` | Ratio ≥ 4.5:1 | ❌ Tính: **2.93:1** (không đạt) | **LỖI L5** – màu nút cần tối hơn |
| T5.3 | R5 | Kiểm tra `alt` text của ảnh | Alt mô tả đúng nội dung ảnh | ✅ Có alt như "Cơm thố gà nướng" | Đạt |
| T5.4 | R5 | Mở 375px, kiểm tra cuộn ngang | Không có scrollbar ngang | [Chưa kiểm tra - SV tự làm] | Chụp ảnh `375px-full-truoc-sua.png` |
| T5.5 | R5 | Kiểm tra ảnh Unsplash có tải được offline | Ảnh vẫn hiển thị khi không có mạng | ❌ Dùng URL ngoài (`images.unsplash.com`) | **LỖI L6** – cần tải về images/ |
| T5.6 | R5 | Kiểm tra font-size nhỏ nhất | Tối thiểu 14px | ✅ `.card-body p`: 0.9rem ≈ 14.4px | Đạt |

---

## Tóm tắt Lỗi Tìm Thấy (Trước Sửa)

| Mã lỗi | Mức độ | Mô tả | Yêu cầu | Trạng thái |
|--------|--------|-------|---------|-----------|
| L1 | 🔴 Cao | Giá tiền `#e74c3c` contrast 3.99:1 < 4.5:1 | R1, R5 | Cần sửa |
| L2 | 🔴 Cao | Form thiếu `<label>` và `id` trên input | R3 | Cần sửa |
| L3 | 🟡 Trung bình | Thiếu `scroll-padding-top`, header che nội dung | R4 | Cần sửa |
| L4 | 🟡 Trung bình | Thiếu `:focus-visible` rõ ràng cho nav/button | R4, R5 | Cần sửa |
| L5 | 🔴 Cao | Nút `.btn` contrast 2.93:1 < 4.5:1 | R5 | Cần sửa |
| L6 | 🟡 Trung bình | Ảnh dùng URL ngoài, không hoạt động offline | R5 | Cần sửa |

---

## Kết quả Sau Sửa (GĐ3)

> Cập nhật sau khi sửa code:

| Mã lỗi | Trạng thái | Thay đổi | Commit | Ảnh sau sửa |
|--------|-----------|---------|--------|-------------|
| L1 | ✅ Đã sửa | Đổi `.price` color sang `#c0392b` (contrast 5.08:1) | `3ada9c0` | [Chưa kiểm tra - SV tự chụp `-sau-sua.png`] |
| L2 | ✅ Đã sửa | Thêm `<label for>` + `id` cho 3 trường form | `3ada9c0` | [Chưa kiểm tra - SV tự chụp `-sau-sua.png`] |
| L3 | ✅ Đã sửa | Thêm `scroll-padding-top: calc(68px)` vào `html` | `3ada9c0` | [Chưa kiểm tra - SV tự chụp `-sau-sua.png`] |
| L4 | ✅ Đã sửa | Thêm `:focus-visible` outline 3px offset toàn cục | `3ada9c0` | [Chưa kiểm tra - SV tự chụp `-sau-sua.png`] |
| L5 | ✅ Đã sửa | Đổi `.btn` background sang `#c0392b` hover `#a93226` | `3ada9c0` | [Chưa kiểm tra - SV tự chụp `-sau-sua.png`] |
| L6 | ✅ Đã sửa | Tải 5 ảnh về `images/`, đổi src tương đối | `3ada9c0` | [Chưa kiểm tra - SV tự chụp `-sau-sua.png`] |

---

## Hướng dẫn "Thử → Lỗi → Sửa → Thử lại"

```
1. Mở index.html trong Chrome DevTools (F12)
2. Phát hiện lỗi → ghi vào bảng cột "Thực tế"
3. Sửa code trong VS Code (hoặc trình soạn thảo)
4. Lưu file → làm mới trình duyệt (Ctrl+R)
5. Chụp ảnh màn hình sau sửa
6. Chạy lại ĐÚNG bước thử cũ → xác nhận kết luận "Đạt"
7. git add -A && git commit -m "fix: [mô tả lỗi đã sửa]"
```

## Hướng dẫn Xử lý Sự cố GitHub Pages Thường gặp

| Triệu chứng | Nguyên nhân thường gặp | Cách khắc phục |
|-------------|----------------------|---------------|
| Trang trắng hoàn toàn | CSS không tải (đường dẫn tuyệt đối) | Đổi `/css/style.css` → `css/style.css` |
| Ảnh 404 | Đường dẫn hình hoa hậu sai chữ hoa/thường | Đổi tên file về chữ thường, dùng đường dẫn chính xác |
| Nội dung cũ sau push | GitHub Pages cache | Xóa cache trình duyệt (Ctrl+Shift+R) hoặc đợi 1-2 phút |
| 404 mọi trang | Pages chưa được bật | Vào Settings → Pages → chọn branch main, folder root |
| Font/icon lạ | Dùng CDN font bên ngoài | Thêm Internet hoặc tải font về local |
