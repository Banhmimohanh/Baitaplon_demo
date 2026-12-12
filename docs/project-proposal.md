# SecureLearn · Đề xuất và đối chiếu CSE122

## Bối cảnh và mục tiêu

Sinh viên cần nhìn thấy diễn biến của rủi ro trước khi quyết định cách ứng xử. Giảng viên cần soạn tình huống, giao bài, giữ nguyên nội dung đã giao và phản hồi theo cùng một thang điểm. Nhóm xây dựng nguyên mẫu chạy tại trình duyệt với sinh viên, giảng viên, quản trị viên và khách.

| Vấn đề | Cách kiểm tra trên sản phẩm | Màn hình theo bảng kiểm kê |
|---|---|---|
| P1. Khó quan sát diễn biến | Chọn một kịch bản. Đi tới, lùi lại và so sánh dấu hiệu với hành động phòng thủ. | 02, 05, 10 |
| P2. Khó nhận diện lừa đảo | Chọn mức rủi ro, giải thích, nhận phản hồi tức thời. | 06, 11, 12 |
| P3. Nhầm khái niệm | So sánh dịch chữ với băm, ghép yếu tố xác thực và lật thẻ về chữ ký số. | 07, 08, 18 |
| P4. Khó chấm nhất quán | Giữ bản chụp câu hỏi khi nộp, trả điểm, xem tiến độ và xuất báo cáo. | 04, 09, 12, 13 |

## Phạm vi

O1 và O2 được thể hiện qua [sơ đồ luồng](../design/README.md) và [kiểm kê](screen-list.md). Có 4 trang khách, 6 trang sinh viên, 6 trang giảng viên, 3 trang quản trị và 8 trang dùng chung. O3 đến O5 được thực hiện bằng biểu mẫu, tương tác DOM và kho dữ liệu cục bộ. Nhóm có thể mở rộng O6 sau khi duyệt phần chính. O7 cần nhóm thực hiện trên nền tảng cộng tác thực.

| Thực thể | Thao tác chính | Ràng buộc |
|---|---|---|
| users | Đăng ký, sửa, lọc, phân quyền, vô hiệu hóa, khôi phục | Email duy nhất. Quản trị viên không vô hiệu hóa chính mình. |
| courses, chapters | Tạo, xem, sửa, lưu trữ, mở lại | Khóa hoặc chương đóng sẽ ẩn nội dung học liên quan. |
| lessons | Biên soạn và lưu trữ | Thuộc một chương. |
| attackScenarios | Biên soạn, ngừng sử dụng, phục hồi | Mỗi kịch bản có 2–6 bước. Mỗi bước có tên, dấu hiệu và phòng thủ. |
| awarenessQuestions | Biên soạn, vô hiệu hóa, phục hồi | Có nguồn, tình huống, đáp án và giải thích. |
| cryptoLabs, passwordPolicies | Tạo, đọc, sửa, lưu trữ | Ba chế độ thực hành. Chỉ một chính sách minh họa hoạt động tại một thời điểm. |
| submissions | Nộp, sửa khi chờ, hủy, trả điểm, từ chối, làm lại | Hủy giữ lịch sử. Chấm dựa trên bản câu hỏi lúc nộp. |
| records | Đánh dấu, cập nhật tiến độ | Tách theo người dùng và hoạt động. |
| feedback, notifications | Gửi đề xuất, duyệt hoặc từ chối, đọc thông báo | Góp ý gắn với trình duyệt của khách. |
| aiTutorLogs | Danh sách trống dự phòng | Chưa triển khai AI tùy chọn. |

## Điều kiện nghiệm thu bên ngoài mã nguồn

- [ ] Giảng viên duyệt phạm vi và bảng kiểm kê.
- [ ] Nhóm bổ sung liên kết Figma/Canva, phân công thật và bảng công việc có hạn chót.
- [ ] Thành viên viết và giải thích được HTML, CSS, DOM, dữ liệu và responsive qua thay đổi của mình.
- [ ] Từng thay đổi có nhánh, commit, PR, nhận xét và kiểm tra trước khi hợp nhất.
- [ ] Mỗi màn hình được duyệt có video riêng, bảo vệ được thay đổi ngẫu nhiên.
- [ ] Hoàn thiện báo cáo AI bằng trải nghiệm và kiểm chứng thật của thành viên.

