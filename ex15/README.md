# Bài 15 — Máy tính đơn giản

Máy tính JavaScript có màn hình biểu thức/kết quả và bàn phím lưới bốn cột, năm hàng. Không dùng thư viện ngoài hoặc `eval`.

## Tệp và cách chạy

- `index.html`: màn hình và các nút bấm; nạp script ngay trước `</body>`.
- `css/style.css`: bố cục responsive, màu bằng biến CSS trong `:root`.
- `js/script.js`: xử lý chuột/bàn phím và phân tích biểu thức theo thứ tự ưu tiên.

Mở `index.html` bằng trình duyệt hoặc Live Server. Bài không dùng ảnh nên không có thư mục `images/`.

## Sử dụng và kiểm tra

Nhập số, dấu thập phân, `+`, `−`, `×`, `÷`, ngoặc và `%`; bấm `=` để tính, `C` để xóa hết. `%` chia giá trị đứng trước cho 100. Có thể dùng bàn phím: Enter tính, Esc xóa, Backspace xóa một ký tự.

Đã kiểm tra `12+8×3=36`, `0.1+0.2=0.3`, `(2+3)×4=20`, chia 0, xóa và tính tiếp từ kết quả nhỏ dạng khoa học. Bố cục được kiểm tra trên máy tính và màn hình cảm ứng 320, 390, 768px.

Tác giả và liên hệ: [Trương Quốc Nhật — applemeomeodev](https://github.com/applemeomeodev).
