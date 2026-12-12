# Kiểm thử bản khởi tạo

Môi trường Windows và Microsoft Edge chạy bằng Playwright. Mỗi phiên thử dùng dữ liệu mẫu của trình duyệt riêng. Kiểm thử kích thước bằng trình duyệt mô phỏng. Chưa kiểm thử trên điện thoại vật lý hoặc trình duyệt khác.

| Phép thử | Kết quả quan sát |
|---|---|
| Mở 27 màn hình ở 1440 × 900, 1024 × 768, 768 × 1024, 390 × 844 và 320 × 680 | 135 lượt mở đúng trang, không phát hiện tràn ngang toàn trang hoặc lỗi nạp font. |
| Mở trực tiếp và qua HTTP cục bộ | Cả hai chạy được luồng liên vai trò. Phiên HTTP lấy db.json khi khởi tạo. |
| Trang chủ di động, mất mạng | Video cục bộ phát, hiệu ứng vào trang kết thúc, mở menu và chọn đề cương được. |
| Khách gửi góp ý | Quản trị viên duyệt, khách thấy trạng thái đã duyệt. |
| Quản trị | Tạo, tìm không dấu, sửa quyền, vô hiệu hóa và khôi phục tài khoản. Thêm chương, tắt và bật lại xem thử. |
| Biên soạn | Thêm bài giảng, lưu trữ và khôi phục. Tạo kịch bản, thêm và bỏ bước, thêm câu hỏi. |
| Sinh viên và giảng viên | Mở trang trái quyền được chuyển sang 403. Học bài và chạy mô phỏng. Không nộp được khi chưa chọn đáp án. Sửa bài chờ chấm, đổi đề sau lúc nộp và đối chiếu đúng bản cũ. Điểm 13 bị chặn, điểm 9,5 được lưu. Sinh viên nhận thông báo và phản hồi. Báo cáo tạo tệp CSV. |
| Tình huống ngoại lệ | Hủy khi chờ, từ chối và nộp lại thành công. Khóa quyền soạn bài, đóng lab, thử dữ liệu thiếu và kiểm tra nút Thử lại. |
| Lab và ôn tập | Dịch xyz với độ dịch 3 nhận abc. Băm abc có tiền tố ba7816. Không tìm thấy chuỗi mật khẩu mẫu trong dữ liệu đã lưu. Đổi nhóm yếu tố, đánh dấu checklist, lật thẻ và làm đố nhanh. |
| Phiên và giao diện | Đăng ký, đăng xuất, đặt lại mật khẩu mẫu, đăng nhập, thay hồ sơ và giao diện sáng. Điều hướng qua menu di động. |

## Tự kiểm tra trước khi thuyết trình

1. Dùng cửa sổ InPrivate mới và thao tác theo luồng trong README. Quan sát khóa dữ liệu trong DevTools → Application → Local Storage.
2. Mỗi sinh viên tự ghi kết quả, ảnh và hạn chế của màn hình mình phụ trách. Kiểm tra thêm bằng bàn phím và trình duyệt khác.
3. Thử trường rỗng, nội dung chỉ gồm dấu cách, điểm ngoài phạm vi, danh sách không khớp tìm kiếm và trạng thái bị vô hiệu hóa.
4. Mở lại bài sau khi tải lại trang. Kiểm tra ở 390 và 1440 điểm ảnh trước khi tạo PR.

## Chạy lại kịch bản tự động

Các tệp trong `js/tests` là công cụ phát triển tùy chọn. Cần Node.js, Playwright và Edge có sẵn. Chạy từ thư mục dự án trong bản sao riêng để kiểm tra. `node js/tests/userflows.cjs` chạy luồng chính bằng tệp cục bộ. `node js/tests/extra.cjs` kiểm tra các nhánh hủy, từ chối, nộp lại và trạng thái lỗi. Hai lệnh dùng phiên Edge tạm, không ghi đè dữ liệu cá nhân.

