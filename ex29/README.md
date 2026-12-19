# Bài 29 — Bảng kết quả học tập

Đã đối chiếu trực tiếp [PDF LMS hiện hành](https://vietcodedi.id.vn/student/assignments/65/exam-pdf), bản cập nhật Bootstrap 6 ngày 10/12/2026.

## Yêu cầu và hành vi

- `container > card.shadow-sm > card-body.p-7`; tiêu đề “Bảng kết quả học tập” và `badge badge-lg theme-primary` ghi “Học kỳ 2 - 2026”.
- Bảng trong `table-responsive`, có `table-striped table-hover align-middle`; thead dùng `data-bs-theme="dark"`.
- Đúng năm sinh viên và điểm trong đề: Nguyễn Văn An 8.6; Trần Thị Bình 7.9; Lê Hoàng Cường 6.5; Phạm Minh Dũng 4.2; Hoàng Thu Hà 9.1. Mã SV/lớp theo PDF.
- Badge `theme-success` cho Đạt, `theme-warning` cho Thi lại; không dùng `bg-*` để tô badge.
- Phân trang Trước/1/2/3/Sau; trang 1 active, Trước disabled lúc đầu. JavaScript module riêng thực hiện phần khuyến khích của đề: chuyển lớp active/aria-current và trạng thái Trước/Sau. Bảng giữ nguyên năm dòng mẫu; không bổ sung danh sách 42 bản ghi ngoài đề.
- Kiểm tra cuộn ngang riêng của bảng trên điện thoại, không tràn cả trang.

## Checklist đối chiếu

- [x] Bootstrap 6.0.0-alpha.2 qua CDN, JS dùng type="module".
- [x] Card/body p-7, nền bg-1, tiêu đề và badge học kỳ đúng đặc tả.
- [x] Đúng năm sinh viên, mã SV, lớp, điểm và trạng thái trong đề.
- [x] Thead data-bs-theme="dark", badge theme-success/theme-warning, cột Điểm TB.
- [x] li.page-item > a.page-link, nhãn Trước/Sau, ba trang 1/2/3 cố định, active/disabled và aria-current.
- [x] CSS riêng có biến :root, prefers-color-scheme: dark, justify-content và align-items.
- [x] README đầy đủ thông tin tác giả/liên hệ và ảnh demo.

Chế độ tối tự theo hệ điều hành/trình duyệt, không thêm nút vào trang. Bảng cuộn ngang riêng trên điện thoại.

## Ảnh demo

Giao diện sáng trên máy tính:

![Bài 29 — giao diện sáng trên máy tính](screenshots/desktop-light.png)

Giao diện tối trên máy tính:

![Bài 29 — giao diện tối trên máy tính](screenshots/desktop-dark.png)

Giao diện điện thoại:

![Bài 29 — giao diện điện thoại](screenshots/mobile-light.png)

Trên điện thoại, cuộn ngang trong vùng bảng để xem đủ các cột.

## Cấu trúc và cách chạy

- `css/style.css`
- `index.html`
- `js/script.js`
- `screenshots/`: ảnh minh họa README, không phải tài nguyên ảnh của giao diện.

Bootstrap **6.0.0-alpha.2** được nạp CSS và JS bundle từ jsDelivr; JS Bootstrap có `type="module"`. CSS riêng nạp sau CSS Bootstrap. Chỉ có `images/` ở bài thực sự dùng ảnh; mọi đường dẫn tài nguyên là tương đối.

Mở `index.html` bằng Live Server của VS Code, có Internet để tải CDN. Không cần bước build hoặc cài package. Kiểm tra trên desktop và điện thoại; các tương tác được kiểm tra với CDN thật.

## Kiểm tra bản sửa

Đã kiểm tra CDN thật, dữ liệu năm sinh viên, active/disabled/aria-current của phân trang, thao tác bằng chuột và bàn phím, cuộn bảng trên điện thoại và không tràn cả trang. Giao diện sáng đã kiểm tra ở 320/375/390/767/768/1024/1280px; giao diện tối ở 320/390/1280px. Không có lỗi JavaScript; chữ nội dung/bảng đạt tương phản tối thiểu 4.5:1.

## Tác giả và liên hệ (Author / Contact)

- Trương Quốc Nhật — MSSV **2551271194**.
- GitHub/liên hệ: [applemeomeodev](https://github.com/applemeomeodev).
