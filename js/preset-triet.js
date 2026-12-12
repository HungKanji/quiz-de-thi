/**
 * Ngân hàng 450 câu hỏi trắc nghiệm Triết học Mác - Lênin (Đại học Điện lực)
 * Chia theo Chương 1 (1-70), Chương 2 (71-260), Chương 3 (261-450) & Trọn bộ 450 câu.
 */

(function (global) {
  'use strict';

  const TRIET_QUESTIONS = [
  {
    "n": 1,
    "q": "Triết học ra đời ở cả phương Đông và phương Tây cùng một thời gian:",
    "o": [
      "Khoảng từ thế kỷ X đến thế kỷ VII trước Công nguyên",
      "Khoảng từ thế kỷ VIII đến thế kỷ VI trước Công nguyên",
      "Khoảng từ thế kỷ VI đến thế kỷ III trước Công nguyên",
      "Khoảng từ thế kỷ V đến thế kỷ III trước Công nguyên"
    ],
    "a": "B"
  },
  {
    "n": 2,
    "q": "Triết học ra đời dựa trên những nguồn gốc cơ bản nào?",
    "o": [
      "Nguồn gốc nhận thức và nguồn gốc lao động",
      "Nguồn gốc lao động và nguồn gốc ngôn ngữ",
      "Nguồn gốc nhận thức và nguồn gốc xã hội",
      "Nguồn gốc tự nhiên và nguồn gốc xã hội"
    ],
    "a": "C"
  },
  {
    "n": 3,
    "q": "Theo quan điểm của chủ nghĩa Mác - Lênin, triết học là:",
    "o": [
      "Là “Khoa học của các khoa học”",
      "Những quy luật phát triển của tự nhiên, xã hội và tư duy",
      "Khoa học nghiên cứu những quy luật chung nhất về thế giới",
      "Hệ thống quan điểm lý luận chung nhất về thế giới và vị trí của con người trong thế giới đó, là khoa học về những quy luật vận động, phát triển chung nhất của tự nhiên, xã hội và tư duy"
    ],
    "a": "D"
  },
  {
    "n": 4,
    "q": "Điền cụm từ thích hợp để hoàn thiện quan điểm sau:“Triết học là hệ thống quan điểm lý luận chung nhất về thế giới và vị trí của con người trong thế giới đó, là khoa học về những quy luật vận động, phát triển chung nhất của ..……….”",
    "o": [
      "Thế giới tự nhiên",
      "Xã hội và tư duy con người",
      "Tự nhiên, xã hội và tư duy",
      "Thế giới và con người trong thế giới ấy"
    ],
    "a": "C"
  },
  {
    "n": 5,
    "q": "Nền triết học thời kỳ Hy Lạp cổ đại là:",
    "o": [
      "Nền triết học tự nhiên",
      "Nền triết học kinh viện",
      "Nền triết học duy vật siêu hình",
      "Nền triết học duy vật biện chứng"
    ],
    "a": "A"
  },
  {
    "n": 6,
    "q": "Nền triết học Tây Âu thời trung cổ là:",
    "o": [
      "Nền triết học tự nhiên",
      "Nền triết học kinh viện",
      "Nền triết học duy vật siêu hình",
      "Nền triết học duy vật biện chứng"
    ],
    "a": "B"
  },
  {
    "n": 7,
    "q": "Hạt nhân lý luận của thế giới quan là:",
    "o": [
      "Tri thức",
      "Triết học",
      "Niềm tin",
      "Lý tưởng"
    ],
    "a": "B"
  },
  {
    "n": 8,
    "q": "Điền cụm từ thích hợp để hoàn thiện quan điểm sau: “Thế giới quan là khái niệm triết học chỉ hệ thống các tri thức, quan điểm, tình cảm, niềm tin, lý tưởng xác định về……….”",
    "o": [
      "Thế giới tự nhiên",
      "Vị trí của con người trong thế giới",
      "Thế giới và về vị trí của con người trong thế giới đó",
      "Thế giới tự nhiên, xã hội và tư duy"
    ],
    "a": "C"
  },
  {
    "n": 9,
    "q": "Những thành phần chủ yếu của thế giới quan gồm:",
    "o": [
      "Nhận thức, lẽ sống và niềm tin",
      "Niềm tin, thực tiễn và lý tưởng",
      "Lý tưởng, niềm tin và nhận thức",
      "Tri thức, tình cảm, niềm tin và lý tưởng"
    ],
    "a": "D"
  },
  {
    "n": 10,
    "q": "Thế giới quan khoa học dựa trên lập trường triết học của:",
    "o": [
      "Chủ nghĩa duy tâm chủ quan",
      "Chủ nghĩa duy tâm khách quan",
      "Chủ nghĩa duy vật biện chứng",
      "Chủ nghĩa duy tâm"
    ],
    "a": "C"
  },
  {
    "n": 11,
    "q": "Điền cụm từ thích hợp để hoàn thiện quan điểm của Ph. Ăngghen: “Vấn đề cơ bản lớn của mọi triết học, đặc biệt là của triết học hiện đại, là vấn đề quan hệ giữa…………”",
    "o": [
      "Vật chất và ý thức",
      "Tư duy với tồn tại",
      "Tồn tại và ý thức",
      "Vật chất và tư duy"
    ],
    "a": "B"
  },
  {
    "n": 12,
    "q": "Vấn đề cơ bản của triết học gồm mấy mặt?",
    "o": [
      "Một mặt",
      "Hai mặt",
      "Ba mặt",
      "Bốn mặt"
    ],
    "a": "B"
  },
  {
    "n": 13,
    "q": "Mặt thứ nhất của vấn đề cơ bản của triết học là:",
    "o": [
      "Giữa ý thức và vật chất thì cái nào có trước, cái nào có sau, cái nào quyết định cái nào",
      "Con người có khả năng nhận thức được thế giới hay không",
      "Vấn đề quan hệ giữa tư duy và tồn tại",
      "Vấn đề quan hệ giữa vật chất và ý thức"
    ],
    "a": "A"
  },
  {
    "n": 14,
    "q": "Mặt thứ hai của vấn đề cơ bản triết học là:",
    "o": [
      "Giữa vật chất và ý thức cái nào có trước, cái nào có sau, cái nào quyết định cái nào",
      "Con người có khả năng nhận thức được thế giới hay không",
      "Vấn đề quan hệ giữa tư duy và tồn tại",
      "Vấn đề quan hệ giữa vật chất và ý thức"
    ],
    "a": "B"
  },
  {
    "n": 15,
    "q": "Chủ nghĩa duy vật đã được thể hiện dưới mấy hình thức cơ bản?",
    "o": [
      "Một hình thức",
      "Hai hình thức",
      "Ba hình thức",
      "Bốn hình thức"
    ],
    "a": "C"
  },
  {
    "n": 16,
    "q": "Hình thức phát triển cao nhất của chủ nghĩa duy vật là:",
    "o": [
      "Chủ nghĩa duy vật chất phác thời cổ đại",
      "Chủ nghĩa duy vật biện chứng",
      "Chủ nghĩa duy vật siêu hình thời cận đại",
      "Chủ nghĩa duy vật siêu hình"
    ],
    "a": "B"
  },
  {
    "n": 17,
    "q": "Chủ nghĩa duy tâm có mấy hình thức cơ bản?",
    "o": [
      "Một",
      "Hai",
      "Ba",
      "Bốn"
    ],
    "a": "B"
  },
  {
    "n": 18,
    "q": "Xem vật chất và tinh thần là hai bản nguyên song song cùng tồn tại có thểcùng quyết định nguồn gốc và sự vận động của thế giới là quan điểm của trường phái triết học:",
    "o": [
      "Nhất nguyên luận",
      "Nhị nguyên luận",
      "Hoài nghi luận",
      "Bất khả tri luận"
    ],
    "a": "B"
  },
  {
    "n": 19,
    "q": "Phép biện chứng trong lịch sử triết học tồn tại dưới mấy hình thức?",
    "o": [
      "Một",
      "Hai",
      "Ba",
      "Bốn"
    ],
    "a": "C"
  },
  {
    "n": 20,
    "q": "Phép biện chứng thời cổ đại là:",
    "o": [
      "Phép biện chứng duy tâm",
      "Phép biện chứng tự phát",
      "Phép biện chứng duy vật",
      "Phép biện chứng chủ quan"
    ],
    "a": "B"
  },
  {
    "n": 21,
    "q": "Phép biện chứng được thể hiện trong triết học cổ điển Đức là:",
    "o": [
      "Phép biện chứng duy tâm",
      "Phép biện chứng tự phát",
      "Phép biện chứng duy vật",
      "Phép biện chứng siêu hình"
    ],
    "a": "A"
  },
  {
    "n": 22,
    "q": "Phép biện chứng được thể hiện trong triết học Mác là:",
    "o": [
      "Phép biện chứng duy tâm",
      "Phép biện chứng siêu hình",
      "Phép biện chứng duy vật",
      "Phép biện chứng tự phát"
    ],
    "a": "C"
  },
  {
    "n": 23,
    "q": "Feuerbach là nhà triết học theo trường phái nào?",
    "o": [
      "Chủ nghĩa duy tâm khách quan",
      "Chủ nghĩa duy tâm chủ quan",
      "Chủ nghĩa duy vật biện chứng",
      "Chủ nghĩa duy vật siêu hình"
    ],
    "a": "D"
  },
  {
    "n": 24,
    "q": "Hegel là nhà triết học theo trường phái nào?",
    "o": [
      "Chủ nghĩa duy tâm khách quan",
      "Chủ nghĩa duy tâm chủ quan",
      "Chủ nghĩa duy vật biện chứng",
      "Chủ nghĩa duy vật siêu hình"
    ],
    "a": "A"
  },
  {
    "n": 25,
    "q": "Học thuyết triết học chỉ thừa nhận một trong hai thực thể vật chất hoặc tinh thần là bản nguyên của thế giới là:",
    "o": [
      "Nhất nguyên luận",
      "Nhị nguyên luận",
      "Hoài nghi luận",
      "Chủ nghĩa kinh nghiệm"
    ],
    "a": "A"
  },
  {
    "n": 26,
    "q": "Theo nghĩa rộng, triết học Mác - Lênin là:",
    "o": [
      "Triết học duy vật",
      "Triết học duy vật chất phác",
      "Triết học duy vật siêu hình",
      "Triết học duy vật biện chứng"
    ],
    "a": "D"
  },
  {
    "n": 27,
    "q": "Triết học Mác ra đời vào khoảng thời gian nào?",
    "o": [
      "Những năm 20 của thế kỷ XIX",
      "Những năm 30 của thế kỷ XIX",
      "Những năm 40 của thế kỷ XIX",
      "Những năm 50 của thế kỷ XIX"
    ],
    "a": "C"
  },
  {
    "n": 28,
    "q": "Sự hình thành và phát triển của triết học Mác gồm mấy thời kỳ chủ yếu?",
    "o": [
      "Hai thời kỳ",
      "Ba thời kỳ",
      "Bốn thời kỳ",
      "Năm thời kỳ"
    ],
    "a": "B"
  },
  {
    "n": 29,
    "q": "Thời kỳ hình thành tư tưởng triết học Mác với bước quá độ từ chủ nghĩa duy tâm và dân chủ cách mạng sang chủ nghĩa duy vật và chủ nghĩa cộng sản là:",
    "o": [
      "Thời kỳ 1841 - 1844",
      "Thời kỳ 1844 - 1848",
      "Thời kỳ 1848 - 1871",
      "Thời kỳ 1871 - 1895"
    ],
    "a": "A"
  },
  {
    "n": 30,
    "q": "Thời kỳ đề xuất những nguyên lý triết học duy vật biện chứng và duy vật lịch sử của triết học Mác là:",
    "o": [
      "Thời kỳ 1841 - 1844",
      "Thời kỳ 1844 - 1848",
      "Thời kỳ 1848 - 1871",
      "Thời kỳ 1871 - 1895"
    ],
    "a": "B"
  },
  {
    "n": 31,
    "q": "Thời kỳ C. Mác và Ph. Ăngghen bổ sung và phát triển toàn diện lý luận triết học là:",
    "o": [
      "Thời kỳ 1841 - 1844",
      "Thời kỳ 1844 - 1848",
      "Thời kỳ 1848 - 1895",
      "Thời kỳ 1895 - 1924"
    ],
    "a": "C"
  },
  {
    "n": 32,
    "q": "Quá trình hình thành và phát triển chủ nghĩa Mác - Lênin gồm mấy giai đoạn lớn?",
    "o": [
      "Hai giai đoạn",
      "Ba giai đoạn",
      "Bốn giai đoạn",
      "Năm giai đoạn"
    ],
    "a": "B"
  },
  {
    "n": 33,
    "q": "Giai đoạn V.I. Lênin trong sự phát triển triết học Mác được chia thành mấy thời kỳ?",
    "o": [
      "Hai thời kỳ",
      "Ba thời kỳ",
      "Bốn thời kỳ",
      "Năm thời kỳ"
    ],
    "a": "B"
  },
  {
    "n": 34,
    "q": "Chức năng cơ bản của triết học Mác - Lênin là:",
    "o": [
      "Chức năng khoa học của các khoa học",
      "Chức năng chính trị - xã hội",
      "Chức năng thế giới quan và phương pháp luận",
      "Chức năng chính trị và tôn giáo"
    ],
    "a": "C"
  },
  {
    "n": 35,
    "q": "Đỉnh cao của các loại thế giới quan là:",
    "o": [
      "Thế giới quan duy vật chất phác",
      "Thế giới quan duy vật tự phát",
      "Thế giới quan duy vật siêu hình",
      "Thế giới quan duy vật biện chứng"
    ],
    "a": "D"
  },
  {
    "n": 36,
    "q": "Hạt nhân lý luận của thế giới quan là:",
    "o": [
      "Niềm tin",
      "Lý tưởng",
      "Triết học",
      "Tri thức"
    ],
    "a": "C"
  },
  {
    "n": 37,
    "q": "Phương pháp biện chứng được thể hiện trong triết học với ba hình thức là:",
    "o": [
      "Phép biện chứng tự phát, phép biện chứng siêu hình và phép biện chứng duy tâm",
      "Phép biện chứng tự phát, phép biện chứng siêu hình và phép biện chứng duy vật",
      "Phép biện chứng tự phát, phép biện chứng duy tâm và phép biện chứng duy vật",
      "Phép biện chứng cổ đại, phép biện chứng siêu hình và phép biện chứng hiện đại"
    ],
    "a": "C"
  },
  {
    "n": 38,
    "q": "Quan điểm: “Các nhà triết học đã chỉ giải thích thế giới bằng nhiều cách khác nhau, song vấn đề là cải tạo thế giới” là của ai?",
    "o": [
      "V.I. Lênin",
      "Hêghen",
      "C. Mác",
      "Mác - Lênin"
    ],
    "a": "C"
  },
  {
    "n": 39,
    "q": "Chủ nghĩa duy vật được thể hiện dưới các hình thức cơ bản là:",
    "o": [
      "Chủ nghĩa duy vật chất phác, chủ nghĩa duy vật siêu hình, chủ nghĩa duy vật biện chứng",
      "Chủ nghĩa duy vật cổ đại, chủ nghĩa duy vật siêu hình, chủ nghĩa duy vật lịch sử",
      "Chủ nghĩa duy vật chất phác, chủ nghĩa duy vật lịch sử, chủ nghĩa duy vật biện chứng",
      "Chủ nghĩa duy vật chất phác, chủ nghĩa duy vật cận đại, chủ nghĩa duy vật biện chứng"
    ],
    "a": "A"
  },
  {
    "n": 40,
    "q": "Thế giới quan là khái niệm triết học chỉ:",
    "o": [
      "Hệ thống các tri thức, quan điểm, tình cảm, niềm tin, lý tưởng xác định về thế giới và về vị trí của con người trong thế giới đó",
      "Hệ thống các tri thức, quan điểm, tình cảm, niềm tin, lý tưởng xác định về thế giới của con người",
      "Những quan niệm của con người về thế giới, về cuộc sống của con người trong thế giới",
      "Những quan niệm về con người và cuộc sống của con người trong thế giới"
    ],
    "a": "A"
  },
  {
    "n": 41,
    "q": "Cơ sở phân chia các trường phái triết học lớn và các thuyết về nhận thức trong lịch sử là:",
    "o": [
      "Việc giải quyết mặt thứ nhất vấn đề cơ bản của triết học",
      "Việc giải quyết mặt thứ hai của vấn đề cơ bản của triết học",
      "Việc giải quyết hai mặt vấn đề cơ bản của triết học",
      "Việc giải quyết nội dung cơ bản của triết học"
    ],
    "a": "C"
  },
  {
    "n": 42,
    "q": "Cơ sở phân chia chủ nghĩa duy vật và chủ nghĩa duy tâm dựa trên việc giải quyết:",
    "o": [
      "Mặt thứ nhất vấn đề cơ bản của triết học",
      "Mặt thứ hai vấn đề cơ bản của triết học",
      "Cả hai mặt vấn đề cơ bản của triết học",
      "Nội dung cơ bản của triết học"
    ],
    "a": "A"
  },
  {
    "n": 43,
    "q": "Cơ sở phân chia thuyết khả tri luận và bất khả tri luận là:",
    "o": [
      "Việc giải quyết mặt thứ nhất của vấn đề cơ bản của triết học",
      "Việc giải quyết mặt thứ hai của vấn đề cơ bản của triết học",
      "Việc giải quyết cả hai mặt của vấn đề cơ bản của triết học",
      "Việc giải quyết nội dung cơ bản của triết học"
    ],
    "a": "B"
  },
  {
    "n": 44,
    "q": "Quan điểm của chủ nghĩa duy tâm trong việc giải quyết mặt thứ nhất vấn đề cơ bản của triết học là:",
    "o": [
      "Vật chất có trước, ý thức có sau, vật chất quyết định ý thức",
      "Ý thức có trước, vật chất có sau, ý thức quyết định vật chất",
      "Cả vật chất và ý thức cùng song song tồn tại, không có cái nào có trước cái nào, không có cái nào quyết định cái nào",
      "Vật chất và ý thức tồn tại độc lập, chúng không nằm trong quan hệ sinh sản, cũng không nằm trong quan hệ quyết định nhau"
    ],
    "a": "B"
  },
  {
    "n": 45,
    "q": "Quan điểm của chủ nghĩa duy tâm chủ quan là:",
    "o": [
      "Tinh thần, ý thức khách quan có trước và tồn tại độc lập với con người",
      "Cả vật chất và ý thức cùng song song tồn tại, không có cái nào quyết định cái nào",
      "Vật chất có trước, ý thức có sau, vật chất quyết định ý thức",
      "Tinh thần, ý thức có trước và tồn tại sẵn trong con người, còn các sự vật, hiện tượng chỉ là phức hợp những cảm giác"
    ],
    "a": "D"
  },
  {
    "n": 46,
    "q": "Quan điểm của chủ nghĩa duy tâm khách quan là:",
    "o": [
      "Vật chất có trước, ý thức có sau, vật chất quyết định ý thức",
      "Tinh thần, ý thức khách quan có trước và tồn tại độc lập với con người",
      "Cả vật chất và ý thức cùng song song tồn tại, không có cái nào có trước cái nào có sau, không có cái nào quyết định cái nào",
      "Tinh thần, ý thức có trước và tồn tại sẵn trong con người, còn các sự vật, hiện tượng chỉ là phức hợp những cảm giác"
    ],
    "a": "B"
  },
  {
    "n": 47,
    "q": "Phương pháp siêu hình là phương pháp nhận thức đối tượng:",
    "o": [
      "Ở trạng thái cô lập, tách rời đối tượng ra khỏi các quan hệ được xem xét và coi các mặt đối lập với nhau có một ranh giới tuyệt đối",
      "Trong trạng thái động",
      "Trong mối liên hệ ràng buộc và tách rời nhau",
      "Trong các mối liên hệ phổ biến vốn có của nó"
    ],
    "a": "A"
  },
  {
    "n": 48,
    "q": "Phương pháp biện chứng là phương pháp nhận thức đối tượng:",
    "o": [
      "Ở trạng thái cô lập, tách rời đối tượng ra khỏi các quan hệ được xem xét và coi các mặt đối lập với nhau có một ranh giới tuyệt đối",
      "Trong trạng thái tĩnh",
      "Trong mối liên hệ ràng buộc và tách rời nhau",
      "Trong các mối liên hệ phổ biến vốn có của nó"
    ],
    "a": "D"
  },
  {
    "n": 49,
    "q": "Phép biện chứng của triết học Hegel là:",
    "o": [
      "Phép biện chứng duy tâm chủ quan",
      "Phép biện chứng duy vật",
      "Phép biện chứng duy tâm khách quan",
      "Phép biện chứng tự phát"
    ],
    "a": "C"
  },
  {
    "n": 50,
    "q": "Những điều kiện lịch sử của sự ra đời triết học Mác là:",
    "o": [
      "Nguồn gốc lý luận và tiền đề khoa học tự nhiên",
      "Điều kiện chính trị - xã hội; nguồn gốc lý luận và tiền đề khoa học tự nhiên.",
      "Nhân tố chủ quan trong sự hình thành triết học Mác",
      "Điều kiện kinh tế - xã hội; nguồn gốc lý luận và tiền đề khoa học tự nhiên; nhân tố chủ quan trong sự hình thành triết học Mác"
    ],
    "a": "D"
  },
  {
    "n": 51,
    "q": "Điều kiện kinh tế - xã hội là cơ sở chủ yếu nhất cho sự ra của triết học Mác:",
    "o": [
      "Sự củng cố và phát triển mạnh mẽ của phương thức sản xuất tư bản chủ nghĩa trong điều kiện cách mạng công nghiệp",
      "Sự xuất hiện của giai cấp vô sản trên vũ đài lịch sử với tư cách một lực lượng chính trị - xã hội độc lập",
      "Thực tiễn cách mạng của giai cấp vô sản",
      "Sự phát triển của nền sản xuất tư bản chủ nghĩa"
    ],
    "a": "C"
  },
  {
    "n": 52,
    "q": "Nguồn gốc lý luận cho sự ra đời của triết học Mác là:",
    "o": [
      "Triết học cổ điển Đức và chủ nghĩa xã hội không tưởng phê phán Pháp",
      "Triết học trước Mác, kinh tế chính trị học cổ điển Anh; chủ nghĩa xã hội khoa học Pháp",
      "Triết học cổ điển Đức; kinh tế chính trị học cổ điển Anh và chủ nghĩa xã hội khoa học",
      "Triết học cổ điển Đức; kinh tế chính trị học cổ điển Anh; chủ nghĩa xã hội không tưởng phê phán Pháp"
    ],
    "a": "D"
  },
  {
    "n": 53,
    "q": "Nguồn gốc lý luận trực tiếp cho sự ra đời của triết học Mác là:",
    "o": [
      "Triết học Hegel",
      "Kinh tế chính trị học cổ điển Anh.",
      "Chủ nghĩa xã hội không tưởng Pháp",
      "Triết học cổ điển Đức."
    ],
    "a": "D"
  },
  {
    "n": 54,
    "q": "Văn kiện có tính chất cương lĩnh đầu tiên của chủ nghĩa Mác là:",
    "o": [
      "Tác phẩm Bản thảo kinh tế - triết học",
      "Tác phẩm Tuyên ngôn của Đảng Cộng sản",
      "Tác phẩm Hệ tư tưởng Đức",
      "Tác phẩm Tư bản"
    ],
    "a": "B"
  },
  {
    "n": 55,
    "q": "Triết học Mác - Lênin là hệ thống quan điểm duy vật biện chứng về tự nhiên, xã hội và tư duy - thế giới quan và phương pháp luận khoa học, cách mạng của giai cấp công nhân, nhân dân lao động và các lực lượng xã hội tiến bộ trong ………",
    "o": [
      "Nhận thức thế giới",
      "Cải tạo thế giới",
      "Nhận thức và cải tạo thế giới",
      "Nhận thức và xã hội"
    ],
    "a": "C"
  },
  {
    "n": 56,
    "q": "Phương pháp siêu hình có công lớn trong việc:",
    "o": [
      "Giải quyết các mặt trong vấn đề cơ bản của triết học",
      "Giải quyết các vấn đề có liên quan đến cơ học cổ điển",
      "Giải quyết các vấn đề có liên quan đến mặt bản thể luận",
      "Giải quyết các vấn đề có liên quan đến mặt nhận thức luận"
    ],
    "a": "B"
  },
  {
    "n": 57,
    "q": "Tiền đề khoa học tự nhiên cho sự ra đời của triết học Mác là:",
    "o": [
      "Định luật bảo toàn và chuyển hóa năng lượng và Thuyết tiến hóa của Charle Darwin",
      "Thuyết tiến hóa của Charles Darwin, cơ học cổ điển và học thuyết tế bào",
      "Học thuyết tế bào, và thuyết tiến hóa của Charle Darwin",
      "Thuyết tiến hóa của Charle Darwin; định luật bảo toàn và chuyển hóa năng lượng; thuyết tế bào"
    ],
    "a": "D"
  },
  {
    "n": 58,
    "q": "Đối tượng nghiên cứu của triết học Mác - Lênin là :",
    "o": [
      "Giải quyết mối quan hệ giữa tư duy với tồn tại",
      "Giải quyết mối quan hệ giữa vật chất và ý thức trên lập trường duy vật biện chứng và nghiên cứu những quy luật vận động, phát triển chung nhất của tự nhiên, xã hội và tư duy",
      "Nghiên cứu những quy luật của tự nhiên, xã hội và tư duy",
      "Giải quyết mối quan hệ giữa vật chất và ý thức trên lập trường duy vật"
    ],
    "a": "B"
  },
  {
    "n": 59,
    "q": "Triết học Mác - Lênin là thế giới quan và phương pháp luận khoa học của giai cấp công nhân và chính đảng của mình để:",
    "o": [
      "Nhận thức và cải tạo thế giới",
      "Giải thích và cải tạo tự nhiên",
      "Cải tạo chính bản thân con người",
      "Nhận thức và giải thích thế giới"
    ],
    "a": "A"
  },
  {
    "n": 60,
    "q": "Triết học Mác ra đời đã chấm dứt tham vọng ở nhiều nhà triết học muốn biến:",
    "o": [
      "Triết học là “duy nhất của lý luận khoa học”",
      "Triết học là “đỉnh cao của tri thức nhân loại”",
      "Triết học là “duy nhất của ý niệm tuyệt đối”",
      "Triết học là “khoa học của mọi khoa học”"
    ],
    "a": "D"
  },
  {
    "n": 61,
    "q": "V.I. Lênin đã bảo vệ và phát triển triết học Mác trong thời kỳ (1893-1907) nhằm:",
    "o": [
      "Thành lập đảng mácxít ở Nga và chuẩn bị cho cuộc cách mạng dân chủ tư sản lần thứ nhất",
      "Phát triển toàn diện triết học mác và lãnh đạo phong trào công nhân Nga, chuẩn bị cho cách mạng xã hội chủ nghĩa",
      "Tổng kết kinh nghiệm thực tiễn cách mạng, bổ sung, hoàn thiện triết học Mác, gắn liền với việc nghiên cứu các vấn đề xây dựng chủ nghĩa xã hội",
      "Thành lập đảng mácxít ở Nga"
    ],
    "a": "A"
  },
  {
    "n": 62,
    "q": "V. I. Lênin đã bảo vệ và phát triển triết học Mác trong thời kỳ (1917 - 1924) nhằm:",
    "o": [
      "Thành lập đảng mácxít ở Nga và chuẩn bị cho cuộc cách mạng dân chủ tư sản lần thứ nhất",
      "Phát triển toàn diện triết học mác và lãnh đạo phong trào công nhân Nga, chuẩn bị cho cách mạng xã hội chủ nghĩa",
      "Tổng kết kinh nghiệm thực tiễn cách mạng, bổ sung, hoàn thiện triết học Mác, gắn liền với việc nghiên cứu các vấn đề xây dựng chủ nghĩa xã hội",
      "Tiếp tục bổ sung và phát triển triết học Mác"
    ],
    "a": "C"
  },
  {
    "n": 63,
    "q": "Vai trò của triết học Mác - Lênin trong sự nghiệp cách mạng Việt Nam là:",
    "o": [
      "Triết học Mác - Lênin là thế giới quan khoa học và cách mạng cho con người trong nhận thức và thực tiễn",
      "Triết học Mác - Lênin là phương pháp luận khoa học và cách mạng cho con người trong nhận thức và thực tiễn",
      "Triết học Mác - Lênin là thế giới quan và phương pháp luận cho con người trong nhận thức và thực tiễn",
      "Triết học Mác - Lênin là thế giới quan, phương pháp luận khoa học và cách mạng cho con người trong nhận thức và thực tiễn"
    ],
    "a": "D"
  },
  {
    "n": 64,
    "q": "Để đưa ra một quan niệm thực sự khoa học về vật chất, V. I. Lênin đặc biệt quan tâm đến việc:",
    "o": [
      "Tìm kiếm nội dung để định nghĩa cho phạm trù này và bằng cách đem đối lập với phạm trù ý thức trên phương diện nhận thức luận cơ bản",
      "Tìm kiếm hình thức để định nghĩa cho phạm trù này và bằng cách đem đối lập với phạm trù ý thức trên phương diện bản thể luận cơ bản",
      "Tìm kiếm phương pháp định nghĩa cho phạm trù này (vật chất) và bằng cách đem đối lập với phạm trù ý thức trên phương diện nhận thức luận cơ bản",
      "Tìm kiếm cách thức định nghĩa cho phạm trù này và bằng cách đem đối lập với phạm trù ý thức trên phương diện bản thể luận cơ bản"
    ],
    "a": "C"
  },
  {
    "n": 65,
    "q": "Nội dung chủ yếu của bước ngoặt cách mạng trong triết học do C. Mác và Ph. Ăngghen thực hiện là:",
    "o": [
      "Đã vận dụng và mở rộng quan điểm duy vật biện chứng vào nghiên cứu lịch sử xã hội, sáng tạo ra chủ nghĩa duy vật biện chứng",
      "Đã vận dụng và mở rộng quan điểm duy vật biện chứng vào nghiên cứu lịch sử xã hội, sáng tạo ra phép biện chứng duy vật khoa học",
      "Đã vận dụng và mở rộng quan điểm duy vật vào nghiên cứu lịch sử xã hội, sáng tạo ra thế giới quan duy vật biện chứng",
      "Đã vận dụng và mở rộng quan điểm duy vật biện chứng vào nghiên cứu lịch sử xã hội, sáng tạo ra chủ nghĩa duy vật lịch sử"
    ],
    "a": "D"
  },
  {
    "n": 66,
    "q": "V.I. Lênin đã kế tục trung thành và phát triển sáng tạo triết học Mác trong thời đại mới là:",
    "o": [
      "Thời đại đế quốc chủ nghĩa và quá độ lên chủ nghĩa xã hội",
      "Thời đại chủ nghĩa tư bản độc quyền",
      "Thời đại đế quốc chủ nghĩa",
      "Thời đại quá độ từ chủ nghĩa tư bản lên chủ nghĩa xã hội"
    ],
    "a": "A"
  },
  {
    "n": 67,
    "q": "Triết học Mác ra đời đã chấm dứt tham vọng ở nhiều nhà triết học muốn biến:",
    "o": [
      "Triết học là “duy nhất của lý luận khoa học”",
      "Triết học là “đỉnh cao của tri thức nhân loại”",
      "Triết học là “duy nhất của ý niệm tuyệt đối”",
      "Triết học là “khoa học của mọi khoa học”"
    ],
    "a": "D"
  },
  {
    "n": 68,
    "q": "Những phát minh của khoa học tự nhiên nửa đầu thế kỷ XIX đã cung cấp cơ sở tri thức khoa học để phát triển:",
    "o": [
      "Tư duy siêu hình",
      "Tư duy tự phát",
      "Tư duy duy tâm",
      "Tư duy biện chứng"
    ],
    "a": "D"
  },
  {
    "n": 69,
    "q": "Triết học Mác là:",
    "o": [
      "Một hệ thống mở luôn luôn được bổ sung, phát triển bởi những thành tựu khoa học và thực tiễn.",
      "Một hệ thống mở luôn luôn được bổ sung, phát triển bởi những nhà nghiên cứu lý luận và thực nghiệm",
      "Một hệ thống lý luận đã hoàn chỉnh không được bổ sung, phát triển bởi những thành tựu khoa học và thực tiễn.",
      "Một hệ thống tư duy luôn luôn được bổ sung, phát triển bởi những tri thức khoa học"
    ],
    "a": "A"
  },
  {
    "n": 70,
    "q": "Trong cuộc đấu tranh bảo vệ thành quả của chủ nghĩa xã hội đã đạt được, đưa sự nghiệp xây dựng chủ nghĩa xã hội vượt qua thử thách, tiếp tục tiến lên đòi hỏi:",
    "o": [
      "Chính đảng phải nắm vững lý luận tiên tiến, trước hết là thế giới quan khoa học của nó.",
      "Chính đảng cộng sản nắm vững lý luận chủ nghĩa Mác - Lênin, trước hết là phương pháp luận khoa học của nó.",
      "Các đảng cộng sản càng phải nắm vững lý luận chủ nghĩa Mác - Lênin, trước hết là thế giới quan, phương pháp luận khoa học của nó.",
      "Các đảng cộng sản càng phải nắm vững lý luận chủ nghĩa Mác - Lênin, trước hết là thế giới quan duy vật biện chứng"
    ],
    "a": "C"
  },
  {
    "n": 71,
    "q": "Quan niệm về vật chất của Lơxíp và Đêmôcrít là:",
    "o": [
      "Vật chất là nguyên tử",
      "Vật chất là điện tử",
      "Vật chất là vận động",
      "Vật chất là khối lượng"
    ],
    "a": "A"
  },
  {
    "n": 72,
    "q": "Điền cụm từ thích hợp để hoàn thiện quan điểm sau:“Vật chất là một phạm trù triết học dùng để chỉ ……. được đem lại cho con người trong cảm giác, được cảm giác của chúng ta ……., và tồn tại không lệ thuộc vào cảm giác”.",
    "o": [
      "Thực tại khách quan - chép lại, chụp lại, phản ánh",
      "Các sự vật, hiện tượng khách quan - chép lại, chụp lại, phản ánh",
      "Thực tại khách quan - nhận thức",
      "Thực tại chủ quan - nhận thức"
    ],
    "a": "A"
  },
  {
    "n": 73,
    "q": "Quan điểm của chủ nghĩa duy vật biện chứng về vật chất:",
    "o": [
      "Vật chất là cái mà khi tác động vào các giác quan con người thì đem lại cho con người cảm giác",
      "Vật chất là cái mà khi tác động vào các giác quan con người thì không đem lại cho con người cảm giác",
      "Vật chất là cái không thể tác động vào các giác quan con người để đem lại cho con người cảm giác",
      "Vật chất là cái được sinh ra từ các giác quan con người, do con người tưởng tượng ra"
    ],
    "a": "A"
  },
  {
    "n": 74,
    "q": "Quan niệm nào dưới đây không phải của chủ nghĩa duy vật biện chứng:",
    "o": [
      "Vật chất là thực tại khách quan - cái tồn tại hiện thực bên ngoài ý thức và không lệ thuộc vào ý thức",
      "Vật chất là cái mà khi tác động vào các giác quan con người thì đem lại cho con người cảm giác",
      "Vật chất là cái do phức hợp cảm giác của con người tạo thành",
      "Vật chất là cái mà ý thức chẳng qua chỉ là sự phản ánh của nó"
    ],
    "a": "C"
  },
  {
    "n": 75,
    "q": "Điền cụm từ thích hợp để hoàn thiện quan điểm sau: “Vận động, hiểu theo nghĩa ………., - tức được hiểu là một phương thức tồn tại của vật chất, là một thuộc tính cố hữu của vật chất, - thì bao gồm ……..… và mọi quá trình diễn ra trong vũ trụ, kể từ sự thay đổi vị trí đơn giản cho đến tư duy”.",
    "o": [
      "Đơn giản - tất cả mọi sự thay đổi",
      "Khái quát - tất cả mọi sự biến đổi",
      "Chung nhất - tất cả mọi sự chuyển biến",
      "Chung nhất - tất cả mọi sự thay đổi"
    ],
    "a": "D"
  },
  {
    "n": 76,
    "q": "Quan điểm nào dưới đây không phải của chủ nghĩa duy vật biện chứng?",
    "o": [
      "Vận động của vật chất là tự thân vận động",
      "Vận động của vật chất mang tính phổ biến",
      "Sự tồn tại của vật chất là tồn tại bằng cách vận động",
      "Vận động của vật chất là do có yếu tố tác động từ bên ngoài"
    ],
    "a": "D"
  },
  {
    "n": 77,
    "q": "Ph. Ăngghen đã chia vận động của vật chất thành:",
    "o": [
      "Ba hình thức cơ bản",
      "Bốn hình thức cơ bản",
      "Năm hình thức cơ bản",
      "Sáu hình thức cơ bản"
    ],
    "a": "C"
  },
  {
    "n": 78,
    "q": "Hình thức vận động của vật chất từ trình độ thấp đến trình độ cao là:",
    "o": [
      "Cơ học, vật lý, hóa học, sinh học và xã hội",
      "Vật lý, cơ học, xã hội, hóa học và sinh học",
      "Vật lý, xã hội, cơ học, sinh học và hóa học",
      "Cơ học, sinh học, vật lý, hóa học và xã hội"
    ],
    "a": "A"
  },
  {
    "n": 79,
    "q": "Hình thức vận động có trình độ thấp nhất của vật chất là:",
    "o": [
      "Cơ học",
      "Hóa học",
      "Vật lý",
      "Sinh học"
    ],
    "a": "A"
  },
  {
    "n": 80,
    "q": "Hình thức vận động có trình độ cao nhất của vật chất là:",
    "o": [
      "Sinh học",
      "Xã hội",
      "Vật lý",
      "Hóa học"
    ],
    "a": "B"
  },
  {
    "n": 81,
    "q": "Quan điểm về vận động của chủ nghĩa duy vật biện chứng:",
    "o": [
      "Vận động là tương đối và đứng im cũng là tương đối",
      "Vận động là tương đối còn đứng im là tuyệt đối",
      "Vận động là tuyệt đối còn đứng im là tương đối",
      "Vận động là tuyệt đối và đứng im cũng là tuyệt đối"
    ],
    "a": "C"
  },
  {
    "n": 82,
    "q": "Theo quan điểm của chủ nghĩa duy vật biện chứng:",
    "o": [
      "Không gian và thời gian là khách quan",
      "Không gian là khách quan, thời gian là chủ quan",
      "Không gian là chủ quan, thời gian là khách quan",
      "Không gian và thời gian là chủ quan"
    ],
    "a": "A"
  },
  {
    "n": 83,
    "q": "Quan điểm nào dưới đây là của chủ nghĩa duy vật biện chứng là:",
    "o": [
      "Không gian và thời gian tách rời vật chất vận động",
      "Không gian và thời gian là hình thức tồn tại của vật chất vận động",
      "Không gian và thời gian là do con người tưởng tượng ra",
      "Không gian thời gian của vật chất nói chung là hữu hạn"
    ],
    "a": "B"
  },
  {
    "n": 84,
    "q": "Điền cụm từ thích hợp để hoàn thiện quan điểm sau: Không gian là ………. xét về mặt quảng tính, sự cùng tồn tại, trật tự, kết cấu và sự tác động lẫn nhau.",
    "o": [
      "Khoảng không trống rỗng chứa đầy vật chất bên trong",
      "Cách thức tồn tại của vật chất",
      "Hình thức tồn tại của vật chất",
      "Phương thức tồn tại của vật chất"
    ],
    "a": "C"
  },
  {
    "n": 85,
    "q": "Điền cụm từ thích hợp để hoàn thiện quan điểm sau: Thời gian là ……… của vật chất vận động xét về mặt………….., sự kế tiếp của các quá trình.",
    "o": [
      "Độ dài diễn biến - hình thức tồn tại",
      "Hình thức tồn tại - độ dài diễn biến",
      "Cách thức tồn tại - độ dài diễn biến",
      "Phương thức tồn tại - độ dài diễn biến"
    ],
    "a": "B"
  },
  {
    "n": 86,
    "q": "Theo quan điểm của chủ nghĩa duy vật biện chứng, các hình thức tồn tại của vật chất là:",
    "o": [
      "Vận động, không gian và thời gian",
      "Vận động và đứng im",
      "Không gian và thời gian",
      "Vận động, đứng im, không gian và thời gian"
    ],
    "a": "D",
    "e": "Đáp án theo ngân hàng đề gốc là D (Vận động, đứng im, không gian và thời gian). Lưu ý: một số giáo trình chuẩn chỉ tính 3 hình thức tồn tại là vận động, không gian và thời gian."
  },
  {
    "n": 87,
    "q": "Theo quan điểm của chủ nghĩa duy vật biện chứng, thế giới thống nhất ở:",
    "o": [
      "Tính vật chất",
      "Tính hiện thực",
      "Tính khách quan",
      "Tính toàn diện"
    ],
    "a": "A"
  },
  {
    "n": 88,
    "q": "Ý niệm hay ý niệm tuyệt đối là bản thể sinh ra toàn bộ thế giới hiện thực, là quan điểm của:",
    "o": [
      "Chủ nghĩa duy tâm chủ quan",
      "Chủ nghĩa duy tâm khách quan",
      "Chủ nghĩa duy vật siêu hình",
      "Chủ nghĩa duy vật biện chứng"
    ],
    "a": "B"
  },
  {
    "n": 89,
    "q": "Các hình thức phản ánh sinh học sắp xếp theo trình độ thấp đến trình độ cao là:",
    "o": [
      "Tính kích thích, tính phản xạ, tâm lý động vật, ý thức",
      "Ý thức, tính kích thích, tính phản xạ, tâm lý động vật",
      "Tính phản xạ, tâm lý động vật, ý thức, tính kích thích",
      "Tâm lý động vật, ý thức, tính kích thích, tính phản xạ"
    ],
    "a": "A"
  },
  {
    "n": 90,
    "q": "Trình độ phản ánh mang tính thụ động, chưa có sự định hướng, lựa chọn là đặc trưng của:",
    "o": [
      "Giới tự nhiên vô sinh",
      "Thực vật",
      "Động vật",
      "Con người"
    ],
    "a": "A"
  },
  {
    "n": 91,
    "q": "Phản ánh vật lý, hóa học là trình độ phản ánh đặc trưng của:",
    "o": [
      "Thực vật",
      "Động vật",
      "Giới tự nhiên vô sinh",
      "Con người"
    ],
    "a": "C"
  },
  {
    "n": 92,
    "q": "Quan điểm của chủ nghĩa duy vật biện chứng về nguồn gốc của ý thức là:",
    "o": [
      "Nguồn gốc tự nhiên",
      "Nguồn gốc xã hội",
      "Nguồn gốc tự nhiên và nguồn gốc xã hội",
      "Bản thân con người hiện đại"
    ],
    "a": "C"
  },
  {
    "n": 93,
    "q": "Môi trường để ý thức hình thành, phát triển và khẳng định sức mạnh sáng tạo là:",
    "o": [
      "Sự phát triển của giới tự nhiên tạo ra tiền đề vật chất có năng lực phản ánh",
      "Hoạt động thực tiễn phong phú của loài người",
      "Sự phát triển của sản xuất xã hội",
      "Những phát minh mang tính vạch thời đại"
    ],
    "a": "B"
  },
  {
    "n": 94,
    "q": "Quan điểm của chủ nghĩa duy vật biện chứng, nguồn gốc sâu xa của ý thức là:",
    "o": [
      "Sự phát triển của giới tự nhiên tạo ra tiền đề vật chất có năng lực phản ánh",
      "Hoạt động thực tiễn của loài người",
      "Sự ra đời của ngôn ngữ",
      "Sự phân công lao động trong xã hội có giai cấp"
    ],
    "a": "A"
  },
  {
    "n": 95,
    "q": "Theo quan điểm của chủ nghĩa duy vật biện chứng, ý thức ra đời từ mấy nguồn gốc?",
    "o": [
      "Một nguồn gốc",
      "Hai nguồn gốc",
      "Ba nguồn gốc",
      "Bốn nguồn gốc"
    ],
    "a": "B"
  },
  {
    "n": 96,
    "q": "Quan điểm của chủ nghĩa duy vật biện chứng về vận động là:",
    "o": [
      "Tồn tại vĩnh viễn, không thể tạo ra và không bị tiêu diệt",
      "Tồn tại tạm thời, không thể tạo ra và không thể bị tiêu diệt",
      "Tồn tại vĩnh viễn, có thể tạo ra và không bị tiêu diệt",
      "Tồn tại vĩnh viễn, có thể tạo ra và có thể bị tiêu diệt"
    ],
    "a": "A"
  },
  {
    "n": 97,
    "q": "Nguồn gốc xã hội của ý thức là:",
    "o": [
      "Lao động",
      "Ngôn ngữ",
      "Lao động và ngôn ngữ",
      "Tác động của thế giới khách quan"
    ],
    "a": "C"
  },
  {
    "n": 98,
    "q": "Ngôn ngữ là:",
    "o": [
      "Hệ thống tín hiệu vật chất mang nội dung ý thức",
      "Là hiện thực gián tiếp của ý thức",
      "Phương thức tồn tại của ý thức",
      "Nguồn gốc tự nhiên hình thành ý thức"
    ],
    "a": "A"
  },
  {
    "n": 99,
    "q": "Nguồn gốc tự nhiên có vai trò như thế nào với ý thức?",
    "o": [
      "Điều kiện cần để ý thức hình thành, tồn tại và phát triển",
      "Điều kiện đủ để ý thức hình thành, tồn tại và phát triển",
      "Điều kiện cần và đủ để ý thức hình thành, tồn tại và phát triển",
      "Điều kiện cần và đủ để ý thức, xã hội loài người tồn tại"
    ],
    "a": "A"
  },
  {
    "n": 100,
    "q": "Nguồn gốc xã hội có vai trò như thế nào với ý thức?",
    "o": [
      "Điều kiện cần để ý thức hình thành, tồn tại và phát triển",
      "Điều kiện đủ để ý thức hình thành, tồn tại và phát triển",
      "Điều kiện cần và đủ để ý thức hình thành, tồn tại và phát triển",
      "Điều kiện đủ để ý thức và xã hội loài người phát triển"
    ],
    "a": "B"
  },
  {
    "n": 101,
    "q": "Điền cụm từ thích hợp để hoàn thiện quan điểm sau: Bản chất của ý thức là …….... của thế giới khách quan, là quá trình phản ánh tích cực, sáng tạo ……... của óc người.",
    "o": [
      "Hình ảnh chủ quan - hiện thực khách quan",
      "Hiện thực khách quan - hình ảnh chủ quan",
      "Hình ảnh - hiện thực khách quan",
      "Hiện thực - hình ảnh chủ quan"
    ],
    "a": "A"
  },
  {
    "n": 102,
    "q": "Theo quan điểm của chủ nghĩa duy vật biện chứng, sự tác động của ý thức đối với vật chất phải thông qua:",
    "o": [
      "Lao động của con người",
      "Ngôn ngữ (tiếng nói và chữ viết)",
      "Hoạt động thực nghiệm",
      "Hoạt động thực tiễn của con người"
    ],
    "a": "D"
  },
  {
    "n": 103,
    "q": "Quan điểm của chủ nghĩa duy vật biện chứng về bản chất của ý thức là:",
    "o": [
      "Phản ánh",
      "Sáng tạo",
      "Phản ánh và sáng tạo",
      "Sao chép"
    ],
    "a": "C"
  },
  {
    "n": 104,
    "q": "Sự phản ánh của ý thức là quá trình thống nhất của ba mặt theo trình tự nào:",
    "o": [
      "Một là, trao đổi thông tin giữa chủ thể và đối tượng. Hai là, mô hình hóa đối tượng trong tư duy dưới dạng hình ảnh tinh thần. Ba là, chuyển hóa mô hình từ tư duy ra hiện thực khách quan",
      "Một là, mô hình hóa đối tượng trong tư duy dưới dạng hình ảnh tinh thần. Hai là, chuyển hóa mô hình từ tư duy ra hiện thực khách quan. Ba là, trao đổi thông tin giữa chủ thể và đối tượng",
      "Một là, chuyển hóa mô hình từ tư duy ra hiện thực khách quan. Hai là, trao đổi thông tin giữa chủ thể và đối tượng. Ba là, mô hình hóa đối tượng trong tư duy dưới dạng hình ảnh tinh thần",
      "Một là, trao đổi thông tin giữa chủ thể và đối tượng. Hai là, chuyển hóa mô hình từ tư duy ra hiện thực khách quan. Ba là, mô hình hóa đối tượng trong tư duy dưới dạng hình ảnh tinh thần"
    ],
    "a": "A"
  },
  {
    "n": 105,
    "q": "Thuộc tính đặc trưng bản chất nhất của ý thức là:",
    "o": [
      "Sáng tạo",
      "Phản ánh",
      "Sao chép",
      "Phản ánh và sáng tạo"
    ],
    "a": "A"
  },
  {
    "n": 106,
    "q": "Quan điểm của chủ nghĩa duy vật biện chứng về các lớp cấu trúc của ý thức là:",
    "o": [
      "Nhận thức, tình cảm, ý chí",
      "Lý tính, tình cảm, ý chí",
      "Niềm, tình cảm, ý chí",
      "Tri thức, tình cảm, ý chí, niềm tin"
    ],
    "a": "D"
  },
  {
    "n": 107,
    "q": "Nội dung và phương thức tồn tại cơ bản của ý thức là:",
    "o": [
      "Tri thức",
      "Tình cảm",
      "Ý chí",
      "Niềm tin"
    ],
    "a": "A"
  },
  {
    "n": 108,
    "q": "Quan điểm của chủ nghĩa duy vật biện chứng về hình thái đặc biệt của sự phản ánh tồn tại là:",
    "o": [
      "Tri thức",
      "Tình cảm",
      "Ý chí",
      "Niềm tin"
    ],
    "a": "B"
  },
  {
    "n": 109,
    "q": "Ý chí là gì?",
    "o": [
      "Sự hiểu biết sâu sắc của con người về sự vật",
      "Thái độ của con người đối với đối tượng phản ánh",
      "Những cố gắng, nỗ lực, khả năng huy động mọi tiềm năng trong mỗi con người vào hoạt động để có thể vượt qua mọi trở ngại, đạt mục đích đề ra",
      "Thái độ và năng lực của con người để đạt được mục tiêu đề ra"
    ],
    "a": "C"
  },
  {
    "n": 110,
    "q": "Quan điểm của chủ nghĩa duy tâm, phản động:",
    "o": [
      "Tự ý thức là con người tự ý thức về bản thân mình như một thực thể hoạt động có cảm giác, đang tư duy",
      "Tự ý thức là tự ý thức của các nhóm xã hội khác nhau (như một tập thể, một giai cấp, một dân tộc, thậm chí cả xã hội) về địa vị của họ trong hệ thống quan hệ sản xuất, về lợi ích và lý tưởng của mình",
      "Tự ý thức là một thực thể độc lập, tự nó, sẵn có trong cá nhân, là sự tự hướng về bản thân mình, khẳng định cái tôi, tách rời khỏi những quan hệ xã hội, trở thành cái tôi thuần túy, trừu tượng trống rỗng",
      "Tự ý thức là cách thức con người tư duy về chính bản thân mình đối với thế giới xung quanh."
    ],
    "a": "C"
  },
  {
    "n": 111,
    "q": "Có mấy loại hình biện chứng?",
    "o": [
      "Một",
      "Hai",
      "Ba",
      "Bốn"
    ],
    "a": "B"
  },
  {
    "n": 112,
    "q": "Nội dung của phép biện chứng duy vật gồm:",
    "o": [
      "Hai nguyên lý cơ bản",
      "Sáu cặp phạm trù cơ bản",
      "Ba quy luật cơ bản",
      "Hai nguyên lý cơ bản, sáu cặp phạm trù cơ bản và ba quy luật cơ bản."
    ],
    "a": "D"
  },
  {
    "n": 113,
    "q": "Mối liên hệ là một phạm trù triết học dùng để chỉ các mối ràng buộc tương hỗ, …… lẫn nhau giữa các yếu tố, bộ phận trong một đối tượng hoặc giữa các đối tượng với nhau.",
    "o": [
      "Quy định và ảnh hưởng",
      "Quyết định và ảnh hưởng",
      "Gắn bó và ảnh hưởng",
      "Quy định và chi phối"
    ],
    "a": "A"
  },
  {
    "n": 114,
    "q": "Chủ nghĩa duy tâm khách quan cho rằng, nền tảng của mối liên hệ giữa các đối tượng là:",
    "o": [
      "Cảm giác",
      "Ý niệm tuyệt đối",
      "Tính thống nhất vật chất của thế giới",
      "Biểu tượng"
    ],
    "a": "B"
  },
  {
    "n": 115,
    "q": "Chủ nghĩa duy tâm chủ quan đưa ra nền tảng của mối liên hệ giữa các đối tượng là:",
    "o": [
      "Cảm giác",
      "Ý niệm tuyệt đối",
      "Tính thống nhất vật chất của thế giới",
      "Niềm tin"
    ],
    "a": "A"
  },
  {
    "n": 116,
    "q": "Quan điểm của phép biện chứng duy vật về tính chất của mối liên hệ phổ biến là:",
    "o": [
      "Tính khách quan, tính phổ biến, tính đa dạng, phong phú",
      "Tính khách quan, tính đặc thù, tính đa dạng, phong phú",
      "Tính khách quan, tính phổ biến, tính kế thừa",
      "Tính khách quan, tính phổ biến, tính lặp lại"
    ],
    "a": "A"
  },
  {
    "n": 117,
    "q": "Quan điểm toàn diện đối lập với:",
    "o": [
      "Chủ nghĩa chiết trung",
      "Thuật ngụy biện",
      "Quan điểm phiến diện",
      "Quan điểm lịch sử - cụ thể"
    ],
    "a": "C"
  },
  {
    "n": 118,
    "q": "Phát triển là quá trình …… từ thấp đến cao, từ kém hoàn thiện đến hoàn thiện hơn, từ chất cũ đến chất mới ở trình độ cao hơn",
    "o": [
      "Vận động",
      "Thay đổi",
      "Đổi mới",
      "Vươn lên"
    ],
    "a": "A"
  },
  {
    "n": 119,
    "q": "Theo quan điểm của chủ nghĩa Mác - Lênin:",
    "o": [
      "Sự phát triển chỉ diễn ra trong lĩnh vực tự nhiên",
      "Sự phát triển chỉ diễn ra trong lĩnh vực xã hội",
      "Sự phát triển chỉ diễn ra trong tư duy",
      "Sự phát triển diễn ra trong mọi lĩnh vực tự nhiên, xã hội và tư duy"
    ],
    "a": "D"
  },
  {
    "n": 120,
    "q": "Phạm trù triết học là hình thức hoạt động trí óc phổ biến của con người, là những mô hình tư tưởng phản ánh những ……… ở tất cả các đối tượng hiện thực.",
    "o": [
      "Thuộc tính và mối liên hệ vốn có",
      "Bản chất và mối liên hệ vốn có",
      "Đặc điểm và mối liên hệ vốn có",
      "Thuộc tính và mối liên hệ"
    ],
    "a": "A"
  },
  {
    "n": 121,
    "q": "Có mấy cặp phạm trù cơ bản của phép biện chứng duy vật?",
    "o": [
      "Hai cặp phạm trù",
      "Ba cặp phạm trù",
      "Năm cặp phạm trù",
      "Sáu cặp phạm trù"
    ],
    "a": "D"
  },
  {
    "n": 122,
    "q": "Quan điểm của chủ nghĩa Mác - Lênin về cái riêng:",
    "o": [
      "Phạm trù triết học dùng để chỉ một sự vật, hiện tượng nhất định",
      "Phạm trù triết học dùng để chỉ mọi sự vật, hiện tượng trong thế giới khách quan",
      "Phạm trù triết học dùng để chỉ những mặt, những thuộc tính chỉ vốn có ở một sự vật, một hiện tượng nhất định",
      "Phạm trù triết học dùng để chỉ những mặt, những thuộc tính không những có ở một sự vật, một hiện tượng nào đó mà còn lặp lại trong nhiều sự vật, hiện tượng khác"
    ],
    "a": "A"
  },
  {
    "n": 123,
    "q": "Quan điểm của chủ nghĩa Mác - Lênin, cái chung là:",
    "o": [
      "Phạm trù triết học dùng để chỉ một sự vật, hiện tượng nhất định",
      "Phạm trù triết học dùng để chỉ mọi sự vật, hiện tượng trong thế giới khách quan",
      "Phạm trù triết học dùng để chỉ những mặt, những thuộc tính chỉ vốn có ở một sự vật, một hiện tượng nhất định",
      "Phạm trù triết học dùng để chỉ những mặt, những thuộc tính không những có ở một sự vật, hiện tượng nào đó mà còn lặp lại trong nhiều sự vật, hiện tượng khác"
    ],
    "a": "D"
  },
  {
    "n": 124,
    "q": "Quan điểm của chủ nghĩa Mác - Lênin, cái đơn nhất là:",
    "o": [
      "Phạm trù triết học dùng để chỉ một sự vật, hiện tượng nhất định",
      "Phạm trù triết học dùng để chỉ mọi sự vật, hiện tượng trong thế giới khách quan",
      "Phạm trù triết học dùng để chỉ những mặt, những thuộc tính chỉ vốn có ở một sự vật, hiện tượng nhất định nào đó mà không lặp lại ở sự vật, hiện tượng nào khác",
      "Phạm trù triết học dùng để chỉ những mặt, những thuộc tính không những có ở một sự vật, hiện tượng nào đó mà còn lặp lại trong nhiều sự vật, hiện tượng khác"
    ],
    "a": "C"
  },
  {
    "n": 125,
    "q": "Quan niệm của các nhà triết học duy thực:",
    "o": [
      "Cái chung tồn tại độc lập không phụ thuộc vào cái riêng; còn cái riêng hoặc hoàn toàn không có, hoặc tồn tại phụ thuộc vào cái chung; là cái thứ yếu, tạm thời do cái chung sinh ra",
      "Cái chung không tồn tại thực trong hiện thực khách quan, chỉ có sự vật đơn lẻ, cái riêng mới tồn tại thực",
      "Cái riêng, cái chung, cái đơn nhất đều tồn tại thực; cái riêng tồn tại độc lập; cái chung và cái đơn nhất đều chỉ tồn tại trong cái riêng, như là các mặt của cái riêng",
      "Cái chung và cái đơn nhất có thể chuyển hóa cho nhau"
    ],
    "a": "A"
  },
  {
    "n": 126,
    "q": "Quan niệm của các nhà triết học duy danh:",
    "o": [
      "Cái chung tồn tại độc lập không phụ thuộc vào cái riêng; còn cái riêng hoặc hoàn toàn không có, hoặc tồn tại phụ thuộc vào cái chung; là cái thứ yếu, tạm thời do cái chung sinh ra",
      "Cái chung không tồn tại thực trong hiện thực khách quan, chỉ có sự vật đơn lẻ, cái riêng mới tồn tại thực",
      "Cái riêng, cái chung, cái đơn nhất đều tồn tại thực; cái riêng tồn tại độc lập; cái chung và cái đơn nhất đều chỉ tồn tại trong cái riêng, như là các mặt của cái riêng",
      "Không có cái chung và cái riêng nào tồn tại thực, đó chẳng qua chỉ là những sự vật đơn lẻ tồn tại"
    ],
    "a": "B"
  },
  {
    "n": 127,
    "q": "Nguyên nhân là phạm trù triết học dùng để chỉ …….… giữa các mặt trong một sự vật, hiện tượng hoặc giữa các sự vật, hiện tượng với nhau gây nên những biến đổi nhất định.",
    "o": [
      "Sự mâu thuẫn",
      "Sự tương tác lẫn nhau",
      "Sự chuyển hóa",
      "Sự thống nhất"
    ],
    "a": "B"
  },
  {
    "n": 128,
    "q": "Kết quả là phạm trù triết học dùng để chỉ ……… xuất hiện do sự tương tác giữa các yếu tố mang tính nguyên nhân gây nên.",
    "o": [
      "Những biến đổi",
      "Những thay đổi",
      "Những cái mới",
      "Những sự vật, hiện tượng"
    ],
    "a": "A"
  },
  {
    "n": 129,
    "q": "Quan điểm của chủ nghĩa duy vật biện chứng:",
    "o": [
      "Mối liên hệ nhân quả có tính khách quan, phổ biến và kế thừa",
      "Mối liên hệ nhân quả có tính đa dạng, phong phú, phổ biến và tất yếu",
      "Mối liên hệ nhân quả có tính khách quan, phổ biến và tất yếu",
      "Mối liên hệ nhân quả có tính khách quan, kế thừa và tất yếu"
    ],
    "a": "C"
  },
  {
    "n": 130,
    "q": "Tất nhiên là phạm trù triết học dùng để chỉ …….…, do nguyên nhân cơ bản bên trong sự vật, hiện tượng quy định và trong ……….. phải xảy ra đúng như thế chứ không thể khác.",
    "o": [
      "Mối liên hệ bản chất - điều kiện nhất định",
      "Mối liên hệ khách quan - mọi điều kiện",
      "Mối liên hệ chủ yếu - điều kiện nhất định",
      "Mối liên hệ bên trong - mọi điều kiện"
    ],
    "a": "A"
  },
  {
    "n": 131,
    "q": "Ngẫu nhiên là phạm trù triết học dùng để chỉ mối liên hệ …….… nên có thểxuất hiện, có thể không xuất hiện; có thể xuất hiện thế này hoặc có thể xuất hiện thế khác”.",
    "o": [
      "Không bản chất, do nguyên nhân, hoàn cảnh bên trong quy định",
      "Không bản chất, do nguyên nhân, hoàn cảnh bên ngoài quy định",
      "Bản chất, do nguyên nhân, hoàn cảnh bên ngoài quy định",
      "Bản chất, do nguyên nhân, hoàn cảnh bên trong quy định"
    ],
    "a": "B"
  },
  {
    "n": 132,
    "q": "Nội dung là phạm trù triết học dùng để chỉ tổng thể tất cả ………… tạo nên sự vật, hiện tượng.",
    "o": [
      "Các mặt, yếu tố",
      "Các mối quan hệ",
      "Các đặc điểm, thuộc tính",
      "Các tính chất"
    ],
    "a": "A"
  },
  {
    "n": 133,
    "q": "Hình thức là phạm trù triết học dùng để chỉ ………. của sự vật, hiện tượng ấy; là hệ thống các mối liên hệ tương đối bền vững giữa các yếu tố cấu thành nội dung của sự vật, hiện tượng và không chỉ là cái biểu hiện ra bên ngoài, mà còn là cái thể hiện cấu trúc bên trong của sự vật hiện tượng.",
    "o": [
      "Đặc điểm, thuộc tính",
      "Phương thức tồn tại, biểu hiện và phát triển",
      "Màu sắc, hình dạng",
      "Các mặt, yếu tố"
    ],
    "a": "B"
  },
  {
    "n": 134,
    "q": "Bản chất là phạm trù triết học dùng để chỉ tổng thể các mối liên hệ ………, quy định sự vận động, phát triển của đối tượng và thể hiện mình thông qua các hiện tượng tương ứng của đối tượng.",
    "o": [
      "Chủ quan, tất nhiên, tương đối ổn định bên trong",
      "Khách quan, tất nhiên, tương đối ổn định bên trong",
      "Khách quan, tất nhiên, tương đối ổn định bên ngoài",
      "Khách quan, ngẫu nhiên, tương đối ổn định bên trong"
    ],
    "a": "B"
  },
  {
    "n": 135,
    "q": "Hiện tượng là phạm trù triết học dùng để chỉ những biểu hiện của các mặt, …………; là mặt dễ biến đổi hơn và là hình thức thể hiện của bản chất đối tượng.",
    "o": [
      "Mối liên hệ tất nhiên tương đối ổn định ở bên ngoài",
      "Mối liên hệ tất nhiên tương đối ổn định ở bên trong",
      "Mối liên hệ ngẫu nhiên tương đối ổn định ở bên trong",
      "Mối liên hệ ngẫu nhiên tương đối ổn định ở bên ngoài"
    ],
    "a": "A"
  },
  {
    "n": 136,
    "q": "Quy luật là mối liên hệ ………, bền vững, tất yếu giữa các đối tượng và nhất định tác động khi có điều kiện phù hợp.",
    "o": [
      "Phổ biến, chủ quan, bản chất",
      "Phổ biến, khách quan, bản chất",
      "Phổ biến, khách quan, bên ngoài",
      "Trực tiếp, khách quan, bản chất"
    ],
    "a": "B"
  },
  {
    "n": 137,
    "q": "Căn cứ vào mức độ phổ biến có thể chia tất cả các quy luật thành các nhóm:",
    "o": [
      "Quy luật riêng, quy luật chung, quy luật phổ biến",
      "Quy luật tự nhiên, quy luật xã hội, quy luật tư duy",
      "Quy luật phổ biến, quy luật tự nhiên, quy luật xã hội, quy luật tư duy",
      "Quy luật đặc thù, quy luật riêng, quy luật chung"
    ],
    "a": "A"
  },
  {
    "n": 138,
    "q": "Căn cứ vào lĩnh vực tác động có thể chia các quy luật thành các nhóm:",
    "o": [
      "Quy luật riêng, quy luật chung, quy luật phổ biến",
      "Quy luật tự nhiên, quy luật xã hội, quy luật tư duy",
      "Quy luật phổ biến, quy luật tự nhiên, quy luật xã hội, quy luật tư duy",
      "Quy luật phổ biến, quy luật chung, quy luật riêng"
    ],
    "a": "B"
  },
  {
    "n": 139,
    "q": "Quy luật chuyển hóa từ những sự thay đổi về lượng dẫn đến sự thay đổi về chất và ngược lại, chỉ ra:",
    "o": [
      "Cách thức chung nhất của sự vận động và phát triển của sự vật, hiện tượng",
      "Nguyên nhân, động lực của sự vận động, phát triển của sự vật, hiện tượng",
      "Khuynh hướng vận động, phát triển của sự vật hiện tượng",
      "Nguồn gốc sự vận động và phát triển của sự vật"
    ],
    "a": "A"
  },
  {
    "n": 140,
    "q": "Chất là khái niệm dùng để chỉ tính quy định khách quan vốn có của sự vật, hiện tượng; ………… làm cho sự vật, hiện tượng là nó chứ không phải là sự vật, hiện tượng khác.",
    "o": [
      "Là sự thống nhất của các thuộc tính, yếu tố tạo nên sự vật, hiện tượng",
      "Là sự thống nhất hữu cơ của các mối liên hệ, yếu tố tạo nên sự vật, hiện tượng",
      "Là sự thống nhất hữu cơ của các thuộc tính, yếu tố tạo nên sự vật, hiện tượng",
      "Là sự thống nhất của các thuộc tính, các mặt tạo nên sự vật, hiện tượng"
    ],
    "a": "C"
  },
  {
    "n": 141,
    "q": "Lượng là khái niệm dùng để chỉ tính quy định vốn có của sự vật, hiện tượng về mặt ..…, các yếu tố biểu hiện ở số lượng các thuộc tính, ở tổng số các bộ phận, ở đại lượng, ở tốc độ và nhịp điệu vận động và phát triển, …… của sự vật, hiện tượng.",
    "o": [
      "Phạm vi - cách thức phát triển",
      "Quy mô - cách thức phát triển",
      "Quy mô - trình độ phát triển",
      "Phạm vi - trình độ phát triển"
    ],
    "a": "C"
  },
  {
    "n": 142,
    "q": "Độ là khái niệm dùng để chỉ mối liên hệ thống nhất và quy định lẫn nhau giữa chất và lượng; là giới hạn tồn tại của sự vật, hiện tượng mà trong đó …………; sự vật, hiện tượng vẫn là nó, chưa chuyển hóa thành sự vật, hiện tượng khác.",
    "o": [
      "Sự thay đổi về chất chưa dẫn tới thay đổi về lượng",
      "Sự thay đổi về lượng chưa dẫn tới thay đổi căn bản về chất",
      "Sự thay đổi về lượng đã dẫn tới thay đổi về chất",
      "Sự thay đổi về chất đã dẫn tới thay đổi về lượng"
    ],
    "a": "B"
  },
  {
    "n": 143,
    "q": "Theo quan điểm của chủ nghĩa duy vật biện chứng:",
    "o": [
      "Chất là mặt tương đối ổn định, lượng là mặt dễ biến đổi hơn",
      "Lượng là mặt tương đối ổn định, chất là mặt dễ biến đổi hơn",
      "Chất và lượng là những mặt tương đối ổn định",
      "Chất và lượng là những mặt thường xuyên biến đổi"
    ],
    "a": "A"
  },
  {
    "n": 144,
    "q": "Mọi sự vật, hiện tượng đều là sự thống nhất của hai mặt đối lập chất và lượng, những sự thay đổi …… về lượng vượt quá giới hạn của độ sẽ dẫn đến sự thay đổi……….. về chất thông qua bước nhảy, chất mới ra đời tiếp tục tác động trở lại duy trì sự thay đổi của lượng.",
    "o": [
      "Căn bản - dần dần",
      "Dần dần - căn bản",
      "Liên tục - đột biến",
      "Đột biến - liên tục"
    ],
    "a": "B"
  },
  {
    "n": 145,
    "q": "Quy luật thống nhất và đấu tranh của các mặt đối lập làm rõ:",
    "o": [
      "Cách thức chung nhất của sự vận động và phát triển của sự vật, hiện tượng",
      "Nguyên nhân hay nguồn gốc, động lực của sự vận động, phát triển của sự vật, hiện tượng",
      "Khuynh hướng vận động, phát triển của sự vật hiện tượng",
      "Con đường vận động, phát triển của sự vật"
    ],
    "a": "B"
  },
  {
    "n": 146,
    "q": "Quy luật được coi là hạt nhân của phép biện chứng duy vật là:",
    "o": [
      "Quy luật chuyển hóa từ những thay đổi về lượng dẫn đến những thay đổi về chất và ngược lại",
      "Quy luật thống nhất và đấu tranh của các mặt đối lập",
      "Quy luật phủ định của phủ định",
      "Quy luật tự nhiên và xã hội"
    ],
    "a": "B"
  },
  {
    "n": 147,
    "q": "Mâu thuẫn biện chứng là khái niệm dùng để chỉ sự liên hệ, tác động theo cách ……………; vừa đòi hỏi, vừa loại trừ, vừa chuyển hóa lẫn nhau giữa các mặt đối lập.",
    "o": [
      "Vừa thống nhất, vừa đấu tranh",
      "Vừa đồng nhất, vừa khác biệt",
      "Vừa tuần tự, vừa nhảy vọt",
      "Vừa trực tiếp, vừa gián tiếp"
    ],
    "a": "A"
  },
  {
    "n": 148,
    "q": "Đấu tranh giữa các mặt đối lập là khái niệm dùng để chỉ sự tác động qua lại theo hướng …………… lẫn nhau giữa các mặt đối lập.",
    "o": [
      "Bài trừ, phủ định",
      "Liên kết",
      "Hợp tác",
      "Cạnh tranh"
    ],
    "a": "A"
  },
  {
    "n": 149,
    "q": "Theo quan điểm của chủ nghĩa duy vật biện chứng, sự đấu tranh giữa các mặt đối lập có tính:",
    "o": [
      "Tương đối",
      "Tuyệt đối",
      "Tương đồng",
      "Cân bằng"
    ],
    "a": "B"
  },
  {
    "n": 150,
    "q": "Mâu thuẫn nổi lên hàng đầu ở mỗi giai đoạn phát triển của sự vật, hiện tượng và có tác dụng quy định đối với các mâu thuẫn khác trong cùng giai đoạn đó là:",
    "o": [
      "Mâu thuẫn không cơ bản",
      "Mâu thuẫn chủ yếu",
      "Mâu thuẫn đối kháng",
      "Mâu thuẫn bên trong"
    ],
    "a": "B"
  },
  {
    "n": 151,
    "q": "Mâu thuẫn có vai trò quyết định trực tiếp quá trình vận động và phát triển của sự vật, hiện tượng là:",
    "o": [
      "Mâu thuẫn thứ yếu",
      "Mâu thuẫn cơ bản",
      "Mâu thuẫn bên trong",
      "Mâu thuẫn đối kháng"
    ],
    "a": "C"
  },
  {
    "n": 152,
    "q": "Căn cứ vào tính chất mối quan hệ lợi ích giữa các giai cấp, các lực lượng xã hội ở mỗi giai đoạn lịch sử nhất định, có thể phân chia mâu thuẫn thành:",
    "o": [
      "Mâu thuẫn chủ yếu và mâu thuẫn thứ yếu",
      "Mâu thuẫn cơ bản và mâu thuẫn không cơ bản",
      "Mâu thuẫn bên trong và mâu thuẫn bên ngoài",
      "Mâu thuẫn đối kháng và mâu thuẫn không đối kháng"
    ],
    "a": "D"
  },
  {
    "n": 153,
    "q": "Phủ định biện chứng có tính chất:",
    "o": [
      "Khách quan; kế thừa; phổ biến; đa dạng, phong phú",
      "Khách quan, toàn diện, phát triển, lịch sử - cụ thể",
      "Khách quan; kế thừa; đặc thù; vượt trước",
      "Khách quan; toàn diện; kế thừa; ngẫu nhiên"
    ],
    "a": "A"
  },
  {
    "n": 154,
    "q": "Tính phổ biến của phủ định biện chứng thể hiện là:",
    "o": [
      "Phủ định biện chứng diễn ra trong lĩnh vực tự nhiên",
      "Phủ định biện chứng diễn ra trong mọi lĩnh vực tự nhiên, xã hội và tư duy",
      "Phủ định biện chứng diễn ra trong lĩnh vực xã hội",
      "Phủ định biện chứng diễn ra trong lĩnh vực tư duy"
    ],
    "a": "B"
  },
  {
    "n": 155,
    "q": "Lý luận nhận thức là một bộ phận của triết học nghiên cứu …….. của nhận thức, các giai đoạn của nhận thức, con đường để đạt tới chân lý, tiêu chuẩn của chân lý.",
    "o": [
      "Quy luật",
      "Bản chất",
      "Mối quan hệ",
      "Hình thức"
    ],
    "a": "B"
  },
  {
    "n": 156,
    "q": "Lý luận nhận thức trả lời câu hỏi:",
    "o": [
      "Bản chất của thế giới của thế giới là gì?",
      "Vật chất có trước, quyết định ý thức hay ý thức có trước, quyết định vật chất?",
      "Con người có nhận thức được thế giới hay không?",
      "Triết học là gì?"
    ],
    "a": "C"
  },
  {
    "n": 157,
    "q": "Nhận thức chính là quá trình tự ý thức (tự nhận thức) của tinh thần thế giới, là quan điểm của:",
    "o": [
      "Chủ nghĩa hoài nghi",
      "Chủ nghĩa duy tâm chủ quan",
      "Chủ nghĩa duy vật biện chứng",
      "Chủ nghĩa duy tâm khách quan (Hêghen)"
    ],
    "a": "D"
  },
  {
    "n": 158,
    "q": "Con người không thể nhận thức được bản chất của thế giới, chỉ có thể nhận thức được các hiện tượng bên ngoài của sự vật, là quan điểm của:",
    "o": [
      "Thuyết hoài nghi",
      "Chủ nghĩa duy tâm khách quan",
      "Thuyết không thể biết",
      "Chủ nghĩa duy vật biện chứng"
    ],
    "a": "C"
  },
  {
    "n": 159,
    "q": "V.I.Lênin đã chỉ rõ:",
    "o": [
      "Chỉ có những cái mà con người chưa biết chứ không có cái gì không thể biết",
      "Có những cái con người có thể biết và có những cái con người không thể biết",
      "Con người đã biết mọi thứ về thế giới",
      "Con người chưa biết gì về thế giới"
    ],
    "a": "A"
  },
  {
    "n": 160,
    "q": "Thực tiễn là toàn bộ những hoạt động vật chất - cảm tính, có tính ……. của con người nhằm cải tạo tự nhiên và xã hội phục vụ nhân loại tiến bộ.",
    "o": [
      "Phổ biến",
      "Giai cấp",
      "Lịch sử - xã hội",
      "Toàn diện"
    ],
    "a": "C"
  },
  {
    "n": 161,
    "q": "Những hình thức cơ bản của hoạt động thực tiễn là:",
    "o": [
      "Hoạt động sản xuất vật chất; hoạt động kinh tế - xã hội và hoạt động thực nghiệm khoa học",
      "Hoạt động chính trị - xã hội và hoạt động thực nghiệm khoa học",
      "Hoạt động sản xuất vật chất và hoạt động chính trị - xã hội",
      "Hoạt động sản xuất vật chất; hoạt động chính trị - xã hội và hoạt động thực nghiệm khoa học"
    ],
    "a": "D"
  },
  {
    "n": 162,
    "q": "Tiêu chuẩn khách quan duy nhất để kiểm tra chân lý là:",
    "o": [
      "Tri thức",
      "Thực tiễn",
      "Sự tán thành của số đông",
      "Lợi ích"
    ],
    "a": "B"
  },
  {
    "n": 163,
    "q": "V. I. Lênin đã khái quát con đường biện chứng của quá trình nhận thức:“Từ trực quan sinh động đến tư duy trừu tượng, và từ tư duy trừu tượng đến ………… - đó là con đường biện chứng của sự nhận thức chân lý, của sự nhận thức thực tại khách quan”.",
    "o": [
      "Thực tiễn",
      "Trực quan sinh động",
      "Tư duy cụ thể",
      "Tư duy khái quát"
    ],
    "a": "A"
  },
  {
    "n": 164,
    "q": "Theo quan điểm của chủ nghĩa duy vật biện chứng, quá trình nhận thức bao gồm:",
    "o": [
      "Một giai đoạn nhận thức",
      "Hai giai đoạn nhận thức",
      "Ba giai đoạn nhận thức",
      "Bốn giai đoạn nhận thức"
    ],
    "a": "B"
  },
  {
    "n": 165,
    "q": "Giai đoạn nhận thức cảm tính bao gồm các hình thức:",
    "o": [
      "Cảm giác, tri giác, suy lý (suy luận)",
      "Cảm giác, tri giác, biểu tượng",
      "Cảm giác, tri giác, khái niệm",
      "Cảm giác, biểu tượng, phán đoán"
    ],
    "a": "B",
    "e": "Theo giáo trình Triết học Mác - Lênin, nhận thức cảm tính (trực quan sinh động) gồm 3 hình thức: Cảm giác, tri giác và biểu tượng (Suy lý thuộc giai đoạn nhận thức lý tính)."
  },
  {
    "n": 166,
    "q": "Hình thức đầu tiên, đơn giản nhất của giai đoạn nhận thức cảm tính là:",
    "o": [
      "Cảm giác",
      "Khái niệm",
      "Tri giác",
      "Biểu tượng"
    ],
    "a": "A"
  },
  {
    "n": 167,
    "q": "Hình thức cao nhất của giai đoạn nhận thức cảm tính là:",
    "o": [
      "Suy lý (suy luận)",
      "Biểu tượng",
      "Cảm giác",
      "Khái niệm"
    ],
    "a": "B"
  },
  {
    "n": 168,
    "q": "Trực quan sinh động là giai đoạn:",
    "o": [
      "Nhận thức cảm tính",
      "Nhận thức lý tính",
      "Tư duy trừu tượng",
      "Giai đoạn cao của nhận thức"
    ],
    "a": "A"
  },
  {
    "n": 169,
    "q": "Tư duy trừu tượng là giai đoạn:",
    "o": [
      "Nhận thức cảm tính",
      "Nhận thức lý tính",
      "Trực quan sinh động",
      "Giai đoạn đầu tiên của quá trình nhận thức"
    ],
    "a": "B"
  },
  {
    "n": 170,
    "q": "Giai đoạn nhận thức lý tính bao gồm các hình thức:",
    "o": [
      "Cảm giác, tri giác, biểu tượng",
      "Biểu tượng, khái niệm, phán đoán",
      "Khái niệm, phán đoán, suy lý (suy luận)",
      "Tri giác, biểu tượng, phán đoán"
    ],
    "a": "C"
  },
  {
    "n": 171,
    "q": "Chân lý có tính chất:",
    "o": [
      "Tính khách quan, toàn diện và lịch sử - cụ thể",
      "Tính khách quan, tính tương đối và tính tuyệt đối, tính cụ thể",
      "Tính khách quan, tính phát triển và tính thực tiễn",
      "Tính khách quan, tính tương đối và tính tuyệt đối, tính trừu tượng"
    ],
    "a": "B"
  },
  {
    "n": 172,
    "q": "Quan niệm của các nhà triết học duy vật thời kỳ cận đại về vật chất:",
    "o": [
      "Đồng nhất vật chất với khối lượng; xem vật chất, vận động, không gian thời gian như những thực thể khác nhau, không có mối liên hệ nội tại với nhau",
      "Phủ nhận sự tồn tại khách quan của vật chất",
      "Đồng nhất vật chất với nguyên tử",
      "Đồng nhất vật chất với một nhóm vật thể"
    ],
    "a": "A"
  },
  {
    "n": 173,
    "q": "Quan điểm của chủ nghĩa duy vật biện chứng:",
    "o": [
      "Vật chất là thực tại chủ quan - cái tồn tại hiện thực bên ngoài ý thức và không lệ thuộc vào ý thức",
      "Vật chất là thực tại khách quan - cái tồn tại hiện thực bên ngoài ý thức và luôn luôn lệ thuộc vào ý thức",
      "Vật chất là thực tại khách quan - cái tồn tại hiện thực bên ngoài ý thức và không lệ thuộc vào ý thức",
      "Vật chất là thực tại chủ quan - cái tồn tại hiện thực bên ngoài ý thức và luôn luôn lệ thuộc vào ý thức"
    ],
    "a": "C"
  },
  {
    "n": 174,
    "q": "Theo quan điểm của chủ nghĩa duy vật biện chứng, đặc tính của vật chất là:",
    "o": [
      "Tồn tại với tư cách là thực tại chủ quan",
      "Tồn tại lệ thuộc vào cảm giác",
      "Tồn tại với tư cách là thực tại khách quan",
      "Tồn tại trừu tượng"
    ],
    "a": "C"
  },
  {
    "n": 175,
    "q": "Quan điểm nào dưới đây không phải của chủ nghĩa duy vật biện chứng:",
    "o": [
      "Về nguyên tắc, con người không thể nhận thức được thế giới vật chất",
      "Về nguyên tắc, con người có thể nhận thức được thế giới vật chất",
      "Về nguyên tắc, trong thế giới vật chất không có gì là không thể biết",
      "Về nguyên tắc, trong thế giới vật chất chỉ có những cái đã biết và những cái chưa biết"
    ],
    "a": "A"
  },
  {
    "n": 176,
    "q": "Quan điểm của chủ nghĩa duy vật biện chứng:",
    "o": [
      "Vận động là kết quả do “cái hích của Thượng đế” tạo ra",
      "Vận động là một phương thức tồn tại của vật chất, là một thuộc tính cố hữu của vật chất, bao gồm mọi sự biến đổi nói chung từ giản đơn cho đến tư duy",
      "Vận động chỉ là sự thay đổi vị trí của các sự vật, hiện tượng trong không gian và thời gian",
      "Vận động là do sự tác động của những lực cân bằng nhau"
    ],
    "a": "B"
  },
  {
    "n": 177,
    "q": "Chủ nghĩa duy vật biện chứng cho rằng:",
    "o": [
      "Không gian và thời gian của một sự vật, hiện tượng cụ thể là có tận cùng và hữu hạn",
      "Không gian và thời gian của một sự vật, hiện tượng cụ thể là vô cùng, vô tận, không có giới hạn",
      "Không gian của một sự vật, hiện tượng cụ thể là vô cùng, vô tận; thời gian của một sự vật, hiện tượng cụ thể là hữu hạn",
      "Không gian của một sự vật, hiện tượng cụ thể là hữu hạn; thời gian của một sự vật, hiện tượng cụ thể là vô cùng, vô tận"
    ],
    "a": "A"
  },
  {
    "n": 178,
    "q": "Quan điểm của chủ nghĩa duy vật biện chứng, bản chất của thế giới là:",
    "o": [
      "Vật chất",
      "Tinh thần",
      "Tồn tại",
      "Ý thức"
    ],
    "a": "A"
  },
  {
    "n": 179,
    "q": "Quan điểm nào dưới đây không phải của chủ nghĩa duy vật biện chứng?",
    "o": [
      "Chỉ có một thế giới duy nhất và thống nhất là thế giới vật chất",
      "Có hai thế giới là thế giới vật chất và thế giới tinh thần",
      "Thế giới vật chất tồn tại khách quan, có trước và độc lập với ý thức của con người, được ý thức con người phản ánh",
      "Mọi bộ phận của thế giới có mối quan hệ vật chất thống nhất với nhau"
    ],
    "a": "B"
  },
  {
    "n": 180,
    "q": "Quan điểm nào dưới đây không phải của chủ nghĩa duy vật biện chứng?",
    "o": [
      "Thế giới vật chất không do ai sinh ra và cũng không tự mất đi, tồn tại vĩnh viễn, vô hạn và vô tận",
      "Trong thế giới, các sự vật, hiện tượng luôn luôn vận động, biến đổi không ngừng và chuyển hóa lẫn nhau",
      "Trong thế giới, các sự vật, hiện tượng là nguồn gốc, nguyên nhân và kết quả của nhau, về thực chất, đều là những quá trình vật chất",
      "Trong thế giới, các sự vật, hiện tượng tồn tại biệt lập, tách rời, không có mối liên hệ nhân - quả với nhau, về thực chất, đều là những quá trình vật chất"
    ],
    "a": "D"
  },
  {
    "n": 181,
    "q": "Quan điểm nào dưới đây không phải của chủ nghĩa duy vật biện chứng:",
    "o": [
      "Con người không thể bằng ý thức của mình sản sinh ra được các đối tượng vật chất",
      "Con người bằng ý thức của mình sản sinh ra được các đối tượng vật chất",
      "Con người chỉ có thể cải biến được thế giới vật chất trên cơ sở nắm vững những thuộc tính khách quan vốn có của các dạng vật chất và những quy luật vận động của thế giới vật chất",
      "Vật chất không tự nhiên sinh ra và không mất đi, mà luôn chuyển hóa từ dạng này sang dạng khác"
    ],
    "a": "B"
  },
  {
    "n": 182,
    "q": "Các nhà triết học duy tâm cho rằng:",
    "o": [
      "Ý thức là một dạng vật chất đặc biệt, do vật chất sản sinh ra",
      "Ý thức là thuộc tính phổ biến của mọi dạng vật chất",
      "Ý thức là nguyên thể đầu tiên, tồn tại vĩnh viễn, là nguyên nhân sinh thành, chi phối sự tồn tại, biến đổi của toàn bộ thế giới vật chất",
      "Ý thức là thuộc tính của một dạng vật chất sống có tổ chức cao nhất là bộ óc con người"
    ],
    "a": "C"
  },
  {
    "n": 183,
    "q": "Chủ nghĩa duy vật biện chứng cho rằng:",
    "o": [
      "Ý thức là một dạng vật chất đặc biệt, do vật chất sản sinh ra",
      "Ý thức là thuộc tính phổ biến của mọi dạng vật chất",
      "Ý thức là nguyên thể đầu tiên, tồn tại vĩnh viễn, là nguyên nhân sinh thành, chi phối sự tồn tại, biến đổi của toàn bộ thế giới vật chất",
      "Ý thức là thuộc tính của một dạng vật chất sống có tổ chức cao nhất là bộ óc con người"
    ],
    "a": "D"
  },
  {
    "n": 184,
    "q": "Quan điểm nào dưới đây không phải của chủ nghĩa duy vật biện chứng?",
    "o": [
      "Bộ óc người là khí quan vật chất của ý thức",
      "Ý thức là chức năng của bộ óc người hoạt động bình thường",
      "Ý thức là trình độ phản ánh cao nhất của thế giới vật chất",
      "Ý thức chỉ là một dạng vật chất đặc biệt"
    ],
    "a": "D"
  },
  {
    "n": 185,
    "q": "Quan điểm nào dưới đây không phải của chủ nghĩa duy vật biện chứng?",
    "o": [
      "Ý thức là hình thức phản ánh đặc trưng chỉ có ở con người và động vật bậc cao.",
      "Ý thức là hình thức phản ánh đặc trưng chỉ có ở con người",
      "Ý thức là hình thức phản ánh cao nhất của thế giới vật chất",
      "Ý thức là sự phản ánh sáng tạo thế giới hiện thực bởi bộ óc con người"
    ],
    "a": "A"
  },
  {
    "n": 186,
    "q": "Sự kích thích chủ yếu làm chuyển biến dần bộ óc của loài vượn người thành bộ óc con người và tâm lý động vật thành ý thức con người, là:",
    "o": [
      "Lao động",
      "Ngôn ngữ",
      "Lao động và ngôn ngữ",
      "Thế giới khách quan"
    ],
    "a": "C"
  },
  {
    "n": 187,
    "q": "Theo quan điểm của chủ nghĩa duy vật biện chứng, muốn hiểu đúng bản chất của ý thức cần:",
    "o": [
      "Xem xét nó trong mối quan hệ qua lại với vật chất, mà chủ yếu là đời sống hiện thực có tính thực tiễn của con người",
      "Coi ý thức cũng chỉ là một dạng vật chất",
      "Coi ý thức chỉ là sự phản ánh giản đơn, thụ động thế giới vật chất, tách rời thực tiễn xã hội rất phong phú, sinh động",
      "Coi ý thức là một thực thể tồn tại độc lập, thực tại duy nhất và là nguồn gốc sinh ra thế giới vật chất"
    ],
    "a": "A"
  },
  {
    "n": 188,
    "q": "Theo quan điểm của chủ nghĩa duy vật biện chứng:",
    "o": [
      "Thế giới khách quan là nguyên bản, là tính thứ nhất. Còn ý thức chỉ là bản sao, là “hình ảnh” về thế giới đó, là tính thứ hai",
      "Ý niệm tuyệt đối là nguyên bản, là tính thứ nhất. Còn thế giới khách quan chỉ là bản sao, là “hình ảnh” về vật chất, là tính thứ hai",
      "Ý thức là nguyên bản, là tính thứ nhất. Còn Thế giới khách quan chỉ là bản sao, là “hình ảnh” của ý thức, là tính thứ hai",
      "Thế giới chủ quan là nguyên bản, là tính thứ nhất. Còn ý thức chỉ là bản sao, là “hình ảnh” về thế giới đó, là tính thứ hai"
    ],
    "a": "A"
  },
  {
    "n": 189,
    "q": "Chủ nghĩa duy vật biện chứng cho rằng:",
    "o": [
      "Ý thức là tồn tại duy nhất, tuyệt đối, là tính thứ nhất từ đó sinh ra tất cả; còn thế giới vật chất chỉ là bản sao, biểu hiện khác của ý thức tinh thần, là tính thức hai, do ý thức tinh thần sinh ra",
      "Vật chất và ý thức có mối quan hệ biện chứng, trong đó vật chất quyết định ý thức, còn ý thức tác động tích cực trở lại vật chất",
      "Vật chất sinh ra ý thức, quyết định ý thức, ý thức lệ thuộc hoàn toàn vào vật chất",
      "Vật chất và ý thức tồn tại tách rời, không có mối liên hệ tác động qua lại lẫn nhau"
    ],
    "a": "B"
  },
  {
    "n": 190,
    "q": "Vai trò của vật chất đối với ý thức được thể hiện:",
    "o": [
      "Vật chất quyết định nguồn gốc; nội dung, bản chất và sự vận động, phát triển của ý thức",
      "Vật chất quyết định nội dung, bản chất và sự phát triển của ý thức",
      "Vật chất quyết định nội dung, bản chất và sự vận động, phát triển của ý thức",
      "Vật chất quyết định hình thành của ý thức"
    ],
    "a": "A"
  },
  {
    "n": 191,
    "q": "Chủ nghĩa duy vật biện chứng cho rằng:",
    "o": [
      "Ý thức do vật chất sinh ra, ý thức lệ thuộc hoàn toàn vào vật chất",
      "Ý thức là một hiện tượng tinh thần, hoàn toàn không có mối quan hệ gì với vật chất",
      "Ý thức một khi ra đời thì có tính độc lập tương đối, tác động trở lại thế giới vật chất",
      "Ý thức có trước, ý thức sinh ra và quyết định vật chất"
    ],
    "a": "C"
  },
  {
    "n": 192,
    "q": "Theo quan niệm của phép biện chứng duy vật:",
    "o": [
      "Các sự vật, hiện tượng của thế giới tồn tại trong mối liên hệ qua lại với nhau, quy định lẫn nhau, thâm nhập, chuyển hóa lẫn nhau, không tách biệt nhau",
      "Các sự vật, hiện tượng của thế giới tồn tại tách rời nhau, cái này bên cạnh cái kia",
      "Các sự vật, hiện tượng tồn tại cô lập, tách rời, không có sự liên hệ chuyển hóa lẫn nhau; hoặc nếu có thì đó chỉ là mối liên hệ có tính ngẫu nhiên, bên ngoài",
      "Các sự vật, hiện tượng của thế giới không có mối liên hệ tất yếu với nhau"
    ],
    "a": "A"
  },
  {
    "n": 193,
    "q": "Theo quan niệm của phép biện chứng duy vật, mối liên hệ phổ biến là:",
    "o": [
      "Mối liên hệ tồn tại trong giới tự nhiên",
      "Mối liên hệ tồn tại trong tư duy",
      "Mối liên hệ tồn tại trong xã hội loài người",
      "Mối liên hệ tồn tại trong cả tự nhiên, xã hội loài người và tư duy"
    ],
    "a": "D"
  },
  {
    "n": 194,
    "q": "Phép biện chứng duy vật cho rằng:",
    "o": [
      "Sự vật, hiện tượng có nhiều mối liên hệ; việc phân loại các mối liên hệ chỉ mang tính tương đối",
      "Sự vật, hiện tượng có nhiều mối liên hệ; việc phân loại các mối liên hệ mang tính tuyệt đối",
      "Sự vật, hiện tượng có nhiều mối liên hệ; việc phân loại các mối liên hệ phụ thuộc vào ý muốn chủ quan của con người",
      "Sự vật, hiện tượng có nhiều mối liên hệ; việc phân loại các mối liên hệ mang tính đa dạng"
    ],
    "a": "A"
  },
  {
    "n": 195,
    "q": "Theo quan điểm của phép biện chứng duy vật, phát triển là:",
    "o": [
      "Mọi vận động của vật chất",
      "Vận động theo khuynh hướng đi lên",
      "Vận động trong thăng bằng, trong sự ổn định tương đối",
      "Vận động theo khuynh hướng đi xuống"
    ],
    "a": "B"
  },
  {
    "n": 196,
    "q": "Chủ nghĩa Mác - Lênin cho rằng:",
    "o": [
      "Nguồn gốc của sự phát triển nằm trong chính bản thân sự vật, hiện tượng",
      "Nguồn gốc của sự phát triển là do sự tác động từ bên ngoài sự vật, hiện tượng",
      "Nguồn gốc của sự phát triển là do ý muốn chủ quan của con người",
      "Nguồn gốc của sự phát triển là do nguyên nhân khách quan"
    ],
    "a": "A"
  },
  {
    "n": 197,
    "q": "Chủ nghĩa duy vật biện chứng cho rằng:",
    "o": [
      "Cái đơn nhất và cái chung là những mặt của cái riêng, tồn tại trong cái riêng, gắn bó hữu cơ với nhau, trong những điều kiện xác định chuyển hóa cho nhau",
      "Cái đơn nhất và cái chung là những mặt của cái riêng, tồn tại trong cái riêng, chúng hoàn toàn độc lập với nhau và không có khả năng chuyển hóa cho nhau",
      "Cái chung là cái toàn bộ, có tính hệ thống; cái đơn nhất chỉ là cái bộ phận nằm trong cái chung và là một phần của cái chung",
      "Chỉ có cái chung trong điều kiện xác định có thể chuyển hóa thành cái đơn nhất; cái đơn nhất không thể chuyển hóa thành cái chung"
    ],
    "a": "A"
  },
  {
    "n": 198,
    "q": "Chủ nghĩa duy vật biện chứng cho rằng:",
    "o": [
      "Cái riêng là cái toàn bộ, cái chung chỉ là bộ phận",
      "Cái riêng là cái bộ phận, cái chung là cái toàn bộ",
      "Cả cái chung và cái riêng đều là bộ phận",
      "Cả cái chung và cái riêng đều là cái toàn bộ"
    ],
    "a": "A"
  },
  {
    "n": 199,
    "q": "Chủ nghĩa duy vật biện chứng cho rằng:",
    "o": [
      "Cái chung và cái đơn nhất là cái toàn bộ",
      "Cái chung và cái đơn nhất là bộ phận",
      "Cái chung là cái toàn bộ và cái đơn nhất là bộ phận",
      "Cái chung là bộ phận và cái đơn nhất là cái toàn bộ"
    ],
    "a": "B"
  },
  {
    "n": 200,
    "q": "Theo quan điểm của chủ nghĩa duy vật biện chứng:",
    "o": [
      "Một nguyên nhân chỉ sinh ra một kết quả",
      "Một kết quả chỉ do một nguyên nhân sinh ra",
      "Một kết quả do nhiều nguyên nhân sinh ra, các nguyên nhân có vai trò như nhau trong việc sinh ra kết quả",
      "Một kết quả do nhiều nguyên nhân sinh ra, các nguyên nhân có vai trò khác nhau trong việc sinh ra kết quả"
    ],
    "a": "D"
  },
  {
    "n": 201,
    "q": "Theo quan điểm của chủ nghĩa duy vật biện chứng, nguyên nhân giữ vai trò quyết định đến việc sinh ra kết quả là:",
    "o": [
      "Nguyên nhân chủ yếu, nguyên nhân bên trong",
      "Nguyên nhân chủ yếu, nguyên nhân bên ngoài",
      "Nguyên nhân thứ yếu, nguyên nhân bên ngoài",
      "Nguyên nhân thứ yếu, nguyên nhân bên trong"
    ],
    "a": "A"
  },
  {
    "n": 202,
    "q": "Theo quan điểm của chủ nghĩa duy vật biện chứng:",
    "o": [
      "Mọi sự vật, hiện tượng đều có tất nhiên và ngẫu nhiên, ranh giới giữa tất nhiên và ngẫu nhiên chỉ có tính tương đối",
      "Mọi sự vật, hiện tượng đều có tất nhiên và ngẫu nhiên, ranh giới giữa tất nhiên và ngẫu nhiên có tính tuyệt đối",
      "Tất nhiên và ngẫu nhiên có vai trò như nhau trong quá trình vận động, phát triển của sự vật, hiện tượng",
      "Chỉ tất nhiên mới có vai trò trong sự vận động, phát triển của sự vật, ngẫu nhiên không có vai trò gì trong sự vận động, phát triển ấy"
    ],
    "a": "A"
  },
  {
    "n": 203,
    "q": "Theo quan điểm của chủ nghĩa duy vật biện chứng:",
    "o": [
      "Trong sự vận động, phát triển của sự vật, tất nhiên và ngẫu nhiên không thể chuyển hóa cho nhau",
      "Trong những điều kiện nhất định của sự vận động, phát triển của sự vật, tất nhiên và ngẫu nhiên có thể chuyển hóa cho nhau",
      "Chỉ có tất nhiên chuyển hóa thành ngẫu nhiên trong quá trình vận động, phát triển của sự vật, hiện tượng mà không có chiều ngược lại",
      "Chỉ có ngẫu nhiên chuyển hóa thành tất nhiên trong quá trình vận động, phát triển của sự vật, hiện tượng mà không có chiều ngược lại"
    ],
    "a": "B"
  },
  {
    "n": 204,
    "q": "Theo quan điểm của chủ nghĩa duy vật biện chứng:",
    "o": [
      "Hình thức là cái biểu hiện ra bên ngoài sự vật, hiện tượng",
      "Hình thức là cái biểu hiện cấu trúc bên trong sự vật, hiện tượng",
      "Hình thức không chỉ là cái biểu hiện ra bên ngoài, mà còn là cái biểu hiện cấu trúc bên trong của sự vật, hiện tượng",
      "Hình thức của sự vật, hiện tượng là yếu tố bất biến, không có sự thay đổi, phát triển"
    ],
    "a": "C"
  },
  {
    "n": 205,
    "q": "Theo quan điểm của chủ nghĩa duy vật biện chứng:",
    "o": [
      "Nội dung và hình thức của sự vật, hiện tượng tồn tại thống nhất chặt chẽ trong mối liên hệ phụ thuộc lẫn nhau, trong đó nội dung giữ vai trò quyết định hình thức",
      "Nội dung và hình thức của sự vật, hiện tượng tồn tại thống nhất chặt chẽ, trong đó hình thức giữ vai trò quyết định nội dung",
      "Nội dung và hình thức của sự vật, hiện tượng tồn tại độc lập không có sự liên hệ, phụ thuộc lẫn nhau",
      "Nội dung và hình thức của sự vật, hiện tượng tồn tại thống nhất chặt chẽ trong mối liên hệ phụ thuộc lẫn nhau, sự tác động qua lại của chúng là như nhau"
    ],
    "a": "A"
  },
  {
    "n": 206,
    "q": "Theo quan điểm của chủ nghĩa duy vật biện chứng:",
    "o": [
      "Bản chất và hiện tượng tồn tại khách quan trong mối liên hệ hữu cơ. Về cơ bản, bản chất và hiện tượng có xu hướng phù hợp với nhau",
      "Bản chất và hiện tượng tồn tại khách quan trong mối liên hệ hữu cơ. Bản chất và hiện tượng hoàn toàn đồng nhất với nhau",
      "Bản chất tồn tại khách quan, hiện tượng tồn tại mang tính chủ quan, giữa chúng không có mối liên hệ hữu cơ với nhau",
      "Bản chất và hiện tượng tồn tại khách quan. Về cơ bản bản chất và hiện tượng có xu hướng đối lập nhau"
    ],
    "a": "A"
  },
  {
    "n": 207,
    "q": "Theo quan điểm của chủ nghĩa duy vật biện chứng:",
    "o": [
      "Bản chất và hiện tượng tồn tại biệt lập, tách rời, giữa chúng không có mối liên hệ qua lại",
      "Bản chất tồn tại thông qua hiện tượng còn hiện tượng phải là sự thể hiện của bản chất",
      "Hiện tượng là “sự sao chép lại” bản chất",
      "Hiện tượng luôn luôn xuyên tạc bản chất"
    ],
    "a": "B"
  },
  {
    "n": 208,
    "q": "Quan điểm nào dưới đây không phải là của chủ nghĩa duy vật biện chứng?",
    "o": [
      "Bản chất và hiện tượng luôn phù hợp với nhau trong mọi điều kiện",
      "Trong những điều kiện nhất định, hiện tượng biểu hiện bản chất dưới hình thức bị cải biến, xuyên tạc bản chất",
      "Hiện tượng có thể phong phú hay nghèo nàn hơn bản chất",
      "Bản chất luôn là cái tương đối ổn định, ít biến đổi hơn, còn hiện tượng “động” hơn, thường xuyên biến đổi"
    ],
    "a": "A"
  },
  {
    "n": 209,
    "q": "Theo quan điểm của chủ nghĩa duy vật biện chứng:",
    "o": [
      "Hiện thực bao hàm trong mình nhiều khả năng, tất cả các khả năng đó đều được hiện thực hóa",
      "Hiện thực bao hàm trong mình nhiều khả năng, nhưng không phải tất cả các khả năng đó đều được hiện thực hóa",
      "Hiện thực bao hàm trong mình chỉ một khả năng, khả năng đó được hiện thực hóa",
      "Hiện thực bao hàm trong mình chỉ một khả năng, khả năng đó tất yếu được hiện thực hóa"
    ],
    "a": "B"
  },
  {
    "n": 210,
    "q": "Theo quan điểm của chủ nghĩa duy vật biện chứng:",
    "o": [
      "Mỗi sự vật, hiện tượng chỉ có một chất duy nhất",
      "Mỗi sự vật không chỉ có một chất mà có thể có nhiều chất",
      "Chất trong mỗi sự vật, hiện tượng ổn định tuyệt đối",
      "Chất nằm ngoài sự vật, hiện tượng"
    ],
    "a": "B"
  },
  {
    "n": 211,
    "q": "Theo quan điểm của chủ nghĩa duy vật biện chứng:",
    "o": [
      "Điểm nút là điểm bất kỳ trong sự thay đổi về lượng của sự vật, hiện tượng",
      "Điểm nút là điểm mà ở đó chất và lượng của sự vật có sự thống nhất với nhau",
      "Điểm nút là điểm giới hạn mà tại đó sự thay đổi về lượng đạt tới chỗ phá vỡ độ cũ, làm cho chất của sự vật thay đổi, chuyển thành chất mới, thời điểm mà tại đó bắt đầu xảy ra bước nhảy",
      "Điểm nút thể hiện sự thay đổi về chất của sự vật"
    ],
    "a": "C"
  },
  {
    "n": 212,
    "q": "Theo quan điểm của chủ nghĩa duy vật biện chứng:",
    "o": [
      "Bước nhảy kết thúc một giai đoạn biến đổi về lượng, là sự gián đoạn trong quá trình vận động liên tục của sự vật, hiện tượng",
      "Bước nhảy là điểm giới hạn mà tại đó sự thay đổi về lượng đạt tới chỗ phá vỡ độ cũ, làm cho chất của sự vật, hiện tượng thay đổi, chuyển thành chất mới",
      "Bước nhảy là giới hạn cuối cùng của sự phát triển về lượng của sự vật, hiện tượng",
      "Bước nhảy kết thúc sự phát triển của sự vật, hiện tượng"
    ],
    "a": "A"
  },
  {
    "n": 213,
    "q": "Theo quan điểm của chủ nghĩa duy vật biện chứng:",
    "o": [
      "Chất và lượng của sự vật, hiện tượng có mối quan hệ thống nhất tuyệt đối",
      "Sự thay đổi về lượng dẫn đến sự thay đổi về chất và không có chiều ngược lại",
      "Sự thay đổi về chất dẫn đến sự thay đổi về lượng và không có chiều ngược lại",
      "Lượng và chất của sự vật, hiện tượng có quan hệ biện chứng; những thay đổi về lượng dẫn đến những thay đổi về chất và ngược lại"
    ],
    "a": "D"
  },
  {
    "n": 214,
    "q": "Theo quan điểm của chủ nghĩa duy vật biện chứng, bước nhảy toàn bộ là:",
    "o": [
      "Bước nhảy làm cho tất cả các mặt, các bộ phận, các yếu tố,… của sự vật, hiện tượng thay đổi",
      "Bước nhảy làm chất của sự vật, hiện tượng biến đổi mau chóng ở tất cả các bộ phận",
      "Bước nhảy chỉ làm thay đổi một số mặt, một số yếu tố, một số bộ phận, … của sự vật, hiện tượng",
      "Là bước nhảy diễn ra trong khoảng thời gian lâu dài"
    ],
    "a": "A"
  },
  {
    "n": 215,
    "q": "Theo quan điểm của chủ nghĩa duy vật biện chứng, bước nhảy cục bộ là:",
    "o": [
      "Bước nhảy làm cho tất cả các mặt, các bộ phận, các yếu tố, … của sự vật, hiện tượng thay đổi",
      "Bước nhảy làm chất của sự vật, hiện tượng biến đổi mau chóng ở tất cả các bộ phận",
      "Bước nhảy chỉ làm thay đổi một số mặt, một số yếu tố, một số bộ phận, … của sự vật, hiện tượng",
      "Là bước nhảy diễn ra trong khoảng thời gian lâu dài"
    ],
    "a": "C"
  },
  {
    "n": 216,
    "q": "Theo quan điểm của chủ nghĩa duy vật biện chứng, trong mỗi mâu thuẫn, các mặt đối lập:",
    "o": [
      "Vừa ổn định, vừa phát triển",
      "Vừa thống nhất với nhau, vừa đấu tranh với nhau",
      "Chỉ có sự thống nhất với nhau, không có sự đấu tranh với nhau",
      "Chỉ có sự đấu tranh với nhau, không có sự thống nhất với nhau"
    ],
    "a": "B"
  },
  {
    "n": 217,
    "q": "Mâu thuẫn tác động trong suốt quá trình tồn tại của sự vật, hiện tượng; quy định bản chất, sự phát triển của chúng từ khi hình thành đến lúc tiêu vong là:",
    "o": [
      "Mâu thuẫn cơ bản",
      "Mâu thuẫn bên trong",
      "Mâu thuẫn chủ yếu",
      "Mâu thuẫn bên ngoài"
    ],
    "a": "A"
  },
  {
    "n": 218,
    "q": "Căn cứ vào vai trò của mâu thuẫn đối với sự tồn tại và phát triển của sự vật, hiện tượng trong mỗi giai đoạn nhất định; có thể phân chia mâu thuẫn thành:",
    "o": [
      "Mâu thuẫn chủ yếu và mâu thuẫn thứ yếu",
      "Mâu thuẫn cơ bản và mâu thuẫn không cơ bản",
      "Mâu thuẫn bên trong và mâu thuẫn bên ngoài",
      "Mâu thuẫn đối kháng và mâu thuẫn không đối kháng"
    ],
    "a": "A"
  },
  {
    "n": 219,
    "q": "Theo quan điểm của chủ nghĩa duy vật biện chứng, phủ định biện chứng có tính khách quan vì:",
    "o": [
      "Sự vật, hiện tượng tự phủ định mình; nguyên nhân của sự phủ định nằm bên ngoài sự vật, hiện tượng",
      "Sự vật, hiện tượng tự phủ định mình; nguyên nhân của sự phủ định nằm trong chính bản thân sự vật, hiện tượng",
      "Nguyên nhân của sự phủ định là do điều kiện tự nhiên tác động lên sự vật, hiện tượng",
      "Nguyên nhân của sự phủ định là do tác động của con người lên sự vật hiện tượng"
    ],
    "a": "B"
  },
  {
    "n": 220,
    "q": "Theo quan điểm của chủ nghĩa duy vật biện chứng:",
    "o": [
      "Sự phát triển của sự vật, hiện tượng diễn ra theo đường vòng tròn khép kín",
      "Sự phát triển của sự vật, hiện tượng diễn ra theo đường thẳng từ thấp đến cao",
      "Sự phát triển của sự vật, hiện tượng diễn ra theo đường xoáy ốc",
      "Sự phát triển của sự vật, hiện tượng diễn ra theo đường thẳng nằm ngang"
    ],
    "a": "C"
  },
  {
    "n": 221,
    "q": "Để hoàn thành một chu kỳ phát triển, sự vật, hiện tượng trải qua:",
    "o": [
      "Một lần phủ định",
      "Hai lần phủ định",
      "Nhiều hơn hai lần phủ định",
      "Số lần phủ định tùy thuộc vào sự vật, hiện tượng cụ thể, nhưng ít nhất phải trải qua hai lần phủ định liên tiếp - (phủ định của phủ định)"
    ],
    "a": "D"
  },
  {
    "n": 222,
    "q": "Theo quan điểm của chủ nghĩa duy vật biện chứng, thông qua phủ định của phủ định:",
    "o": [
      "Sự vật mới ra đời lặp lại sự vật cũ",
      "Sự vật mới ra đời khác hoàn toàn sự vật cũ",
      "Sự vật mới ra đời dường như lặp lại sự vật cũ nhưng trên cơ sở cao hơn",
      "Sự vật mới ra đời theo ý muốn chủ quan của con người"
    ],
    "a": "C"
  },
  {
    "n": 223,
    "q": "Theo quan điểm của chủ nghĩa duy vật biện chứng, đối tượng của nhận thức là:",
    "o": [
      "Ý thức",
      "Con người",
      "Thế giới khách quan",
      "Hiện thực"
    ],
    "a": "C"
  },
  {
    "n": 224,
    "q": "Theo quan điểm của chủ nghĩa duy vật biện chứng:",
    "o": [
      "Bản chất của nhận thức là sự sao chép y nguyên hình ảnh của thế giới khách quan vào bộ óc con người",
      "Bản chất của nhận thức là quá trình phản ánh hiện thực khách quan một cách tích cực, chủ động, sáng tạo bởi con người trên cơ sở thực tiễn mang tính lịch sử cụ thể",
      "Bản chất của nhận thức là sự phản ánh thế giới vật chất vào bộ óc con người",
      "Bản chất của nhận thức là sự phản ánh trạng thái chủ quan của con người"
    ],
    "a": "B"
  },
  {
    "n": 225,
    "q": "Theo quan điểm của chủ nghĩa duy vật biện chứng, nhận thức sự vật, hiện tượng một cách gián tiếp dựa trên các hình thức tư duy trừu tượng như khái niệm, phán đoán, suy luận để khái quát tính bản chất, quy luật, tính tất yếu của các sự vật, hiện tượng, là:",
    "o": [
      "Nhận thức kinh nghiệm",
      "Nhận thức lý luận",
      "Nhận thức thông thường",
      "Nhận thức khoa học"
    ],
    "a": "B"
  },
  {
    "n": 226,
    "q": "Theo quan điểm của chủ nghĩa duy vật biện chứng, nhận thức dựa trên sự quan sát trực tiếp các sự vật, hiện tượng hay các thí nghiệm, thực nghiệm khoa học, là:",
    "o": [
      "Nhận thức kinh nghiệm",
      "Nhận thức lý luận",
      "Nhận thức thông thường",
      "Nhận thức khoa học"
    ],
    "a": "A"
  },
  {
    "n": 227,
    "q": "Theo quan điểm của chủ nghĩa duy vật biện chứng, nhận thức được hình thành một cách tự phát, trực tiếp trong hoạt động hàng ngày của con người, là:",
    "o": [
      "Nhận thức kinh nghiệm",
      "Nhận thức lý luận",
      "Nhận thức thông thường",
      "Nhận thức khoa học"
    ],
    "a": "C"
  },
  {
    "n": 228,
    "q": "Theo quan điểm của chủ nghĩa duy vật biện chứng, nhận thức được hình thành một cách chủ động, tự giác của chủ thể nhằm phản ánh những mối liên hệ bản chất, tất nhiên mang tính quy luật của đối tượng nghiên cứu, là:",
    "o": [
      "Nhận thức kinh nghiệm",
      "Nhận thức lý luận",
      "Nhận thức thông thường",
      "Nhận thức khoa học"
    ],
    "a": "D"
  },
  {
    "n": 229,
    "q": "Theo quan điểm của chủ nghĩa duy vật biện chứng:",
    "o": [
      "Nhận thức là quá trình tác động biện chứng giữa chủ thể và khách thể thông qua hoạt động nhận thức của con người",
      "Nhận thức là quá trình tác động biện chứng giữa chủ thể và khách thể thông qua hoạt động thực tiễn của con người",
      "Nhận thức là quá trình tác động biện chứng giữa con người và thế giới khách quan thông qua hoạt động thực tiễn của con người",
      "Nhận thức là quá trình tác động biện chứng giữa con người và thế giới khách quan thông qua hoạt động nhận thức của con người"
    ],
    "a": "B"
  },
  {
    "n": 230,
    "q": "Theo quan điểm của chủ nghĩa duy vật biện chứng:",
    "o": [
      "Thực tiễn là toàn bộ hoạt động của con người",
      "Thực tiễn là hoạt động nhận thức, hoạt động của ý thức, hoạt động của tinh thần nói chung",
      "Thực tiễn là những hoạt động vật chất - cảm tính của con người",
      "Thực tiễn là hoạt động sáng tạo ra vũ trụ của thượng đế"
    ],
    "a": "C"
  },
  {
    "n": 231,
    "q": "Theo quan điểm của chủ nghĩa duy vật biện chứng, thực tiễn là tiêu chuẩn của chân lý:",
    "o": [
      "Có tính chất tương đối",
      "Có tính chất tuyệt đối",
      "Vừa có tính chất tuyệt đối, vừa có tính chất tương đối",
      "Có tính chất toàn diện"
    ],
    "a": "C"
  },
  {
    "n": 232,
    "q": "Theo quan điểm của chủ nghĩa duy vật biện chứng, quá trình nhận thức bao gồm:",
    "o": [
      "Nhận thức cảm tính và nhận thức lý tính",
      "Nhận thức cảm giác và nhận thức lý tính",
      "Nhận thức cụ thể và nhận thức trừu tượng",
      "Nhận thức trực tiếp và nhận thức gián tiếp"
    ],
    "a": "A"
  },
  {
    "n": 233,
    "q": "Hình thức cơ bản của tư duy trừu tượng, phản ánh khái quát, gián tiếp một hoặc một số thuộc tính chung có tính bản chất nào đó của một nhóm sự vật, hiện tượng được biểu thị bằng một từ hay một cụm từ là:",
    "o": [
      "Biểu tượng",
      "Phán đoán",
      "Khái niệm",
      "Suy lý (suy luận)"
    ],
    "a": "C"
  },
  {
    "n": 234,
    "q": "Theo quan điểm của chủ nghĩa duy vật biện chứng, một vòng khâu của quá trình nhận thức:",
    "o": [
      "Được bắt đầu từ trực quan sinh động đến tư duy trừu tượng và từ tư duy trừu tượng đến thực tiễn",
      "Được bắt đầu từ thực tiễn đến trực quan sinh động và tư duy trừu tượng",
      "Được bắt đầu từ tư duy trừu tượng, đến trực quan sinh động và thực tiễn",
      "Được bắt đầu từ trực quan sinh động đến thực tiễn và tư duy trừu tượng"
    ],
    "a": "A"
  },
  {
    "n": 235,
    "q": "Theo quan điểm của chủ nghĩa duy vật biện chứng:",
    "o": [
      "Chân lý là tri thức phù hợp với hiện thực khách quan và được thực tiễn kiểm nghiệm",
      "Chân lý là tri thức phù hợp với thực tiễn và được thực tiễn kiểm nghiệm",
      "Chân lý là tri thức phù hợp với nhận thức và được thực tiễn kiểm nghiệm",
      "Chân lý là tri thức phù hợp với kinh nghiệm và được thực tiễn kiểm nghiệm"
    ],
    "a": "A"
  },
  {
    "n": 236,
    "q": "Theo quan điểm của chủ nghĩa duy vật biện chứng, chân lý có tính khách quan vì:",
    "o": [
      "Chân lý phụ thuộc vào con người",
      "Chân lý là bản thân hiện thực khách quan",
      "Chân lý là tri thức phản ánh đúng hiện thực khách quan. Nội dung phản ánh của chân lý là khách quan, là phù hợp với khách thể của nhận thức",
      "Chân lý phụ thuộc vào tính chặt chẽ của lôgích, vào lợi ích của con người"
    ],
    "a": "C"
  },
  {
    "n": 237,
    "q": "Theo quan điểm của chủ nghĩa duy vật biện chứng, nếu tuyệt đối hóa vai trò của ý thức sẽ:",
    "o": [
      "Rơi vào chủ nghĩa khách quan",
      "Rơi vào chủ nghĩa chủ quan, duy tâm, duy ý chí",
      "Rơi vào chủ nghĩa xét lại",
      "Rơi vào chủ nghĩa duy vật siêu hình"
    ],
    "a": "B"
  },
  {
    "n": 238,
    "q": "Nguyên tắc phương pháp luận rút ra từ mối quan hệ biện chứng giữa vật chất và ý thức là:",
    "o": [
      "Nguyên tắc tôn trọng tính khách quan kết hợp với phát huy tính năng động chủ quan",
      "Nguyên tắc tôn trọng tính khách quan",
      "Nguyên tắc phát huy tính năng động chủ quan",
      "Nguyên tắc lịch sử - cụ thể"
    ],
    "a": "A"
  },
  {
    "n": 239,
    "q": "Phép biện chứng duy vật:",
    "o": [
      "Phủ nhận mối liên hệ giữa các sự vật, hiện tượng",
      "Thừa nhận mối liên hệ giữa các sự vật, hiện tượng nhưng cho rằng nền tảng của các mối liên hệ đó là cảm giác của con người",
      "Thừa nhận sự vật, hiện tượng tồn tại trong nhiều mối liên hệ; cơ sở của các mối liên hệ là tính thống nhất vật chất của thế giới",
      "Thừa nhận mối liên hệ giữa các sự vật, hiện tượng nhưng cho rằng nền tảng của các mối liên hệ đó là ý thức chủ quan của con người"
    ],
    "a": "C"
  },
  {
    "n": 240,
    "q": "Cơ sở lý luận của nguyên tắc toàn diện là:",
    "o": [
      "Mối quan hệ giữa vật chất và ý thức",
      "Nguyên lý về mối liên hệ phổ biến",
      "Nguyên lý về sự phát triển",
      "Các cặp phạm trù cơ bản của phép biện chứng duy vật"
    ],
    "a": "B"
  },
  {
    "n": 241,
    "q": "Theo quan điểm của chủ nghĩa duy vật biện chứng, trong hoạt động nhận thức và thực tiễn cần:",
    "o": [
      "Quán triệt quan điểm toàn diện",
      "Quán triệt quan điểm phiến diện",
      "Quán triệt thuật ngụy biện",
      "Quán triệt chủ nghĩa chiết trung"
    ],
    "a": "A"
  },
  {
    "n": 242,
    "q": "Nguyên lý về sự phát triển là cơ sở lý luận của:",
    "o": [
      "Nguyên tắc toàn diện",
      "Nguyên tắc phát triển, nguyên tắc lịch sử cụ thể",
      "Nguyên tắc khách quan",
      "Nguyên tắc lịch sử - cụ thể"
    ],
    "a": "B"
  },
  {
    "n": 243,
    "q": "Theo quan điểm của chủ nghĩa duy vật biện chứng, trong hoạt động thực tiễn cần:",
    "o": [
      "Dựa vào tất nhiên, bỏ qua ngẫu nhiên",
      "Dựa vào tất nhiên và phải có những phương án dự phòng trường hợp các sự cố ngẫu nhiên xuất hiện bất ngờ",
      "Dựa vào ngẫu nhiên, bỏ qua tất nhiên",
      "Dựa vào cả tất nhiên và ngẫu nhiên"
    ],
    "a": "B"
  },
  {
    "n": 244,
    "q": "Theo quan điểm của chủ nghĩa duy vật biện chứng, trong nhận thức:",
    "o": [
      "Con người không thể nhận thức được cái tất nhiên mà chỉ có thể nhận thức được cái ngẫu nhiên",
      "Con người có thể nhận thức được cái tất nhiên nhưng không thể nhận thức được cái ngẫu nhiên",
      "Con người chỉ có thể chỉ ra được tất nhiên bằng cách nghiên cứu những ngẫu nhiên mà tất nhiên phải đi qua",
      "Con người không thể nhận thức được tất nhiên cũng như ngẫu nhiên"
    ],
    "a": "C"
  },
  {
    "n": 245,
    "q": "Theo quan điểm của chủ nghĩa duy vật biện chứng:",
    "o": [
      "Sự hiện thực hóa từng khả năng đòi hỏi phải có các điều kiện tương ứng",
      "Sự hiện thực hóa các khả năng không cần bất cứ điều kiện gì",
      "Sự hiện thực hóa các khả năng đòi hỏi phải có các điều kiện giống nhau",
      "Không phải hiện thực hóa khả năng nào cũng cần điều kiện"
    ],
    "a": "A"
  },
  {
    "n": 246,
    "q": "Từ vai trò của thực tiễn đối với nhận thức, trong nhận thức và hoạt động chúng ta cần:",
    "o": [
      "Quán triệt quan điểm phát triển",
      "Quán triệt quan điểm thực tiễn",
      "Quán triệt quan điểm toàn diện",
      "Quán triệt quan điểm lịch sử - cụ thể"
    ],
    "a": "B"
  },
  {
    "n": 247,
    "q": "Theo quan điểm của chủ nghĩa duy vật biện chứng, trong thực tiễn nếu cường điệu, tuyệt đối hóa vai trò của nhận thức cảm tính, hạ thấp và phủ nhận vai trò của nhận thức lý tính, sẽ rơi vào:",
    "o": [
      "Chủ nghĩa duy cảm",
      "Chủ nghĩa duy tâm",
      "Chủ nghĩa duy lý",
      "Chủ nghĩa duy vật siêu hình"
    ],
    "a": "A"
  },
  {
    "n": 248,
    "q": "Theo quan điểm của chủ nghĩa duy vật biện chứng, trong thực tiễn nếu cường điệu thái quá vai trò của nhận thức lý tính, của trí tuệ sẽ rơi vào:",
    "o": [
      "Chủ nghĩa duy cảm",
      "Chủ nghĩa duy tâm",
      "Chủ nghĩa duy lý",
      "Chủ nghĩa thực dụng"
    ],
    "a": "C"
  },
  {
    "n": 249,
    "q": "Câu tục ngữ “Có thực mới vực được đạo” thể hiện nguyên lý triết học:",
    "o": [
      "Vai trò của thực tiễn đối với nhận thức",
      "Vai trò của vật chất đối với ý thức",
      "Mối quan hệ giữa chất và lượng",
      "Mối quan hệ giữa cái chung và cái riêng"
    ],
    "a": "B"
  },
  {
    "n": 250,
    "q": "Câu tục ngữ “Cái khó ló cái khôn” thể hiện:",
    "o": [
      "Tính năng động sáng tạo của ý thức",
      "Mối liên hệ nguyên nhân và kết quả",
      "Mối liên hệ tất nhiên và ngẫu nhiên",
      "Mối liên hệ giữa bản chất và hiện tượng"
    ],
    "a": "A"
  },
  {
    "n": 251,
    "q": "Câu tục ngữ “Gần mực thì đen, gần đèn thì rạng” thể hiện tư tưởng triết học:",
    "o": [
      "Mối liên hệ nhân quả giữa các sự vật, hiện tượng trong thế giới (hay vật chất nào thì ý thức ấy)",
      "Mối liên hệ giữa nguyên nhân và kết quả",
      "Mối liên hệ giữa khả năng và hiện thực",
      "Mối liên hệ giữa tất nhiên và ngẫu nhiên"
    ],
    "a": "A"
  },
  {
    "n": 252,
    "q": "Câu tục ngữ “Không có lửa thì làm sao có khói” thể hiện tư tưởng triết học:",
    "o": [
      "Mối quan hệ giữa lượng và chất",
      "Mối quan hệ giữa bản chất và hiện tượng",
      "Mối quan hệ giữa nguyên nhân và kết quả",
      "Mối liên hệ giữa khả năng và hiện thực"
    ],
    "a": "C"
  },
  {
    "n": 253,
    "q": "Câu tục ngữ “Tích tiểu thành đại” thể hiện tư tưởng triết học:",
    "o": [
      "Mối quan hệ giữa tất nhiên và ngẫu nhiên",
      "Mối quan hệ giữa cái chung và cái riêng",
      "Mối quan hệ giữa nội dung và hình thức",
      "Sự thay đổi về lượng dẫn đến sự thay đổi về chất của sự vật"
    ],
    "a": "D"
  },
  {
    "n": 254,
    "q": "Câu tục ngữ “nước chảy chỗ trũng” thể hiện tư tưởng triết học:",
    "o": [
      "Phạm trù ngẫu nhiên",
      "Phạm trù tất nhiên",
      "Phạm trù khả năng",
      "Phạm trù hiện thực"
    ],
    "a": "B"
  },
  {
    "n": 255,
    "q": "Câu tục ngữ “Lên non mới biết non cao; lội sông mới biết sông nào cạn sâu” thể hiện tư tưởng triết học:",
    "o": [
      "Mối quan hệ giữa nguyên nhân và kết quả",
      "Mối quan hệ giữa tất nhiên và ngẫu nhiên",
      "Thực tiễn là tiêu chuẩn của chân lý",
      "Mối liên hệ giữa khả năng và hiện thực"
    ],
    "a": "C"
  },
  {
    "n": 256,
    "q": "Câu tục ngữ “Đi một ngày đàng học một sàng khôn” thể hiện tư tưởng triết học:",
    "o": [
      "Thực tiễn là cơ sở, động lực của nhận thức",
      "Sự thay đổi về lượng dẫn đến thay đổi về chất của sự vật",
      "Vật chất quyết định ý thức",
      "Tồn tại xã hội quyết định ý thức xã hội"
    ],
    "a": "A"
  },
  {
    "n": 257,
    "q": "Câu tục ngữ “tre già măng mọc” thể hiện tư tưởng triết học:",
    "o": [
      "Quy luật chuyển hóa từ những sự thay đổi về lượng dẫn đến những thay đổi về chất và ngược lại",
      "Quy luật thống nhất và đấu tranh của các mặt đối lập",
      "Quy luật phủ định của phủ định",
      "Quy luật quan hệ sản xuất phù hợp với trình độ phát triển của lực lượng sản xuất"
    ],
    "a": "C"
  },
  {
    "n": 258,
    "q": "Câu tục ngữ “Quá mù ra mưa” thể hiện tư tưởng triết học:",
    "o": [
      "Nguyên nhân sinh ra kết quả",
      "Sự tích lũy về lượng đạt tới điểm nút dẫn đến sự thay đổi về chất của sự vật",
      "Mối quan hệ giữa tất nhiên và ngẫu nhiên",
      "Mối quan hệ giữa nội dung và hình thức"
    ],
    "a": "B"
  },
  {
    "n": 259,
    "q": "Câu tục ngữ “tốt gỗ hơn tốt nước sơn; xấu người đẹp nết còn hơn đẹp người” thể hiện tư tưởng triết học:",
    "o": [
      "Mối quan hệ giữa bản chất và hiện tượng",
      "Nhấn mạnh vai trò của nội dung trong mối quan hệ với hình thức",
      "Mối quan hệ giữa các mặt đối lập",
      "Mối quan hệ giữa tất nhiên và ngẫu nhiên"
    ],
    "a": "B"
  },
  {
    "n": 260,
    "q": "Câu tục ngữ “Người khôn dồn ra mặt”, “Người thanh tiếng nói cũng thanh” thể hiện tư tưởng triết học:",
    "o": [
      "Mối quan hệ giữa tất nhiên và ngẫu nhiên",
      "Mối quan hệ giữa bản chất và hiện tượng",
      "Mối quan hệ giữa khả năng và hiện thực",
      "Mối quan hệ giữa nội dung và hình thức"
    ],
    "a": "B"
  },
  {
    "n": 261,
    "q": "Điền cụm từ thích hợp để hoàn thiện quan điểm sau: “Cái sự thật hiển nhiên… là trước hết con người cần phải ăn, uống, ở, mặc, nghĩa là phải …......., trước khi có thể đấu tranh để giành quyền thống trị”",
    "o": [
      "Học tập",
      "Lao động",
      "Sáng tạo",
      "Nghiên cứu"
    ],
    "a": "B"
  },
  {
    "n": 262,
    "q": "Điền cụm từ thích hợp để hoàn thiện quan điểm sau: “Theo quan điểm duy vật về lịch sử, nhân tố quyết định trong quá trình lịch sử xét đến cùng là …....... ra đời sống hiện thực”.",
    "o": [
      "Sản xuất vật chất",
      "Sản xuất",
      "Sản xuất và tái sản xuất",
      "Sản xuất tinh thần"
    ],
    "a": "C"
  },
  {
    "n": 263,
    "q": "Điền cụm từ thích hợp để hoàn thiện quan điểm sau: “Sản xuất là hoạt động không ngừng sáng tạo ra các …………………. nhằm mục đích thỏa mãn nhu cầu tồn tại và phát triển của con người”.",
    "o": [
      "giá trị vật chất và tinh thần",
      "giá trị vật chất và ý thức",
      "giá trị tồn tại và tư duy",
      "giá trị vật chất và phi vật chất"
    ],
    "a": "A"
  },
  {
    "n": 264,
    "q": "Điền cụm từ thích hợp để hoàn thiện quan điểm sau: “Nhân tố quyết định trong quá trình lịch sử xét đến cùng là sản xuất và tái sản xuất ra ….......”",
    "o": [
      "con người",
      "xã hội loài người",
      "đời sống hiện thực",
      "đời sống"
    ],
    "a": "C"
  },
  {
    "n": 265,
    "q": "Điền cụm từ thích hợp để hoàn thiện quan điểm sau: “Sản xuất vật chất là quá trình mà trong đó con người sử dụng công cụ lao động tác động trực tiếp hoặc gián tiếp vào tự nhiên, cải biến các dạng …....... của giới tự nhiên để tạo ra của cải …....... nhằm thỏa mãn nhu cầu tồn tại và phát triển của xã hội loài người”.",
    "o": [
      "của cải - vật chất",
      "vật chất - vật chất",
      "vật chất - xã hội",
      "vật thể - vật chất"
    ],
    "a": "C"
  },
  {
    "n": 266,
    "q": "Điền cụm từ thích hợp để hoàn thiện quan điểm sau: “Sản xuất vật chất là …....... của sự tồn tại và phát triển xã hội loài người”",
    "o": [
      "nguồn gốc",
      "xuất phát điểm",
      "cơ sở",
      "điểm xuất phát"
    ],
    "a": "C"
  },
  {
    "n": 267,
    "q": "Điền cụm từ thích hợp để hoàn thiện quan điểm sau: “Đứa trẻ nào cũng biết rằng bất kể dân tộc nào cũng sẽ diệt vong, nếu như nó ngừng …......., không phải một năm, mà chỉ mấy tuần thôi”",
    "o": [
      "lao động",
      "sản xuất",
      "tạo ra sản phẩm",
      "phát triển"
    ],
    "a": "A"
  },
  {
    "n": 268,
    "q": "Loại hình hoạt động đặc trưng của con người và xã hội loài người là:",
    "o": [
      "Văn nghệ",
      "Thể thao",
      "Sản xuất",
      "Tiêu dùng"
    ],
    "a": "C"
  },
  {
    "n": 269,
    "q": "Phương thức sản xuất là cách thức con người tiến hành ............. ở những giai đoạn lịch sử nhất định của xã hội loài người.",
    "o": [
      "Sản xuất",
      "Quá trình sản xuất vật chất",
      "Lao động",
      "Lao động sản xuất"
    ],
    "a": "B"
  },
  {
    "n": 270,
    "q": "Lực lượng sản xuất là sự kết hợp giữa người lao động với tư liệu sản xuất, tạo ra sức sản xuất và năng lực .............. làm biến đổi các đối tượng vật chất của giới tự nhiên theo nhu cầu nhất định của ............. và xã hội loài người",
    "o": [
      "Thực tiễn - con người.",
      "Thực tiễn - thực tiễn.",
      "Con người - con người.",
      "Tư duy - con người."
    ],
    "a": "A"
  },
  {
    "n": 271,
    "q": "Về mặt cấu trúc, lực lượng sản xuất được xem xét trên:",
    "o": [
      "Một phương diện",
      "Hai phương diện",
      "Ba phương diện",
      "Bốn phương diện"
    ],
    "a": "B"
  },
  {
    "n": 272,
    "q": "Điền cụm từ thích hợp để hoàn thiện quan điểm sau: “Người lao động là con người có tri thức, kinh nghiệm, …....... lao động và …....... sáng tạo nhất định trong quá trình sản xuất của xã hội”.",
    "o": [
      "kỹ năng - kỹ năng",
      "kỹ năng - năng lực",
      "năng lực - kỹ năng",
      "năng lực - năng lực"
    ],
    "a": "B"
  },
  {
    "n": 273,
    "q": "Điền cụm từ thích hợp để hoàn thiện quan điểm sau: “Đối tượng lao động là những yếu tố vật chất của …....... mà con người dùng tư liệu lao động tác động lên, nhằm biến đổi chúng cho phù hợp với mục đích sử dụng của con người”",
    "o": [
      "thực tiễn",
      "tinh thần",
      "sản xuất",
      "tiêu dùng"
    ],
    "a": "C"
  },
  {
    "n": 274,
    "q": "Điền cụm từ thích hợp để hoàn thiện quan điểm sau: “Tư liệu lao động là những yếu tố vật chất của sản xuất mà con người dựa vào đó để tác động lên đối tượng lao động nhằm biến đổi …....... thành sản phẩm đáp ứng yêu cầu sản xuất của con người”",
    "o": [
      "thế giới khách quan",
      "nhóm vật chất",
      "thế giới tinh thần",
      "đối tượng lao động"
    ],
    "a": "D"
  },
  {
    "n": 275,
    "q": "Quan hệ sản xuất là tổng hợp các quan hệ kinh tế - vật chất giữa ........... trong quá trình sản xuất vật chất.",
    "o": [
      "Người với người",
      "Người với tự nhiên",
      "Tự nhiên với người",
      "Tự nhiên với tự nhiên"
    ],
    "a": "A"
  },
  {
    "n": 276,
    "q": "Điền cụm từ thích hợp để hoàn thiện quan điểm sau: “Những thời đại kinh tế khác nhau không phải ở chỗ chúng sản xuất ra cái gì mà là ở chỗ chúng …......., với những tư liệu lao động nào”",
    "o": [
      "thực hiện như thế nào",
      "có giá trị bao nhiêu",
      "sản xuất bằng cách nào",
      "sản xuất như thế nào"
    ],
    "a": "C"
  },
  {
    "n": 277,
    "q": "Sự tác động của quan hệ sản xuất đối với lực lượng sản xuất diễn ra theo:",
    "o": [
      "Một chiều hướng",
      "Hai chiều hướng",
      "Ba chiều hướng",
      "Bốn chiều hướng"
    ],
    "a": "B"
  },
  {
    "n": 278,
    "q": "Điền cụm từ thích hợp để hoàn thiện quan điểm sau: “Cơ sở hạ tầng là toàn bộ những …....... của một xã hội trong sự vận động hiện thực của chúng hợp thành cơ cấu kinh tế của xã hội đó”.",
    "o": [
      "quan hệ sản xuất",
      "quan hệ xã hội",
      "quan hệ kinh tế",
      "quan hệ chính trị"
    ],
    "a": "A"
  },
  {
    "n": 279,
    "q": "Điền cụm từ thích hợp để hoàn thiện quan điểm sau: “Kiến trúc thượng tầng là toàn bộ những quan điểm, tư tưởng xã hội với những …....... tương ứng cùng những quan hệ nội tại của thượng tầng hình thành trên một cơ sở hạ tầng nhất định”.",
    "o": [
      "thiết chế xã hội",
      "tình cảm",
      "tư tưởng chính trị",
      "quan hệ xã hội"
    ],
    "a": "A"
  },
  {
    "n": 280,
    "q": "Bộ phận có quyền lực mạnh nhất trong kiến trúc thượng tầng của xã hội có đối kháng giai cấp là:",
    "o": [
      "Chính phủ",
      "Nhà nước",
      "Pháp luật",
      "Hệ tư tưởng của giai cấp thống trị"
    ],
    "a": "B"
  },
  {
    "n": 281,
    "q": "Điền cụm từ thích hợp để hoàn thiện quan điểm sau: “Cơ sở kinh tế thay đổi thì toàn bộ cái …....... đồ sộ cũng bị đảo lộn ít nhiều nhanh chóng”.",
    "o": [
      "Quan hệ sản xuất",
      "Kiến trúc thượng tầng",
      "Cơ sở hạ tầng",
      "Tồn tại xã hội"
    ],
    "a": "B"
  },
  {
    "n": 282,
    "q": "Điền cụm từ thích hợp để hoàn thiện quan điểm sau: “Quan điểm tư tưởng, đến lượt mình nó tác động trở lại đến cơ sở hạ tầng kinh tế và có thể biến đổi …....... ấy trong những giới hạn nhất định”",
    "o": [
      "cơ sở hạ tầng",
      "kiến trúc thượng tầng",
      "Quan hệ kinh tế",
      "cơ sở kinh tế"
    ],
    "a": "A"
  },
  {
    "n": 283,
    "q": "Tác động của kiến trúc thượng tầng đến cơ sở hạ tầng diễn ra:",
    "o": [
      "Theo một chiều hướng",
      "Theo hai chiều hướng",
      "Theo ba chiều hướng",
      "Theo bốn chiều hướng"
    ],
    "a": "B"
  },
  {
    "n": 284,
    "q": "Điền cụm từ thích hợp để hoàn thiện quan điểm sau: “Sự phát triển của chính trị, pháp luật, triết học, tôn giáo, văn học, nghệ thuật, v.v. đều dựa trên cơ sở sự phát triển kinh tế. Nhưng tất cả chúng cũng có ảnh hưởng lẫn nhau và ảnh hưởng đến ….......”",
    "o": [
      "Đạo đức",
      "Pháp luật",
      "Cơ sở kinh tế",
      "Giáo dục"
    ],
    "a": "C"
  },
  {
    "n": 285,
    "q": "Điền cụm từ thích hợp để hoàn thiện quan điểm sau: “Tôi coi sự phát triển của những …....... là một quá trình lịch sử - tự nhiên”.",
    "o": [
      "hình thái kinh tế - xã hội",
      "học thuyết kinh tế - xã hội",
      "học thuyết chính trị - xã hội",
      "văn hóa - xã hội"
    ],
    "a": "A"
  },
  {
    "n": 286,
    "q": "V. I. Lênin viết: “ .... những tập đoàn người to lớn, khác nhau về địa vị của họ trong một hệ thống sản xuất xã hội nhất định trong lịch sử, về quan hệ của họ đối với những tư liệu sản xuất (thường thường thì những quan hệ này được pháp luật quy định và thừa nhận), về vai trò của họ trong tổ chức lao động xã hội, và do đó khác nhau về cách thức hưởng thụ phần của cải xã hội ít hay nhiều mà họ được hưởng”. Những tập đoàn đó là:",
    "o": [
      "Người lao động",
      "Nhà tư bản",
      "Giai cấp",
      "Các tầng lớp"
    ],
    "a": "C"
  },
  {
    "n": 287,
    "q": "Điền cụm từ thích hợp để hoàn thiện quan điểm sau: “Kết cấu xã hội - giai cấp là tổng thể các giai cấp và mối quan hệ giữa các …......., tồn tại trong một giai đoạn lịch sử nhất định”",
    "o": [
      "giai cấp",
      "xã hội",
      "loài người",
      "dân tộc"
    ],
    "a": "A"
  },
  {
    "n": 288,
    "q": "Sự phân chia giai cấp trong xã hội bắt đầu từ hình thái kinh tế - xã hội:",
    "o": [
      "Cộng sản nguyên thuỷ",
      "Chiếm hữu nô lệ",
      "Phong kiến",
      "Tư bản chủ nghĩa"
    ],
    "a": "B"
  },
  {
    "n": 289,
    "q": "V.I.Lênin viết: “…....... là đấu tranh của bộ phận nhân dân này chống một bộ phận khác, cuộc đấu tranh của quần chúng bị tước hết quyền, bị áp bức và lao động, chống bọn có đặc quyền đặc lợi, bọn áp bức và bọn ăn bám, cuộc đấu tranh của những người công nhân làm thuê hay những người vô sản chống những người hữu sản hay giai cấp tư sản”.",
    "o": [
      "Đấu tranh kinh tế",
      "Đấu tranh chính trị",
      "Đấu tranh dân tộc",
      "Đấu tranh giai cấp"
    ],
    "a": "D"
  },
  {
    "n": 290,
    "q": "Cuộc đấu tranh giai cấp của giai cấp vô sản được chia thành:",
    "o": [
      "Hai giai đoạn",
      "Ba giai đoạn",
      "Bốn giai đoạn",
      "Năm giai đoạn"
    ],
    "a": "A"
  },
  {
    "n": 291,
    "q": "Khi giành được chính quyền, cuộc đấu tranh giai cấp của giai cấp vô sản diễn ra:",
    "o": [
      "Trong điều kiện mới và có nội dung mới;",
      "Có nội dung mới và có hình thức mới",
      "Trong điều kiện mới và có hình thức mới",
      "Trong điều kiện mới, có nội dung mới với hình thức mới"
    ],
    "a": "D"
  },
  {
    "n": 292,
    "q": "Các hình thức cộng đồng người trước khi hình thành dân tộc:",
    "o": [
      "Thị tộc, bộ lạc",
      "Thị tộc, bộ tộc",
      "Bộ lạc, bộ tộc",
      "Thị tộc, bộ lạc, bộ tộc"
    ],
    "a": "D"
  },
  {
    "n": 293,
    "q": "Điền cụm từ thích hợp vào chỗ trống để hoàn thiện định nghĩa sau: “Dân tộc là một …......., được hình thành trong lịch sử trên cơ sở một lãnh thổ, một ngôn ngữ, một nền kinh tế thống nhất, một nền văn hóa và tâm lý, tính cách bền vững, với một nhà nước và pháp luật thống nhất”",
    "o": [
      "Cộng đồng người",
      "Cộng đồng người thống nhất",
      "Cộng đồng người ổn định",
      "Cộng đồng người cố định"
    ],
    "a": "C"
  },
  {
    "n": 294,
    "q": "Dân tộc gồm có:",
    "o": [
      "03 đặc trưng",
      "04 đặc trưng",
      "05 đặc trưng",
      "06 đặc trưng"
    ],
    "a": "C"
  },
  {
    "n": 295,
    "q": "Dân tộc Việt Nam được hình thành rất sớm trong lịch sử gắn liền với nhu cầu:",
    "o": [
      "xây dựng nền văn hóa nông nghiệp lúa nước",
      "xây dựng đất nước",
      "dựng nước và giữ nước",
      "giữ nước và chống giặc ngoại xâm"
    ],
    "a": "C"
  },
  {
    "n": 296,
    "q": "Điền cụm từ thích hợp vào chỗ trống: “Trong xã hội có giai cấp, lợi ích nhân loại .....(1).…. với lợi ích giai cấp, lợi ích dân tộc và .......(2)…. bởi lợi ích giai cấp và dân tộc”.",
    "o": [
      "(1) không ràng buộc - (2) không chi phối",
      "(1) không ràng buộc - (2) bị chi phối",
      "(1) không tách rời - (2) không chi phối",
      "(1) không tách rời - (2) bị chi phối"
    ],
    "a": "D"
  },
  {
    "n": 297,
    "q": "Điền cụm từ thích hợp vào chỗ trống để hoàn thiện quan điểm sau: “nhà nước tư sản bị thay thế bởi nhà nước vô sản (chuyên chính vô sản) không thể bằng con đường “tiêu vong” được, mà chỉ có thể, theo quy luật chung, bằng một …........... thôi”.",
    "o": [
      "Cuộc cách mạng bạo lực",
      "Cách mạng vô sản",
      "Cách mạng kinh tế",
      "Cách mạng chính trị"
    ],
    "a": "A"
  },
  {
    "n": 298,
    "q": "Điền cụm từ thích hợp vào chỗ trống để hoàn thiện quan điểm sau: “Giai cấp nào chi phối những……........... thì cũng chi phối luôn cả những tư liệu sản xuất tinh thần”",
    "o": [
      "tư liệu sản xuất",
      "tư liệu sản xuất vật chất",
      "tư liệu sinh hoạt",
      "tư liệu sản xuất tinh thần"
    ],
    "a": "B"
  },
  {
    "n": 299,
    "q": "Điền vào chỗ trống để hoàn thiện câu của C. Mác “Trong tính hiện thực của nó, bản chất con người là tổng hòa .............”.",
    "o": [
      "những quan hệ sản xuất",
      "những quan hệ xã hội",
      "những quan hệ giao tiếp",
      "những quan hệ giai cấp"
    ],
    "a": "B"
  },
  {
    "n": 300,
    "q": "Điền vào chỗ trống để hoàn thiện quan điểm sau: “Người là giống vật duy nhất có thể bằng …...... mà thoát khỏi trạng thái thuần túy là loài vật”",
    "o": [
      "sáng tạo",
      "lao động",
      "tiến hóa",
      "di truyền"
    ],
    "a": "B"
  },
  {
    "n": 301,
    "q": "Điền cụm từ thích hợp vào chỗ trống để hoàn thiện quan điểm sau: “Xã hội không thể nào giải phóng cho mình được, nếu không giải phóng cho …..........”",
    "o": [
      "Mỗi cá nhân riêng biệt",
      "Tất cả mọi người",
      "Toàn thể nhân dân",
      "Quốc gia, dân tộc"
    ],
    "a": "A"
  },
  {
    "n": 302,
    "q": "Vai trò là chủ thể sáng tạo chân chính, là động lực phát triển của lịch sử của quần chúng nhân dân được thể hiện ở:",
    "o": [
      "05 nội dung",
      "06 nội dung",
      "07 nội dung",
      "08 nội dung"
    ],
    "a": "B"
  },
  {
    "n": 303,
    "q": "Theo Chủ tịch Hồ Chí Minh, con người toàn diện là con người:",
    "o": [
      "Có đức",
      "Có tài",
      "Có trí tuệ",
      "Có cả đức và tài (vừa hồng vừa chuyên)"
    ],
    "a": "D"
  },
  {
    "n": 304,
    "q": "Các nhà triết học duy vật trước C. Mác, khi xem xét bản chất con người và xã hội đã:",
    "o": [
      "Thiếu tính thực tiễn, không xuất phát từ thực tiễn, không hiểu được vai trò hoạt động thực tiễn có tính cách mạng của con người",
      "Xuất phát từ thực tiễn",
      "Xuất phát từ hoạt động thực tiễn của con người",
      "Xuất phát từ tinh thần thế giới"
    ],
    "a": "A"
  },
  {
    "n": 305,
    "q": "Những nhà sáng lập ra triết học Mác khi nghiên cứu về lịch sử xã hội đã xuất phát từ:",
    "o": [
      "Con người hiện thực, sống và hoạt động thực tiễn",
      "Lĩnh vực tư tưởng, tinh thần",
      "Nghiên cứu lịch sử",
      "Nền văn minh lúa nước"
    ],
    "a": "A"
  },
  {
    "n": 306,
    "q": "Lần đầu tiên trong lịch sử tư tưởng triết học, chủ nghĩa duy vật lịch sử đã chỉ ra:",
    "o": [
      "Những quy luật, những động lực phát triển tự nhiên",
      "Những quy luật, những động lực phát triển chung nhất",
      "Những quy luật, những động lực phát triển khoa học",
      "Những quy luật, những động lực phát triển xã hội"
    ],
    "a": "D"
  },
  {
    "n": 307,
    "q": "Theo quan điểm của chủ nghĩa duy vật lịch sử, phải tìm cơ sở sâu xa của các hiện tượng xã hội ở:",
    "o": [
      "Trong tư tưởng, tinh thần, ý chí chủ quan của con người",
      "Trong nền sản xuất vật chất của xã hội",
      "Trong chủ trương, chính sách của nhà nước",
      "Trong truyền thống văn hóa xã hội"
    ],
    "a": "B"
  },
  {
    "n": 308,
    "q": "Theo Ph. Ăngghen, điểm khác biệt căn bản giữa xã hội loài người với xã hội loài vật là ở chỗ:",
    "o": [
      "Loài vật may mắn chỉ hái lượm trong khi con người lại sản xuất vật chất",
      "Loài vật may mắn chỉ hái lượm trong khi con người biết trồng trọt",
      "Loài vật chỉ biết tìm kiếm trong khi con người biết trồng trọt",
      "Loài người tự mình làm ra lịch sử của mình trong khi loài vật thì không"
    ],
    "a": "A"
  },
  {
    "n": 309,
    "q": "“Sự sản xuất xã hội” bao gồm các phương diện:",
    "o": [
      "Sản xuất vật chất và sản xuất ra bản thân con người",
      "Sản xuất vật chất và sản xuất tinh thần",
      "Sản xuất tinh thần và sản xuất ra bản thân con người",
      "Sản xuất vật chất, sản xuất tinh thần và sản xuất ra bản thân con người"
    ],
    "a": "D"
  },
  {
    "n": 310,
    "q": "Trong ba phương diện của sự sản xuất xã hội, phương diện giữ vai trò là cơ sở của sự tồn tại và phát triển của xã hội loài người là:",
    "o": [
      "Sản xuất vật chất",
      "Sản xuất tinh thần",
      "Sản xuất ra bản thân con người",
      "Sản xuất tự nhiên"
    ],
    "a": "A"
  },
  {
    "n": 311,
    "q": "Sản xuất vật chất là một loại hoạt động có tính:",
    "o": [
      "Chủ quan, xã hội, lịch sử và sáng tạo",
      "Xã hội, lịch sử, phổ biến và sáng tạo",
      "Phổ biến, toàn diện, sáng tạo, lịch sử",
      "Khách quan, xã hội, lịch sử và sáng tạo"
    ],
    "a": "D"
  },
  {
    "n": 312,
    "q": "Theo quan điểm của chủ nghĩa duy vật lịch sử:",
    "o": [
      "Sự phát triển của các thể chế nhà nước, các quan điểm pháp quyền, nghệ thuật quyết định sự phát triển của xã hội từ thấp đến cao",
      "Sự phát triển của sản xuất vật chất quyết định sự biến đổi, phát triển các mặt của đời sống xã hội",
      "Sự phát triển của khoa học kỹ thuật và công nghệ quyết định sự biến đổi, phát triển các mặt của đời sống xã hội",
      "Sự phát triển của tôn giáo quyết định sự biến đổi, phát triển các mặt của đời sống xã hội"
    ],
    "a": "B"
  },
  {
    "n": 313,
    "q": "Theo C. Mác, tiền đề đầu tiên của mọi sự tồn tại của con người, và do đó là tiền đề của mọi lịch sử, đó là:",
    "o": [
      "Người ta phải có cái ăn đã rồi mới có thể làm ra lịch sử",
      "Người ta phải có khả năng sống đã rồi mới có thể làm ra lịch sử (việc thỏa mãn nhu cầu của con người: ăn, ở, đi lại…)",
      "Người ta phải có tư liệu sinh hoạt đã rồi mới có thể làm ra lịch sử",
      "Người ta phải sản xuất ra của cải vật chất đã rồi mới có thể làm ra lịch sử"
    ],
    "a": "B"
  },
  {
    "n": 314,
    "q": "Theo chủ nghĩa duy vật lịch sử, sự vận động, phát triển của toàn bộ đời sống xã hội, suy đến cùng có nguyên nhân từ:",
    "o": [
      "Tình trạng phát triển của nền sản xuất của xã hội",
      "Tình trạng phát triển của quan hệ sản xuất của xã hội đó",
      "Tình trạng phát triển của chế độ chính trị của xã hội",
      "Tình trạng phát triển văn hóa của xã hội đó"
    ],
    "a": "A"
  },
  {
    "n": 315,
    "q": "Chủ nghĩa duy vật lịch sử cho rằng:",
    "o": [
      "Các thời đại kinh tế khác nhau căn bản là ở trình độ phát triển của công cụ lao động, của khoa học công nghệ",
      "Các thời đại kinh tế khác nhau căn bản là ở trình độ phát triển của phân công lao động xã hội, của quan hệ sản xuất xã hội",
      "Các thời đại kinh tế khác nhau căn bản là ở trình độ của người lao động",
      "Các thời đại kinh tế khác nhau căn bản không phải ở chỗ nó sản xuất ra cái gì mà là ở chỗ nó được tiến hành bằng cách nào, với công cụ gì"
    ],
    "a": "D"
  },
  {
    "n": 316,
    "q": "Cơ sở làm phát sinh những mối quan hệ xã hội: chính trị, đạo đức, pháp luật, ... là do:",
    "o": [
      "Trình độ nhận thức của con người ngày càng cao",
      "Quan hệ giữa con người với con người ngày càng phức tạp",
      "Những quan hệ sản xuất vật chất của xã hội",
      "Ý muốn của giai cấp thống trị xã hội"
    ],
    "a": "C"
  },
  {
    "n": 317,
    "q": "Phương thức sản xuất là:",
    "o": [
      "Cách thức con người tồn tại",
      "Cách thức mà con người tiến hành quá trình sản xuất ở những giai đoạn lịch sử nhất định của xã hội loài người",
      "Cách thức con người tạo ra của cải vật chất",
      "Sự kết hợp giữa người lao động và tư liệu sản xuất"
    ],
    "a": "B"
  },
  {
    "n": 318,
    "q": "Theo quan điểm của chủ nghĩa duy vật lịch sử, mỗi phương thức sản xuất gồm có hai mặt:",
    "o": [
      "Vật chất và tinh thần",
      "Lực lượng sản xuất và quan hệ sản xuất",
      "Người lao động và tư liệu sản xuất",
      "Tự nhiên và xã hội"
    ],
    "a": "B"
  },
  {
    "n": 319,
    "q": "Mối quan hệ “song trùng” giữa lực lượng sản xuất và quan hệ sản xuất được biểu hiện ở:",
    "o": [
      "Mối quan hệ giữa con người với con người",
      "Mối quan hệ giữa con người với giới tự nhiên",
      "Mối quan hệ giữa con người với giới tự nhiên và con người với con người",
      "Mối quan hệ giữa kinh tế với chính trị"
    ],
    "a": "C"
  },
  {
    "n": 320,
    "q": "Về mặt cấu trúc, lực lượng sản xuất được xem xét trên những mặt:",
    "o": [
      "Mặt kinh tế - kỹ thuật và mặt kinh tế - xã hội",
      "Mặt vật chất và tinh thần",
      "Mặt tự nhiên và xã hội",
      "Mặt xã hội và tư duy"
    ],
    "a": "A"
  },
  {
    "n": 321,
    "q": "Mặt kinh tế - kỹ thuật trong lực lượng sản xuất đại diện cho:",
    "o": [
      "Của cải vật chất",
      "Công cụ lao động",
      "Tư liệu lao động",
      "Tư liệu sản xuất"
    ],
    "a": "D"
  },
  {
    "n": 322,
    "q": "Mặt kinh tế - xã hội trong lực lượng sản xuất đại diện cho:",
    "o": [
      "Nhà nước",
      "Doanh nghiệp",
      "Người lao động",
      "Nhân loại"
    ],
    "a": "C"
  },
  {
    "n": 323,
    "q": "Lực lượng sản xuất bao gồm những yếu tố:",
    "o": [
      "Người lao động và công cụ lao động",
      "Người lao động và tư liệu lao động",
      "Người lao động và tư liệu sản xuất",
      "Người lao động và đối tượng lao động"
    ],
    "a": "C"
  },
  {
    "n": 324,
    "q": "Người lao động đóng vai trò:",
    "o": [
      "Là người chủ của xã hội",
      "Là chủ thể sáng tạo và chủ thể tiêu dùng mọi của cải vật chất xã hội",
      "Là người tiêu dùng mọi của cải vật chất xã hội",
      "Là sáng tạo ra lịch sử xã hội"
    ],
    "a": "B"
  },
  {
    "n": 325,
    "q": "Tư liệu sản xuất gồm:",
    "o": [
      "Lực lượng sản xuất và quan hệ sản xuất",
      "Vật chất và tinh thần",
      "Lý luận và thực tiễn",
      "Tư liệu lao động và đối tượng lao động"
    ],
    "a": "D"
  },
  {
    "n": 326,
    "q": "Nhân tố phản ánh rõ nhất trình độ phát triển của lực lượng sản xuất là:",
    "o": [
      "Công cụ lao động",
      "Người lao động",
      "Đối tượng lao động",
      "Khoa học và công nghệ"
    ],
    "a": "A"
  },
  {
    "n": 327,
    "q": "Nhân tố giữ vai trò quyết định trong lực lượng sản xuất là:",
    "o": [
      "Công cụ lao động",
      "Người lao động",
      "Tư liệu sản xuất",
      "Đối tượng lao động"
    ],
    "a": "B"
  },
  {
    "n": 328,
    "q": "Người lao động đóng vai trò quyết định trong lực lượng sản xuất vì:",
    "o": [
      "Người lao động là chủ thể sáng tạo lao động",
      "Người lao động là người sử dụng công cụ lao động",
      "Người lao động là chủ thể sáng tạo và sử dụng công cụ lao động",
      "Xã hội quy định"
    ],
    "a": "C"
  },
  {
    "n": 329,
    "q": "Tư liệu lao động bao gồm :",
    "o": [
      "Con người và công cụ lao động",
      "Công cụ lao động và đối tượng lao động",
      "Đối tượng lao động và tư liệu lao động",
      "Phương tiện lao động và công cụ lao động."
    ],
    "a": "D"
  },
  {
    "n": 330,
    "q": "Trình độ của lực lượng sản xuất thể hiện ở:",
    "o": [
      "Trình độ công cụ lao động và người lao động; trình độ tổ chức, phân công lao động xã hội; trình độ ứng dụng khoa học vào sản xuất",
      "Trình độ của người lao động; trình độ phân công lao động xã hội; trình độ vận dụng kỹ thuật vào sản xuất",
      "Trình độ phân công lao động xã hội; trình độ ứng dụng khoa học vào sản xuất",
      "Trình độ đào tạo và năng lực của người lao động; trình độ ứng dụng khoa học vào sản xuất"
    ],
    "a": "A"
  },
  {
    "n": 331,
    "q": "Sự phát triển của lực lượng sản xuất được thể hiện ở:",
    "o": [
      "Công cụ lao động",
      "Tính chất và trình độ của lực lượng sản xuất",
      "Người lao động",
      "Phương thức sản xuất"
    ],
    "a": "B"
  },
  {
    "n": 332,
    "q": "Trong lực lượng sản xuất, nhân tố quyết định năng suất lao động xã hội là:",
    "o": [
      "Sự tiến bộ của người lao động.",
      "Sự phát triển của công cụ lao động",
      "Phương tiện lao động",
      "Tư liệu lao động"
    ],
    "a": "B"
  },
  {
    "n": 333,
    "q": "Quan hệ sản xuất bao gồm:",
    "o": [
      "Quan hệ sản xuất vật chất; quan hệ sản xuất tinh thần và quan hệ sản xuất con người",
      "Quan hệ giữa người lao động và tư liệu sản xuất trong quá trình sản xuất",
      "Quan hệ sở hữu về tư liệu sản xuất; quan hệ trong tổ chức - quản lý quá trình sản xuất và quan hệ mua bán sản phẩm sản xuất ra",
      "Quan hệ sở hữu về tư liệu sản xuất; quan hệ trong tổ chức - quản lý quá trình sản xuất và quan hệ trong phân phối kết quả của quá trình sản xuất"
    ],
    "a": "D"
  },
  {
    "n": 334,
    "q": "Quan hệ giữ vai trò quyết định trong quan hệ sản xuất là:",
    "o": [
      "Quan hệ sở hữu về tư liệu sản xuất",
      "Quan hệ trong tổ chức - quản lý quá trình sản xuất",
      "Quan hệ trong phân phối kết quả của quá trình sản xuất",
      "Quan hệ mua bán hàng hóa trong quá trình sản xuất"
    ],
    "a": "A"
  },
  {
    "n": 335,
    "q": "Quan hệ sản xuất là:",
    "o": [
      "Tổng hợp các quan hệ kinh tế - vật chất giữa người với người trong quá trình sản xuất vật chất",
      "Mối quan hệ giữa con người với đối tượng lao động",
      "Mối quan hệ giữa con người với công cụ lao động",
      "Mối quan hệ giữa con người với tư liệu sản xuất"
    ],
    "a": "A"
  },
  {
    "n": 336,
    "q": "Trong quan hệ sản xuất, quan hệ sở hữu về tư liệu sản xuất có vai trò:",
    "o": [
      "Quy định địa vị kinh tế - xã hội của các tập đoàn người trong sản xuất",
      "Quy định địa vị kinh tế - xã hội của các tầng lớp trong sản xuất",
      "Quy định địa vị xã hội của các giai cấp trong xã hội",
      "Quy định địa vị xã hội của các giai cấp và tầng lớp lao động"
    ],
    "a": "A"
  },
  {
    "n": 337,
    "q": "Quy luật chi phối sự vận động và phát triển của các phương thức sản xuất trong lịch sử:",
    "o": [
      "Quy luật đấu tranh giai cấp",
      "Quy luật thống nhất và đấu tranh giữa các mặt đối lập",
      "Quy luật về sự phù hợp của quan hệ sản xuất với trình độ phát triển của lực lượng sản xuất.",
      "Quy luật phủ định của phủ định"
    ],
    "a": "C"
  },
  {
    "n": 338,
    "q": "Nguyên nhân dẫn đến sự thay thế các quan hệ sản xuất trong lịch sử:",
    "o": [
      "Sự phát triển của lực lượng sản xuất về tính chất và trình độ",
      "Do ý muốn chủ quan của con người",
      "Do chính bản thân quan hệ sản xuất",
      "Do chế độ chính trị"
    ],
    "a": "A"
  },
  {
    "n": 339,
    "q": "Theo C. Mác và Ph. Ăngghen, quá trình thay thế các hình thức sở hữu tư liệu sản xuất phụ thuộc vào:",
    "o": [
      "Trình độ của công cụ sản xuất",
      "Trình độ kỹ thuật sản xuất",
      "Trình độ phân công lao động xã hội",
      "Trình độ phát triển của lực lượng sản xuất"
    ],
    "a": "D"
  },
  {
    "n": 340,
    "q": "Thực trạng phát triển nhất định của lực lượng sản xuất tất yếu đòi hỏi sự phù hợp tương ứng khách quan của:",
    "o": [
      "Quan hệ sở hữu đối với tư liệu sản xuất",
      "Quan hệ trong tổ chức - quản lý quá trình sản xuất",
      "Quan hệ trong phân phối kết quả của quá trình sản xuất",
      "Quan hệ sản xuất"
    ],
    "a": "D"
  },
  {
    "n": 341,
    "q": "Khi lực lượng sản xuất quyết định sự ra đời của một kiểu quan hệ sản xuất mới trong lịch sử thì :",
    "o": [
      "Quyết định nội dung và tính chất của quan hệ sản xuất",
      "Quyết định sức mua bán của hàng hóa",
      "Quyết định sự phát triển của nền kinh tế",
      "Quyết định sự ổn định về mặt chính trị của một quốc gia"
    ],
    "a": "A"
  },
  {
    "n": 342,
    "q": "Sự thay thế và phát triển của các phương thức sản xuất phản ánh:",
    "o": [
      "Xu hướng tất yếu khách quan của quá trình phát triển xã hội loài người từ trình độ thấp đến trình độ ngày càng cao hơn.",
      "Mong muốn chủ quan của giai cấp thống trị xã hội về kinh tế.",
      "Mong muốn chủ quan của các giai cấp, tầng lớp nhân dân lao động trong xã hội.",
      "Xu hướng vận động và biến đổi của quá trình sản xuất"
    ],
    "a": "A"
  },
  {
    "n": 343,
    "q": "Yếu tố quyết định nhất đến sự biến đổi của quan hệ sản xuất là:",
    "o": [
      "Sự phong phú của đối tượng lao động",
      "Công cụ lao động hiện đại",
      "Trình độ phát triển của lực lượng sản xuất",
      "Trình độ của người lao động."
    ],
    "a": "C"
  },
  {
    "n": 344,
    "q": "Lực lượng sản xuất là nhân tố cơ bản, tất yếu tạo thành:",
    "o": [
      "Cơ sở hạ tầng của xã hội",
      "Kiến trúc thượng tầng của xã hội",
      "Nội dung vật chất của quá trình sản xuất",
      "Hình thức xã hội của quá trình sản xuất"
    ],
    "a": "C"
  },
  {
    "n": 345,
    "q": "Quan hệ sản xuất đóng vai trò là:",
    "o": [
      "Yếu tố quyết định trong phương thức sản xuất.",
      "Nội dung vật chất của quá trình sản xuất",
      "Nội dung tinh thần của quá trình sản xuất",
      "Hình thức xã hội của quá trình sản xuất"
    ],
    "a": "D"
  },
  {
    "n": 346,
    "q": "Hình thức xã hội của quá trình sản xuất là:",
    "o": [
      "Quan hệ sở hữu đối với tư liệu sản xuất",
      "Quan hệ trong tổ chức - quản lý quá trình sản xuất",
      "Quan hệ trong phân phối kết quả của quá trình sản xuất",
      "Quan hệ sản xuất"
    ],
    "a": "D"
  },
  {
    "n": 347,
    "q": "Vai trò của quan hệ sản xuất đối với sự phát triển của lực lượng sản xuất biểu hiện:",
    "o": [
      "Quan hệ sản xuất phụ thuộc hoàn toàn vào thực trạng phát triển của lực lượng sản xuất",
      "Quan hệ sản xuất luôn luôn tác động tích cực đến sự phát triển của lực lượng sản xuất",
      "Quan hệ sản xuất luôn luôn tác động tiêu cực đến sự phát triển của lực lượng sản xuất",
      "Nếu quan hệ sản xuất phù hợp với thực trạng phát triển của lực lượng sản xuất sẽ có tác dụng tích cực và ngược lại nếu không phù hợp sẽ có tác dụng tiêu cực"
    ],
    "a": "D"
  },
  {
    "n": 348,
    "q": "Theo chủ nghĩa duy vật lịch sử “Sự phù hợp của quan hệ sản xuất với trình độ phát triển của lực lượng sản xuất” là:",
    "o": [
      "Đòi hỏi khách quan của nền sản xuất",
      "Không cần thiết",
      "Vật cản trong quá trình phát triển lực lượng sản xuất",
      "Ánh sáng trong phát triển xã hội"
    ],
    "a": "A"
  },
  {
    "n": 349,
    "q": "Sự tác động của quan hệ sản xuất đối với lực lượng sản xuất diễn ra theo những chiều hướng:",
    "o": [
      "Thúc đẩy hoặc kìm hãm sự phát triển của lực lượng sản xuất",
      "Mâu thuẫn với sự phát triển của lực lượng sản xuất",
      "Đối lập với sự phát triển của lực lượng sản xuất",
      "Cùng chiều với sự phát triển của lực lượng sản xuất"
    ],
    "a": "A"
  },
  {
    "n": 350,
    "q": "Quan điểm: “Trong trạng thái vận động của mâu thuẫn biện chứng giữa lực lượng sản xuất và quan hệ sản xuất diễn ra từ phù hợp đến không phù hợp, rồi đến sự phù hợp mới ở trình độ cao hơn” là của:",
    "o": [
      "Chủ nghĩa duy tâm tôn giáo",
      "Chủ nghĩa duy vật",
      "Chủ nghĩa siêu hình",
      "Chủ nghĩa duy vật lịch sử"
    ],
    "a": "D"
  },
  {
    "n": 351,
    "q": "“Quan hệ giai cấp quyết định khuynh hướng phát triển và tính chất của dân tộc là quan điểm” là của:",
    "o": [
      "Chủ nghĩa duy vật lịch sử",
      "Chủ nghĩa duy tâm tôn giáo",
      "Chủ nghĩa duy vật",
      "Chủ nghĩa siêu hình"
    ],
    "a": "A"
  },
  {
    "n": 352,
    "q": "Cơ sở hạ tầng là khái niệm dùng để chỉ:",
    "o": [
      "Toàn bộ đất đai, máy móc, phương tiện để sản xuất",
      "Toàn bộ những quan hệ sản xuất của một xã hội trong sự vận động hiện thực của chúng hợp thành cơ cấu kinh tế của xã hội đó",
      "Toàn bộ cơ sở hạ tầng vật chất - kỹ thuật của một khu dân cư nhất định",
      "Toàn bộ những thành phần kinh tế của một xã hội nhất định"
    ],
    "a": "B"
  },
  {
    "n": 353,
    "q": "Cấu trúc của cơ sở hạ tầng bao gồm:",
    "o": [
      "Quan hệ sản xuất thống trị; quan hệ sản xuất tàn dư; quan hệ sản xuất mầm mống",
      "Quan hệ sản xuất mầm mống và quan hệ sản xuất tàn dư của xã hội cũ",
      "Quan hệ sở hữu tư liệu sản xuất và quan hệ mua bán hàng hóa sản xuất",
      "Quan hệ sản xuất thống trị và quan hệ sản xuất là mầm mống của xã hội tương lai"
    ],
    "a": "A"
  },
  {
    "n": 354,
    "q": "Quan hệ giữ vai trò là đặc trưng cho chế độ kinh tế của một xã hội nhất định trong cơ sở hạ tầng là:",
    "o": [
      "Quan hệ sở hữu tư liệu sản xuất",
      "Quan hệ sản xuất thống trị",
      "Quan hệ sản xuất tàn dư",
      "Quan hệ sản xuất mầm mống"
    ],
    "a": "B"
  },
  {
    "n": 355,
    "q": "Khái niệm kiến trúc thượng tầng dùng để chỉ:",
    "o": [
      "Toàn bộ những quan điểm, tư tưởng xã hội với những thiết chế xã hội tương ứng cùng những quan hệ nội tại của thượng tầng hình thành trên một cơ sở hạ tầng.",
      "Toàn bộ hệ thống kết cấu các hình thái ý thức xã hội (hình thái ý thức chính trị, pháp quyền, tôn giáo…)",
      "Toàn bộ hệ thống các thiết chế chính trị - xã hội (nhà nước, chính đảng, các đoàn thể chính trị xã hội...)",
      "Toàn bộ những quan hệ sản xuất hợp thành cơ cấu kinh tế của một xã hội nhất định."
    ],
    "a": "A"
  },
  {
    "n": 356,
    "q": "Xét đến cùng, nguyên nhân của những biến đổi từ cơ sở hạ tầng dẫn tới những biến đổi trong kiến trúc thượng tầng là do:",
    "o": [
      "Sự phát triển của lực lượng sản xuất",
      "Sự phát triển của quan hệ sản xuất",
      "Ý thức chủ quan của con người",
      "Sự phát triển của điều kiện vật chất"
    ],
    "a": "A"
  },
  {
    "n": 357,
    "q": "Trong xã hội có đối kháng giai cấp, sự biến đổi của cơ sở hạ tầng dẫn tới những biến đổi trong kiến trúc thượng tầng tất yếu phải:",
    "o": [
      "Thông qua vai trò của con người",
      "Thông qua đấu tranh giai cấp",
      "Thông qua cách mạng xã hội",
      "Thông qua đấu tranh giai cấp và cách mạng xã hội"
    ],
    "a": "D"
  },
  {
    "n": 358,
    "q": "Tính chất phụ thuộc của kiến trúc thượng tầng vào cơ sở hạ tầng có nguyên nhân từ:",
    "o": [
      "Tính tất yếu kinh tế đối với toàn bộ các lĩnh vực sinh hoạt của xã hội",
      "Tính tất yếu của tồn tại xã hội đối với ý thức xã hội",
      "Kiến trúc thượng tầng nảy sinh trên cơ sở hạ tầng",
      "Kiến trúc thượng tầng là cái phản ánh cơ sở hạ tầng"
    ],
    "a": "A"
  },
  {
    "n": 359,
    "q": "Nhân tố trong kiến trúc thượng tầng có tác động trực tiếp nhất và mạnh mẽ nhất tới cơ sở hạ tầng kinh tế của xã hội là:",
    "o": [
      "Các chính đảng",
      "Nhà nước",
      "Các đoàn thể chính trị - xã hội",
      "Giáo hội"
    ],
    "a": "B"
  },
  {
    "n": 360,
    "q": "Giai cấp nắm quyền lực nhà nước trong kiến trúc thượng tầng là:",
    "o": [
      "Giai cấp nắm giữ quyền sở hữu tư liệu sản xuất của xã hội",
      "Giai cấp chiếm số lượng đông đảo trong xã hội",
      "Giai cấp thúc đẩy sự tiến bộ xã hội thông qua hoạt động của mình",
      "Giai cấp tiến bộ của xã hội"
    ],
    "a": "A"
  },
  {
    "n": 361,
    "q": "Thực chất của quan hệ biện chứng giữa cơ sở hạ tầng và kiến trúc thượng tầng là:",
    "o": [
      "Quan hệ giữa đời sống vật chất và đời sống tinh thần của xã hội",
      "Quan hệ giữa kinh tế và chính trị",
      "Quan hệ giữa vật chất và tinh thần",
      "Quan hệ giữa tồn tại xã hội với ý thức xã hội"
    ],
    "a": "B"
  },
  {
    "n": 362,
    "q": "Cấu trúc của một hình thái kinh tế - xã hội gồm các yếu tố cơ bản:",
    "o": [
      "Lĩnh vực vật chất và lĩnh vực tinh thần",
      "Cơ sở hạ tầng và kiến trúc thượng tầng",
      "Quan hệ sản xuất, lực lượng sản xuất và kiến trúc thượng tầng",
      "Quan hệ sản xuất, cơ sở hạ tầng và kiến trúc thượng tầng"
    ],
    "a": "C"
  },
  {
    "n": 363,
    "q": "Nhân tố giữ vai trò quyết định đến quá trình thay thế nhau của các hình thái kinh tế - xã hội trong lịch sử nhân loại là:",
    "o": [
      "Sự tác động của các quy luật khách quan",
      "Sự tác động của các nhân tố chủ quan",
      "Sự tác động của tương quan lực lượng chính trị của các giai cấp, tầng lớp xã hội, truyền thống văn hóa của mỗi cộng đồng người",
      "Sự tác động của tình hình quốc tế đối với tiến trình phát triển của mỗi cộng đồng người trong lịch sử"
    ],
    "a": "A"
  },
  {
    "n": 364,
    "q": "Nguồn gốc sâu xa của sự vận động phát triển của xã hội là ở:",
    "o": [
      "Sự phát triển của kiến trúc thượng tầng",
      "Sự phát triển của cơ sở hạ tầng",
      "Sự phát triển của quan hệ sản xuất",
      "Sự phát triển của lực lượng sản xuất"
    ],
    "a": "D"
  },
  {
    "n": 365,
    "q": "Tiêu chuẩn khách quan để phân biệt các thời đại kinh tế khác nhau trong lịch sử là:",
    "o": [
      "Kiến trúc thượng tầng",
      "Cơ sở hạ tầng",
      "Quan hệ sản xuất",
      "Lực lượng sản xuất"
    ],
    "a": "D"
  },
  {
    "n": 366,
    "q": "Tiêu chuẩn quan trọng nhất để phân biệt bản chất các chế độ xã hội khác nhau trong lịch sử là:",
    "o": [
      "Cơ sở hạ tầng",
      "Quan hệ sản xuất",
      "Kiến trúc thượng tầng",
      "Lực lượng sản xuất"
    ],
    "a": "B"
  },
  {
    "n": 367,
    "q": "Hạt nhân của chủ nghĩa duy vật lịch sử là:",
    "o": [
      "Lý luận hình thái kinh tế - xã hội",
      "Quy luật quan hệ sản xuất phù hợp với trình độ phát triển của lực lượng sản xuất.",
      "Biện chứng của cơ sở hạ tầng và kiến trúc thượng tầng",
      "Nguyên lý tồn tại xã hội quyết định ý thức xã hội"
    ],
    "a": "A"
  },
  {
    "n": 368,
    "q": "Điều kiện cho sự phát triển “bỏ qua” một hay một vài hình thái kinh tế - xã hội nhất định trong lịch sử:",
    "o": [
      "Điều kiện khách quan nhất định",
      "Điều kiện chủ quan nhất định",
      "Điều kiện khách quan của thời đại và nhân tố chủ quan của mỗi quốc gia, dân tộc",
      "Theo ý muốn của giai cấp thống trị xã hội"
    ],
    "a": "C"
  },
  {
    "n": 369,
    "q": "Thực chất của sự phân hóa những con người trong một cộng đồng xã hội thành các giai cấp khác nhau, đối lập nhau là:",
    "o": [
      "Do mức sống (mức thu nhập) khác nhau",
      "Do có sự khác nhau và đối lập nhau về địa vị của họ trong một chế độ kinh tế - xã hội nhất định",
      "Do nghề nghiệp và sở thích khác nhau",
      "Do có màu da, sắc tộc khác nhau"
    ],
    "a": "B"
  },
  {
    "n": 370,
    "q": "Nguyên nhân sâu xa của sự phân hóa giai cấp trong xã hội là:",
    "o": [
      "Do tình trạng phát triển của lực lượng sản xuất làm cho năng suất lao động tăng lên, xuất hiện “của dư”",
      "Do sự ra đời và tồn tại của chế độ chiếm hữu tư nhân về tư liệu sản xuất, đặc biệt là đối với tư liệu sản xuất chủ yếu của xã hội",
      "Do sự tác động của nhân tố bạo lực",
      "Do sự tác động của các quy luật kinh tế phân hóa những người sản xuất hàng hóa trong nội bộ cộng đồng xã hội"
    ],
    "a": "A"
  },
  {
    "n": 371,
    "q": "Nguyên nhân trực tiếp dẫn đến sự ra đời của giai cấp trong xã hội là:",
    "o": [
      "Xã hội xuất hiện chế độ tư hữu về tư liệu sản xuất",
      "Do mức sống, mức thu nhập khác nhau",
      "Sự phát triển của lực lượng sản xuất",
      "Sự phát triển của công cụ lao động"
    ],
    "a": "A"
  },
  {
    "n": 372,
    "q": "Sự phân chia một xã hội thành giai cấp trước hết là do:",
    "o": [
      "Nguyên nhân kinh tế",
      "Nguyên nhân chính trị",
      "Nguyên nhân tâm lý",
      "Nguyên nhân tư tưởng"
    ],
    "a": "A"
  },
  {
    "n": 373,
    "q": "Sự khác nhau về địa vị của những tập đoàn người to lớn trong một hệ thống sản xuất xã hội nhất định trong lịch sử là do:",
    "o": [
      "Khác nhau về vai trò của họ trong tổ chức lao động xã hội và khác nhau về cách thức hưởng thụ và phần của cải xã hội ít hoặc nhiều mà họ được hưởng",
      "Khác nhau về quan hệ của họ trong xã hội; khác nhau về vai trò của họ trong tổ chức lao động xã hội và khác nhau về cách thức hưởng thụ và phần của cải xã hội ít hoặc nhiều mà họ được hưởng",
      "Khác nhau về vai trò trong sản xuất; khác nhau về vai trò của họ trong tổ chức lao động xã hội và khác nhau về cách thức hưởng thụ và phần của cải xã hội ít hoặc nhiều mà họ được hưởng",
      "Khác nhau về quan hệ của họ đối với tư liệu sản xuất; khác nhau về vai trò của họ trong tổ chức lao động xã hội và khác nhau về cách thức hưởng thụ và phần của cải xã hội ít hoặc nhiều mà họ được hưởng"
    ],
    "a": "D"
  },
  {
    "n": 374,
    "q": "Đặc trưng cơ bản nhất quyết định địa vị của những tập đoàn người to lớn trong một hệ thống sản xuất xã hội nhất định trong lịch sử là:",
    "o": [
      "Quan hệ của họ đối với tư liệu sản xuất",
      "Vai trò của họ trong tổ chức lao động xã hội",
      "Cách thức hưởng thụ và phần của cải xã hội ít hoặc nhiều mà họ được hưởng",
      "Các đặc trưng có vai trò như nhau"
    ],
    "a": "A"
  },
  {
    "n": 375,
    "q": "Kết cấu xã hội - giai cấp trong xã hội có giai cấp thường gồm:",
    "o": [
      "Các giai cấp cơ bản và các tầng lớp trung gian",
      "Các giai cấp cơ bản và các giai cấp không cơ bản",
      "Hai giai cấp cơ bản, những giai cấp không cơ bản và các tầng lớp trung gian",
      "Các giai cấp đối kháng trong xã hội"
    ],
    "a": "C"
  },
  {
    "n": 376,
    "q": "Cơ sở để xác định các giai cấp theo quan điểm của triết học Mác - Lênin:",
    "o": [
      "Quan hệ sản xuất",
      "Lực lượng sản xuất",
      "Phương thức sản xuất",
      "Cơ sở hạ tầng"
    ],
    "a": "A"
  },
  {
    "n": 377,
    "q": "Mâu thuẫn đối kháng giữa các giai cấp là do:",
    "o": [
      "Sự khác nhau về tư tưởng, lối sống.",
      "Sự đối lập về lợi ích cơ bản - lợi ích kinh tế.",
      "Sự khác nhau giữa giàu và nghèo.",
      "Sự khác nhau về mức thu nhập."
    ],
    "a": "B"
  },
  {
    "n": 378,
    "q": "Các cuộc đấu tranh giai cấp trong xã hội được biểu hiện dưới hình thức:",
    "o": [
      "Đấu tranh kinh tế; đấu tranh chính trị, tư tưởng; đấu tranh dân tộc, tôn giáo, văn hóa",
      "Đấu tranh kinh tế; đấu tranh chính trị; đấu tranh dân tộc",
      "Đấu tranh giai cấp; đấu tranh chính trị; đấu tranh tư tưởng",
      "Đấu tranh tư tưởng; đấu tranh chính trị; đấu tranh dân tộc"
    ],
    "a": "A"
  },
  {
    "n": 379,
    "q": "Đấu tranh giai cấp là tất yếu khách quan vì:",
    "o": [
      "Do những mâu thuẫn không thể điều hòa được giữa giai cấp thống trị và giai cấp bị trị",
      "Do lịch sử phát triển của nền sản xuất xã hội",
      "Do nhu cầu tiêu dùng của con người tăng",
      "Do công cụ lao động phát triển"
    ],
    "a": "A"
  },
  {
    "n": 380,
    "q": "Vấn đề trung tâm và cơ bản của cuộc đấu tranh giai cấp trong xã hội là:",
    "o": [
      "Giành lấy tư liệu sản xuất",
      "Chiếm giữ quyền lực nhà nước",
      "Chiếm giữ quyền lực kinh tế",
      "Giành lấy vị trí trong sản xuất"
    ],
    "a": "B"
  },
  {
    "n": 381,
    "q": "Đấu tranh giai cấp, xét đến cùng là nhằm:",
    "o": [
      "Phát triển sản xuất",
      "Giải quyết mâu thuẫn giai cấp",
      "Lật đổ sự áp bức của giai cấp thống trị bóc lột",
      "Giành lấy chính quyền nhà nước"
    ],
    "a": "A"
  },
  {
    "n": 382,
    "q": "Vai trò của đấu tranh giai cấp trong lịch sử nhân loại:",
    "o": [
      "Là động lực cơ bản của sự phát triển xã hội",
      "Là một động lực cơ bản của sự phát triển xã hội trong điều kiện xã hội có phân hóa thành đối kháng giai cấp",
      "Thay thế các hình thái kinh tế - xã hội từ thấp đến cao",
      "Lật đổ ách thống trị của giai cấp thống trị"
    ],
    "a": "B"
  },
  {
    "n": 383,
    "q": "Mâu thuẫn đối kháng giữa các giai cấp là do:",
    "o": [
      "Sự khác nhau về tư tưởng, lối sống",
      "Sự đối lập về lợi ích căn bản - lợi ích kinh tế",
      "Sự khác nhau giữa giàu và nghèo",
      "Sự khác nhau về mức thu nhập"
    ],
    "a": "B"
  },
  {
    "n": 384,
    "q": "Trong đấu tranh giai cấp, liên minh giai cấp là vấn đề có ý nghĩa:",
    "o": [
      "Cực kỳ quan trọng",
      "Quan trọng",
      "Không quan trọng",
      "Không có vai trò gì"
    ],
    "a": "A"
  },
  {
    "n": 385,
    "q": "Trong đấu tranh giai cấp, cơ sở của liên minh giai cấp là:",
    "o": [
      "Sự thống nhất về lợi ích kinh tế",
      "Sự thống nhất về lợi ích vật chất",
      "Sự thống nhất về lợi ích chính trị",
      "Sự thống nhất về lợi ích cơ bản"
    ],
    "a": "D"
  },
  {
    "n": 386,
    "q": "Cuộc đấu tranh giai cấp của giai cấp vô sản được chia thành những giai đoạn:",
    "o": [
      "Giai đoạn trước khi giành chính quyền",
      "Giai đoạn sau khi giành chính quyền",
      "Giai đoạn trước khi giành chính quyền và sau khi giành chính quyền",
      "Giai đoạn chuẩn bị cho cuộc đấu tranh và giai đoạn xây dựng chính trị"
    ],
    "a": "C"
  },
  {
    "n": 387,
    "q": "Khi chưa giành được chính quyền, cuộc đấu tranh giai cấp của giai cấp vô sản gồm những hình thức:",
    "o": [
      "Đấu tranh kinh tế, đấu tranh chính trị, đấu tranh tư tưởng",
      "Đấu tranh giai cấp và đấu tranh chính trị - xã hội",
      "Đấu tranh dân tộc, đấu tranh chính trị, đấu tranh tư tưởng",
      "Đấu tranh kinh tế, đấu tranh xã hội, đấu tranh tư tưởng"
    ],
    "a": "A"
  },
  {
    "n": 388,
    "q": "Giai cấp - dân tộc với nhân loại có:",
    "o": [
      "Mối quan hệ lợi ích",
      "Mối quan hệ sâu sắc",
      "Mối quan hệ biện chứng",
      "Mối quan hệ cộng hưởng"
    ],
    "a": "C"
  },
  {
    "n": 389,
    "q": "Sự ra đời và tồn tại của nhà nước là do:",
    "o": [
      "Kết quả của cuộc đấu tranh giai cấp trong xã hội có đối kháng giai cấp",
      "Mong muốn của quần chúng nhân dân lao động",
      "Ý muốn chủ quan của giai cấp thống trị xã hội",
      "Là nguyện vọng của mỗi quốc gia dân tộc"
    ],
    "a": "A"
  },
  {
    "n": 390,
    "q": "Bản chất của nhà nước là:",
    "o": [
      "Lực lượng điều hòa sự xung đột giai cấp",
      "Lực lượng bảo vệ quyền lợi cho mọi giai cấp, tầng lớp xã hội",
      "Bộ máy của một giai cấp này dùng để trấn áp một giai cấp khác",
      "Bộ máy quản lý những hoạt động chung vì sự tồn tại của xã hội"
    ],
    "a": "C"
  },
  {
    "n": 391,
    "q": "Kiểu nhà nước được V.I.Lênin gọi là nhà nước “nửa nhà nước”, “nhà nước không còn nguyên nghĩa” là:",
    "o": [
      "Nhà nước chủ nô",
      "Nhà nước phong kiến",
      "Nhà nước tư sản",
      "Nhà nước vô sản"
    ],
    "a": "D"
  },
  {
    "n": 392,
    "q": "Nhà nước đầu tiên trong lịch sử là kiểu nhà nước:",
    "o": [
      "Nhà nước chủ nô quý tộc",
      "Nhà nước vô sản",
      "Nhà nước phong kiến",
      "Nhà nước tư sản"
    ],
    "a": "A"
  },
  {
    "n": 393,
    "q": "Về bản chất, nhà nước là:",
    "o": [
      "Một bộ máy tổ chức quyền lực và thực thi quyền lực đặc biệt của xã hội trong điều kiện xã hội có đối kháng giai cấp",
      "Hệ thống tổ chức đại biểu cho quyền lực chung của xã hội để quản lý, điều khiển mọi hoạt động của xã hội và công dân",
      "Một thiết chế quyền lực trong hệ thống kiến trúc thượng tầng của xã hội",
      "Một tổ chức chính trị của giai cấp thống trị về mặt kinh tế nhằm bảo vệ trật tự hiện hành và đàn áp sự phản kháng của các giai cấp khác"
    ],
    "a": "D"
  },
  {
    "n": 394,
    "q": "Nhà nước là của:",
    "o": [
      "Các tầng lớp trong xã hội",
      "Giai cấp thống trị về kinh tế",
      "Giai cấp bị thống trị",
      "Các giai cấp cơ bản và không cơ bản"
    ],
    "a": "B"
  },
  {
    "n": 395,
    "q": "Nhà nước có:",
    "o": [
      "Hai đặc trưng cơ bản",
      "Ba đặc trưng cơ bản",
      "Bốn đặc trưng cơ bản",
      "Năm đặc trưng cơ bản"
    ],
    "a": "B"
  },
  {
    "n": 396,
    "q": "Cách mạng xã hội là:",
    "o": [
      "Sự thay đổi thể chế chính trị này bằng thể chế chính trị khác",
      "Sự thay đổi thể chế kinh tế này bằng thể chế kinh tế khác",
      "Phương thức chuyển từ một hình thái kinh tế - xã hội lỗi thời lên hình thái kinh tế - xã hội mới có trình độ phát triển cao hơn",
      "Sự biến tranh giành quyền lực nhà nước giữa các lực lượng chính trị với chủ trương không thay đổi chế độ hiện thời"
    ],
    "a": "C"
  },
  {
    "n": 397,
    "q": "Nguyên nhân sâu xa nhất của cách mạng xã hội là:",
    "o": [
      "Nguyên nhân chính trị",
      "Nguyên nhân kinh tế",
      "Nguyên nhân tư tưởng",
      "Nguyên nhân tâm lý"
    ],
    "a": "B"
  },
  {
    "n": 398,
    "q": "Quan điểm của chủ nghĩa duy vật lịch sử:",
    "o": [
      "Giành chính quyền không phải là vấn đề cơ bản của mọi cuộc cách mạng xã hội",
      "Cách mạng xã hội là bước chuyển vĩ đại đời sống xã hội về kinh tế",
      "Cách mạng xã hội là phương thức thay thế từ hình thái kinh tế - xã hội này sang hình thái kinh tế - xã hội khác cao hơn",
      "Cách mạng xã hội không phải là đỉnh cao của cuộc đấu tranh giai cấp"
    ],
    "a": "C"
  },
  {
    "n": 399,
    "q": "Kết quả cuối cùng của những cuộc cách mạng xã hội - đỉnh cao của những cuộc đấu tranh giai cấp trong lịch sử nhân loại:",
    "o": [
      "Sự ra đời của lực lượng sản xuất mới",
      "Sự ra đời của quan hệ sản xuất mới",
      "Sự ra đời của phương thức sản xuất mới",
      "Sự ra đời của chế độ xã hội mới"
    ],
    "a": "C"
  },
  {
    "n": 400,
    "q": "Vai trò của cách mạng xã hội đối với sự phát triển của xã hội có đối kháng giai cấp:",
    "o": [
      "Là động lực duy nhất của sự phát triển xã hội",
      "Là một trong những phương thức, động lực của sự phát triển xã hội",
      "Là khuynh hướng chung của sự phát triển xã hội",
      "Là cơ chế để thay đổi chính quyền nhà nước"
    ],
    "a": "B"
  },
  {
    "n": 401,
    "q": "Mục tiêu của cách mạng Việt Nam:",
    "o": [
      "Giải phóng dân tộc và giải phóng giai cấp",
      "Lật đổ xã hội phong kiến và đánh đuổi đế quốc xâm lược",
      "Độc lập dân tộc gắn liền với chủ nghĩa xã hội",
      "Giành độc lập dân tộc và tiến lên chủ nghĩa cộng sản"
    ],
    "a": "C"
  },
  {
    "n": 402,
    "q": "“Bản chất của Nhà nước pháp quyền xã hội chủ nghĩa Việt Nam” là:",
    "o": [
      "Nhà nước của các giai cấp",
      "Nhà nước của giai cấp công nhân",
      "Nhà nước của nhân dân, do nhân dân và vì nhân dân",
      "Nhà nước của giai cấp nông dân"
    ],
    "a": "C"
  },
  {
    "n": 403,
    "q": "Đường lối, quan điểm của Đảng Cộng sản Việt Nam là một bộ phận thuộc về:",
    "o": [
      "Lực lượng sản xuất",
      "Quan hệ sản xuất",
      "Cơ sở hạ tầng",
      "Kiến trúc thượng tầng"
    ],
    "a": "D"
  },
  {
    "n": 404,
    "q": "Vai trò sáng tạo lịch sử được quyết định bởi:",
    "o": [
      "Các nhà khoa học",
      "Quần chúng nhân dân",
      "Vĩ nhân, lãnh tụ",
      "Không do ai quyết định vì nó diễn ra theo quy luật tự nhiên"
    ],
    "a": "B"
  },
  {
    "n": 405,
    "q": "Lực lượng căn bản và chủ chốt của quần chúng nhân dân là:",
    "o": [
      "Những người lao động sản xuất ra của cải vật chất",
      "Những người lao động sản xuất ra giá trị tinh thần",
      "Những người đang hoạt động trong các lĩnh vực khoa học",
      "Những người lao động sản xuất ra của cải vật chất và tinh thần"
    ],
    "a": "D"
  },
  {
    "n": 406,
    "q": "Cuộc cách mạng xã hội lần thứ hai trong lịch sử đã thực hiện bước chuyển xã hội từ:",
    "o": [
      "Hình thái kinh tế - xã hội chiếm hữu nô lệ lên hình thái kinh tế - xã hội phong kiến",
      "Hình thái kinh tế - xã hội phong kiến lên hình thái kinh tế - xã hội tư bản chủ nghĩa",
      "Hình thái kinh tế - xã hội tư bản lên hình thái kinh tế - xã hội cộng sản chủ nghĩa",
      "Hình thái kinh tế - xã hội cộng sản nguyên thủy lên hình thái kinh tế - xã hội chiếm hữu nô lệ"
    ],
    "a": "A"
  },
  {
    "n": 407,
    "q": "Phạm trù hình thái kinh tế - xã hội đã chỉ rõ động lực phát triển của lịch sử xã hội là:",
    "o": [
      "Do lực lượng siêu nhiên thần bí chi phối",
      "Do lực lượng tinh thần chi phối",
      "Do lực lượng tinh thần và lực lượng siêu nhiên bên ngoài con người",
      "Do hoạt động thực tiễn của con người mà trước hết là thực tiễn sản xuất vật chất"
    ],
    "a": "D"
  },
  {
    "n": 408,
    "q": "Giữa lãnh tụ và quần chúng nhân dân có mối quan hệ:",
    "o": [
      "Quan hệ chi phối",
      "Quan hệ thống nhất biện chứng",
      "Quan hệ phụ thuộc",
      "Quan hệ lợi ích"
    ],
    "a": "B"
  },
  {
    "n": 409,
    "q": "Khái niệm “tồn tại xã hội” dùng để chỉ:",
    "o": [
      "Phương thức sản xuất của xã hội",
      "Điều kiện kinh tế của xã hội",
      "Toàn bộ sinh hoạt vật chất và những điều kiện sinh hoạt vật chất của xã hội",
      "Dân số và mật độ dân cư"
    ],
    "a": "C"
  },
  {
    "n": 410,
    "q": "C.Mác viết:“cái cối xay quay bằng tay đưa lại xã hội có lãnh chúa phong kiến, cái cối xay chạy bằng hơi nước đưa lại xã hội tư bản công nghiệp”. Câu nói trên phản ánh:",
    "o": [
      "Vai trò quyết định của quan hệ sản xuất đối với lực lượng sản xuất",
      "Vai trò quyết định của lực lượng sản xuất đối với quan hệ sản xuất",
      "Lực lượng sản xuất và quan hệ sản xuất tồn tại độc lập",
      "Lực lượng sản xuất và quan hệ sản xuất tồn tại mâu thuẫn với nhau"
    ],
    "a": "B"
  },
  {
    "n": 411,
    "q": "Các yếu tố cấu thành tồn tại xã hội bao gồm:",
    "o": [
      "Phương thức sản xuất; điều kiện tự nhiên và hoàn cảnh địa lý; dân số và mật độ dân cư",
      "Điều kiện tự nhiên và hoàn cảnh địa lý; dân số và mật độ dân cư",
      "Phương thức sản xuất, dân số và mật độ dân cư",
      "Phương thức sản xuất; điều kiện tự nhiên và hoàn cảnh địa lý"
    ],
    "a": "A"
  },
  {
    "n": 412,
    "q": "Yếu tố đóng vai trò cơ bản nhất trong tồn tại xã hội là:",
    "o": [
      "Phương thức sản xuất",
      "Điều kiện tự nhiên và hoàn cảnh địa lý",
      "Dân số và mật độ dân cư",
      "Lực lượng sản xuất"
    ],
    "a": "A"
  },
  {
    "n": 413,
    "q": "Khái niệm “ý thức xã hội” dùng để chỉ:",
    "o": [
      "Mặt tinh thần của đời sống xã hội và là bộ phận hợp thành của văn hóa tinh thần của xã hội",
      "Đời sống tinh thần của xã hội",
      "Ý thức của con người trong xã hội",
      "Đời sống tâm linh của con người"
    ],
    "a": "A"
  },
  {
    "n": 414,
    "q": "Các nhà kinh điển của chủ nghĩa Mác - Lênin cho rằng:",
    "o": [
      "Đời sống tinh thần của xã hội hình thành và phát triển đồng thời, độc lập với đời sống vật chất",
      "Đời sống tinh thần của xã hội hình thành và phát triển trên cơ sở của đời sống vật chất",
      "Đời sống tinh thần của xã hội hình thành trước và là cơ sở phát triển của đời sống vật chất",
      "Phải tìm nguồn gốc của tư tưởng, tâm lý xã hội trong bản thân nó, nghĩa là tìm trong đầu óc con người"
    ],
    "a": "B"
  },
  {
    "n": 415,
    "q": "Nguyên lý đánh dấu sự đối lập căn bản giữa thế giới quan duy vật và thế giới quan duy tâm về xã hội là:",
    "o": [
      "Nguyên lý vật chất quyết định ý thức",
      "Nguyên lý về mối liên hệ phổ biến",
      "Nguyên lý về sự phát triển",
      "Nguyên lý tồn tại xã hội quyết định ý thức xã hội"
    ],
    "a": "D"
  },
  {
    "n": 416,
    "q": "Những tư tưởng, những quan điểm được tổng hợp, được hệ thống hóa và khái quát hóa thành các học thuyết xã hội dưới dạng các khái niệm, các phạm trù và các quy luật, là:",
    "o": [
      "Ý thức chính trị",
      "Ý thức thẩm mỹ",
      "Ý thức lý luận",
      "Ý thức kinh nghiệm"
    ],
    "a": "C"
  },
  {
    "n": 417,
    "q": "Ý thức xã hội thông thường:",
    "o": [
      "Phản ánh một cách sinh động và trực tiếp các mặt khác nhau của cuộc sống hàng ngày của con người",
      "Phản ánh sâu sắc, chính xác, bao quát",
      "Phản ánh vẻ bề ngoài",
      "Phản ánh nội dung đời sống xã hội"
    ],
    "a": "A"
  },
  {
    "n": 418,
    "q": "Ý thức lý luận phản ánh hiện thực khách quan:",
    "o": [
      "Phản ánh một cách sinh động và trực tiếp",
      "Phản ánh sâu sắc, chính xác, bao quát và vạch ra được những mối liên hệ khách quan, bản chất, tất yếu mang tính quy luật",
      "Phản ánh vẻ bề ngoài",
      "Phản ánh nội dung đời sống xã hội"
    ],
    "a": "B"
  },
  {
    "n": 419,
    "q": "Phạm trù hình thái kinh tế - xã hội là phạm trù được áp dụng:",
    "o": [
      "Cho mọi xã hội trong lịch sử",
      "Cho xã hội cộng sản chủ nghĩa",
      "Cho xã hội tư bản chủ nghĩa",
      "Cho xã hội phong kiến"
    ],
    "a": "A"
  },
  {
    "n": 420,
    "q": "Hình thái ý thức chính trị xuất hiện:",
    "o": [
      "Trong xã hội có giai cấp và có nhà nước",
      "Trong xã hội cộng sản nguyên thủy",
      "Trong xã hội thị tộc, bộ lạc",
      "Trong xã hội tư bản chủ nghĩa"
    ],
    "a": "A"
  },
  {
    "n": 421,
    "q": "Đặc điểm phản ánh của tâm lý xã hội:",
    "o": [
      "Phản ánh sinh động, trực tiếp nhiều mặt cuộc sống hàng ngày của con người, thường xuyên chi phối cuộc sống đó",
      "Phản ánh hiện thực khách quan một cách khái quát, sâu sắc và chính xác, vạch ra các mối liên hệ bản chất của sự vật và hiện tượng",
      "Là sự phản ánh một cách trực tiếp và tự phát... cho nên nó chỉ ghi lại những gì nằm trên bề mặt của tồn tại xã hội",
      "Được hình thành một cách tự giác, có khả năng đi sâu vào bản chất các mối quan hệ xã hội"
    ],
    "a": "C"
  },
  {
    "n": 422,
    "q": "Đặc điểm của ý thức xã hội thông thường:",
    "o": [
      "Phản ánh sinh động, trực tiếp các mặt khác nhau của cuộc sống hàng ngày của con người",
      "Phản ánh hiện thực khách quan một cách khái quát, sâu sắc và chính xác, vạch ra các mối liên hệ bản chất của sự vật và hiện tượng",
      "Là sự phản ánh có tính chất tự phát, thường ghi lại những mặt bề ngoài của tồn tại xã hội",
      "Được hình thành một cách tự giác, có khả năng đi sâu vào bản chất các mối quan hệ xã hội"
    ],
    "a": "A"
  },
  {
    "n": 423,
    "q": "Trong xã hội có giai cấp, ý thức xã hội mang tính giai cấp là do:",
    "o": [
      "Sự truyền bá tư tưởng của giai cấp thống trị",
      "Các giai cấp có quan niệm khác nhau về giá trị",
      "Trình độ nhận thức của các giai cấp không như nhau",
      "Điều kiện sinh hoạt vật chất, địa vị và lợi ích của các giai cấp khác nhau"
    ],
    "a": "D"
  },
  {
    "n": 424,
    "q": "Vai trò của ý thức cá nhân đối với ý thức xã hội:",
    "o": [
      "Ý thức cá nhân là phương thức tồn tại và biểu hiện của ý thức xã hội",
      "Tổng số ý thức cá nhân bằng ý thức xã hội",
      "Ý thức cá nhân độc lập với ý thức xã hội",
      "Ý thức cá nhân quyết định ý thức xã hội"
    ],
    "a": "A"
  },
  {
    "n": 425,
    "q": "Các tính chất biểu hiện tính độc lập tương đối của ý thức xã hội:",
    "o": [
      "Tính lạc hậu, tính vượt trước",
      "Tính lệ thuộc, tính chất tiên tiến",
      "Tính vượt trước, tính linh hoạt",
      "Tính sáng tạo, tính kế thừa"
    ],
    "a": "A"
  },
  {
    "n": 426,
    "q": "Quan điểm, tư tưởng của xã hội là yếu tố thuộc phạm trù:",
    "o": [
      "Kiến trúc thượng tầng",
      "Quan hệ sản xuất",
      "Cơ sở hạ tầng",
      "Tồn tại xã hội"
    ],
    "a": "A"
  },
  {
    "n": 427,
    "q": "Theo quan điểm của chủ nghĩa duy vật lịch sử, con người với tư cách là “người”, được bắt đầu bằng tự phân biệt với súc vật ngay khi con người:",
    "o": [
      "Bắt đầu sản xuất ra những tư liệu sinh hoạt của mình",
      "Khi con người có ý thức",
      "Khi con người biết sử dụng lửa để nấu chín thức ăn",
      "Khi con người có ngôn ngữ"
    ],
    "a": "A"
  },
  {
    "n": 428,
    "q": "Vai trò của tồn tại xã hội trong quan hệ biện chứng với ý thức xã hội là:",
    "o": [
      "Ý thức xã hội là sự phản ánh tồn tại xã hội, phụ thuộc vào tồn tại xã hội",
      "Tồn tại xã hội quyết định sự biến đổi của ý thức xã hội",
      "Tồn tại xã hội làm thay đổi các hình thái ý thức xã hội một cách đơn giản trực tiếp",
      "Ý thức xã hội hoàn toàn phụ thuộc một cách thụ động vào tồn tại xã hội"
    ],
    "a": "B"
  },
  {
    "n": 429,
    "q": "Bản chất của con người được quyết định bởi:",
    "o": [
      "Những mối quan hệ xã hội",
      "Nỗ lực của mỗi cá nhân",
      "Giáo dục của gia đình và nhà trường",
      "Gen di truyền"
    ],
    "a": "A"
  },
  {
    "n": 430,
    "q": "Vai trò của mặt xã hội trong con người:",
    "o": [
      "Là tiền đề tồn tại của con người",
      "Cải tạo nâng cao mặt sinh vật",
      "Là đặc trưng bản chất để phân biệt con người với loài vật",
      "Tất cả các đáp án đều sai."
    ],
    "a": "C"
  },
  {
    "n": 431,
    "q": "Con người là thể thống nhất của các phương diện cơ bản:",
    "o": [
      "Sinh học và tâm lý",
      "Xã hội và tự nhiên",
      "Thể xác và tinh thần",
      "Sinh học và xã hội"
    ],
    "a": "D"
  },
  {
    "n": 432,
    "q": "Ngôn ngữ xuất hiện và phát triển nhờ yếu tố:",
    "o": [
      "Lao động",
      "Giao tiếp xã hội",
      "Tư duy nhanh nhạy",
      "Lao động và giao tiếp xã hội"
    ],
    "a": "D"
  },
  {
    "n": 433,
    "q": "Con người bẩm sinh đã là sinh vật có tính:",
    "o": [
      "Tính dân tộc",
      "Tính xã hội",
      "Tính bản năng",
      "Tính sáng tạo"
    ],
    "a": "B"
  },
  {
    "n": 434,
    "q": "Thực chất của hiện tượng tha hóa con người là:",
    "o": [
      "Lao động của con người bị biến chất",
      "Lao động của con người bị biến đổi",
      "Lao động của con người bị thay đổi",
      "Lao động của con người bị tha hóa"
    ],
    "a": "D"
  },
  {
    "n": 435,
    "q": "Nguyên nhân gây nên hiện tượng tha hóa con người là:",
    "o": [
      "Chế độ tư hữu",
      "Chế độ phân phối công bằng",
      "Chế độ tư hữu về tư liệu sản xuất",
      "Chế độ công hữu về tư liệu sản xuất"
    ],
    "a": "C"
  },
  {
    "n": 436,
    "q": "Trong những tư tưởng căn bản, cốt lõi của các nhà kinh điển Mác - Lênin về con người là:",
    "o": [
      "Vĩnh viễn giải phóng toàn thể con người khỏi ách bóc lột, ách áp bức",
      "Vĩnh viễn giải phóng toàn thể dân tộc khỏi ách bóc lột, ách áp bức",
      "Vĩnh viễn giải phóng toàn thể nhân dân khỏi ách bóc lột, ách áp bức",
      "Vĩnh viễn giải phóng toàn thể xã hội khỏi ách bóc lột, ách áp bức"
    ],
    "a": "D"
  },
  {
    "n": 437,
    "q": "Theo quan điểm của triết học Mác - Lênin, quần chúng nhân dân là:",
    "o": [
      "Một nhóm người nắm quyền thống trị",
      "Đại bộ phận dân cư có cùng lợi ích trong một giai đoạn lịch sử nhất định",
      "Những người nghèo khổ trong xã hội",
      "Những người công nhân, nông dân trong xã hội"
    ],
    "a": "B"
  },
  {
    "n": 438,
    "q": "Hạt nhân cơ bản của quần chúng nhân dân là:",
    "o": [
      "Các giai cấp, tầng lớp thúc đẩy sự tiến bộ xã hội.",
      "Những người lao động sản xuất ra của cải vật chất và các giá trị tinh thần.",
      "Những người chống lại giai cấp thống trị phản động.",
      "Những người nghèo khổ."
    ],
    "a": "B"
  },
  {
    "n": 439,
    "q": "Ý nghĩa của phạm trù hình thái kinh tế - xã hội:",
    "o": [
      "Đem lại sự hiểu biết toàn diện về mọi xã hội trong lịch sử.",
      "Đem lại sự hiểu biết đầy đủ về một xã hội cụ thể.",
      "Đem lại những nguyên tắc phương pháp luận xuất phát để nghiên cứu xã hội.",
      "Đem lại một phương pháp tiếp cận xã hội mới."
    ],
    "a": "C"
  },
  {
    "n": 440,
    "q": "Cơ sở khoa học nào để xác định con đường phát triển quá độ lên chủ nghĩa xã hội, bỏ qua chế độ tư bản chủ nghĩa ở Việt Nam hiện nay?",
    "o": [
      "Chủ nghĩa duy vật lịch sử",
      "Chủ nghĩa duy vật biện chứng",
      "Học thuyết hình thái kinh tế - xã hội",
      "Biện chứng giữa lực lượng sản xuất và quan hệ sản xuất"
    ],
    "a": "C",
    "e": "Theo giáo trình Triết học Mác - Lênin (Chương 3), Học thuyết hình thái kinh tế - xã hội là cơ sở khoa học cho việc xác định con đường phát triển quá độ lên CNXH bỏ qua chế độ TBCN ở Việt Nam."
  },
  {
    "n": 441,
    "q": "Trong xã hội chủ nghĩa, sự phù hợp của quan hệ sản xuất với trình độ phát triển của lực lượng sản xuất đòi hỏi:",
    "o": [
      "Tất yếu phải thiết lập chế độ công hữu về tư liệu sản xuất",
      "Thay thế quan hệ sản xuất khác",
      "Giữ nguyên quan hệ sản xuất cũ",
      "Phát triển công cụ sản xuất"
    ],
    "a": "A"
  },
  {
    "n": 442,
    "q": "Trong thực tiễn, muốn phát triển kinh tế phải bắt đầu từ:",
    "o": [
      "Con người",
      "Của cải vật chất",
      "Lực lượng sản xuất",
      "Quan hệ sản xuất"
    ],
    "a": "C"
  },
  {
    "n": 443,
    "q": "Hiểu vấn đề “bỏ qua” chế độ tư bản chủ nghĩa ở nước ta như thế nào là đúng:",
    "o": [
      "Là sự “phát triển rút ngắn” và “bỏ qua” việc xác lập địa vị thống trị của quan hệ sản xuất và kiến trúc thượng tầng tư bản chủ nghĩa",
      "Là “bỏ qua” sự phát triển lực lượng sản xuất",
      "Là sự phát triển tuần tự",
      "Là bỏ qua tất cả những giá trị nhân loại đã đạt được trong chủ nghĩa tư bản"
    ],
    "a": "A"
  },
  {
    "n": 444,
    "q": "Cách viết nào sau đây là đúng:",
    "o": [
      "Hình thái kinh tế - xã hội",
      "Hình thái kinh tế của xã hội",
      "Hình thái xã hội",
      "Hình thái kinh tế, xã hội"
    ],
    "a": "A"
  },
  {
    "n": 445,
    "q": "Sự thay đổi căn bản, toàn diện và triệt để một hình thái kinh tế - xã hội này bằng một hình thái kinh tế - xã hội khác là:",
    "o": [
      "Đột biến xã hội",
      "Cách mạng xã hội",
      "Cải cách xã hội",
      "Tiến hóa xã hội"
    ],
    "a": "B"
  },
  {
    "n": 446,
    "q": "Cách mạng vô sản là cuộc cách mạng vĩ đại nhất, sâu sắc nhất trong lịch sử nhân loại vì:",
    "o": [
      "Thay thế chế độ bóc lột này bằng chế độ bóc lột khác tinh vi hơn",
      "Làm thay đổi hoàn toàn bản chất chế độ chính trị xã hội cũ, xóa bỏ triệt để nguồn gốc chế độ tư hữu sản sinh đối kháng giai cấp",
      "Làm thay đổi hoàn toàn bản chất chế độ chính trị xã hội cũ",
      "Làm thay đổi vị trí của giai cấp bị thống trị trong xã hội"
    ],
    "a": "B"
  },
  {
    "n": 447,
    "q": "Xét đến cùng, vai trò của cách mạng xã hội là:",
    "o": [
      "Phá bỏ xã hội cũ lạc hậu",
      "Giải phóng lực lượng sản xuất",
      "Đưa giai cấp tiến bộ lên địa vị thống trị",
      "Lật đổ chính quyền của giai cấp thống trị"
    ],
    "a": "B"
  },
  {
    "n": 448,
    "q": "Vai trò của cách mạng xã hội đối với tiến hóa xã hội:",
    "o": [
      "Cách mạng xã hội mở đường cho quá trình tiến hoá xã hội lên giai đoạn cao hơn",
      "Cách mạng xã hội làm gián đoạn quá trình tiến hoá xã hội",
      "Cách mạng xã hội không có quan hệ với tiến hoá xã hội",
      "Cách mạng xã hội phủ định tiến hoá xã hội"
    ],
    "a": "A"
  },
  {
    "n": 449,
    "q": "Điều kiện cơ bản để ý thức xã hội tác động trở lại tồn tại xã hội:",
    "o": [
      "Ý thức xã hội phải phù hợp với tồn tại xã hội",
      "Hoạt động thực tiễn của con người",
      "Điều kiện vật chất bảo đảm",
      "Ý thức xã hội phải “vượt trước” tồn tại xã hội"
    ],
    "a": "B"
  },
  {
    "n": 450,
    "q": "Hiện nay, ở nước ta còn tồn tại tư tưởng “trọng nam khinh nữ”, điều đó thể hiện:",
    "o": [
      "Tính lạc hậu của ý thức xã hội",
      "Tính vượt trước của ý thức xã hội",
      "Tính kế thừa của ý thức xã hội",
      "Tính độc lập của ý thức xã hội"
    ],
    "a": "A"
  }
];

  function makeDeck(presetId, title, code, sliceStart, sliceEnd) {
    const letters = ['A', 'B', 'C', 'D'];
    const subset = TRIET_QUESTIONS.slice(sliceStart, sliceEnd);
    const questions = subset.map((item, idx) => ({
      id: `q_${presetId}_${item.n}`,
      number: idx + 1,
      origBankNumber: item.n,
      sourceDeck: `Câu ${item.n} gốc`,
      text: presetId === 'triet_all450' ? item.q : `[Câu ${item.n}] ${item.q}`,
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
      subject: 'Triết học Mác - Lênin (ĐH Điện lực)',
      duration: 40,
      createdAt: 1733600000000,
      questions
    };
  }

  function buildTrietDecks() {
    const decks = [
      makeDeck('triet_all450', 'Triết học Mác - Lênin — Trọn bộ 450 câu', '450 CÂU', 0, 450),
      makeDeck('triet_c1', 'Triết học Mác - Lênin — Chương 1 (Câu 1–70)', 'CHƯƠNG 1', 0, 70),
      makeDeck('triet_c2', 'Triết học Mác - Lênin — Chương 2 (Câu 71–260)', 'CHƯƠNG 2', 70, 260),
      makeDeck('triet_c3', 'Triết học Mác - Lênin — Chương 3 (Câu 261–450)', 'CHƯƠNG 3', 260, 450)
    ];

    // Register all 450 questions into global.QUIZ_KB for instant auto-matching when pasting new Triết exams!
    if (global.QUIZ_KB && typeof global.QUIZ_KB.registerQuestions === 'function') {
      global.QUIZ_KB.registerQuestions(decks[0].questions);
    }

    return decks;
  }

  global.buildTrietDecks = buildTrietDecks;
})(window);
