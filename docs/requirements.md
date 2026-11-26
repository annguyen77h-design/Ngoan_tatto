# Yêu cầu Chức năng – Website Cơm Thố Đại Nam

> Phiên bản: 1.0 | Ngày: 2026-11-26 | Học phần: FIT4014

---

## Phần 1: 4 Câu hỏi Phân tích

| # | Câu hỏi | Trả lời |
|---|---------|---------|
| 1 | **Ai sẽ xem?** | Sinh viên Đại học Đại Nam và khu vực lân cận (Phú Lãm, Hà Đông), chủ yếu dùng điện thoại, cần thông tin nhanh trước bữa ăn trưa/tối. |
| 2 | **Họ cần làm gì?** | Xem thực đơn & giá để quyết định chọn món; biết giờ mở cửa & địa chỉ để đến đúng chỗ; liên hệ / đặt bàn trước. |
| 3 | **Website có gì?** | Trang đơn (single-page): Hero banner, Thực đơn 4 món kèm giá, Giới thiệu quán, Form liên hệ / đặt bàn, Footer thông tin. |
| 4 | **Kiểm tra bằng cách nào?** | Mở `index.html` trực tiếp trên trình duyệt ở 3 độ rộng (375 / 768 / 1280 px); kiểm tra WCAG AA contrast, focus keyboard, label form; kiểm tra ảnh tải; kiểm tra anchor scroll bị header che. |

---

## Phần 2: Danh sách Yêu cầu R1 – R5

### R1 – Xem thực đơn và biết giá
| Trường | Nội dung |
|--------|---------|
| **Người xem cần làm gì** | Duyệt qua danh sách món ăn, đọc tên món, mô tả ngắn và giá tiền mà không cần cuộn xa hoặc bấm thêm. |
| **Tiêu chí chấp nhận** | ① Có ít nhất 4 thẻ món ăn hiển thị đầy đủ tên + mô tả + giá. ② Giá tiền hiển thị rõ, nổi bật so với nền (contrast ≥ 4.5:1). ③ Trên màn 375 px, mỗi thẻ chiếm đủ chiều rộng, không bị cắt chữ. |

### R2 – Biết địa chỉ và giờ mở cửa
| Trường | Nội dung |
|--------|---------|
| **Người xem cần làm gì** | Tìm địa chỉ và giờ mở cửa trong vòng 5 giây (không cần cuộn quá nhiều). |
| **Tiêu chí chấp nhận** | ① Địa chỉ và giờ mở cửa nằm trong section Liên hệ, hiển thị dạng văn bản tường minh. ② Có thể đọc rõ trên cả 3 độ rộng màn hình. |

### R3 – Liên hệ / Đặt bàn
| Trường | Nội dung |
|--------|---------|
| **Người xem cần làm gì** | Điền form gồm họ tên, số điện thoại, lời nhắn rồi bấm gửi. |
| **Tiêu chí chấp nhận** | ① Form có 3 trường: `input[type=text]`, `input[type=tel]`, `textarea`. ② Mỗi trường có `<label>` liên kết `for`/`id`. ③ Các trường `required` ngăn gửi khi bỏ trống. ④ Sau bấm Gửi hiện thông báo xác nhận (alert). |

### R4 – Điều hướng nhanh giữa các mục
| Trường | Nội dung |
|--------|---------|
| **Người xem cần làm gì** | Bấm vào liên kết nav để cuộn thẳng đến đúng mục mà không bị header sticky che nội dung. |
| **Tiêu chí chấp nhận** | ① Nav có đủ 4 liên kết: Trang chủ, Thực đơn, Giới thiệu, Liên hệ. ② `scroll-behavior: smooth` hoạt động. ③ `scroll-padding-top` đủ bù chiều cao header (~55 px) để nội dung không bị che. ④ Có thể điều hướng bằng Tab + Enter trên bàn phím, focus state nhìn thấy. |

### R5 – Trải nghiệm đọc tốt trên mọi màn hình
| Trường | Nội dung |
|--------|---------|
| **Người xem cần làm gì** | Đọc nội dung thoải mái trên điện thoại (375 px), máy tính bảng (768 px) và desktop (1280 px) mà không cần zoom hay cuộn ngang. |
| **Tiêu chí chấp nhận** | ① Không có thanh cuộn ngang ở bất kỳ độ rộng nào. ② Font tối thiểu 14 px. ③ Tương phản chữ/nền ≥ 4.5:1 (WCAG AA) cho text thông thường. ④ Ảnh có `alt` text mô tả đúng nội dung. |

---

## Phần 3: Phạm vi và Ràng buộc

| Mục | Mô tả |
|-----|-------|
| **Trong phạm vi** | Một trang HTML5/CSS3 đơn, responsive, 4 section chính |
| **Ngoài phạm vi** | Giỏ hàng, thanh toán, đăng nhập, backend, database |
| **Ràng buộc** | Không dùng CSS framework (Bootstrap…); JS tối thiểu (chỉ alert form); đường dẫn tương đối |
| **Giới hạn đã biết** | Form không gửi dữ liệu thật; địa chỉ, hotline là dữ liệu mẫu; ảnh minh họa từ Unsplash |

---

## Phần 4: So sánh 2 Phương án Giao diện

### 4.1 Nav: Ngang (inline) vs. Hamburger (ẩn/hiện)

| Tiêu chí | Phương án A: Nav ngang | Phương án B: Hamburger |
|----------|----------------------|----------------------|
| Tốc độ điều hướng | ✅ Nhìn thấy ngay tất cả liên kết | ⚠️ Cần 1 lần bấm thêm |
| Không gian header | ⚠️ Cần đủ chiều rộng (≥ 500 px) | ✅ Tiết kiệm hơn |
| Độ phức tạp kỹ thuật | ✅ Chỉ CSS (flex + media query) | ⚠️ Cần JS để toggle |
| Phù hợp 4 mục ngắn | ✅ Rất phù hợp | ⚠️ Dư thừa |
| **Kết luận** | **✅ Chọn** | — |

> **Lý do chọn Phương án A:** Website chỉ có 4 mục nav ngắn; ưu tiên CSS thuần không JS; trên mobile thì chuyển nav sang dạng wrap (vẫn hiển thị đủ) không cần ẩn. Đánh đổi: trên màn hình < 400 px nav có thể xuống 2 dòng, nhưng vẫn dùng được và không mất liên kết.

### 4.2 Thực đơn: Lưới thẻ (Grid) vs. Danh sách (List)

| Tiêu chí | Phương án A: Lưới thẻ | Phương án B: Danh sách |
|----------|----------------------|----------------------|
| Hiển thị ảnh món | ✅ Nổi bật, hấp dẫn | ⚠️ Chật chội nếu có ảnh |
| Tốc độ so sánh giá | ✅ Nhìn tất cả cùng lúc | ⚠️ Phải cuộn |
| Responsive mobile | ✅ Grid auto-fit co về 1 cột | ✅ Dễ hơn |
| Phù hợp quán ăn | ✅ Trực quan, chuẩn UX ngành F&B | ⚠️ Kém hấp dẫn |
| **Kết luận** | **✅ Chọn** | — |

> **Lý do chọn Phương án A:** Thẻ Grid + ảnh tăng sức hấp dẫn thị giác cho thực phẩm, phù hợp mục tiêu R1 (xem món và giá nhanh). `grid-template-columns: repeat(auto-fit, minmax(240px, 1fr))` tự động co về 1 cột trên mobile. Đánh đổi: cần ảnh chất lượng tốt; nếu ảnh chậm tải thì layout bị giật.
