# Ghi chú Phát hành – Cơm Thố Đại Nam

---

## v1.0.0 (2026-11-26)

> Tag: `v1.0.0` | Branch: `main`

### Tổng quan

Phiên bản bàn giao đầu tiên cho bài tập lớn A3, học phần FIT4014.

### Tính năng

- ✅ Hero banner với ảnh nền và CTA "Xem Thực Đơn Ngay"
- ✅ Thực đơn 4 món (Gà nướng, Xá xíu, Bò xào, Sườn nướng) với ảnh, mô tả và giá
- ✅ Mục Giới thiệu về quán
- ✅ Form liên hệ / đặt bàn với 3 trường có label
- ✅ Thông tin địa chỉ, giờ mở cửa, hotline
- ✅ Navigation sticky, scroll mượt
- ✅ Responsive: 375 px / 768 px / 1280 px

### Cải tiến so với code gốc (GĐ3)

| Lỗi | Thay đổi |
|-----|---------|
| L1: Giá tiền contrast thấp (3.99:1) | Đổi `.price` color → `#c0392b` (5.08:1) |
| L2: Form thiếu `<label>` | Thêm đầy đủ `<label for>` + `id` + `.form-group` |
| L3: Thiếu `scroll-padding-top` | Thêm `scroll-padding-top: calc(60px + 8px)` vào `html` |
| L4: Thiếu focus-visible | Thêm `:focus-visible` global outline 3px |
| L5: Nút contrast thấp (2.93:1) | Đổi `.btn` background → `#c0392b` hover → `#a93226` |
| L6: Ảnh URL ngoài | Tải 5 ảnh về `images/`, đổi src sang đường dẫn tương đối |

### Thêm mới

- CSS custom properties (design tokens) cho màu và spacing
- `aria-label`, `loading="lazy"`, `<main>`, `<article>` cho semantic HTML
- `meta[description]` cho SEO cơ bản
- `autocomplete` trên form input
- `phone-link` với `href="tel:..."` cho mobile
- Dòng "Phiên bản: v1.0.0" trong footer
- Breakpoint bổ sung ≤ 900 px và ≤ 400 px

### Giới hạn Đã biết

- Form chỉ hiện `alert()`, không gửi dữ liệu thật
- Địa chỉ, hotline là dữ liệu mẫu
- Ảnh minh họa từ Unsplash (không phải ảnh thật của quán)
- Chưa có kiểm thử tự động (cần SV tự chụp ảnh minh chứng)

### File thay đổi

```
index.html          ← Viết lại với semantic HTML5, label form, aria
css/style.css       ← Viết lại với CSS variables, fix contrast, focus
images/hero-bg.jpg  ← Mới (tải từ Unsplash)
images/ga-nuong.jpg ← Mới
images/xa-xiu.jpg   ← Mới
images/bo-xao.jpg   ← Mới
images/suon-nuong.jpg ← Mới
docs/requirements.md  ← Mới
docs/wireframes.md    ← Mới
docs/design-decisions.md ← Mới
docs/test-report.md   ← Mới
docs/SOURCES.md       ← Mới
README.md             ← Viết lại
AI_LOG.md             ← Mới
RELEASE_NOTES.md      ← Mới (file này)
```
