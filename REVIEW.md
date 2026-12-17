# Rà soát mã nguồn bài 12–30

**Phạm vi đã xác nhận theo đề LMS hiện hành: bài 25.** Bài này đã chuyển sang Bootstrap 6.0.0-alpha.2 theo đề cập nhật ngày 10/12/2026 được cung cấp.

Các ghi nhận bài 12–24 và 26–30 bên dưới dựa trên PDF ZIP ban đầu và kiểm tra chạy trang. Chúng chưa được đối chiếu với PDF LMS hiện hành; các kết quả này không bảo đảm điểm chấm và không đủ để kết luận đã đúng bản đề đang được chấm.

## Bài 25 — bản đề LMS ngày 10/12/2026

- Nạp CSS Bootstrap 6.0.0-alpha.2 qua CDN; JS bundle có `type="module"`.
- Navbar `lg:navbar-expand`, `data-bs-theme="dark"`, Drawer bên phải và ba mục menu. Thu gọn dưới 1024px.
- Hero căn trái, tiêu đề và mô tả đúng đề; lưới `row g-7` và ba cột `md:col-4` từ 768px.
- Card `h-100 shadow-sm`, ảnh cao 180px, tên/mô tả/nút và footer theo đề mới.
- Đã kiểm tra tải CDN thật, Drawer mở/đóng bằng chuột, chạm và Escape; bố cục ở 320, 390, 767, 768, 1023, 1024 và 1280px.

## Ghi nhận theo bộ PDF ZIP trước đó

### Kiểm tra bổ sung bài 15, 18 và 25

- Bài 15: chuyển script về cuối body, bỏ CSS không dùng và khai báo biến màu; giữ các thông số giao diện và thuật toán hiện tại. Đã kiểm tra lại tính toán, chia 0, xóa và tính tiếp từ kết quả dạng khoa học.
- Bài 18: bỏ JavaScript rỗng và các selector không dùng, gộp khai báo body, dùng biến màu và khai báo kích thước ảnh gốc. Không áp các thông số cột/tiêu đề của bài 19 sang bài 18.
- Bài 25: bổ sung kích thước gốc của ba ảnh và giải mã bất đồng bộ. Bootstrap 6, module, lớp theme và khoảng cách đã được kiểm tra; dialog/accordion không thuộc yêu cầu bài 25.
- Có hướng dẫn, cấu trúc tệp và liên hệ tác giả trong README riêng của ba bài. Kiểm tra responsive và tài nguyên đều qua. Đây là kết quả kiểm tra mã nguồn; không xác nhận trạng thái của hệ thống chấm hoặc khả năng phân tích JSON của LMS. Bài 15 và 18 vẫn cần đối chiếu PDF LMS hiện hành để xác nhận các thông số riêng của đề mới.


## Các điểm đã hiệu chỉnh sau khi đối chiếu

- **Bài 12:** tăng vùng hiển thị lịch, căn lại phần nhập ngày và cỡ chữ; bỏ nút tăng/giảm chiếm chỗ trong ô số để năm bốn chữ số dễ đọc trên điện thoại.
- **Bài 13:** chữ số cao 52px theo bảng gợi ý.
- **Bài 14:** bổ sung đủ bốn cạnh viền xanh cho ảnh, bo góc 6px; dùng `nth-child(even)` để so le các khối theo gợi ý.
- **Bài 15:** sửa lỗi tính tiếp với kết quả dạng khoa học. Ví dụ `1 ÷ 1000000000 =`, sau đó `+ 1 =`, hiện đúng `1.000000001`.
- **Bài 16:** khung ứng dụng rộng tối đa 600px theo bảng gợi ý.
- **Bài 18:** danh sách đúng bảy món trong lời đề; bỏ món bánh phồng Sơn Đốc được thêm trong ảnh minh họa.
- **Bài 21:** giữ hai quảng cáo xếp dọc cả khi trang chuyển về một cột trên điện thoại.
- **Bài 22:** thẻ thông tin bo góc 10px; thêm chuyển màu mượt cho tiêu đề thẻ, dòng trạng thái và nền nút gạt.
- **Bài 25 và 27:** chỉnh mô tả địa danh trên thẻ cho sát nội dung ảnh mẫu.
- **Bài 28:** chỉnh chú thích ảnh đầu theo mẫu; sửa lỗi tự chạy lại sau khi đã tạm dừng rồi bấm chuyển ảnh. Nút tiếp tục vẫn khôi phục trình chiếu tự động.

## Đối chiếu từng bài

| Bài | Nội dung đã kiểm tra |
| --- | --- |
| 12 | Ngày/tháng/năm; nút In lịch; Date tính thứ, ngày hợp lệ và năm nhuận; năm/ngày đỏ, tháng/thứ xanh, lời chào đỏ in nghiêng; nền ảnh. |
| 13 | Sáu ảnh chữ số cao 52px và hai ảnh dấu hai chấm; hh:mm:ss cập nhật mỗi giây; nền đen và lời chào đỏ theo giờ. |
| 14 | Đủ sáu kỳ quan, tên/mô tả/ảnh; dải xanh chữ vàng, dẫn nhập in nghiêng, số thứ tự; ảnh có đủ bốn cạnh viền xanh và bo góc 6px; lưới responsive, ảnh/chữ so le bằng nth-child(even). |
| 15 | Bàn phím bốn cột, năm hàng; số 0–9, dấu thập phân, cộng/trừ/nhân/chia, %, ngoặc, C và =; ưu tiên phép tính; chia 0 và biểu thức sai; tính tiếp từ kết quả. |
| 16 | Khung rộng tối đa 600px; thêm, xóa, đổi trạng thái bằng nhãn/checkbox; gạch ngang việc xong; số việc còn lại cập nhật ngay; dữ liệu nhập hiển thị dạng chữ, không được thực thi như HTML. |
| 17 | Họ tên không trống, email đúng dạng, mật khẩu ít nhất sáu ký tự, xác nhận khớp; viền và thông báo đỏ/xanh; chặn dữ liệu sai; đổi mật khẩu kiểm tra lại xác nhận. |
| 18 | Bài Bông điên điển, ảnh bên phải trên máy tính, tiêu đề và drop cap cam; khối Hương vị miền Nam viền xanh, tiêu đề xanh in nghiêng, bảy mục chia hai cột. |
| 19 | Ảnh Mũi Né bên trái khoảng một phần ba; tiêu đề vàng có bóng, khung viền cam nét đứt, Phan Thiết/Hòn Rơm đỏ in đậm. |
| 20 | Đủ 13 nút; thay đổi ảnh ngay; nút đang chọn nổi bật; filter/transform/mask/opacity thực sự được áp dụng; Wave có bộ lọc SVG. |
| 21 | Banner, menu trái, nội dung giữa và hai quảng cáo bên phải; hộp menu con vàng; Grid/Flex và chuyển một cột trên màn hình hẹp; hai quảng cáo tiếp tục xếp dọc trên điện thoại. |
| 22 | Biến màu trong :root, ghi đè bằng .toi; thẻ bo góc 10px; chuyển Sáng/Tối và transition cho nền/chữ; mọi mã màu chỉ khai báo trong hai bộ biến này. |
| 23 | Sáu ảnh, lưới ba cột trên máy tính; bo góc, bóng, zoom 1.12 và lớp phủ tên khi hover/focus; transition 0.4 giây; tên ảnh hiện sẵn trên thiết bị cảm ứng. |
| 24 | Đủ Starter/Pro/Team với nhãn/tên/giá/quyền lợi/nút; Pro nổi bật bằng viền, bóng và nâng vị trí; ba cột responsive. |
| 25 | Đã thay bằng bản LMS Bootstrap 6 ở phần trên: Drawer, lg:navbar-expand, row g-7, md:col-4, module JS, ảnh 180px và footer mới. |
| 26 | Card header success; row g-3 và các cột; form-control, form-select, radio, checkbox, required; đăng ký hợp lệ và nhập lại. |
| 27 | Ba card col-sm-6 col-lg-4, h-100, mt-auto; từng nút Chi tiết mở đúng modal; đóng modal; accordion chỉ mở một mục. |
| 28 | Ba slide cao 340px, caption, prev/next, indicators; tự chạy, tạm dừng và tiếp tục; ba tab đổi nội dung không tải lại trang. |
| 29 | Các cột dữ liệu, striped/hover, badge; 42 bản ghi và phân trang có đổi dữ liệu; trang cuối và nút bị vô hiệu hóa đúng; bảng cuộn riêng trên điện thoại. |
| 30 | Sidebar, bốn thẻ, bóng; tỉ lệ đã nộp 75%, chưa nộp 25%, điểm trung bình 78%; tiến độ bốn chương, badge và xuất CSV. |

## Cách đối chiếu ảnh minh họa

- Ảnh bài 13 và 18–21 có tài nguyên không hiển thị. Mã nguồn dùng các file gốc đi kèm để hiển thị đầy đủ.
- Bài 14 có khác biệt giữa lời đề và ảnh: lời đề yêu cầu ảnh/chữ so le, còn ảnh mẫu đặt ảnh trên ở cả hai hàng. Mã nguồn giữ yêu cầu so le giữa các khối chẵn/lẻ trên máy tính.
- Bài 17 hiển thị trạng thái theo từng ô: ô sai có viền đỏ và lỗi ngay dưới ô, ô đúng có viền xanh. Chỉ khi cả bốn ô sai thì cả bốn đều đỏ. Xác nhận chỉ xanh khi khớp mật khẩu.
- Bài 18 theo danh sách bảy món trong lời đề. Ảnh mẫu thêm bánh phồng Sơn Đốc vào mục đầu; mã nguồn dùng đúng Bánh tráng Mỹ Lồng cho mục này.
- Bài 23 hiện lớp phủ khi hover/focus đúng lời đề; trên thiết bị cảm ứng hiện tên sẵn để dễ sử dụng.
- Ngày/giờ, lời chào, kết quả tính, dữ liệu biểu mẫu và trạng thái tương tác thay đổi theo thao tác. Kích thước trang thích nghi theo màn hình.

## Phạm vi kiểm tra

- Chrome ở 1280×900 và 390×844: tải trang, tài nguyên ảnh, lỗi JavaScript, tương tác và ảnh chụp kết quả.
- Giả lập thiết bị cảm ứng ở rộng 320, 390 và 768 px: tràn ngang, thao tác chạm, menu, modal, biểu mẫu, máy tính và tên ảnh.
- Kiểm tra cấu trúc từng bài, UTF-8, viewport, ID không trùng, đường dẫn tương đối đúng chữ hoa/thường, CSS/JS riêng và thư mục ảnh chỉ có ở bài dùng ảnh.
- Kiểm tra cú pháp toàn bộ JavaScript, `git diff --check` và giữ nguyên ex01–ex11 cùng trang mục lục.

Giả lập cảm ứng kiểm tra hành vi responsive trên Chrome; ảnh chụp và bố cục được đối chiếu trực quan với tài liệu.
