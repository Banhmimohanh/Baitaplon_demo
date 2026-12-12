# Kế hoạch cho ba thành viên

Tên SV1, SV2, SV3 là ký hiệu, chưa phải thông tin thành viên thật. Quản lý theo mã SL-01 đến SL-27 trong [bảng công việc](tasks.csv).

| Người phụ trách đề xuất | Luồng phải tự thực hiện và giải thích | Trách nhiệm chéo | Người kiểm tra đề xuất |
|---|---|---|---|
| SV1 | Khách xem thử → sinh viên học, mô phỏng, nộp → xem nhận xét | Tương tác DOM và điều hướng bàn phím ở màn hình nhỏ | SV2 |
| SV2 | Giảng viên tạo bài → nhận bài nộp → chấm và xem báo cáo | Tính nhất quán của dữ liệu, xác thực biểu mẫu và rà soát PR | SV3 |
| SV3 | Quản trị viên duyệt góp ý → tạo tài khoản → phân quyền và quản lý chương | Giao diện dùng chung, tích hợp dữ liệu, kiểm thử và đóng gói | SV1 |

Mỗi người tự làm một thay đổi có liên quan cả HTML, CSS và JavaScript, kiểm tra lưu dữ liệu và hai kích thước màn hình. Dùng bài minh họa trong [kịch bản OBS](obs-plan.md) làm điểm khởi đầu.

## Theo dõi công việc

Nhập CSV vào bảng của nhóm hoặc dùng để tạo thẻ thủ công. Tạo năm cột TỒN ĐỌNG → CẦN LÀM → ĐANG LÀM → CHỜ DUYỆT → HOÀN THÀNH. Ngày hoàn thành, người phụ trách, nhánh, PR và liên kết video chỉ được điền khi có dữ liệu thật. Tình trạng trong CSV dành cho phần việc sinh viên cần nhận và bảo vệ.

## Git

Mã khởi tạo có nhánh main, dev và feature/frontend cục bộ do Codex tạo. Nhóm có thể bắt đầu từ bản ZIP hoặc khôi phục lịch sử bằng `git clone SecureLearn.bundle SecureLearn` khi tệp bundle có sẵn. Nếu dùng bundle, cần thay địa chỉ origin bằng kho nhóm trước khi cộng tác. Nhánh công việc trong CSV là kế hoạch.

Ví dụ, SV1 đồng bộ dev, tạo nhánh feature/student-attack-sim, đổi cách hiển thị bước hiện tại và kiểm tra trên điện thoại. Chỉ thêm các tệp đã sửa vào commit, đặt tên như `feat: hiển thị số bước còn lại trong mô phỏng`. Mở PR vào dev, yêu cầu SV2 kiểm tra hành vi tiến lùi và trạng thái hoàn thành. Khi đã duyệt, hợp nhất và kiểm thử lại trước khi phát hành main.

Mỗi PR ghi mã việc, thay đổi, ảnh trước/sau, cách thử, kết quả và điểm còn hạn chế. Không ghi nhận lịch sử của công cụ như công việc do sinh viên tự thực hiện.

