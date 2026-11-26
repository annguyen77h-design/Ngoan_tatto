# Wireframe & Cấu trúc Thư mục – Website Cơm Thố Đại Nam

> Phiên bản: 1.0 | Ngày: 2026-11-26

---

## 1. Wireframe Màn hình Rộng (Desktop ≥ 1024 px)

```
┌─────────────────────────────────────────────────────────────────┐
│  HEADER (sticky, h ≈ 55px, bg #d35400)               [R4]       │
│  🍚 CƠM THỐ ĐẠI NAM    [Trang chủ] [Thực đơn] [Giới thiệu] [Liên hệ] │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│  SECTION #home – HERO BANNER                          [R5]       │
│  (ảnh nền mờ, padding 100px trên/dưới)                          │
│                                                                 │
│       ┌─────────────────────────────────────┐                   │
│       │  Cơm Thố Nóng Hổi – Đậm Vị Quê Nhà │  h1              │
│       │  Chỉ từ 25.000đ cho sinh viên       │  p               │
│       │       [ Xem Thực Đơn Ngay ]          │  .btn            │
│       └─────────────────────────────────────┘                   │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│  SECTION #menu – THỰC ĐƠN NỔI BẬT            [R1, R5]          │
│         Thực Đơn Nổi Bật  (h2 tiêu đề section)                 │
│                                                                 │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐       │
│  │  [ảnh]   │  │  [ảnh]   │  │  [ảnh]   │  │  [ảnh]   │       │
│  │──────────│  │──────────│  │──────────│  │──────────│       │
│  │ Tên món  │  │ Tên món  │  │ Tên món  │  │ Tên món  │       │
│  │ Mô tả…   │  │ Mô tả…   │  │ Mô tả…   │  │ Mô tả…   │       │
│  │ 35.000đ  │  │ 30.000đ  │  │ 40.000đ  │  │ 35.000đ  │       │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘       │
│    .menu-card    4 cột Grid (auto-fit minmax 240px)             │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│  SECTION #about – GIỚI THIỆU                 [R2, R5]          │
│         Về Quán Cơm Thố Đại Nam  (h2)                          │
│    Đoạn văn mô tả lịch sử, cam kết vệ sinh, gạo đất thố…       │
│    (max-width: 750px, căn giữa)                                 │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│  SECTION #contact – LIÊN HỆ & ĐẶT BÀN       [R2, R3, R5]      │
│       Liên Hệ & Đặt Bàn  (h2)                                  │
│                                                                 │
│  ┌──────────────────────┐  ┌──────────────────────────────┐     │
│  │  Thông tin quán (h3) │  │  Form đặt bàn               │     │
│  │  📍 Địa chỉ: …       │  │  [label] Họ và tên          │     │
│  │  🕐 Giờ: 09:00–21:30 │  │  [input type=text]          │     │
│  │  📞 Hotline: …        │  │  [label] Số điện thoại      │     │
│  │                      │  │  [input type=tel]            │     │
│  │                      │  │  [label] Lời nhắn            │     │
│  │                      │  │  [textarea rows=4]           │     │
│  │                      │  │  [ Gửi Thông Tin ]   .btn   │     │
│  └──────────────────────┘  └──────────────────────────────┘     │
│    2 cột Grid (1fr 1fr)                                         │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│  FOOTER                                              [R5]       │
│  © 2026 Cơm Thố Đại Nam – Bài tập lớn FIT4014                  │
│  Phiên bản: v1.0.0                                              │
└─────────────────────────────────────────────────────────────────┘
```

**Chú thích:** Màu cam đậm `#d35400` = header/accent | Màu trắng `#fff` = text trên header | Chữ giá `#e74c3c` = nổi bật | Nền giới thiệu `#fff3e0` = ấm, phân vùng.

---

## 2. Wireframe Màn hình Hẹp (Mobile ≤ 768 px)

```
┌──────────────────────────┐
│  HEADER (sticky)   [R4]  │
│  🍚 CƠM THỐ ĐẠI NAM      │
│  [TC] [TĐ] [GT] [LH]    │  ← nav wrap, nhỏ hơn
└──────────────────────────┘

┌──────────────────────────┐
│  HERO                    │
│                   [R5]   │
│  Cơm Thố Nóng Hổi        │
│  h1 font 1.8rem          │
│  Từ 25.000đ…             │
│  [ Xem Thực Đơn Ngay ]   │
└──────────────────────────┘

┌──────────────────────────┐
│  THỰC ĐƠN         [R1]   │
│  ┌────────────────────┐  │
│  │  [ảnh full-width]  │  │
│  │  Cơm Thố Gà Nướng  │  │
│  │  Mô tả ngắn…       │  │
│  │  35.000đ           │  │
│  └────────────────────┘  │
│  ┌────────────────────┐  │
│  │  (thẻ 2)           │  │
│  └────────────────────┘  │
│  ┌────────────────────┐  │
│  │  (thẻ 3)           │  │
│  └────────────────────┘  │
│  ┌────────────────────┐  │
│  │  (thẻ 4)           │  │
│  └────────────────────┘  │
│  1 cột, stack dọc        │
└──────────────────────────┘

┌──────────────────────────┐
│  GIỚI THIỆU      [R2]    │
│  Về Quán…                │
│  Đoạn văn full-width     │
└──────────────────────────┘

┌──────────────────────────┐
│  LIÊN HỆ         [R3]    │
│  Thông tin quán          │
│  📍 Địa chỉ…             │
│  🕐 Giờ mở cửa…          │
│  📞 Hotline…             │
│  ─────────────────────── │
│  Form đặt bàn            │
│  Họ và tên               │
│  [________________________│
│  Số điện thoại           │
│  [________________________│
│  Lời nhắn                │
│  [________________________│
│  [________________________│
│  [ Gửi Thông Tin ]       │
│  2 vùng stack dọc (1 cột)│
└──────────────────────────┘

┌──────────────────────────┐
│  FOOTER                  │
│  © 2026 Cơm Thố Đại Nam  │
│  Phiên bản: v1.0.0       │
└──────────────────────────┘
```

---

## 3. Ánh xạ Vùng → Yêu cầu

| Vùng bố cục | Section | Yêu cầu |
|-------------|---------|---------|
| Navigation bar | `header` | R4 (điều hướng nhanh) |
| Hero banner | `#home` | R5 (trải nghiệm đọc) |
| Lưới thẻ món ăn | `#menu` | R1 (xem thực đơn & giá) |
| Giới thiệu quán | `#about` | R2 (giờ/địa chỉ – bổ sung), R5 |
| Thông tin quán (cột trái) | `#contact` | R2 (giờ mở cửa, địa chỉ) |
| Form liên hệ (cột phải) | `#contact` | R3 (liên hệ/đặt bàn) |
| Footer | `footer` | R5 (thông tin cơ bản) |

---

## 4. Sơ đồ Thư mục Dự án

```
Thiet_Ke_Web/
├── index.html              ← Trang chính duy nhất
├── README.md               ← Mô tả dự án, hướng dẫn chạy
├── AI_LOG.md               ← Nhật ký AI hỗ trợ
├── RELEASE_NOTES.md        ← Ghi chú phiên bản
│
├── css/
│   └── style.css           ← Toàn bộ CSS: variables, layout, component, responsive
│
├── images/                 ← Ảnh tải về nội bộ (từ Unsplash)
│   ├── hero-bg.jpg
│   ├── ga-nuong.jpg
│   ├── xa-xiu.jpg
│   ├── bo-xao.jpg
│   └── suon-nuong.jpg
│
└── docs/                   ← Tài liệu dự án
    ├── requirements.md     ← Yêu cầu R1-R5
    ├── wireframes.md       ← Sơ đồ wireframe
    ├── design-decisions.md ← Bảng quyết định
    ├── test-report.md      ← Báo cáo kiểm thử
    ├── SOURCES.md          ← Nguồn ảnh, giấy phép
    ├── BAO_CAO_A3.md       ← Báo cáo đầy đủ
    └── screenshots/        ← Ảnh chụp minh chứng
        ├── *-truoc-sua.*
        └── *-sau-sua.*
```
