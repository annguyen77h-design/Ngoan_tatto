# Ngoạn — Portfolio & Giới thiệu nghệ thuật xăm hình

> **Học phần:** FIT4014 – Thiết kế web và triển khai hệ thống phần mềm  
> **Trường:** Đại học Đại Nam | **Giảng viên:** ThS. Lê Thái Bảo  
> **Bài tập lớn:** A3 — Xây dựng & triển khai website tĩnh HTML5/CSS3  
> **Phiên bản:** `v1.0.0`

---

## 1. Mục tiêu dự án

Website tĩnh giới thiệu studio nghệ thuật xăm hình thủ công **Ngoạn**, hướng tới khách hàng tìm hiểu phong cách thiết kế, quy trình vô trùng, bảng giá tham khảo và gửi yêu cầu đặt lịch tư vấn trên cả điện thoại lẫn máy tính.

- **R1:** Xem danh mục tác phẩm theo từng phong cách (`Fine-line`, `Blackwork`, `Á Đông`, `Botanical`, `Hình học`), thông số kích thước và mức giá tham khảo.
- **R2:** Nắm rõ quy trình thực hiện 5 bước, bảng giá theo kích thước, cam kết vệ sinh y tế, hướng dẫn chăm sóc sau xăm và điều hướng mượt giữa 4 trang.
- **R3:** Gửi yêu cầu đặt lịch tư vấn qua biểu mẫu có kiểm tra hợp lệ, truy cập và thao tác thuận tiện trên màn hình hẹp (`<= 768px`) lẫn màn hình rộng (`>= 1200px`).

---

## 2. Cấu trúc thư mục

```text
/
├── index.html                  ← Trang chủ (Hero, tác phẩm nổi bật, tóm tắt quy trình, CTA đặt lịch)
├── README.md                   ← Tài liệu tổng quan & hướng dẫn chạy/deploy
├── pages/
│   ├── portfolio.html          ← Danh mục 6 tác phẩm & bộ lọc theo phong cách
│   ├── process.html            ← Quy trình 5 bước, bảng giá tham khảo, cam kết & chăm sóc sau xăm
│   └── booking.html            ← Thông tin liên hệ studio & form đặt lịch tư vấn
├── assets/
│   ├── css/
│   │   ├── tokens.css          ← Design tokens (màu sắc, typography, spacing, shadow)
│   │   ├── base.css            ← Reset, skip-link, focus-visible, kiểu chữ cơ bản
│   │   ├── layout.css          ← Container, header/nav, footer, hệ thống lưới
│   │   ├── components.css      ← Hero, card, filter pills, bảng giá, quy trình, form
│   │   └── responsive.css      ← Media queries (<= 768px, >= 1200px, coarse pointer, reduced motion)
│   ├── images/                 ← Minh họa SVG vector tự tạo (không phụ thuộc link ngoài)
│   │   ├── hero-ink.svg
│   │   ├── art-blackwork.svg
│   │   ├── art-fineline.svg
│   │   ├── art-oriental.svg
│   │   ├── art-botanical.svg
│   │   ├── art-geometric.svg
│   │   └── art-minimal.svg
│   └── js/
│       └── main.js             ← Menu mobile toggle, lọc portfolio, kiểm tra form đặt lịch
└── docs/
    ├── architecture.md         ← Tài liệu kiến trúc mã nguồn & quyết định kỹ thuật
    ├── release-notes.md        ← Ghi chú phát hành phiên bản v1.0.0
    └── AI_LOG.md               ← Nhật ký khai báo các hạng mục có AI hỗ trợ
```

---

## 3. Hướng dẫn mở & chạy local

### Cách 1: Mở trực tiếp từ hệ thống tệp
1. Tải hoặc giải nén thư mục dự án về máy.
2. Nhấp đúp vào `index.html` để mở bằng trình duyệt (Chrome, Edge, Firefox...).
3. Toàn bộ liên kết và tài nguyên sử dụng đường dẫn tương đối (`assets/...`, `pages/...`, `../assets/...`), hoạt động độc lập không cần máy chủ.

### Cách 2: Chạy qua Live Server (khuyến nghị khi kiểm thử)
1. Mở thư mục dự án trong **VS Code**.
2. Cài đặt extension **Live Server** (Ritwick Dey).
3. Nhấp chuột phải vào `index.html` → chọn **Open with Live Server**.

---

## 4. Hướng dẫn đẩy lên GitHub & bật GitHub Pages

```bash
# 1. Kiểm tra trạng thái và tạo commit cho bản v1.0.0
git add -A
git commit -m "feat: build Ngoan Tattoo Studio static website v1.0.0"

# 2. Gắn remote GitHub (thay bằng URL repo của bạn)
git remote add origin https://github.com/<TEN_TAI_KHOAN>/<TEN_REPO>.git
git branch -M main
git push -u origin main

# 3. Gắn tag phát hành v1.0.0
git tag -a v1.0.0 -m "Release v1.0.0 - Bai tap lon A3 FIT4014"
git push origin v1.0.0
```

Sau khi push thành công:
1. Vào repository trên GitHub → chọn **Settings** → **Pages**.
2. Tại mục **Build and deployment**, chọn **Source: Deploy from a branch**.
3. Chọn nhánh `main`, thư mục `/ (root)` → nhấn **Save**.
4. Đợi 1–3 phút để GitHub Actions hoàn tất build; URL công khai: https://annguyen77h-design.github.io/Ngoan_tatto/

- **Repository:** https://github.com/annguyen77h-design/Ngoan_tatto
- **Website công khai:** https://annguyen77h-design.github.io/Ngoan_tatto/

---

## 5. Cách kiểm tra URL khớp phiên bản / commit

1. Vào tab **Actions** trên GitHub → mở workflow **pages build and deployment** mới nhất và đối chiếu mã commit (SHA 7 ký tự đầu) với lệnh `git log -1 --oneline` trên máy.
2. Mở URL GitHub Pages trong tab ẩn danh (hoặc nhấn `Ctrl + Shift + R` để bỏ qua cache trình duyệt).
3. Kiểm tra cả 4 đường dẫn trên subpath:
   - `https://annguyen77h-design.github.io/Ngoan_tatto/index.html`
   - `https://annguyen77h-design.github.io/Ngoan_tatto/pages/portfolio.html`
   - `https://annguyen77h-design.github.io/Ngoan_tatto/pages/process.html`
   - `https://annguyen77h-design.github.io/Ngoan_tatto/pages/booking.html`
4. Mở **DevTools → Network** để chắc chắn không có tài nguyên nào trả về mã lỗi `404`.

---

## 6. Giới hạn đã biết

- Website là ứng dụng tĩnh thuần HTML5/CSS3/JS: form đặt lịch chỉ kiểm tra hợp lệ phía trình duyệt và hiển thị thông báo xác nhận mẫu, chưa lưu vào cơ sở dữ liệu hay gửi email thật.
- Địa chỉ studio (`Ngõ 14 Hàng Bún, Hà Nội`), số điện thoại (`0912.345.678`) và email (`lienhe@ngoanstudio.vn`) là dữ liệu minh họa cho bài tập lớn.
- Hình ảnh tác phẩm sử dụng đồ họa vector SVG tự thiết kế để đảm bảo tải nhanh, sắc nét ở mọi độ phân giải và không phụ thuộc liên kết ảnh bên ngoài.
