# Kế hoạch ghi hình OBS

Mỗi hàng là một gợi ý chuẩn bị video cho màn hình tương ứng. Chỉ quay và ghi nhận sau khi đã hiểu, tự làm lại và được duyệt. Nếu đủ 27 màn hình đều được duyệt, cần 27 video.

1. Hiện khuôn mặt và giọng nói của người thực hiện. Nêu mã công việc, mục tiêu và vai trò.
2. Mở bản thiết kế đã duyệt trên Figma hoặc Canva. Đối chiếu ảnh chụp và hành trình của người dùng.
3. Mở đúng tệp HTML ghi trong bảng, CSS chung và CSS responsive. Trình bày cách tệp JS đăng ký hàm dựng trang, đọc dữ liệu và cập nhật DOM. Có thể tra hàm dùng chung ở js/ui.js, js/main.js và js/api.js.
4. Chạy luồng thành công và một trạng thái biên. Tự thay đổi một chi tiết, giải thích, chạy lại và thể hiện trên màn hình nhỏ.
5. Tạo commit trên nhánh công việc thật. Nêu mã việc, nhánh, mã commit và cập nhật liên kết PR. Làm lại một thao tác theo yêu cầu của người kiểm tra.
6. Lưu đúng tên, cập nhật đường dẫn video vào bảng công việc. Không để thông tin cá nhân, email thật hoặc mật khẩu thật xuất hiện trong bản ghi.

| Tệp OBS dự kiến | HTML | JavaScript chính | Thao tác cần giải thích | Bài tự sửa gợi ý |
|---|---|---|---|---|
| SV1-01-index.mp4 | [Trang chủ](../index.html) | [home.js](../js/home.js) | M | ở |
| SV1-02-visitor-attack-preview.mp4 | [Mô phỏng mẫu](../html/visitor-attack-preview.html) | [simulation.js](../js/simulation.js) | C | h |
| SV1-03-visitor-topic-feedback.mp4 | [Góp ý chủ đề](../html/visitor-topic-feedback.html) | [account.js](../js/account.js) | G | ử |
| SV1-04-student-dashboard.mp4 | [Tổng quan học tập](../html/student-dashboard.html) | [student.js](../js/student.js) | S | o |
| SV1-05-student-attack-sim.mp4 | [Mô phỏng tấn công](../html/student-attack-sim.html) | [simulation.js](../js/simulation.js) | T | ạ |
| SV1-06-student-security-awareness.mp4 | [Nhận thức bảo mật](../html/student-security-awareness.html) | [awareness.js](../js/awareness.js) | T | h |
| SV1-07-student-crypto-auth.mp4 | [Mã hóa và xác thực](../html/student-crypto-auth.html) | [student.js](../js/student.js) | D | ị |
| SV1-08-student-defense-guide.mp4 | [Cẩm nang phòng thủ](../html/student-defense-guide.html) | [student.js](../js/student.js) | Đ | á |
| SV2-09-teacher-dashboard.mp4 | [Tổng quan lớp](../html/teacher-dashboard.html) | [teacher.js](../js/teacher.js) | G | i |
| SV2-10-teacher-attack-scenario-build.mp4 | [Kịch bản mô phỏng](../html/teacher-attack-scenario-build.html) | [editor.js](../js/editor.js) | T | h |
| SV2-11-teacher-exercise-build.mp4 | [Bài tập nhận thức](../html/teacher-exercise-build.html) | [editor.js](../js/editor.js) | T | h |
| SV2-12-teacher-grading.mp4 | [Chấm bài](../html/teacher-grading.html) | [teacher.js](../js/teacher.js) | N | h |
| SV2-13-teacher-class-analysis.mp4 | [Phân tích lớp](../html/teacher-class-analysis.html) | [teacher.js](../js/teacher.js) | Đ | ố |
| SV3-14-admin-dashboard.mp4 | [Quản trị hệ thống](../html/admin-dashboard.html) | [admin.js](../js/admin.js) | D | u |
| SV3-15-admin-user-management.mp4 | [Quản lý tài khoản](../html/admin-user-management.html) | [editor.js](../js/editor.js) | T | ì |
| SV3-16-admin-scenario-config.mp4 | [Cấu hình học phần](../html/admin-scenario-config.html) | [admin.js](../js/admin.js) | K | h |
| SV1-17-visitor-course.mp4 | [Nội dung học phần](../html/visitor-course.html) | [student.js](../js/student.js) | M | ở |
| SV1-18-student-lessons.mp4 | [Bài giảng](../html/student-lessons.html) | [student.js](../js/student.js) | T | ì |
| SV2-19-teacher-lessons.mp4 | [Quản lý bài giảng](../html/teacher-lessons.html) | [editor.js](../js/editor.js) | T | h |
| SV3-20-login.mp4 | [Đăng nhập](../html/login.html) | [account.js](../js/account.js) | Đ | ă |
| SV3-21-register.mp4 | [Đăng ký](../html/register.html) | [account.js](../js/account.js) | T | h |
| SV3-22-forgot-password.mp4 | [Đặt lại mật khẩu](../html/forgot-password.html) | [account.js](../js/account.js) | N | h |
| SV2-23-profile.mp4 | [Hồ sơ cá nhân](../html/profile.html) | [account.js](../js/account.js) | S | ử |
| SV3-24-settings.mp4 | [Cài đặt](../html/settings.html) | [account.js](../js/account.js) | C | h |
| SV2-25-notifications.mp4 | [Thông báo](../html/notifications.html) | [account.js](../js/account.js) | T | h |
| SV3-26-403.mp4 | [Không có quyền truy cập](../html/403.html) | [account.js](../js/account.js) | M | ở |
| SV3-27-404.mp4 | [Không tìm thấy trang](../html/404.html) | [account.js](../js/account.js) | M | ở |

