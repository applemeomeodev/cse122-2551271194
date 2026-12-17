# Bài 26 — Form đăng ký CLB Lập trình Web

Đã đối chiếu trực tiếp [PDF LMS hiện hành](https://vietcodedi.id.vn/student/assignments/62/exam-pdf), bản cập nhật Bootstrap 6 ngày 10/12/2026.

## Yêu cầu và hành vi

- Khung `club-card` rộng tối đa 720px; header xanh lá và thân `p-7`.
- Form `row g-5`, `data-bs-validate`, trường `form-field`; hai cột `md:col-6` từ 768px.
- Họ tên, mã sinh viên, email; chọn lớp 64KTPM1/64KTPM2/64CNTT1/64HTTT1; radio HTML5 / CSS3, JavaScript, Bootstrap 6; mục tiêu và cam kết tham gia.
- Input/select/textarea dùng `form-control`; radio dùng `radio`, checkbox dùng `check`.
- Gửi hợp lệ hiện “Đăng ký thành công: Họ tên (Mã SV - Lớp) | Kỹ năng: …”; không tải lại trang. Nhập lại khôi phục các mặc định và ẩn thông báo.
- Kiểm tra thêm dữ liệu thiếu/sai email, bỏ cam kết và nhập chuỗi giống HTML: dữ liệu chỉ được hiển thị dạng chữ.

## Cấu trúc và cách chạy

- `css/style.css`
- `index.html`
- `js/script.js`

Bootstrap **6.0.0-alpha.2** được nạp CSS và JS bundle từ jsDelivr; JS Bootstrap có `type="module"`. CSS riêng nạp sau CSS Bootstrap. Chỉ có `images/` ở bài thực sự dùng ảnh; mọi đường dẫn tài nguyên là tương đối.

Mở `index.html` bằng Live Server của VS Code, có Internet để tải CDN. Không cần bước build hoặc cài package. Kiểm tra trên desktop và điện thoại; các tương tác được kiểm tra với CDN thật.

## Tác giả và liên hệ

- Trương Quốc Nhật — MSSV **2551271194**.
- GitHub/liên hệ: [applemeomeodev](https://github.com/applemeomeodev).
