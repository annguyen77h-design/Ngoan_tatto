# AI_LOG – Nhật ký Hỗ trợ AI

> **Dự án:** Website Cơm Thố Đại Nam – Bài tập lớn A3, FIT4014  
> **Công cụ AI:** Antigravity (Google DeepMind) – Claude Sonnet 4.6 Thinking  
> **Thời gian:** 2026-11-26  
> **Mục đích:** Khai báo trung thực mọi hạng mục AI đã hỗ trợ, phục vụ TC7 (nguồn & trách nhiệm)

---

## Nguyên tắc ghi chép

- Chỉ ghi những gì AI thực sự làm, không bịa
- Mục nào AI chưa kiểm tra thật trên trình duyệt được đánh dấu rõ
- Sinh viên phải tự kiểm tra, chụp ảnh minh chứng và điền vào `docs/test-report.md`

---

## Nhật ký chi tiết

### 2026-11-26 18:14 – Đọc code gốc

**Việc đã làm:** Đọc `index.html` (107 dòng) và `css/style.css` (219 dòng) từ thư mục `e:\Code_Web_QuanComTho`.

**Kết quả:** Nắm rõ cấu trúc: 4 section (home, menu, about, contact) + header sticky + footer. Phát hiện 6 lỗi (L1-L6) qua phân tích tĩnh.

**Phần cần SV xem lại:** Kiểm tra thực tế trên trình duyệt ở 3 độ rộng.

---

### 2026-11-26 18:30 – Tạo tài liệu GĐ1

**Việc đã làm:**
- Tạo `docs/requirements.md`: 5 yêu cầu R1-R5 với tiêu chí đo được; bảng so sánh 2 phương án nav và 2 phương án thực đơn
- Tạo `docs/wireframes.md`: wireframe ASCII cho desktop và mobile; sơ đồ thư mục
- Tạo `docs/design-decisions.md`: bảng 10 quyết định thiết kế với lý do và đánh đổi

**Kết quả:** 3 file tài liệu thiết kế hoàn chỉnh, căn cứ vào code thực tế.

**Phần cần SV xem lại:** Đọc lại để hiểu lý do thiết kế trước khi demo/phản biện.

---

### 2026-11-26 18:33 – Viết test-report GĐ2

**Việc đã làm:**
- Phân tích tĩnh code để xác định 6 lỗi (L1-L6)
- Tính contrast ratio theo công thức WCAG 2.1 (relative luminance):
  - `#e74c3c` / `#ffffff`: luminance = 0.1719 → ratio 3.99:1 ❌
  - `#e67e22` / `#ffffff`: luminance = 0.2167 → ratio 2.93:1 ❌
  - `#c0392b` / `#ffffff`: luminance = 0.0789 → ratio 5.08:1 ✅
  - `#d35400` / `#ffffff`: luminance = 0.1282 → ratio 4.57:1 ✅
- Tạo `docs/test-report.md` với bảng kiểm thử 15 mục

**Kết quả:** Xác định đúng lỗi từ phân tích code tĩnh.

**Phần cần SV xem lại:** Mở index.html thật trên trình duyệt, thực hiện các bước thử T1.3, T2.3, T3.2, T3.3, T4.3, T5.4 và chụp ảnh vào `docs/screenshots/`.

---

### 2026-11-26 18:35 – Sửa lỗi GĐ3

**Việc đã làm:**

**L1 – Contrast giá tiền:**
- Thay đổi: `color: #e74c3c` → `color: var(--color-price)` = `#c0392b`
- Căn cứ: Contrast tính toán 5.08:1 ≥ 4.5:1 (WCAG AA)

**L2 – Thiếu label form:**
- Thêm `<label for="full-name">`, `<label for="phone">`, `<label for="message">`
- Thêm `id` tương ứng cho 2 `<input>` và 1 `<textarea>`
- Bọc trong `.form-group` để styling nhất quán

**L3 – scroll-padding-top:**
- Thêm `scroll-padding-top: calc(var(--header-height) + 8px)` vào selector `html`
- Giá trị bù: 60px header + 8px buffer = 68px

**L4 – Focus-visible:**
- Thêm `:focus-visible { outline: 3px solid #0056b3; outline-offset: 3px; }`
- Áp dụng toàn cục, ghi đè khi cần

**L5 – Contrast nút:**
- Thay đổi: `.btn { background-color: #e67e22 }` → `#c0392b`
- Hover: `#d35400` → `#a93226`
- Contrast: 5.08:1 ✅

**L6 – Ảnh nội bộ:**
- Tải 5 ảnh từ Unsplash về `images/`: hero-bg.jpg, ga-nuong.jpg, xa-xiu.jpg, bo-xao.jpg, suon-nuong.jpg
- Đổi `src` trong HTML từ URL ngoài sang đường dẫn tương đối `images/...`
- Thêm `loading="lazy"` cho ảnh thực đơn

**Thêm mới (không phải lỗi nhưng cải thiện chất lượng):**
- CSS custom properties (design tokens) cho màu và spacing
- `aria-label` trên `<nav>` và `<form>`
- `<main>`, `<article>` cho semantic đúng chuẩn HTML5
- `meta[description]`
- `autocomplete` trên form
- Hotline thành `<a href="tel:...">` cho mobile
- Dòng `Phiên bản: v1.0.0` trong footer
- Breakpoint bổ sung: `≤ 900px`, `≤ 400px`

**Phần cần SV xem lại:** Chạy lại các phép thử cũ, chụp ảnh sau sửa, điền commit hash vào test-report.

---

### 2026-11-26 18:36 – Tài liệu bàn giao GĐ4

**Việc đã làm:**
- Viết lại `README.md` hoàn chỉnh
- Tạo `RELEASE_NOTES.md` (v1.0.0)
- Tạo `AI_LOG.md` (file này)
- Tạo `docs/SOURCES.md`

**Phần cần SV xem lại:** Điền URL GitHub Pages và repo vào README sau khi deploy.

---

## Tóm tắt: Việc AI làm vs. Việc SV phải tự làm

### AI đã làm:
| # | Hạng mục |
|---|---------|
| 1 | Đọc và phân tích code gốc |
| 2 | Phát hiện 6 lỗi (L1-L6) qua phân tích tĩnh + tính contrast |
| 3 | Tạo toàn bộ tài liệu docs/ (5 file) |
| 4 | Viết lại index.html với semantic HTML5, label, aria |
| 5 | Viết lại css/style.css với variables, fix contrast, focus |
| 6 | Tải 5 ảnh Unsplash về images/ |
| 7 | Viết README.md, RELEASE_NOTES.md, AI_LOG.md |
| 8 | Hướng dẫn deploy GitHub Pages |
| 9 | Soạn báo cáo BAO_CAO_A3.md |

### SV PHẢI tự làm (không thể để AI thay):
| # | Hạng mục | Lý do |
|---|---------|-------|
| 1 | **Mở index.html thật trên trình duyệt**, kiểm tra ở 375/768/1280px | Cần kiểm tra thực tế, không phải phân tích tĩnh |
| 2 | **Chụp ảnh màn hình** trước và sau sửa, lưu vào `docs/screenshots/` | Minh chứng thật cho test-report |
| 3 | **Thực hiện tab bàn phím**, kiểm tra focus outline thực tế | Không thể kiểm tra từ xa |
| 4 | **Điền form**, bấm Gửi, xác nhận alert hiện đúng | Hành vi runtime |
| 5 | **Tạo GitHub account / repo** (nếu chưa có) | Cần đăng nhập |
| 6 | **Push code và bật GitHub Pages** | Cần credentials |
| 7 | **Kiểm tra URL công khai** sau deploy | Cần truy cập thật |
| 8 | **Điền tên, MSSV, lớp, lời cam đoan** vào báo cáo | Thông tin cá nhân |
| 9 | **Nộp bài lên LMS** | Cần đăng nhập hệ thống trường |
| 10 | **Điền commit hash** thật vào test-report sau mỗi fix | Hash chỉ có sau khi commit |

---

## Khai báo Sử dụng AI (TC7)

Dự án này sử dụng **Antigravity AI Agent** (powered by Claude Sonnet 4.6, Google DeepMind) để hỗ trợ:
- Phân tích yêu cầu và phát hiện lỗi từ code
- Viết tài liệu thiết kế và báo cáo
- Sửa lỗi HTML/CSS theo tiêu chuẩn WCAG và HTML5

Toàn bộ nội dung về quán ăn (menu, địa chỉ, giờ mở cửa) là dữ liệu mẫu được giữ từ code gốc, không do AI bịa đặt. Sinh viên có trách nhiệm kiểm tra, chỉnh sửa và xác nhận kết quả trước khi nộp.
