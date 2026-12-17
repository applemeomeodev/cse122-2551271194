# Bài 27 — Danh lam thắng cảnh với Card, Dialog và Accordion

Đã đối chiếu trực tiếp [PDF LMS hiện hành](https://vietcodedi.id.vn/student/assignments/63/exam-pdf), bản cập nhật Bootstrap 6 ngày 10/12/2026.

## Yêu cầu và hành vi

- Ba Card trong `row g-7`, cột `sm:col-6 lg:col-4`; ảnh cao 175px, `object-fit: cover`; Card `h-100 shadow-sm`.
- Nút `btn-solid theme-danger mt-auto w-100` mang `data-title` và `data-info`.
- `dialog#md` với `dialog-header`, `dialog-body#mdBody`, `dialog-footer`; sự kiện `show.bs.dialog` cập nhật `#mdTitle` và `#mdBody` theo nút bấm.
- Accordion `#ac` dùng hai `details.accordion-item[name=ac]`, mục đầu mở sẵn; summary có SVG; trình duyệt tự đóng mục còn lại.
- Lịch trình và giá trong hộp thoại là dữ liệu minh họa cho bài thực hành.
- Kiểm tra cả ba nút Chi tiết, nút đóng, Escape, accordion và thao tác chạm.

## Cấu trúc và cách chạy

- `css/style.css`
- `images/2-son-doong.jpg`
- `images/5-mekong.jpg`
- `images/6-phong-nha.jpg`
- `index.html`
- `js/script.js`

Bootstrap **6.0.0-alpha.2** được nạp CSS và JS bundle từ jsDelivr; JS Bootstrap có `type="module"`. CSS riêng nạp sau CSS Bootstrap. Chỉ có `images/` ở bài thực sự dùng ảnh; mọi đường dẫn tài nguyên là tương đối.

Mở `index.html` bằng Live Server của VS Code, có Internet để tải CDN. Không cần bước build hoặc cài package. Kiểm tra trên desktop và điện thoại; các tương tác được kiểm tra với CDN thật.

## Tác giả và liên hệ

- Trương Quốc Nhật — MSSV **2551271194**.
- GitHub/liên hệ: [applemeomeodev](https://github.com/applemeomeodev).
