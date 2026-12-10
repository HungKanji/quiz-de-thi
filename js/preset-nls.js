/**
 * Ngân hàng 200 câu hỏi trắc nghiệm học phần Năng lực số (Digital Competence — Mã HP: 004547)
 * Bám sát Đề cương chi tiết học phần 004547 (Khoa Điện toán và Công nghệ số năng lượng — Trường Đại học Điện lực EPU)
 * & Khung năng lực số cho người học theo Thông tư 02/2025/TT-BGDĐT.
 * Chia theo 5 Chương chuẩn (Chương 1: 1-40, Chương 2: 41-80, Chương 3: 81-130, Chương 4: 131-165, Chương 5: 166-200).
 */

(function (global) {
  'use strict';

  const NLS_QUESTIONS = [
  {
    "n": 1,
    "c": 1,
    "q": "Công nghệ thông tin (CNTT - Information Technology) chủ yếu phục vụ nhóm hoạt động cốt lõi nào sau đây?",
    "o": [
      "Thay thế hoàn toàn con người trong mọi hoạt động lao động chân tay.",
      "Chỉ cung cấp dịch vụ giải trí trực tuyến trên mạng xã hội.",
      "Chỉ chế tạo linh kiện bán dẫn và lắp ráp thiết bị điện gia dụng.",
      "Thu thập, xử lý, lưu trữ và truyền tải/trao đổi thông tin dạng số."
    ],
    "a": "D",
    "e": "CNTT (IT) là lĩnh vực sử dụng hệ thống máy tính, phần mềm và mạng để thu thập, xử lý, lưu trữ và trao đổi thông tin."
  },
  {
    "n": 2,
    "c": 1,
    "q": "Thuật ngữ ICT (Information and Communication Technology) mở rộng hơn so với IT ở khía cạnh nào?",
    "o": [
      "Chỉ áp dụng riêng cho các doanh nghiệp sản xuất công nghiệp nặng.",
      "Tích hợp thêm công nghệ viễn thông và truyền thông kết nối để chia sẻ thông tin.",
      "Chỉ dùng cho các hệ thống máy tính đơn lẻ không kết nối mạng.",
      "Loại bỏ hoàn toàn phần cứng máy tính và chỉ giữ lại phần mềm."
    ],
    "a": "B",
    "e": "ICT (Công nghệ thông tin và truyền thông) kết hợp CNTT với hạ tầng viễn thông, mạng lưới truyền thông giúp kết nối và trao đổi dữ liệu từ xa."
  },
  {
    "n": 3,
    "c": 1,
    "q": "Trong máy tính và các hệ thống số, mọi dữ liệu (văn bản, hình ảnh, âm thanh) đều được biểu diễn ở mức vật lý/logic cơ bản nhất dưới dạng:",
    "o": [
      "Các ký tự chữ cái tiếng Anh từ A đến Z.",
      "Hệ thập phân gồm 10 chữ số từ 0 đến 9.",
      "Hệ nhị phân gồm hai ký hiệu 0 và 1.",
      "Các sóng âm thanh tương tự (Analog) liên tục."
    ],
    "a": "C",
    "e": "Máy tính kỹ thuật số xử lý và lưu trữ mọi dữ liệu dưới dạng chuỗi bit nhị phân gồm hai trạng thái 0 và 1."
  },
  {
    "n": 4,
    "c": 1,
    "q": "Đơn vị đo lường thông tin nhỏ nhất trong hệ thống máy tính là gì và mối quan hệ với Byte như thế nào?",
    "o": [
      "Bit là nhỏ nhất; 1 Byte = 1024 Bit.",
      "Bit là nhỏ nhất; 1 Byte = 8 Bit.",
      "Byte là nhỏ nhất; 1 Byte = 10 Bit.",
      "Kilobyte là nhỏ nhất; 1 Byte = 16 Bit."
    ],
    "a": "B",
    "e": "Bit (Binary Digit) là đơn vị thông tin nhỏ nhất (mang giá trị 0 hoặc 1), và 1 Byte = 8 Bit."
  },
  {
    "n": 5,
    "c": 1,
    "q": "Sự khác biệt cơ bản giữa 'Dữ liệu' (Data) và 'Thông tin' (Information) là gì?",
    "o": [
      "Hai khái niệm hoàn toàn đồng nhất trong mọi ngữ cảnh khoa học máy tính.",
      "Dữ liệu chỉ tồn tại trên giấy, còn thông tin chỉ tồn tại trên máy tính.",
      "Dữ liệu là các sự kiện/con số thô chưa qua xử lý, còn thông tin là dữ liệu đã được xử lý và mang ý nghĩa cho việc ra quyết định.",
      "Dữ liệu luôn chính xác 100%, còn thông tin luôn mang tính phỏng đoán."
    ],
    "a": "C",
    "e": "Theo tháp DIKW (Data → Information → Knowledge → Wisdom), dữ liệu là nguyên liệu thô, sau khi tổng hợp/phân tích trong ngữ cảnh cụ thể mới trở thành thông tin có ý nghĩa."
  },
  {
    "n": 6,
    "c": 1,
    "q": "Bảng mã ký tự nào hiện nay là chuẩn quốc tế phổ biến nhất giúp hiển thị chính xác tiếng Việt có dấu trên hầu hết mọi thiết bị và trình duyệt web?",
    "o": [
      "VNI Windows cổ điển.",
      "TCVN3 (ABC).",
      "Unicode (đặc biệt là định dạng mã hóa UTF-8).",
      "ASCII 7-bit tiêu chuẩn."
    ],
    "a": "C",
    "e": "Unicode (UTF-8) là chuẩn mã hóa đa ngôn ngữ toàn cầu, khắc phục triệt để lỗi font chữ tiếng Việt khi trao đổi tài liệu đa nền tảng."
  },
  {
    "n": 7,
    "c": 1,
    "q": "Phát biểu nào phân biệt đúng nhất giữa 'Số hóa dữ liệu' (Digitization) và 'Chuyển đổi số' (Digital Transformation)?",
    "o": [
      "Chuyển đổi số chỉ là việc scan chứng từ kế toán giấy thành file PDF lưu vào ổ cứng.",
      "Số hóa dữ liệu là chuyển thông tin từ dạng vật lý/analog sang dạng số; còn chuyển đổi số là thay đổi toàn diện mô hình hoạt động, quy trình và văn hóa dựa trên công nghệ số.",
      "Số hóa dữ liệu là bước cao nhất, bao trùm toàn bộ quá trình chuyển đổi số.",
      "Chuyển đổi số chỉ dành cho cơ quan nhà nước, còn số hóa chỉ dành cho doanh nghiệp."
    ],
    "a": "B",
    "e": "Digitization chỉ là chuyển đổi định dạng sang số (ví dụ scan tài liệu), Digitalization là số hóa quy trình, còn Digital Transformation là tái cấu trúc toàn diện mô hình vận hành và tạo giá trị mới bằng công nghệ số."
  },
  {
    "n": 8,
    "c": 1,
    "q": "Chương trình Chuyển đổi số quốc gia của Việt Nam được xây dựng dựa trên 3 trụ cột cốt lõi nào?",
    "o": [
      "Phần cứng số, Phần mềm số, Mạng viễn thông số.",
      "Nông nghiệp số, Công nghiệp số, Dịch vụ số.",
      "Trường học số, Bệnh viện số, Ngân hàng số.",
      "Chính phủ số, Kinh tế số, Xã hội số."
    ],
    "a": "D",
    "e": "Chương trình Chuyển đổi số quốc gia xác định 3 trụ cột chiến lược là Chính phủ số, Kinh tế số và Xã hội số, lấy người dân và doanh nghiệp làm trung tâm."
  },
  {
    "n": 9,
    "c": 1,
    "q": "Khái niệm 'Năng lực số' (Digital Competence) khác với 'Kỹ năng số' (Digital Skills) đơn thuần ở điểm cốt lõi nào?",
    "o": [
      "Năng lực số là sự kết hợp tổng hòa giữa kiến thức, kỹ năng thao tác cùng thái độ, tư duy phản biện, đạo đức và trách nhiệm khi giải quyết vấn đề trong môi trường số.",
      "Năng lực số chỉ yêu cầu thuộc lòng lý thuyết mà không cần thao tác máy tính.",
      "Kỹ năng số rộng hơn năng lực số và chỉ dành cho lập trình viên chuyên nghiệp.",
      "Năng lực số chỉ đo lường tốc độ gõ bàn phím của người học."
    ],
    "a": "A",
    "e": "Digital Competence không chỉ dừng ở thao tác công cụ (Skills) mà bao hàm cả nhận thức (Knowledge), tư duy phản biện, an toàn và thái độ/đạo đức có trách nhiệm (Attitude)."
  },
  {
    "n": 10,
    "c": 1,
    "q": "Theo Thông tư số 02/2025/TT-BGDĐT của Bộ Giáo dục và Đào tạo quy định Khung năng lực số cho người học, khung năng lực này gồm bao nhiêu miền năng lực và năng lực thành phần?",
    "o": [
      "5 miền năng lực và 21 năng lực thành phần.",
      "7 miền năng lực và 28 năng lực thành phần.",
      "4 miền năng lực và 16 năng lực thành phần.",
      "6 miền năng lực và 24 năng lực thành phần."
    ],
    "a": "D",
    "e": "Khung năng lực số cho người học theo Thông tư 02/2025/TT-BGDĐT gồm 6 miền năng lực với 24 năng lực thành phần, chia làm 4 trình độ (8 bậc)."
  },
  {
    "n": 11,
    "c": 1,
    "q": "Miền năng lực thứ VI được bổ sung mang tính cập nhật thời đại trong Khung năng lực số cho người học tại Việt Nam (Thông tư 02/2025/TT-BGDĐT) so với 5 miền truyền thống của DigComp là gì?",
    "o": [
      "Thiết kế mạch viễn thông vệ tinh.",
      "Quản trị hệ thống máy chủ vật lý.",
      "Ứng dụng trí tuệ nhân tạo (AI).",
      "Sửa chữa phần cứng điện tử chuyên sâu."
    ],
    "a": "C",
    "e": "Ngoài 5 miền kế thừa từ DigComp (Khai thác dữ liệu, Giao tiếp & hợp tác, Sáng tạo nội dung số, An toàn, Giải quyết vấn đề), Khung NLS Việt Nam có miền thứ 6 là Ứng dụng trí tuệ nhân tạo (AI)."
  },
  {
    "n": 12,
    "c": 1,
    "q": "Khung năng lực số công dân DigComp (Digital Competence Framework for Citizens) là bộ khung tiêu chuẩn quốc tế nổi tiếng do tổ chức nào phát triển?",
    "o": [
      "Hiệp hội Kế toán Công chứng Anh Quốc (ACCA).",
      "Quỹ Tiền tệ Quốc tế (IMF).",
      "Ủy ban Châu Âu (European Commission - Liên minh Châu Âu EU).",
      "Tổ chức Thương mại Thế giới (WTO)."
    ],
    "a": "C",
    "e": "DigComp được Ủy ban Châu Âu (European Commission) xây dựng và cập nhật (DigComp 2.0, 2.1, 2.2...) làm chuẩn tham chiếu năng lực số cho công dân."
  },
  {
    "n": 13,
    "c": 1,
    "q": "Trong kiến trúc phần cứng máy tính, thành phần nào được ví như 'bộ não' thực hiện các phép tính số học, logic và điều khiển hoạt động của hệ thống?",
    "o": [
      "Bộ vi xử lý trung tâm CPU (Central Processing Unit).",
      "Ổ cứng SSD (Solid State Drive).",
      "Card mạng NIC (Network Interface Card).",
      "Bộ nguồn PSU (Power Supply Unit)."
    ],
    "a": "A",
    "e": "CPU là bộ xử lý trung tâm gồm khối tính toán số học/logic (ALU), khối điều khiển (CU) và các thanh ghi, đóng vai trò đầu não xử lý lệnh của máy tính."
  },
  {
    "n": 14,
    "c": 1,
    "q": "Đặc điểm nào sau đây mô tả đúng về bộ nhớ RAM (Random Access Memory) trong máy tính?",
    "o": [
      "Là bộ nhớ khả biến (tạm thời), dùng để nạp dữ liệu và chương trình đang chạy; dữ liệu sẽ mất khi tắt nguồn điện.",
      "Chỉ cho phép đọc dữ liệu từ nhà sản xuất chứ không thể ghi dữ liệu mới.",
      "Có tốc độ truy xuất chậm hơn nhiều so với ổ cứng cơ học HDD.",
      "Là bộ nhớ lưu trữ vĩnh viễn hệ điều hành ngay cả khi đã rút nguồn điện."
    ],
    "a": "A",
    "e": "RAM là bộ nhớ truy cập ngẫu nhiên tốc độ cao lưu trữ tạm thời các tiến trình đang hoạt động và sẽ giải phóng toàn bộ dữ liệu khi mất điện (volatile memory)."
  },
  {
    "n": 15,
    "c": 1,
    "q": "So với ổ cứng cơ học truyền thống (HDD), ổ cứng thể rắn (SSD) có ưu điểm vượt trội nào sau đây?",
    "o": [
      "Tốc độ đọc/ghi dữ liệu nhanh hơn vượt trội, chống sốc tốt hơn, hoạt động êm ái và tiết kiệm điện năng hơn.",
      "Giá thành trên mỗi Terabyte luôn rẻ hơn HDD gấp 10 lần.",
      "Không bao giờ cần kết nối với bo mạch chủ của máy tính.",
      "Sử dụng đĩa từ quay cơ học nên phát ra tiếng ồn lớn hơn nhưng bền hơn khi rơi vỡ."
    ],
    "a": "A",
    "e": "SSD dùng chip nhớ Flash không có bộ phận chuyển động cơ học, giúp tốc độ khởi động máy/mở ứng dụng nhanh gấp nhiều lần HDD và chịu va đập tốt."
  },
  {
    "n": 16,
    "c": 1,
    "q": "Nhóm thiết bị nào sau đây CHỈ bao gồm các thiết bị đầu vào (Input Devices) của máy tính?",
    "o": [
      "Màn hình, máy in, loa, máy chiếu.",
      "Bàn phím, màn hình cảm ứng, máy chiếu.",
      "Bàn phím, chuột, máy quét (Scanner), micro.",
      "Chuột, máy in laser, tai nghe không dây."
    ],
    "a": "C",
    "e": "Bàn phím, chuột, máy quét và micro đều làm nhiệm vụ thu nhận dữ liệu/tín hiệu từ bên ngoài đưa vào máy tính xử lý."
  },
  {
    "n": 17,
    "c": 1,
    "q": "Phần mềm nào dưới đây thuộc nhóm 'Phần mềm hệ thống' (System Software)?",
    "o": [
      "Phần mềm chỉnh sửa video CapCut.",
      "Microsoft Excel và phần mềm kế toán MISA.",
      "Hệ điều hành Windows 11, Linux (Ubuntu), macOS.",
      "Trình duyệt Google Chrome và ứng dụng Canva."
    ],
    "a": "C",
    "e": "Hệ điều hành (Windows, Linux, macOS, Android, iOS) và trình điều khiển thiết bị (Driver) là phần mềm hệ thống làm nền tảng quản lý phần cứng để phần mềm ứng dụng chạy trên đó."
  },
  {
    "n": 18,
    "c": 1,
    "q": "Chức năng chính của Trình điều khiển thiết bị (Device Driver) trong hệ thống máy tính là gì?",
    "o": [
      "Soạn thảo hợp đồng và lập bảng cân đối kế toán.",
      "Đóng vai trò cầu nối phiên dịch giúp hệ điều hành giao tiếp và điều khiển đúng một thiết bị phần cứng cụ thể (như máy in, card đồ họa).",
      "Diệt virus và chặn các email quảng cáo rác.",
      "Nén dung lượng tệp video xuống nhỏ hơn để gửi qua mạng."
    ],
    "a": "B",
    "e": "Driver là phần mềm hệ thống chuyên biệt giúp hệ điều hành nhận diện và sử dụng đầy đủ tính năng của từng linh kiện/thiết bị ngoại vi."
  },
  {
    "n": 19,
    "c": 1,
    "q": "Phần mềm mã nguồn mở (Open Source Software) có đặc trưng cốt lõi nào?",
    "o": [
      "Không có bất kỳ quy định giấy phép nào và luôn chứa mã độc nguy hiểm.",
      "Mã nguồn được công khai theo giấy phép mở, cho phép cộng đồng nghiên cứu, sử dụng, sửa đổi và phân phối lại theo điều kiện giấy phép.",
      "Bắt buộc người dùng phải trả phí bản quyền hằng tháng mới được mở ứng dụng.",
      "Là phần mềm dùng thử (Trial) tự động khóa sau 7 ngày cài đặt."
    ],
    "a": "B",
    "e": "Phần mềm mã nguồn mở (như Linux, LibreOffice, Firefox, Python) công bố mã nguồn dưới các giấy phép mở (GPL, MIT, Apache...) cho phép kiểm chứng, tùy biến và chia sẻ."
  },
  {
    "n": 20,
    "c": 1,
    "q": "Trên hệ điều hành Windows, công cụ mặc định nào dùng để duyệt, tổ chức, sao chép, đổi tên các tệp tin (File) và thư mục (Folder)?",
    "o": [
      "Task Manager.",
      "Device Manager.",
      "File Explorer (phím tắt Windows + E).",
      "Command Firewall."
    ],
    "a": "C",
    "e": "File Explorer (Windows + E) là trình quản lý tệp và thư mục trực quan trên hệ điều hành Windows."
  },
  {
    "n": 21,
    "c": 1,
    "q": "Khi máy tính Windows có một ứng dụng bị 'treo' (Not Responding), công cụ hệ thống nào giúp kiểm tra mức tiêu thụ CPU/RAM và buộc đóng tiến trình đó?",
    "o": [
      "Recycle Bin.",
      "Task Manager (tổ hợp phím Ctrl + Shift + Esc).",
      "Microsoft Paint.",
      "Disk Defragmenter."
    ],
    "a": "B",
    "e": "Task Manager (Ctrl + Shift + Esc) cho phép theo dõi hiệu năng CPU, RAM, Disk, Network và kết thúc (End task) các ứng dụng bị treo."
  },
  {
    "n": 22,
    "c": 1,
    "q": "Cách đặt tên tệp báo cáo nào sau đây tuân thủ tốt nhất nguyên tắc quản lý tệp tin khoa học, dễ sắp xếp theo trình tự thời gian và an toàn đa nền tảng?",
    "o": [
      "tai lieu moi (1) (2).xlsx",
      "Báo cáo ngày 10/12/2026: bản mới*.xlsx",
      "baocaocuoicung_final_final_sua_lan3.docx",
      "2026-12-10_BaoCaoTaiChinh_Q4_v1.xlsx"
    ],
    "a": "D",
    "e": "Đặt ngày theo chuẩn ISO (YYYY-MM-DD) ở đầu, không dùng dấu cách/ký tự đặc biệt cấm (/, :, *) và ghi rõ phiên bản (v1) giúp tệp tự sắp xếp đúng thứ tự thời gian và dễ tra cứu."
  },
  {
    "n": 23,
    "c": 1,
    "q": "Trong quản lý tệp tin, phần mở rộng (File Extension) nào sau đây tương ứng với tệp dữ liệu bảng phân cách bằng dấu phẩy, rất phổ biến khi xuất/nhập dữ liệu giữa phần mềm kế toán và Excel?",
    "o": [
      ".png",
      ".exe",
      ".csv",
      ".mp4"
    ],
    "a": "C",
    "e": "CSV (Comma-Separated Values - .csv) là định dạng văn bản thuần lưu dữ liệu dạng bảng ngăn cách bởi dấu phẩy, tương thích với hầu hết phần mềm kế toán, CSDL và Excel/Google Sheets."
  },
  {
    "n": 24,
    "c": 1,
    "q": "Ưu điểm lớn nhất của định dạng tệp PDF (Portable Document Format) khi gửi báo cáo, hóa đơn điện tử hoặc hồ sơ chính thức là gì?",
    "o": [
      "Cho phép bất kỳ người nhận nào cũng dễ dàng sửa đổi số liệu bên trong như bảng tính Excel.",
      "Giữ nguyên bố cục, phông chữ và định dạng hiển thị đồng nhất trên mọi thiết bị và hệ điều hành.",
      "Tự động dịch nội dung sang mọi ngôn ngữ mà không cần kết nối mạng.",
      "Luôn tự động xóa tệp sau khi người nhận đọc xong 1 lần."
    ],
    "a": "B",
    "e": "PDF cố định bố cục trang, font chữ, biểu đồ giúp tài liệu hiển thị và in ấn y hệt bản gốc trên mọi máy tính hay điện thoại mà không bị nhảy dòng/lỗi font."
  },
  {
    "n": 25,
    "c": 1,
    "q": "Metadata (Siêu dữ liệu) của một tệp tin kỹ thuật số được hiểu chính xác là gì?",
    "o": [
      "Dữ liệu dùng để mô tả các thuộc tính về tệp tin đó (như tác giả, ngày tạo, kích thước, độ phân giải, tọa độ GPS của ảnh).",
      "Phần mềm chuyên dụng bắt buộc phải cài để giải nén tệp.",
      "Toàn bộ nội dung văn bản chính nằm ở trang đầu tiên của tệp Word.",
      "Một loại virus ẩn bên trong tệp văn bản để đánh cắp mật khẩu."
    ],
    "a": "A",
    "e": "Metadata là 'dữ liệu mô tả về dữ liệu' (tác giả, ngày tạo/chỉnh sửa, dung lượng, thông số camera EXIF...), hỗ trợ phân loại, tìm kiếm và kiểm chứng nguồn gốc tệp."
  },
  {
    "n": 26,
    "c": 1,
    "q": "Việc nén nhiều tệp và thư mục thành một tệp `.zip` duy nhất trước khi đính kèm gửi qua Email mang lại lợi ích gì?",
    "o": [
      "Tăng độ phân giải của các bức ảnh bên trong lên gấp đôi.",
      "Biến mọi tệp Word bên trong thành tệp video trình chiếu.",
      "Gom gọn cấu trúc thư mục vào 1 tệp duy nhất và giảm dung lượng lưu trữ/truyền tải.",
      "Tự động kiểm tra và sửa lỗi chính tả tiếng Việt trong tất cả tài liệu."
    ],
    "a": "C",
    "e": "Nén tệp (.zip) giúp giảm kích thước tổng thể nhờ thuật toán nén không mất dữ liệu (lossless) và giữ nguyên cây thư mục khi gửi qua Email hoặc tải lên đám mây."
  },
  {
    "n": 27,
    "c": 1,
    "q": "Bản chất cốt lõi của Điện toán đám mây (Cloud Computing) là gì?",
    "o": [
      "Truyền tín hiệu mạng thông qua các đám mây trên bầu khí quyển thay cho cáp quang.",
      "Chỉ cho phép truy cập dữ liệu từ đúng một máy tính cố định tại văn phòng.",
      "Cung cấp và sử dụng tài nguyên máy tính (lưu trữ, máy chủ, phần mềm, cơ sở dữ liệu) theo nhu cầu thông qua mạng Internet.",
      "Lưu trữ toàn bộ dữ liệu vào USB cá nhân để mang theo bên người."
    ],
    "a": "C",
    "e": "Cloud Computing phân phối tài nguyên CNTT linh hoạt qua Internet, giúp truy cập mọi lúc mọi nơi, đồng bộ đa thiết bị và mở rộng quy mô dễ dàng."
  },
  {
    "n": 28,
    "c": 1,
    "q": "Khi sinh viên sử dụng trực tiếp Google Docs, Gmail, Canva hoặc phần mềm kế toán online ngay trên trình duyệt web mà không cần tự cài đặt hay quản trị máy chủ, đó là mô hình dịch vụ đám mây nào?",
    "o": [
      "PaaS (Platform as a Service - Nền tảng như một dịch vụ).",
      "IaaS (Infrastructure as a Service - Hạ tầng như một dịch vụ).",
      "SaaS (Software as a Service - Phần mềm như một dịch vụ).",
      "HaaS (Hardware Local Service)."
    ],
    "a": "C",
    "e": "SaaS cung cấp phần mềm hoàn chỉnh chạy trên đám mây cho người dùng cuối (như Google Workspace, Microsoft 365 Web, Canva, MISA AMIS)."
  },
  {
    "n": 29,
    "c": 1,
    "q": "Khái niệm Internet vạn vật (IoT - Internet of Things) đề cập đến điều gì?",
    "o": [
      "Một trang web tra cứu từ điển bách khoa toàn thư trực tuyến.",
      "Hệ thống chỉ kết nối các siêu máy tính trong phòng thí nghiệm hạt nhân.",
      "Mạng lưới các thiết bị vật lý, cảm biến, phương tiện, đồ gia dụng được gắn mạch điện tử/phần mềm và kết nối mạng để tự động thu thập, trao đổi dữ liệu.",
      "Một phần mềm diệt virus cài trên điện thoại thông minh."
    ],
    "a": "C",
    "e": "IoT kết nối các vật thể thực (đồng hồ điện thông minh, camera, cảm biến nhiệt độ, thiết bị đeo sức khỏe...) lên Internet để giám sát và điều khiển thông minh."
  },
  {
    "n": 30,
    "c": 1,
    "q": "Trong công nghệ Dữ liệu lớn (Big Data), các đặc trưng cốt lõi thường được mô tả qua mô hình các chữ V nào sau đây?",
    "o": [
      "Volume (Khối lượng lớn), Velocity (Tốc độ cao), Variety (Đa dạng định dạng), Veracity (Tính xác thực), Value (Giá trị).",
      "Virus, VPN, VLAN, VGA, VRAM.",
      "Video, Voice, Visual, Virtual, Vector.",
      "View, Verify, Vote, Visit, Version."
    ],
    "a": "A",
    "e": "Mô hình 5V kinh điển của Big Data gồm: Volume (khối lượng), Velocity (tốc độ xử lý/phát sinh), Variety (đa dạng nguồn/kiểu dữ liệu), Veracity (độ tin cậy) và Value (giá trị khai thác)."
  },
  {
    "n": 31,
    "c": 1,
    "q": "Tổ hợp phím tắt nào trên Windows dùng để hoàn tác (Undo) thao tác vừa thực hiện nhầm khi đang làm việc với văn bản, bảng tính hoặc thư mục?",
    "o": [
      "Ctrl + Z",
      "Ctrl + Y",
      "Alt + F4",
      "Ctrl + F"
    ],
    "a": "A",
    "e": "Ctrl + Z là phím tắt chuẩn để Hoàn tác (Undo) bước vừa làm; Ctrl + Y dùng để Làm lại (Redo)."
  },
  {
    "n": 32,
    "c": 1,
    "q": "Khi xóa một tệp tin trên ổ đĩa cục bộ của Windows bằng phím `Delete` thông thường, tệp tin đó sẽ đi đâu?",
    "o": [
      "Được chuyển tạm vào Thùng rác (Recycle Bin) và vẫn có thể khôi phục (Restore) lại nếu cần.",
      "Bị xóa vĩnh viễn ngay lập tức và không thể khôi phục bằng cách thông thường.",
      "Tự động được tải lên Google Drive cá nhân.",
      "Tự động gửi sang máy tính khác trong cùng mạng Wi-Fi."
    ],
    "a": "A",
    "e": "Phím Delete đưa tệp vào Recycle Bin (có thể Restore lại); chỉ khi nhấn Shift + Delete hoặc làm rỗng Recycle Bin thì tệp mới bị xóa khỏi danh mục quản lý bình thường."
  },
  {
    "n": 33,
    "c": 1,
    "q": "Nếu dung lượng lưu trữ quy đổi theo hệ nhị phân chuẩn trong tin học, 1 Gigabyte (GB) xấp xỉ/tương đương bao nhiêu Megabyte (MB)?",
    "o": [
      "100 MB",
      "512 MB",
      "1024 MB",
      "2048 MB"
    ],
    "a": "C",
    "e": "Theo hệ cơ số nhị phân (2^10), các bậc dung lượng liên tiếp hơn kém nhau 1024 lần: 1 KB = 1024 B, 1 MB = 1024 KB, 1 GB = 1024 MB, 1 TB = 1024 GB."
  },
  {
    "n": 34,
    "c": 1,
    "q": "Khái niệm 'Công dân số' (Digital Citizen) dùng để chỉ:",
    "o": [
      "Những người chỉ giao tiếp qua mạng và từ chối mọi giao tiếp trực tiếp ngoài đời thực.",
      "Cá nhân có đủ kiến thức, kỹ năng sử dụng công nghệ số hiệu quả để học tập, làm việc, tham gia xã hội một cách an toàn, văn minh, có đạo đức và tuân thủ pháp luật.",
      "Chỉ những người làm nghề lập trình viên hoặc kỹ sư an ninh mạng.",
      "Bất kỳ tài khoản ảo (bot) nào hoạt động tự động trên mạng xã hội."
    ],
    "a": "B",
    "e": "Công dân số là người tham gia môi trường số một cách chủ động, hiệu quả, an toàn và có trách nhiệm pháp lý - đạo đức."
  },
  {
    "n": 35,
    "c": 1,
    "q": "Trong Khung năng lực số cho người học của Việt Nam, các mức độ thành thạo năng lực số được phân chia theo cấu trúc nào?",
    "o": [
      "10 trình độ tương ứng 10 năm học.",
      "4 trình độ (Cơ bản, Trung cấp, Nâng cao, Chuyên sâu) chia thành 8 bậc (từ Bậc 1 đến Bậc 8).",
      "Chỉ có 1 bậc duy nhất là Đạt hoặc Không đạt.",
      "2 trình độ và 4 bậc."
    ],
    "a": "B",
    "e": "Theo Thông tư 02/2025/TT-BGDĐT (tương đồng chuẩn DigComp), Khung năng lực số chia làm 4 trình độ (Cơ bản, Trung cấp, Nâng cao, Chuyên sâu) với 8 bậc phát triển."
  },
  {
    "n": 36,
    "c": 1,
    "q": "Đâu là ví dụ điển hình của trụ cột 'Chính phủ số' mà sinh viên và người dân thường xuyên tiếp cận?",
    "o": [
      "Đặt mua quần áo trên sàn thương mại điện tử Shopee.",
      "Thực hiện thủ tục hành chính trực tuyến trên Cổng Dịch vụ công Quốc gia và sử dụng định danh điện tử VNeID.",
      "Chơi trò chơi điện tử trực tuyến nhiều người chơi.",
      "Nghe nhạc trực tuyến trên ứng dụng Spotify."
    ],
    "a": "B",
    "e": "Cổng Dịch vụ công Quốc gia và ứng dụng định danh điện tử VNeID là các nền tảng cốt lõi của Chính phủ số phục vụ người dân và doanh nghiệp."
  },
  {
    "n": 37,
    "c": 1,
    "q": "Định dạng tệp ảnh nào hỗ trợ nền trong suốt (Transparent background), rất hữu ích khi chèn logo trường/doanh nghiệp vào slide thuyết trình mà không bị dính khung nền trắng?",
    "o": [
      ".png",
      ".bmp",
      ".txt",
      ".jpg / .jpeg"
    ],
    "a": "A",
    "e": "Định dạng PNG (.png) hỗ trợ kênh Alpha (nền trong suốt) và nén không mất dữ liệu sắc nét, trong khi JPEG (.jpg) không hỗ trợ nền trong suốt."
  },
  {
    "n": 38,
    "c": 1,
    "q": "Trong một doanh nghiệp kế toán - kiểm toán hiện đại, việc ứng dụng công nghệ OCR (Optical Character Recognition) giúp giải quyết khâu nào hiệu quả nhất?",
    "o": [
      "Thay thế hoàn toàn kết nối Internet của công ty.",
      "Nhận dạng ký tự quang học để tự động trích xuất chữ và số liệu từ ảnh chụp/bản scan hóa đơn, chứng từ vào phần mềm.",
      "Biến màn hình thường thành màn hình cảm ứng.",
      "Tăng tốc độ quạt tản nhiệt cho máy tính văn phòng."
    ],
    "a": "B",
    "e": "Công nghệ OCR nhận diện văn bản từ hình ảnh/PDF scan thành dữ liệu văn bản có thể chỉnh sửa và nhập tự động vào hệ thống kế toán."
  },
  {
    "n": 39,
    "c": 1,
    "q": "Khi máy tính hoạt động chậm do mở cùng lúc 40 tab trình duyệt web và nhiều bảng tính lớn, nâng cấp linh kiện phần cứng nào thường cải thiện trực tiếp khả năng đa nhiệm này nhất?",
    "o": [
      "Đổi tấm lót chuột kích thước lớn hơn.",
      "Thay bàn phím cơ có đèn LED RGB.",
      "Thay loa ngoài công suất cao hơn.",
      "Nâng cấp dung lượng bộ nhớ RAM."
    ],
    "a": "D",
    "e": "Mở nhiều tab trình duyệt và file lớn tiêu tốn nhiều bộ nhớ tạm thời; nâng cấp RAM giúp hệ thống lưu giữ nhiều tác vụ chạy đồng thời mà không bị nghẽn bộ nhớ ảo."
  },
  {
    "n": 40,
    "c": 1,
    "q": "Khái niệm 'Khoảng cách số' (Digital Divide) phản ánh thách thức nào trong quá trình chuyển đổi số?",
    "o": [
      "Khoảng trống dung lượng còn thừa trong ổ cứng máy tính.",
      "Khoảng thời gian chờ máy tính khởi động lại sau khi cập nhật.",
      "Sự chênh lệch về cơ hội tiếp cận hạ tầng Internet, thiết bị công nghệ và kỹ năng số giữa các nhóm dân cư, vùng miền hoặc thế hệ.",
      "Khoảng cách vật lý tính bằng mét từ ghế ngồi của người dùng tới màn hình máy tính."
    ],
    "a": "C",
    "e": "Digital Divide là sự bất bình đẳng trong khả năng tiếp cận hạ tầng số và năng lực khai thác công nghệ số giữa các khu vực và nhóm xã hội."
  },
  {
    "n": 41,
    "c": 2,
    "q": "Mạng máy tính tiền thân đặt nền móng cho sự ra đời của mạng Internet toàn cầu ngày nay có tên là gì?",
    "o": [
      "ETHERNET.",
      "INTRANET.",
      "ARPANET.",
      "SKYNET."
    ],
    "a": "C",
    "e": "ARPANET (ra đời cuối thập niên 1960 tại Mỹ) là mạng chuyển mạch gói đầu tiên đặt nền tảng cho giao thức TCP/IP và mạng Internet ngày nay."
  },
  {
    "n": 42,
    "c": 2,
    "q": "Phát biểu nào phân biệt chính xác giữa 'Internet' và 'World Wide Web (WWW)'?",
    "o": [
      "World Wide Web ra đời trước và bao gồm cả mạng Internet, Email, FTP bên trong nó.",
      "Internet và World Wide Web là hai tên gọi hoàn toàn đồng nghĩa của cùng một phần mềm.",
      "Internet là hạ tầng mạng lưới kết nối các máy tính toàn cầu; còn World Wide Web là dịch vụ thông tin siêu văn bản (các trang web liên kết với nhau) chạy trên hạ tầng Internet.",
      "Internet chỉ hoạt động trên máy tính để bàn, còn WWW chỉ hoạt động trên điện thoại."
    ],
    "a": "C",
    "e": "Internet là hạ tầng mạng vật lý/giao thức kết nối toàn cầu (chạy Web, Email, VoIP, IoT...), còn WWW (do Tim Berners-Lee phát minh năm 1989) là không gian các tài liệu siêu văn bản truy cập qua HTTP/HTTPS."
  },
  {
    "n": 43,
    "c": 2,
    "q": "Đặc trưng nổi bật nhất của thế hệ Web 2.0 so với Web 1.0 là gì?",
    "o": [
      "Web 2.0 cho phép tương tác hai chiều (Read-Write), người dùng vừa tiếp nhận vừa trực tiếp tạo lập, chia sẻ nội dung (mạng xã hội, blog, wiki, làm việc cộng tác).",
      "Web 2.0 loại bỏ hoàn toàn hình ảnh và video khỏi các trang web.",
      "Web 2.0 chỉ gồm các trang văn bản tĩnh, người dùng chỉ có thể đọc (Read-only) chứ không thể bình luận.",
      "Web 2.0 không cần dùng trình duyệt web để truy cập."
    ],
    "a": "A",
    "e": "Web 1.0 là web tĩnh một chiều (chỉ đọc), còn Web 2.0 bùng nổ tính tương tác, cộng tác và nội dung do người dùng tạo ra (User-Generated Content)."
  },
  {
    "n": 44,
    "c": 2,
    "q": "Xu hướng phát triển của thế hệ Web 3.0 hướng tới những đặc tính công nghệ trọng tâm nào?",
    "o": [
      "Quay trở lại các trang HTML tĩnh không có cơ sở dữ liệu.",
      "Cấm hoàn toàn việc liên kết giữa các trang web.",
      "Web ngữ nghĩa (Semantic Web), tích hợp AI hiểu ngữ cảnh, tính phi tập trung và quyền làm chủ dữ liệu của người dùng.",
      "Chỉ cho phép truy cập bằng mạng cáp đồng tốc độ thấp."
    ],
    "a": "C",
    "e": "Web 3.0 nhấn mạnh khả năng máy tính hiểu ngữ nghĩa dữ liệu (Semantic Web), cá nhân hóa thông minh bằng AI và kiến trúc phi tập trung."
  },
  {
    "n": 45,
    "c": 2,
    "q": "Chu trình xử lý thông tin cơ bản của một hệ thống thông tin máy tính (mô hình IPOS) diễn ra theo trình tự chuẩn nào?",
    "o": [
      "Processing → Input → Storage → Delete.",
      "Output → Input → Storage → Processing.",
      "Input (Nhập) → Processing (Xử lý) → Output (Xuất) → Storage (Lưu trữ).",
      "Storage → Output → Processing → Input."
    ],
    "a": "C",
    "e": "Mô hình IPOS gồm 4 giai đoạn cốt lõi: Input (thu nhận dữ liệu) → Processing (xử lý dữ liệu) → Output (kết xuất thông tin) → Storage (lưu trữ) kèm cơ chế phản hồi (Feedback)."
  },
  {
    "n": 46,
    "c": 2,
    "q": "Một Hệ thống thông tin (Information System - IS) hoàn chỉnh trong tổ chức/doanh nghiệp bao gồm các thành phần cơ bản nào?",
    "o": [
      "Chỉ gồm bộ vi xử lý CPU và bộ nhớ RAM.",
      "Phần cứng, phần mềm, dữ liệu, mạng truyền thông, quy trình/thủ tục và con người.",
      "Chỉ gồm đường truyền Internet mà không có con người hay quy trình.",
      "Chỉ gồm máy in và giấy in văn phòng."
    ],
    "a": "B",
    "e": "Hệ thống thông tin (IS) là sự kết hợp của 6 thành phần: Con người (People), Quy trình (Procedures), Phần cứng (Hardware), Phần mềm (Software), Dữ liệu (Data) và Mạng (Networks)."
  },
  {
    "n": 47,
    "c": 2,
    "q": "Bộ giao thức truyền thông nền tảng quy định cách đóng gói, định tuyến và truyền dữ liệu trên mạng Internet toàn cầu là:",
    "o": [
      "MP3/MP4.",
      "HTML/CSS.",
      "JPEG/PNG.",
      "TCP/IP (Transmission Control Protocol / Internet Protocol)."
    ],
    "a": "D",
    "e": "TCP/IP là bộ giao thức xương sống của Internet, đảm bảo chia nhỏ dữ liệu thành các gói tin (packets), định tuyến qua mạng và ghép lại nguyên vẹn ở đích."
  },
  {
    "n": 48,
    "c": 2,
    "q": "Hệ thống DNS (Domain Name System) trên Internet đảm nhiệm vai trò gì?",
    "o": [
      "Lưu trữ toàn bộ mật khẩu ngân hàng của người dùng.",
      "Tăng dung lượng pin cho máy tính xách tay khi lướt web.",
      "Chỉnh sửa màu sắc hình ảnh hiển thị trên trang web.",
      "Phân giải (ánh xạ) tên miền thân thiện dễ nhớ (như `epu.edu.vn`) sang địa chỉ IP dạng số để máy tính định tuyến kết nối."
    ],
    "a": "D",
    "e": "DNS hoạt động như 'danh bạ của Internet', dịch tên miền con người dễ nhớ (epu.edu.vn) thành địa chỉ IP (ví dụ IPv4/IPv6) mà thiết bị mạng hiểu được."
  },
  {
    "n": 49,
    "c": 2,
    "q": "Tại sao thế hệ địa chỉ IPv6 (128-bit) được triển khai để dần thay thế và bổ sung cho IPv4 (32-bit)?",
    "o": [
      "Vì kho địa chỉ IPv4 (khoảng 4,3 tỷ địa chỉ) dần cạn kiệt trước sự bùng nổ của hàng chục tỷ thiết bị di động và IoT, trong khi IPv6 cung cấp không gian địa chỉ khổng lồ gần như vô hạn.",
      "Vì IPv6 chỉ dùng 8-bit nên ngắn gọn hơn IPv4.",
      "Vì IPv4 không thể truyền được văn bản tiếng Việt.",
      "Vì IPv4 chỉ hoạt động được vào ban ngày."
    ],
    "a": "A",
    "e": "IPv4 dùng 32-bit (~4,3 tỷ địa chỉ), còn IPv6 dùng 128-bit mở rộng không gian địa chỉ lên 2^128 địa chỉ đồng thời cải thiện hiệu quả định tuyến và bảo mật."
  },
  {
    "n": 50,
    "c": 2,
    "q": "Trong địa chỉ URL `https://faf.epu.edu.vn/tin-tuc/thong-bao.html`, thành phần `https` cho biết điều gì?",
    "o": [
      "Giao thức truyền tải siêu văn bản có mã hóa bảo mật (SSL/TLS) giữa trình duyệt và máy chủ web.",
      "Tên nhà cung cấp dịch vụ viễn thông tại địa phương.",
      "Đuôi mở rộng của tệp bảng tính kế toán.",
      "Tên thư mục chứa tệp tin trên máy tính cá nhân."
    ],
    "a": "A",
    "e": "HTTPS (HyperText Transfer Protocol Secure) là giao thức truyền tải web an toàn, mã hóa dữ liệu truyền giữa trình duyệt (Client) và máy chủ (Server)."
  },
  {
    "n": 51,
    "c": 2,
    "q": "Đuôi tên miền cấp cao `.edu.vn` (ví dụ `epu.edu.vn`) thường được cấp và sử dụng cho loại hình tổ chức nào tại Việt Nam?",
    "o": [
      "Các sàn giao dịch thương mại điện tử tư nhân.",
      "Các cơ sở, tổ chức thuộc lĩnh vực giáo dục và đào tạo tại Việt Nam.",
      "Các công ty giải trí truyền hình trả tiền.",
      "Các tổ chức phi chính phủ quốc tế đặt trụ sở ngoài Việt Nam."
    ],
    "a": "B",
    "e": "Tên miền `.edu.vn` dành cho các cơ sở giáo dục - đào tạo tại Việt Nam; tương tự `.gov.vn` dành cho cơ quan nhà nước/chính phủ."
  },
  {
    "n": 52,
    "c": 2,
    "q": "Đâu là sự khác biệt đúng giữa 'Trình duyệt web' (Web Browser) và 'Công cụ tìm kiếm' (Search Engine)?",
    "o": [
      "Google Chrome là công cụ tìm kiếm, còn Google Search là trình duyệt web.",
      "Trình duyệt web (Chrome, Edge, Firefox, Safari) là phần mềm cài trên máy để mở và hiển thị trang web; còn Công cụ tìm kiếm (Google Search, Bing) là dịch vụ web giúp truy vấn, tìm thông tin theo từ khóa.",
      "Máy tính không cần trình duyệt web vẫn mở trực tiếp được công cụ tìm kiếm trên màn hình BIOS.",
      "Hai khái niệm này hoàn toàn giống nhau, không có gì khác biệt."
    ],
    "a": "B",
    "e": "Browser là phần mềm khách (Client) dùng để truy cập và render trang HTML/CSS/JS, còn Search Engine là hệ thống thu thập chỉ mục và truy vấn thông tin trên Web."
  },
  {
    "n": 53,
    "c": 2,
    "q": "Trong mô hình mạng Khách – Chủ (Client – Server) khi bạn đọc tin tức trên cổng thông tin trường đại học, đâu là vai trò của 'Client' và 'Server'?",
    "o": [
      "Trình duyệt trên máy của bạn là Server, còn máy chủ của trường là Client.",
      "Trình duyệt trên thiết bị của bạn là Client gửi yêu cầu (Request), còn máy chủ lưu website của trường là Server xử lý và trả kết quả (Response).",
      "Cả hai máy đều không gửi dữ liệu nào cho nhau.",
      "Server chỉ hoạt động khi bạn tắt kết nối Wi-Fi."
    ],
    "a": "B",
    "e": "Trong mô hình Client - Server, máy khách (trình duyệt người dùng) gửi HTTP Request và máy chủ (Web Server) xử lý rồi phản hồi HTTP Response về cho máy khách hiển thị."
  },
  {
    "n": 54,
    "c": 2,
    "q": "Mạng cục bộ kết nối các máy tính trong phạm vi hẹp như một phòng thực hành tin học, một tầng lầu hay một văn phòng công ty được gọi là gì?",
    "o": [
      "PAN vệ tinh xuyên lục địa.",
      "WAN (Wide Area Network).",
      "GAN (Global Area Network).",
      "LAN (Local Area Network)."
    ],
    "a": "D",
    "e": "LAN (Local Area Network) là mạng cục bộ kết nối các thiết bị trong phạm vi địa lý nhỏ (phòng máy, tòa nhà) với tốc độ cao."
  },
  {
    "n": 55,
    "c": 2,
    "q": "Tệp 'Cookie' mà các trang web lưu trên trình duyệt của người dùng có chức năng chính là gì?",
    "o": [
      "Làm mát vi xử lý của máy tính khi xem video dài.",
      "Thay thế hoàn toàn hệ điều hành Windows.",
      "Tăng dung lượng ổ cứng vật lý của máy tính lên gấp đôi.",
      "Ghi nhớ trạng thái phiên đăng nhập, tùy chọn ngôn ngữ, giỏ hàng hoặc thói quen duyệt web của người dùng đối với trang web đó."
    ],
    "a": "D",
    "e": "HTTP Cookie là mẩu dữ liệu nhỏ trang web lưu ở trình duyệt để duy trì phiên đăng nhập (session), cá nhân hóa cài đặt và phân tích hành vi truy cập."
  },
  {
    "n": 56,
    "c": 2,
    "q": "Bộ nhớ đệm 'Cache' của trình duyệt web có tác dụng gì trong quá trình truy cập Internet?",
    "o": [
      "Mã hóa toàn bộ ổ cứng bằng mật khẩu sinh trắc học.",
      "Lưu tạm các tài nguyên tĩnh (ảnh, CSS, JS) của trang web đã ghé thăm để những lần truy cập sau tải trang nhanh hơn và tiết kiệm băng thông.",
      "Tự động xóa lịch sử tìm kiếm mỗi 5 giây.",
      "Chặn mọi kết nối tới máy chủ DNS."
    ],
    "a": "B",
    "e": "Browser Cache lưu bản sao cục bộ các tệp tĩnh ít thay đổi giúp giảm thời gian tải trang ở các lần mở tiếp theo."
  },
  {
    "n": 57,
    "c": 2,
    "q": "Khi tìm kiếm trên Google, để bắt buộc kết quả trả về phải chứa CHÍNH XÁC nguyên văn cả cụm từ `chuẩn mực kế toán Việt Nam` theo đúng thứ tự từ, bạn nên gõ cú pháp nào?",
    "o": [
      "-chuẩn -mực -kế -toán",
      "filetype:chuẩn mực kế toán Việt Nam",
      "chuẩn OR mực OR kế OR toán",
      "\"chuẩn mực kế toán Việt Nam\""
    ],
    "a": "D",
    "e": "Đặt cụm từ trong cặp dấu ngoặc kép `\"...\"` buộc công cụ tìm kiếm khớp chính xác nguyên cụm từ theo đúng trật tự."
  },
  {
    "n": 58,
    "c": 2,
    "q": "Cú pháp tìm kiếm Google nào sau đây giúp chỉ tìm các tài liệu định dạng PDF về đề cương năng lực số nằm riêng trên tên miền chính thức của Trường Đại học Điện lực?",
    "o": [
      "\"năng lực số\" -site:epu.edu.vn -pdf",
      "\"năng lực số\" site:epu.edu.vn filetype:pdf",
      "\"năng lực số\" domain=epu.edu.vn type=pdf",
      "\"năng lực số\" @epu.edu.vn #pdf"
    ],
    "a": "B",
    "e": "Toán tử `site:epu.edu.vn` giới hạn kết quả trong tên miền EPU và `filetype:pdf` lọc riêng các tệp có định dạng PDF."
  },
  {
    "n": 59,
    "c": 2,
    "q": "Trong cú pháp tìm kiếm nâng cao của Google, dấu trừ đứng sát trước một từ khóa (ví dụ: `\"năng lực số\" -quảngcáo`) có tác dụng gì?",
    "o": [
      "Bắt buộc tìm hình ảnh thay vì văn bản.",
      "Chỉ tìm các tiêu đề in hoa có từ 'quảngcáo'.",
      "Ưu tiên hiển thị các trang có chứa từ 'quảngcáo' lên đầu tiên.",
      "Loại trừ các trang web có chứa từ 'quảngcáo' ra khỏi kết quả tìm kiếm."
    ],
    "a": "D",
    "e": "Toán tử dấu trừ `-từ_khóa` (tương đương phép logic NOT) dùng để loại bỏ các kết quả chứa từ khóa không mong muốn."
  },
  {
    "n": 60,
    "c": 2,
    "q": "Toán tử tìm kiếm `OR` (viết in hoa, ví dụ: `\"kế toán thuế\" OR \"kiểm toán độc lập\"`) trên Google hoạt động theo nguyên tắc nào?",
    "o": [
      "Loại bỏ tất cả các trang có chứa một trong hai cụm từ trên.",
      "Trả về các trang web có chứa ít nhất một trong hai cụm từ (hoặc chứa cả hai).",
      "Chỉ trả về trang nào chứa đúng 10 lần cả hai cụm từ.",
      "Chỉ tìm kiếm trong hộp thư Gmail cá nhân."
    ],
    "a": "B",
    "e": "Toán tử Boolean `OR` mở rộng phạm vi truy vấn để lấy kết quả khớp với từ khóa thứ nhất, từ khóa thứ hai hoặc cả hai."
  },
  {
    "n": 61,
    "c": 2,
    "q": "Nền tảng chuyên biệt nào của Google được thiết kế riêng để tra cứu bài báo khoa học, luận văn, sách chuyên khảo và xem chỉ số trích dẫn học thuật?",
    "o": [
      "Google Photos.",
      "Google Street View.",
      "Google Scholar (scholar.google.com).",
      "Google Maps."
    ],
    "a": "C",
    "e": "Google Scholar là công cụ tìm kiếm học thuật chuyên lập chỉ mục các bài báo nghiên cứu, kỷ yếu hội nghị, luận văn và hỗ trợ xuất trích dẫn chuẩn APA/MLA/ISO."
  },
  {
    "n": 62,
    "c": 2,
    "q": "Trong phân loại nguồn thông tin phục vụ nghiên cứu học thuật, tài liệu nào sau đây được xếp vào 'Nguồn thông tin sơ cấp' (Primary Source)?",
    "o": [
      "Một bài viết trên Wikipedia tóm tắt lại nhiều cuốn sách lịch sử kinh tế.",
      "Danh mục thư mục liệt kê tên các giáo trình trong thư viện.",
      "Báo cáo tài chính kiểm toán gốc do doanh nghiệp công bố hoặc dữ liệu khảo sát gốc do chính nhóm nghiên cứu thu thập.",
      "Một cuốn từ điển thuật ngữ kinh tế tổng hợp."
    ],
    "a": "C",
    "e": "Nguồn sơ cấp (Primary Source) là dữ liệu/văn bản gốc nguyên bản chưa qua diễn giải trung gian (như văn bản luật gốc, báo cáo tài chính gốc, số liệu khảo sát thực nghiệm)."
  },
  {
    "n": 63,
    "c": 2,
    "q": "Mô hình 5 tiêu chí CRAAP thường dùng trong năng lực thông tin để đánh giá độ tin cậy của một nguồn tài liệu số bao gồm:",
    "o": [
      "Copy, Read, Archive, Attach, Print.",
      "Cloud, Router, Account, App, Password.",
      "Click, Rate, Advertise, Approve, Publish.",
      "Currency (Tính cập nhật), Relevance (Tính liên quan), Authority (Thẩm quyền/Uy tín tác giả), Accuracy (Tính chính xác), Purpose (Mục đích)."
    ],
    "a": "D",
    "e": "Khung đánh giá thông tin CRAAP kiểm tra 5 yếu tố: Currency (thời điểm công bố), Relevance (mức độ phù hợp), Authority (uy tín tác giả/cơ quan), Accuracy (bằng chứng kiểm chứng) và Purpose (khách quan hay thương mại/thiên lệch)."
  },
  {
    "n": 64,
    "c": 2,
    "q": "Khi đọc một bài viết chia sẻ trên mạng xã hội có tiêu đề giật gân ('Clickbait') về thay đổi chính sách thuế/học phí, hành động nào thể hiện năng lực kiểm chứng thông tin số đúng đắn?",
    "o": [
      "Chỉ đọc dòng tiêu đề mà không cần đọc nội dung chi tiết bên trong.",
      "Tin tưởng tuyệt đối nếu bài đăng đó có nhiều lượt thả cảm xúc và bình luận.",
      "Chia sẻ ngay lập tức lên mọi nhóm lớp để cảnh báo bạn bè càng nhanh càng tốt.",
      "Đối chiếu chéo thông tin trên cổng thông tin chính thống của cơ quan nhà nước/nhà trường (`.gov.vn`, `.edu.vn`), kiểm tra ngày ban hành và văn bản gốc."
    ],
    "a": "D",
    "e": "Kiểm chứng chéo (Lateral reading / Fact-checking) từ nguồn gốc chính thống (.gov.vn, .edu.vn) và xem ngày tháng phát hành là kỹ năng cốt lõi phòng chống tin giả (Fake news)."
  },
  {
    "n": 65,
    "c": 2,
    "q": "Thuật ngữ 'Deepfake' trên không gian mạng hiện nay dùng để chỉ hiện tượng gì?",
    "o": [
      "Nội dung hình ảnh, giọng nói hoặc video giả mạo được tổng hợp/chỉnh sửa tinh vi bằng công nghệ Học sâu (Deep Learning) để mạo danh người thật.",
      "Phương pháp sao lưu dữ liệu sâu vào ổ cứng ngoài.",
      "Một công cụ tìm kiếm tài liệu học thuật chuyên sâu trong thư viện số.",
      "Một chuẩn cáp quang biển tốc độ cao."
    ],
    "a": "A",
    "e": "Deepfake kết hợp 'Deep Learning' và 'Fake' để ghép mặt, giả giọng nói trong video/cuộc gọi lừa đảo tài chính hoặc phát tán tin sai sự thật."
  },
  {
    "n": 66,
    "c": 2,
    "q": "Hiện tượng 'Bong bóng bộ lọc' (Filter Bubble) hoặc 'Buồng vang thông tin' (Echo Chamber) trên mạng xã hội xảy ra do nguyên nhân nào?",
    "o": [
      "Do trình duyệt chặn toàn bộ hình ảnh quảng cáo.",
      "Do thuật toán gợi ý ưu tiên hiển thị lặp đi lặp lại các nội dung cùng quan điểm với lịch sử tương tác của người dùng, làm hạn chế góc nhìn đa chiều.",
      "Do tốc độ mạng Wi-Fi bị chậm vào giờ cao điểm.",
      "Do màn hình điện thoại bị giảm độ sáng khi tiết kiệm pin."
    ],
    "a": "B",
    "e": "Thuật toán cá nhân hóa của mạng xã hội dễ nhốt người dùng vào 'bong bóng thông tin' chỉ toàn nội dung hợp ý mình, làm giảm tư duy phản biện khách quan."
  },
  {
    "n": 67,
    "c": 2,
    "q": "Theo Khung năng lực số cho người học (Thông tư 02/2025/TT-BGDĐT), Miền năng lực I 'Khai thác dữ liệu và thông tin' bao gồm 3 năng lực thành phần nào?",
    "o": [
      "Cài đặt hệ điều hành; Bấm dây mạng LAN; Cấu hình máy chủ.",
      "Mua sắm trực tuyến; Chơi game thể thao điện tử; Livestream bán hàng.",
      "Lập trình C++; Thiết kế đồ họa 3D; Sửa chữa phần cứng.",
      "Duyệt, tìm kiếm và lọc dữ liệu/thông tin; Đánh giá dữ liệu/thông tin; Quản lý dữ liệu, thông tin và nội dung số."
    ],
    "a": "D",
    "e": "Miền I trong Khung năng lực số chuẩn hóa 3 năng lực cốt lõi: (1.1) Duyệt, tìm kiếm và lọc; (1.2) Đánh giá; và (1.3) Quản lý dữ liệu, thông tin và nội dung số."
  },
  {
    "n": 68,
    "c": 2,
    "q": "Tài nguyên giáo dục mở (OER - Open Educational Resources) có đặc điểm gì?",
    "o": [
      "Các tài liệu giảng dạy, học tập và nghiên cứu thuộc phạm vi công cộng hoặc phát hành dưới giấy phép mở cho phép truy cập, sử dụng, điều chỉnh và chia sẻ miễn phí hợp pháp.",
      "Tất cả các bài giảng có thu phí bản quyền đắt đỏ trên các trang thương mại.",
      "Các tệp tài liệu bị bẻ khóa (crack) trái phép chia sẻ lậu trên diễn đàn.",
      "Tài liệu mật chỉ lưu hành nội bộ trong hội đồng quản trị doanh nghiệp."
    ],
    "a": "A",
    "e": "OER là học liệu số (giáo trình, bài giảng, video, ngân hàng câu hỏi) gắn giấy phép mở (như Creative Commons) thúc đẩy chia sẻ tri thức hợp pháp."
  },
  {
    "n": 69,
    "c": 2,
    "q": "Khi trình duyệt hiển thị mã lỗi `404 Not Found` lúc bạn nhấp vào một đường link tài liệu, điều đó có ý nghĩa gì?",
    "o": [
      "Trình duyệt kết nối được tới máy chủ web nhưng tài nguyên/trang cụ thể tại đường dẫn URL đó không tồn tại hoặc đã bị xóa/di chuyển.",
      "Bàn phím máy tính bị kẹt phím số 4.",
      "Máy tính của bạn đã bị hỏng ổ cứng vật lý.",
      "Bạn chưa cắm dây sạc pin cho laptop."
    ],
    "a": "A",
    "e": "HTTP 404 Not Found báo hiệu máy chủ vẫn phản hồi nhưng không tìm thấy trang/tệp tại đường dẫn URL được yêu cầu."
  },
  {
    "n": 70,
    "c": 2,
    "q": "Định dạng dữ liệu có cấu trúc nhẹ, dễ đọc với cả con người lẫn máy tính, hiện được sử dụng phổ biến nhất để trao đổi dữ liệu giữa các ứng dụng web (API) và lưu xuất bộ đề trên các ứng dụng web là gì?",
    "o": [
      "WAV (Waveform Audio - `.wav`).",
      "AVI (Audio Video Interleave - `.avi`).",
      "BMP (Bitmap Image - `.bmp`).",
      "JSON (JavaScript Object Notation - `.json`)."
    ],
    "a": "D",
    "e": "JSON (.json) lưu trữ dữ liệu dạng cặp khóa - giá trị (`key: value`) và mảng (`[...]`), là chuẩn trao đổi dữ liệu phổ biến nhất trên Web hiện đại."
  },
  {
    "n": 71,
    "c": 2,
    "q": "Chức năng 'Dấu trang' (Bookmark / Favorites - phím tắt `Ctrl + D` trên trình duyệt) giúp người học quản lý thông tin số như thế nào?",
    "o": [
      "Tự động dịch mọi trang web sang tiếng Pháp.",
      "Lưu và phân loại các đường dẫn trang web hữu ích vào thư mục trên trình duyệt để truy cập lại nhanh chóng khi cần.",
      "Tải toàn bộ cơ sở dữ liệu của Google về ổ cứng máy tính.",
      "Tăng tốc độ gói cước Internet của nhà mạng."
    ],
    "a": "B",
    "e": "Bookmark (Ctrl + D) và Bookmark Folders giúp tổ chức các nguồn tài liệu web học thuật khoa học, đồng bộ được qua tài khoản trình duyệt."
  },
  {
    "n": 72,
    "c": 2,
    "q": "Phần mềm nào sau đây là công cụ chuyên dụng hỗ trợ sinh viên và nhà nghiên cứu quản lý tài liệu tham khảo và tự động chèn trích dẫn/danh mục tài liệu chuẩn (APA, IEEE, Harvard) vào Word/Google Docs?",
    "o": [
      "VLC Media Player.",
      "CCleaner.",
      "Zotero hoặc Mendeley.",
      "WinRAR."
    ],
    "a": "C",
    "e": "Zotero, Mendeley và EndNote là các phần mềm quản lý trích dẫn học thuật chuyên nghiệp, tích hợp trực tiếp với MS Word và Google Docs."
  },
  {
    "n": 73,
    "c": 2,
    "q": "Mã định danh số duy nhất và bền vững thường gắn cho các bài báo khoa học quốc tế để tra cứu chính xác dù URL trang web xuất bản có thay đổi được gọi là gì?",
    "o": [
      "DOI (Digital Object Identifier).",
      "MAC Address.",
      "PIN Code.",
      "ZIP Postal Code."
    ],
    "a": "A",
    "e": "DOI (Digital Object Identifier, ví dụ `10.1000/xyz123`) là mã định danh đối tượng số cố định chuẩn hóa cho các ấn phẩm khoa học."
  },
  {
    "n": 74,
    "c": 2,
    "q": "Khi sử dụng chức năng 'Tìm kiếm bằng hình ảnh' (Google Lens / Reverse Image Search), người học có thể giải quyết tốt nhiệm vụ nào sau đây?",
    "o": [
      "Đổi mật khẩu Wi-Fi của quán cà phê.",
      "Tăng dung lượng RAM cho điện thoại thông minh.",
      "Nén tệp âm thanh MP3 thành tệp văn bản.",
      "Truy vết nguồn gốc xuất xứ ban đầu của một bức ảnh để kiểm chứng xem ảnh có bị cắt ghép hay lấy từ một sự kiện cũ để tung tin giả hay không."
    ],
    "a": "D",
    "e": "Tìm kiếm ngược bằng hình ảnh (Reverse Image Search) là kỹ thuật rất mạnh để kiểm chứng nguồn gốc ảnh báo chí, biểu đồ gốc hoặc phát hiện ảnh cũ dùng lại trong tin giả."
  },
  {
    "n": 75,
    "c": 2,
    "q": "Trong truyền thông mạng, thuật ngữ 'Băng thông' (Bandwidth) thường được đo bằng đơn vị `Mbps` hoặc `Gbps` thể hiện điều gì?",
    "o": [
      "Nhiệt độ hoạt động của bộ phát Wi-Fi.",
      "Chiều dài vật lý của sợi dây cáp mạng tính bằng mét.",
      "Tổng số tệp Word đang lưu trong ổ cứng máy tính.",
      "Lưu lượng dữ liệu tối đa có thể truyền tải qua đường truyền mạng trong một đơn vị thời gian (giây)."
    ],
    "a": "D",
    "e": "Bandwidth đo dung lượng truyền dẫn tối đa của kênh mạng trên mỗi giây (Megabits per second - Mbps, Gigabits per second - Gbps)."
  },
  {
    "n": 76,
    "c": 2,
    "q": "Sự khác biệt giữa mạng 'Intranet' và mạng 'Internet' là gì?",
    "o": [
      "Intranet không cho phép mở bất kỳ tài liệu văn bản nào.",
      "Intranet lớn hơn Internet và không dùng giao thức TCP/IP.",
      "Internet chỉ dùng trong một căn phòng nhỏ, còn Intranet phủ sóng toàn thế giới.",
      "Intranet là mạng nội bộ riêng tư chỉ dành cho các thành viên được cấp quyền trong một tổ chức/doanh nghiệp, còn Internet là mạng công cộng kết nối toàn cầu."
    ],
    "a": "D",
    "e": "Intranet ứng dụng công nghệ web/IP nhưng giới hạn quyền truy cập bảo mật trong nội bộ một cơ quan, trường học hoặc doanh nghiệp."
  },
  {
    "n": 77,
    "c": 2,
    "q": "Khi tải một tập dữ liệu thống kê kinh tế từ Cổng dữ liệu mở để phân tích, tiêu chí nào thuộc bước 'Làm sạch dữ liệu' (Data Cleaning) trước khi tính toán?",
    "o": [
      "Xóa ngẫu nhiên một nửa số dòng dữ liệu cho bảng ngắn lại.",
      "Phát hiện và xử lý các dòng trùng lặp, giá trị bị khuyết thiếu (missing values), lỗi định dạng ngày tháng hoặc khoảng trắng thừa.",
      "Đổi màu nền tất cả các ô sang màu đỏ.",
      "Chuyển bảng số liệu sang ảnh chụp màn hình để không tính toán được nữa."
    ],
    "a": "B",
    "e": "Làm sạch và chuẩn hóa dữ liệu (loại bỏ bản ghi trùng, xử lý ô trống, thống nhất kiểu số/ngày tháng, cắt khoảng trắng thừa) là bước tiên quyết để tránh sai lệch kết quả phân tích."
  },
  {
    "n": 78,
    "c": 2,
    "q": "Trên trình duyệt web máy tính, tổ hợp phím tắt `Ctrl + F` có chức năng hữu ích nào khi đang đọc một văn bản quy định dài hàng chục trang?",
    "o": [
      "Tắt kết nối mạng Wi-Fi của máy tính.",
      "Xoay ngược màn hình máy tính 180 độ.",
      "Mở thanh tìm kiếm nhanh để định vị tức thì từ khóa cần tra cứu ngay trong trang hiện tại.",
      "Đóng toàn bộ trình duyệt ngay lập tức."
    ],
    "a": "C",
    "e": "Ctrl + F (Find) giúp tìm và nhảy nhanh tới mọi vị trí xuất hiện của từ khóa trong trang web, tệp PDF hoặc tài liệu dài."
  },
  {
    "n": 79,
    "c": 2,
    "q": "Hệ thống Quản lý học tập trực tuyến viết tắt là LMS (Learning Management System) tại các trường đại học có vai trò chính là gì?",
    "o": [
      "Chỉ dùng để thiết kế bản vẽ mạch điện cao áp.",
      "Ứng dụng chỉnh sửa ảnh chân dung nghệ thuật.",
      "Nền tảng số tập trung để phân phối học liệu/slide, giao - nộp bài tập, thảo luận, tổ chức kiểm tra trắc nghiệm và theo dõi tiến độ học tập.",
      "Phần mềm dùng để ép xung card đồ họa chơi game."
    ],
    "a": "C",
    "e": "LMS (như Moodle, Canvas, E-learning của trường) kết nối giảng viên và sinh viên trong việc quản lý học liệu, bài tập, thảo luận và đánh giá trực tuyến."
  },
  {
    "n": 80,
    "c": 2,
    "q": "Khi trích xuất dữ liệu từ nhiều nguồn web để làm tiểu luận, việc ghi chép lại đầy đủ URL, tên tác giả/tổ chức và ngày truy cập ngay lúc thu thập nhằm mục đích gì?",
    "o": [
      "Đảm bảo khả năng truy xuất nguồn gốc, kiểm chứng lại số liệu và trích dẫn tài liệu tham khảo đúng chuẩn liêm chính học thuật.",
      "Làm cho tệp bài làm nặng thêm để chiếm nhiều dung lượng ổ cứng.",
      "Bắt buộc để phần mềm Word cho phép lưu tệp.",
      "Để trình duyệt web không bị mất kết nối mạng."
    ],
    "a": "A",
    "e": "Lưu thông tin nguồn và ngày truy cập giúp đối chiếu kiểm chứng dữ liệu chính xác và lập danh mục tài liệu tham khảo minh bạch, tránh đạo văn."
  },
  {
    "n": 81,
    "c": 3,
    "q": "Bộ công cụ Google Workspace bao gồm nhóm ứng dụng làm việc và cộng tác cốt lõi nào sau đây?",
    "o": [
      "Microsoft Word, Excel, Access, Publisher cài cục bộ.",
      "Gmail, Google Drive, Google Docs, Google Sheets, Google Slides, Google Meet, Google Calendar.",
      "Photoshop, Illustrator, Premiere Pro, After Effects.",
      "Facebook, Instagram, WhatsApp, Threads."
    ],
    "a": "B",
    "e": "Google Workspace là hệ sinh thái đám mây tích hợp thư điện tử, lưu trữ, soạn thảo, bảng tính, trình chiếu, biểu mẫu, lịch và họp trực tuyến của Google."
  },
  {
    "n": 82,
    "c": 3,
    "q": "Công cụ nào sau đây KHÔNG phải là một ứng dụng nằm trong hệ sinh thái Google Workspace?",
    "o": [
      "Google Drive.",
      "Google Forms.",
      "Google Docs.",
      "Microsoft Word."
    ],
    "a": "D",
    "e": "Microsoft Word thuộc bộ Microsoft Office / Microsoft 365, không thuộc Google Workspace."
  },
  {
    "n": 83,
    "c": 3,
    "q": "Trong Google Workspace, ứng dụng nào cho phép tạo bảng tính, tính toán bằng công thức/hàm và phân tích dữ liệu trực tuyến nhiều người cùng lúc?",
    "o": [
      "Google Keep.",
      "Google Sheets.",
      "Google Sites.",
      "Google Docs."
    ],
    "a": "B",
    "e": "Google Sheets (Google Trang tính) là ứng dụng bảng tính trực tuyến hỗ trợ hàm, biểu đồ, bộ lọc và Pivot Table với khả năng đồng chỉnh sửa thời gian thực."
  },
  {
    "n": 84,
    "c": 3,
    "q": "Google Sheets và Google Docs có thể làm việc ngoại tuyến (Offline) khi tạm thời mất kết nối Internet hay không?",
    "o": [
      "Hoàn toàn không thể trong bất kỳ trường hợp nào.",
      "Chỉ xem được tên tệp chứ tuyệt đối không gõ thêm chữ hay số được.",
      "Có thể, nếu người dùng đã bật trước chế độ truy cập ngoại tuyến (Offline mode) trên trình duyệt hỗ trợ; dữ liệu sẽ tự đồng bộ lại khi có mạng.",
      "Chỉ làm việc ngoại tuyến được vào ban đêm."
    ],
    "a": "C",
    "e": "Khi bật sẵn tính năng 'Sử dụng ngoại tuyến' trên Chrome/Edge (hoặc ứng dụng di động), người dùng vẫn mở và sửa được tệp Google Docs/Sheets/Slides khi mất mạng và hệ thống sẽ tự đồng bộ khi có Internet trở lại."
  },
  {
    "n": 85,
    "c": 3,
    "q": "Ứng dụng Google Calendar (Lịch) hỗ trợ tính năng nổi bật nào trong làm việc nhóm?",
    "o": [
      "Chỉnh sửa hiệu ứng âm thanh cho tệp video dài.",
      "Viết công thức tổng hợp bảng cân đối kế toán.",
      "Quét và diệt mã độc trong ổ cứng máy tính.",
      "Quản lý sự kiện, lên lịch họp nhóm, gửi lời mời tự động kèm link Google Meet và cài đặt nhắc nhở lịch trình."
    ],
    "a": "D",
    "e": "Google Calendar giúp lập kế hoạch thời gian, kiểm tra lịch trống của thành viên, đặt lịch họp định kỳ kèm phòng họp Google Meet và thông báo nhắc hẹn."
  },
  {
    "n": 86,
    "c": 3,
    "q": "Dịch vụ Google Forms (Google Biểu mẫu) phù hợp nhất cho nhu cầu nào sau đây của sinh viên?",
    "o": [
      "Nén thư mục bài tập lớn thành định dạng `.rar`.",
      "Tạo phiếu khảo sát thu thập dữ liệu nghiên cứu hoặc đề trắc nghiệm tự chấm điểm và tự động đổ kết quả sang Google Sheets.",
      "Thiết kế poster đồ họa khổ lớn để in bạt sân khấu.",
      "Ghi âm bài giảng và tách tạp âm chuyên sâu."
    ],
    "a": "B",
    "e": "Google Forms cho phép thiết kế khảo sát, biểu mẫu đăng ký, bài kiểm tra trắc nghiệm và liên kết thời gian thực với Google Sheets để thống kê dữ liệu."
  },
  {
    "n": 87,
    "c": 3,
    "q": "Khi chia sẻ một tệp tài liệu nhóm trên Google Drive cho giảng viên với mong muốn giảng viên có thể bôi đen đoạn văn để ghi chú góp ý nhưng không vô tình xóa mất nội dung gốc, bạn nên cấp quyền nào?",
    "o": [
      "Người chỉnh sửa (Editor) kiêm Chủ sở hữu (Owner).",
      "Người xem (Viewer).",
      "Công khai quyền xóa tệp cho tất cả mọi người trên Internet.",
      "Người nhận xét (Commenter)."
    ],
    "a": "D",
    "e": "Quyền 'Người nhận xét' (Commenter) cho phép đọc, thêm bình luận và đề xuất chỉnh sửa (Suggestions) mà không ghi đè trực tiếp lên nội dung gốc cho tới khi chủ tệp duyệt."
  },
  {
    "n": 88,
    "c": 3,
    "q": "Trong quá trình làm bài tập nhóm trên Google Docs, một thành viên lỡ tay xóa mất 3 trang nội dung quan trọng rồi đóng trình duyệt. Cách xử lý tối ưu nhất là gì?",
    "o": [
      "Bắt buộc cả nhóm phải thức trắng đêm gõ lại từ đầu vì dữ liệu đám mây không lưu bản cũ.",
      "Đổi đuôi tệp sang `.jpg` để chữ tự hiện lại.",
      "Mở mục 'Lịch sử phiên bản' (Version History: File → Version history) để xem ai đã sửa lúc nào và khôi phục lại phiên bản trước khi bị xóa.",
      "Cài lại hệ điều hành Windows cho máy tính của nhóm trưởng."
    ],
    "a": "C",
    "e": "Version History (Ctrl + Alt + Shift + H) trên Google Docs/Sheets/Slides lưu chi tiết lịch sử thay đổi theo từng thành viên và cho phép khôi phục về mốc thời gian bất kỳ."
  },
  {
    "n": 89,
    "c": 3,
    "q": "Hình thức làm việc nhóm nào dưới đây là ví dụ của 'Cộng tác đồng bộ' (Synchronous Collaboration)?",
    "o": [
      "Để lại lời nhắn trên diễn đàn lớp và nhận phản hồi sau 3 ngày.",
      "Gửi email báo cáo tiến độ lúc nửa đêm để sáng hôm sau trưởng nhóm đọc.",
      "Cả nhóm cùng tham gia cuộc họp trực tuyến trên Google Meet / MS Teams và đồng thời chỉnh sửa trực tiếp một bảng Google Sheets theo thời gian thực.",
      "Quay sẵn video hướng dẫn tải lên Drive để các bạn xem lại vào cuối tuần."
    ],
    "a": "C",
    "e": "Cộng tác đồng bộ (Synchronous) diễn ra khi các thành viên tương tác và làm việc cùng một thời điểm thực (real-time); còn lệch thời điểm (như Email, diễn đàn) là không đồng bộ (Asynchronous)."
  },
  {
    "n": 90,
    "c": 3,
    "q": "Các ứng dụng như Trello, Asana hoặc Microsoft Planner chủ yếu hỗ trợ nhóm sinh viên/doanh nghiệp ở khâu nào?",
    "o": [
      "Quản lý công việc và dự án trực quan (theo bảng Kanban: Cần làm - Đang làm - Đã xong, phân công người phụ trách và gắn hạn chót Deadline).",
      "Lập trình nhân hệ điều hành máy tính.",
      "Chỉnh sửa tần số âm thanh phòng thu.",
      "Tăng tốc độ tải tệp Torrent."
    ],
    "a": "A",
    "e": "Trello, Asana, Notion, MS Planner là các công cụ quản lý tác vụ và tiến độ dự án nhóm trực quan, minh bạch hóa trách nhiệm từng thành viên."
  },
  {
    "n": 91,
    "c": 3,
    "q": "Trong Microsoft Word hoặc Google Docs, để tạo được 'Mục lục tự động' (Table of Contents) chuẩn xác và cập nhật nhanh số trang khi sửa bài tiểu luận, bạn cần làm bước nền tảng nào trước?",
    "o": [
      "Chuyển toàn bộ văn bản thành chữ nghệ thuật WordArt.",
      "Tự gõ tay hàng loạt dấu chấm `......` và gõ tay số trang cho từng đề mục.",
      "Chụp ảnh từng trang văn bản dán vào cuối bài.",
      "Áp dụng thống nhất hệ thống kiểu đề mục phân cấp (Styles: `Heading 1`, `Heading 2`, `Heading 3`) cho các tiêu đề chương và mục."
    ],
    "a": "D",
    "e": "Word và Google Docs tự động quét cấu trúc phân cấp `Heading 1, 2, 3...` để sinh Mục lục tự động kèm liên kết nhảy trang và cập nhật số trang chỉ với 1 cú nhấp chuột."
  },
  {
    "n": 92,
    "c": 3,
    "q": "Khi soạn thảo tiểu luận trong MS Word, muốn sang một trang mới ngay lập tức cho Chương tiếp theo mà không bị xô lệch dòng khi thêm/bớt chữ ở chương trước, thao tác chuẩn là gì?",
    "o": [
      "Tăng cỡ chữ của dòng cuối lên 100pt.",
      "Nhấn phím `Enter` liên tục khoảng 25 lần cho đến khi con trỏ nhảy sang trang sau.",
      "Sử dụng chức năng Ngắt trang (`Page Break` hoặc nhấn tổ hợp phím `Ctrl + Enter`).",
      "Nhấn phím cách (`Spacebar`) hàng trăm lần."
    ],
    "a": "C",
    "e": "Ngắt trang bằng `Ctrl + Enter` (Page Break) cố định điểm bắt đầu trang mới cho chương sau, không bị trôi hay lệch bố cục khi chỉnh sửa nội dung phía trên."
  },
  {
    "n": 93,
    "c": 3,
    "q": "Trong MS Word, nếu muốn trang bìa và mục lục đánh số trang La Mã (`i, ii, iii`), còn từ Chương 1 đánh số tự nhiên (`1, 2, 3...`), hoặc xoay ngang riêng 1 trang có bảng kế toán rộng giữa tài liệu dọc, bạn bắt buộc phải dùng công cụ nào?",
    "o": [
      "Section Break (Ngắt phân vùng, ví dụ `Next Page` dưới thẻ Layout → Breaks) kết hợp tắt `Link to Previous` ở Header/Footer.",
      "Format Painter.",
      "Page Break thông thường.",
      "Find and Replace (`Ctrl + H`)."
    ],
    "a": "A",
    "e": "Section Break chia tài liệu thành các phân vùng độc lập, cho phép mỗi phân vùng có kiểu đánh số trang, Header/Footer hoặc hướng giấy (Dọc/Ngang) riêng biệt."
  },
  {
    "n": 94,
    "c": 3,
    "q": "Tính năng 'Track Changes' trong MS Word (tương đương chế độ 'Suggesting / Đề xuất' trong Google Docs) có công dụng gì khi làm việc nhóm?",
    "o": [
      "Xóa toàn bộ hình ảnh trong tài liệu để giảm dung lượng.",
      "Ghi nhận và đánh dấu nổi bật mọi chỗ thêm, xóa, sửa định dạng của người hiệu đính để tác giả xem xét Chấp nhận (Accept) hoặc Từ chối (Reject).",
      "Khóa cứng máy tính không cho ai mở tệp.",
      "Tự động dịch toàn bộ hợp đồng sang tiếng Nhật."
    ],
    "a": "B",
    "e": "Track Changes / Suggesting mode là chuẩn mực cộng tác biên tập văn bản, giúp kiểm soát minh bạch từng thay đổi trước khi chốt bản chính thức."
  },
  {
    "n": 95,
    "c": 3,
    "q": "Tính năng 'Mail Merge' (Trộn thư) trong Microsoft Word giúp tự động hóa công việc nào hiệu quả nhất?",
    "o": [
      "Chuyển đổi tệp PDF ảnh quét thành bảng tính.",
      "Tạo hàng loạt giấy mời, phiếu lương, hợp đồng hoặc thông báo cá nhân hóa từ một mẫu văn bản Word kết nối với danh sách dữ liệu trong Excel.",
      "Gộp 10 tệp nhạc MP3 thành 1 bài hát liên khúc.",
      "Kiểm tra tốc độ đường truyền mạng cáp quang."
    ],
    "a": "B",
    "e": "Mail Merge lấy dữ liệu từng dòng từ bảng Excel (họ tên, mã SV, số tiền...) trộn tự động vào các trường trên biểu mẫu Word để xuất hàng trăm văn bản cá nhân hóa trong vài giây."
  },
  {
    "n": 96,
    "c": 3,
    "q": "Trong MS Excel và Google Sheets, mọi công thức tính toán trong ô bắt buộc phải bắt đầu bằng ký tự nào?",
    "o": [
      "Dấu chấm hỏi (`?`).",
      "Dấu bằng (`=`).",
      "Dấu thăng (`#`).",
      "Dấu chấm phẩy (`;`)."
    ],
    "a": "B",
    "e": "Ký tự dấu bằng `=` ở đầu ô báo cho Excel/Google Sheets biết nội dung phía sau là một biểu thức hoặc hàm tính toán chứ không phải chuỗi văn bản tĩnh."
  },
  {
    "n": 97,
    "c": 3,
    "q": "Trong công thức Excel `=B5*$C$2`, tham chiếu `$C$2` được gọi là loại địa chỉ gì và có đặc điểm như thế nào khi sao chép công thức sang các ô khác?",
    "o": [
      "Địa chỉ tương đối; tự động thay đổi cả cột C và dòng 2 khi kéo sao chép.",
      "Địa chỉ hỗn hợp; chỉ cố định dòng 2 còn cột C thay đổi.",
      "Địa chỉ bị lỗi cú pháp không thể tính toán được.",
      "Địa chỉ tuyệt đối; cố định cả cột C và dòng 2 không thay đổi khi sao chép công thức sang bất kỳ vị trí nào."
    ],
    "a": "D",
    "e": "Dấu `$` trước cả tên cột và số dòng (`$C$2`, nhấn phím tắt `F4`) tạo địa chỉ tuyệt đối, thường dùng để cố định ô tỷ giá, thuế suất VAT hoặc hệ số chung khi kéo công thức."
  },
  {
    "n": 98,
    "c": 3,
    "q": "Sự khác biệt giữa hàm `COUNT` và hàm `COUNTA` trong Excel / Google Sheets là gì?",
    "o": [
      "`COUNT` đếm các ô trống, còn `COUNTA` đếm các ô bị lỗi.",
      "`COUNT` chỉ đếm các ô chứa giá trị kiểu Số (bao gồm ngày giờ dạng số), còn `COUNTA` đếm tất cả các ô không trống (cả số, chữ, công thức).",
      "`COUNT` cộng tổng giá trị các số, còn `COUNTA` tính trung bình cộng.",
      "Hai hàm cho kết quả y hệt nhau trên mọi bảng dữ liệu có chứa chữ."
    ],
    "a": "B",
    "e": "COUNT chỉ đếm ô có dữ liệu số (Numeric), trong khi COUNTA (Count All) đếm mọi ô có dữ liệu (khác rỗng), kể cả văn bản như họ tên sinh viên hay mã hàng."
  },
  {
    "n": 99,
    "c": 3,
    "q": "Trong bảng điểm Excel, để trả về kết quả `\"Đạt\"` nếu điểm tại ô `D2` lớn hơn hoặc bằng `4.0`, ngược lại trả về `\"Học lại\"`, công thức nào sau đây viết đúng?",
    "o": [
      "`=VLOOKUP(D2>=4, \"Đạt\", \"Học lại\")`",
      "`=SUMIF(D2>=4, \"Đạt\", \"Học lại\")`",
      "`=IF(D2>=4, \"Đạt\", \"Học lại\")` (hoặc dùng dấu `;` tùy cài đặt vùng).",
      "`=COUNT(D2, \"Đạt\", \"Học lại\")`"
    ],
    "a": "C",
    "e": "Hàm logic `IF(điều_kiện, giá_trị_nếu_đúng, giá_trị_nếu_sai)` kiểm tra điều kiện `D2>=4` để trả về nhãn tương ứng."
  },
  {
    "n": 100,
    "c": 3,
    "q": "Trong kế toán và quản lý bán hàng trên Excel/Google Sheets, hàm nào dùng để tính TỔNG doanh thu của riêng các hóa đơn thuộc chi nhánh `\"Hà Nội\"`?",
    "o": [
      "`CONCATENATE`",
      "`AVERAGE`",
      "`COUNTIF`",
      "`SUMIF` (hoặc `SUMIFS` khi có nhiều điều kiện)."
    ],
    "a": "D",
    "e": "`SUMIF(vùng_điều_kiện, điều_kiện, vùng_tính_tổng)` dùng để cộng tổng có điều kiện (ví dụ cộng cột Doanh thu khi cột Chi nhánh là \"Hà Nội\")."
  },
  {
    "n": 101,
    "c": 3,
    "q": "Trong hàm dò tìm `=VLOOKUP(A2, $F$2:$H$20, 3, 0)` (hoặc `FALSE` ở đối số cuối), số `0` (hoặc `FALSE`) ở đối số thứ tư có ý nghĩa cực kỳ quan trọng gì?",
    "o": [
      "Yêu cầu hàm tự động làm tròn kết quả về số 0.",
      "Yêu cầu dò tìm CHÍNH XÁC tuyệt đối mã tra cứu `A2` (ví dụ mã tài khoản kế toán, mã sinh viên); nếu không thấy sẽ báo `#N/A` thay vì lấy nhầm giá trị gần đúng.",
      "Bắt buộc bảng phụ phải xóa hết tiêu đề.",
      "Yêu cầu hàm tìm ở dòng số 0 của bảng tính."
    ],
    "a": "B",
    "e": "Đối số thứ 4 của VLOOKUP là `0` (`FALSE`) chỉ định chế độ Exact Match (dò chính xác mã), không yêu cầu bảng dò phải sắp xếp tăng dần và tránh lấy sai dữ liệu."
  },
  {
    "n": 102,
    "c": 3,
    "q": "Hàm `XLOOKUP` trên các phiên bản Excel mới / Google Sheets khắc phục được hạn chế cố hữu nào của hàm `VLOOKUP` truyền thống?",
    "o": [
      "Có thể dò tìm linh hoạt sang cả các cột nằm bên trái cột khóa, mặc định dò chính xác và không bị sai lệch khi chèn/xóa cột ở giữa bảng dò.",
      "Không cần truyền bất kỳ đối số nào vẫn tự đoán được kết quả.",
      "Chỉ dùng được cho dữ liệu hình ảnh chứ không dùng cho văn bản.",
      "Tự động kết nối máy in để in bảng tính ra giấy."
    ],
    "a": "A",
    "e": "VLOOKUP bắt buộc cột khóa phải nằm ngoài cùng bên trái vùng dò và đếm số thứ tự cột cứng, còn XLOOKUP tách riêng mảng tìm kiếm và mảng trả về nên tra trái/phải đều được."
  },
  {
    "n": 103,
    "c": 3,
    "q": "Khi một ô trong Excel hiển thị dãy ký tự `######`, nguyên nhân phổ biến nhất và cách khắc phục là gì?",
    "o": [
      "Máy tính bị nhiễm mã độc; cần cài lại Windows ngay.",
      "Độ rộng của cột hiện tại quá hẹp không đủ hiển thị hết giá trị số/ngày tháng trong ô (hoặc giá trị ngày/giờ âm); chỉ cần kéo rộng cột ra.",
      "Tệp Excel bị mất quyền truy cập Internet.",
      "Hàm bị viết sai tên chính tả; cần đổi tên hàm."
    ],
    "a": "B",
    "e": "`#####` thường không phải lỗi công thức mà do độ rộng cột không đủ hiển thị con số/ngày tháng dài; nhấp đúp vào vách ngăn tiêu đề cột để AutoFit là hiển thị bình thường."
  },
  {
    "n": 104,
    "c": 3,
    "q": "Khi công thức trong Excel trả về mã lỗi `#NAME?`, nguyên nhân thường gặp nhất là gì?",
    "o": [
      "Ổ cứng máy tính đã đầy dung lượng.",
      "Gõ sai chính tả tên hàm (ví dụ `=VLOKUP(...)` thay vì `=VLOOKUP(...)`) hoặc quên đặt chuỗi văn bản trong cặp dấu ngoặc kép `\" \"`.",
      "Thực hiện phép chia một số cho số `0`.",
      "Ô dữ liệu tham chiếu là một bức ảnh."
    ],
    "a": "B",
    "e": "Lỗi `#NAME?` xảy ra khi Excel không nhận diện được tên hàm/tên vùng do gõ sai chính tả hoặc viết hằng chuỗi ký tự mà thiếu dấu ngoặc kép. (Chia cho 0 là `#DIV/0!`)."
  },
  {
    "n": 105,
    "c": 3,
    "q": "Khi chuẩn hóa dữ liệu nhập từ biểu mẫu web vào Excel/Google Sheets, hàm `TRIM` thường được dùng để xử lý lỗi dữ liệu nào?",
    "o": [
      "Xóa toàn bộ các chữ số khỏi chuỗi văn bản.",
      "Loại bỏ tất cả các khoảng trắng thừa ở đầu, cuối chuỗi và rút gọn các khoảng trắng kép ở giữa các từ về đúng 1 dấu cách.",
      "Đổi toàn bộ chữ thường thành chữ IN HOA.",
      "Sắp xếp bảng dữ liệu theo thứ tự giảm dần."
    ],
    "a": "B",
    "e": "Dữ liệu nhập tay rất hay dính dấu cách thừa ở cuối khiến `VLOOKUP` hoặc `SUMIF` không khớp; hàm `TRIM()` giúp cắt sạch khoảng trắng thừa chuẩn xác."
  },
  {
    "n": 106,
    "c": 3,
    "q": "Công cụ nào trong Excel và Google Sheets cho phép tổng hợp, phân nhóm, thống kê và trích xuất dữ liệu đa chiều cực nhanh từ bảng dữ liệu lớn chỉ bằng thao tác kéo thả trường mà không cần viết hàng loạt công thức phức tạp?",
    "o": [
      "Find and Replace.",
      "Goal Seek.",
      "Pivot Table (Bảng tổng hợp dữ liệu động).",
      "Freeze Panes."
    ],
    "a": "C",
    "e": "Pivot Table là công cụ phân tích dữ liệu cốt lõi giúp nhóm hàng/cột, tính tổng/đếm/trung bình, lọc nhanh và trích xuất báo cáo đa chiều chỉ trong vài giây."
  },
  {
    "n": 107,
    "c": 3,
    "q": "Để tạo được một bảng Pivot Table chuẩn xác không bị lỗi thiếu trường, bảng dữ liệu nguồn ban đầu cần đảm bảo quy tắc nào sau đây?",
    "o": [
      "Phải trộn (Merge Cells) tất cả các ô tiêu đề gộp làm một ô duy nhất.",
      "Mỗi cột phải có một tên tiêu đề rõ ràng ở dòng đầu, không để dòng trống/cột trống cắt ngang bảng và mỗi cột có kiểu dữ liệu nhất quán.",
      "Bắt buộc bảng dữ liệu nguồn không được vượt quá 10 dòng.",
      "Phải xóa toàn bộ các cột chứa con số trước khi chèn Pivot Table."
    ],
    "a": "B",
    "e": "Dữ liệu nguồn chuẩn cho Pivot Table phải ở dạng bảng phẳng (Tabular): dòng tiêu đề đầy đủ không rỗng, không Merge Cells ngắt quãng, không có dòng/cột trống chia cắt."
  },
  {
    "n": 108,
    "c": 3,
    "q": "Trong khung thiết lập `PivotTable Fields`, nếu muốn thống kê Tổng chi phí theo từng Phòng ban (hiển thị theo hàng dọc) và chia theo từng Quý (hiển thị theo cột ngang), bạn kéo các trường vào vùng nào?",
    "o": [
      "Phòng ban → `Rows`; Quý → `Columns`; Chi phí → `Values`.",
      "Phòng ban → `Filters`; Quý → `Filters`; Chi phí → `Rows`.",
      "Kéo cả 3 trường vào vùng `Filters`.",
      "Phòng ban → `Values`; Quý → `Values`; Chi phí → `Columns`."
    ],
    "a": "A",
    "e": "Vùng `Rows` tạo tiêu đề dòng (Phòng ban), vùng `Columns` tạo tiêu đề cột chéo (Quý), và vùng `Values` thực hiện phép tính tổng hợp `Sum of Chi phí`."
  },
  {
    "n": 109,
    "c": 3,
    "q": "Điểm khác biệt quan trọng giữa công cụ `Pivot Table` và công cụ `Subtotal` trong Microsoft Excel là gì?",
    "o": [
      "`Subtotal` không cần sắp xếp dữ liệu trước, còn `Pivot Table` bắt buộc phải sắp xếp A-Z mọi cột trước khi tạo.",
      "`Pivot Table` chỉ đếm được văn bản chứ không tính tổng được số tiền.",
      "`Subtotal` chỉ hoạt động trên Google Docs chứ không có trong Excel.",
      "`Subtotal` chèn dòng tổng phụ trực tiếp vào bảng gốc và bắt buộc phải sắp xếp (`Sort`) cột nhóm trước; còn `Pivot Table` tạo báo cáo tổng hợp độc lập (thường ở sheet mới), linh hoạt xoay chuyển đa chiều nhiều trường mà không làm xáo trộn bảng gốc."
    ],
    "a": "D",
    "e": "Subtotal thao tác trực tiếp trên bảng dữ liệu đã được Sort theo cột nhóm, trong khi Pivot Table tách biệt dữ liệu gốc với báo cáo động đa chiều và kết hợp tốt với PivotChart/Slicer."
  },
  {
    "n": 110,
    "c": 3,
    "q": "Sau khi bạn sửa đổi hoặc thêm 50 dòng chứng từ mới vào bảng dữ liệu gốc trong Excel, bảng Pivot Table đã tạo trước đó sẽ cập nhật như thế nào?",
    "o": [
      "Không bao giờ cập nhật được nữa, bắt buộc phải tạo tệp Excel mới.",
      "Phải khởi động lại máy tính thì số liệu mới nhảy.",
      "Cần nhấn lệnh `Refresh` (Làm mới) trên Pivot Table (và đảm bảo vùng nguồn bao phủ dòng mới, tốt nhất là định dạng bảng gốc bằng `Ctrl + T` - Excel Table trước).",
      "Tự động xóa bảng Pivot Table cũ đi."
    ],
    "a": "C",
    "e": "Trong Excel, Pivot Table dùng bộ nhớ đệm (Pivot Cache) nên khi sửa dữ liệu nguồn cần bấm chuột phải chọn `Refresh` (hoặc `Alt + F5`), kết hợp định dạng nguồn là `Table` (`Ctrl + T`) để tự mở rộng dòng mới."
  },
  {
    "n": 111,
    "c": 3,
    "q": "Khi trực quan hóa dữ liệu báo cáo tài chính, loại biểu đồ nào phù hợp nhất để thể hiện CƠ CẤU TỶ TRỌNG (`%`) của 4 khoản mục chi phí trong tổng chi phí năm của doanh nghiệp?",
    "o": [
      "Biểu đồ radar 12 trục.",
      "Biểu đồ hình tròn (Pie Chart / Doughnut Chart).",
      "Biểu đồ nến chứng khoán (Candlestick).",
      "Biểu đồ phân tán (Scatter Plot)."
    ],
    "a": "B",
    "e": "Pie Chart (biểu đồ tròn) tối ưu để biểu diễn tỷ trọng phần trăm đóng góp của một số ít thành phần trong một tổng thể (100%)."
  },
  {
    "n": 112,
    "c": 3,
    "q": "Để biểu diễn XU HƯỚNG biến động doanh thu của công ty liên tục qua 12 tháng trong năm nhằm nhận biết tính mùa vụ và đà tăng trưởng, loại biểu đồ nào trực quan nhất?",
    "o": [
      "Biểu đồ tròn 12 miếng nhỏ.",
      "Biểu đồ đường (Line Chart).",
      "Sơ đồ tổ chức nhân sự (SmartArt Hierarchy).",
      "Bảng chữ thô không định dạng."
    ],
    "a": "B",
    "e": "Biểu đồ đường (Line Chart) là lựa chọn chuẩn mực để trực quan hóa chuỗi dữ liệu theo thời gian (Time-series) và xu hướng tăng/giảm."
  },
  {
    "n": 113,
    "c": 3,
    "q": "Tính năng 'Conditional Formatting' (Định dạng có điều kiện) trong Excel / Google Sheets giúp ích gì khi kiểm soát bảng công nợ khách hàng?",
    "o": [
      "Xóa vĩnh viễn các dòng có số tiền nhỏ hơn 1 triệu đồng.",
      "Tự động gửi email đòi nợ tới khách hàng.",
      "Tự động tô màu nền/màu chữ nổi bật cho các ô thỏa mãn điều kiện đặt trước (ví dụ tự tô đỏ các khoản nợ quá hạn trên 30 ngày).",
      "Khóa mật khẩu không cho mở tệp bảng tính."
    ],
    "a": "C",
    "e": "Conditional Formatting trực quan hóa bảng tính bằng màu sắc, thanh dữ liệu (Data Bars) hoặc biểu tượng tự động thay đổi theo giá trị thực của ô."
  },
  {
    "n": 114,
    "c": 3,
    "q": "Tính năng 'Data Validation' (Xác thực dữ liệu) trong Excel / Google Sheets thường được ứng dụng để làm gì khi thiết kế biểu mẫu nhập liệu nhóm?",
    "o": [
      "Tăng dung lượng bộ nhớ đám mây Google Drive.",
      "Tự động dịch tên sinh viên sang tiếng Anh.",
      "Kiểm soát quy tắc nhập liệu cho ô (ví dụ tạo danh sách thả xuống Dropdown chọn tên Khoa, hoặc chỉ cho nhập điểm từ 0 đến 10) nhằm hạn chế sai sót từ khâu nhập.",
      "Chuyển bảng tính thành tệp trình chiếu PowerPoint."
    ],
    "a": "C",
    "e": "Data Validation giúp chuẩn hóa dữ liệu ngay từ đầu vào (tạo Dropdown list, giới hạn miền số, ngày tháng), ngăn ngừa lỗi gõ sai chính tả khiến thống kê bị lệch."
  },
  {
    "n": 115,
    "c": 3,
    "q": "Khi làm việc với một bảng tính có 2.000 dòng, tính năng nào trong Excel / Google Sheets giúp giữ cố định dòng tiêu đề đầu tiên luôn hiển thị trên màn hình khi bạn cuộn chuột xuống dưới?",
    "o": [
      "Merge & Center.",
      "Freeze Panes (Cố định dòng/cột).",
      "Text to Columns.",
      "Wrap Text."
    ],
    "a": "B",
    "e": "View → Freeze Panes (Cố định trang tính) giúp khóa dòng tiêu đề hoặc cột mã định danh luôn nằm trên màn hình khi cuộn bảng dữ liệu dài."
  },
  {
    "n": 116,
    "c": 3,
    "q": "Trong thiết kế slide thuyết trình chuyên nghiệp (PowerPoint / Google Slides / Canva), nguyên tắc nào sau đây giúp bài trình chiếu dễ theo dõi và thuyết phục nhất?",
    "o": [
      "Copy nguyên văn toàn bộ trang Word dài 500 chữ dán kín mặt slide với cỡ chữ 9pt để đỡ phải nhớ bài.",
      "Mỗi dòng chữ trên một slide dùng một phông chữ và một màu neon chói khác nhau.",
      "Chắt lọc ý chính ngắn gọn (từ khóa, sơ đồ, biểu đồ trực quan), độ tương phản chữ - nền rõ ràng, phông chữ nhất quán và hạn chế lạm dụng hiệu ứng rối mắt.",
      "Chèn 15 hiệu ứng âm thanh nổ lốp bốp vào mỗi lần chuyển dòng."
    ],
    "a": "C",
    "e": "Slide là công cụ trực quan minh họa cho người nói chứ không phải bản chép lời; cần cô đọng từ khóa, trực quan hóa số liệu và giữ hệ màu/font đồng bộ."
  },
  {
    "n": 117,
    "c": 3,
    "q": "Công cụ `Slide Master` (Bản cái trang chiếu) trong PowerPoint / Google Slides dùng để giải quyết nhu cầu nào nhanh nhất?",
    "o": [
      "Kiểm tra lỗi chính tả tiếng Anh tự động.",
      "Nén dung lượng video MP4 bên ngoài màn hình Desktop.",
      "Ghi âm giọng nói của khán giả trong hội trường.",
      "Thiết lập hoặc thay đổi đồng bộ logo, phông chữ, màu sắc chủ đạo và bố cục khung cho toàn bộ hàng chục slide chỉ tại một nơi duy nhất."
    ],
    "a": "D",
    "e": "Slide Master quản lý thiết kế tổng thể ở tầng mẫu (template): sửa logo hay font tiêu đề trên Master sẽ áp dụng tức thì cho mọi slide cùng layout."
  },
  {
    "n": 118,
    "c": 3,
    "q": "Trong một buổi thuyết trình dự án có thời lượng quy định nghiêm ngặt là 10 phút, đến phút thứ 8 bạn mới trình bày được một nửa số slide. Kỹ thuật xử lý tình huống nào chuyên nghiệp nhất?",
    "o": [
      "Xin lỗi rồi dừng bài thuyết trình ngay tại giữa thân bài mà không nêu kết quả hay kết luận.",
      "Phớt lờ ban giám khảo và cứ nói tiếp thêm 15 phút nữa cho hết toàn bộ slide.",
      "Quan sát đồng hồ trên chế độ `Presenter View`, chủ động tóm lược nhanh các ý phụ trung gian và điều hướng chuyển thẳng tới slide Kết quả trọng tâm & Kết luận đúng giờ.",
      "Đọc nhanh gấp ba lần tốc độ bình thường để đọc bằng hết từng chữ trên các slide còn lại."
    ],
    "a": "C",
    "e": "Chế độ Presenter View cung cấp đồng hồ bấm giờ, ghi chú và danh sách thu nhỏ toàn bộ slide giúp người trình bày chủ động kiểm soát nhịp độ và nhảy thẳng tới phần Kết luận cốt lõi đúng thời lượng."
  },
  {
    "n": 119,
    "c": 3,
    "q": "Chế độ 'Presenter View' (Chế độ xem của diễn giả) khi kết nối laptop với máy chiếu ở chế độ mở rộng màn hình (`Extend`) mang lại lợi ích gì?",
    "o": [
      "Tắt màn hình máy chiếu để khán giả không nhìn thấy gì.",
      "Tăng độ phân giải của máy chiếu cũ lên chuẩn 8K.",
      "Màn hình máy chiếu chỉ hiển thị slide trình chiếu toàn màn hình cho khán giả, còn màn hình laptop riêng của diễn giả hiển thị thêm phần Ghi chú (Speaker Notes), slide kế tiếp và bộ đếm thời gian.",
      "Tự động trả lời mọi câu hỏi phản biện của giảng viên bằng giọng nói robot."
    ],
    "a": "C",
    "e": "Presenter View tách biệt giao diện trình chiếu sạch sẽ trên máy chiếu với bảng điều khiển hỗ trợ diễn giả (Notes, Timer, Next slide preview) trên màn hình laptop."
  },
  {
    "n": 120,
    "c": 3,
    "q": "Nền tảng thiết kế trực tuyến Canva nổi bật với thế mạnh nào trong học tập và truyền thông sinh viên?",
    "o": [
      "Phân vùng ổ đĩa cứng và cài đặt BIOS.",
      "Biên dịch mã nguồn hợp ngữ Assembly cho vi điều khiển.",
      "Quản trị hệ thống cơ sở dữ liệu lõi của ngân hàng trung ương.",
      "Cung cấp kho mẫu (templates) phong phú, kéo thả trực quan và hỗ trợ cả nhóm cùng thiết kế slide, infographic, poster trực tuyến theo thời gian thực."
    ],
    "a": "D",
    "e": "Canva là công cụ sáng tạo nội dung trực quan trên đám mây hỗ trợ cộng tác nhóm thời gian thực để làm slide, infographic, sơ đồ tư duy, ấn phẩm truyền thông."
  },
  {
    "n": 121,
    "c": 3,
    "q": "Khi gửi Email trao đổi công việc/học tập cho giảng viên và đính kèm tệp bài tập nhóm, thao tác nào sau đây thể hiện kỹ năng giao tiếp số chuyên nghiệp?",
    "o": [
      "Chia một câu nói thành 10 email gửi liên tiếp cách nhau mỗi phút.",
      "Ghi tiêu đề (Subject) rõ ràng `[Tên môn - Mã lớp] Nhóm X nộp Báo cáo...`, có lời chào/nội dung ngắn gọn, thông báo có tệp đính kèm được đặt tên chuẩn và kiểm tra quyền truy cập nếu gửi link Drive.",
      "Để trống dòng Tiêu đề (Subject), không viết nội dung thư, chỉ ném mỗi tệp đính kèm tên `New folder.rar` rồi bấm Gửi.",
      "Viết toàn bộ email bằng chữ IN HOA màu đỏ gạch chân để gây chú ý mạnh."
    ],
    "a": "B",
    "e": "Email học thuật/công vụ chuẩn mực cần có Subject tóm tắt rõ ngữ cảnh, lời mở đầu - nội dung trọng tâm - thông tin người gửi, tên tệp chuẩn hóa và kiểm tra kỹ tệp/link đính kèm."
  },
  {
    "n": 122,
    "c": 3,
    "q": "Khi cần gửi một thông báo qua Email cho 100 khách mời bên ngoài mà KHÔNG muốn họ nhìn thấy danh sách địa chỉ email cá nhân của nhau (để bảo vệ quyền riêng tư), bạn phải điền danh sách người nhận vào trường nào?",
    "o": [
      "Trường `Subject` (Chủ đề).",
      "Trường `CC` (Carbon Copy).",
      "Trường `BCC` (Blind Carbon Copy).",
      "Trường `To` (Đến)."
    ],
    "a": "C",
    "e": "BCC (Blind Carbon Copy - Sao gửi ẩn danh) ẩn danh sách địa chỉ của những người nhận trong ô BCC đối với nhau, bảo vệ dữ liệu cá nhân và tránh bị 'Reply All' làm phiền hàng loạt."
  },
  {
    "n": 123,
    "c": 3,
    "q": "Sự khác biệt giữa trường `To` và trường `CC` (Carbon Copy) trong giao tiếp Email công sở là gì?",
    "o": [
      "Người ở ô `CC` không bao giờ đọc được nội dung thư.",
      "`CC` tự động xóa tệp đính kèm khỏi bức thư.",
      "`To` chỉ gửi được cho 1 người duy nhất, còn `CC` mới gửi được cho từ 2 người trở lên.",
      "`To` dành cho người nhận chính trực tiếp chịu trách nhiệm xử lý/phản hồi; còn `CC` dành cho những người liên quan cần được thông báo để nắm thông tin phối hợp."
    ],
    "a": "D",
    "e": "`To` hướng tới đối tượng tác nghiệp/trả lời chính, còn `CC` gửi bản sao công khai để các bên liên quan (như giảng viên hướng dẫn, trưởng nhóm) cùng theo dõi luồng công việc."
  },
  {
    "n": 124,
    "c": 3,
    "q": "Khi tham gia cuộc họp hoặc lớp học trực tuyến đông người trên Google Meet / Zoom / Microsoft Teams, quy tắc nào giúp đảm bảo chất lượng âm thanh và văn hóa phòng họp số?",
    "o": [
      "Luôn bật micro toàn thời gian kể cả khi đang ở nơi ồn ào và không phát biểu.",
      "Liên tục chia sẻ màn hình cá nhân đè lên bài giảng của người chủ trì.",
      "Chủ động tắt micro (Mute) khi chưa phát biểu, sử dụng nút 'Giơ tay' (Raise hand) hoặc khung Chat khi muốn đặt câu hỏi và đặt tên hiển thị đúng quy định.",
      "Mở loa ngoài âm lượng tối đa sát cạnh micro để tạo tiếng vang cho sôi động."
    ],
    "a": "C",
    "e": "Tắt micro khi không nói tránh nhiễu tạp âm/vọng âm cho cả phòng họp, dùng tính năng Raise Hand/Chat giúp điều phối thảo luận trật tự và chuyên nghiệp."
  },
  {
    "n": 125,
    "c": 3,
    "q": "Trong Google Drive hoặc Microsoft OneDrive, khi bạn chia sẻ một liên kết tài liệu học tập với tùy chọn 'Chỉ những người trong tổ chức Trường Đại học Điện lực có đường liên kết mới xem được', điều gì xảy ra nếu một người dùng Gmail cá nhân bên ngoài mở link đó?",
    "o": [
      "Tài liệu sẽ tự động biến thành tệp âm thanh.",
      "Hệ thống sẽ từ chối truy cập và yêu cầu đăng nhập tài khoản email thuộc tên miền trường (`@epu.edu.vn`) hoặc gửi yêu cầu xin cấp quyền.",
      "Họ vẫn mở và xóa được tài liệu bình thường.",
      "Tài khoản của chủ sở hữu sẽ bị khóa ngay lập tức."
    ],
    "a": "B",
    "e": "Phân quyền giới hạn theo tên miền tổ chức (Domain-restricted sharing) đảm bảo chỉ các tài khoản nội bộ trường/công ty đã xác thực mới mở được tài liệu."
  },
  {
    "n": 126,
    "c": 3,
    "q": "Lợi ích cốt lõi của việc nhúng biểu đồ từ Google Sheets sang Google Docs/Slides ở chế độ 'Liên kết với bảng tính' (Linked to spreadsheet) là gì?",
    "o": [
      "Biến tệp văn bản thành phần mềm diệt virus.",
      "Làm cho người đọc không thể nhìn thấy các con số trên biểu đồ.",
      "Khi số liệu trong bảng Google Sheets gốc thay đổi, bạn chỉ cần nhấn nút `Update` (Cập nhật) ngay trên Docs/Slides để biểu đồ đồng bộ theo số liệu mới mà không phải chụp ảnh dán lại.",
      "Giúp máy tính không cần dùng màn hình."
    ],
    "a": "C",
    "e": "Liên kết động giữa Sheets và Docs/Slides giúp báo cáo và bài thuyết trình luôn đồng bộ nhất quán với bảng số liệu mới nhất chỉ bằng 1 nút Update."
  },
  {
    "n": 127,
    "c": 3,
    "q": "Trong MS Word và Google Docs, tổ hợp phím `Ctrl + Shift + V` (hoặc Paste Special → Unformatted Text / Chỉ dán văn bản) đặc biệt hữu ích trong tình huống nào?",
    "o": [
      "Khi muốn dán cả phông chữ lạ, màu nền xám và khung bảng lộn xộn từ trang web vào bài tiểu luận.",
      "Khi muốn xóa toàn bộ tài liệu đang soạn.",
      "Khi muốn in tài liệu ra máy in màu.",
      "Khi sao chép nội dung từ trang web vào tài liệu và muốn loại bỏ sạch định dạng rác của web để chữ tự động theo đúng phông chữ, cỡ chữ chuẩn của bài tiểu luận."
    ],
    "a": "D",
    "e": "`Ctrl + Shift + V` dán văn bản thuần (Plain text), loại bỏ hoàn toàn màu nền, font lạ, hyperlink rác từ nguồn copy, giữ định dạng tài liệu sạch và đồng nhất."
  },
  {
    "n": 128,
    "c": 3,
    "q": "Khi sử dụng bảng trắng kỹ thuật số trực tuyến (như Miro, FigJam, Microsoft Whiteboard, Canva Whiteboard) trong thảo luận nhóm từ xa, nhóm có thể thực hiện tốt nhất hoạt động nào?",
    "o": [
      "Động não (Brainstorming) bằng giấy ghi chú ảo (Sticky notes), vẽ sơ đồ tư duy (Mindmap), sơ đồ quy trình cùng lúc với con trỏ thời gian thực của mọi thành viên.",
      "Cài đặt trình điều khiển máy in laser.",
      "Định dạng phân vùng ổ đĩa cứng từ xa.",
      "Chạy phần mềm kiểm tra nhiệt độ CPU."
    ],
    "a": "A",
    "e": "Bảng trắng ảo (Collaborative Digital Whiteboard) là không gian trực quan vô hạn hỗ trợ Brainstorming, Mindmap và lập sơ đồ quy trình nhóm theo thời gian thực."
  },
  {
    "n": 129,
    "c": 3,
    "q": "Trong Microsoft Excel, công cụ `Text to Columns` (Dữ liệu → Văn bản thành cột) dùng để xử lý nhanh tình huống nào?",
    "o": [
      "Tách một cột dữ liệu đang bị gộp chung (ví dụ `2071020089 - Nguyễn Văn A - Kế toán`) thành nhiều cột riêng biệt dựa trên ký tự phân cách (như dấu `-`, dấu phẩy, tab).",
      "Đổi màu giao diện Excel sang chế độ tối.",
      "Tự động vẽ biểu đồ hình tròn 3D.",
      "Gộp 5 sheet khác nhau thành 1 tệp PDF."
    ],
    "a": "A",
    "e": "`Text to Columns` tách nhanh chuỗi dữ liệu có dấu phân cách (Delimiter) hoặc độ rộng cố định thành các cột dữ liệu độc lập để dễ lọc và tính toán."
  },
  {
    "n": 130,
    "c": 3,
    "q": "Trong Google Forms, khi thiết lập biểu mẫu khảo sát, bật tùy chọn 'Bắt buộc' (Required) ở một câu hỏi có tác dụng gì?",
    "o": [
      "Khóa biểu mẫu không nhận thêm phản hồi nào nữa.",
      "Ngăn người trả lời gửi biểu mẫu nếu họ bỏ trống chưa trả lời câu hỏi quan trọng đó, giúp hạn chế dữ liệu khuyết thiếu.",
      "Tự động điền sẵn câu trả lời ngẫu nhiên cho người khảo sát.",
      "Ẩn câu hỏi đó đi không cho bất kỳ ai nhìn thấy."
    ],
    "a": "B",
    "e": "Thiết lập Required đảm bảo thu thập đầy đủ các trường thông tin cốt lõi, giảm tỷ lệ bản ghi thiếu dữ liệu (missing data) khi phân tích."
  },
  {
    "n": 131,
    "c": 4,
    "q": "Mật khẩu nào dưới đây đáp ứng tốt nhất các tiêu chuẩn về mật khẩu mạnh trong bảo mật tài khoản số?",
    "o": [
      "Epu#Kt26!m9$Qx7",
      "nguyenvana2008",
      "password123",
      "123456789"
    ],
    "a": "A",
    "e": "Mật khẩu mạnh cần đủ độ dài (tối thiểu 12 ký tự), kết hợp chữ hoa, chữ thường, chữ số và ký tự đặc biệt, đồng thời không dùng thông tin cá nhân dễ đoán như ngày sinh hay họ tên."
  },
  {
    "n": 132,
    "c": 4,
    "q": "Xác thực hai yếu tố (2FA - Two-Factor Authentication) bảo vệ tài khoản trực tuyến theo nguyên tắc nào?",
    "o": [
      "Cho phép hai người bạn cùng dùng chung một mật khẩu đăng nhập.",
      "Kết hợp hai lớp xác minh độc lập (ví dụ: mật khẩu bạn biết + mã OTP/khóa bảo mật trên thiết bị bạn sở hữu hoặc sinh trắc học của bạn).",
      "Tự động đăng xuất tài khoản sau mỗi 2 phút sử dụng.",
      "Bắt người dùng nhập cùng một mật khẩu hai lần liên tiếp trên cùng một màn hình."
    ],
    "a": "B",
    "e": "2FA/MFA kết hợp ít nhất 2 trong 3 nhóm yếu tố: cái bạn biết (mật khẩu), cái bạn có (ứng dụng Authenticator/khóa cứng/điện thoại) và chính con người bạn (vân tay, khuôn mặt)."
  },
  {
    "n": 133,
    "c": 4,
    "q": "Trong các phương thức nhận mã xác thực hai yếu tố (2FA), phương thức nào được đánh giá AN TOÀN HƠN trước nguy cơ bị đánh cắp/chiếm đoạt SIM điện thoại (SIM Swapping)?",
    "o": [
      "Nhận mã OTP qua tin nhắn văn bản SMS thông thường.",
      "Nhận mật khẩu viết thẳng trong email không mã hóa.",
      "Sử dụng ứng dụng tạo mã xác thực độc lập (như Google Authenticator, Microsoft Authenticator) hoặc khóa bảo mật vật lý (Security Key).",
      "Ghi mã PIN cố định ở phần tiểu sử trang cá nhân mạng xã hội."
    ],
    "a": "C",
    "e": "Ứng dụng Authenticator sinh mã TOTP trực tiếp trên thiết bị (kể cả khi không có sóng di động) và khóa cứng FIDO2 giúp chống lại tấn công giả mạo chuyển vùng/chiếm đoạt SIM SMS."
  },
  {
    "n": 134,
    "c": 4,
    "q": "Tấn công lừa đảo trực tuyến 'Phishing' thường được kẻ gian thực hiện dưới hình thức phổ biến nào?",
    "o": [
      "Gửi email, tin nhắn giả mạo ngân hàng, nhà trường hoặc dịch vụ quen thuộc kèm đường link tới trang đăng nhập giả để đánh cắp mật khẩu và mã OTP.",
      "Nâng cấp phiên bản trình duyệt web chính thức từ nhà phát triển.",
      "Tăng tốc độ quạt tản nhiệt của bộ vi xử lý CPU.",
      "Làm giảm độ sáng màn hình máy tính để tiết kiệm điện."
    ],
    "a": "A",
    "e": "Phishing lợi dụng tâm lý khẩn cấp/lo lắng để dụ nạn nhân nhấp vào tên miền giả mạo gần giống trang thật (ví dụ `epu-login-verify.com`) nhằm chiếm đoạt thông tin đăng nhập/tài chính."
  },
  {
    "n": 135,
    "c": 4,
    "q": "Khi nhận được một email tự xưng là 'Phòng Đào tạo' thông báo bạn sắp bị khóa tài khoản sinh viên trong 30 phút nếu không bấm vào link lạ để nhập lại mật khẩu, cách xử lý an toàn nhất là gì?",
    "o": [
      "Nhấp ngay vào link trong email và điền mật khẩu thật nhanh kẻo hết hạn 30 phút.",
      "Chuyển tiếp email đó cho toàn bộ danh bạ để mọi người cùng bấm thử.",
      "Kiểm tra kỹ địa chỉ tên miền người gửi thực tế, KHÔNG bấm link lạ trong email mà chủ động tự gõ địa chỉ cổng thông tin chính thức của trường (`epu.edu.vn`) trên trình duyệt để kiểm tra.",
      "Trả lời email kèm ảnh chụp căn cước công dân và mật khẩu hiện tại."
    ],
    "a": "C",
    "e": "Luôn kiểm tra kỹ địa chỉ người gửi gốc, cảnh giác với thông điệp hối thúc khẩn cấp và tự truy cập trang chính thức qua bookmark/gõ tay thay vì bấm link đính kèm đáng ngờ."
  },
  {
    "n": 136,
    "c": 4,
    "q": "Loại mã độc nào chuyên mã hóa toàn bộ tệp dữ liệu (hồ sơ kế toán, tài liệu học tập) trên máy tính nạn nhân rồi hiển thị thông báo đòi tiền chuộc để lấy khóa giải mã?",
    "o": [
      "Ransomware (Mã độc tống tiền).",
      "Cookies trình duyệt.",
      "Device Driver.",
      "Adware (Phần mềm quảng cáo)."
    ],
    "a": "A",
    "e": "Ransomware (như WannaCry, LockBit) mã hóa dữ liệu người dùng/doanh nghiệp và tống tiền chuộc; biện pháp phòng thủ hiệu quả nhất là sao lưu định kỳ tách biệt và cập nhật bản vá bảo mật."
  },
  {
    "n": 137,
    "c": 4,
    "q": "Mã độc 'Keylogger' gây nguy hiểm trực tiếp cho người dùng máy tính bằng cơ chế nào?",
    "o": [
      "Tự động dọn dẹp thùng rác hệ thống mỗi tuần.",
      "Chỉ đổi hình nền màn hình sang màu đen mà không lấy dữ liệu.",
      "Âm thầm ghi lại toàn bộ các thao tác gõ phím của người dùng (nhằm đánh cắp tên đăng nhập, mật khẩu, số thẻ ngân hàng) để gửi về cho kẻ tấn công.",
      "Làm hỏng bản lề màn hình máy tính xách tay."
    ],
    "a": "C",
    "e": "Keylogger là dạng phần mềm gián điệp (Spyware) theo dõi thao tác bàn phím và chụp màn hình ngầm để thu thập thông tin nhạy cảm."
  },
  {
    "n": 138,
    "c": 4,
    "q": "Mã độc 'Trojan Horse' (Con ngựa thành Troy) có đặc điểm nhận diện cốt lõi là gì?",
    "o": [
      "Ngụy trang dưới vỏ bọc một phần mềm hữu ích, miễn phí hoặc bản 'crack' phần mềm để đánh lừa người dùng tự tải về và chạy, từ đó mở cửa hậu (Backdoor) cho tin tặc.",
      "Tự nhân bản qua cáp điện nguồn ngay cả khi máy tính đã tắt.",
      "Là một linh kiện phần cứng chính hãng gắn sẵn trên bo mạch chủ.",
      "Là công cụ kiểm tra chính tả tích hợp trong Microsoft Word."
    ],
    "a": "A",
    "e": "Trojan không tự lây lan như Worm mà ẩn mình trong các phần mềm bẻ khóa (crack), game lậu hoặc tệp đính kèm giả mạo để lừa người dùng chủ động kích hoạt."
  },
  {
    "n": 139,
    "c": 4,
    "q": "Tại sao khi đồng hồ ngày/giờ hệ thống trên máy tính bị sai lệch quá nhiều (ví dụ lùi về năm 2015 do hết pin CMOS), trình duyệt thường chặn và báo lỗi bảo mật khi truy cập các trang web `HTTPS`?",
    "o": [
      "Vì trình duyệt đối chiếu thời gian hệ thống với thời hạn hiệu lực (Valid From – Valid To) trên chứng chỉ số SSL/TLS của website; sai ngày giờ khiến chứng chỉ bị coi là chưa có hiệu lực hoặc đã hết hạn.",
      "Vì bàn phím không gõ được chữ cái khi đồng hồ máy tính chạy sai.",
      "Vì Wi-Fi tự động ngắt nguồn điện khi sai múi giờ.",
      "Vì các trang web HTTPS chỉ mở cửa hoạt động vào giờ hành chính."
    ],
    "a": "A",
    "e": "Mỗi chứng chỉ bảo mật SSL/TLS của giao thức HTTPS đều có mốc ngày phát hành và ngày hết hạn chặt chẽ; sai giờ hệ thống sẽ làm quá trình xác thực chứng chỉ thất bại."
  },
  {
    "n": 140,
    "c": 4,
    "q": "Quy tắc sao lưu dữ liệu chuẩn quốc tế `3-2-1` để bảo vệ an toàn dữ liệu quan trọng trước sự cố hỏng ổ cứng hoặc mã độc tống tiền được hiểu là gì?",
    "o": [
      "Xóa bớt dữ liệu sau mỗi 3 tháng, 2 tuần và 1 ngày.",
      "Giữ ít nhất 3 bản sao dữ liệu, lưu trên 2 loại phương tiện lưu trữ khác nhau, trong đó có ít nhất 1 bản đặt ở vị trí tách biệt bên ngoài (off-site / đám mây).",
      "Đặt mật khẩu gồm 3 chữ cái, 2 chữ số và 1 dấu cách.",
      "Sao lưu dữ liệu 3 năm một lần vào 2 thư mục trên 1 ổ đĩa C duy nhất."
    ],
    "a": "B",
    "e": "Quy tắc 3-2-1 (3 bản dữ liệu, 2 môi trường lưu trữ khác nhau như ổ cứng máy + ổ rời/NAS, 1 bản off-site/Cloud) đảm bảo không mất trắng dữ liệu dù hỏng máy hay cháy nổ/nhiễm Ransomware."
  },
  {
    "n": 141,
    "c": 4,
    "q": "Chế độ duyệt web ẩn danh (Incognito / InPrivate) trên trình duyệt thực chất làm gì và KHÔNG làm gì?",
    "o": [
      "Tăng gấp 5 lần tốc độ đường truyền cáp quang.",
      "Tự động cài đặt phần mềm diệt virus miễn phí cho toàn bộ máy tính.",
      "Giúp bạn ẩn danh tuyệt đối 100% trước nhà mạng (ISP), quản trị mạng trường học và mọi trang web.",
      "Không lưu lịch sử duyệt web, cookie và dữ liệu biểu mẫu trên thiết bị cục bộ sau khi đóng cửa sổ ẩn danh; nhưng nhà mạng, quản trị mạng Wi-Fi và trang web bạn đăng nhập vẫn biết lưu lượng truy cập đó."
    ],
    "a": "D",
    "e": "Chế độ ẩn danh chỉ ngăn lưu dấu vết cục bộ trên trình duyệt máy đang dùng (rất tiện khi dùng máy công cộng), chứ không che giấu địa chỉ IP trước ISP hay quản trị viên mạng."
  },
  {
    "n": 142,
    "c": 4,
    "q": "Khi buộc phải sử dụng mạng Wi-Fi công cộng không đặt mật khẩu tại sân bay hoặc quán cà phê, biện pháp nào giúp bảo vệ an toàn thông tin cá nhân tốt nhất?",
    "o": [
      "Tắt tường lửa (Firewall) của Windows để bắt sóng Wi-Fi mạnh hơn.",
      "Tranh thủ đăng nhập tất cả tài khoản ngân hàng và gửi tệp mật không mã hóa.",
      "Tắt tính năng chia sẻ tệp nội bộ, ưu tiên truy cập trang có `HTTPS`, sử dụng kết nối mạng riêng ảo (`VPN`) uy tín hoặc chuyển sang 4G/5G cá nhân khi giao dịch tài chính nhạy cảm.",
      "Chia sẻ mật khẩu email cho nhân viên quán cà phê giữ hộ."
    ],
    "a": "C",
    "e": "Wi-Fi công cộng mở rất dễ bị nghe lén gói tin (Sniffing) hoặc giả mạo điểm phát (Evil Twin); dùng 4G/5G hoặc VPN mã hóa đường truyền giúp bảo vệ giao dịch tài chính."
  },
  {
    "n": 143,
    "c": 4,
    "q": "Tường lửa (Firewall) trên hệ điều hành hoặc thiết bị mạng đóng vai trò gì?",
    "o": [
      "Tăng độ tương phản màu sắc cho màn hình LCD.",
      "Giám sát, kiểm soát và lọc lưu lượng mạng ra/vào dựa trên bộ quy tắc bảo mật nhằm ngăn chặn các kết nối trái phép.",
      "Tự động viết báo cáo thực tập tốt nghiệp cho sinh viên.",
      "Làm giảm nhiệt độ vật lý của vỏ máy tính khi trời nóng."
    ],
    "a": "B",
    "e": "Firewall hoạt động như chốt kiểm soát an ninh giữa máy tính/mạng nội bộ và mạng bên ngoài, chặn các cổng kết nối hoặc truy cập không được phép."
  },
  {
    "n": 144,
    "c": 4,
    "q": "Vì sao việc cập nhật thường xuyên hệ điều hành và trình duyệt web (Software Update / Security Patch) là nguyên tắc an toàn số thiết yếu?",
    "o": [
      "Để làm cho ổ cứng đầy nhanh hơn.",
      "Chỉ để thay đổi hình nền mới cho đẹp mắt chứ không liên quan đến bảo mật.",
      "Để xóa toàn bộ các tệp văn bản cũ trên máy.",
      "Để vá kịp thời các lỗ hổng bảo mật (vulnerabilities) vừa được phát hiện mà tin tặc và mã độc có thể khai thác để xâm nhập thiết bị."
    ],
    "a": "D",
    "e": "Phần lớn các cuộc tấn công mã độc diện rộng đều lợi dụng những lỗ hổng phần mềm chưa được cập nhật bản vá bảo mật (unpatched vulnerabilities)."
  },
  {
    "n": 145,
    "c": 4,
    "q": "Thuật ngữ 'Social Engineering' (Tấn công phi kỹ thuật / Thao túng tâm lý) trong an ninh mạng đề cập đến phương thức nào?",
    "o": [
      "Dùng siêu máy tính giải mã khóa mật mã học trong hàng chục năm.",
      "Xây dựng cộng đồng học tập trực tuyến cho sinh viên kỹ thuật.",
      "Khai thác điểm yếu tâm lý con người (sự cả tin, sợ hãi, tò mò, nể nang cấp trên) để lừa nạn nhân tự tiết lộ mật khẩu, mã OTP hoặc thông tin mật.",
      "Thiết kế giao diện mạng xã hội thân thiện với người cao tuổi."
    ],
    "a": "C",
    "e": "Trong an toàn thông tin, con người thường là mắt xích dễ tổn thương nhất; Social Engineering tấn công vào tâm lý thay vì bẻ khóa kỹ thuật trực diện."
  },
  {
    "n": 146,
    "c": 4,
    "q": "Khái niệm 'Dấu chân số' (Digital Footprint) được chia thành hai nhóm chính nào?",
    "o": [
      "Dấu chân có dây và dấu chân không dây.",
      "Dấu chân số chủ động (bài đăng, bình luận, ảnh người dùng tự chia sẻ) và dấu chân số thụ động (địa chỉ IP, lịch sử cookie, dữ liệu vị trí hệ thống thu thập ngầm).",
      "Dấu chân văn bản và dấu chân bảng tính.",
      "Dấu chân phần cứng và dấu chân phần mềm."
    ],
    "a": "B",
    "e": "Active Digital Footprint là thông tin bạn chủ ý đăng tải, còn Passive Digital Footprint là dữ liệu phát sinh tự động khi bạn duyệt web, dùng ứng dụng."
  },
  {
    "n": 147,
    "c": 4,
    "q": "Tại sao sinh viên cần chú ý quản lý 'Danh tính số' và 'Danh tiếng trực tuyến' ngay từ khi còn đang đi học?",
    "o": [
      "Vì chỉ có người nổi tiếng mới có danh tính số.",
      "Vì mạng xã hội sẽ tự động xóa mọi bài đăng sau 24 giờ nên không ai đọc lại được.",
      "Vì các nội dung công khai trên mạng lưu vết rất lâu dài, ảnh hưởng trực tiếp đến uy tín cá nhân, sự an toàn và quá trình thẩm định hồ sơ của nhà tuyển dụng trong tương lai.",
      "Vì danh tính số chỉ dùng để đăng ký chơi điện tử."
    ],
    "a": "C",
    "e": "Nhiều nhà tuyển dụng (đặc biệt trong ngành Tài chính - Kế toán - Kiểm toán đòi hỏi sự cẩn trọng, chuẩn mực) thường tham khảo hồ sơ trực tuyến của ứng viên."
  },
  {
    "n": 148,
    "c": 4,
    "q": "Khái niệm 'Netiquette' (ghép từ Network và Etiquette) dùng để chỉ điều gì?",
    "o": [
      "Phần mềm quản lý quán Internet công cộng.",
      "Bộ quy tắc ứng xử văn minh, lịch sự, tôn trọng và có trách nhiệm khi giao tiếp trong môi trường mạng.",
      "Giao thức định tuyến mạng không dây.",
      "Tốc độ truyền tải gói tin qua cáp quang biển."
    ],
    "a": "B",
    "e": "Netiquette là chuẩn mực văn hóa giao tiếp số: tôn trọng người đối thoại, bảo vệ quyền riêng tư, kiểm chứng trước khi chia sẻ, không công kích cá nhân (cyberbullying)."
  },
  {
    "n": 149,
    "c": 4,
    "q": "Trong hệ thống giấy phép bản quyền mở Creative Commons, ký hiệu giấy phép `CC BY` có ý nghĩa là gì?",
    "o": [
      "Cấm tuyệt đối mọi hành vi sao chép hay trích dẫn dưới bất kỳ hình thức nào.",
      "Cho phép người khác sao chép, phân phối, chỉnh sửa và sử dụng tác phẩm (kể cả thương mại) miễn là GHI RÕ NGUỒN / TÊN TÁC GIẢ gốc đúng quy định.",
      "Chỉ cho phép xem trên điện thoại chứ không được xem trên máy tính.",
      "Bắt buộc phải trả tiền bản quyền trước khi đọc tài liệu."
    ],
    "a": "B",
    "e": "`BY` (Attribution) là điều kiện cơ bản nhất của Creative Commons: yêu cầu ghi nhận công trạng tác giả gốc khi sử dụng lại tác phẩm."
  },
  {
    "n": 150,
    "c": 4,
    "q": "Trong giấy phép Creative Commons `CC BY-NC-ND`, hai thành tố `NC` và `ND` quy định giới hạn nào?",
    "o": [
      "Không cần ghi tên tác giả và được phép bán thu lời tự do.",
      "Không sử dụng cho mục đích thương mại (`NC` - NonCommercial) và Không tạo tác phẩm phái sinh/chỉnh sửa biến tấu (`ND` - NoDerivatives).",
      "Bắt buộc phải xóa tệp sau 30 ngày lưu trữ.",
      "Chỉ dùng ở Bắc Mỹ (North Continent) và không tải xuống (No Download)."
    ],
    "a": "B",
    "e": "Trong Creative Commons: `BY` = Ghi công, `NC` = Phi thương mại, `ND` = Không phái sinh/chỉnh sửa nguyên tác, `SA` = Chia sẻ tương tự (ShareAlike)."
  },
  {
    "n": 151,
    "c": 4,
    "q": "Ký hiệu `CC0` (Creative Commons Zero / Public Domain Dedication) gắn trên một bộ ảnh hoặc tập dữ liệu mở cho biết điều gì?",
    "o": [
      "Tác giả tự nguyện từ bỏ tối đa quyền bản quyền trong phạm vi luật cho phép để hiến tặng tác phẩm vào Phạm vi công cộng (Public Domain), người dùng được sử dụng tự do mà không bắt buộc xin phép.",
      "Tác phẩm chưa hoàn thiện nên không ai được phép mở xem.",
      "Tác phẩm bị phát hiện vi phạm bản quyền nên bị điểm 0.",
      "Chỉ cho phép đúng 0 người tải xuống."
    ],
    "a": "A",
    "e": "`CC0` đưa tài nguyên vào phạm vi công cộng (Public Domain), cho phép tái sử dụng tự do nhất (dù trong học thuật vẫn nên trích nguồn để đảm bảo minh bạch khoa học)."
  },
  {
    "n": 152,
    "c": 4,
    "q": "Hành vi nào dưới đây bị coi là 'Đạo văn dạng chắp vá' (Mosaic Plagiarism / Patchwriting) trong viết tiểu luận đại học?",
    "o": [
      "Gom nhiều đoạn văn từ 3–4 bài báo khác nhau, chỉ thay thế vài từ đồng nghĩa lặt vặt, giữ nguyên cấu trúc lập luận của họ mà KHÔNG ghi nguồn trích dẫn.",
      "Tự thiết kế bảng khảo sát sinh viên trong trường và tự phân tích kết quả thực tế.",
      "Liệt kê đầy đủ các giáo trình đã tham khảo ở phần Tài liệu tham khảo và trích dẫn đúng trong bài.",
      "Trích dẫn nguyên văn một định nghĩa ngắn trong ngoặc kép và ghi rõ nguồn tác giả, năm xuất bản theo chuẩn APA."
    ],
    "a": "A",
    "e": "Mosaic Plagiarism là hình thức lắp ghép ý tưởng/câu văn từ nhiều nguồn rồi tráo vài từ bề mặt mà không trích nguồn — vẫn là vi phạm liêm chính học thuật nghiêm trọng."
  },
  {
    "n": 153,
    "c": 4,
    "q": "Theo quy định pháp luật Việt Nam về bảo vệ dữ liệu cá nhân (như Nghị định 13/2023/NĐ-CP và Luật Bảo vệ dữ liệu cá nhân), thông tin nào sau đây thuộc nhóm 'Dữ liệu cá nhân nhạy cảm' cần chế độ bảo mật đặc biệt?",
    "o": [
      "Danh sách tên các môn học đại cương trong khung chương trình công bố trên website trường.",
      "Dự báo thời tiết khu vực Hà Nội trong tuần tới.",
      "Tên trường đại học công lập được in trên tờ rơi tuyển sinh công khai.",
      "Thông tin tình trạng sức khỏe/bệnh án, dữ liệu sinh trắc học, số dư và lịch sử giao dịch tài khoản ngân hàng, dữ liệu vị trí cá nhân."
    ],
    "a": "D",
    "e": "Dữ liệu cá nhân nhạy cảm gắn liền với quyền riêng tư cốt lõi (tài chính - ngân hàng, y tế, sinh trắc học, định vị...); nếu bị lộ sẽ xâm hại trực tiếp quyền và tài sản hợp pháp của cá nhân."
  },
  {
    "n": 154,
    "c": 4,
    "q": "Hành vi đăng tải thông tin bịa đặt, vu khống, xúc phạm nghiêm trọng danh dự, nhân phẩm của cá nhân/tổ chức hoặc tự ý tung thông tin bí mật đời tư người khác lên mạng xã hội sẽ dẫn đến hậu quả pháp lý nào?",
    "o": [
      "Vi phạm Luật An ninh mạng và pháp luật liên quan; tùy mức độ có thể bị xử phạt vi phạm hành chính, buộc gỡ bỏ/bồi thường thiệt hại dân sự hoặc truy cứu trách nhiệm hình sự.",
      "Hoàn toàn không chịu trách nhiệm gì vì không gian mạng là ảo.",
      "Chỉ bị nhắc nhở nếu dùng tên thật, còn dùng tài khoản ẩn danh thì được pháp luật cho phép.",
      "Chỉ bị giảm tốc độ mạng Wi-Fi trong vòng 1 giờ."
    ],
    "a": "A",
    "e": "Không gian mạng không nằm ngoài pháp luật; hành vi vu khống, làm nhục, xâm phạm dữ liệu cá nhân đều bị xử lý hành chính, dân sự hoặc hình sự theo quy định pháp luật Việt Nam."
  },
  {
    "n": 155,
    "c": 4,
    "q": "Khái niệm 'An sinh số' (Digital Well-being) trong Miền năng lực An toàn của Khung năng lực số hướng tới mục tiêu gì?",
    "o": [
      "Khuyến khích người học thức xuyên đêm nhìn màn hình liên tục 18 tiếng mỗi ngày.",
      "Chỉ mua các thiết bị điện tử đắt tiền nhất trên thị trường.",
      "Duy trì sự cân bằng lành mạnh khi sử dụng công nghệ, bảo vệ sức khỏe thể chất (thị lực, cột sống) và sức khỏe tinh thần (tránh nghiện mạng, quá tải thông tin, FOMO).",
      "Cắt đứt hoàn toàn mọi phương tiện công nghệ để sống không dùng điện."
    ],
    "a": "C",
    "e": "Digital Well-being giúp con người làm chủ công nghệ thay vì bị công nghệ chi phối, bảo vệ cả sức khỏe thể chất lẫn tâm lý."
  },
  {
    "n": 156,
    "c": 4,
    "q": "Quy tắc y học `20-20-20` được khuyến nghị để bảo vệ thị lực, chống hội chứng mỏi mắt kỹ thuật số khi học tập và làm việc lâu trước màn hình máy tính là gì?",
    "o": [
      "Chớp mắt đúng 20 lần trong vòng 20 phút.",
      "Cứ sau mỗi 20 phút nhìn màn hình, hãy hướng mắt nhìn ra một vật ở xa khoảng 20 feet (~6 mét) trong ít nhất 20 giây.",
      "Mỗi ngày chỉ mở máy tính 20 phút vào lúc 20 giờ 20 phút.",
      "Ngồi cách màn hình 20 cm, độ sáng 20% và gõ 20 từ mỗi phút."
    ],
    "a": "B",
    "e": "Quy tắc 20-20-20 giúp cơ điều tiết của mắt được thư giãn định kỳ sau mỗi 20 phút tập trung nhìn gần, giảm khô và mỏi mắt hiệu quả."
  },
  {
    "n": 157,
    "c": 4,
    "q": "Theo nguyên tắc Công thái học (Ergonomics) khi ngồi làm việc với máy tính để phòng tránh đau mỏi cổ - vai - gáy và cột sống, tư thế đặt màn hình nào là hợp lý?",
    "o": [
      "Xoay lệch màn hình sang hẳn góc 90 độ bên phải so với ghế ngồi.",
      "Đặt màn hình nằm sát dưới sàn nhà để cúi gập cổ xuống nhìn.",
      "Đặt màn hình cao hơn đỉnh đầu 40 cm để luôn phải ngửa cổ lên nhìn.",
      "Đặt màn hình cách mắt khoảng một sải tay (50–70 cm), cạnh trên của màn hình ngang hoặc thấp hơn tầm mắt một chút, lưng tựa thẳng và khuỷu tay vuông góc thoải mái."
    ],
    "a": "D",
    "e": "Tư thế Ergonomics chuẩn giữ cổ và cột sống ở trạng thái tự nhiên không bị gập/ngửa quá mức, khoảng cách mắt 50–70 cm giúp giảm căng thẳng cơ xương khớp."
  },
  {
    "n": 158,
    "c": 4,
    "q": "Trong Miền năng lực An toàn của Khung năng lực số (Thông tư 02/2025/TT-BGDĐT), năng lực 'Bảo vệ môi trường' khi sử dụng công nghệ số thể hiện qua hành động thực tế nào?",
    "o": [
      "In tất cả email quảng cáo ra giấy một mặt rồi vứt đi mỗi ngày.",
      "Đốt pin laptop cũ ngoài sân để tiêu hủy.",
      "Sử dụng chế độ tiết kiệm năng lượng, kéo dài vòng đời thiết bị, thu gom pin/thiết bị điện tử hỏng (E-waste) đúng điểm tái chế thay vì vứt lẫn rác sinh hoạt và hạn chế lưu trữ dữ liệu rác dư thừa trên đám mây.",
      "Bật sáng màn hình máy tính 100% suốt đêm khi không sử dụng."
    ],
    "a": "C",
    "e": "Rác thải điện tử (E-waste) chứa kim loại nặng độc hại và các trung tâm dữ liệu tiêu thụ điện năng lớn; sử dụng thiết bị bền vững, phân loại E-waste và dọn dữ liệu rác góp phần giảm dấu chân carbon số."
  },
  {
    "n": 159,
    "c": 4,
    "q": "Khi dùng máy tính chung tại phòng thực hành của trường hoặc tiệm in ấn để in tài liệu từ Google Drive/Zalo Web, thao tác bắt buộc phải thực hiện để đảm bảo an toàn tài khoản là gì?",
    "o": [
      "Để nguyên tài khoản đăng nhập cho các bạn ca sau dùng chung Drive.",
      "Chỉ cần tắt công tắc màn hình mà không cần đăng xuất tài khoản.",
      "Bấm 'Lưu mật khẩu' (Save password) trên trình duyệt để lần sau ra in đỡ phải nhập lại.",
      "Ưu tiên mở bằng cửa sổ ẩn danh (Incognito), tuyệt đối không lưu mật khẩu, xóa tệp nhạy cảm đã tải về máy trạm (kể cả trong Recycle Bin) và Đăng xuất (Log out) hoàn toàn trước khi rời máy."
    ],
    "a": "D",
    "e": "Trên máy tính công cộng, dùng cửa sổ ẩn danh + đăng xuất hoàn toàn + xóa tệp tải xuống cục bộ ngăn người dùng sau chiếm quyền tài khoản và lộ tài liệu riêng tư."
  },
  {
    "n": 160,
    "c": 4,
    "q": "Trình quản lý mật khẩu chuyên dụng (Password Manager như Bitwarden, 1Password...) giải quyết bài toán an toàn số nào cho người dùng hiện đại?",
    "o": [
      "Tắt tính năng xác thực 2 lớp của ngân hàng.",
      "Công khai toàn bộ mật khẩu của người dùng lên công cụ tìm kiếm.",
      "Giúp người dùng dùng chung đúng 1 mật khẩu `123456` cho cả 50 trang web khác nhau.",
      "Lưu trữ trong kho mã hóa an toàn để người dùng có thể đặt mật khẩu dài, mạnh và hoàn toàn KHÁC NHAU cho từng tài khoản mà chỉ cần nhớ một mật khẩu chủ (Master Password)."
    ],
    "a": "D",
    "e": "Dùng lại 1 mật khẩu cho nhiều nơi khiến khi 1 web nhỏ bị lộ dữ liệu, tin tặc sẽ dò sang email/ngân hàng (Credential Stuffing); Password Manager giúp mỗi tài khoản có một mật khẩu riêng cực mạnh."
  },
  {
    "n": 161,
    "c": 4,
    "q": "Trước khi cài đặt một ứng dụng mới lên điện thoại thông minh, biểu hiện nào là dấu hiệu cảnh báo rủi ro xâm phạm quyền riêng tư mà bạn cần từ chối?",
    "o": [
      "Một ứng dụng đèn pin đơn giản hoặc máy tính bỏ túi lại đòi cấp quyền đọc toàn bộ Danh bạ, Tin nhắn SMS, Micro và Thư viện ảnh.",
      "Ứng dụng tải từ cửa hàng chính thống (App Store / Google Play) không yêu cầu quyền thừa nào.",
      "Ứng dụng bản đồ chỉ đường yêu cầu quyền truy cập vị trí khi đang sử dụng ứng dụng.",
      "Ứng dụng gọi video trực tuyến yêu cầu quyền Camera và Micro khi thực hiện cuộc gọi."
    ],
    "a": "A",
    "e": "Nguyên tắc đặc quyền tối thiểu (Least Privilege): chỉ cấp những quyền thực sự cần thiết cho tính năng cốt lõi của ứng dụng; ứng dụng đòi quyền bất thường rất dễ là Spyware đánh cắp OTP/danh bạ."
  },
  {
    "n": 162,
    "c": 4,
    "q": "Khi gửi một tệp Excel chứa bảng lương hoặc thông tin căn cước công dân nhạy cảm qua kênh truyền thông điện tử, biện pháp bảo vệ bổ sung nào rất nên áp dụng?",
    "o": [
      "Đăng tệp lên nhóm Facebook công khai để người nhận tự tải.",
      "Thiết lập mã hóa tệp bằng mật khẩu mạnh (`Encrypt with Password` trong Excel hoặc nén mã hóa chuẩn AES) và gửi mật khẩu mở tệp qua một kênh liên lạc độc lập khác.",
      "Ghi thẳng mật khẩu mở tệp ngay ở dòng tiêu đề của chính bức email đính kèm tệp đó.",
      "Đổi tên tệp thành `KhongCoGiDau.xlsx` là đủ an toàn tuyệt đối."
    ],
    "a": "B",
    "e": "Mã hóa tệp nhạy cảm và truyền mật khẩu giải mã qua một kênh thứ hai (Out-of-band, ví dụ gửi file qua Email công vụ và nhắn mật khẩu qua tin nhắn/gọi điện xác nhận) ngăn lộ dữ liệu nếu 1 kênh bị rò rỉ."
  },
  {
    "n": 163,
    "c": 4,
    "q": "Khi máy tính thông báo phát hiện tệp đính kèm tải về chứa mã độc qua Windows Security (Windows Defender), hành động nào là đúng đắn?",
    "o": [
      "Đổi đuôi tệp từ `.exe` sang `.docx` rồi mở tiếp.",
      "Copy tệp đó sang USB cắm thử vào máy tính của bạn cùng phòng xem có báo lỗi giống vậy không.",
      "Cách ly (Quarantine) hoặc xóa bỏ tệp độc hại ngay lập tức, không mở tệp và quét kiểm tra toàn bộ hệ thống.",
      "Tắt ngay Windows Security đi để cố chạy bằng được tệp đó."
    ],
    "a": "C",
    "e": "Tuyệt đối không tắt trình bảo vệ để chạy tệp bị cảnh báo mã độc; cần cách ly/xóa tệp và quét hệ thống để ngăn mã độc thực thi."
  },
  {
    "n": 164,
    "c": 4,
    "q": "Hiện tượng lừa đảo giả danh cơ quan công an, viện kiểm sát hoặc nhân viên ngân hàng gọi video/điện thoại yêu cầu sinh viên cài ứng dụng lạ dạng `.apk` ngoài luồng để 'đồng bộ định danh' nhằm mục đích thật sự là gì?",
    "o": [
      "Tặng học bổng khuyến khích học tập trực tuyến.",
      "Hỗ trợ sinh viên nâng cấp hệ điều hành điện thoại miễn phí.",
      "Giúp tăng tốc độ bắt sóng 5G cho điện thoại.",
      "Chiếm quyền điều khiển màn hình và quyền trợ năng (Accessibility) trên điện thoại để đọc trộm tin nhắn OTP/quét sinh trắc học, từ đó rút sạch tiền trong tài khoản ngân hàng."
    ],
    "a": "D",
    "e": "Cơ quan nhà nước và ngân hàng KHÔNG BAO GIỜ làm việc qua điện thoại để yêu cầu chuyển tiền hay gửi link cài file `.apk` ngoài kho ứng dụng chính thống; các file này chứa mã độc chiếm quyền điều khiển từ xa."
  },
  {
    "n": 165,
    "c": 4,
    "q": "Trong Miền năng lực V 'Giải quyết vấn đề' của Khung năng lực số, năng lực 'Xác định khoảng trống năng lực số' (Identifying digital competence gaps) có ý nghĩa gì đối với sinh viên ngành Kế toán?",
    "o": [
      "Chỉ học một lần ở năm nhất rồi không bao giờ cập nhật thêm công nghệ nào nữa.",
      "Phó mặc toàn bộ việc sử dụng máy tính cho bộ phận kỹ thuật của công ty.",
      "Chủ động tự đánh giá xem bản thân còn thiếu kỹ năng số nào so với yêu cầu nghề nghiệp hiện đại (như phân tích dữ liệu Excel nâng cao, hóa đơn điện tử, phần mềm ERP, kiểm soát AI) để lên kế hoạch tự học bồi đắp và hỗ trợ người khác.",
      "Bỏ qua mọi phần mềm mới và chỉ học cộng trừ trên giấy nháp."
    ],
    "a": "C",
    "e": "Công nghệ số thay đổi liên tục; năng lực tự nhận diện điểm thiếu hụt kỹ năng số và học tập suốt đời (Lifelong learning) là chuẩn đầu ra thiết yếu của công dân số."
  },
  {
    "n": 166,
    "c": 5,
    "q": "Trí tuệ nhân tạo (AI - Artificial Intelligence) trong khoa học máy tính được hiểu khái quát là gì?",
    "o": [
      "Một phần mềm nén dung lượng tệp tin văn bản thông thường.",
      "Chỉ là các cỗ máy cơ khí tự động lặp lại một chuyển động cố định trong dây chuyền đóng chai.",
      "Lĩnh vực khoa học máy tính nghiên cứu và phát triển các hệ thống có khả năng thực hiện những tác vụ vốn đòi hỏi trí thông minh của con người như học tập, suy luận, nhận dạng ngôn ngữ/hình ảnh và ra quyết định.",
      "Một chuẩn dây cáp kết nối màn hình độ phân giải cao."
    ],
    "a": "C",
    "e": "AI tập trung xây dựng các hệ thống thông minh có khả năng tri giác, học từ dữ liệu, suy luận, xử lý ngôn ngữ tự nhiên và hỗ trợ giải quyết vấn đề phức tạp."
  },
  {
    "n": 167,
    "c": 5,
    "q": "Theo giáo trình kinh điển về Trí tuệ nhân tạo (Russell & Norvig), 4 hướng tiếp cận chính khi định nghĩa và xây dựng hệ thống AI bao gồm:",
    "o": [
      "Phần cứng, Phần mềm, Mạng cục bộ, Đám mây.",
      "Tư duy như con người (Thinking Humanly), Hành động như con người (Acting Humanly), Tư duy hợp lý (Thinking Rationally) và Hành động hợp lý (Acting Rationally).",
      "Văn bản, Hình ảnh, Âm thanh, Bảng tính.",
      "Nhập liệu, Tính tổng, In ấn, Lưu trữ."
    ],
    "a": "B",
    "e": "Bốn trường phái tiếp cận AI nền tảng được phân theo 2 chiều (Tư duy vs Hành động; Giống con người vs Hợp lý tối ưu): Thinking Humanly, Acting Humanly, Thinking Rationally, Acting Rationally."
  },
  {
    "n": 168,
    "c": 5,
    "q": "Phép thử Turing (Turing Test) do nhà bác học Alan Turing đề xuất năm 1950 gắn liền trực tiếp với hướng tiếp cận nào trong Trí tuệ nhân tạo?",
    "o": [
      "Đo tốc độ quay của đĩa cứng từ tính.",
      "Kiểm tra dung lượng pin của điện thoại di động.",
      "Đo băng thông tải xuống của đường truyền cáp quang.",
      "Hành động như con người (Acting Humanly) — đánh giá xem máy tính có thể giao tiếp hội thoại tự nhiên đến mức người giám khảo không phân biệt được với con người hay không."
    ],
    "a": "D",
    "e": "Turing Test đặt nền móng cho hướng tiếp cận 'Acting Humanly', đòi hỏi máy tính có khả năng xử lý ngôn ngữ tự nhiên, biểu diễn tri thức, suy luận tự động và học máy."
  },
  {
    "n": 169,
    "c": 5,
    "q": "Mối quan hệ bao hàm nào sau đây mô tả ĐÚNG giữa ba khái niệm: Trí tuệ nhân tạo (AI), Học máy (Machine Learning - ML) và Học sâu (Deep Learning - DL)?",
    "o": [
      "`AI` là lĩnh vực rộng nhất bao hàm `Machine Learning`, và `Deep Learning` (dựa trên mạng nơ-ron nhiều lớp) là một nhánh con chuyên sâu nằm trong `Machine Learning`.",
      "`Deep Learning` rộng nhất, bao trùm cả Internet và phần cứng máy tính.",
      "Ba lĩnh vực hoàn toàn tách rời, không có bất kỳ điểm giao nhau nào.",
      "`Machine Learning` chỉ dùng cho máy tính bỏ túi, không thuộc AI."
    ],
    "a": "A",
    "e": "Quan hệ tập con chuẩn: AI ⊃ Machine Learning (máy tự học quy luật từ dữ liệu) ⊃ Deep Learning (học sâu với mạng nơ-ron nhân tạo nhiều tầng ẩn)."
  },
  {
    "n": 170,
    "c": 5,
    "q": "Điểm khác biệt cốt lõi nhất giữa 'Trí tuệ nhân tạo tạo sinh' (Generative AI - GenAI) và các hệ thống AI phân tích/phân loại truyền thống là gì?",
    "o": [
      "AI truyền thống cần điện năng, còn GenAI hoạt động không cần máy chủ.",
      "AI truyền thống mới xuất hiện sau GenAI vào năm 2025.",
      "GenAI chỉ làm được phép cộng trừ số nguyên đơn giản.",
      "AI truyền thống chủ yếu phân loại, nhận diện hoặc dự báo số liệu từ mẫu có sẵn; còn GenAI có khả năng SÁNG TẠO ra nội dung mới (văn bản, hình ảnh, mã nguồn, âm thanh, video) dựa trên các mẫu đã học."
    ],
    "a": "D",
    "e": "AI phân biệt (Discriminative/Traditional AI) trả lời dạng phân lớp/dự báo (như lọc thư rác Spam/Not Spam), còn Generative AI sinh ra dữ liệu mới có cấu trúc tự nhiên theo yêu cầu (Prompt)."
  },
  {
    "n": 171,
    "c": 5,
    "q": "Các công cụ hội thoại AI phổ biến như ChatGPT, Google Gemini hay Claude được xây dựng dựa trên kiến trúc mô hình cốt lõi nào?",
    "o": [
      "Bảng tính macro cố định 10 dòng lệnh IF-ELSE.",
      "Phần mềm nén ảnh tĩnh truyền thống.",
      "Hệ quản trị cơ sở dữ liệu quan hệ thuần túy không có học máy.",
      "Mô hình ngôn ngữ lớn (LLM - Large Language Model) dựa trên kiến trúc mạng nơ-ron Transformer (và mở rộng sang đa phương thức Multimodal)."
    ],
    "a": "D",
    "e": "LLM (Large Language Models) huấn luyện trên khối lượng văn bản/đa phương thức khổng lồ với kiến trúc Transformer giúp hiểu ngữ cảnh sâu và sinh ngôn ngữ tự nhiên mạch lạc."
  },
  {
    "n": 172,
    "c": 5,
    "q": "Trong các Mô hình ngôn ngữ lớn (LLM), khái niệm 'Cửa sổ ngữ cảnh' (Context Window) đo bằng số lượng 'Token' có ý nghĩa thực tế là gì?",
    "o": [
      "Số lượng tab trình duyệt Chrome đang mở trên máy.",
      "Lượng thông tin tối đa (văn bản, tài liệu đính kèm, lịch sử hội thoại và câu trả lời) mà mô hình có thể 'ghi nhớ' và xử lý đồng thời trong một phiên/lượt làm việc.",
      "Kích thước đường chéo màn hình laptop tính bằng inch.",
      "Thời hạn bảo hành của bàn phím máy tính."
    ],
    "a": "B",
    "e": "Token là đơn vị tách từ/ký tự mà LLM xử lý; Context Window càng lớn thì AI càng đọc và đối chiếu được toàn văn giáo trình/báo cáo tài chính dài mà không bị 'quên' phần đầu."
  },
  {
    "n": 173,
    "c": 5,
    "q": "Kỹ thuật 'Prompt Engineering' (Kỹ thuật thiết kế câu lệnh cho AI) được hiểu là gì?",
    "o": [
      "Phương pháp cấu trúc, diễn đạt và tinh chỉnh yêu cầu đầu vào (Prompt) rõ ràng về bối cảnh, vai trò, nhiệm vụ và định dạng để hướng dẫn mô hình AI tạo ra kết quả chính xác, hữu ích nhất.",
      "Viết virus tấn công làm sập máy chủ tìm kiếm.",
      "Cài đặt lại phông chữ cho hệ điều hành Windows.",
      "Tháo lắp linh kiện phần cứng máy chủ AI bằng tua-vít."
    ],
    "a": "A",
    "e": "Chất lượng đầu ra của GenAI phụ thuộc trực tiếp vào độ rõ ràng của Prompt đầu vào; Prompt Engineering giúp định hướng chính xác không gian trả lời của mô hình."
  },
  {
    "n": 174,
    "c": 5,
    "q": "Một câu lệnh (Prompt) hiệu quả khi giao việc phức tạp cho trợ lý AI trong học tập và công việc chuyên môn thường hội tụ các thành phần cốt lõi nào?",
    "o": [
      "Vai trò (Role/Persona) + Bối cảnh/Dữ liệu đầu vào (Context) + Nhiệm vụ cụ thể (Task) + Định dạng đầu ra & Ràng buộc (Format & Constraints).",
      "Chỉ gõ duy nhất 1 từ cụ thể rồi để AI tự đoán toàn bộ mục đích.",
      "Chỉ gửi biểu tượng cảm xúc mặt cười mà không ghi yêu cầu.",
      "Gõ càng nhiều dấu chấm than `!!!` và chữ viết tắt không dấu càng tốt."
    ],
    "a": "A",
    "e": "Khung thiết kế Prompt chuẩn (Role - Context - Task - Format - Constraints) cung cấp đầy đủ thông tin để AI trả lời đúng đối tượng, đúng trọng tâm và đúng cấu trúc bảng/danh sách mong muốn."
  },
  {
    "n": 175,
    "c": 5,
    "q": "Câu lệnh (Prompt) nào dưới đây áp dụng tốt nhất nguyên tắc Prompt Engineering để hỗ trợ sinh viên Khoa Kế toán ôn tập?",
    "o": [
      "\"Làm hết mọi thứ liên quan đến kinh tế thế giới trong 1 dòng.\"",
      "\"Đóng vai giảng viên Kế toán đại học, hãy lập bảng so sánh sự khác biệt giữa Tài sản ngắn hạn và Tài sản dài hạn theo chuẩn mực kế toán Việt Nam gồm 3 tiêu chí: Khái niệm, Thời hạn luân chuyển và Ví dụ minh họa thực tế dễ hiểu cho sinh viên năm nhất.\"",
      "\"Viết đại cái gì đó về tiền tệ cũng được.\"",
      "\"Kế toán là gì nói đi.\""
    ],
    "a": "B",
    "e": "Prompt B xác định rõ vai trò (giảng viên Kế toán), nhiệm vụ & tiêu chí cụ thể, bối cảnh chuẩn mực Việt Nam, đối tượng người đọc (sinh viên năm nhất) và định dạng đầu ra (dạng bảng)."
  },
  {
    "n": 176,
    "c": 5,
    "q": "Khi bạn cung cấp kèm 2–3 ví dụ mẫu về cặp `Đầu vào → Kết quả mong muốn` ngay trong câu lệnh để AI học theo đúng quy cách phân loại chứng từ của bạn, kỹ thuật đó gọi là gì?",
    "o": [
      "Disk Formatting (Định dạng đĩa).",
      "Few-shot Prompting (Đặt lệnh kèm một vài ví dụ mẫu).",
      "Zero-shot Prompting (Không ví dụ).",
      "Hardware Overclocking (Ép xung phần cứng)."
    ],
    "a": "B",
    "e": "Few-shot Prompting cung cấp một vài mẫu minh họa trực tiếp trong Prompt giúp AI bắt chước cực chuẩn văn phong, cấu trúc JSON/bảng hoặc quy tắc phân loại đặc thù."
  },
  {
    "n": 177,
    "c": 5,
    "q": "Khi giải các bài toán logic, định khoản kế toán phức tạp hoặc phân tích tình huống nhiều bước, việc yêu cầu AI 'Hãy phân tích và trình bày lập luận từng bước một trước khi đưa ra kết luận cuối cùng' thuộc kỹ thuật nào?",
    "o": [
      "Random Guessing (Đoán ngẫu nhiên).",
      "Pixel Compression (Nén điểm ảnh).",
      "Silent Mode (Chế độ im lặng).",
      "Chain-of-Thought (CoT - Chuỗi suy luận từng bước)."
    ],
    "a": "D",
    "e": "Chain-of-Thought (CoT) kích hoạt quá trình chia nhỏ bài toán thành các bước trung gian tuần tự, giúp giảm mạnh sai sót logic và tính toán ở các mô hình ngôn ngữ lớn."
  },
  {
    "n": 178,
    "c": 5,
    "q": "Hiện tượng 'Ảo giác AI' (AI Hallucination) là rủi ro rất phổ biến khi dùng GenAI; hiện tượng này có bản chất là gì?",
    "o": [
      "Mô hình AI tự tin sinh ra những thông tin, số liệu thống kê, điều luật hoặc trích dẫn bài báo khoa học nghe rất trôi chảy, thuyết phục nhưng thực chất là BỊA ĐẶT / SAI SỰ THẬT.",
      "AI tự động nâng cấp dung lượng bộ nhớ lưu trữ cho người dùng.",
      "AI từ chối trả lời vì máy tính bị mất kết nối mạng Wi-Fi.",
      "Màn hình máy tính bị nhấp nháy đổi màu do hỏng cáp VGA."
    ],
    "a": "A",
    "e": "Vì LLM hoạt động dựa trên xác suất dự đoán chuỗi token tiếp theo chứ không mặc định là cơ sở dữ liệu sự thật tuyệt đối, nó có thể 'bịa' số hiệu văn bản luật hoặc tên tài liệu tham khảo rất mượt mà (Hallucination)."
  },
  {
    "n": 179,
    "c": 5,
    "q": "Để hạn chế tối đa rủi ro từ 'Ảo giác AI' khi tra cứu văn bản pháp luật, chuẩn mực kế toán hoặc số liệu học thuật, người dùng cần tuân thủ nguyên tắc nào?",
    "o": [
      "Tin tưởng tuyệt đối 100% mọi con số AI đưa ra vì máy tính không bao giờ sai.",
      "Chỉ hỏi AI vào buổi sáng sớm.",
      "Yêu cầu AI viết câu trả lời dài gấp đôi để tự động hết sai.",
      "Luôn kiểm chứng chéo (Fact-check) các con số, điều khoản luật và nguồn trích dẫn với văn bản gốc chính thống; hoặc cung cấp trực tiếp tài liệu gốc chuẩn vào ngữ cảnh để AI chỉ tóm tắt dựa trên tài liệu đó."
    ],
    "a": "D",
    "e": "Nguyên tắc 'Human-in-the-loop' và tiếp đất dữ liệu nguồn (Grounding / RAG — như dùng NotebookLM hoặc đính kèm file giáo trình chuẩn) giúp kiểm soát chặt chẽ độ chính xác."
  },
  {
    "n": 180,
    "c": 5,
    "q": "Công cụ AI nào của Google được thiết kế chuyên biệt cho sinh viên và nhà nghiên cứu tải lên các tệp PDF giáo trình, slide, tài liệu riêng để AI chỉ trả lời, tạo đề cương ôn tập và trích dẫn bám sát đúng nguồn tài liệu đã nạp?",
    "o": [
      "Google Minesweeper.",
      "Google NotebookLM.",
      "Google Calculator.",
      "Google Earth VR."
    ],
    "a": "B",
    "e": "NotebookLM ứng dụng cơ chế RAG (Retrieval-Augmented Generation) neo chặt câu trả lời kèm chú thích nguồn trực tiếp vào chính các tài liệu PDF/Docs mà người học tải lên, giảm thiểu tối đa ảo giác AI."
  },
  {
    "n": 181,
    "c": 5,
    "q": "Trong quy trình sáng tạo nội dung số (bài thuyết trình, bài truyền thông, báo cáo) có sự hỗ trợ của AI tạo sinh, quy trình phối hợp nào giữa Con người và AI là chuẩn mực và hiệu quả nhất?",
    "o": [
      "Giao 1 câu lệnh cho AI làm 100% từ đầu đến cuối rồi nộp thẳng không cần đọc lại một chữ nào.",
      "Con người làm xong 100% rồi yêu cầu AI xóa ngẫu nhiên một nửa nội dung.",
      "Con người xác định mục tiêu & dàn ý → Dùng AI gợi ý ý tưởng/tạo bản nháp đa phương tiện → Con người kiểm chứng dữ liệu, biên tập lại theo tư duy riêng và chịu trách nhiệm cuối cùng về sản phẩm.",
      "Chỉ dùng AI để tạo tên tệp rồi tắt máy."
    ],
    "a": "C",
    "e": "AI đóng vai trò trợ lý tăng tốc (Co-pilot) ở khâu gợi mở ý tưởng, phác thảo nháp và biến đổi định dạng; còn định hướng mục tiêu, kiểm định sự thật, cảm xúc/tư duy phản biện và trách nhiệm thuộc về con người."
  },
  {
    "n": 182,
    "c": 5,
    "q": "Nhóm công cụ AI tạo sinh nào dưới đây chuyên dùng để tạo lập hoặc chỉnh sửa HÌNH ẢNH và THIẾT KẾ ĐỒ HỌA từ mô tả văn bản (Text-to-Image)?",
    "o": [
      "Midjourney, DALL-E, Adobe Firefly, Canva Magic Media / Imagen.",
      "7-Zip và WinRAR.",
      "Microsoft Notepad và Command Prompt.",
      "Task Manager và Disk Cleanup."
    ],
    "a": "A",
    "e": "Midjourney, DALL-E, Imagen, Stable Diffusion, Adobe Firefly và Canva Magic Media là các công cụ GenAI tiêu biểu biến mô tả văn bản thành hình ảnh minh họa, đồ họa sáng tạo."
  },
  {
    "n": 183,
    "c": 5,
    "q": "Khi thực tập tại phòng kế toán của một doanh nghiệp, hành động nào sau đây VI PHẠM nghiêm trọng quy tắc bảo mật dữ liệu khi sử dụng các công cụ AI công cộng?",
    "o": [
      "Nhờ AI gợi ý bố cục trình bày slide báo cáo thực tập chung.",
      "Nhờ AI kiểm tra lỗi ngữ pháp cho một đoạn thư chào mừng bằng tiếng Anh không chứa thông tin mật.",
      "Nhờ AI giải thích cú pháp kết hợp hàm `INDEX` và `MATCH` với ví dụ giả định `A1:C10`.",
      "Sao chép nguyên bảng lương thực tế kèm họ tên, số CCCD, mã số thuế cá nhân và dữ liệu tài chính mật chưa công bố của công ty dán thẳng lên chatbot AI công cộng để nhờ phân tích."
    ],
    "a": "D",
    "e": "Tuyệt đối không tải dữ liệu mật của doanh nghiệp, bí mật kinh doanh hay dữ liệu định danh cá nhân (PII) của khách hàng/nhân sự lên các nền tảng AI công cộng chưa được cấp phép bảo mật nội bộ (có thể ẩn danh hóa/dùng dữ liệu giả lập khi hỏi công thức)."
  },
  {
    "n": 184,
    "c": 5,
    "q": "Trong môi trường đại học, cách sử dụng AI nào sau đây tuân thủ đúng 'Liêm chính học thuật' (Academic Integrity)?",
    "o": [
      "Yêu cầu AI bịa ra danh sách 10 số liệu khảo sát sinh viên giả để đưa vào báo cáo nghiên cứu khoa học.",
      "Dùng AI trên điện thoại giấu dưới ngăn bàn để chép đáp án trong phòng thi đóng tài liệu.",
      "Nhờ AI viết trọn vẹn toàn bộ bài tiểu luận cuối kỳ rồi điền tên mình nộp như tác phẩm tự viết 100%.",
      "Sử dụng AI để giải thích các khái niệm khó trong đề cương, tự ra câu hỏi trắc nghiệm ôn tập, góp ý dàn ý/lỗi diễn đạt cho bài viết do chính mình nghiên cứu và minh bạch khai báo việc hỗ trợ của AI theo quy định của trường/giảng viên."
    ],
    "a": "D",
    "e": "Sử dụng AI có đạo đức trong học tập là dùng AI làm gia sư hỗ trợ hiểu sâu bản chất, kiểm tra lỗi và nâng cao năng lực tự thân, tuyệt đối không gian lận thi cử hay ngụy tạo dữ liệu nghiên cứu."
  },
  {
    "n": 185,
    "c": 5,
    "q": "Khái niệm 'Thiên kiến AI' (AI Bias / Algorithmic Bias) xuất hiện chủ yếu do nguyên nhân nào?",
    "o": [
      "Do bàn phím người dùng bị liệt phím dấu cách.",
      "Do tập dữ liệu dùng để huấn luyện mô hình AI vốn đã chứa sẵn những định kiến lịch sử, mất cân bằng đại diện vùng miền, giới tính hoặc văn hóa từ con người.",
      "Do màn hình máy tính hiển thị sai gam màu.",
      "Do máy chủ AI được đặt ở các múi giờ khác nhau trên thế giới."
    ],
    "a": "B",
    "e": "Mô hình AI học quy luật thống kê từ dữ liệu lịch sử ('Garbage in, Bias out'); nếu dữ liệu huấn luyện thiếu đa dạng hoặc mang định kiến xã hội, đầu ra của AI cũng sẽ lặp lại hoặc khuếch đại thiên kiến đó."
  },
  {
    "n": 186,
    "c": 5,
    "q": "Các dạng thức phổ biến của 'Nội dung số' (Digital Content) trong truyền thông và học tập hiện đại bao gồm:",
    "o": [
      "Chỉ gồm các linh kiện bo mạch điện tử.",
      "Chỉ duy nhất văn bản thuần không dấu `.txt`.",
      "Chỉ bao gồm sách in giấy truyền thống chưa qua quét số hóa.",
      "Văn bản (Text/E-book), Hình ảnh & Đồ họa (Image/Infographic), Âm thanh (Audio/Podcast), Video và Nội dung đa phương tiện tương tác (Interactive UI/Quiz/Mô phỏng)."
    ],
    "a": "D",
    "e": "Nội dung số rất đa dạng: văn bản, đồ họa/infographic, âm thanh/podcast, video và các học liệu/ứng dụng tương tác đa phương tiện."
  },
  {
    "n": 187,
    "c": 5,
    "q": "Thuật ngữ 'AI đa phương thức' (Multimodal AI, như các mô hình Gemini thế hệ mới) có khả năng nổi bật nào?",
    "o": [
      "Chỉ hoạt động được khi cắm cùng lúc 4 bàn phím vào máy tính.",
      "Có thể tiếp nhận, hiểu đồng thời và xử lý kết hợp nhiều dạng dữ liệu khác nhau (văn bản, hình ảnh/biểu đồ, âm thanh, video, mã nguồn) trong cùng một mô hình thống nhất.",
      "Chỉ chạy được trên máy tính không có kết nối mạng.",
      "Chỉ đọc và xuất được đúng một loại dữ liệu là chữ tiếng Anh không dấu."
    ],
    "a": "B",
    "e": "Multimodal AI hiểu và liên kết ngữ nghĩa xuyên suốt giữa chữ viết, ảnh chụp bảng biểu/sơ đồ, giọng nói và video ngay trong một luồng tương tác."
  },
  {
    "n": 188,
    "c": 5,
    "q": "Khi AI tạo ra câu trả lời đầu tiên còn quá chung chung chưa đúng độ sâu mong muốn, kỹ thuật 'Tinh chỉnh lặp lại' (Iterative Prompting) khuyên bạn nên làm gì?",
    "o": [
      "Xóa hệ điều hành để cài lại trình duyệt mới.",
      "Tiếp tục phản hồi nối tiếp trong cùng hội thoại để bổ sung ràng buộc cụ thể (ví dụ: 'Hãy thu gọn mục 2 còn 3 ý chính, bổ sung ví dụ thực tế tại doanh nghiệp Việt Nam và trình bày thành bảng Markdown').",
      "Gõ lại y nguyên câu hỏi cũ 10 lần không thay đổi một chữ nào.",
      "Tắt ngay trình duyệt và kết luận AI hoàn toàn vô dụng."
    ],
    "a": "B",
    "e": "Iterative Prompting là quá trình đối thoại tinh chỉnh từng bước: nhận xét điểm chưa đạt của bản nháp đầu và thêm tiêu chí cụ thể để AI hoàn thiện dần đúng ý."
  },
  {
    "n": 189,
    "c": 5,
    "q": "Khi sử dụng hình ảnh, âm nhạc hoặc đoạn mã do công cụ AI tạo sinh tạo ra cho một dự án thương mại công khai, người sáng tạo nội dung cần lưu ý vấn đề pháp lý nào?",
    "o": [
      "Không bao giờ cần quan tâm tới điều khoản dịch vụ hay quyền hình ảnh cá nhân.",
      "Mọi sản phẩm từ bất kỳ trang AI miễn phí nào cũng tự động được cấp bằng độc quyền sáng chế toàn cầu.",
      "Cần đọc kỹ Điều khoản sử dụng/Giấy phép thương mại của nền tảng AI đó, đồng thời kiểm tra để đảm bảo nội dung sinh ra không xâm phạm nhãn hiệu, bản quyền nhân vật hay hình ảnh cá nhân của bên thứ ba.",
      "Chỉ cần đổi tên tệp ảnh là tự động xóa hết mọi rủi ro pháp lý."
    ],
    "a": "C",
    "e": "Quy định pháp lý về bản quyền tác phẩm AI đang phát triển chặt chẽ; mỗi công cụ GenAI có điều khoản cấp phép riêng (gói miễn phí vs thương mại) và người dùng vẫn chịu trách nhiệm nếu sản phẩm xâm phạm quyền sở hữu trí tuệ/nhân thân của người khác."
  },
  {
    "n": 190,
    "c": 5,
    "q": "Trong lĩnh vực Kế toán – Kiểm toán hiện đại, việc ứng dụng AI mang lại giá trị hỗ trợ thiết thực nào sau đây?",
    "o": [
      "Tự động miễn mọi loại thuế cho doanh nghiệp.",
      "Thay thế hoàn toàn trách nhiệm pháp lý của Kế toán trưởng và Kiểm toán viên ký báo cáo kiểm toán.",
      "Cho phép doanh nghiệp không cần lưu trữ bất kỳ chứng từ kế toán nào nữa.",
      "Tự động hóa bóc tách hóa đơn điện tử, đối chiếu giao dịch bất thường (phát hiện gian lận/sai sót số liệu trong hàng triệu bút toán) và hỗ trợ dự báo dòng tiền nhanh chóng để kế toán viên tập trung vào phân tích chuyên sâu."
    ],
    "a": "D",
    "e": "AI và phân tích dữ liệu giúp tự động hóa tác vụ nhập liệu/đối soát lặp lại và phát hiện điểm dị biệt (Anomaly Detection) trong kiểm toán, nhưng phán đoán chuyên môn và trách nhiệm pháp lý vẫn thuộc về con người."
  },
  {
    "n": 191,
    "c": 5,
    "q": "Theo Khung năng lực số cho người học (Thông tư 02/2025/TT-BGDĐT), Miền năng lực VI 'Ứng dụng trí tuệ nhân tạo (AI)' hướng tới việc phát triển các năng lực thành phần nào?",
    "o": [
      "Bắt buộc mọi sinh viên mọi ngành phải tự chế tạo chip bán dẫn AI tại nhà.",
      "Hiểu biết cơ bản về AI; Tương tác/khai thác hiệu quả các công cụ AI; Sử dụng AI có trách nhiệm và đạo đức; Vận dụng/tích hợp AI giải quyết vấn đề học tập và chuyên môn.",
      "Ủy thác toàn bộ việc suy nghĩ và làm bài thi cho AI thực hiện thay.",
      "Cấm tuyệt đối việc tìm hiểu về nguyên lý hoạt động của AI."
    ],
    "a": "B",
    "e": "Miền VI của Khung năng lực số trang bị toàn diện từ nhận thức nguyên lý AI, kỹ năng tương tác (Prompting), đạo đức/trách nhiệm AI đến vận dụng thực tiễn vào lĩnh vực chuyên môn."
  },
  {
    "n": 192,
    "c": 5,
    "q": "Khi thiết kế Infographic tóm tắt kiến thức ôn thi để chia sẻ cho lớp, ưu điểm lớn nhất của dạng nội dung số Infographic so với văn bản dài thuần túy là gì?",
    "o": [
      "Chỉ hiển thị được hai màu đen trắng cố định.",
      "Chứa càng nhiều đoạn văn dài không ngắt dòng càng tốt.",
      "Kết hợp hài hòa cấu trúc sơ đồ, biểu tượng trực quan, màu sắc phân nhóm và số liệu/từ khóa cô đọng giúp não bộ nắm bắt bức tranh tổng thể và ghi nhớ nhanh hơn.",
      "Không thể mở xem được trên màn hình điện thoại thông minh."
    ],
    "a": "C",
    "e": "Infographic (Đồ họa thông tin) chuyển hóa dữ liệu và khái niệm phức tạp thành bố cục thị giác trực quan, tăng hiệu quả truyền đạt và ghi nhớ kiến thức."
  },
  {
    "n": 193,
    "c": 5,
    "q": "Trong tư duy lập trình và tự động hóa quy trình văn phòng cơ bản (thuộc miền Sáng tạo nội dung số), khái niệm 'Thuật toán' (Algorithm) được hiểu đơn giản là gì?",
    "o": [
      "Một lỗi phần cứng làm máy tính tự khởi động lại.",
      "Tên gọi riêng của một dòng card màn hình rời.",
      "Một phần mềm chỉ chạy được trên siêu máy tính lượng tử.",
      "Một dãy hữu hạn các bước chỉ dẫn rõ ràng, có trình tự logic xác định để giải quyết một bài toán hoặc hoàn thành một tác vụ từ đầu vào đến đầu ra."
    ],
    "a": "D",
    "e": "Thuật toán (Algorithm) là tập hợp hữu hạn các bước thao tác chặt chẽ, rõ ràng để biến đổi Input thành Output mong muốn — nền tảng của cả lập trình lẫn thiết lập công thức/quy trình tự động hóa văn phòng."
  },
  {
    "n": 194,
    "c": 5,
    "q": "Công cụ tự động hóa không cần viết mã phức tạp (No-code / Low-code Automation như Google Apps Script cơ bản, Power Automate, Zapier) giúp nhân viên văn phòng/kế toán giải quyết việc gì?",
    "o": [
      "Tăng kích thước vật lý của màn hình máy tính.",
      "Thay thế hoàn toàn nguồn điện lưới cho văn phòng.",
      "Sửa chữa bàn phím bị đứt dây cáp.",
      "Tự động kết nối luồng công việc lặp đi lặp lại giữa các ứng dụng (ví dụ: mỗi khi có khách điền Google Forms đặt hàng thì tự động thêm dòng vào Sheets và gửi Email xác nhận)."
    ],
    "a": "D",
    "e": "Các nền tảng Workflow Automation (Power Automate, Zapier, Make, Apps Script) tự động hóa các tác vụ quy trình số lặp lại, giảm sai sót thủ công và nâng cao năng suất."
  },
  {
    "n": 195,
    "c": 5,
    "q": "Khi dùng công cụ AI tóm tắt một báo cáo tài chính dài 80 trang bằng tiếng Anh sang tiếng Việt, bước kiểm tra nào là KHÔNG THỂ THIẾU trước khi đưa số liệu vào bài thuyết trình nhóm?",
    "o": [
      "Xóa luôn tệp báo cáo gốc 80 trang đi cho nhẹ máy.",
      "Đổi màu toàn bộ số liệu sang màu xanh lá cây.",
      "Chỉ cần kiểm tra xem phông chữ tiếng Việt có đẹp không là đủ.",
      "Đối chiếu trực tiếp các con số trọng yếu (doanh thu, lợi nhuận, đơn vị tính triệu/tỷ, tỷ giá, dấu âm/dương) và thuật ngữ chuyên ngành trong bản tóm tắt với bảng số liệu gốc trong báo cáo 80 trang."
    ],
    "a": "D",
    "e": "Khi dịch và tóm tắt tài liệu tài chính, AI có thể nhầm đơn vị (Million vs Billion), làm tròn sai hoặc dịch lệch thuật ngữ chuẩn mực kế toán (IFRS/VAS), nên luôn phải đối soát số liệu gốc."
  },
  {
    "n": 196,
    "c": 5,
    "q": "Khả năng 'Nhúng' (Embed) một biểu đồ tương tác, video bài giảng hoặc bộ Quiz trực tuyến vào trang web học tập (như Google Sites, Notion, LMS) thông qua thẻ/mã nhúng giúp cải thiện trải nghiệm người học như thế nào?",
    "o": [
      "Làm mất toàn bộ âm thanh của video bài giảng.",
      "Chặn không cho người dùng điện thoại mở trang web.",
      "Cho phép người học xem và tương tác trực tiếp với nội dung đa phương tiện ngay trong trang hiện tại mà không bị chuyển hướng rời khỏi mạch bài học.",
      "Bắt người học phải cài đặt trình biên dịch C++ mới đọc được chữ."
    ],
    "a": "C",
    "e": "Tích hợp và nhúng (Embedding) nội dung số đa phương tiện giúp tạo ra học liệu tương tác liền mạch, trực quan ngay trên một giao diện thống nhất."
  },
  {
    "n": 197,
    "c": 5,
    "q": "Khi yêu cầu AI đóng vai 'Người phản biện khó tính' để đặt ra 5 câu hỏi hóc búa về bài thuyết trình của nhóm trước ngày bảo vệ trên lớp, bạn đang vận dụng AI theo phương pháp học tập tích cực nào?",
    "o": [
      "Phá hoại dữ liệu của nhóm khác.",
      "Sao chép thụ động không cần hiểu bài.",
      "Gian lận học thuật bằng cách nhờ AI đi thi hộ.",
      "Học tập đối thoại phản biện (Socratic / Devil's Advocate), giúp nhóm tự phát hiện lỗ hổng lập luận và chuẩn bị phương án trả lời vững vàng hơn."
    ],
    "a": "D",
    "e": "Dùng AI đóng vai người phản biện (Role-play / Socratic tutor) là một trong những cách ứng dụng AI thông minh và đúng chuẩn đạo đức học thuật nhất để rèn tư duy phản biện."
  },
  {
    "n": 198,
    "c": 5,
    "q": "Trong xử lý âm thanh và video phục vụ bài tập truyền thông số, tính năng 'Text-to-Speech' (TTS) và 'Speech-to-Text' (STT) ứng dụng AI lần lượt thực hiện chức năng gì?",
    "o": [
      "TTS xóa âm thanh khỏi video; STT xóa phụ đề khỏi video.",
      "TTS chuyển văn bản thành giọng đọc tự nhiên; còn STT nhận dạng giọng nói trong bản ghi âm/video để tự động tạo văn bản hoặc phụ đề (Subtitles/Captions).",
      "Cả hai đều chỉ dùng để chỉnh độ sáng cho bức ảnh tĩnh.",
      "TTS dùng để nén tệp Excel; STT dùng để giải nén tệp ZIP."
    ],
    "a": "B",
    "e": "Text-to-Speech tổng hợp giọng nói từ kịch bản chữ, còn Speech-to-Text phiên âm lời nói thành văn bản/phụ đề — đồng thời hỗ trợ khả năng tiếp cận (Accessibility) cho người khiếm thính/khiếm thị."
  },
  {
    "n": 199,
    "c": 5,
    "q": "Tại sao khả năng tiếp cận số (Digital Accessibility — như thêm văn bản thay thế `Alt Text` cho hình ảnh, thêm phụ đề cho video, đảm bảo độ tương phản màu chữ) lại được xem là tiêu chí quan trọng trong sáng tạo nội dung số hiện đại?",
    "o": [
      "Chỉ để làm tệp tài liệu tăng thêm dung lượng cho đủ quy định.",
      "Để khóa không cho máy tính bảng mở được tài liệu.",
      "Giúp mọi đối tượng người dùng (kể cả người khiếm thị dùng trình đọc màn hình Screen Reader, người khiếm thính hoặc người xem trong môi trường không bật loa) đều tiếp cận được thông tin bình đẳng và thuận tiện.",
      "Để ngăn công cụ tìm kiếm lập chỉ mục trang web."
    ],
    "a": "C",
    "e": "Digital Accessibility thể hiện tính nhân văn và chuyên nghiệp của người sáng tạo nội dung số, đảm bảo không ai bị bỏ lại phía sau khi tiếp cận thông tin và dịch vụ số."
  },
  {
    "n": 200,
    "c": 5,
    "q": "Nhận định nào sau đây phản ánh ĐÚNG NHẤT vai trò của Năng lực số và Trí tuệ nhân tạo đối với sinh viên ngành Kế toán – Tài chính trong kỷ nguyên chuyển đổi số?",
    "o": [
      "AI sẽ làm toàn bộ mọi việc nên sinh viên không cần học kiến thức chuyên môn kế toán hay kỹ năng bảng tính nữa.",
      "Năng lực số chỉ cần thiết cho sinh viên khoa Công nghệ thông tin, hoàn toàn không liên quan đến khối ngành Kinh tế.",
      "Chỉ cần biết lướt mạng xã hội giải trí hằng ngày là đã đạt bậc chuyên sâu của Khung năng lực số.",
      "AI không bao giờ thay thế hoàn toàn con người có chuyên môn, nhưng những nhân sự kế toán – tài chính làm chủ tốt Năng lực số và công cụ AI một cách có đạo đức sẽ có lợi thế cạnh tranh vượt trội so với những người từ chối công nghệ."
    ],
    "a": "D",
    "e": "Năng lực số kết hợp vững chắc với kiến thức chuyên ngành (Kế toán, Kiểm toán, Tài chính) và đạo đức nghề nghiệp chính là chìa khóa thích ứng và dẫn đầu trong thị trường lao động số."
  }
];

  function makeDeck(presetId, title, code, sliceStart, sliceEnd, showBankPrefix) {
    const letters = ['A', 'B', 'C', 'D'];
    const subset = NLS_QUESTIONS.slice(sliceStart, sliceEnd);
    const questions = subset.map((item, idx) => ({
      id: `q_${presetId}_${item.n}`,
      number: idx + 1,
      origBankNumber: item.n,
      sourceDeck: `Chương ${item.c} • Câu ${item.n}`,
      text: showBankPrefix ? `[Câu ${item.n}] ${item.q}` : item.q,
      options: item.o.map((txt, i) => ({ label: letters[i], text: txt })),
      answer: item.a,
      explanation: item.e || '',
      images: []
    }));

    return {
      id: `deck_${presetId}`,
      presetId,
      isPreset: true,
      title,
      code,
      subject: 'Năng lực số (004547 — Đại học Điện lực)',
      duration: 40,
      createdAt: 1733860000000,
      questions
    };
  }

  function buildNlsDecks() {
    const decks = [
      makeDeck('nls_all200', 'Năng lực số (004547 - EPU) — Trọn bộ 200 câu', '200 CÂU', 0, 200, false),
      makeDeck('nls_c1', 'Năng lực số — Chương 1: Nền tảng CNTT & Công nghệ số (40 câu)', 'CHƯƠNG 1', 0, 40, true),
      makeDeck('nls_c2', 'Năng lực số — Chương 2: Dữ liệu, Internet & Năng lực số (40 câu)', 'CHƯƠNG 2', 40, 80, true),
      makeDeck('nls_c3', 'Năng lực số — Chương 3: Kỹ năng CNTT & Cộng tác số (50 câu)', 'CHƯƠNG 3', 80, 130, true),
      makeDeck('nls_c4', 'Năng lực số — Chương 4: An toàn số & Đạo đức số (35 câu)', 'CHƯƠNG 4', 130, 165, true),
      makeDeck('nls_c5', 'Năng lực số — Chương 5: Ứng dụng AI & Sáng tạo nội dung số (35 câu)', 'CHƯƠNG 5', 165, 200, true)
    ];

    if (global.QUIZ_KB && typeof global.QUIZ_KB.registerQuestions === 'function') {
      global.QUIZ_KB.registerQuestions(decks[0].questions);
    }

    return decks;
  }

  global.buildNlsDecks = buildNlsDecks;
})(window);
