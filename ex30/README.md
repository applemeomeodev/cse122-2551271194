# Bài 30 — Bảng điều khiển quản trị

Đã đối chiếu trực tiếp [PDF LMS hiện hành](https://vietcodedi.id.vn/student/assignments/66/exam-pdf), bản cập nhật Bootstrap 6 ngày 10/12/2026.

## Yêu cầu và hành vi

- Toàn màn hình: `container-fluid px-0 > row g-0 min-vh-100`; sidebar rộng 230px, `bg-inverse fg-white p-5`; main `col p-7`.
- Tiêu đề “Bảng điều khiển học phần Web”, nút “+ Thêm bài tập”; menu Tổng quan/Sinh viên/Bài tập/Báo cáo.
- Bốn thẻ `md:col-3`: Sinh viên 128/80% (primary), Đã nộp 96/75% (success), Chưa nộp 32/25% (warning), Điểm TB 7.8/78% (danger). Thanh tiến độ cao 6px, có role và aria-valuenow.
- Bốn chương và badge: Hoàn thành 100%, Đang học 85%, Đang học 70%, Mới mở 50%.
- Dưới 768px, sidebar chuyển lên trên và các thẻ xếp một cột. Bài giao diện HTML/CSS, không có JavaScript riêng hoặc xuất CSV ngoài đề; nút Thêm bài tập là thành phần giao diện mẫu.
- Kiểm tra chiều rộng sidebar, số liệu, màu, chiều cao/tỉ lệ progress và bố cục điện thoại.

## Cấu trúc và cách chạy

- `css/style.css`
- `index.html`

Bootstrap **6.0.0-alpha.2** được nạp CSS và JS bundle từ jsDelivr; JS Bootstrap có `type="module"`. CSS riêng nạp sau CSS Bootstrap. Chỉ có `images/` ở bài thực sự dùng ảnh; mọi đường dẫn tài nguyên là tương đối.

Mở `index.html` bằng Live Server của VS Code, có Internet để tải CDN. Không cần bước build hoặc cài package. Kiểm tra trên desktop và điện thoại; các tương tác được kiểm tra với CDN thật.

## Tác giả và liên hệ

- Trương Quốc Nhật — MSSV **2551271194**.
- GitHub/liên hệ: [applemeomeodev](https://github.com/applemeomeodev).
