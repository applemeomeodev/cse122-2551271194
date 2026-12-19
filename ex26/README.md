# Bài 26 — Form đăng ký CLB Lập trình Web

Đã đối chiếu trực tiếp [PDF LMS hiện hành](https://vietcodedi.id.vn/student/assignments/62/exam-pdf), bản cập nhật Bootstrap 6 ngày 10/12/2026.

## Yêu cầu và hành vi

- Khung `club-card` rộng tối đa 720px; header xanh lá và thân `p-7`.
- Form `row g-5`, `data-bs-validate`, trường `form-field`; hai cột `md:col-6` từ 768px.
- Họ tên, mã sinh viên, email; chọn lớp 64KTPM1/64KTPM2/64CNTT1/64HTTT1; radio HTML5 / CSS3, JavaScript, Bootstrap 6; mục tiêu và cam kết tham gia.
- Input/select/textarea dùng `form-control`; radio dùng `radio`, checkbox dùng `check`.
- Gửi hợp lệ hiện “Đăng ký thành công: Họ tên (Mã SV - Lớp) | Kỹ năng: …”; không tải lại trang. Nhập lại khôi phục các mặc định và ẩn thông báo.
- Kiểm tra thêm dữ liệu thiếu/sai email, bỏ cam kết và nhập chuỗi giống HTML: dữ liệu chỉ được hiển thị dạng chữ.

## Checklist đối chiếu

- [x] Bootstrap 6.0.0-alpha.2 qua CDN; bundle dạng module đặt trước script riêng.
- [x] Body bg-1/py-7, club-card tối đa 720px, header và thân p-7 đúng đề.
- [x] Form #frmClb row g-5/data-bs-validate; form-field và md:col-6 cho hai hàng đầu.
- [x] Đúng ID, placeholder mã SV 2251172001 và bốn lớp 64KTPM1/64KTPM2/64CNTT1/64HTTT1.
- [x] Kỹ năng yêu thích: HTML5 / CSS3 mặc định, JavaScript, Bootstrap 6; nhóm d-flex/flex-wrap/gap-7.
- [x] Mục tiêu tham gia có textarea.form-control, rows="3" và placeholder đúng nội dung.
- [x] Cam kết checked/required, đúng nhãn; nút Nhập lại và Đăng ký ngay đúng lớp.
- [x] #ketQua alert/theme-success/mt-5/mb-0/d-none, role="alert"; đúng mẫu thông báo và reset.
- [x] CSS có flex-wrap, biến :root và chế độ tối tự theo thiết bị.
- [x] Tách validateForm/renderKetQua/resetForm; kiểm tra null khi khởi tạo, dùng textContent để hiện dữ liệu an toàn.
- [x] README riêng có tác giả/liên hệ và ảnh demo.

## Ảnh demo

![Bài 26 — giao diện sáng trên máy tính](screenshots/desktop-light.png)

![Bài 26 — giao diện tối trên máy tính](screenshots/desktop-dark.png)

## Cấu trúc và cách chạy

- `css/style.css`
- `index.html`
- `js/script.js`
- `screenshots/`: ảnh demo cho README, trang chính không sử dụng ảnh.

Bootstrap **6.0.0-alpha.2** được nạp CSS và JS bundle từ jsDelivr; JS Bootstrap có `type="module"`. CSS riêng nạp sau CSS Bootstrap. Chỉ có `images/` ở bài thực sự dùng ảnh; mọi đường dẫn tài nguyên là tương đối.

Mở `index.html` bằng Live Server của VS Code, có Internet để tải CDN. Không cần bước build hoặc cài package. Kiểm tra trên desktop và điện thoại; các tương tác được kiểm tra với CDN thật.

## Kiểm tra bản sửa

Đã kiểm tra CDN thật, đủ trường/nhãn/lựa chọn theo đề, dữ liệu thiếu/sai email/bỏ cam kết bị chặn, thông báo gửi hợp lệ đúng mẫu và không tải lại trang. Nhập lại khôi phục mặc định và ẩn kết quả; chuỗi HTML được hiển thị dạng chữ. Đã thử khởi tạo khi thiếu form, không báo lỗi. Giao diện sáng đã kiểm tra ở 320/375/390/767/768/1024/1280px; giao diện tối ở 320/390/1280px, gồm mũi tên select ở chế độ tối.

## Tác giả và liên hệ (Author / Contact)

- Trương Quốc Nhật — MSSV **2551271194**.
- GitHub/liên hệ: [applemeomeodev](https://github.com/applemeomeodev).
