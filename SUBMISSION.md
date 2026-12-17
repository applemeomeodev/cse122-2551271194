# Bài thực hành 12–30

19 bài được đặt riêng trong `ex12/` đến `ex30/`. Bài 15, 18 và 25–30 đã đối chiếu trực tiếp PDF LMS hiện hành; các bài còn lại đang chờ đối chiếu bản đề hiện hành. Bài 18, 25 và 28 có index.html, css/style.css và images/; bài 18 không dùng JavaScript, bài 25 và 28 chỉ nạp bundle Bootstrap qua CDN. Bài 30 không có JavaScript riêng và không dùng ảnh. Bài 26, 27, 29 có JavaScript riêng để xử lý tương tác. Bài 15 có thêm js/script.js và không dùng ảnh. Mỗi bài mở trực tiếp qua `exN/index.html`, hoặc chạy bằng Live Server trong VS Code. Mục lục ở `index.html` tại gốc repository liên kết đủ 30 bài.

## Cấu trúc bắt buộc

```text
exN/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/                 # chỉ có ở bài dùng ảnh
```

- Có `images/`: bài **12, 13, 14, 18, 19, 20, 21, 23, 25, 27, 28**. Ảnh nền, biểu tượng và ảnh chữ số cũng là tài nguyên ảnh.
- Không có `images/`: bài **15, 16, 17, 22, 24, 26, 29, 30**.
- Bài **18** chỉ có HTML, CSS và ảnh, không có JavaScript rỗng. Bài **25, 28, 30** chỉ dùng JS bundle Bootstrap qua CDN, không cần `js/script.js`. Cây thư mục trên có `js/` khi bài thực sự cần mã JavaScript riêng.
- HTML khai báo `lang="vi"`, UTF-8 và viewport. CSS và JavaScript được tách riêng; không dùng bảng để dàn trang. Bảng ở bài 29 dùng để trình bày dữ liệu sinh viên.
- Đường dẫn HTML là tương đối: `css/style.css`, `js/script.js`, `images/ten-anh`. Ảnh nền trong CSS được tham chiếu bằng `../images/ten-anh` vì tính từ vị trí file CSS.
- Bài **25–30** dùng **Bootstrap 6.0.0-alpha.2 qua CDN**, JS bundle dạng module, theo đề LMS cập nhật ngày 10/12/2026. Cần Internet để tải thư viện. Bài 12–24 không dùng Bootstrap.
- Dữ liệu tài khoản, đăng ký CLB, đặt tour, danh sách sinh viên và thống kê là dữ liệu minh họa trong trình duyệt. Không có máy chủ tiếp nhận đăng ký hoặc dịch vụ đặt chỗ.

## Đối chiếu yêu cầu từng bài

| Bài | Nội dung và hành vi cần trình bày khi demo |
| --- | --- |
| 12 | Nhập ngày/tháng/năm, bấm In lịch; hiện năm, tháng, ngày, thứ và lời chào theo giờ. Kiểm tra ngày không tồn tại và năm nhuận. Dùng `Date`, `getDay`, `getMonth`, `getHours`, `addEventListener`; nền `Nen.gif`. |
| 13 | Đồng hồ `hh:mm:ss` tự cập nhật mỗi giây bằng `setInterval`; sáu ảnh chữ số `00.gif`–`09.gif`, hai ảnh `haicham.gif`; nền đen, lời chào đỏ theo buổi. |
| 14 | Sáu kỳ quan: Vịnh Hạ Long, Sơn Đoòng, Bản Giốc, Fansipan, ĐBSCL, Phong Nha. Dải xanh lá chữ vàng, dẫn nhập xanh in nghiêng, số thứ tự, ảnh có đủ bốn cạnh viền xanh; ảnh/chữ so le giữa các khối chẵn/lẻ trên máy tính. |
| 15 | Theo PDF LMS: vỏ 320px, bo 16px, bóng 0 20px 50px rgba(0,0,0,0.5); màn hình #022c22, chữ #4ade80, kết quả 34px. Lưới 4 cột × 5 hàng, số 0 chiếm 2 cột; `=`, `C`, `%`, dấu ngoặc và tính toán an toàn; script trước cuối body. |
| 16 | Thêm/xóa việc, bấm nhãn hoặc checkbox để đổi trạng thái, gạch ngang việc xong; cập nhật số việc còn lại, không tải lại trang. |
| 17 | Bấm Đăng ký để kiểm tra họ tên không rỗng, email đúng định dạng, mật khẩu ít nhất 6 ký tự, xác nhận phải khớp. Sai: viền đỏ và lỗi ngay dưới ô; đúng: viền xanh và dấu ✓. Chặn gửi khi sai. |
| 18 | Theo PDF LMS: h1 30px với span 0.6em/400, Grid 2fr 1fr/gap 24px, drop cap 3rem chỉ đoạn đầu, ảnh bo 8px. Aside viền xanh 2px, nền #f4fbf4, bảy mục hai cột; mục đầu có cả Bánh tráng Mỹ Lồng và bánh phồng Sơn Đốc. Không dùng JS. |
| 19 | Ảnh Mũi Né bên trái khoảng 1/3; tiêu đề vàng có bóng; nội dung viền cam nét đứt; Phan Thiết, Hòn Rơm in đậm màu đỏ. |
| 20 | Đủ 13 nút Gray, Xray, Invert, FlipH, FlipV, Glow, Shadow, Bold Shadow, DropShadow, Blur, Wave, Mask, Alpha. Bấm đổi hiệu ứng ngay; nút chọn nổi bật; Wave dùng bộ lọc SVG, các hiệu ứng còn lại dùng CSS hiện đại. |
| 21 | Bốn vùng banner/menu/nội dung/quảng cáo; ảnh logo, nền banner và hai quảng cáo; menu con nền vàng. Grid/Flex, màn hình hẹp chuyển một cột. |
| 22 | Nút gạt Sáng/Tối thêm/bỏ `.toi` trên body. Màu khai báo bằng biến trong `:root`, ghi đè trong `.toi`; chuyển màu bằng transition. |
| 23 | Lưới sáu ảnh, bo góc và bóng; hover/focus phóng ảnh 1.12 lần và hiện tên với gradient đen mờ; transition 0.4 giây. Trên điện thoại hiển thị tên ảnh sẵn. |
| 24 | Ba gói Starter/Pro/Team, nhãn, tên, giá, quyền lợi và nút đăng ký; gói Pro nổi bật bằng viền, vị trí và bóng. |
| 25 | Theo đề LMS Bootstrap 6: navbar lg:navbar-expand, data-bs-theme="dark", Drawer bên phải và ba mục menu; Hero căn trái; row g-7, md:col-4, card h-100 shadow-sm; ảnh 180px; footer nền đen, chữ © 2026 CSE.TLU - Bootstrap 6. |
| 26 | Form row g-5/data-bs-validate, md:col-6/form-field, form-control cho cả select, radio/check, bốn lớp và ba kỹ năng đúng đề; checkValidity, thông báo thành công và reset. |
| 27 | Ba Card sm:col-6 lg:col-4, ảnh 175px; dialog#md và show.bs.dialog lấy data-title/data-info; accordion details[name=ac], mục đầu open. |
| 28 | Carousel #trinh/overlay/scroll-snap, ảnh 360px, chú thích và điều khiển mới; ba Tab data-bs-toggle=tab với nội dung đúng PDF, container tối đa 900px. |
| 29 | Bảng kết quả học tập với năm sinh viên cụ thể, badge học kỳ; thead data-bs-theme=dark, badge theme-*; Trước/1/2/3/Sau, JS chuyển active theo phần khuyến khích của đề. |
| 30 | Sidebar 230px, bốn KPI 128/96/32/7.8 và progress 80/75/25/78%; bốn chương 100/85/70/50%; giao diện Bootstrap 6 không thêm CSV ngoài đề. |

## Video OBS bắt buộc — mỗi bài 3–7 phút

Mã nguồn hoàn chỉnh không thay cho video. Theo tài liệu, bài không có video do chính sinh viên quay và giải thích nhận 0 điểm, kể cả code đúng.

1. Tạo Scene có Display Capture quay toàn màn hình code và Video Capture Device ở góc dưới bên phải, thấy rõ mặt suốt video.
2. Bật micro, nói rõ. Cấu hình gợi ý: 1920×1080, 30 fps, MP4.
3. Đặt tên file `CSE_TLU_MaSV_HoTen_BaiN.mp4`.
4. Mở đầu 10–20 giây: giới thiệu họ tên, mã sinh viên, bài số.
5. Giải thích HTML: các thẻ ngữ nghĩa và lý do dùng.
6. Giải thích CSS: bố cục, màu sắc, responsive; với bài Bootstrap chỉ rõ các class đã dùng.
7. Giải thích JavaScript khi đề có yêu cầu: sự kiện, DOM, Date, thuật toán, validation hoặc các component Bootstrap động.
8. Demo trên trình duyệt và đối chiếu hình mẫu; với bài có tương tác, thử cả tình huống đúng và sai.
9. Kết thúc: nêu khó khăn và cách xử lý.

Upload YouTube ở chế độ **Unlisted**, tiêu đề `CSE.TLU - [Mã SV] - [Họ tên] - Bài [N]`. Tự kiểm tra link mở được. Nộp kèm mã nguồn nén và file text có nội dung sau theo kênh giảng viên quy định:

```text
Họ tên: ...
Mã SV: ...
Lớp: ...
Bài: N
Link YouTube (Unlisted): ...
Ghi chú: ...
```

Thang điểm gợi ý: đúng đề 40%, chất lượng code 20%, video OBS 30%, sáng tạo 10%. Sinh viên cần hiểu mã nguồn, tự quay và tự giải thích từng bài; repository này chưa chứa video hay link nộp bài.

## Nguồn tài liệu

- Đề và hình mẫu: bộ `Gui_SV_BTTH` do người học cung cấp.
- Ảnh: sao chép từ thư mục `Anh/BaiNN/` trong bộ tài liệu; không thay bằng ảnh tải ngoài.
- [Bootstrap Modal](https://getbootstrap.com/docs/5.3/components/modal/) và [Bootstrap Carousel](https://getbootstrap.com/docs/5.3/components/carousel/): tài liệu component sử dụng ở các bài tương ứng.
