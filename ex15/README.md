# Bài 15 — Máy tính đơn giản

Máy tính JavaScript có màn hình biểu thức/kết quả và bàn phím lưới bốn cột, năm hàng. Không dùng thư viện ngoài hoặc `eval`.

Đã đối chiếu trực tiếp [PDF bài 15 trên LMS](https://vietcodedi.id.vn/student/assignments/51/exam-pdf): vỏ rộng 320px, nền `#111827`, bo góc 16px, bóng `0 20px 50px rgba(0,0,0,0.5)`; màn hình nền `#022c22`, chữ `#4ade80`, monospace, căn phải; kết quả 34px. Vỏ thu nhỏ vừa màn hình khi điện thoại không đủ 320px cộng phần lề.

## Tệp và cách chạy

- `index.html`: màn hình và các nút bấm; nạp script ngay trước `</body>`.
- `css/style.css`: bố cục responsive, màu bằng biến CSS trong `:root`.
- `js/script.js`: xử lý chuột/bàn phím và phân tích biểu thức theo thứ tự ưu tiên.

Mở `index.html` bằng trình duyệt hoặc Live Server. Bài không dùng ảnh nên không có thư mục `images/`.

## Sử dụng và kiểm tra

Nhập số, dấu thập phân, `+`, `−`, `×`, `÷`, ngoặc và `%`; bấm `=` để tính, `C` để xóa hết. `%` chia giá trị đứng trước cho 100. Có thể dùng bàn phím: Enter tính, Esc xóa, Backspace xóa một ký tự.

Đã kiểm tra `12+8×3=36`, `0.1+0.2=0.3`, `(2+3)×4=20`, chia 0, ngoặc sai, xóa và tính tiếp từ kết quả nhỏ dạng khoa học. Đã kiểm tra các thông số giao diện, lưới bốn cột/năm hàng và responsive ở 320, 390, 650, 651, 768, 1280px.

Tác giả và liên hệ: [Trương Quốc Nhật — applemeomeodev](https://github.com/applemeomeodev).
