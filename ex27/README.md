# Bài 27 — Danh lam thắng cảnh với Card, Dialog và Accordion

Đã đối chiếu trực tiếp [PDF LMS hiện hành](https://vietcodedi.id.vn/student/assignments/63/exam-pdf), bản cập nhật Bootstrap 6 ngày 10/12/2026.

## Yêu cầu và hành vi

- Ba Card trong `row g-7`, cột `sm:col-6 lg:col-4`; ảnh cao 175px, `object-fit: cover`; Card `h-100 shadow-sm`.
- Nút `btn-solid theme-danger mt-auto w-100` mang `data-title` và `data-info`.
- `dialog#md` với `dialog-header`, `dialog-body#mdBody`, `dialog-footer`; sự kiện `show.bs.dialog` cập nhật `#mdTitle` và `#mdBody` theo nút bấm.
- Accordion `#ac` dùng hai `details.accordion-item[name=ac]`, mục đầu mở sẵn; summary có SVG; trình duyệt tự đóng mục còn lại.
- Lịch trình và giá trong hộp thoại là dữ liệu minh họa cho bài thực hành.
- Kiểm tra cả ba nút Chi tiết, nút đóng, Escape, accordion và thao tác chạm.

## Checklist đối chiếu

- [x] Bootstrap 6.0.0-alpha.2; bundle và JS riêng đều type="module".
- [x] Nền bg-1, tiêu đề h2 text-center/fg-danger, ba cột sm:col-6 lg:col-4 và row g-7.
- [x] Ảnh cao 175px, object-fit: cover, đủ alt/width/height/loading/decoding.
- [x] Tên và mô tả ba Card, card-text/fg-3, nút btn-solid/theme-danger/mt-auto/w-100 đúng đề.
- [x] Dialog #md có header/body/footer, #mdTitle/#mdBody, cập nhật bằng show.bs.dialog và data-title/data-info.
- [x] Accordion #ac gồm details[name=ac], summary có SVG, mục đầu open; mở một mục tự đóng mục kia.
- [x] Hai nội dung FAQ đúng lời đề; không còn nút Đặt ngay hoặc handler #book-button ngoài yêu cầu.
- [x] JS có hàm renderPlace và hàm khởi tạo kiểm tra phần tử null.
- [x] Biến :root, chế độ tối tự theo thiết bị, hover Card và giảm chuyển động theo tùy chọn hệ điều hành.
- [x] README riêng có hướng dẫn, tác giả/liên hệ và ảnh demo.

## Ảnh demo

![Bài 27 trên máy tính, giao diện sáng](screenshots/desktop-light.png)

![Bài 27 trên máy tính, giao diện tối](screenshots/desktop-dark.png)

## Cấu trúc và cách chạy

- `css/style.css`
- `images/2-son-doong.jpg`
- `images/5-mekong.jpg`
- `images/6-phong-nha.jpg`
- `index.html`
- `js/script.js`
- `screenshots/`: ảnh demo của README, không dùng trong giao diện chính.

Bootstrap **6.0.0-alpha.2** được nạp CSS và JS bundle từ jsDelivr; JS Bootstrap có `type="module"`. CSS riêng nạp sau CSS Bootstrap. Chỉ có `images/` ở bài thực sự dùng ảnh; mọi đường dẫn tài nguyên là tương đối.

Mở `index.html` bằng Live Server của VS Code, có Internet để tải CDN. Không cần bước build hoặc cài package. Kiểm tra trên desktop và điện thoại; các tương tác được kiểm tra với CDN thật.

## Kiểm tra bản sửa

Đã kiểm tra CDN thật, đúng ba Card/ảnh/nội dung, mở cả ba dialog và đóng bằng nút/Escape, accordion chỉ mở một mục, thao tác chạm và không tràn ngang. Giao diện sáng đã kiểm tra ở 320/390/575/576/768/1024/1280px; giao diện tối ở 320/390/1280px. Đã thử trường hợp DOM không có dialog: module khởi tạo không báo lỗi. Chữ Card/mô tả đạt tương phản tối thiểu 4.5:1 ở cả hai chế độ.

## Tác giả và liên hệ (Author / Contact)

- Trương Quốc Nhật — MSSV **2551271194**.
- GitHub/liên hệ: [applemeomeodev](https://github.com/applemeomeodev).
