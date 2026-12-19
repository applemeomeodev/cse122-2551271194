# Bài 28 — Trình chiếu ảnh Carousel và Tabs

Đã đối chiếu trực tiếp [PDF LMS hiện hành](https://vietcodedi.id.vn/student/assignments/64/exam-pdf), bản cập nhật Bootstrap 6 ngày 10/12/2026.

## Yêu cầu và hành vi

- Container rộng tối đa 900px; `#trinh.carousel.carousel-overlay.slide`, ảnh cao 360px, `object-fit: cover`.
- Chú thích được dựng bằng tiện ích vị trí, nền đen 50%, chữ trắng; không dùng `carousel-caption` của Bootstrap 5.
- `carousel-overlay-controls` có nút Trước, ba chỉ mục và nút Tiếp; không dùng cấu trúc điều khiển cũ.
- Nav Pills có ba nút `data-bs-toggle="tab"`; các khung `#t1`, `#t2`, `#t3` chứa nội dung Giới thiệu/Lịch trình/Chi phí đúng đề.
- Bootstrap module xử lý Carousel và Tabs, không cần JavaScript riêng. Không bật tự chạy (đề cho phép tùy chọn).
- Kiểm tra nút Trước/Tiếp, cả ba chỉ mục, trạng thái ARIA và chuyển Tab bằng chuột/chạm.

## Checklist đối chiếu bài 28

- [x] Bootstrap 6.0.0-alpha.2 qua CDN; JS bundle dùng type="module".
- [x] Nền bg-1; container max-width 900px; h1 text-center/fg-primary/fw-bold.
- [x] Carousel #trinh có carousel-overlay, slide, rounded, overflow-hidden và shadow.
- [x] Ba ảnh cao 360px, object-fit: cover, có alt/width/height đúng ảnh gốc.
- [x] Chú thích h5 và mô tả đúng đề, dùng tiện ích vị trí/nền/chữ thay carousel-caption.
- [x] Carousel overlay controls đặt sau carousel-inner; đúng nút/icon và ba chỉ mục.
- [x] Nav Pills được bọc căn giữa mt-9, data-bs-toggle="tab", target #t1/#t2/#t3.
- [x] Tab Content đúng lớp và nội dung; không dùng fade.
- [x] CSS riêng có justify-content, biến :root và prefers-color-scheme: dark.
- [x] Không có JavaScript riêng hoặc bootstrap global; Bootstrap module xử lý các tương tác.
- [x] README có mô tả riêng, đường dẫn chạy, tác giả/liên hệ và cấu trúc tệp.

Chế độ tối tự theo thiết lập hệ điều hành/trình duyệt. Thư mục images chỉ giữ ba ảnh thực sự được dùng trong Carousel.

## Cấu trúc và cách chạy

- `css/style.css`
- `images/1-vinh-ha-long.jpg`
- `images/2-son-doong.jpg`
- `images/3-thac-ban-gioc.jpg`
- `index.html`

Bootstrap **6.0.0-alpha.2** được nạp CSS và JS bundle từ jsDelivr; JS Bootstrap có `type="module"`. CSS riêng nạp sau CSS Bootstrap. Chỉ có `images/` ở bài thực sự dùng ảnh; mọi đường dẫn tài nguyên là tương đối.

Mở `index.html` bằng Live Server của VS Code, có Internet để tải CDN. Không cần bước build hoặc cài package. Kiểm tra trên desktop và điện thoại; các tương tác được kiểm tra với CDN thật.

## Kiểm tra bản sửa

Đã kiểm tra CDN thật, cấu trúc và nội dung Carousel/Tabs, kích thước/đường dẫn ba ảnh, chỉ mục và trạng thái ARIA, chuyển Tab bằng chuột/chạm/bàn phím, không tràn ngang. Giao diện sáng đã kiểm tra ở 320/375/390/767/768/1024/1280px; giao diện tối ở 320/390/1280px. Không có lỗi JavaScript; chữ nội dung và khung Tab đạt tương phản tối thiểu 4.5:1.

## Tác giả và liên hệ (Author / Contact)

- Trương Quốc Nhật — MSSV **2551271194**.
- GitHub/liên hệ: [applemeomeodev](https://github.com/applemeomeodev).
