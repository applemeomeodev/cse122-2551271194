# Bài 29 — Bảng kết quả học tập

Đã đối chiếu trực tiếp [PDF LMS hiện hành](https://vietcodedi.id.vn/student/assignments/65/exam-pdf), bản cập nhật Bootstrap 6 ngày 10/12/2026.

## Yêu cầu và hành vi

- `container > card.shadow-sm > card-body.p-7`; tiêu đề “Bảng kết quả học tập” và `badge badge-lg theme-primary` ghi “Học kỳ 2 - 2026”.
- Bảng trong `table-responsive`, có `table-striped table-hover align-middle`; thead dùng `data-bs-theme="dark"`.
- Đúng năm sinh viên và điểm trong đề: Nguyễn Văn An 8.6; Trần Thị Bình 7.9; Lê Hoàng Cường 6.5; Phạm Minh Dũng 4.2; Hoàng Thu Hà 9.1. Mã SV/lớp theo PDF.
- Badge `theme-success` cho Đạt, `theme-warning` cho Thi lại; không dùng `bg-*` để tô badge.
- Phân trang Trước/1/2/3/Sau; trang 1 active, Trước disabled lúc đầu. JavaScript module riêng thực hiện phần khuyến khích của đề: chuyển lớp active/aria-current và trạng thái Trước/Sau. Bảng giữ nguyên năm dòng mẫu; không bổ sung danh sách 42 bản ghi ngoài đề.
- Kiểm tra cuộn ngang riêng của bảng trên điện thoại, không tràn cả trang.

## Cấu trúc và cách chạy

- `css/style.css`
- `index.html`
- `js/script.js`

Bootstrap **6.0.0-alpha.2** được nạp CSS và JS bundle từ jsDelivr; JS Bootstrap có `type="module"`. CSS riêng nạp sau CSS Bootstrap. Chỉ có `images/` ở bài thực sự dùng ảnh; mọi đường dẫn tài nguyên là tương đối.

Mở `index.html` bằng Live Server của VS Code, có Internet để tải CDN. Không cần bước build hoặc cài package. Kiểm tra trên desktop và điện thoại; các tương tác được kiểm tra với CDN thật.

## Tác giả và liên hệ

- Trương Quốc Nhật — MSSV **2551271194**.
- GitHub/liên hệ: [applemeomeodev](https://github.com/applemeomeodev).
