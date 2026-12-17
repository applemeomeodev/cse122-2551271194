# Bài 18 — Bông điên điển

Trang bài viết theo [PDF bài 18 trên LMS](https://vietcodedi.id.vn/student/assignments/54/exam-pdf). Tiêu đề cam `#E65100` cỡ 30px, dòng phụ trong `h1 span` bằng `0.6em` và nét thường. Phần bài viết dùng Grid `2fr 1fr`, gap 24px; ảnh ở cột phải, bo góc 8px. Drop cap chỉ áp dụng cho đoạn đầu bằng `p:first-of-type::first-letter`, cỡ 3rem.

Khối “Hương vị miền Nam” có viền `2px solid #2E7D32`, nền `#f4fbf4`, tiêu đề xanh in nghiêng và bảy mục trong danh sách hai cột. Mục đầu gồm “Bánh tráng Mỹ Lồng, bánh phồng Sơn Đốc”. Trên màn hình từ 650px trở xuống, bài viết và danh sách chuyển sang một cột.

## Tệp và cách chạy

- `index.html`: nội dung bài viết và bảy món ăn.
- `css/style.css`: bố cục, kiểu chữ và biến màu trong `:root`.
- `images/flower.jpg`: ảnh hoa từ tư liệu bài tập. Đây là nguyên dữ liệu ảnh `Diendien.jpg`, đổi tên sang tiếng Anh và chữ thường theo quy ước nộp bài.

Mở `index.html` bằng trình duyệt hoặc Live Server. Trang tĩnh không cần JavaScript.

Đã kiểm tra nguyên văn hai đoạn, bảy mục trong danh sách, ảnh, tỉ lệ cột, cỡ chữ, drop cap, màu, viền và đường dẫn. Bố cục không tràn ngang ở 320, 390, 650, 651, 768, 1280px.

Tác giả và liên hệ: [Trương Quốc Nhật — applemeomeodev](https://github.com/applemeomeodev).
