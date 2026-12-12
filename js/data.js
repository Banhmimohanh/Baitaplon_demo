// Bản sao db.json để mở trực tiếp qua file://.
const initialData = {
  "version": 1,
  "users": [
    {
      "id": "u1",
      "active": true,
      "createdAt": "2026-12-10T09:00:00+07:00",
      "updatedAt": "2026-12-10T09:00:00+07:00",
      "name": "Nguyễn Minh Anh",
      "email": "sv@securelearn.test",
      "role": "student",
      "salt": "b12e28013f57ebbe6b4661e9732630aa",
      "hash": "511ef5073892a12553ec89ffb4f4dfbd3c277b1db97f3f16a9e1b0df70e818fd"
    },
    {
      "id": "u2",
      "active": true,
      "createdAt": "2026-12-10T09:00:00+07:00",
      "updatedAt": "2026-12-10T09:00:00+07:00",
      "name": "Lê Hoàng Nam",
      "email": "gv@securelearn.test",
      "role": "teacher",
      "salt": "4f3fa312c7f721769b93c6519041caca",
      "hash": "1d016966054bb53be02ff670d21ba2d703e02a9ecb49e21ed47a85d984be8005"
    },
    {
      "id": "u3",
      "active": true,
      "createdAt": "2026-12-10T09:00:00+07:00",
      "updatedAt": "2026-12-10T09:00:00+07:00",
      "name": "Trần Thu Hà",
      "email": "qt@securelearn.test",
      "role": "admin",
      "salt": "7689ceddea0db3aaf215ac57bff48fca",
      "hash": "488c2bc9c5ab2a24866a5ed6685e46f643b2adfad8c3da9fb28670bc9dd20cd0"
    },
    {
      "id": "u4",
      "active": true,
      "createdAt": "2026-12-10T09:00:00+07:00",
      "updatedAt": "2026-12-10T09:00:00+07:00",
      "name": "Phan Gia Huy",
      "email": "huy@securelearn.test",
      "role": "student",
      "salt": "6b500cda2ba257907be4693d78c5ac44",
      "hash": "008ad914f1126633a41d986795cd4ad0fd2937aa2a5cc1b4ff70c67b1230a0e9"
    },
    {
      "id": "u5",
      "active": true,
      "createdAt": "2026-12-10T09:00:00+07:00",
      "updatedAt": "2026-12-10T09:00:00+07:00",
      "name": "Lý Thảo Vy",
      "email": "vy@securelearn.test",
      "role": "student",
      "salt": "6179f7cce6ab0e3310cb3340a2fdb861",
      "hash": "2d3485601a8f68e06c31b17228d7e1b574b24d54fdf5ab9700dcc23ef48ee658"
    },
    {
      "id": "u6",
      "active": true,
      "createdAt": "2026-12-10T09:00:00+07:00",
      "updatedAt": "2026-12-10T09:00:00+07:00",
      "name": "Đỗ Tuấn Kiệt",
      "email": "kiet@securelearn.test",
      "role": "student",
      "salt": "825b835d29f76b3667c70133548d90ec",
      "hash": "4b0da00b1cb386ed84ab567f3f5b4e45f8ffea4acb21f2dd558d8ec406480efa"
    }
  ],
  "courses": [
    {
      "id": "c1",
      "active": true,
      "createdAt": "2026-12-10T09:00:00+07:00",
      "updatedAt": "2026-12-10T09:00:00+07:00",
      "title": "An toàn thông tin",
      "description": "Nhận diện rủi ro, bảo vệ dữ liệu và thực hành xác thực trong môi trường mô phỏng."
    }
  ],
  "chapters": [
    {
      "id": "ch1",
      "active": true,
      "createdAt": "2026-12-10T09:00:00+07:00",
      "updatedAt": "2026-12-10T09:00:00+07:00",
      "title": "Nhận diện lừa đảo",
      "courseId": "c1"
    },
    {
      "id": "ch2",
      "active": true,
      "createdAt": "2026-12-10T09:00:00+07:00",
      "updatedAt": "2026-12-10T09:00:00+07:00",
      "title": "Xác thực và tài khoản",
      "courseId": "c1"
    },
    {
      "id": "ch3",
      "active": true,
      "createdAt": "2026-12-10T09:00:00+07:00",
      "updatedAt": "2026-12-10T09:00:00+07:00",
      "title": "An toàn ứng dụng web",
      "courseId": "c1"
    },
    {
      "id": "ch4",
      "active": true,
      "createdAt": "2026-12-10T09:00:00+07:00",
      "updatedAt": "2026-12-10T09:00:00+07:00",
      "title": "Mật mã và dữ liệu",
      "courseId": "c1"
    },
    {
      "id": "ch5",
      "active": true,
      "createdAt": "2026-12-10T09:00:00+07:00",
      "updatedAt": "2026-12-10T09:00:00+07:00",
      "title": "Ứng phó sự cố",
      "courseId": "c1"
    }
  ],
  "lessons": [
    {
      "id": "l1",
      "active": true,
      "createdAt": "2026-12-10T09:00:00+07:00",
      "updatedAt": "2026-12-10T09:00:00+07:00",
      "chapterId": "ch1",
      "title": "Đọc một email đáng ngờ",
      "body": "Trước khi mở tệp hoặc trả lời, hãy dừng ở ba câu hỏi. Bạn có chờ thư này không? Địa chỉ gửi có đúng kênh liên hệ đã biết không? Bạn có bị thúc ép cung cấp thông tin riêng tư không?\n\nVí dụ, một thư tự xưng là phòng đào tạo đề nghị xác nhận học bổng trong năm phút. Hãy tự mở cổng trường từ địa chỉ bạn biết. Liên hệ phòng đào tạo qua kênh độc lập để kiểm tra."
    },
    {
      "id": "l2",
      "active": true,
      "createdAt": "2026-12-10T09:00:00+07:00",
      "updatedAt": "2026-12-10T09:00:00+07:00",
      "chapterId": "ch2",
      "title": "Một bí mật chưa phải hai yếu tố",
      "body": "Hai mật khẩu vẫn cùng thuộc nhóm điều bạn biết. Xác thực nhiều yếu tố kết hợp các loại bằng chứng khác nhau, chẳng hạn một bí mật ghi nhớ và thiết bị bạn sở hữu.\n\nHãy so sánh mã PIN với khóa bảo mật trong ma trận xác thực. Nếu bị yêu cầu duyệt một lần đăng nhập bạn không khởi tạo, hãy từ chối và kiểm tra tài khoản."
    },
    {
      "id": "l3",
      "active": true,
      "createdAt": "2026-12-10T09:00:00+07:00",
      "updatedAt": "2026-12-10T09:00:00+07:00",
      "chapterId": "ch3",
      "title": "Tách dữ liệu khỏi câu lệnh",
      "body": "Ứng dụng cần phân biệt cấu trúc truy vấn do lập trình viên định nghĩa với giá trị người dùng cung cấp. Truy vấn tham số hóa giúp giữ giá trị ở vai trò dữ liệu.\n\nKhi hiển thị bình luận dạng chữ, dùng nút văn bản và mã hóa đầu ra đúng ngữ cảnh. Không biến văn bản do người khác nhập thành mã chạy trong trình duyệt."
    },
    {
      "id": "l4",
      "active": true,
      "createdAt": "2026-12-10T09:00:00+07:00",
      "updatedAt": "2026-12-10T09:00:00+07:00",
      "chapterId": "ch4",
      "title": "Mã hóa, băm và chữ ký số",
      "body": "Mã hóa đối xứng sử dụng khóa bí mật dùng chung. Mã hóa bất đối xứng sử dụng cặp khóa. Khi bảo mật một thông điệp cho người nhận, có thể mã hóa bằng khóa công khai tương ứng để người nhận giải mã bằng khóa riêng.\n\nHàm băm tạo dấu vân tay có độ dài cố định. So sánh với giá trị băm đáng tin cậy giúp nhận ra thay đổi. Chữ ký số dùng khóa riêng để ký và khóa công khai để xác minh. Chữ ký không tự che nội dung."
    },
    {
      "id": "l5",
      "active": true,
      "createdAt": "2026-12-10T09:00:00+07:00",
      "updatedAt": "2026-12-10T09:00:00+07:00",
      "chapterId": "ch5",
      "title": "Khi đã mở liên kết đáng ngờ",
      "body": "Ngừng tương tác với trang, báo cho bộ phận phụ trách qua kênh đã biết và ghi lại thời điểm. Đừng chuyển thư khả nghi cho người khác ngoài quy trình báo cáo.\n\nNếu đã tiết lộ mật khẩu, dùng thiết bị tin cậy để đổi thông tin đăng nhập, kiểm tra phiên truy cập và làm theo quy trình ứng phó của đơn vị."
    },
    {
      "id": "l6",
      "active": true,
      "createdAt": "2026-12-10T09:00:00+07:00",
      "updatedAt": "2026-12-10T09:00:00+07:00",
      "chapterId": "ch4",
      "title": "Ba mục tiêu của an toàn thông tin",
      "body": "Bí mật giới hạn ai được xem. Toàn vẹn giúp nhận biết dữ liệu thay đổi ngoài ý muốn. Sẵn sàng giúp người được phép truy cập khi cần.\n\nVới bảng điểm, giới hạn quyền đọc bảo vệ bí mật. Nhật ký chỉnh sửa hỗ trợ toàn vẹn. Bản sao lưu được kiểm thử giúp khôi phục tính sẵn sàng."
    }
  ],
  "attackScenarios": [
    {
      "id": "s1",
      "active": true,
      "createdAt": "2026-12-10T09:00:00+07:00",
      "updatedAt": "2026-12-10T09:00:00+07:00",
      "chapterId": "ch1",
      "type": "Phishing",
      "title": "Thư giả mạo phòng đào tạo",
      "steps": [
        {
          "label": "Hộp thư",
          "event": "Một thông báo bất ngờ yêu cầu xác nhận học bổng trước khi hết hạn.",
          "defense": "Dừng lại. So sánh địa chỉ gửi với địa chỉ chính thức đã lưu."
        },
        {
          "label": "Xác minh",
          "event": "Tên hiển thị quen thuộc nhưng địa chỉ gửi khác danh bạ của trường.",
          "defense": "Tự mở cổng trường từ dấu trang. Không dùng đường dẫn trong thư."
        },
        {
          "label": "Báo cáo",
          "event": "Phòng đào tạo xác nhận không phát hành thông báo này.",
          "defense": "Báo cáo thư lừa đảo theo quy trình của trường, sau đó xóa thư."
        }
      ]
    },
    {
      "id": "s2",
      "active": true,
      "createdAt": "2026-12-10T09:00:00+07:00",
      "updatedAt": "2026-12-10T09:00:00+07:00",
      "chapterId": "ch2",
      "type": "Brute-force",
      "title": "Cảnh báo đăng nhập liên tiếp",
      "steps": [
        {
          "label": "Cảnh báo",
          "event": "Hệ thống giả lập ghi nhận hàng loạt lần xác thực thất bại.",
          "defense": "Kiểm tra cảnh báo và xác minh với chủ tài khoản qua kênh tin cậy."
        },
        {
          "label": "Hạn chế",
          "event": "Số lần thất bại vượt mức quy định trong mô phỏng.",
          "defense": "Áp dụng giới hạn tần suất và xác minh bổ sung theo chính sách."
        },
        {
          "label": "Rà soát",
          "event": "Chủ tài khoản không nhận ra hoạt động vừa rồi.",
          "defense": "Kiểm tra phiên đăng nhập, thu hồi phiên lạ và hướng dẫn bật xác thực nhiều yếu tố."
        }
      ]
    },
    {
      "id": "s3",
      "active": true,
      "createdAt": "2026-12-10T09:00:00+07:00",
      "updatedAt": "2026-12-10T09:00:00+07:00",
      "chapterId": "ch3",
      "type": "SQL injection",
      "title": "Ranh giới dữ liệu truy vấn",
      "steps": [
        {
          "label": "Biểu mẫu",
          "event": "Bộ dữ liệu mẫu có giá trị khác với kiểu dữ liệu dự kiến.",
          "defense": "Kiểm tra định dạng và chuyển giá trị sang đúng kiểu dữ liệu."
        },
        {
          "label": "Truy vấn",
          "event": "Sơ đồ cho thấy rủi ro khi nội dung nhập và cấu trúc truy vấn bị trộn lẫn.",
          "defense": "Tách giá trị bằng truy vấn tham số hóa. Giới hạn quyền của tài khoản ứng dụng."
        },
        {
          "label": "Phản hồi",
          "event": "Một lỗi truy vấn có thể làm lộ thông tin nội bộ.",
          "defense": "Trả thông báo chung cho người dùng và chuyển chi tiết vào nhật ký được bảo vệ."
        }
      ]
    },
    {
      "id": "s4",
      "active": true,
      "createdAt": "2026-12-10T09:00:00+07:00",
      "updatedAt": "2026-12-10T09:00:00+07:00",
      "chapterId": "ch3",
      "type": "XSS",
      "title": "Bình luận chưa được tin cậy",
      "steps": [
        {
          "label": "Bình luận",
          "event": "Một bình luận có ký hiệu định dạng ngoài dự kiến.",
          "defense": "Coi nội dung là dữ liệu chưa tin cậy."
        },
        {
          "label": "Hiển thị",
          "event": "Nếu trình duyệt diễn giải văn bản thành mã, người đọc có thể gặp rủi ro.",
          "defense": "Dùng textContent khi chỉ cần hiển thị chữ và mã hóa theo đúng ngữ cảnh."
        },
        {
          "label": "Kiểm tra",
          "event": "Màn hình xem trước cho thấy bình luận là văn bản thuần.",
          "defense": "Rà soát ở cả trang chi tiết và khu vực kiểm duyệt."
        }
      ]
    },
    {
      "id": "s5",
      "active": true,
      "createdAt": "2026-12-10T09:00:00+07:00",
      "updatedAt": "2026-12-10T09:00:00+07:00",
      "chapterId": "ch5",
      "type": "Phishing",
      "title": "Lời mời chia sẻ tệp",
      "steps": [
        {
          "label": "Lời mời",
          "event": "Bạn được mời xem tệp từ một tài khoản lạ.",
          "defense": "Không mở tệp khi chưa biết người gửi."
        },
        {
          "label": "Đối chiếu",
          "event": "Người được ghi tên trong thư cho biết họ không chia sẻ tài liệu.",
          "defense": "Dùng chức năng báo cáo có sẵn của hộp thư."
        },
        {
          "label": "Theo dõi",
          "event": "Bộ phận phụ trách tiếp nhận báo cáo.",
          "defense": "Lưu mã tiếp nhận để theo dõi kết quả."
        }
      ]
    }
  ],
  "awarenessQuestions": [
    {
      "id": "q1",
      "active": true,
      "createdAt": "2026-12-10T09:00:00+07:00",
      "updatedAt": "2026-12-10T09:00:00+07:00",
      "chapterId": "ch1",
      "title": "Học bổng đột xuất",
      "sender": "hotro@hoc-bong.invalid",
      "scenario": "Bạn được chọn nhận học bổng. Hãy trả lời kèm mật khẩu và mã xác minh để nhận tiền trong 5 phút.",
      "answer": "Nguy hiểm",
      "explanation": "Thư đòi cả mật khẩu và mã xác minh, đồng thời gây áp lực thời gian. Không trả lời. Hãy báo cáo và xác minh qua trường."
    },
    {
      "id": "q2",
      "active": true,
      "createdAt": "2026-12-10T09:00:00+07:00",
      "updatedAt": "2026-12-10T09:00:00+07:00",
      "chapterId": "ch1",
      "title": "Tài liệu từ người lạ",
      "sender": "files@chia-se.invalid",
      "scenario": "Một tài khoản lạ vừa chia sẻ tệp “Đề cương cuối kỳ”. Bạn chưa từng trao đổi với người này.",
      "answer": "Nghi ngờ",
      "explanation": "Chưa đủ thông tin để tin cậy. Kiểm tra với giảng viên qua kênh lớp trước khi xem."
    },
    {
      "id": "q3",
      "active": true,
      "createdAt": "2026-12-10T09:00:00+07:00",
      "updatedAt": "2026-12-10T09:00:00+07:00",
      "chapterId": "ch2",
      "title": "Yêu cầu xác thực lạ",
      "sender": "Ứng dụng xác thực",
      "scenario": "Bạn đang nghỉ học, không đăng nhập nhưng liên tục nhận yêu cầu phê duyệt phiên mới.",
      "answer": "Nguy hiểm",
      "explanation": "Không duyệt yêu cầu do người khác khởi tạo. Kiểm tra các phiên và báo cáo sự việc."
    },
    {
      "id": "q4",
      "active": true,
      "createdAt": "2026-12-10T09:00:00+07:00",
      "updatedAt": "2026-12-10T09:00:00+07:00",
      "chapterId": "ch5",
      "title": "Xác nhận lịch học",
      "sender": "Cổng trường đã xác minh",
      "scenario": "Bạn tự mở cổng trường bằng dấu trang. Lịch học trong tài khoản khớp với thông báo trực tiếp trên lớp. Không có yêu cầu bổ sung nào.",
      "answer": "An toàn",
      "explanation": "Bạn kiểm tra qua kênh quen thuộc và đối chiếu độc lập. Tình huống này không có dấu hiệu yêu cầu bí mật."
    },
    {
      "id": "q5",
      "active": true,
      "createdAt": "2026-12-10T09:00:00+07:00",
      "updatedAt": "2026-12-10T09:00:00+07:00",
      "chapterId": "ch3",
      "title": "Bình luận mới",
      "sender": "Diễn đàn lớp",
      "scenario": "Một thành viên đưa liên kết rút gọn không kèm mô tả và mời mọi người xem.",
      "answer": "Nghi ngờ",
      "explanation": "Đích đến chưa rõ. Hỏi người đăng và đối chiếu nguồn trước khi quyết định."
    },
    {
      "id": "q6",
      "active": true,
      "createdAt": "2026-12-10T09:00:00+07:00",
      "updatedAt": "2026-12-10T09:00:00+07:00",
      "chapterId": "ch4",
      "title": "Kiểm tra tài liệu",
      "sender": "Kho học liệu đã xác minh",
      "scenario": "Giảng viên cung cấp giá trị băm qua kênh tin cậy. Bạn đối chiếu tệp bài giảng trong kho chính thức và kết quả trùng khớp.",
      "answer": "An toàn",
      "explanation": "Kết quả phù hợp với bản đã được đối chiếu. Dấu băm một mình không chứng minh nguồn gốc nếu nguồn đối chiếu không đáng tin."
    }
  ],
  "cryptoLabs": [
    {
      "id": "lab1",
      "active": true,
      "createdAt": "2026-12-10T09:00:00+07:00",
      "updatedAt": "2026-12-10T09:00:00+07:00",
      "title": "Phép dịch chữ cái",
      "mode": "shift",
      "chapterId": "ch4"
    },
    {
      "id": "lab2",
      "active": true,
      "createdAt": "2026-12-10T09:00:00+07:00",
      "updatedAt": "2026-12-10T09:00:00+07:00",
      "title": "Dấu vân tay SHA-256",
      "mode": "hash",
      "chapterId": "ch4"
    },
    {
      "id": "lab3",
      "active": true,
      "createdAt": "2026-12-10T09:00:00+07:00",
      "updatedAt": "2026-12-10T09:00:00+07:00",
      "title": "Độ mạnh mật khẩu mẫu",
      "mode": "strength",
      "chapterId": "ch2"
    }
  ],
  "submissions": [
    {
      "id": "p1",
      "active": true,
      "createdAt": "2026-12-10T09:00:00+07:00",
      "updatedAt": "2026-12-10T09:00:00+07:00",
      "userId": "u4",
      "questionId": "q1",
      "snapshot": {
        "id": "q1",
        "active": true,
        "createdAt": "2026-12-10T09:00:00+07:00",
        "updatedAt": "2026-12-10T09:00:00+07:00",
        "chapterId": "ch1",
        "title": "Học bổng đột xuất",
        "sender": "hotro@hoc-bong.invalid",
        "scenario": "Bạn được chọn nhận học bổng. Hãy trả lời kèm mật khẩu và mã xác minh để nhận tiền trong 5 phút.",
        "answer": "Nguy hiểm",
        "explanation": "Thư đòi cả mật khẩu và mã xác minh, đồng thời gây áp lực thời gian. Không trả lời. Hãy báo cáo và xác minh qua trường."
      },
      "choice": "Nguy hiểm",
      "reason": "Đã đối chiếu với thông báo trong học phần.",
      "score": 9,
      "status": "Đạt",
      "comment": "Nhận diện đúng. Hãy duy trì thói quen đối chiếu nguồn."
    },
    {
      "id": "p2",
      "active": true,
      "createdAt": "2026-12-10T09:00:00+07:00",
      "updatedAt": "2026-12-10T09:00:00+07:00",
      "userId": "u5",
      "questionId": "q2",
      "snapshot": {
        "id": "q2",
        "active": true,
        "createdAt": "2026-12-10T09:00:00+07:00",
        "updatedAt": "2026-12-10T09:00:00+07:00",
        "chapterId": "ch1",
        "title": "Tài liệu từ người lạ",
        "sender": "files@chia-se.invalid",
        "scenario": "Một tài khoản lạ vừa chia sẻ tệp “Đề cương cuối kỳ”. Bạn chưa từng trao đổi với người này.",
        "answer": "Nghi ngờ",
        "explanation": "Chưa đủ thông tin để tin cậy. Kiểm tra với giảng viên qua kênh lớp trước khi xem."
      },
      "choice": "An toàn",
      "reason": "Đã đối chiếu với thông báo trong học phần.",
      "score": 4,
      "status": "Chưa đạt",
      "comment": "Cần kiểm tra kênh gửi và nguồn của tài liệu."
    },
    {
      "id": "p3",
      "active": true,
      "createdAt": "2026-12-10T09:00:00+07:00",
      "updatedAt": "2026-12-10T09:00:00+07:00",
      "userId": "u6",
      "questionId": "q1",
      "snapshot": {
        "id": "q1",
        "active": true,
        "createdAt": "2026-12-10T09:00:00+07:00",
        "updatedAt": "2026-12-10T09:00:00+07:00",
        "chapterId": "ch1",
        "title": "Học bổng đột xuất",
        "sender": "hotro@hoc-bong.invalid",
        "scenario": "Bạn được chọn nhận học bổng. Hãy trả lời kèm mật khẩu và mã xác minh để nhận tiền trong 5 phút.",
        "answer": "Nguy hiểm",
        "explanation": "Thư đòi cả mật khẩu và mã xác minh, đồng thời gây áp lực thời gian. Không trả lời. Hãy báo cáo và xác minh qua trường."
      },
      "choice": "Nguy hiểm",
      "reason": "Đã đối chiếu với thông báo trong học phần.",
      "score": null,
      "status": "Đang chờ",
      "comment": ""
    },
    {
      "id": "p4",
      "active": true,
      "createdAt": "2026-12-10T09:00:00+07:00",
      "updatedAt": "2026-12-10T09:00:00+07:00",
      "userId": "u4",
      "questionId": "q3",
      "snapshot": {
        "id": "q3",
        "active": true,
        "createdAt": "2026-12-10T09:00:00+07:00",
        "updatedAt": "2026-12-10T09:00:00+07:00",
        "chapterId": "ch2",
        "title": "Yêu cầu xác thực lạ",
        "sender": "Ứng dụng xác thực",
        "scenario": "Bạn đang nghỉ học, không đăng nhập nhưng liên tục nhận yêu cầu phê duyệt phiên mới.",
        "answer": "Nguy hiểm",
        "explanation": "Không duyệt yêu cầu do người khác khởi tạo. Kiểm tra các phiên và báo cáo sự việc."
      },
      "choice": "Nguy hiểm",
      "reason": "Đã đối chiếu với thông báo trong học phần.",
      "score": 10,
      "status": "Đạt",
      "comment": "Nhận diện đúng. Hãy duy trì thói quen đối chiếu nguồn."
    },
    {
      "id": "p5",
      "active": true,
      "createdAt": "2026-12-10T09:00:00+07:00",
      "updatedAt": "2026-12-10T09:00:00+07:00",
      "userId": "u5",
      "questionId": "q4",
      "snapshot": {
        "id": "q4",
        "active": true,
        "createdAt": "2026-12-10T09:00:00+07:00",
        "updatedAt": "2026-12-10T09:00:00+07:00",
        "chapterId": "ch5",
        "title": "Xác nhận lịch học",
        "sender": "Cổng trường đã xác minh",
        "scenario": "Bạn tự mở cổng trường bằng dấu trang. Lịch học trong tài khoản khớp với thông báo trực tiếp trên lớp. Không có yêu cầu bổ sung nào.",
        "answer": "An toàn",
        "explanation": "Bạn kiểm tra qua kênh quen thuộc và đối chiếu độc lập. Tình huống này không có dấu hiệu yêu cầu bí mật."
      },
      "choice": "An toàn",
      "reason": "Đã đối chiếu với thông báo trong học phần.",
      "score": null,
      "status": "Đang chờ",
      "comment": ""
    }
  ],
  "passwordPolicies": [
    {
      "id": "pol1",
      "active": true,
      "createdAt": "2026-12-10T09:00:00+07:00",
      "updatedAt": "2026-12-10T09:00:00+07:00",
      "title": "Thang minh họa của lớp",
      "minLength": 15,
      "requireSpecial": false
    }
  ],
  "records": [
    {
      "id": "r1",
      "active": true,
      "createdAt": "2026-12-10T09:00:00+07:00",
      "updatedAt": "2026-12-10T09:00:00+07:00",
      "userId": "u1",
      "target": "l1"
    },
    {
      "id": "r2",
      "active": true,
      "createdAt": "2026-12-10T09:00:00+07:00",
      "updatedAt": "2026-12-10T09:00:00+07:00",
      "userId": "u4",
      "target": "s1"
    },
    {
      "id": "r3",
      "active": true,
      "createdAt": "2026-12-10T09:00:00+07:00",
      "updatedAt": "2026-12-10T09:00:00+07:00",
      "userId": "u4",
      "target": "l1"
    },
    {
      "id": "r4",
      "active": true,
      "createdAt": "2026-12-10T09:00:00+07:00",
      "updatedAt": "2026-12-10T09:00:00+07:00",
      "userId": "u4",
      "target": "l2"
    },
    {
      "id": "r5",
      "active": true,
      "createdAt": "2026-12-10T09:00:00+07:00",
      "updatedAt": "2026-12-10T09:00:00+07:00",
      "userId": "u4",
      "target": "lab1"
    },
    {
      "id": "r6",
      "active": true,
      "createdAt": "2026-12-10T09:00:00+07:00",
      "updatedAt": "2026-12-10T09:00:00+07:00",
      "userId": "u5",
      "target": "s1"
    },
    {
      "id": "r7",
      "active": true,
      "createdAt": "2026-12-10T09:00:00+07:00",
      "updatedAt": "2026-12-10T09:00:00+07:00",
      "userId": "u5",
      "target": "l1"
    },
    {
      "id": "r8",
      "active": true,
      "createdAt": "2026-12-10T09:00:00+07:00",
      "updatedAt": "2026-12-10T09:00:00+07:00",
      "userId": "u6",
      "target": "l3"
    }
  ],
  "aiTutorLogs": [],
  "feedback": [],
  "notifications": [],
  "config": {
    "registration": true,
    "preview": true,
    "studentLab": true,
    "teacherPublish": true
  }
};
