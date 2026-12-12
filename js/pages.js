const catalog = {
  "403": {
    "title": "Không có quyền truy cập",
    "subtitle": "Quay về đúng vai trò hoặc đăng nhập",
    "role": "common",
    "number": "26"
  },
  "404": {
    "title": "Không tìm thấy trang",
    "subtitle": "Trở lại điều hướng hợp lệ",
    "role": "common",
    "number": "27"
  },
  "index": {
    "title": "Trang chủ",
    "subtitle": "Khám phá học phần",
    "role": "guest",
    "number": "01"
  },
  "visitor-attack-preview": {
    "title": "Mô phỏng mẫu",
    "subtitle": "Theo dõi dấu hiệu rủi ro và phòng thủ",
    "role": "guest",
    "number": "02"
  },
  "visitor-topic-feedback": {
    "title": "Góp ý chủ đề",
    "subtitle": "Gửi đề xuất và theo dõi trạng thái",
    "role": "guest",
    "number": "03"
  },
  "student-dashboard": {
    "title": "Tổng quan học tập",
    "subtitle": "Xem tiến độ, điểm và phản hồi",
    "role": "student",
    "number": "04"
  },
  "student-attack-sim": {
    "title": "Mô phỏng tấn công",
    "subtitle": "Chọn kịch bản, theo dõi và hoàn tất từng bước",
    "role": "student",
    "number": "05"
  },
  "student-security-awareness": {
    "title": "Nhận thức bảo mật",
    "subtitle": "Phân loại tình huống, nộp bài và xem giải thích",
    "role": "student",
    "number": "06"
  },
  "student-crypto-auth": {
    "title": "Mã hóa và xác thực",
    "subtitle": "Thử phép dịch, hàm băm và ma trận xác thực",
    "role": "student",
    "number": "07"
  },
  "student-defense-guide": {
    "title": "Cẩm nang phòng thủ",
    "subtitle": "Thực hiện checklist, lật thẻ và tự kiểm tra",
    "role": "student",
    "number": "08"
  },
  "teacher-dashboard": {
    "title": "Tổng quan lớp",
    "subtitle": "Theo dõi kết quả và bài chờ chấm",
    "role": "teacher",
    "number": "09"
  },
  "teacher-attack-scenario-build": {
    "title": "Kịch bản mô phỏng",
    "subtitle": "Biên soạn cặp sự kiện và phản ứng theo chương",
    "role": "teacher",
    "number": "10"
  },
  "teacher-exercise-build": {
    "title": "Bài tập nhận thức",
    "subtitle": "Soạn tình huống, đáp án và giải thích",
    "role": "teacher",
    "number": "11"
  },
  "teacher-grading": {
    "title": "Chấm bài",
    "subtitle": "Lọc bài, ghi điểm, trả nhận xét hoặc từ chối",
    "role": "teacher",
    "number": "12"
  },
  "teacher-class-analysis": {
    "title": "Phân tích lớp",
    "subtitle": "So sánh tiến độ theo chương và tình huống",
    "role": "teacher",
    "number": "13"
  },
  "admin-dashboard": {
    "title": "Quản trị hệ thống",
    "subtitle": "Theo dõi hoạt động và duyệt đề xuất",
    "role": "admin",
    "number": "14"
  },
  "admin-user-management": {
    "title": "Quản lý tài khoản",
    "subtitle": "Tìm, thêm, phân quyền và vô hiệu hóa",
    "role": "admin",
    "number": "15"
  },
  "admin-scenario-config": {
    "title": "Cấu hình học phần",
    "subtitle": "Quản lý khóa, chương, mẫu, bài lab và quyền",
    "role": "admin",
    "number": "16"
  },
  "visitor-course": {
    "title": "Nội dung học phần",
    "subtitle": "Xem đề cương, tra cứu chương và học liệu",
    "role": "guest",
    "number": "17"
  },
  "student-lessons": {
    "title": "Bài giảng",
    "subtitle": "Tìm theo chương, đọc, đánh dấu hoàn tất",
    "role": "student",
    "number": "18"
  },
  "teacher-lessons": {
    "title": "Quản lý bài giảng",
    "subtitle": "Soạn, sửa, lưu trữ và khôi phục học liệu",
    "role": "teacher",
    "number": "19"
  },
  "login": {
    "title": "Đăng nhập",
    "subtitle": "Đăng nhập hoặc chọn phiên mẫu theo vai trò",
    "role": "common",
    "number": "20"
  },
  "register": {
    "title": "Đăng ký",
    "subtitle": "Tạo tài khoản sinh viên cục bộ",
    "role": "common",
    "number": "21"
  },
  "forgot-password": {
    "title": "Đặt lại mật khẩu",
    "subtitle": "Xác nhận mã mẫu và đổi mật khẩu cục bộ",
    "role": "common",
    "number": "22"
  },
  "profile": {
    "title": "Hồ sơ cá nhân",
    "subtitle": "Sửa họ tên và email",
    "role": "common",
    "number": "23"
  },
  "settings": {
    "title": "Cài đặt",
    "subtitle": "Đổi giao diện và tùy chọn chuyển động",
    "role": "common",
    "number": "24"
  },
  "notifications": {
    "title": "Thông báo",
    "subtitle": "Theo dõi và đánh dấu đã đọc",
    "role": "common",
    "number": "25"
  }
};
const icons = {
  "home": "M3 10 12 3l9 7v11h-6v-7H9v7H3z",
  "grid": "M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z",
  "lesson": "M3 4h6l3 2 3-2h6v15h-6l-3 2-3-2H3z M12 6v15",
  "attack": "M2 12h5l3-8 4 16 3-8h5",
  "quiz": "M5 3h14v18H5z M8 9l2 2 5-5 M8 16h8",
  "lab": "M9 3h6m-5 0v6L4 19q0 2 2 2h12q2 0 2-2L14 9V3 M7 15h10",
  "shield": "M12 2 3 6v6q1 7 9 10 8-3 9-10V6z M8 12l3 3 5-6",
  "user": "M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0 M4 21a8 7 0 0 1 16 0",
  "settings": "M3 7h4m4 0h10M3 17h10m4 0h4M7 4h4v6H7zM13 14h4v6h-4z",
  "bell": "M5 16V9a7 7 0 0 1 14 0v7l2 2H3z M10 21h4",
  "chart": "M3 20h18M5 17V9m7 8V3m7 14V6",
  "message": "M3 4h18v13H9l-6 4zM7 9h10M7 13h5",
  "logout": "M10 4H4v16h6 M9 12h12m-5-5 5 5-5 5",
  "menu": "M2 5h20M2 12h20M10 19h12",
  "close": "M4 4l16 16M20 4 4 20",
  "mail": "M2 5h20v14H2zM2 5l10 8L22 5",
  "arrow": "M3 12h18m-7-7 7 7-7 7",
  "play": "M6 3l14 9-14 9z",
  "check": "M3 13l6 6 12-14"
};
