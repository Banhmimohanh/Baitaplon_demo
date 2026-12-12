# SecureLearn

Nguyên mẫu frontend môn An toàn thông tin cho học phần Phát triển ứng dụng web cơ bản CSE122. Dự án có 27 màn hình, 4 vai trò và 4 hình thức học tương tác. Trang chủ giữ nền video, chữ trắng và các nút đỏ vuông. Các trang học cho phép cuộn để đọc bài, thao tác biểu mẫu và xem bảng.

## Mở bản thử

1. Giải nén cả thư mục. Mở [index.html](index.html) bằng Edge. Không cần cài thư viện.
2. Chọn **Xem mô phỏng** nếu muốn xem thử. Chọn **Đăng nhập** để mở các nút trải nghiệm nhanh.
3. Chọn **Sinh viên**, **Giảng viên** hoặc **Quản trị viên**. Trong trang học, chọn **Đổi tài khoản** để chuyển vai trò trong cùng trình duyệt. Trên điện thoại, mở menu góc trên trái.
4. Nếu trình duyệt hạn chế bộ nhớ khi mở tệp trực tiếp, dùng Live Server tại thư mục gốc. Khi có Python, có thể chạy `python -m http.server 8000 --bind 127.0.0.1` rồi mở [localhost](http://127.0.0.1:8000/). Dữ liệu theo từng nguồn truy cập, vì vậy hãy dùng một cách mở xuyên suốt buổi trình diễn.

| Vai trò | Email mẫu | Mở nhanh |
|---|---|---|
| Khách | Không cần tài khoản | [Trang chủ](index.html) |
| Sinh viên | sv@securelearn.test | [Đăng nhập](html/login.html) → Sinh viên |
| Giảng viên | gv@securelearn.test | [Đăng nhập](html/login.html) → Giảng viên |
| Quản trị viên | qt@securelearn.test | [Đăng nhập](html/login.html) → Quản trị viên |

Mật khẩu ban đầu cho tài khoản mẫu là `SecureLearn2026!`. Các nút trải nghiệm nhanh bỏ qua nhập mật khẩu cho tài khoản mẫu tương ứng. Đăng ký tạo sinh viên mới. Đặt lại mật khẩu dùng mã thử hiện ngay trên màn hình. Không dùng email, mật khẩu hoặc dữ liệu cá nhân thật.

## Luồng trình diễn đề xuất

1. Khách gửi góp ý về chủ đề mới. Quản trị viên duyệt, giảng viên xem thông báo. Khách xem kết quả ở trang góp ý trên cùng trình duyệt.
2. Giảng viên tạo bài giảng, kịch bản có ít nhất hai bước và câu hỏi với đáp án cùng lời giải. Mục mới xuất hiện đầu danh sách.
3. Sinh viên đánh dấu bài giảng đã học, chạy mô phỏng đến bước cuối rồi chọn **Hoàn thành**. Học viên làm bài nhận thức và xem lời giải. Có thể sửa hoặc hủy khi đang chờ chấm.
4. Giảng viên mở **Chấm bài**, tìm bài theo tên, nhập điểm từ 0 đến 10 cách nhau 0,5 và nhận xét. Từ 5 điểm là đạt. Chọn **Từ chối và yêu cầu nộp lại** khi cần bổ sung. Xem **Phân tích lớp** và xuất CSV.
5. Sinh viên xem thông báo, điểm và phản hồi trên bảng điều khiển. Bài đang chờ đã tính vào tiến độ, chưa tính điểm. Với mỗi câu đang mở, hệ thống xét lượt mới nhất chưa hủy. Lượt mới đang chờ hoặc bị từ chối chưa có điểm nên không tham gia trung bình. Các lượt cũ vẫn còn trong lịch sử.
6. Sinh viên mở phòng thực hành, thử dịch chữ, băm SHA-256 và đánh giá chuỗi mẫu. Thử ghép hai yếu tố xác thực. Cẩm nang có checklist, thẻ ghi nhớ và đố nhanh.
7. Quản trị viên tạo hoặc vô hiệu hóa tài khoản, đổi vai trò, quản lý khóa, chương, tình huống, bài lab và chính sách. Lưu trữ chương sẽ ẩn học liệu bên trong đến khi được khôi phục.

## Ba phần mã nguồn

| Phần | Tệp và cách đọc |
|---|---|
| HTML | `index.html` và `html/*.html` chứa cấu trúc tài liệu, tiêu đề, khu vực nội dung, điều hướng và liên kết tài nguyên. |
| CSS | `css/fonts.css`, `css/home.css`, `css/style.css` và `css/responsive.css` phụ trách kiểu chữ, trang chủ, giao diện và màn hình nhỏ. |
| JavaScript | `js/api.js` lưu dữ liệu, `js/ui.js` dựng thành phần, `js/main.js` điều hướng và xử lý sự kiện. Mỗi trang nạp phần nghiệp vụ liên quan từ `js/`. |

Các tệp ngoài ba phần trên là dữ liệu, tài nguyên và tài liệu minh chứng. `js/intro.js` và `js/home.js` điều khiển trang đầu. `js/pages.js` khai báo tên màn hình và biểu tượng. `js/account.js` phụ trách tài khoản và góp ý. `js/simulation.js`, `js/awareness.js` và `js/student.js` triển khai hoạt động học. `js/editor.js` dùng chung cho `js/teacher.js` và `js/admin.js`.

## Dữ liệu và giới hạn

- Khi chạy qua HTTP, lần mở đầu lấy [db.json](db.json). Khi mở trực tiếp, trang đọc `js/data.js`. Sau khi sửa db.json có thể chạy `node js/sync-data.cjs` để đồng bộ bản ngoại tuyến. Node chỉ cần cho công cụ này.
- Bản làm việc lưu trong LocalStorage ở khóa `securelearn.cse122.v1`. SessionStorage giữ người dùng hiện tại của thẻ. Muốn thử từ đầu mà giữ nguyên dữ liệu cũ, dùng cửa sổ InPrivate mới. Tải lại trang không xóa bài đã làm. Dữ liệu không đồng bộ giữa máy hay hồ sơ trình duyệt.
- Đây là mô phỏng quyền truy cập phía trình duyệt. Người có quyền sửa dữ liệu trình duyệt có thể thay đổi kết quả. Không có máy chủ xác thực, tính năng gửi email thật hay dịch vụ AI. Chỉ dùng cho học tập.
- Mô phỏng minh họa dấu hiệu và biện pháp phòng thủ. Không thực thi tấn công. Điểm chuỗi mật khẩu là thang minh họa của lớp. Phép dịch chữ chỉ để quan sát sự biến đổi. Phòng thực hành không lưu chuỗi nhập.
- Trang đầu ưu tiên đường dẫn video do người dùng cung cấp. Khi mất mạng hoặc tải lỗi, trang dùng bản sao trong `assets/media`. Kiểm tra quyền sử dụng tài nguyên trước khi công khai.

## Hồ sơ nhóm

- [Đề xuất và đối chiếu yêu cầu](docs/project-proposal.md) · [Kiểm kê 27 màn hình](docs/screen-list.md)
- [Bản phác và ảnh chụp](design/README.md) · [Phân công](docs/team-assignment.md) · [Bảng công việc CSV](docs/tasks.csv)
- [Kịch bản OBS theo trang](docs/obs-plan.md) · [Kết quả kiểm thử](docs/testing.md) · [Khai báo AI](docs/ai-usage-report.md)
- [Nguồn học liệu](docs/references.md)

Nhóm cần tự duyệt bản thiết kế, hoàn thành từng phần được giao, tạo bảng công việc và PR thật, ghi video có khuôn mặt và giọng nói. Các tệp mẫu và lịch sử Git cục bộ không xác nhận nhóm đã hoàn tất những việc đó.

