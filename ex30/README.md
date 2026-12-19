# Bài 30 — Bảng điều khiển quản trị

Đã đối chiếu trực tiếp [PDF LMS hiện hành](https://vietcodedi.id.vn/student/assignments/66/exam-pdf), bản cập nhật Bootstrap 6 ngày 10/12/2026.

## Yêu cầu và hành vi

- Toàn màn hình: `container-fluid px-0 > row g-0 min-vh-100`; sidebar rộng 230px, `bg-inverse fg-white p-5`; main `col p-7`.
- Tiêu đề “Bảng điều khiển học phần Web”, nút “+ Thêm bài tập”; menu Tổng quan/Sinh viên/Bài tập/Báo cáo.
- Bốn thẻ `md:col-3`: Sinh viên 128/80% (primary), Đã nộp 96/75% (success), Chưa nộp 32/25% (warning), Điểm TB 7.8/78% (danger). Thanh tiến độ cao 6px, có role và aria-valuenow.
- Bốn chương và badge: Hoàn thành 100%, Đang học 85%, Đang học 70%, Mới mở 50%.
- Dưới 768px, sidebar chuyển lên trên và các thẻ xếp một cột. Bài giao diện HTML/CSS, không có JavaScript riêng hoặc xuất CSV ngoài đề; nút Thêm bài tập là thành phần giao diện mẫu.
- Kiểm tra chiều rộng sidebar, số liệu, màu, chiều cao/tỉ lệ progress và bố cục điện thoại.

## Checklist đối chiếu bài 30

- [x] CSS và JS bundle Bootstrap 6.0.0-alpha.2 qua CDN; JS dùng type="module".
- [x] Khung container-fluid/row g-0/min-vh-100, sidebar 230px và main.col.p-7.
- [x] Menu Tổng quan/Sinh viên/Bài tập/Báo cáo, đúng lớp active và aria-current.
- [x] Tiêu đề, nút + Thêm bài tập, bốn KPI và màu theme-* đúng đặc tả.
- [x] Progress cao 6px, đúng 80/75/25/78%, có role, aria-valuenow và aria-valuetext.
- [x] Danh sách chương và huy hiệu 100/85/70/50% đúng đề.
- [x] CSS riêng có justify-content, align-items, biến :root và prefers-color-scheme: dark.
- [x] Không tạo JS riêng hoặc ảnh ngoài yêu cầu; không có phần xuất CSV.
- [x] Có cấu trúc tệp, hướng dẫn chạy và tác giả/liên hệ.

Chế độ tối tự theo thiết lập hệ điều hành/trình duyệt, không thêm nút vào giao diện. Nút + Thêm bài tập là thành phần giao diện mẫu theo đề, không tạo dữ liệu trên máy chủ.

## Cấu trúc và cách chạy

- `css/style.css`
- `index.html`

Bootstrap **6.0.0-alpha.2** được nạp CSS và JS bundle từ jsDelivr; JS Bootstrap có `type="module"`. CSS riêng nạp sau CSS Bootstrap. Chỉ có `images/` ở bài thực sự dùng ảnh; mọi đường dẫn tài nguyên là tương đối.

Mở `index.html` bằng Live Server của VS Code, có Internet để tải CDN. Không cần bước build hoặc cài package. Kiểm tra trên desktop và điện thoại; các tương tác được kiểm tra với CDN thật.

## Kiểm tra bản sửa

Đã kiểm tra CDN thật, kích thước sidebar, số cột, dữ liệu và tỉ lệ progress, thuộc tính ARIA, không tràn ngang. Kiểm tra giao diện sáng ở 320/375/390/767/768/1024/1280px và giao diện tối ở 320/390/1280px; chữ nội dung và nhãn KPI đạt tương phản tối thiểu 4.5:1.

## Tác giả và liên hệ (Author / Contact)

- Trương Quốc Nhật — MSSV **2551271194**.
- GitHub/liên hệ: [applemeomeodev](https://github.com/applemeomeodev).
