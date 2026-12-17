# Bài 28 — Trình chiếu ảnh Carousel và Tabs

Đã đối chiếu trực tiếp [PDF LMS hiện hành](https://vietcodedi.id.vn/student/assignments/64/exam-pdf), bản cập nhật Bootstrap 6 ngày 10/12/2026.

## Yêu cầu và hành vi

- Container rộng tối đa 900px; `#trinh.carousel.carousel-overlay.slide`, ảnh cao 360px, `object-fit: cover`.
- Chú thích được dựng bằng tiện ích vị trí, nền đen 50%, chữ trắng; không dùng `carousel-caption` của Bootstrap 5.
- `carousel-overlay-controls` có nút Trước, ba chỉ mục và nút Tiếp; không dùng cấu trúc điều khiển cũ.
- Nav Pills có ba nút `data-bs-toggle="tab"`; các khung `#t1`, `#t2`, `#t3` chứa nội dung Giới thiệu/Lịch trình/Chi phí đúng đề.
- Bootstrap module xử lý Carousel và Tabs, không cần JavaScript riêng. Không bật tự chạy (đề cho phép tùy chọn).
- Kiểm tra nút Trước/Tiếp, cả ba chỉ mục, trạng thái ARIA và chuyển Tab bằng chuột/chạm.

## Cấu trúc và cách chạy

- `css/style.css`
- `images/1-vinh-ha-long.jpg`
- `images/2-son-doong.jpg`
- `images/3-thac-ban-gioc.jpg`
- `images/6-phong-nha.jpg`
- `index.html`

Bootstrap **6.0.0-alpha.2** được nạp CSS và JS bundle từ jsDelivr; JS Bootstrap có `type="module"`. CSS riêng nạp sau CSS Bootstrap. Chỉ có `images/` ở bài thực sự dùng ảnh; mọi đường dẫn tài nguyên là tương đối.

Mở `index.html` bằng Live Server của VS Code, có Internet để tải CDN. Không cần bước build hoặc cài package. Kiểm tra trên desktop và điện thoại; các tương tác được kiểm tra với CDN thật.

## Tác giả và liên hệ

- Trương Quốc Nhật — MSSV **2551271194**.
- GitHub/liên hệ: [applemeomeodev](https://github.com/applemeomeodev).
