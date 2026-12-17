# Bài 25 — Trang du lịch với Navbar và Grid

Trang CSE.TLU Travel theo đề Bootstrap 6.0.0-alpha.2: Navbar có Drawer, Hero “Khám phá Việt Nam”, ba Card địa danh và footer.

## Tệp và cách chạy

- `index.html`: nội dung; CSS và JS Bootstrap 6.0.0-alpha.2 qua CDN, JS có `type="module"`.
- `css/style.css`: ảnh Card cao 180px và `object-fit: cover`.
- `images/`: ba ảnh địa danh từ tư liệu bài tập, gọi bằng đường dẫn tương đối.

Mở bằng Live Server và có kết nối Internet để tải CDN. Không cần JavaScript tự viết; Drawer dùng module Bootstrap.

## Bố cục và kiểm tra

Navbar mở rộng từ 1024px (`lg:navbar-expand`), thu vào Drawer bên phải dưới ngưỡng này. Lưới `row g-7` với ba `md:col-4` hiển thị ba cột từ 768px và một cột bên dưới. Card dùng `h-100 shadow-sm`, nút dùng `btn-outline theme-primary`.

Đã kiểm tra CDN thật, ảnh, kích thước Card, không tràn ngang và Drawer bằng chuột, chạm, Escape ở các chiều rộng 320, 390, 767, 768, 1023, 1024, 1280px.

Tài liệu thư viện: [Bootstrap 6 Navbar](https://getbootstrap.com/docs/6.0/components/navbar/) và [Drawer](https://getbootstrap.com/docs/6.0/components/drawer/).

Tác giả và liên hệ: [Trương Quốc Nhật — applemeomeodev](https://github.com/applemeomeodev).
