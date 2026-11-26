# Website Cơm Thố Đại Nam

> **Học phần:** FIT4014 – Thiết kế web và triển khai hệ thống phần mềm  
> **Trường:** Đại học Đại Nam | **GV:** ThS. Lê Thái Bảo  
> **Phiên bản:** v1.0.0  
> **Ngày tạo:** 2026-11-26

---

## Mục tiêu

Website tĩnh HTML5/CSS3 giới thiệu quán **Cơm Thố Đại Nam** – phục vụ sinh viên với các món cơm thố nóng hổi, giá bình dân. Website cho phép người xem:

- Duyệt thực đơn và xem giá (R1)
- Biết địa chỉ và giờ mở cửa (R2)
- Liên hệ / đặt bàn qua form (R3)
- Điều hướng nhanh giữa các mục (R4)
- Xem tốt trên mọi màn hình (R5)

---

## Cấu trúc thư mục

```
Thiet_Ke_Web/
├── index.html              ← Trang chính duy nhất (single-page)
├── README.md               ← File này
├── AI_LOG.md               ← Nhật ký AI hỗ trợ
├── RELEASE_NOTES.md        ← Ghi chú phiên bản
│
├── css/
│   └── style.css           ← CSS3: variables, layout, components, responsive
│
├── images/                 ← Ảnh tải về nội bộ (từ Unsplash)
│   ├── hero-bg.jpg         ← Ảnh nền hero banner
│   ├── ga-nuong.jpg        ← Món gà nướng mật ong
│   ├── xa-xiu.jpg          ← Món xá xíu
│   ├── bo-xao.jpg          ← Món bò xào tiêu đen
│   └── suon-nuong.jpg      ← Món sườn nướng
│
└── docs/                   ← Tài liệu dự án
    ├── requirements.md     ← Yêu cầu R1-R5 + so sánh phương án
    ├── wireframes.md       ← Wireframe ASCII + sơ đồ thư mục
    ├── design-decisions.md ← Bảng quyết định thiết kế
    ├── test-report.md      ← Báo cáo kiểm thử
    ├── SOURCES.md          ← Nguồn ảnh, giấy phép
    ├── BAO_CAO_A3.md       ← Báo cáo đầy đủ A3
    └── screenshots/        ← Ảnh chụp minh chứng
```

---

## Hướng dẫn Mở / Chạy Local

### Cách đơn giản nhất

1. Tải toàn bộ thư mục về máy
2. Mở file `index.html` bằng trình duyệt (Chrome, Edge, Firefox...)
3. Không cần server, không cần cài thêm gì

### Dùng Live Server (VS Code – khuyến nghị)

1. Cài extension **Live Server** trong VS Code
2. Mở thư mục dự án → Click chuột phải `index.html` → **Open with Live Server**
3. Trình duyệt tự mở tại `http://127.0.0.1:5500`

---

## Triển khai GitHub Pages

**Repository:** [DÁN URL SAU KHI DEPLOY]  
**URL công khai:** [DÁN URL SAU KHI DEPLOY]

### Các bước deploy:

```bash
# 1. Khởi tạo git (nếu chưa có)
git init
git add -A
git commit -m "Initial commit: website Com Tho Dai Nam v1.0.0"

# 2. Tạo repo trên GitHub rồi kết nối
git remote add origin https://github.com/TEN_NGUOI_DUNG/TEN_REPO.git
git branch -M main
git push -u origin main

# 3. Tạo tag phiên bản
git tag -a v1.0.0 -m "Release v1.0.0 - Ban giao bai tap A3"
git push origin v1.0.0

# 4. Bật GitHub Pages
# Vào Settings → Pages → Source: branch=main, folder=/ (root) → Save
# Đợi 1-3 phút → URL xuất hiện dạng https://ten-nguoi-dung.github.io/ten-repo/
```

---

## Kiểm tra sau Deploy

| Hạng mục | Cách kiểm tra |
|----------|-------------|
| Trang hiển thị đúng | Mở URL công khai trên Chrome |
| CSS và ảnh tải được | Không có lỗi 404 trong DevTools (F12 → Network) |
| Responsive | DevTools → Toggle Device Toolbar → 375 / 768 / 1280 px |
| Dòng phiên bản | Cuộn xuống footer, thấy "Phiên bản: v1.0.0" |
| Tab bàn phím | Tab qua nav, focus outline nhìn thấy rõ |

---

## Giới hạn Đã biết

| Giới hạn | Mô tả |
|----------|-------|
| Form không gửi dữ liệu thật | Chỉ hiện `alert()` giả lập, không có backend |
| Địa chỉ & hotline là dữ liệu mẫu | "Số 1 Phố Xốm" và "0987.654.321" không phải thật |
| Ảnh minh họa từ Unsplash | Không phải ảnh thật của quán |
| Không có giỏ hàng / đặt bàn thật | Ngoài phạm vi bài tập |
| Chưa có sitemap / SEO metadata đầy đủ | Không yêu cầu trong A3 |

---

## Rubric A3 – Đối chiếu nhanh

| Tiêu chí | File minh chứng |
|----------|---------------|
| TC1a: Phân tích yêu cầu | `docs/requirements.md` |
| TC1b: Thiết kế có lý do | `docs/design-decisions.md`, `docs/requirements.md` §4 |
| TC2a: Wireframe | `docs/wireframes.md` |
| TC2b: Cấu trúc mã nguồn | Thư mục dự án này, `css/style.css` |
| TC3a: HTML5/CSS3 | `index.html`, `css/style.css` |
| TC3b: Deploy GitHub Pages | URL ở trên, tag `v1.0.0` |
| TC4a: Kiểm thử | `docs/test-report.md` |
| TC4b: Sửa lỗi | `docs/test-report.md` §Kết quả Sau Sửa |
| TC5: Tài liệu bàn giao | `README.md`, `RELEASE_NOTES.md`, `AI_LOG.md` |
| TC6a: Demo | `docs/BAO_CAO_A3.md` §Mục 6 |
| TC6b: Phản biện | `docs/BAO_CAO_A3.md` §Mục 6 |
| TC7: Nguồn & trách nhiệm | `docs/SOURCES.md`, `AI_LOG.md` |
