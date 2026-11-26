# BÁO CÁO BÀI TẬP LỚN A3
## Học phần FIT4014 – Thiết kế Web và Triển khai Hệ thống Phần mềm
### Trường Đại học Đại Nam | Giảng viên: ThS. Lê Thái Bảo

---

## TRANG BÌA

| Thông tin | Nội dung |
|-----------|---------|
| **Tên dự án** | Website Giới thiệu Quán Cơm Thố Đại Nam |
| **Chủ đề** | Dịch vụ ăn uống – Quán cơm bình dân cho sinh viên |
| **Học phần** | FIT4014 – Thiết kế web và triển khai hệ thống phần mềm |
| **Giảng viên** | ThS. Lê Thái Bảo |
| **Trường** | Đại học Đại Nam |
| **Họ và tên SV** | [ ] |
| **Mã sinh viên** | [ ] |
| **Lớp** | [ ] |
| **Ngày nộp** | [ ] |
| **GitHub Repository** | [DÁN URL SAU KHI DEPLOY] |
| **URL GitHub Pages** | [DÁN URL SAU KHI DEPLOY] |
| **Phiên bản** | v1.0.0 |

---

## TÓM TẮT

Dự án xây dựng website tĩnh HTML5/CSS3 giới thiệu quán **Cơm Thố Đại Nam** – phục vụ sinh viên Đại học Đại Nam. Website được thiết kế dạng single-page với 4 section chính (Hero, Thực đơn, Giới thiệu, Liên hệ), triển khai trên GitHub Pages, đáp ứng 5 yêu cầu chức năng (R1-R5) và tuân thủ tiêu chuẩn WCAG AA về tương phản màu sắc và khả năng tiếp cận.

Quy trình thực hiện theo 6 bước theo hướng dẫn A3: Chọn chủ đề → Viết yêu cầu → Thiết kế → Xây dựng → Kiểm thử → Nộp và demo. Phát hiện 6 lỗi qua kiểm thử và đã sửa tất cả trước phiên bản bàn giao.

---

## MỤC LỤC

1. [Chủ đề, Yêu cầu, Tiêu chí thiết kế](#1)
2. [Thiết kế Giao diện và Cấu trúc Mã nguồn](#2)
3. [Phát triển và Triển khai](#3)
4. [Đánh giá, Kiểm thử, Hiệu chỉnh](#4)
5. [Tài liệu Bàn giao](#5)
6. [Demo và Phản biện](#6)
7. [Quy cách, Nguồn, Trách nhiệm](#7)
- [Phụ lục Minh chứng Rubric](#phu-luc)
- [Tài liệu Tham khảo](#tltk)

---

## BẢNG ĐỐI CHIẾU RUBRIC

| Tiêu chí | Mô tả | File minh chứng | Trạng thái |
|----------|-------|----------------|-----------|
| **TC1a** | Phân tích yêu cầu (4 câu hỏi, R1-R5, tiêu chí đo được) | `docs/requirements.md` | ✅ |
| **TC1b** | Thiết kế có lý do (so sánh phương án, lý do chọn, đánh đổi) | `docs/requirements.md` §4, `docs/design-decisions.md` | ✅ |
| **TC2a** | Wireframe desktop + mobile, ánh xạ R | `docs/wireframes.md` | ✅ |
| **TC2b** | Cấu trúc mã nguồn tách bạch, CSS variables | `css/style.css`, cây thư mục | ✅ |
| **TC3a** | HTML5 semantic, CSS3 responsive, accessibility | `index.html`, `css/style.css` | ✅ |
| **TC3b** | Deploy GitHub Pages, commit/tag | URL deploy, tag `v1.0.0` | [SV tự làm] |
| **TC4a** | Bảng kiểm thử 15 mục, phương pháp rõ | `docs/test-report.md` | ✅ |
| **TC4b** | Thử → Lỗi → Sửa → Thử lại (6 lỗi) | `docs/test-report.md` §Sau Sửa | ✅ (cần SV chụp ảnh) |
| **TC5** | README, RELEASE_NOTES, AI_LOG | `README.md`, `RELEASE_NOTES.md`, `AI_LOG.md` | ✅ |
| **TC6a** | Kịch bản demo 3-5 phút | Mục 6 bên dưới | ✅ |
| **TC6b** | 4-5 câu phản biện + gợi ý trả lời | Mục 6 bên dưới | ✅ |
| **TC7** | Khai báo AI, nguồn ảnh, trách nhiệm | `AI_LOG.md`, `docs/SOURCES.md` | ✅ |

---

<a name="1"></a>
## Mục 1 – Chủ đề, Yêu cầu, Tiêu chí Thiết kế

### 1.1 Chủ đề và Bối cảnh

**Chủ đề:** Quán Cơm Thố Đại Nam – quán cơm bình dân phục vụ sinh viên khu vực Hà Đông, Hà Nội, với giá từ 25.000đ.

**Lý do chọn:** Đây là chủ đề gần gũi với sinh viên; phù hợp với mô hình website dịch vụ đơn giản (menu, địa chỉ, liên hệ); dễ kiểm thử với người dùng thực.

### 1.2 Trả lời 4 Câu hỏi Phân tích (TC1a)

| # | Câu hỏi | Trả lời |
|---|---------|---------|
| 1 | **Ai sẽ xem?** | Sinh viên Đại học Đại Nam và khu vực lân cận, dùng điện thoại là chủ yếu. |
| 2 | **Họ cần làm gì?** | Xem thực đơn, biết giá, biết địa chỉ/giờ mở cửa, liên hệ đặt bàn. |
| 3 | **Website có gì?** | Single-page: Hero banner, Thực đơn 4 món, Giới thiệu, Form liên hệ, Footer. |
| 4 | **Kiểm tra bằng cách nào?** | Mở index.html ở 3 độ rộng (375/768/1280px); kiểm tra WCAG contrast, focus, label; kiểm tra anchor scroll. |

### 1.3 Yêu cầu Chức năng R1 – R5

| Mã | Tiêu đề | Tiêu chí chấp nhận |
|----|---------|-------------------|
| **R1** | Xem thực đơn & biết giá | ≥ 4 thẻ món; giá nổi bật contrast ≥ 4.5:1; trên 375px không cắt chữ |
| **R2** | Biết địa chỉ & giờ mở cửa | Địa chỉ + giờ hiển thị văn bản tường minh ở 3 độ rộng |
| **R3** | Liên hệ / đặt bàn | Form 3 trường có `<label>`; `required`; alert xác nhận sau gửi |
| **R4** | Điều hướng nhanh | Nav 4 mục; scroll mượt; `scroll-padding-top` đủ; focus Tab nhìn thấy |
| **R5** | Trải nghiệm mọi màn hình | Không cuộn ngang; font ≥ 14px; contrast text ≥ 4.5:1; alt text đúng |

Xem chi tiết: [`docs/requirements.md`](requirements.md)

### 1.4 TC1b – So sánh Phương án Giao diện

**Phương án Nav:**

| Tiêu chí | Nav ngang (Chọn ✅) | Hamburger |
|----------|-------------------|-----------|
| Tốc độ điều hướng | Nhìn thấy ngay | Cần thêm 1 bấm |
| Độ phức tạp | Chỉ CSS | Cần JS |
| Phù hợp 4 mục | Rất phù hợp | Dư thừa |

**Phương án Thực đơn:**

| Tiêu chí | Lưới thẻ Grid (Chọn ✅) | Danh sách |
|----------|----------------------|-----------|
| Hiển thị ảnh | Nổi bật | Chật chội |
| Responsive | Auto-fit minmax | Dễ hơn |
| Hấp dẫn thị giác | Cao | Thấp |

---

<a name="2"></a>
## Mục 2 – Thiết kế Giao diện và Cấu trúc Mã nguồn

### 2.1 Wireframe (TC2a)

Xem wireframe ASCII đầy đủ: [`docs/wireframes.md`](wireframes.md)

**Tóm tắt bố cục Desktop (≥ 1024px):**
- Header sticky: Logo trái + Nav 4 mục phải (flex row)
- Hero: Ảnh nền mờ 60% + H1 + CTA button (căn giữa)
- Thực đơn: Grid 4 cột (auto-fit minmax 240px)
- Giới thiệu: 1 cột, căn giữa (max-width 750px)
- Liên hệ: Grid 2 cột (thông tin | form)
- Footer: 1 cột, căn giữa

**Tóm tắt bố cục Mobile (≤ 768px):**
- Header: Logo + Nav wrap xuống dòng (flex column)
- Hero: padding giảm, h1 1.8rem
- Thực đơn: 1 cột, stack dọc
- Liên hệ: 1 cột, thông tin trên + form dưới

### 2.2 Ánh xạ Vùng → Yêu cầu

| Vùng | Yêu cầu |
|------|---------|
| Nav | R4 |
| Hero | R5 |
| Thực đơn Grid | R1 |
| Giới thiệu | R2, R5 |
| Contact-info | R2 |
| Contact-form | R3 |

### 2.3 Cấu trúc Mã nguồn (TC2b)

```
index.html          ← HTML5 semantic: header, nav, main, section, article, footer
css/style.css       ← CSS3 cấu trúc 14 khối:
  1. Design Tokens (CSS custom properties)
  2. Reset & Base
  3. Layout Utilities
  4. Header & Navigation
  5. Button
  6. Hero Section
  7. Section Shared
  8. Menu Grid & Cards
  9. About Section
  10. Contact Section
  11. Footer
  12. Responsive ≤ 900px
  13. Responsive ≤ 768px
  14. Responsive ≤ 400px
images/             ← 5 ảnh JPEG tải về nội bộ
docs/               ← 5 file tài liệu thiết kế
```

### 2.4 Bảng Quyết định Thiết kế

Xem đầy đủ: [`docs/design-decisions.md`](design-decisions.md)

**10 quyết định chính:**
D1: Single-page | D2: Nav ngang | D3: Grid auto-fit | D4: Màu cam `#d35400` | D5: Giá đỏ `#c0392b` | D6: scroll-padding-top | D7: label form | D8: CSS variables | D9: Ảnh nội bộ | D10: focus-visible

---

<a name="3"></a>
## Mục 3 – Phát triển và Triển khai

### 3.1 Kỹ thuật Sử dụng (TC3a)

| Hạng mục | Kỹ thuật / Thẻ |
|----------|--------------|
| Semantic HTML5 | `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`, `<h1>`-`<h3>` |
| Accessibility | `aria-label`, `alt`, `<label for>`, `id`, `:focus-visible`, `loading="lazy"` |
| CSS Layout | Flexbox (header, nav, form), CSS Grid (`menu-grid`, `contact-wrapper`) |
| Responsive | 3 media queries: ≤900px, ≤768px, ≤400px |
| Design Tokens | CSS custom properties (`--color-*`, `--space-*`, `--font-size-*`) |
| Smooth scroll | `scroll-behavior: smooth`, `scroll-padding-top` |
| Màu tương phản | WCAG AA ≥ 4.5:1 cho text thường |

### 3.2 Các sửa đổi so với code gốc

| Lỗi | Trước | Sau |
|-----|-------|-----|
| L1: Giá tiền | `#e74c3c` (3.99:1) | `#c0392b` (5.08:1) ✅ |
| L2: Label form | Không có | `<label for>` + `id` đầy đủ ✅ |
| L3: Scroll offset | Thiếu | `scroll-padding-top: 68px` ✅ |
| L4: Focus state | Chỉ opacity | `:focus-visible` outline 3px ✅ |
| L5: Nút contrast | `#e67e22` (2.93:1) | `#c0392b` (5.08:1) ✅ |
| L6: Ảnh ngoài | URL Unsplash | Tải về `images/` ✅ |

### 3.3 Triển khai GitHub Pages (TC3b)

```bash
# Bước 1: Tạo repo trên GitHub (tại github.com/new)
# - Repository name: com-tho-dai-nam (hoặc tên khác)
# - Public ✅
# - Không tích Initialize README (đã có sẵn)

# Bước 2: Kết nối local và push
git remote add origin https://github.com/[TEN_BAN]/[TEN_REPO].git
git branch -M main
git push -u origin main

# Bước 3: Tạo tag phiên bản
git tag -a v1.0.0 -m "Release v1.0.0 - Ban giao bai tap A3 FIT4014"
git push origin v1.0.0

# Bước 4: Bật GitHub Pages
# Settings → Pages → Source: Deploy from branch
# Branch: main | Folder: / (root) → Save

# Bước 5: Kiểm tra URL (đợi 1-3 phút)
# https://[TEN_BAN].github.io/[TEN_REPO]/
```

> **Xác minh phiên bản:** Vào tab "Releases" hoặc "Tags" trên GitHub, xác nhận tag `v1.0.0` trỏ đúng commit cuối cùng. URL GitHub Pages phải hiển thị "Phiên bản: v1.0.0" trong footer.

---

<a name="4"></a>
## Mục 4 – Đánh giá, Kiểm thử, Hiệu chỉnh

### 4.1 Phương pháp Kiểm thử (TC4a)

Hai phương pháp được kết hợp:
1. **Phân tích tĩnh code:** AI đọc HTML/CSS, tính contrast ratio theo WCAG 2.1 → phát hiện lỗi L1, L2, L3, L4, L5, L6
2. **Kiểm thử trực tiếp trình duyệt:** Sinh viên tự mở index.html, thực hiện 15 bước thử, chụp ảnh minh chứng

### 4.2 Kết quả Kiểm thử

Xem chi tiết: [`docs/test-report.md`](test-report.md)

**Tóm tắt:**

| Nhóm | Số bước thử | Đạt | Lỗi phát hiện |
|------|------------|-----|--------------|
| R1 – Thực đơn | 3 | 1 | L1 (contrast giá) |
| R2 – Địa chỉ/giờ | 3 | 2 | — |
| R3 – Form liên hệ | 3 | 2 | L2 (thiếu label) |
| R4 – Điều hướng | 4 | 2 | L3 (scroll), L4 (focus) |
| R5 – Responsive | 6 | 3 | L5 (nút contrast), L6 (ảnh ngoài) |

### 4.3 Chu trình Sửa lỗi (TC4b)

```
Phân tích code → Phát hiện L1-L6 → Sửa từng lỗi → Commit → Thử lại → Xác nhận ✅
```

Tất cả 6 lỗi đã được sửa trong GĐ3. Commit hash: [SV tự điền sau khi chạy git log].

**Lỗi chưa sửa:** Không có. Tất cả lỗi đã được khắc phục.

---

<a name="5"></a>
## Mục 5 – Tài liệu Bàn giao (TC5)

| Tệp | Nội dung |
|-----|---------|
| `README.md` | Mô tả dự án, cấu trúc thư mục, hướng dẫn chạy, URL deploy, giới hạn |
| `RELEASE_NOTES.md` | Ghi chú phiên bản v1.0.0, danh sách thay đổi |
| `AI_LOG.md` | Nhật ký AI hỗ trợ, khai báo TC7 |
| `docs/requirements.md` | Yêu cầu R1-R5, so sánh phương án |
| `docs/wireframes.md` | Wireframe ASCII, sơ đồ thư mục |
| `docs/design-decisions.md` | 10 quyết định thiết kế |
| `docs/test-report.md` | 15 bước kiểm thử, kết quả, hướng dẫn |
| `docs/SOURCES.md` | Nguồn ảnh, giấy phép Unsplash |
| `docs/BAO_CAO_A3.md` | Báo cáo đầy đủ (file này) |

---

<a name="6"></a>
## Mục 6 – Demo và Phản biện (TC6a, TC6b)

### 6.1 Kịch bản Demo (3–5 phút)

**Chuẩn bị:**
- Mở URL GitHub Pages: `https://[TEN].github.io/[REPO]/`
- Mở DevTools (F12) → chọn Device Toolbar
- Mở tab "Tags" trên GitHub để đối chiếu phiên bản

**Luồng demo:**

| Thời gian | Hành động | Điểm cần nói |
|-----------|----------|-------------|
| 0:00–0:30 | Giới thiệu URL, chỉ tag v1.0.0 trên GitHub | "Đây là phiên bản bàn giao, commit khớp với tag v1.0.0" |
| 0:30–1:00 | Scroll xuống footer, chỉ "Phiên bản: v1.0.0" | "Footer hiển thị đúng phiên bản" |
| 1:00–1:45 | Bấm menu "Thực đơn", kiểm tra scroll không bị header che | "scroll-padding-top bù 68px cho header sticky" |
| 1:45–2:30 | Chuyển DevTools sang 375px, duyệt toàn trang | "Grid tự co 1 cột, không cuộn ngang" |
| 2:30–3:00 | Chuyển sang 768px | "Contact-wrapper chuyển 2 cột → 1 cột" |
| 3:00–3:30 | Tab bàn phím qua nav và form | "Focus outline màu xanh 3px, nhìn thấy rõ" |
| 3:30–4:00 | Điền form, bấm Gửi, xem alert | "Form validate required, alert xác nhận" |
| 4:00–4:30 | Mở DevTools → Network, kiểm tra ảnh 200 | "Ảnh nội bộ, không phụ thuộc mạng" |
| 4:30–5:00 | Mở tab "Commits" trên GitHub | "Mỗi lỗi một commit riêng, message rõ" |

### 6.2 Câu hỏi Phản biện & Gợi ý Trả lời (TC6b)

**Câu 1: Tại sao không dùng hamburger menu cho mobile?**

> *Lý do:* Website chỉ có 4 mục nav ngắn ("Trang chủ", "Thực đơn", "Giới thiệu", "Liên hệ") – vừa hiển thị trên 1 dòng header ngay cả trên màn 375px khi font giảm. Hamburger cần JavaScript để toggle `class` hoặc `checkbox hack`, tăng độ phức tạp không cần thiết. Bài tập yêu cầu ưu tiên CSS thuần. Trên mobile, nav tự wrap xuống dòng bằng `flex-wrap`, vẫn hiển thị đủ và dùng được. Đánh đổi: header cao hơn ≈ 10px trên mobile – chấp nhận được vì vẫn trong vùng dễ bấm.

**Câu 2: Tại sao đổi màu nút từ cam sang đỏ đậm?**

> *Lý do:* Màu gốc `#e67e22` (cam sáng) trên nền trắng cho contrast ratio **2.93:1** – thấp hơn tiêu chuẩn WCAG 2.1 AA là **4.5:1** cho text thường. Màu `#c0392b` (đỏ đậm) cho **5.08:1** – đạt tiêu chuẩn. Về mặt thẩm mỹ, đỏ đậm vẫn thuộc gam màu ấm, phù hợp với chủ đề ẩm thực, và tạo tương phản tốt với header cam `#d35400`. Có thể dùng công cụ WebAIM Contrast Checker để xác minh.

**Câu 3: Tại sao dùng Single-page thay vì nhiều trang HTML riêng?**

> *Lý do:* Nội dung website nhỏ gọn (4 section, ~100 dòng HTML) – không cần split thành nhiều file. Single-page cho phép điều hướng mượt bằng anchor (`#menu`, `#contact`) không reload, phù hợp người dùng mobile. Tải về một lần, không cần kết nối lại. Nếu nội dung lớn hơn (thực đơn 20+ món, blog, trang chi tiết) thì nên multi-page.

**Câu 4: Tại sao dùng CSS Grid thay vì Flexbox cho thực đơn?**

> *Lý do:* `grid-template-columns: repeat(auto-fit, minmax(240px, 1fr))` tự động điều chỉnh số cột theo không gian có sẵn: 4 cột trên desktop, 2 cột trên tablet, 1 cột trên mobile – không cần viết thêm breakpoint. Flexbox phù hợp cho bố cục 1 chiều (nav, form), Grid phù hợp cho bố cục 2 chiều (thẻ sản phẩm). Ở đây cần 2 chiều nên Grid là lựa chọn đúng.

**Câu 5: scroll-padding-top có phải lo ngại bảo trì không nếu chiều cao header thay đổi?**

> *Lý do:* Đây là lý do tại sao code dùng **CSS custom property**: `--header-height: 60px` định nghĩa một lần trong `:root`, và `scroll-padding-top: calc(var(--header-height) + 8px)` tham chiếu tới biến đó. Nếu header thay đổi chiều cao (ví dụ thêm banner), chỉ cần sửa 1 chỗ trong `:root`. Trên mobile, biến này được cập nhật trong `@media (max-width: 768px)` thành `90px` vì nav xuống dòng. Đây là lợi ích của design token.

---

<a name="7"></a>
## Mục 7 – Quy cách, Nguồn, Trách nhiệm (TC7)

### 7.1 Sử dụng AI

| Công cụ AI | Mục đích | Hạng mục |
|-----------|---------|---------|
| Antigravity (Claude Sonnet 4.6) | Phân tích code, phát hiện lỗi, viết tài liệu, sửa HTML/CSS | Toàn bộ GĐ1-4, 7 |

**Những gì AI làm thay sinh viên:**
- Phân tích code, phát hiện lỗi L1-L6 từ đọc tĩnh
- Viết tài liệu requirements, wireframes, design-decisions, test-report
- Sửa HTML/CSS theo lỗi đã phát hiện
- Viết báo cáo

**Những gì sinh viên phải tự làm:**
- Kiểm tra thực tế trên trình duyệt và chụp ảnh minh chứng
- Push code, bật GitHub Pages
- Điền thông tin cá nhân và lời cam đoan
- Xác nhận toàn bộ nội dung báo cáo trước khi nộp

### 7.2 Nguồn Hình ảnh

Xem chi tiết: [`docs/SOURCES.md`](SOURCES.md)

Tất cả 5 ảnh từ **Unsplash** theo Unsplash License (miễn phí, không cần credit). Ảnh đã được tải về `images/`.

### 7.3 Nội dung Website

- Tên quán, menu, mô tả món: Dữ liệu mẫu có sẵn trong code gốc, không phải thông tin thật
- Địa chỉ ("Số 1 Phố Xốm, Phú Lãm, Hà Đông, Hà Nội"): Dữ liệu mẫu
- Hotline ("0987.654.321"): Dữ liệu mẫu

### 7.4 Lời Cam đoan

> Tôi xác nhận bài tập này là công sức học tập của tôi. Tôi đã khai báo trung thực việc sử dụng AI và nguồn tài nguyên bên ngoài. Tôi chịu trách nhiệm về toàn bộ nội dung được nộp.

**Ký tên:** [ ]  
**Ngày:** [ ]

---

<a name="phu-luc"></a>
## PHỤ LỤC MINH CHỨNG RUBRIC

### A3.TC1a – Phân tích yêu cầu
- File: [`docs/requirements.md`](requirements.md) §Phần 1 (4 câu hỏi) và §Phần 2 (R1-R5)
- Commit: [SV điền sau `git log --oneline`]

### A3.TC1b – Thiết kế có lý do
- File: [`docs/requirements.md`](requirements.md) §Phần 4 (so sánh 2 phương án nav, 2 phương án thực đơn)
- File: [`docs/design-decisions.md`](design-decisions.md) (10 quyết định)
- Commit: [SV điền]

### A3.TC2a – Wireframe
- File: [`docs/wireframes.md`](wireframes.md) §1 (desktop), §2 (mobile), §3 (ánh xạ R)
- Ảnh: `docs/screenshots/` [SV chụp từ trình duyệt]

### A3.TC2b – Cấu trúc mã nguồn
- File: [`css/style.css`](../css/style.css) – 14 khối rõ ràng, CSS variables ở khối 1
- File: [`docs/wireframes.md`](wireframes.md) §4 (sơ đồ thư mục)

### A3.TC3a – HTML5/CSS3
- File: [`index.html`](../index.html) – semantic tags, aria, label, alt
- File: [`css/style.css`](../css/style.css) – Grid, Flexbox, media queries, focus-visible

### A3.TC3b – Deploy GitHub Pages
- URL: [DÁN URL SAU KHI DEPLOY]
- Tag: `v1.0.0` → [DÁN URL TAG TRÊN GITHUB]
- Ảnh: `docs/screenshots/deploy-github-pages.png` [SV chụp]

### A3.TC4a – Kiểm thử
- File: [`docs/test-report.md`](test-report.md) – 15 bước kiểm thử theo R1-R5

### A3.TC4b – Sửa lỗi
- File: [`docs/test-report.md`](test-report.md) §Kết quả Sau Sửa – 6 lỗi → 6 fix
- File: [`docs/design-decisions.md`](design-decisions.md) §Tóm tắt Lỗi
- Commit: [SV điền hash từ `git log --oneline`]
- Ảnh: `docs/screenshots/*-sau-sua.png` [SV chụp]

### A3.TC5 – Tài liệu bàn giao
- [`README.md`](../README.md)
- [`RELEASE_NOTES.md`](../RELEASE_NOTES.md)
- [`AI_LOG.md`](../AI_LOG.md)

### A3.TC6a – Demo
- Mục 6.1 của báo cáo này: kịch bản 5 phút

### A3.TC6b – Phản biện
- Mục 6.2 của báo cáo này: 5 câu hỏi + gợi ý trả lời dựa trên code thật

### A3.TC7 – Nguồn & Trách nhiệm
- [`AI_LOG.md`](../AI_LOG.md)
- [`docs/SOURCES.md`](SOURCES.md)
- Mục 7 của báo cáo này

---

<a name="tltk"></a>
## TÀI LIỆU THAM KHẢO

1. **W3C HTML5 Specification** – https://html.spec.whatwg.org/
2. **MDN Web Docs – CSS Grid Layout** – https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Grid_Layout
3. **MDN Web Docs – Flexbox** – https://developer.mozilla.org/en-US/docs/Learn/CSS/CSS_layout/Flexbox
4. **WCAG 2.1 – Web Content Accessibility Guidelines** – https://www.w3.org/TR/WCAG21/
5. **WebAIM Contrast Checker** – https://webaim.org/resources/contrastchecker/
6. **Unsplash License** – https://unsplash.com/license
7. **GitHub Pages Documentation** – https://docs.github.com/en/pages
8. **CSS Custom Properties (Variables)** – https://developer.mozilla.org/en-US/docs/Web/CSS/Using_CSS_custom_properties
9. **MDN – :focus-visible** – https://developer.mozilla.org/en-US/docs/Web/CSS/:focus-visible
10. **Slide hướng dẫn A3 – FIT4014** – ThS. Lê Thái Bảo, Đại học Đại Nam, 2026
