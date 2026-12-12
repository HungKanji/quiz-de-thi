/**
 * Ngân hàng 605 câu hỏi trắc nghiệm Pháp luật đại cương (335 câu Hệ ĐH, CĐ + 160 câu PL1 EPU + 110 câu mới PL2 EPU)
 * Đã lọc bỏ 19 câu trùng lặp, chuẩn hóa định dạng và thẩm định pháp lý theo Hiến pháp 2013, Luật BHVBQPPL 2015, BLDS 2015, BLHS 2015 & Luật XLVPHC.
 */

(function (global) {
  'use strict';

  const PLDC_QUESTIONS = [
  {
    "n": 1,
    "q": "Theo quan điểm của chủ nghĩa Mác-Lênin thì nguyên nhân chủ yếu làm xuất hiện Nhà nước là?",
    "o": [
      "Do có sự phân hóa lao động trong xã hội",
      "Do có sự phân hóa giai cấp và đấu tranh giai cấp trong xã hội",
      "Do địa hình, khí hậu không thuận lợi nên con người phải hợp sức lại để phát triển sản xuất",
      "Do các thành viên trong xã hội lập ra"
    ],
    "a": "B"
  },
  {
    "n": 2,
    "q": "Nhà nước chưa tồn tại trong hình thái kinh tế - xã hội nào?",
    "o": [
      "Hình thái kinh tế - xã hội Công xã nguyên thủy",
      "Hình thái kinh tế - xã hội Cộng sản nguyên thủy",
      "Hình thái kinh tế - xã hội Cộng sản chủ nghĩa",
      "Hình thái kinh tế - xã hội Chiếm hữu nô lệ"
    ],
    "a": "B"
  },
  {
    "n": 3,
    "q": "Tổ chức thị tộc trong xã hội Cộng sản nguyên thủy là?",
    "o": [
      "Một tổ chức kinh tế",
      "Một tập đoàn người có cùng quan hệ huyết thống",
      "Một xã hội độc lập",
      "Một đơn vị độc lập"
    ],
    "a": "B"
  },
  {
    "n": 4,
    "q": "Khi nghiên cứu về tổ chức thị tộc thì khẳng định nào sau đây là đúng?",
    "o": [
      "Thị tộc là gia đình trong xã hội Cộng sản nguyên thủy",
      "Trong thị tộc đã có sự phân công lao động chuyên môn hóa ngành nghề",
      "Thị tộc là đơn vị kinh tế đầu tiên của xã hội cộng sản nguyên thủy",
      "Tổ chức thị tộc gắn liền với nền kinh tế sản xuất"
    ],
    "a": "C"
  },
  {
    "n": 5,
    "q": "Theo quan điểm của chủ nghĩa Mác-Lênin về Nhà nước thì?",
    "o": [
      "Nhà nước là hiện tượng tự nhiên",
      "Nhà nước là hiện tượng xã hội mang tính lịch sử",
      "Nhà nước là hiện tượng xã hội",
      "Nhà nước là hiện tượng xuất hiện và tồn tại cùng với sự xuất hiện, tồn tại của lịch sử xã hội loài người"
    ],
    "a": "B",
    "e": "Theo chủ nghĩa Mác - Lênin, Nhà nước không tồn tại vĩnh viễn mà chỉ ra đời khi xã hội phân hóa giai cấp và tiêu vong khi những điều kiện giai cấp mất đi (hiện tượng xã hội mang tính lịch sử)."
  },
  {
    "n": 6,
    "q": "Dân cư trong xã hội cộng sản nguyên thủy được phân bố theo?",
    "o": [
      "Tôn giáo",
      "Quan hệ huyết thống",
      "Đơn vị hành chính lãnh thổ",
      "Hội đồng thị tộc, hội đồng bộ lạc"
    ],
    "a": "B",
    "e": "Trong xã hội cộng sản nguyên thủy, dân cư được phân bố theo quan hệ huyết thống (thị tộc, bộ lạc); chỉ khi Nhà nước ra đời mới phân chia dân cư theo đơn vị hành chính lãnh thổ."
  },
  {
    "n": 7,
    "q": "Khi nghiên cứu về nguồn gốc Nhà nước, xem Nhà nước là hiện tượng siêu nhiên, vĩnh cửu, đó là quan điểm của?",
    "o": [
      "Thuyết thần học",
      "Thuyết gia trưởng",
      "Thuyết khế ước xã hội",
      "Thuyết bạo lực"
    ],
    "a": "A"
  },
  {
    "n": 8,
    "q": "Khi nghiên cứu về tổ chức thị tộc thì khẳng định nào sau đây là sai?",
    "o": [
      "Thị tộc là đơn vị kinh tế đầu tiên của xã hội cộng sản nguyên thủy",
      "Trong thị tộc đã hình thành hội đồng thị tộc",
      "Trong thị tộc đã hình thành các giai cấp khác nhau",
      "Thị tộc tồn tại gắn liền với nền kinh tế tự nhiên"
    ],
    "a": "C"
  },
  {
    "n": 9,
    "q": "Những quy phạm xã hội tồn tại trong xã hội cộng sản nguyên thủy là?",
    "o": [
      "Đạo đức, tập quán, pháp luật",
      "Tập quán, tín điều tôn giáo, luật pháp",
      "Tín điều tôn giáo, tập quán pháp",
      "Đạo đức, tập quán, tín điều tôn giáo"
    ],
    "a": "D"
  },
  {
    "n": 10,
    "q": "Trong các quan điểm phi mácxít về nguồn gốc Nhà nước thì quan điểm nào được coi là tiến bộ nhất?",
    "o": [
      "Quan điểm của những nhà nghiên cứu theo thuyết thần học",
      "Quan điểm của những nhà nghiên cứu theo thuyết gia trưởng",
      "Quan điểm của những nhà nghiên cứu theo thuyết khế ước xã hội",
      "Quan điểm của những nhà nghiên cứu theo thuyết bạo lực"
    ],
    "a": "C"
  },
  {
    "n": 11,
    "q": "C.Mác và Ăngghen đã khái quát hóa quá trình tồn tại, phát triển, thay đổi của xã hội loài người trải qua..... lần phân công lao động?",
    "o": [
      "Hai",
      "Ba",
      "Bốn",
      "Năm"
    ],
    "a": "B"
  },
  {
    "n": 12,
    "q": "Đề cập đến quá trình phát triển, thay đổi của xã hội loài người, nhận định nào sau đây là sai?",
    "o": [
      "Lần phân công lao động thứ nhất: ngành chăn nuôi ra đời",
      "Lần phân công lao động thứ hai: ngành trồng trọt và tiểu thủ công nghiệp ra đời",
      "Lần phân công lao động thứ ba: ngành thương nghiệp ra đời",
      "Lần phân công lao động thứ ba làm cho những mâu thuẫn trong xã hội ngày càng trở nên gay gắt"
    ],
    "a": "B"
  },
  {
    "n": 13,
    "q": "Đề cập đến quá trình phát triển, thay đổi của xã hội loài người, nhận định nào sau đây là sai?",
    "o": [
      "Lần phân công lao động thứ nhất: ngành chăn nuôi ra đời",
      "Lần phân công lao động thứ hai: ngành tiểu thủ công nghiệp ra đời",
      "Lần phân công lao động thứ ba: ngành thương nghiệp ra đời",
      "Lần phân công lao động thứ tư: Nhà nước ra đời"
    ],
    "a": "D"
  },
  {
    "n": 14,
    "q": "Nhận định nào sau đây là sai?",
    "o": [
      "Hội đồng thị tộc là tổ chức quyền lực cao nhất của thị tộc",
      "Cơ sở kinh tế đặc trưng của xã hội cộng sản nguyên thủy là chế độ sở hữu chung về tư liệu sản xuất và sản phẩm lao động",
      "Xã hội cộng sản nguyên thủy đã tồn tại quyền lực Nhà nước",
      "Quyền lực trong xã hội cộng sản nguyên thủy là quyền lực xã hội, chưa mang tính giai cấp"
    ],
    "a": "C"
  },
  {
    "n": 15,
    "q": "Quyền lực trong xã hội cộng sản nguyên thủy mới chỉ là quyền lực xã hội vì?",
    "o": [
      "Chưa mang tính giai cấp",
      "Quyền lực gắn liền với xã hội, hòa nhập với xã hội",
      "Do toàn xã hội tổ chức ra và phục vụ lợi ích cho cả cộng đồng",
      "Bao gồm các đáp án"
    ],
    "a": "D"
  },
  {
    "n": 16,
    "q": "Nhà nước là hiện tượng xã hội mang tính lịch sử, đây là khẳng định về nguồn gốc Nhà nước theo quan điểm của?",
    "o": [
      "Aristote",
      "J.J.Rousseau",
      "E.Duyring",
      "Mác-Lênin"
    ],
    "a": "D"
  },
  {
    "n": 17,
    "q": "Khi nghiên cứu về nguồn gốc Nhà nước, khẳng định nào sau đây là sai?",
    "o": [
      "Nhà nước ra đời trong điều kiện xã hội có giai cấp và đấu tranh giai cấp",
      "Nhà nước chưa xuất hiện trong chế độ cộng sản nguyên thủy",
      "Nhà nước ra đời, tồn tại cùng với lịch sử xã hội loài người",
      "Nhà nước là hiện tượng xã hội mang tính lịch sử"
    ],
    "a": "C",
    "e": "Nhận định sai là C vì Nhà nước không ra đời cùng sự xuất hiện của xã hội loài người (xã hội cộng sản nguyên thủy chưa có Nhà nước)."
  },
  {
    "n": 18,
    "q": "Khẳng định nào sau đây đúng khi đề cập về bản chất Nhà nước?",
    "o": [
      "Nhà nước nào cũng chỉ mang bản chất xã hội",
      "Mọi Nhà nước đều là bộ máy dùng để duy trì sự thống trị của giai cấp này đối với giai cấp khác",
      "Bất cứ Nhà nước nào cũng thể hiện bản chất xã hội rõ nét hơn bản chất giai cấp",
      "Bất cứ Nhà nước nào cũng đều mang bản chất giai cấp và bản chất xã hội"
    ],
    "a": "D"
  },
  {
    "n": 19,
    "q": "Bản chất giai cấp của Nhà nước được thể hiện?",
    "o": [
      "Nhà nước là công cụ bảo vệ lợi ích của nhân dân lao động",
      "Nhà nước là một bộ máy trấn áp đặc biệt của giai cấp này đối với giai cấp khác",
      "Nhà nước là công cụ để tổ chức, quản lý xã hội",
      "Cả a, b, c đều đúng"
    ],
    "a": "B",
    "e": "Bản chất giai cấp của Nhà nước thể hiện ở việc Nhà nước là bộ máy trấn áp đặc biệt của giai cấp thống trị đối với giai cấp khác (phương án C thể hiện vai trò/bản chất xã hội)."
  },
  {
    "n": 20,
    "q": "Bản chất xã hội của Nhà nước được thể hiện?",
    "o": [
      "Nhà nước là công cụ sắc bén để duy trì sự thống trị giai cấp",
      "Nhà nước là một bộ máy trấn áp đặc biệt của giai cấp này đối với giai cấp khác",
      "Nhà nước bảo đảm trật tự an toàn xã hội và giải quyết công việc chung của xã hội",
      "Nhà nước là một bộ máy cưỡng chế đặc biệt nằm trong tay giai cấp cầm quyền"
    ],
    "a": "C"
  },
  {
    "n": 21,
    "q": "Với bản chất là chuyên chính vô sản, “nó” không còn là Nhà nước theo đúng nghĩa nữa mà chỉ còn là “một nửa Nhà nước” - “nó” đó là Nhà nước?",
    "o": [
      "Nhà nước chủ nô",
      "Nhà nước phong kiến",
      "Nhà nước tư sản",
      "Nhà nước xã hội chủ nghĩa"
    ],
    "a": "D"
  },
  {
    "n": 22,
    "q": "Nhà nước có mấy thuộc tính?",
    "o": [
      "2",
      "3",
      "4",
      "5"
    ],
    "a": "D"
  },
  {
    "n": 23,
    "q": "Thuộc tính của Nhà nước được thể hiện?",
    "o": [
      "Nhà nước thiết lập một quyền lực xã hội",
      "Nhà nước có quyền ban hành những nội quy, điều lệ",
      "Nhà nước có lãnh thổ và thực hiện sự phân chia dân cư thành các đơn vị hành chính lãnh thổ",
      "Nhà nước có quyền quản lý mọi mặt đời sống xã hội"
    ],
    "a": "C",
    "e": "Một trong những thuộc tính (đặc trưng cơ bản) phân biệt Nhà nước với tổ chức thị tộc là Nhà nước có lãnh thổ và phân chia dân cư theo đơn vị hành chính lãnh thổ."
  },
  {
    "n": 24,
    "q": "Nhà nước nào cũng có chức năng?",
    "o": [
      "Bảo đảm an ninh chính trị",
      "Phát triển kinh tế",
      "Đối nội và đối ngoại",
      "Ký kết điều ước quốc tế"
    ],
    "a": "C"
  },
  {
    "n": 25,
    "q": "Đề cập về mối quan hệ giữa các chức năng của Nhà nước, thì khẳng định nào sau đây là sai?",
    "o": [
      "Chức năng đối nội và chức năng đối ngoại không liên quan đến nhau",
      "Chức năng đối nội là cơ sở cho việc thực hiện chức năng đối ngoại",
      "Kết quả của việc thực hiện chức năng đối ngoại có tác động đến việc thực hiện chức năng đối nội",
      "Chức năng đối nội có vai trò quan trọng hơn chức năng đối ngoại"
    ],
    "a": "A"
  },
  {
    "n": 26,
    "q": "Đối nội và đối ngoại là những mặt hoạt động chủ yếu của Nhà nước, đó chính là?",
    "o": [
      "Bản chất Nhà nước",
      "Đặc trưng cơ bản của Nhà nước",
      "Cách thức tồn tại của Nhà nước",
      "Chức năng của Nhà nước"
    ],
    "a": "D"
  },
  {
    "n": 27,
    "q": "Việt Nam phối hợp với lực lượng an ninh các quốc gia trong khu vực giải quyết vấn đề tội phạm xuyên quốc gia, đây là hoạt động thể hiện?",
    "o": [
      "Chức năng của Nhà nước",
      "Chức năng đối ngoại của Nhà nước",
      "Nhiệm vụ của Nhà nước",
      "Mối quan hệ của Nhà nước Việt Nam"
    ],
    "a": "B"
  },
  {
    "n": 28,
    "q": "Đẩy mạnh cải cách thủ tục hành chính, tăng cường hiệu quả hoạt động của bộ máy Nhà nước, đặc biệt trong giai đoạn hiện nay là nội dung thuộc về?",
    "o": [
      "Chức năng đối nội của Nhà nước",
      "Quyền hạn của Nhà nước",
      "Chức năng Nhà nước",
      "Nhiệm vụ của Nhà nước"
    ],
    "a": "A"
  },
  {
    "n": 29,
    "q": "Nguyên nhân dẫn đến sự thay thế các kiểu Nhà nước trong lịch sử là?",
    "o": [
      "Do ý chí của giai cấp thống trị xã hội",
      "Do sự phát triển tự nhiên của xã hội",
      "Do mâu thuẫn giữa lực lượng sản xuất và quan hệ sản xuất trong xã hội",
      "Do sự vận động, phát triển, thay thế các hình thái kinh tế - xã hội mà nhân tố làm nên sự thay thế đó là các cuộc cách mạng xã hội"
    ],
    "a": "C"
  },
  {
    "n": 30,
    "q": "Khi nghiên cứu về các kiểu Nhà nước trong lịch sử, khẳng định nào sau đây là sai?",
    "o": [
      "Tương ứng với mỗi hình thái kinh tế - xã hội trong lịch sử thì có một kiểu Nhà nước",
      "Cơ sở để xác định kiểu Nhà nước là các yếu tố kinh tế - xã hội tồn tại trong một giai đoạn lịch sử nhất định",
      "Nguyên nhân dẫn đến sự thay thế các kiểu Nhà nước trong lịch sử là do sự vận động, thay thế các hình thái kinh tế - xã hội",
      "Kiểu Nhà nước sau bao giờ cũng tiến bộ hơn kiểu Nhà nước trước"
    ],
    "a": "A"
  },
  {
    "n": 31,
    "q": "Kiểu Nhà nước đầu tiên trong lịch sử là?",
    "o": [
      "Nhà nước cộng sản nguyên thủy",
      "Nhà nước chủ nô",
      "Nhà nước phong kiến",
      "Nhà nước tư sản"
    ],
    "a": "B"
  },
  {
    "n": 32,
    "q": "Hình thức chính thể của Nhà nước bao gồm các loại?",
    "o": [
      "Chính thể quân chủ và cộng hòa dân chủ",
      "Chính thể quân chủ và cộng hòa",
      "Chính thể cộng hòa tổng thống và cộng hòa đại nghị",
      "Chính thể quân chủ tuyệt đối và quân chủ tương đối"
    ],
    "a": "B"
  },
  {
    "n": 33,
    "q": "Chính thể quân chủ tuyệt đối thường xuất hiện ở chế độ xã hội nào?",
    "o": [
      "Cộng sản nguyên thủy",
      "Phong kiến",
      "Chiếm hữu nô lệ",
      "Tư bản chủ nghĩa"
    ],
    "a": "B"
  },
  {
    "n": 34,
    "q": "Hình thức chính thể nào là phổ biến trên thế giới?",
    "o": [
      "Cộng hòa tổng thống",
      "Quân chủ lập hiến",
      "Cộng hòa đại nghị",
      "Cộng hòa dân chủ"
    ],
    "a": "C"
  },
  {
    "n": 35,
    "q": "Hình thức Nhà nước được tạo thành từ các yếu tố?",
    "o": [
      "Hình thức kinh tế; chế độ kinh tế - chính trị; cấu trúc lãnh thổ",
      "Chế độ chính trị; chế độ kinh tế; chế độ văn hóa",
      "Hình thức chính thể; hình thức cấu trúc Nhà nước; chế độ chính trị",
      "Hình thức cấu trúc; hình thức chính thể; chế độ kinh tế - chính trị"
    ],
    "a": "C"
  },
  {
    "n": 36,
    "q": "Trong một quốc gia, tổ chức duy nhất được quyền phát hành tiền?",
    "o": [
      "Quốc hội",
      "Chính phủ",
      "Nhà nước",
      "Các tổ chức chính trị - xã hội"
    ],
    "a": "C"
  },
  {
    "n": 37,
    "q": "Lịch sử xã hội loài người đã tồn tại..... kiểu Nhà nước, bao gồm các kiểu Nhà nước là?",
    "o": [
      "4: Chủ nô - Phong kiến - Tư hữu - XHCN",
      "4: Chủ nô - Phong kiến - Tư sản - XHCN",
      "4: Chủ nô - Chiếm hữu nô lệ - Tư bản - XHCN",
      "4: Địa chủ - Nông nô, phong kiến - Tư bản - XHCN"
    ],
    "a": "B"
  },
  {
    "n": 38,
    "q": "Hình thức Nhà nước là cách tổ chức bộ máy quyền lực Nhà nước và phương pháp thực hiện quyền lực Nhà nước. Hình thức Nhà nước được thể hiện chủ yếu ở..... khía cạnh; đó là......?",
    "o": [
      "3 - hình thức chính thể, hình thức cấu trúc Nhà nước và chế độ KT - XH",
      "3 - hình thức chính thể, hình thức cấu trúc Nhà nước và chế độ chính trị",
      "3 - hình thức chuyên chính, hình thức cấu trúc Nhà nước và chế độ KT - XH",
      "3 - hình thức chuyên chính, hình thức cấu trúc Nhà nước và chế độ chính trị"
    ],
    "a": "B"
  },
  {
    "n": 39,
    "q": "Chức năng nào dưới đây không phải là chức năng chính của Quốc hội?",
    "o": [
      "Chức năng lập pháp",
      "Chức năng giám sát tối cao",
      "Chức năng quyết định các vấn đề quan trọng của đất nước",
      "Chức năng công tố"
    ],
    "a": "D"
  },
  {
    "n": 40,
    "q": "Quyền lập pháp được hiểu là?",
    "o": [
      "Quyền ban hành và triển khai thực hiện pháp luật",
      "Thiết lập Hiến pháp",
      "Soạn thảo và ban hành pháp luật",
      "Thực hiện pháp luật"
    ],
    "a": "C"
  },
  {
    "n": 41,
    "q": "Quyền hành pháp được hiểu là?",
    "o": [
      "Quyền ban hành và triển khai thực hiện pháp luật",
      "Quyền ban hành pháp luật",
      "Quyền bảo vệ pháp luật",
      "Quyền tổ chức thực hiện pháp luật"
    ],
    "a": "D"
  },
  {
    "n": 42,
    "q": "Quyền tư pháp được hiểu là?",
    "o": [
      "Quyền xét xử",
      "Quyền ban hành pháp luật",
      "Quyền tổ chức thực hiện pháp luật",
      "Quyền bảo vệ pháp luật"
    ],
    "a": "D"
  },
  {
    "n": 43,
    "q": "Theo học thuyết Mác – Lênin, nhận định nào sau đây là đúng:",
    "o": [
      "Tính chất giai cấp của nhà nước không đổi nhưng bản chất của nhà nước thì thay đổi qua các kiểu nhà nước khác nhau.",
      "Tính chất giai cấp và bản chất của nhà nước không thay đổi qua các kiểu nhà nước khác nhau.",
      "Tính chất giai cấp và bản chất của nhà nước luôn luôn thay đổi qua các kiểu nhà nước khác nhau.",
      "Tính chất giai cấp của nhà nước luôn luôn thay đổi, còn bản chất của nhà nước là không đổi qua các kiểu nhà nước khác nhau."
    ],
    "a": "D",
    "e": "Theo học thuyết Mác - Lênin, bản chất chung của mọi nhà nước đều là công cụ thống trị giai cấp gắn với vai trò quản lý xã hội, còn tính chất giai cấp (nhà nước của giai cấp nào) luôn thay đổi qua các kiểu nhà nước khác nhau.",
    "src": "PL1-EPU Câu 1"
  },
  {
    "n": 44,
    "q": "Lịch sử xã hội loài người đã và đang trải qua 5 hình thái kinh tế - xã hội, tương ứng với mấy kiểu nhà nước:",
    "o": [
      "3 kiểu nhà nước.",
      "4 kiểu nhà nước.",
      "5 kiểu nhà nước.",
      "6 kiểu nhà nước."
    ],
    "a": "B",
    "e": "5 hình thái KT-XH nhưng chỉ tương ứng với 4 kiểu nhà nước (Chủ nô, Phong kiến, Tư sản, XHCN) vì hình thái Cộng sản nguyên thủy chưa có giai cấp và chưa có nhà nước.",
    "src": "PL1-EPU Câu 4"
  },
  {
    "n": 45,
    "q": "Mục đích tồn tại của nhà nước là:",
    "o": [
      "Bảo vệ lợi ích của giai cấp thống trị.",
      "Duy trì trật tự và quản lý xã hội.",
      "Sự thống trị của giai cấp này đối với giai cấp khác.",
      "Tất cả các đáp án đều đúng."
    ],
    "a": "D",
    "e": "Nhà nước tồn tại nhằm bảo vệ lợi ích của giai cấp thống trị, duy trì sự thống trị giai cấp đồng thời duy trì trật tự và quản lý các công việc chung của xã hội.",
    "src": "PL1-EPU Câu 5"
  },
  {
    "n": 46,
    "q": "Nguyên nhân dẫn đến sự ra đời và tồn tại của Nhà nước:",
    "o": [
      "Là kết quả tất yếu của xã hội loài người, khi xã hội xuất hiện tư hữu về tư liệu sản xuất.",
      "Là kết quả tất yếu của xã hội có giai cấp.",
      "Là do ý chí của giai cấp cầm quyền với mong muốn thành lập nên nhà nước để bảo vệ lợi ích của họ.",
      "Tất cả các đáp án trên đều đúng."
    ],
    "a": "B",
    "e": "Theo chủ nghĩa Mác - Lênin, Nhà nước ra đời và tồn tại là kết quả tất yếu khách quan của xã hội có giai cấp khi mâu thuẫn giai cấp gay gắt không thể điều hòa được.",
    "src": "PL1-EPU Câu 6"
  },
  {
    "n": 47,
    "q": "Ngoài tính chất giai cấp, kiểu nhà nước nào sau đây còn có vai trò xã hội:",
    "o": [
      "Nhà nước XHCN.",
      "Nhà nước tư sản.",
      "Nhà nước phong kiến.",
      "Tất cả các đáp trên đều đúng."
    ],
    "a": "D",
    "e": "Bất kỳ kiểu nhà nước nào trong lịch sử (Chủ nô, Phong kiến, Tư sản, XHCN), bên cạnh tính giai cấp đều mang tính xã hội (vai trò quản lý các công việc chung của xã hội).",
    "src": "PL1-EPU Câu 7"
  },
  {
    "n": 48,
    "q": "Theo chủ nghĩa Mác – Lênin, khái niệm “chế độ cộng sản nguyên thủy” dùng để chỉ:",
    "o": [
      "Một kiểu nhà nước.",
      "Một hình thái kinh tế xã hội.",
      "Cả một kiểu nhà nước và hình thái kinh tế xã hội.",
      "Tất cả các đáp án đều sai."
    ],
    "a": "B",
    "e": "Chế độ cộng sản nguyên thủy là hình thái kinh tế - xã hội đầu tiên trong lịch sử loài người; lúc này chưa có tư hữu, chưa có giai cấp nên chưa xuất hiện nhà nước.",
    "src": "PL1-EPU Câu 13"
  },
  {
    "n": 49,
    "q": "Nhà nước và pháp luật là hai hiện tượng xã hội thuộc:",
    "o": [
      "Cơ sở hạ tầng.",
      "Kiến trúc thượng tầng.",
      "Quan hệ sản xuất.",
      "Lực lượng sản xuất."
    ],
    "a": "B",
    "e": "Theo chủ nghĩa duy vật lịch sử Mác - Lênin, Nhà nước và Pháp luật là hai hiện tượng xã hội thuộc Kiến trúc thượng tầng, được quyết định bởi Cơ sở hạ tầng.",
    "src": "PL2-EPU Câu 160"
  },
  {
    "n": 50,
    "q": "Giai cấp thống trị trong kiểu nhà nước chủ nô là:",
    "o": [
      "Giai cấp Nô lệ.",
      "Giai cấp Nông dân.",
      "Giai cấp Tư sản.",
      "Giai cấp Chủ nô."
    ],
    "a": "D",
    "e": "Trong kiểu nhà nước chủ nô, giai cấp nắm tư liệu sản xuất và giữ địa vị thống trị là giai cấp Chủ nô.",
    "src": "PL2-EPU Câu 273"
  },
  {
    "n": 51,
    "q": "Giai cấp thống trị trong kiểu nhà nước phong kiến là:",
    "o": [
      "Giai cấp Nô lệ.",
      "Giai cấp Nông dân.",
      "Giai cấp Tư sản.",
      "Giai cấp Địa chủ."
    ],
    "a": "D",
    "e": "Trong kiểu nhà nước phong kiến, giai cấp thống trị nắm quyền sở hữu ruộng đất chủ yếu là giai cấp Địa chủ phong kiến.",
    "src": "PL2-EPU Câu 274"
  },
  {
    "n": 52,
    "q": "Giai cấp thống trị trong kiểu nhà nước Tư bản chủ nghĩa là:",
    "o": [
      "Giai cấp Nô lệ.",
      "Giai cấp Nông dân.",
      "Giai cấp Tư sản.",
      "Giai cấp Chủ nô."
    ],
    "a": "C",
    "e": "Trong kiểu nhà nước tư bản chủ nghĩa (tư sản), giai cấp thống trị nắm giữ tư liệu sản xuất chủ yếu là giai cấp Tư sản.",
    "src": "PL2-EPU Câu 275"
  },
  {
    "n": 53,
    "q": "Giai cấp thống trị trong kiểu nhà nước Chủ nghĩa xã hội là:",
    "o": [
      "Giai cấp Công nhân.",
      "Giai cấp Nông dân.",
      "Giai cấp Tư sản.",
      "Giai cấp Chủ nô."
    ],
    "a": "A",
    "e": "Trong kiểu nhà nước xã hội chủ nghĩa, quyền lực nhà nước thuộc về nhân dân lao động mà nền tảng là liên minh công - nông - trí thức dưới sự lãnh đạo của giai cấp Công nhân.",
    "src": "PL2-EPU Câu 276"
  },
  {
    "n": 54,
    "q": "Giai cấp bị trị trong kiểu nhà nước Chủ nô là:",
    "o": [
      "Giai cấp Nô lệ.",
      "Giai cấp Nông dân.",
      "Giai cấp Tư sản.",
      "Giai cấp Chủ nô."
    ],
    "a": "A",
    "e": "Trong kiểu nhà nước chủ nô, giai cấp bị áp bức, bóc lột (bị trị) chủ yếu là giai cấp Nô lệ.",
    "src": "PL2-EPU Câu 277"
  },
  {
    "n": 55,
    "q": "Giai cấp bị trị trong kiểu nhà nước Phong kiến là:",
    "o": [
      "Giai cấp Công nhân.",
      "Giai cấp Nông dân.",
      "Giai cấp Tư sản.",
      "Giai cấp Chủ nô."
    ],
    "a": "B",
    "e": "Trong kiểu nhà nước phong kiến, giai cấp bị trị chủ yếu bị địa chủ bóc lột địa tô là giai cấp Nông dân (nông nô).",
    "src": "PL2-EPU Câu 278"
  },
  {
    "n": 56,
    "q": "Giai cấp bị trị trong kiểu nhà nước Tư bản chủ nghĩa là:",
    "o": [
      "Giai cấp Nô lệ.",
      "Giai cấp Nông dân.",
      "Giai cấp Tư sản.",
      "Giai cấp Công nhân."
    ],
    "a": "D",
    "e": "Trong kiểu nhà nước tư bản chủ nghĩa, giai cấp bị trị làm thuê bán sức lao động cho nhà tư bản là giai cấp Công nhân (vô sản).",
    "src": "PL2-EPU Câu 279"
  },
  {
    "n": 57,
    "q": "Nhà nước chỉ ra đời và tồn tại trong xã hội có:",
    "o": [
      "Giai cấp và đấu tranh giai cấp.",
      "Nhiều cuộc bạo động.",
      "Nhiều tội phạm.",
      "Sự phát triển kinh tế hàng hóa."
    ],
    "a": "A",
    "e": "Theo học thuyết Mác - Lênin, Nhà nước là phạm trù lịch sử, chỉ ra đời và tồn tại trong xã hội có giai cấp và đấu tranh giai cấp không thể điều hòa được.",
    "src": "PL2-EPU Câu 283"
  },
  {
    "n": 58,
    "q": "Nhà nước chỉ diệt vong trong xã hội có:",
    "o": [
      "Nhiều gia đình bị tan vỡ.",
      "Không có giai cấp và không có đấu tranh giai cấp.",
      "Nhiều tội phạm.",
      "Sự phát triển kinh tế hàng hóa."
    ],
    "a": "B",
    "e": "Theo học thuyết Mác - Lênin, Nhà nước sẽ tự tiêu vong (diệt vong) khi xã hội phát triển tới giai đoạn cao không còn giai cấp và không còn đấu tranh giai cấp.",
    "src": "PL2-EPU Câu 285"
  },
  {
    "n": 59,
    "q": "Theo quan điểm của chủ nghĩa Mác-Lênin thì nguyên nhân pháp luật ra đời là?",
    "o": [
      "Do có sự chia rẽ trong xã hội",
      "Do có sự phân hóa giai cấp và đấu tranh giai cấp trong xã hội",
      "Do thượng đế tạo ra",
      "Do các thành viên trong xã hội ban hành"
    ],
    "a": "B"
  },
  {
    "n": 60,
    "q": "Pháp luật chưa tồn tại trong xã hội nào?",
    "o": [
      "Xã hội Phong kiến",
      "Xã hội Cộng sản nguyên thủy",
      "Xã hội Tư bản chủ nghĩa",
      "Xã hội Chiếm hữu nô lệ"
    ],
    "a": "B"
  },
  {
    "n": 61,
    "q": "Mối quan hệ giữa cộng đồng trong xã hội nguyên thủy được điều chỉnh bởi?",
    "o": [
      "Tập quán",
      "Tín điều tôn giáo",
      "Pháp luật",
      "Quy phạm xã hội"
    ],
    "a": "A"
  },
  {
    "n": 62,
    "q": "Nhận định nào sau đây đúng khi nghiên cứu về sự ra đời của pháp luật?",
    "o": [
      "Pháp luật là những quy tắc xã hội được lưu truyền qua nhiều thế hệ",
      "Nhà nước đã nâng tập quán từng tồn tại trở thành pháp luật",
      "Giai cấp thống trị đã chọn lọc những quy phạm xã hội còn phù hợp và ban hành các quy định mới để trở thành pháp luật",
      "Pháp luật ra đời là kết quả của cuộc tranh giành giữa các giai cấp"
    ],
    "a": "C"
  },
  {
    "n": 63,
    "q": "Pháp luật là sản phẩm của?",
    "o": [
      "Tôn giáo",
      "Đảng phái chính trị",
      "Đạo đức",
      "Nhà nước"
    ],
    "a": "D",
    "e": "Pháp luật do Nhà nước ban hành hoặc thừa nhận và bảo đảm thực hiện nên là sản phẩm của Nhà nước."
  },
  {
    "n": 64,
    "q": "Nhận định nào sau đây đúng khi bàn về sự ra đời của pháp luật?",
    "o": [
      "Pháp luật ra đời do nhu cầu khách quan của xã hội mà không cần đến vai trò của Nhà nước",
      "Pháp luật là sản phẩm của xã hội có giai cấp và đấu tranh giai cấp",
      "Ý chí chủ quan của Nhà nước được nâng thành pháp luật",
      "Pháp luật là sự thỏa hiệp về ý chí của mọi người trong xã hội"
    ],
    "a": "B"
  },
  {
    "n": 65,
    "q": "Pháp luật là phương tiện để khẳng định vai trò của giai cấp thống trị đối với toàn xã hội, đây là nội dung thể hiện?",
    "o": [
      "Thuộc tính của pháp luật",
      "Bản chất giai cấp của pháp luật",
      "Bản chất của pháp luật",
      "Bản chất xã hội của pháp luật"
    ],
    "a": "B"
  },
  {
    "n": 66,
    "q": "Nhận định nào sau đây đúng khi bàn về bản chất của pháp luật?",
    "o": [
      "Pháp luật mang bản chất giai cấp và bản chất xã hội",
      "Pháp luật luôn chỉ phản ánh ý chí của giai cấp thống trị",
      "Trong mọi chế độ xã hội, pháp luật là công cụ bảo vệ lợi ích của nhân dân",
      "Bản chất giai cấp của pháp luật quan trọng hơn bản chất xã hội"
    ],
    "a": "A"
  },
  {
    "n": 67,
    "q": "Nhận định nào sau đây sai khi bàn về bản chất của pháp luật?",
    "o": [
      "Pháp luật mang bản chất giai cấp và bản chất xã hội",
      "Pháp luật phản ánh ý chí của giai cấp thống trị, bảo vệ lợi ích của Nhà nước",
      "Trong mọi chế độ xã hội, pháp luật là công cụ bảo vệ lợi ích của nhân dân",
      "Tùy vào mỗi kiểu pháp luật khác nhau, bản chất giai cấp hay bản chất xã hội sẽ thể hiện rõ nét hơn"
    ],
    "a": "C"
  },
  {
    "n": 68,
    "q": "Nhà nước ban hành pháp luật để điều chỉnh các quan hệ xã hội?",
    "o": [
      "Chủ yếu, quan trọng",
      "Điển hình, quan trọng",
      "Phổ biến, điển hình",
      "Tất cả các quan hệ xã hội"
    ],
    "a": "C"
  },
  {
    "n": 69,
    "q": "Tính quy phạm của pháp luật thể hiện giới hạn cần thiết để các chủ thể pháp luật tự do xử sự trong khuôn khổ Nhà nước quy định, giới hạn đó xác định ở các khía cạnh sau?",
    "o": [
      "Cho phép thực hiện",
      "Cấm đoán thực hiện",
      "Bắt buộc thực hiện",
      "Bao gồm các đáp án"
    ],
    "a": "D"
  },
  {
    "n": 70,
    "q": "Nội dung nào sau đây phù hợp với tính quy phạm và phổ biến của pháp luật?",
    "o": [
      "Phạm vi tác động của quy phạm xã hội rộng hơn so với pháp luật",
      "Ai cũng cần phải thực hiện theo các tín điều tôn giáo được ban hành",
      "Cơ quan có quyền ban hành pháp luật thì cũng có quyền không thực hiện pháp luật",
      "Phạm vi tác động của pháp luật rộng lớn cả về không gian, thời gian và đối tượng áp dụng"
    ],
    "a": "D"
  },
  {
    "n": 71,
    "q": "Ưu thế vượt trội của pháp luật so với các quy phạm xã hội khác là?",
    "o": [
      "Tính cưỡng chế",
      "Tính rộng rãi",
      "Tính xã hội",
      "Tồn tại trong thời gian dài"
    ],
    "a": "A"
  },
  {
    "n": 72,
    "q": "Pháp luật ghi nhận các quan hệ xã hội chủ yếu và xác định quyền, nghĩa vụ pháp lý của các chủ thể trong quan hệ đó, thể hiện?",
    "o": [
      "Chức năng điều chỉnh các quan hệ xã hội của pháp luật",
      "Chức năng của pháp luật",
      "Chức năng giáo dục của pháp luật",
      "Nhiệm vụ của pháp luật"
    ],
    "a": "A"
  },
  {
    "n": 73,
    "q": "Nhận định nào sau đây sai khi đề cập đến chức năng của pháp luật?",
    "o": [
      "Pháp luật bảo vệ tất cả các quan hệ xã hội",
      "Pháp luật tác động đến các quan hệ xã hội chủ yếu, tạo hành lang pháp lý an toàn cho quan hệ xã hội đó tồn tại, phát triển",
      "Chức năng giáo dục của pháp luật thể hiện tính răn đe đối với hành vi vi phạm pháp luật và phòng ngừa chung cho toàn xã hội",
      "Không đáp án nào sai"
    ],
    "a": "A"
  },
  {
    "n": 74,
    "q": "Người lao động đình công theo quy định pháp luật đòi tăng lương, giảm giờ làm, thể hiện vai trò nào sau đây của pháp luật?",
    "o": [
      "Pháp luật làm ổn định những quan hệ mới",
      "Pháp luật là phương tiện để Nhà nước quản lý mọi mặt đời sống xã hội",
      "Pháp luật là phương tiện để bảo vệ các quyền, lợi ích hợp pháp của công dân",
      "Pháp luật là cơ sở để tạo lập mối quan hệ đối ngoại"
    ],
    "a": "C"
  },
  {
    "n": 75,
    "q": "Đề cập về mối quan hệ giữa pháp luật và Nhà nước, khẳng định nào sau đây là sai?",
    "o": [
      "Pháp luật và Nhà nước đều là hai yếu tố thuộc kiến trúc thượng tầng",
      "Nhà nước và pháp luật có mối quan hệ tác động qua lại lẫn nhau",
      "Nhà nước đứng trên pháp luật vì Nhà nước ban hành ra pháp luật",
      "Pháp luật là phương tiện để tổ chức và thực hiện quyền lực Nhà nước"
    ],
    "a": "C"
  },
  {
    "n": 76,
    "q": "Đề cập về mối quan hệ giữa pháp luật và Nhà nước, khẳng định nào sau đây là sai?",
    "o": [
      "Pháp luật và Nhà nước có chung điều kiện ra đời, tồn tại, thay đổi và tiêu vong",
      "Nhà nước và pháp luật có mối quan hệ tác động qua lại lẫn nhau theo hướng tích cực hoặc tiêu cực",
      "Pháp luật đứng trên Nhà nước vì nó là cơ sở pháp lý thừa nhận sự tồn tại của Nhà nước",
      "Tương ứng với mỗi kiểu Nhà nước thì có một kiểu pháp luật"
    ],
    "a": "C"
  },
  {
    "n": 77,
    "q": "Pháp luật là công cụ bảo vệ lợi ích của?",
    "o": [
      "Tổ chức tôn giáo",
      "Giai cấp thống trị",
      "Nhà nước và xã hội",
      "Nhân dân"
    ],
    "a": "B"
  },
  {
    "n": 78,
    "q": "Đề cập về mối quan hệ giữa pháp luật và kinh tế, khẳng định nào sau đây là sai?",
    "o": [
      "Đó là mối quan hệ giữa cơ sở thượng tầng và hạ tầng kiến trúc",
      "Pháp luật tác động đến kinh tế theo hướng tích cực hoặc tiêu cực",
      "Kinh tế giữ vai trò quyết định đối với pháp luật",
      "Pháp luật có tính độc lập tương đối và tác động mạnh mẽ đến kinh tế"
    ],
    "a": "A"
  },
  {
    "n": 79,
    "q": "Pháp luật công khai quy định về chế độ bóc lột nô lệ, thể hiện sự bất bình đẳng giữa chủ nô và nô lệ, đây là đặc điểm của kiểu pháp luật nào?",
    "o": [
      "Pháp luật chủ nô",
      "Pháp luật phong kiến",
      "Pháp luật tư sản",
      "Bao gồm các đáp án"
    ],
    "a": "A"
  },
  {
    "n": 80,
    "q": "Pháp luật quy định và bảo đảm thực hiện trên thực tế quyền tự do dân chủ của nhân dân; hạn chế sự bóc lột, bảo vệ quyền lợi của nhân dân. Đây là đặc điểm của kiểu pháp luật nào?",
    "o": [
      "Pháp luật chủ nô",
      "Pháp luật phong kiến",
      "Pháp luật tư sản",
      "Các đáp án đều sai"
    ],
    "a": "D"
  },
  {
    "n": 81,
    "q": "Pháp luật quy định đẳng cấp trong xã hội và đặc quyền, đặc lợi của địa chủ, phong kiến. Đây là đặc trưng của kiểu pháp luật nào?",
    "o": [
      "Pháp luật chủ nô",
      "Pháp luật phong kiến",
      "Pháp luật tư sản",
      "Pháp luật XHCN"
    ],
    "a": "B"
  },
  {
    "n": 82,
    "q": "Chọn phương án đúng điền vào chỗ trống: .....là cách thức mà giai cấp thống trị sử dụng để nâng ý chí của giai cấp mình lên thành pháp luật?",
    "o": [
      "Kiểu pháp luật",
      "Hình thức pháp luật",
      "Hình thức Nhà nước",
      "Hình thức văn bản"
    ],
    "a": "B"
  },
  {
    "n": 83,
    "q": "Kiểu pháp luật và hình thức pháp luật là hai khái niệm?",
    "o": [
      "Giống nhau",
      "Khác nhau",
      "Đối lập nhau",
      "Tương tự nhau"
    ],
    "a": "B"
  },
  {
    "n": 84,
    "q": "Hiện nay Việt Nam áp dụng hình thức pháp luật nào?",
    "o": [
      "Tập quán pháp",
      "Văn bản luật",
      "Văn bản quy phạm pháp luật",
      "Án lệ pháp"
    ],
    "a": "C"
  },
  {
    "n": 85,
    "q": "Việc phân định kiểu pháp luật là dựa trên cơ sở?",
    "o": [
      "Hình thái kinh tế - xã hội và bản chất Nhà nước",
      "Hình thái kinh tế - xã hội",
      "Kiểu Nhà nước",
      "Hình thức Nhà nước"
    ],
    "a": "B",
    "e": "Theo học thuyết Mác - Lênin, cơ sở để phân định các kiểu pháp luật trong lịch sử (chủ nô, phong kiến, tư sản, XHCN) là hình thái kinh tế - xã hội."
  },
  {
    "n": 86,
    "q": "Kiểu pháp luật..... thể hiện rõ sự bất bình đẳng giữa hai cấp đối kháng trong xã hội, công khai thừa nhận nô lệ không phải là công dân, họ là tài sản của.....?",
    "o": [
      "Phong kiến - giai cấp địa chủ",
      "Tư sản - giai cấp thống trị",
      "Chủ nô - giai cấp phong kiến",
      "Chủ nô - giai cấp chủ nô"
    ],
    "a": "D"
  },
  {
    "n": 87,
    "q": "Ba hình thức pháp luật cơ bản đã tồn tại trong lịch sử gồm tập quán pháp, tiền lệ pháp và hình thức nào sau đây?",
    "o": [
      "Quy phạm đạo đức",
      "Tín điều tôn giáo",
      "Văn bản quy phạm pháp luật",
      "Điều lệ của tổ chức xã hội"
    ],
    "a": "C",
    "e": "Trong lịch sử nhà nước và pháp luật đã tồn tại 3 hình thức pháp luật cơ bản là: tập quán pháp, tiền lệ pháp (án lệ pháp) và văn bản quy phạm pháp luật."
  },
  {
    "n": 88,
    "q": "Trong lịch sử xã hội đã tồn tại các hình thức pháp luật sau?",
    "o": [
      "Tập quán pháp",
      "Văn bản quy phạm pháp luật",
      "Tiền lệ pháp",
      "Bao gồm các đáp án"
    ],
    "a": "D"
  },
  {
    "n": 89,
    "q": "Hình thức Nhà nước thừa nhận một số tập quán lưu truyền trong xã hội và quy định thành cách xử sự chung là hình thức pháp luật nào sau đây?",
    "o": [
      "Tập quán pháp",
      "Văn bản quy phạm pháp luật",
      "Tiền lệ pháp",
      "Tiền lệ pháp và tập quán pháp"
    ],
    "a": "A"
  },
  {
    "n": 90,
    "q": "Nhận định nào sau đây là sai khi đề cập về tập quán pháp?",
    "o": [
      "Tập quán pháp là hình thức Nhà nước thừa nhận một số tập quán lưu truyền trong xã hội và quy định thành cách xử sự chung, được Nhà nước bảo đảm thực hiện",
      "Hình thức pháp luật xuất hiện sớm nhất là tập quán pháp",
      "Tất cả các tập quán đều trở thành pháp luật",
      "Hiện nay hình thức tập quán pháp được sử dụng hạn chế tại một số nước"
    ],
    "a": "C"
  },
  {
    "n": 91,
    "q": "Nhận định nào sau đây là sai?",
    "o": [
      "Tập quán pháp là hình thức Nhà nước thừa nhận một số tập quán lưu truyền trong xã hội và quy định thành cách xử sự chung, được Nhà nước bảo đảm thực hiện",
      "Hình thức tập quán pháp được sử dụng nhiều trong Nhà nước xã hội chủ nghĩa",
      "Văn bản quy phạm pháp luật là hình thức pháp luật tiến bộ nhất",
      "Hình thức tiền lệ pháp còn gọi là án lệ pháp"
    ],
    "a": "B"
  },
  {
    "n": 92,
    "q": "Việc Nhà nước thừa nhận một số quyết định của cơ quan hành chính và cơ quan xét xử trước đây làm mẫu để giải quyết các vụ việc tương tự xảy ra về sau gọi là hình thức pháp luật nào?",
    "o": [
      "Luật lệ pháp",
      "Tiền lệ pháp",
      "Văn bản quy phạm pháp luật",
      "Tương tự pháp"
    ],
    "a": "B"
  },
  {
    "n": 93,
    "q": "Khẳng định nào sau đây sai khi đề cập về hình thức tiền lệ pháp?",
    "o": [
      "Tiền lệ pháp là hình thức Nhà nước thừa nhận một số quyết định của cơ quan hành chính và cơ quan xét xử trước đây làm mẫu để giải quyết các vụ việc tương tự xảy ra về sau",
      "Hiện nay hình thức tiền lệ pháp được áp dụng phổ biến ở một số nước như Anh, Mỹ, Việt Nam",
      "Hạn chế của hình thức tiền lệ pháp là dễ tạo ra sự tùy tiện khi xử lý vi phạm",
      "Việc áp dụng án lệ pháp phải tuân theo trình tự, thủ tục chặt chẽ"
    ],
    "a": "B"
  },
  {
    "n": 94,
    "q": "Hình thức pháp luật này ngày càng được sử dụng rộng rãi ở các quốc gia vì nó khắc phục được những hạn chế của các hình thức pháp luật khác và có tính rõ ràng, cụ thể, được ban hành theo trình tự, thủ tục nhất định, đó là?",
    "o": [
      "Tiền lệ pháp",
      "Văn bản quy phạm pháp luật",
      "Văn bản luật",
      "Tập quán pháp"
    ],
    "a": "B"
  },
  {
    "n": 95,
    "q": "Đáp án nào sau đây không thuộc kiểu pháp luật chủ nô?",
    "o": [
      "Bộ luật Hammurabi",
      "Quốc triều hình luật",
      "Bộ luật Manu",
      "Luật Đôracông"
    ],
    "a": "B"
  },
  {
    "n": 96,
    "q": "Trong các bộ luật nổi tiếng sau thuộc kiểu pháp luật chủ nô, bộ luật nào hoàn thiện nhất?",
    "o": [
      "Bộ luật Hammurabi của Nhà nước CHNL Babilon",
      "Bộ luật Manu của Nhà nước CHNL Ấn Độ",
      "Luật mười hai bảng của Nhà nước CHNL La Mã",
      "Luật Đôracông của Nhà nước CHNL Hy Lạp"
    ],
    "a": "A"
  },
  {
    "n": 97,
    "q": "Để bảo đảm cho pháp luật được tôn trọng và thực hiện, Nhà nước có những biện pháp nào?",
    "o": [
      "Biện pháp về mặt kinh tế",
      "Biện pháp về mặt tổ chức",
      "Biện pháp cưỡng chế Nhà nước",
      "Bao gồm các đáp án"
    ],
    "a": "D"
  },
  {
    "n": 98,
    "q": "Thuộc tính nào sau đây là thuộc tính của pháp luật:",
    "o": [
      "Tính được đảm bảo thực hiện bằng nhà nước.",
      "Tính bắt buộc chung (hay tính quy phạm phổ biến).",
      "Tính xác định chặt chẽ về mặt hình thức.",
      "Tất cả các đáp án đều đúng."
    ],
    "a": "D",
    "e": "Pháp luật có 3 thuộc tính cơ bản: tính quy phạm phổ biến (bắt buộc chung), tính xác định chặt chẽ về mặt hình thức và tính được bảo đảm thực hiện bằng nhà nước (tính cưỡng chế).",
    "src": "PL1-EPU Câu 2"
  },
  {
    "n": 99,
    "q": "Chức năng nào sau đây là chức năng của pháp luật:",
    "o": [
      "Chức năng lập hiến và lập pháp. (Cq QH)",
      "Chức năng giám sát tối cao. (Cq VKS)",
      "Chức năng điều chỉnh các Quan hệ xã hội.",
      "Tất cả các chức năng trên đều đúng."
    ],
    "a": "C",
    "e": "Ba chức năng cơ bản của pháp luật là: điều chỉnh các quan hệ xã hội, bảo vệ các quan hệ xã hội và giáo dục. Lập hiến/lập pháp là quyền của Quốc hội; kiểm sát hoạt động tư pháp là chức năng của VKSND.",
    "src": "PL1-EPU Câu 3"
  },
  {
    "n": 100,
    "q": "Lịch sử xã hội loài người đã và đang trải qua mấy kiểu pháp luật:",
    "o": [
      "2 Kiểu pháp luật.",
      "3 Kiểu pháp luật.",
      "4 Kiểu pháp luật.",
      "5 Kiểu pháp luật."
    ],
    "a": "C",
    "e": "Tương ứng với 4 kiểu nhà nước trong lịch sử là 4 kiểu pháp luật: pháp luật chủ nô, pháp luật phong kiến, pháp luật tư sản và pháp luật xã hội chủ nghĩa.",
    "src": "PL1-EPU Câu 8"
  },
  {
    "n": 101,
    "q": "Chức năng nào không phải là chức năng của pháp luật:",
    "o": [
      "Chức năng điều chỉnh các Quan hệ xã hội.",
      "Chức năng xây dựng và bảo vệ tổ quốc.",
      "Chức năng bảo vệ các Quan hệ xã hội.",
      "Chức năng giáo dục."
    ],
    "a": "B",
    "e": "Ba chức năng của pháp luật gồm: chức năng điều chỉnh, chức năng bảo vệ các QHXH và chức năng giáo dục. 'Xây dựng và bảo vệ Tổ quốc' không phải là chức năng của pháp luật.",
    "src": "PL1-EPU Câu 9"
  },
  {
    "n": 102,
    "q": "Thuộc tính nào sau đây không phải là thuộc tính của pháp luật?",
    "o": [
      "Tính bắt buộc chung (hay tính quy phạm phổ biến).",
      "Tính xác định chặt chẽ về mặt hình thức.",
      "Tính giáo dục.",
      "Tính cưỡng chế."
    ],
    "a": "C",
    "e": "'Tính giáo dục' là một chức năng của pháp luật, không phải thuộc tính của pháp luật (3 thuộc tính là: tính bắt buộc chung, tính xác định chặt chẽ về hình thức, tính cưỡng chế nhà nước).",
    "src": "PL1-EPU Câu 10"
  },
  {
    "n": 103,
    "q": "Con đường hình thành nên pháp luật:",
    "o": [
      "Sáng tạo pháp luật.",
      "Sáng tạo pháp luật và tập quán pháp.",
      "Sáng tạo pháp luật và tiền lệ pháp.",
      "Sáng tạo pháp luật hoặc tập quán pháp và tiền lệ pháp."
    ],
    "a": "D",
    "e": "Pháp luật hình thành bằng con đường nhà nước ban hành mới các quy phạm pháp luật (sáng tạo pháp luật) hoặc thừa nhận các tập quán có sẵn (tập quán pháp) và các bản án, quyết định mẫu (tiền lệ pháp).",
    "src": "PL1-EPU Câu 11"
  },
  {
    "n": 104,
    "q": "Việc tòa án thường đưa các vụ án xét xử lưu động thể hiện chủ yếu chức năng nào của pháp luật:",
    "o": [
      "Chức năng điều chỉnh các Quan hệ xã hội.",
      "Chức năng bảo vệ các Quan hệ xã hội.",
      "Chức năng giáo dục pháp luật.",
      "Cả ba đáp án trên đều sai."
    ],
    "a": "C",
    "e": "Xét xử lưu động giúp tuyên truyền, phổ biến pháp luật trực quan, tác động đến nhận thức và ý thức pháp luật của đông đảo người dân — thể hiện chủ yếu chức năng giáo dục của pháp luật.",
    "src": "PL1-EPU Câu 12"
  },
  {
    "n": 105,
    "q": "Chức năng nào không phải là chức năng của pháp luật:",
    "o": [
      "Chức năng điều chỉnh các Quan hệ xã hội.",
      "Chức năng lập hiến và lập pháp.",
      "Chức năng bảo vệ các Quan hệ xã hội.",
      "Chức năng giáo dục."
    ],
    "a": "B",
    "e": "Lập hiến và lập pháp là quyền năng của Quốc hội (cơ quan quyền lực nhà nước cao nhất), không phải là chức năng của pháp luật.",
    "src": "PL1-EPU Câu 14"
  },
  {
    "n": 106,
    "q": "Khẳng định nào sau đây là đúng:",
    "o": [
      "Chỉ có Nhà nước mới có quyền ban hành pháp luật để quản lý xã hội",
      "Không chỉ nhà nước mà cả Tổ chức xã hội cũng có quyền ban hành pháp luật",
      "Tổ chức xã hội chỉ có quyền ban hành pháp luật khi được nhà nước trao quyền",
      "Tất các đáp án đều đúng"
    ],
    "a": "A",
    "e": "Pháp luật do Nhà nước ban hành hoặc thừa nhận; chỉ Nhà nước (thông qua các cơ quan nhà nước có thẩm quyền) mới có quyền ban hành pháp luật để quản lý xã hội.",
    "src": "PL2-EPU Câu 162"
  },
  {
    "n": 107,
    "q": "Khẳng định nào đúng:",
    "o": [
      "Quy phạm pháp luật có tính bắt buộc chung.",
      "Quy phạm pháp luật không có tính bắt buộc chung.",
      "Quy phạm xã hội có tính bắt buộc chung.",
      "Tất các đáp án đều đúng."
    ],
    "a": "A",
    "e": "Tính quy phạm phổ biến (tính bắt buộc chung) là thuộc tính đặc trưng của quy phạm pháp luật, khác với các quy phạm xã hội khác.",
    "src": "PL2-EPU Câu 164"
  },
  {
    "n": 108,
    "q": "Pháp luật của kiểu nhà nước Chủ nô là ý chí của giai cấp nào:",
    "o": [
      "Giai cấp Công nhân.",
      "Giai cấp Nông dân.",
      "Giai cấp Tư sản.",
      "Giai cấp Chủ nô."
    ],
    "a": "D",
    "e": "Pháp luật là ý chí của giai cấp thống trị được đề lên thành luật; pháp luật chủ nô thể hiện ý chí của giai cấp Chủ nô.",
    "src": "PL2-EPU Câu 280"
  },
  {
    "n": 109,
    "q": "Pháp luật của kiểu nhà nước Phong kiến là ý chí của giai cấp nào:",
    "o": [
      "Giai cấp Địa chủ.",
      "Giai cấp Nông dân.",
      "Giai cấp Tư sản.",
      "Giai cấp Chủ nô."
    ],
    "a": "A",
    "e": "Pháp luật phong kiến phản ánh và bảo vệ ý chí, lợi ích của giai cấp Địa chủ phong kiến.",
    "src": "PL2-EPU Câu 281"
  },
  {
    "n": 110,
    "q": "Pháp luật của kiểu nhà nước Tư bản chủ nghĩa là ý chí của giai cấp nào:",
    "o": [
      "Giai cấp Công nhân.",
      "Giai cấp Nông dân.",
      "Giai cấp Tư sản.",
      "Giai cấp Chủ nô."
    ],
    "a": "C",
    "e": "Pháp luật tư sản (tư bản chủ nghĩa) thể hiện ý chí của giai cấp Tư sản.",
    "src": "PL2-EPU Câu 282"
  },
  {
    "n": 111,
    "q": "Pháp luật chỉ ra đời và tồn tại trong xã hội có:",
    "o": [
      "Giai cấp và đấu tranh giai cấp.",
      "Nhiều cuộc bạo động.",
      "Nhiều tội phạm.",
      "Sự phát triển kinh tế hàng hóa."
    ],
    "a": "A",
    "e": "Cùng nguồn gốc với Nhà nước, Pháp luật chỉ ra đời và tồn tại trong xã hội có phân hóa giai cấp và đấu tranh giai cấp.",
    "src": "PL2-EPU Câu 284"
  },
  {
    "n": 112,
    "q": "Pháp luật chỉ diệt vong trong xã hội có:",
    "o": [
      "Nhiều gia đình bị tan vỡ.",
      "Không có giai cấp và không có đấu tranh giai cấp.",
      "Nhiều tội phạm.",
      "Sự phát triển kinh tế hàng hóa."
    ],
    "a": "B",
    "e": "Cùng với sự tiêu vong của Nhà nước, Pháp luật cũng sẽ tiêu vong trong xã hội cộng sản chủ nghĩa khi không còn giai cấp và không còn đấu tranh giai cấp.",
    "src": "PL2-EPU Câu 286"
  },
  {
    "n": 113,
    "q": "Các đáp án sau đều là quy phạm pháp luật, ngoại trừ?",
    "o": [
      "Nghị quyết của Quốc hội",
      "Quyết định của Chủ tịch nước",
      "Điều lệ Đoàn Thanh niên Cộng sản Hồ Chí Minh",
      "Nghị quyết của Hội đồng nhân dân"
    ],
    "a": "C"
  },
  {
    "n": 114,
    "q": "Các đáp án sau đều là quy phạm pháp luật, ngoại trừ?",
    "o": [
      "Quyết định của Thủ tướng Chính phủ",
      "Thông tư của Bộ trưởng Bộ Tài chính",
      "Điều lệ Hội Cựu chiến binh",
      "Nghị quyết Ủy ban Thường vụ Quốc hội"
    ],
    "a": "C"
  },
  {
    "n": 115,
    "q": "Các đáp án sau đều là quy phạm pháp luật, ngoại trừ?",
    "o": [
      "Nghị quyết của Hội đồng Thẩm phán Tòa án nhân dân Tối cao",
      "Nghị quyết của Hội đồng nhân dân Tp. Hồ Chí Minh",
      "Nghị quyết của Đảng Cộng sản",
      "Nghị quyết Ủy ban Thường vụ Quốc hội"
    ],
    "a": "C"
  },
  {
    "n": 116,
    "q": "Quy phạm pháp luật là quy tắc xử sự mang tính..... do..... ban hành và bảo đảm thực hiện, thể hiện ý chí và bảo vệ lợi ích của giai cấp thống trị để điều chỉnh các.....?",
    "o": [
      "Bắt buộc chung - Nhà nước - quan hệ pháp luật",
      "Bắt buộc - Nhà nước - quan hệ xã hội",
      "Bắt buộc chung - Quốc hội - quan hệ xã hội",
      "Bắt buộc chung - Nhà nước - quan hệ xã hội"
    ],
    "a": "D"
  },
  {
    "n": 117,
    "q": "Những quy tắc xử sự chung do Nhà nước ban hành và bảo đảm thực hiện để điều chỉnh các quan hệ xã hội theo định hướng và nhằm đạt được những mục đích nhất định, các quy tắc đó gọi là?",
    "o": [
      "Quy phạm luật pháp",
      "Vi phạm pháp luật",
      "Quy phạm pháp luật",
      "Văn bản pháp luật"
    ],
    "a": "C"
  },
  {
    "n": 118,
    "q": "Quy phạm pháp luật tồn tại trong xã hội nào?",
    "o": [
      "Xã hội có giai cấp",
      "Xã hội có Nhà nước",
      "Các đáp án đều đúng",
      "Xã hội có tư hữu"
    ],
    "a": "C"
  },
  {
    "n": 119,
    "q": "Quy phạm pháp luật là?",
    "o": [
      "Quy tắc xử sự chung tồn tại từ xã hội nguyên thủy đến nay để điều chỉnh các quan hệ xã hội",
      "Các quy phạm xã hội được lưu truyền từ xưa đến nay để điều chỉnh các quan hệ xã hội",
      "Quy tắc được hình thành dựa trên nhận thức về các quy luật tự nhiên, điều chỉnh mối quan hệ giữa người và máy móc",
      "Những quy tắc xử sự chung do Nhà nước ban hành và bảo đảm thực hiện để điều chỉnh các quan hệ xã hội theo định hướng và nhằm đạt được những mục đích nhất định"
    ],
    "a": "D"
  },
  {
    "n": 120,
    "q": "Quy phạm pháp luật và quy phạm xã hội?",
    "o": [
      "Là hai khái niệm đồng nhất",
      "Hoàn toàn giống nhau",
      "Hoàn toàn khác nhau",
      "Vừa có điểm giống nhau, vừa có điểm khác nhau"
    ],
    "a": "D"
  },
  {
    "n": 121,
    "q": "Trong xã hội có giai cấp, quy phạm nào sau đây có vai trò quan trọng nhất đối với việc duy trì trật tự xã hội?",
    "o": [
      "Quy phạm tập quán",
      "Quy phạm tôn giáo",
      "Quy phạm pháp luật",
      "Quy phạm đạo đức"
    ],
    "a": "C"
  },
  {
    "n": 122,
    "q": "Đặc điểm khác biệt nhất của quy phạm pháp luật so với các quy phạm xã hội khác là?",
    "o": [
      "Quy phạm pháp luật là quy tắc xử sự chung",
      "Quy phạm pháp luật có tính hệ thống",
      "Quy phạm pháp luật do các cơ quan Nhà nước có thẩm quyền ban hành và bảo đảm thực hiện",
      "Nội dung của quy phạm pháp luật quy định quyền và nghĩa vụ pháp lý của các bên tham gia quan hệ xã hội mà nó điều chỉnh"
    ],
    "a": "C"
  },
  {
    "n": 123,
    "q": "Cấu trúc pháp lý của một quy phạm pháp luật thông thường gồm có các bộ phận?",
    "o": [
      "Giả định",
      "Quy định",
      "Chế tài",
      "Bao gồm các đáp án"
    ],
    "a": "D"
  },
  {
    "n": 124,
    "q": "Chọn phương án đúng nhất điền vào chỗ trống: .....của quy phạm pháp luật chứa đựng mệnh lệnh của Nhà nước?",
    "o": [
      "Bộ phận giả định",
      "Bộ phận quy định",
      "Bộ phận chế tài",
      "Bộ phận quy định và bộ phận chế tài"
    ],
    "a": "B",
    "e": "Bộ phận quy định của quy phạm pháp luật nêu quy tắc xử sự (cho phép, bắt buộc, cấm đoán), tức chứa đựng mệnh lệnh của Nhà nước."
  },
  {
    "n": 125,
    "q": "Những điều kiện, hoàn cảnh có thể xảy ra trong thực tế cuộc sống mà Nhà nước dự liệu và dùng pháp luật tác động, được ghi nhận tại bộ phận..... của quy phạm pháp luật?",
    "o": [
      "Giả định",
      "Giả thuyết",
      "Quy định",
      "Giả định và quy định"
    ],
    "a": "A"
  },
  {
    "n": 126,
    "q": "Bộ phận nào sau đây không thể thiếu trong một quy phạm pháp luật?",
    "o": [
      "Bộ phận giả định và bộ phận chế tài",
      "Bộ phận giả định",
      "Bộ phận quy định",
      "Bộ phận chế tài"
    ],
    "a": "B",
    "e": "Trong cấu trúc quy phạm pháp luật, bộ phận giả định (nêu chủ thể, hoàn cảnh, điều kiện áp dụng) luôn phải được xác định để biết quy phạm tác động tới ai và trong tình huống nào."
  },
  {
    "n": 127,
    "q": "Trong một quy phạm pháp luật, bộ phận quan trọng nhất là?",
    "o": [
      "Bộ phận quy định và bộ phận chế tài",
      "Bộ phận giả định",
      "Bộ phận quy định",
      "Bộ phận chế tài"
    ],
    "a": "C",
    "e": "Bộ phận quy định là hạt nhân/trung tâm quan trọng nhất của quy phạm pháp luật vì trực tiếp nêu quy tắc xử sự bắt buộc chung của Nhà nước."
  },
  {
    "n": 128,
    "q": "Bộ phận nào của quy phạm pháp luật nhằm bảo đảm cho pháp luật được thực hiện nghiêm chỉnh?",
    "o": [
      "Giả định",
      "Quy định",
      "Chế tài",
      "Cả a, b, c đều đúng"
    ],
    "a": "C"
  },
  {
    "n": 129,
    "q": "Giới hạn Nhà nước đưa ra cho phép, cấm đoán, bắt buộc các chủ thể thực hiện hành vi hoặc tiến hành một công việc nhất định được ghi nhận tại bộ phận..... của quy phạm pháp luật?",
    "o": [
      "Giả định",
      "Chế định",
      "Quy định",
      "Chế tài"
    ],
    "a": "C"
  },
  {
    "n": 130,
    "q": "Giả định nêu lên nhiều điều kiện, hoàn cảnh và giữa chúng có mối liên hệ với nhau, gọi là?",
    "o": [
      "Giả định đơn giản",
      "Giả định phức hợp",
      "Giả định phức tạp",
      "Giả thuyết phức tạp"
    ],
    "a": "C"
  },
  {
    "n": 131,
    "q": "Những biện pháp cưỡng chế Nhà nước dự liệu áp dụng đối với chủ thể không thực hiện đúng pháp luật được ghi nhận tại bộ phận..... của quy phạm pháp luật?",
    "o": [
      "Giả định",
      "Quy định",
      "Chế định",
      "Chế tài"
    ],
    "a": "D"
  },
  {
    "n": 132,
    "q": "Một quy phạm pháp luật thông thường cấu trúc gồm có các bộ phận?",
    "o": [
      "Giả định, chế định, chế tài",
      "Giả thuyết, quy định, chế tài",
      "Giả định, chế tài",
      "Giả định, quy định, chế tài"
    ],
    "a": "D"
  },
  {
    "n": 133,
    "q": "Chọn phương án đúng nhất điền vào chỗ trống: .....là tổng thể các quy phạm pháp luật có mối liên hệ nội tại thống nhất với nhau, được phân thành các chế định pháp luật, các ngành luật và được thể hiện trong các văn bản quy phạm pháp luật do Nhà nước ban hành?",
    "o": [
      "Quan hệ pháp luật",
      "Hệ thống pháp luật",
      "Quy phạm pháp luật",
      "Ngành luật"
    ],
    "a": "B"
  },
  {
    "n": 134,
    "q": "Cấu trúc của hệ thống pháp luật được thể hiện?",
    "o": [
      "Cấu trúc bên trong gồm: quy phạm pháp luật, chế định pháp luật và ngành luật",
      "Cấu trúc bên trong và hình thức biểu hiện bên ngoài",
      "Hệ thống các văn bản do cơ quan nhà nước có thẩm quyền ban hành",
      "Cả a, b, c đều đúng"
    ],
    "a": "D"
  },
  {
    "n": 135,
    "q": "Cấu trúc bên trong của hệ thống pháp luật được hợp thành từ những yếu tố nào?",
    "o": [
      "Quy phạm pháp luật",
      "Chế định pháp luật",
      "Ngành luật",
      "Bao gồm cả a, b, c"
    ],
    "a": "D"
  },
  {
    "n": 136,
    "q": "Hình thức biểu hiện bên ngoài của hệ thống pháp luật là?",
    "o": [
      "Các quy phạm pháp luật",
      "Các loại văn bản luật",
      "Các văn bản quy phạm pháp luật",
      "Các ngành luật"
    ],
    "a": "C"
  },
  {
    "n": 137,
    "q": "Chọn phương án đúng nhất điền vào chỗ trống: .....là đơn vị nhỏ nhất cấu thành nên hệ thống pháp luật",
    "o": [
      "Ngành luật",
      "Văn bản pháp luật",
      "Chế định pháp luật",
      "Quy phạm pháp luật"
    ],
    "a": "D"
  },
  {
    "n": 138,
    "q": "Chọn phương án đúng nhất điền vào chỗ trống: .....là một nhóm các quy phạm pháp luật có đặc điểm chung, cùng điều chỉnh một nhóm quan hệ xã hội có cùng tính chất?",
    "o": [
      "Ngành luật",
      "Chế định pháp luật",
      "Quan hệ pháp luật",
      "Quy phạm pháp luật"
    ],
    "a": "B"
  },
  {
    "n": 139,
    "q": "Chọn phương án đúng nhất điền vào chỗ trống: .....là hệ thống các quy phạm pháp luật điều chỉnh các quan hệ cùng loại trong một lĩnh vực nhất định của đời sống xã hội?",
    "o": [
      "Hệ thống pháp luật",
      "Quan hệ pháp luật",
      "Pháp luật",
      "Ngành luật"
    ],
    "a": "D"
  },
  {
    "n": 140,
    "q": "Văn bản quy phạm pháp luật là văn bản do?",
    "o": [
      "Quốc hội ban hành",
      "Chủ tịch nước ban hành",
      "Chính phủ ban hành",
      "Cơ quan Nhà nước có thẩm quyền ban hành"
    ],
    "a": "D"
  },
  {
    "n": 141,
    "q": "Tính thứ bậc của các loại văn bản pháp luật được xác định theo thứ tự?",
    "o": [
      "Hiến pháp - Pháp lệnh - Các bộ luật, đạo luật - Các văn bản dưới luật",
      "Hiến pháp - Các bộ luật, đạo luật - Các văn bản dưới luật",
      "Các bộ luật, đạo luật - Hiến pháp - Pháp lệnh - Các văn bản dưới luật",
      "Pháp lệnh - Hiến pháp - Các bộ luật, đạo luật - Các văn bản dưới luật"
    ],
    "a": "B"
  },
  {
    "n": 142,
    "q": "Tiêu chuẩn xác định một hệ thống pháp luật hoàn thiện là?",
    "o": [
      "Tính toàn diện, tính đồng bộ",
      "Tính phù hợp",
      "Trình độ kỹ thuật pháp lý cao",
      "Cả a, b, c đều đúng"
    ],
    "a": "D"
  },
  {
    "n": 143,
    "q": "Trình tự trình bày các bộ phận giả định, quy định, chế tài của quy phạm pháp luật là?",
    "o": [
      "Giả định - Quy định - Chế tài",
      "Quy định - Chế tài - Giả định",
      "Giả định - Chế tài - Quy định",
      "Không nhất thiết phải như a, b, c"
    ],
    "a": "D"
  },
  {
    "n": 144,
    "q": "Theo Luật Ban hành văn bản quy phạm pháp luật 2015, những cơ quan nào sau đây có thẩm quyền ban hành văn bản quy phạm pháp luật dưới hình thức Nghị quyết?",
    "o": [
      "Quốc hội; Ủy ban Thường vụ Quốc hội",
      "Hội đồng Thẩm phán Tòa án nhân dân tối cao",
      "Hội đồng nhân dân các cấp",
      "Cả a, b, c đều đúng"
    ],
    "a": "D",
    "e": "Theo Điều 4 Luật Ban hành VBQPPL 2015, Quốc hội, UBTV Quốc hội, Hội đồng Thẩm phán TAND tối cao và HĐND các cấp ban hành Nghị quyết QPPL (Chính phủ ban hành Nghị định)."
  },
  {
    "n": 145,
    "q": "Chủ tịch nước được quyền ban hành?",
    "o": [
      "Lệnh, Quyết định",
      "Lệnh; Nghị quyết",
      "Nghị quyết; Nghị định",
      "Quyết định; Chỉ thị; Thông tư"
    ],
    "a": "A"
  },
  {
    "n": 146,
    "q": "Bộ trưởng có quyền ban hành?",
    "o": [
      "Quyết định; Nghị quyết; Chỉ thị",
      "Quyết định; Chỉ thị; Lệnh",
      "Quyết định; Chỉ thị; Thông tư",
      "Thông tư"
    ],
    "a": "D"
  },
  {
    "n": 147,
    "q": "Văn bản quy phạm pháp luật do Hội đồng nhân dân ban hành?",
    "o": [
      "Quyết định; Nghị quyết",
      "Quyết định; Chỉ thị",
      "Nghị quyết",
      "Quyết định; Thông tư"
    ],
    "a": "C"
  },
  {
    "n": 148,
    "q": "Viện trưởng Viện Kiểm sát nhân dân tối cao không có quyền ban hành?",
    "o": [
      "Nghị quyết",
      "Quyết định; chỉ thị; thông tư",
      "Thông tư",
      "Nghị quyết; thông tư"
    ],
    "a": "A"
  },
  {
    "n": 149,
    "q": "Thủ tướng Chính phủ không có quyền ban hành?",
    "o": [
      "Nghị quyết; Quyết định; Chỉ thị",
      "Quyết định",
      "Quyết định; chỉ thị",
      "Cả a, b, c đều sai"
    ],
    "a": "A",
    "e": "Theo Luật Ban hành văn bản quy phạm pháp luật, Thủ tướng Chính phủ chỉ ban hành Quyết định (không ban hành Nghị quyết hay Chỉ thị dưới dạng VBQPPL)."
  },
  {
    "n": 150,
    "q": "Theo quy định pháp luật, văn bản quy phạm pháp luật chỉ có hiệu lực thi hành khi?",
    "o": [
      "Văn bản quy phạm pháp luật đã được đăng công báo, trừ một số trường hợp đặc biệt được pháp luật quy định",
      "Sau khi văn bản quy phạm pháp luật được công bố",
      "Sau khi văn bản quy phạm pháp luật được ban hành",
      "Sau khi văn bản quy phạm pháp luật được thông qua"
    ],
    "a": "A"
  },
  {
    "n": 151,
    "q": "Theo Luật Ban hành văn bản quy phạm pháp luật, thời điểm có hiệu lực của văn bản quy phạm pháp luật do cơ quan nhà nước ở trung ương ban hành thông thường là?",
    "o": [
      "Được quy định trong văn bản quy phạm pháp luật",
      "Được quy định trong văn bản quy phạm pháp luật nhưng không sớm hơn bốn mươi lăm ngày, kể từ ngày công bố hoặc ký ban hành",
      "Kể từ ngày công bố văn bản quy phạm pháp luật",
      "Kể từ ngày ký ban hành văn bản quy phạm pháp luật"
    ],
    "a": "B",
    "e": "Theo Khoản 1 Điều 151 Luật Ban hành VBQPPL 2015, thời điểm có hiệu lực của VBQPPL của cơ quan nhà nước ở trung ương không sớm hơn 45 ngày kể từ ngày thông qua hoặc ký ban hành (trừ trường hợp theo thủ tục rút gọn)."
  },
  {
    "n": 152,
    "q": "Trường hợp Chính phủ ban hành một Nghị định mới thay thế cho một Nghị định đã được ban hành trước đó thì Nghị định đã ban hành trước đây sẽ?",
    "o": [
      "Phát sinh hiệu lực",
      "Tiếp tục có hiệu lực",
      "Chấm dứt hiệu lực",
      "Ngưng hiệu lực"
    ],
    "a": "C"
  },
  {
    "n": 153,
    "q": "Khẳng định nào sau đây là đúng?",
    "o": [
      "Hiệu lực hồi tố của văn bản quy phạm pháp luật được Nhà nước thừa nhận và áp dụng phổ biến",
      "Hiệu lực hồi tố của văn bản quy phạm pháp luật cho phép quy định trách nhiệm pháp lý mới đối với hành vi mà vào thời điểm thực hiện hành vi đó pháp luật không quy định trách nhiệm pháp lý",
      "Trong mọi trường hợp đều không áp dụng hiệu lực hồi tố của văn bản quy phạm pháp luật",
      "Trong những trường hợp thật cần thiết, phù hợp với nguyên tắc nhân đạo XHCN, Nhà nước cho phép sử dụng hiệu lực hồi tố trong một số quy phạm cụ thể."
    ],
    "a": "D"
  },
  {
    "n": 154,
    "q": "Một hệ thống pháp luật hoàn thiện được xác định dựa trên các tiêu chí nào?",
    "o": [
      "Tính thống nhất, tính toàn diện, tính phù hợp",
      "Tính toàn diện, tính đồng bộ, tính phù hợp, trình độ kỹ thuật pháp lý cao",
      "Tính đầy đủ, tính hợp lý, tính thống nhất, trình độ kỹ thuật pháp lý cao",
      "Cả a, c đều đúng"
    ],
    "a": "B"
  },
  {
    "n": 155,
    "q": "Văn bản nào có hiệu lực pháp lý cao nhất trong Hệ thống văn bản Quy phạm pháp luật sau đây:",
    "o": [
      "Pháp lệnh.",
      "Luật.",
      "Hiến pháp.",
      "Nghị quyết."
    ],
    "a": "C",
    "e": "Hiến pháp là đạo luật cơ bản của Nhà nước, có hiệu lực pháp lý cao nhất trong hệ thống văn bản quy phạm pháp luật Việt Nam (Điều 119 Hiến pháp 2013).",
    "src": "PL1-EPU Câu 15"
  },
  {
    "n": 156,
    "q": "Theo quy định của Luật ban hành văn bản quy phạm pháp luật 2015, cơ quan nào sau đây có quyền ban hành Nghị định:",
    "o": [
      "Quốc hội.",
      "Chính phủ.",
      "Bộ trưởng các Bộ.",
      "Tòa án nhân dân."
    ],
    "a": "B",
    "e": "Theo Khoản 5 Điều 4 Luật Ban hành VBQPPL 2015, Chính phủ có thẩm quyền ban hành Nghị định.",
    "src": "PL1-EPU Câu 16"
  },
  {
    "n": 157,
    "q": "Ủy ban Thường vụ Quốc hội có quyền ban hành những loại Văn bản Quy phạm pháp luật nào:",
    "o": [
      "Luật, nghị quyết.",
      "Luật, pháp lệnh.",
      "Pháp lệnh, nghị quyết.",
      "Pháp lệnh, nghị quyết, nghị định."
    ],
    "a": "C",
    "e": "Theo Khoản 3 Điều 4 Luật Ban hành VBQPPL 2015, Ủy ban Thường vụ Quốc hội có thẩm quyền ban hành Pháp lệnh và Nghị quyết.",
    "src": "PL1-EPU Câu 17"
  },
  {
    "n": 158,
    "q": "Có thể thay đổi hiệu lực của Văn bản Quy phạm pháp luật bằng cách:",
    "o": [
      "Ban hành mới Văn bản pháp luật.",
      "Sửa đổi, bổ sung các Văn bản pháp luật hiện hành.",
      "Đình chỉ, bãi bỏ các Văn bản pháp luật hiện hành.",
      "Tất cả các đáp án đều đúng."
    ],
    "a": "D",
    "e": "Hiệu lực của VBQPPL có thể thay đổi khi cơ quan có thẩm quyền ban hành văn bản mới thay thế, sửa đổi/bổ sung, hoặc đình chỉ/bãi bỏ văn bản hiện hành.",
    "src": "PL1-EPU Câu 18"
  },
  {
    "n": 159,
    "q": "Cơ quan nào là cơ quan hành chính nhà nước cao nhất của nước CHXHCN Việt Nam",
    "o": [
      "Chủ tịch nước.",
      "Chính phủ.",
      "Quốc hội.",
      "Tòa án nhân dân và Viện kiểm sát nhân dân."
    ],
    "a": "B",
    "e": "Theo Điều 94 Hiến pháp 2013, Chính phủ là cơ quan hành chính nhà nước cao nhất của nước CHXHCN Việt Nam.",
    "src": "PL1-EPU Câu 19"
  },
  {
    "n": 160,
    "q": "Tính xác định chặt chẽ về mặt hình thức là thuộc tính của:",
    "o": [
      "Quy phạm đạo đức.",
      "Quy phạm tập quán.",
      "Quy phạm tôn giáo.",
      "Quy phạm pháp luật."
    ],
    "a": "D",
    "e": "Chỉ quy phạm pháp luật mới có thuộc tính xác định chặt chẽ về mặt hình thức (được thể hiện trong các VBQPPL với tên loại, thẩm quyền, ngôn ngữ pháp lý chặt chẽ).",
    "src": "PL1-EPU Câu 20"
  },
  {
    "n": 161,
    "q": "Thủ tướng chính phủ có quyền ban hành những loại Văn bản Quy phạm pháp luật nào:",
    "o": [
      "Nghị định, quyết định.",
      "Nghị định, quyết định, chỉ thị.",
      "Quyết định, chỉ thị, thông tư.",
      "Quyết định."
    ],
    "a": "D",
    "e": "Theo Khoản 6 Điều 4 Luật Ban hành VBQPPL 2015, loại VBQPPL do Thủ tướng Chính phủ ban hành là Quyết định.",
    "src": "PL1-EPU Câu 21"
  },
  {
    "n": 162,
    "q": "Bộ trưởng có quyền ban hành những loại Văn bản Quy phạm pháp luật nào:",
    "o": [
      "Nghị quyết, quyết định.",
      "Pháp lệnh, quyết định.",
      "Nghị định, quyết định.",
      "Thông tư."
    ],
    "a": "D",
    "e": "Theo Khoản 8 Điều 4 Luật Ban hành VBQPPL 2015, Bộ trưởng, Thủ trưởng cơ quan ngang bộ ban hành VBQPPL dưới hình thức Thông tư.",
    "src": "PL1-EPU Câu 22"
  },
  {
    "n": 163,
    "q": "Văn bản nào có hiệu lực cao nhất trong các văn bản sau:",
    "o": [
      "Thông tư.",
      "Bộ Luật.",
      "Pháp lệnh.",
      "Chỉ thị."
    ],
    "a": "B",
    "e": "Thứ tự hiệu lực pháp lý giảm dần: Bộ luật/Luật (Quốc hội) > Pháp lệnh (UBTVQH) > Thông tư (Bộ trưởng); Chỉ thị không còn là VBQPPL.",
    "src": "PL1-EPU Câu 23"
  },
  {
    "n": 164,
    "q": "Về mặt cấu trúc, mỗi một Quy phạm pháp luật:",
    "o": [
      "Phải có cả ba bộ phận cấu thành: giả định, quy định, chế tài.",
      "Phải có ít nhất hai bộ phận trong ba bộ phận sau: giả định, quy định, chế tài.",
      "Chỉ cần có một trong ba bộ phận: giả định, quy định, chế tài.",
      "Tất cả các đáp án đều sai."
    ],
    "a": "B",
    "e": "Trong thực tế lập pháp, mỗi quy phạm pháp luật không bắt buộc phải đủ cả 3 bộ phận trong một điều luật, nhưng phải có ít nhất 2 trong 3 bộ phận (thường là Giả định + Quy định hoặc Giả định + Chế tài).",
    "src": "PL1-EPU Câu 24"
  },
  {
    "n": 165,
    "q": "Văn bản nào có hiệu lực cao nhất trong các văn bản sau:",
    "o": [
      "Luật.",
      "Pháp lệnh.",
      "Thông tư.",
      "Chỉ thị."
    ],
    "a": "A",
    "e": "Luật do Quốc hội ban hành nên có hiệu lực pháp lý cao hơn Pháp lệnh (UBTVQH), Thông tư (Bộ trưởng) và Chỉ thị.",
    "src": "PL1-EPU Câu 25"
  },
  {
    "n": 166,
    "q": "Phần quy định của Quy phạm pháp luật được hiểu:",
    "o": [
      "Là quy tắc xử sự mà mọi chủ thể phải tuân theo khi xuất hiện những điều kiện mà Quy phạm pháp luật đã dự kiến trước.",
      "Nêu lên đặc điểm, thời gian, chủ thể, tình huống, điều kiện, hoàn cảnh có thể xảy ra trong thực tế.",
      "Chỉ ra những biện pháp tác động mà nhà nước sẽ áp dụng đối với các chủ thể không thực hiện hoặc thực hiện không đúng mệnh lệnh đã nêu.",
      "Tất cả các đáp án đều đúng."
    ],
    "a": "A",
    "e": "Phần quy định nêu lên quy tắc xử sự (được làm gì, phải làm gì, không được làm gì) mà chủ thể phải tuân theo khi ở vào điều kiện nêu tại phần giả định.",
    "src": "PL1-EPU Câu 26"
  },
  {
    "n": 167,
    "q": "Quy phạm nào có chức năng điều chỉnh các Quan hệ xã hội:",
    "o": [
      "Quy phạm đạo đức.",
      "Quy phạm tập quán.",
      "Quy phạm tôn giáo.",
      "Tất cả các đáp án đều đúng."
    ],
    "a": "D",
    "e": "Mọi quy phạm xã hội (đạo đức, tập quán, tôn giáo, pháp luật...) đều có chức năng điều chỉnh các quan hệ xã hội trong phạm vi tương ứng của chúng.",
    "src": "PL1-EPU Câu 27"
  },
  {
    "n": 168,
    "q": "Đạo luật nào điều chỉnh việc ban hành Văn bản Quy phạm pháp luật:",
    "o": [
      "Luật tổ chức chính phủ.",
      "Hiến pháp.",
      "Luật tổ chức quốc hội.",
      "Luật ban hành Văn bản Quy phạm pháp luật."
    ],
    "a": "D",
    "e": "Việc xây dựng, ban hành VBQPPL được điều chỉnh trực tiếp bởi Luật Ban hành văn bản quy phạm pháp luật.",
    "src": "PL1-EPU Câu 28"
  },
  {
    "n": 169,
    "q": "Theo quy định của Luật ban hành văn bản quy phạm pháp luật 2015, cơ quan nào sau đây có quyền ban hành Thông tư:",
    "o": [
      "Quốc hội.",
      "Chính phủ.",
      "Bộ trưởng các Bộ.",
      "Tổng kiểm toán Nhà nước."
    ],
    "a": "C",
    "e": "Theo Điều 4 Luật Ban hành VBQPPL 2015, Bộ trưởng các Bộ ban hành Thông tư (Quốc hội ban hành HP/Luật/Nghị quyết; Chính phủ ban hành Nghị định; Tổng Kiểm toán Nhà nước ban hành Quyết định).",
    "src": "PL1-EPU Câu 29"
  },
  {
    "n": 170,
    "q": "Theo quy định của Luật ban hành văn bản quy phạm pháp luật 2015, cơ quan nào sau đây có quyền ban hành Nghị quyết:",
    "o": [
      "Quốc hội.",
      "Chính phủ.",
      "Bộ trưởng các Bộ.",
      "Tòa án nhân dân."
    ],
    "a": "A",
    "e": "Theo Khoản 2 Điều 4 Luật Ban hành VBQPPL 2015, Quốc hội có thẩm quyền ban hành Hiến pháp, Bộ luật, Luật và Nghị quyết.",
    "src": "PL1-EPU Câu 30"
  },
  {
    "n": 171,
    "q": "Theo quy định của Luật ban hành văn bản quy phạm pháp luật 2015, cơ quan nào sau đây có quyền ban hành Nghị quyết:",
    "o": [
      "Chính phủ.",
      "Chánh án Tòa án nhân dân tối cao.",
      "Viện trưởng viện Kiểm sát nhân dân tối cao.",
      "Hội đồng thẩm phán của Tòa án nhân dân tối cao."
    ],
    "a": "D",
    "e": "Theo Khoản 7 Điều 4 Luật Ban hành VBQPPL 2015, Hội đồng Thẩm phán Tòa án nhân dân tối cao có quyền ban hành Nghị quyết.",
    "src": "PL1-EPU Câu 31"
  },
  {
    "n": 172,
    "q": "Theo quy định của Luật ban hành văn bản quy phạm pháp luật 2015, cơ quan nào sau đây có quyền ban hành Thông tư:",
    "o": [
      "Quốc hội.",
      "Chính phủ.",
      "Chánh án tòa án nhân dân tối cao.",
      "Đài truyền hình Việt Nam."
    ],
    "a": "C",
    "e": "Theo Khoản 8 Điều 4 Luật Ban hành VBQPPL 2015, Chánh án Tòa án nhân dân tối cao có thẩm quyền ban hành Thông tư.",
    "src": "PL1-EPU Câu 32"
  },
  {
    "n": 173,
    "q": "Theo quy định của Luật ban hành văn bản quy phạm pháp luật 2015, cơ quan nào sau đây có quyền ban hành Thông tư:",
    "o": [
      "Quốc hội.",
      "Chính phủ.",
      "Viện trưởng Viện kiểm sát nhân dân tối cao.",
      "Văn phòng chủ tịch nước."
    ],
    "a": "C",
    "e": "Theo Khoản 8 Điều 4 Luật Ban hành VBQPPL 2015, Viện trưởng Viện kiểm sát nhân dân tối cao có thẩm quyền ban hành Thông tư.",
    "src": "PL1-EPU Câu 33"
  },
  {
    "n": 174,
    "q": "Theo quy định của Luật ban hành văn bản quy phạm pháp luật 2015, cơ quan nào sau đây có quyền ban hành Pháp lệnh:",
    "o": [
      "Chính phủ.",
      "Chánh án Tòa án nhân dân tối cao.",
      "Viện trưởng viện Kiểm sát nhân dân tối cao.",
      "Ủy ban thường vụ Quốc hội."
    ],
    "a": "D",
    "e": "Theo Khoản 3 Điều 4 Luật Ban hành VBQPPL 2015, Ủy ban Thường vụ Quốc hội là cơ quan duy nhất có quyền ban hành Pháp lệnh.",
    "src": "PL1-EPU Câu 34"
  },
  {
    "n": 175,
    "q": "Theo quy định của Luật ban hành văn bản quy phạm pháp luật 2015, cơ quan nào sau đây có quyền ban hành Luật:",
    "o": [
      "Chính phủ.",
      "Chánh án Tòa án nhân dân tối cao.",
      "Quốc hội.",
      "Ủy ban thường vụ Quốc hội."
    ],
    "a": "C",
    "e": "Theo Điều 69 Hiến pháp 2013 và Điều 4 Luật Ban hành VBQPPL 2015, Quốc hội là cơ quan duy nhất có quyền lập hiến và lập pháp (ban hành Luật, Bộ luật).",
    "src": "PL1-EPU Câu 35"
  },
  {
    "n": 176,
    "q": "Theo quy định của Luật ban hành văn bản quy phạm pháp luật 2015, cơ quan nào sau đây có quyền ban hành Quyết định:",
    "o": [
      "Chính phủ.",
      "Ủy ban thường vụ Quốc hội.",
      "Quốc hội.",
      "Chủ tịch nước."
    ],
    "a": "D",
    "e": "Theo Khoản 4 Điều 4 Luật Ban hành VBQPPL 2015, Chủ tịch nước ban hành Lệnh và Quyết định.",
    "src": "PL1-EPU Câu 36"
  },
  {
    "n": 177,
    "q": "Theo quy định của Luật ban hành văn bản quy phạm pháp luật 2015, cơ quan nào sau đây có quyền ban hành Quyết định:",
    "o": [
      "Tất cả các đáp án đều đúng.",
      "Bộ trưởng.",
      "Chánh án Tòa án nhân dân tối cao.",
      "Thủ tướng Chính phủ."
    ],
    "a": "D",
    "e": "Theo Khoản 6 Điều 4 Luật Ban hành VBQPPL 2015, Thủ tướng Chính phủ ban hành Quyết định (Bộ trưởng và Chánh án TAND tối cao ban hành Thông tư).",
    "src": "PL1-EPU Câu 37"
  },
  {
    "n": 178,
    "q": "Theo quy định của Luật ban hành văn bản quy phạm pháp luật 2015, cơ quan nào sau đây có quyền ban hành Lệnh:",
    "o": [
      "Thủ tướng Chính phủ.",
      "Bộ trưởng.",
      "Chánh án Tòa án nhân dân tối cao.",
      "Chủ tịch nước."
    ],
    "a": "D",
    "e": "Theo Khoản 4 Điều 4 Luật Ban hành VBQPPL 2015, Chủ tịch nước có thẩm quyền ban hành Lệnh và Quyết định.",
    "src": "PL1-EPU Câu 38"
  },
  {
    "n": 179,
    "q": "Trong Hệ thống pháp luật Việt Nam, để được coi là một ngành luật độc lập thì:",
    "o": [
      "Ngành luật đó phải có đối tượng điều chỉnh riêng.",
      "Ngành luật đó phải có phương pháp điều chỉnh riêng.",
      "Ngành luật đó phải có đối tượng điều chỉnh và phương pháp điều chỉnh riêng.",
      "Tất cả các đáp án đều sai."
    ],
    "a": "C",
    "e": "Căn cứ phân định một ngành luật độc lập trong hệ thống pháp luật là ngành luật đó phải có đối tượng điều chỉnh riêng và phương pháp điều chỉnh riêng.",
    "src": "PL1-EPU Câu 39"
  },
  {
    "n": 180,
    "q": "UBND và chủ tịch UBND các cấp có quyền ban hành những loại VBPL nào:",
    "o": [
      "Nghị định, quyết định.",
      "Quyết định, chỉ thị.",
      "Quyết định, chỉ thị, thông tư.",
      "Nghị định, nghị quyết, quyết định, chỉ thị."
    ],
    "a": "B",
    "e": "Xét về văn bản pháp luật (VBPL) nói chung ở địa phương, UBND ban hành Quyết định, Chủ tịch UBND ban hành Quyết định và Chỉ thị hành chính (không có quyền ban hành Nghị định, Nghị quyết hay Thông tư).",
    "src": "PL1-EPU Câu 40"
  },
  {
    "n": 181,
    "q": "Hội đồng nhân dân các cấp có quyền ban hành loại Văn bản nào sau đây:",
    "o": [
      "Nghị quyết.",
      "Nghị định.",
      "Nghị quyết, nghị định.",
      "Nghị quyết, nghị định, quyết định."
    ],
    "a": "A",
    "e": "Theo Luật Ban hành VBQPPL 2015, Hội đồng nhân dân các cấp ban hành văn bản quy phạm pháp luật dưới hình thức Nghị quyết.",
    "src": "PL1-EPU Câu 41"
  },
  {
    "n": 182,
    "q": "Chế tài của Quy phạm pháp luật là:",
    "o": [
      "Hình phạt nghiêm khắc của nhà nước đối với người có hành vi vi phạm pháp luật.",
      "Những hậu quả pháp lý bất lợi có thể áp dụng đối với người không thực hiện hoặc thực hiện không đúng quy định của Quy phạm pháp luật.",
      "Những biện pháp, tác động mà nhà nước dự kiến áp dụng đối với chủ thể vi phạm pháp luật.",
      "Tất cả các đáp án đều đúng."
    ],
    "a": "B",
    "e": "Chế tài là bộ phận của QPPL nêu lên những hậu quả pháp lý bất lợi (biện pháp tác động của Nhà nước) có thể áp dụng đối với chủ thể không thực hiện hoặc thực hiện không đúng phần quy định của QPPL.",
    "src": "PL1-EPU Câu 42"
  },
  {
    "n": 183,
    "q": "Phần giả định của Quy phạm pháp luật là:",
    "o": [
      "Quy tắc xử sự thể hiện ý chí của nhà nước mà mọi người phải thi hành khi xuất hiện những điều kiện mà QPPL đã dự kiến trước.",
      "Chỉ ra những biện pháp tác động mà nhà nước sẽ áp dụng đối với các chủ thể không thực hiện hoặc thực hiện không đúng mệnh lệnh của nhà nước đã nêu trong phần quy định.",
      "Nêu lên đặc điểm, thời gian, chủ thể, tình huống, điều kiện, hoàn cảnh có thể xảy ra trong thực tế, là môi trường tác động của Quy phạm pháp luật.",
      "Tất cả các đáp án đều đúng."
    ],
    "a": "C",
    "e": "Phần giả định nêu lên chủ thể, thời gian, địa điểm, tình huống, điều kiện, hoàn cảnh thực tế mà khi xảy ra thì chủ thể chịu sự tác động của quy phạm pháp luật.",
    "src": "PL1-EPU Câu 43"
  },
  {
    "n": 184,
    "q": "Văn bản nào có hiệu lực cao nhất trong trong số các loại văn bản sau:",
    "o": [
      "Pháp lệnh.",
      "Thông tư.",
      "Chỉ thị.",
      "Nghị định."
    ],
    "a": "A",
    "e": "Pháp lệnh do UBTVQH ban hành nên có hiệu lực pháp lý cao hơn Nghị định (Chính phủ), Thông tư (Bộ trưởng) và Chỉ thị.",
    "src": "PL1-EPU Câu 44"
  },
  {
    "n": 185,
    "q": "Văn bản nào có hiệu lực cao nhất trong trong số các loại văn bản sau:",
    "o": [
      "Quyết định của Thủ tướng Chính phủ.",
      "Thông tư.",
      "Chỉ thị.",
      "Nghị quyết của Quốc hội."
    ],
    "a": "D",
    "e": "Nghị quyết của Quốc hội do cơ quan quyền lực nhà nước cao nhất ban hành nên có hiệu lực cao hơn Quyết định của Thủ tướng Chính phủ, Thông tư và Chỉ thị.",
    "src": "PL1-EPU Câu 45"
  },
  {
    "n": 186,
    "q": "Văn bản nào có hiệu lực cao nhất trong trong số các loại văn bản sau:",
    "o": [
      "Lệnh.",
      "Thông tư.",
      "Luật.",
      "Nghị quyết của Quốc hội."
    ],
    "a": "C",
    "e": "Luật của Quốc hội có hiệu lực pháp lý cao hơn Nghị quyết của Quốc hội, Lệnh của Chủ tịch nước và Thông tư.",
    "src": "PL1-EPU Câu 46"
  },
  {
    "n": 187,
    "q": "Văn bản nào có hiệu lực cao nhất trong trong số các loại văn bản sau:",
    "o": [
      "Quyết định của Chủ tịch nước.",
      "Thông tư.",
      "Nghị định.",
      "Nghị quyết của Quốc hội."
    ],
    "a": "D",
    "e": "Nghị quyết của Quốc hội có hiệu lực pháp lý cao hơn Quyết định của Chủ tịch nước, Nghị định của Chính phủ và Thông tư.",
    "src": "PL1-EPU Câu 47"
  },
  {
    "n": 188,
    "q": "Đạo luật nào dưới đây quy định một cách cơ bản về chế độ chính trị, chế độ kinh tế, văn hóa, xã hội và tổ chức bộ máy Nhà nước:",
    "o": [
      "Luật tổ chức Quốc hội.",
      "Luật tổ chức Chính phủ.",
      "Luật tổ chức Hội đồng nhân dân và UBND.",
      "Hiến pháp."
    ],
    "a": "D",
    "e": "Hiến pháp là đạo luật cơ bản quy định về chế độ chính trị, kinh tế, văn hóa, xã hội, quốc phòng, an ninh, quyền con người, quyền công dân và tổ chức bộ máy Nhà nước.",
    "src": "PL1-EPU Câu 48"
  },
  {
    "n": 189,
    "q": "Trong một Quy phạm pháp luật:",
    "o": [
      "Phải có đầy đủ cả ba yếu tố cấu thành.",
      "Có thể chỉ có hai yếu tố cấu thành.",
      "Có thể chỉ có một yếu tố cấu thành.",
      "Tất cả các đáp án đều đúng."
    ],
    "a": "B",
    "e": "Trong thực tế trình bày điều luật, một quy phạm pháp luật có thể chỉ thể hiện hai yếu tố cấu thành (ví dụ Giả định + Quy định hoặc Giả định + Chế tài).",
    "src": "PL1-EPU Câu 49"
  },
  {
    "n": 190,
    "q": "Nguyên tắc “không áp dụng hiệu lực hồi tố” của Văn bản quy phạm pháp luật được hiểu là:",
    "o": [
      "Văn bản quy phạm pháp luật chỉ áp dụng trong phạm vi lãnh thổ Việt Nam.",
      "Văn bản quy phạm pháp luật chỉ áp dụng trong một khoảng thời gian nhất định.",
      "Văn bản quy phạm pháp luật không áp dụng đối với những hành vi xảy ra trước thời điểm văn bản đó có hiệu lực pháp luật.",
      "Văn bản quy phạm pháp luật áp dụng trong phạm vi lãnh thổ Việt Nam và trong một khoảng thời gian nhất định."
    ],
    "a": "C",
    "e": "Không áp dụng hiệu lực hồi tố (hiệu lực trở về trước) nghĩa là VBQPPL không áp dụng đối với hành vi xảy ra trước thời điểm văn bản đó có hiệu lực (trừ trường hợp quy định trách nhiệm pháp lý nhẹ hơn theo luật định).",
    "src": "PL1-EPU Câu 50"
  },
  {
    "n": 191,
    "q": "Quy phạm pháp luật là cách xử sự do nhà nước quy định để:",
    "o": [
      "Áp dụng cho một lần duy nhất và hết hiệu lực sau lần áp dụng đó.",
      "Áp dụng cho một lần duy nhất và vẫn còn hiệu lực sau lần áp dụng đó.",
      "Áp dụng cho nhiều lần và vẫn còn hiệu lực sau những lần áp dụng đó.",
      "Áp dụng cho nhiều lần và hết hiệu lực sau những lần áp dụng đó."
    ],
    "a": "C",
    "e": "Quy phạm pháp luật có tính quy phạm phổ biến, được áp dụng lặp đi lặp lại nhiều lần trong thực tế và vẫn còn hiệu lực cho đến khi bị sửa đổi, thay thế hoặc bãi bỏ.",
    "src": "PL1-EPU Câu 51"
  },
  {
    "n": 192,
    "q": "Dấu hiệu của Văn bản Quy phạm pháp luật là:",
    "o": [
      "Có tính bắt buộc chung.",
      "Được áp dụng nhiều lần.",
      "Do các cơ quan Nhà nước có thẩm quyền ban hành.",
      "Tất cả các đáp án đều đúng."
    ],
    "a": "D",
    "e": "Văn bản quy phạm pháp luật có đủ các dấu hiệu: do cơ quan/người có thẩm quyền ban hành theo trình tự luật định, chứa quy tắc xử sự mang tính bắt buộc chung và được áp dụng nhiều lần.",
    "src": "PL1-EPU Câu 52"
  },
  {
    "n": 193,
    "q": "Trong một Quy phạm pháp luật phải có ít nhất bao nhiêu bộ phận:",
    "o": [
      "Luôn có đầy đủ cả ba bộ phận",
      "Có thể chỉ có hai bộ phận",
      "Chỉ có một bộ phận",
      "Tất cả các đáp án đều đúng"
    ],
    "a": "B",
    "e": "Trong thực tế trình bày văn bản pháp luật, một quy phạm pháp luật không nhất thiết phải có đủ cả 3 bộ phận mà có thể chỉ gồm 2 bộ phận (ít nhất 2 bộ phận).",
    "src": "PL2-EPU Câu 165"
  },
  {
    "n": 194,
    "q": "Quy phạm pháp luật là cách xử sự do nhà nước quy định để:",
    "o": [
      "Áp dụng trong một hoàn cảnh cụ thể",
      "Áp dụng trong nhiều hoàn cảnh",
      "Áp dụng trong một số hoàn cảnh",
      "Tất cả các đáp án đều đúng"
    ],
    "a": "B",
    "e": "Quy phạm pháp luật là quy tắc xử sự chung có tính phổ biến, được đặt ra để áp dụng lặp đi lặp lại trong nhiều hoàn cảnh khi xuất hiện điều kiện dự liệu.",
    "src": "PL2-EPU Câu 166"
  },
  {
    "n": 195,
    "q": "Hoạt động áp dụng tương tự quy phạm là:",
    "o": [
      "Khi không có Quy phạm pháp luật áp dụng cho trường hợp đó",
      "Khi có cả Quy phạm pháp luật áp dụng cho trường hợp đó và cả Quy phạm pháp luật áp dụng cho trường hợp tương tự",
      "Khi không có Quy phạm pháp luật áp dụng cho trường hợp đó và không có Quy phạm pháp luật áp dụng cho trường hợp tương tự",
      "Khi không có Quy phạm pháp luật áp dụng cho trường hợp đó nhưng có Quy phạm pháp luật áp dụng cho trường hợp tương tự"
    ],
    "a": "D",
    "e": "Áp dụng tương tự quy phạm pháp luật là giải quyết vụ việc khi chưa có QPPL trực tiếp điều chỉnh trường hợp đó, nhưng có QPPL điều chỉnh một trường hợp khác có tính chất tương tự.",
    "src": "PL2-EPU Câu 167"
  },
  {
    "n": 196,
    "q": "UBND các cấp có quyền ban hành những loại Quy phạm pháp luật nào:",
    "o": [
      "Quyết định, thông tư",
      "Quyết định",
      "Quyết định, chỉ thị",
      "Nghị định, nghị quyết, quyết định"
    ],
    "a": "B",
    "e": "Theo Điều 4 Luật Ban hành VBQPPL 2015, Ủy ban nhân dân các cấp chỉ ban hành một loại văn bản quy phạm pháp luật duy nhất là Quyết định.",
    "src": "PL2-EPU Câu 169"
  },
  {
    "n": 197,
    "q": "Cơ quan có quyền ban hành Hiến pháp và luật là:",
    "o": [
      "Quốc hội",
      "Chủ tịch nước",
      "Tổng bí thư",
      "Chính phủ"
    ],
    "a": "A",
    "e": "Theo Điều 69 Hiến pháp 2013, Quốc hội là cơ quan duy nhất có quyền lập hiến và lập pháp (ban hành Hiến pháp, Bộ luật và Luật).",
    "src": "PL2-EPU Câu 170"
  },
  {
    "n": 198,
    "q": "Một Văn bản QPPL chấm dứt hiệu lực trong những trường hợp nào:",
    "o": [
      "Ban hành mới Văn bản QPPL",
      "Sửa đổi, bổ sung các Văn bản QPPL hiện hành",
      "Đình chỉ, bãi bỏ các Văn bản QPPL hiện hành",
      "Ban hành mới, sửa đổi, bổ sung các Văn bản QPPL"
    ],
    "a": "D",
    "e": "Theo Điều 154 Luật Ban hành VBQPPL 2015, VBQPPL hết hiệu lực một phần hoặc toàn bộ khi hết thời hạn, bị bãi bỏ hoặc được sửa đổi, bổ sung, thay thế bằng VBQPPL mới (lưu ý: đình chỉ chỉ làm tạm ngưng hiệu lực).",
    "src": "PL2-EPU Câu 171"
  },
  {
    "n": 199,
    "q": "Văn bản nào có hiệu lực cao nhất trong trong số các loại văn bản sau:",
    "o": [
      "Quyết định",
      "Nghị định",
      "Thông tư",
      "Chỉ thị"
    ],
    "a": "B",
    "e": "Nghị định do Chính phủ ban hành nên có hiệu lực pháp lý cao hơn Quyết định (của Thủ tướng/UBND), Thông tư (của Bộ trưởng) và Chỉ thị.",
    "src": "PL2-EPU Câu 173"
  },
  {
    "n": 200,
    "q": "Đặc điểm của Quy phạm pháp luật khác so với quy phạm xã hội.",
    "o": [
      "Thể hiện ý chí của giai cấp thống trị",
      "Có tính bắt buộc chung, tính hệ thống và thống nhất cao",
      "Được bảo đảm thực hiện bằng nhà nước, chủ yếu bởi sự cưỡng chế",
      "Tất các đáp án đều đúng"
    ],
    "a": "D",
    "e": "Khác với các quy phạm xã hội thông thường, quy phạm pháp luật thể hiện ý chí của giai cấp thống trị/nhà nước, có tính bắt buộc chung, tính hệ thống thống nhất cao và được đảm bảo thực hiện bằng sức mạnh cưỡng chế nhà nước.",
    "src": "PL2-EPU Câu 174"
  },
  {
    "n": 201,
    "q": "Chế tài của một Quy phạm pháp luật là:",
    "o": [
      "Hình phạt nghiêm khắc của nhà nước đối với người có hành vi vi phạm pháp luật Hành chính.",
      "Những hậu quả pháp lý bất lợi có thể áp dụng đối với người thực hiện đúng quy định của QPPL.",
      "Biện pháp cưỡng chế nhà nước áp dụng đối với chủ thể có hành vi trái pháp luật.",
      "Tất các đáp án đều sai."
    ],
    "a": "C",
    "e": "Chế tài của quy phạm pháp luật nêu lên các biện pháp tác động/cưỡng chế nhà nước (hậu quả pháp lý bất lợi) dự kiến áp dụng đối với chủ thể có hành vi trái pháp luật/vi phạm quy định của QPPL.",
    "src": "PL2-EPU Câu 175"
  },
  {
    "n": 202,
    "q": "Loại nguồn được công nhận trong Hệ thống pháp luật Việt Nam:",
    "o": [
      "Văn bản quy phạm pháp luật",
      "Văn bản quy phạm pháp luật và tập quán pháp",
      "Văn bản quy phạm pháp luật, tập quán pháp và tiền lệ pháp",
      "Tất các đáp án đều đúng."
    ],
    "a": "C",
    "e": "Hệ thống pháp luật Việt Nam hiện nay công nhận cả 3 loại nguồn pháp luật: Văn bản quy phạm pháp luật (nguồn chủ yếu), Tập quán pháp và Tiền lệ pháp (Án lệ).",
    "src": "PL2-EPU Câu 176"
  },
  {
    "n": 203,
    "q": "Văn bản nào sau đây là văn bản quy phạm pháp luật:",
    "o": [
      "Quyết định của Tổng kiểm toán Nhà nước",
      "Quyết định của Chủ tịch Hội đồng quản trị tập đoàn Điện lực.",
      "Quyết định của Hiệu trưởng Đại học Điện lực",
      "Tất các đáp án đều đúng."
    ],
    "a": "A",
    "e": "Theo Khoản 10 Điều 4 Luật Ban hành VBQPPL 2015, Quyết định của Tổng Kiểm toán Nhà nước là văn bản quy phạm pháp luật (còn quyết định của Tập đoàn hay Hiệu trưởng là văn bản nội bộ/cá biệt).",
    "src": "PL2-EPU Câu 177"
  },
  {
    "n": 204,
    "q": "Văn bản Quy phạm pháp luật nào do Bộ trưởng ban hành:",
    "o": [
      "Nghị định",
      "Nghị định, thông tư",
      "Nghị định, quyết định",
      "Thông tư"
    ],
    "a": "D",
    "e": "Theo Khoản 8 Điều 4 Luật Ban hành VBQPPL 2015, Bộ trưởng, Thủ trưởng cơ quan ngang bộ ban hành VBQPPL dưới hình thức Thông tư.",
    "src": "PL2-EPU Câu 178"
  },
  {
    "n": 205,
    "q": "Ngành luật nào không phải là ngành luật trong Hệ thống pháp luật Việt Nam:",
    "o": [
      "Ngành luật đất đai",
      "Ngành luật lao động",
      "Ngành luật tư pháp quốc tế",
      "Ngành luật đầu tư"
    ],
    "a": "D",
    "e": "Trong hệ thống các ngành luật cơ bản của Việt Nam, Luật Đầu tư không phải một ngành luật độc lập mà là một đạo luật/chế định thuộc ngành Luật Kinh tế.",
    "src": "PL2-EPU Câu 201"
  },
  {
    "n": 206,
    "q": "Ngành luật nào không phải là ngành luật trong Hệ thống pháp luật Việt Nam:",
    "o": [
      "Ngành luật kinh tế",
      "Ngành luật hành chính",
      "Ngành luật công pháp quốc tế",
      "Ngành luật cạnh tranh"
    ],
    "a": "D",
    "e": "Luật Cạnh tranh là một đạo luật/chế định pháp luật nằm trong ngành Luật Kinh tế (Thương mại), không phải là một ngành luật độc lập.",
    "src": "PL2-EPU Câu 202"
  },
  {
    "n": 207,
    "q": "Những quan hệ nảy sinh trong đời sống xã hội, được các quy phạm pháp luật điều chỉnh trong đó các chủ thể có những quyền và nghĩa vụ pháp lý nhất định, các quan hệ này là?",
    "o": [
      "Quan hệ pháp luật",
      "Quan hệ xã hội",
      "Vi phạm pháp luật",
      "Quan hệ kinh tế"
    ],
    "a": "A"
  },
  {
    "n": 208,
    "q": "Quan hệ pháp luật là?",
    "o": [
      "Quan hệ nảy sinh trong xã hội được các quy phạm pháp luật điều chỉnh",
      "Quan hệ xã hội",
      "Những quan hệ phát sinh khi có hành vi vi phạm pháp luật xảy ra",
      "Quan hệ kinh tế, quan hệ chính trị, quan hệ gia đình"
    ],
    "a": "A",
    "e": "Quan hệ pháp luật là những quan hệ xã hội được các quy phạm pháp luật điều chỉnh, làm phát sinh quyền và nghĩa vụ pháp lý giữa các chủ thể."
  },
  {
    "n": 209,
    "q": "Quan hệ pháp luật là hình thức đặc biệt của?",
    "o": [
      "Quan hệ lao động",
      "Quan hệ xã hội",
      "Quy phạm pháp luật",
      "Quan hệ chính trị"
    ],
    "a": "B"
  },
  {
    "n": 210,
    "q": "Quan hệ xã hội và quan hệ pháp luật có điểm giống nhau là?",
    "o": [
      "Đều là những quan hệ được pháp luật điều chỉnh",
      "Đều là những quan hệ nảy sinh trong đời sống xã hội",
      "Đều là những quan hệ nảy sinh trong lĩnh vực kinh tế, văn hóa",
      "Cả a, b, c đều đúng"
    ],
    "a": "B"
  },
  {
    "n": 211,
    "q": "Để quan hệ xã hội trở thành quan hệ pháp luật cần phải có?",
    "o": [
      "Quy phạm pháp luật và sự kiện pháp lý",
      "Quyền và nghĩa vụ quy định trong quy phạm pháp luật",
      "Chủ thể và khách thể quan hệ pháp luật",
      "Sự điều chỉnh của pháp luật"
    ],
    "a": "A"
  },
  {
    "n": 212,
    "q": "Quan hệ nào sau đây là quan hệ pháp luật?",
    "o": [
      "Quan hệ tình yêu nam nữ",
      "Quan hệ vợ chồng",
      "Quan hệ bạn bè",
      "Cả a, b, c đều đúng"
    ],
    "a": "B"
  },
  {
    "n": 213,
    "q": "Đặc điểm của quan hệ pháp luật là?",
    "o": [
      "Các quan hệ trong cuộc sống",
      "Quan hệ mang tính ý chí",
      "Các quan hệ trong sản xuất và kinh doanh",
      "Quan hệ do Nhà nước quy định"
    ],
    "a": "B"
  },
  {
    "n": 214,
    "q": "Quan hệ pháp luật là quan hệ xã hội có ý chí, ý chí đó là của?",
    "o": [
      "Nhà nước",
      "Nhà nước và các chủ thể tham gia vào quan hệ pháp luật",
      "Cá nhân và tổ chức",
      "Các đáp án đều sai"
    ],
    "a": "B"
  },
  {
    "n": 215,
    "q": "Quan hệ pháp luật là quan hệ xã hội được điều chỉnh bởi?",
    "o": [
      "Nhà nước",
      "Pháp luật",
      "Quy tắc tôn giáo",
      "Nghị quyết của Đảng"
    ],
    "a": "B"
  },
  {
    "n": 216,
    "q": "Quy phạm pháp luật chỉ có thể làm nảy sinh quan hệ pháp luật giữa các chủ thể khi gắn liền với?",
    "o": [
      "Nhà nước",
      "Sự kiện pháp lý",
      "Nghĩa vụ pháp lý",
      "Bao gồm các đáp án"
    ],
    "a": "B"
  },
  {
    "n": 217,
    "q": "Quan hệ pháp luật phát sinh, thay đổi, chấm dứt dưới tác động của?",
    "o": [
      "Quy phạm pháp luật",
      "Năng lực chủ thể",
      "Sự kiện pháp lý",
      "Cả a, b, c đều đúng"
    ],
    "a": "D"
  },
  {
    "n": 218,
    "q": "Nội dung của quan hệ pháp luật được thể hiện?",
    "o": [
      "Chủ thể tham gia thực hiện quyền theo quy định của pháp luật",
      "Chủ thể tham gia là các cá nhân hoặc tổ chức có đủ tư cách pháp lý",
      "Chủ thể tham gia có những quyền và nghĩa vụ do pháp luật quy định",
      "Chủ thể tham gia phải thực hiện nghĩa vụ theo quy định của pháp luật"
    ],
    "a": "C"
  },
  {
    "n": 219,
    "q": "Một cá nhân trở thành chủ thể của quan hệ pháp luật cần phải?",
    "o": [
      "Thực hiện nghĩa vụ pháp lý do pháp luật quy định",
      "Không mắc bệnh tâm thần",
      "Có năng lực pháp luật và năng lực hành vi",
      "Cả a, b, c đều đúng"
    ],
    "a": "C"
  },
  {
    "n": 220,
    "q": "Cấu trúc pháp lý của một quan hệ pháp luật gồm các yếu tố cơ bản như sau?",
    "o": [
      "Quyền và nghĩa vụ của các bên",
      "Chủ thể, khách thể và nội dung",
      "Năng lực pháp luật và năng lực hành vi",
      "Bao gồm cả a, b, c"
    ],
    "a": "B"
  },
  {
    "n": 221,
    "q": "Chủ thể của quan hệ pháp luật là?",
    "o": [
      "Nhà nước, tất cả mọi cá nhân và tổ chức trong xã hội",
      "Những tổ chức có tiềm lực kinh tế",
      "Cá nhân hay tổ chức có năng lực chủ thể tham gia vào quan hệ pháp luật",
      "Những cá nhân từ đủ 18 tuổi trở lên và có trí óc bình thường"
    ],
    "a": "C"
  },
  {
    "n": 222,
    "q": "Năng lực pháp luật của cá nhân xuất hiện từ khi?",
    "o": [
      "Cá nhân đủ 18 tuổi",
      "Cá nhân sinh ra",
      "Cá nhân tham gia vào quan hệ pháp luật",
      "Cá nhân có khả năng nhận thức và điều khiển hành vi của mình"
    ],
    "a": "B"
  },
  {
    "n": 223,
    "q": "Khi nghiên cứu về năng lực chủ thể quan hệ pháp luật, thì khẳng định nào sau đây là sai?",
    "o": [
      "Năng lực pháp luật là tiền đề cho năng lực hành vi",
      "Năng lực pháp luật là khả năng có quyền và nghĩa vụ pháp lý mà nhà nước quy định cho các tổ chức, cá nhân nhất định",
      "Năng lực pháp luật của người thành niên thì rộng hơn người chưa thành niên",
      "Năng lực pháp luật của cá nhân chỉ được quy định trong các văn bản luật"
    ],
    "a": "D"
  },
  {
    "n": 224,
    "q": "Khi nghiên cứu về năng lực chủ thể của quan hệ pháp luật, thì khẳng định nào sau đây là đúng?",
    "o": [
      "Cá nhân có năng lực pháp luật thì cũng có năng lực hành vi",
      "Cá nhân có năng lực hành vi thì cũng có năng lực pháp luật",
      "Cá nhân không có năng lực hành vi thì cũng không có năng lực pháp luật",
      "Cả a, b, c đều đúng"
    ],
    "a": "B"
  },
  {
    "n": 225,
    "q": "Năng lực hành vi của cá nhân chỉ xuất hiện khi?",
    "o": [
      "Cá nhân đủ 18 tuổi, không mắc bệnh tâm thần",
      "Cá nhân đủ 16 tuổi, có trí óc bình thường",
      "Cá nhân đã đến độ tuổi nhất định và có những điều kiện nhất định",
      "Được Nhà nước quy định"
    ],
    "a": "C"
  },
  {
    "n": 226,
    "q": "Một tổ chức có tư cách pháp nhân khi có điều kiện?",
    "o": [
      "Được thành lập hợp pháp, có cơ cấu tổ chức chặt chẽ",
      "Có tài sản độc lập với cá nhân, tổ chức khác",
      "Nhân danh mình tham gia các quan hệ pháp luật một cách độc lập",
      "Cả a, b, c đều đúng"
    ],
    "a": "D"
  },
  {
    "n": 227,
    "q": "Khi nghiên cứu về chủ thể quan hệ pháp luật thì khẳng định nào sau đây là đúng?",
    "o": [
      "Tất cả mọi cá nhân đều có thể trở thành chủ thể của quan hệ pháp luật",
      "Tất cả mọi tổ chức đều có thể trở thành chủ thể của quan hệ pháp luật",
      "Tất cả mọi cá nhân và tổ chức có đủ những điều kiện do pháp luật quy định đều có thể trở thành chủ thể của quan hệ pháp luật",
      "Tất cả các cơ quan, đơn vị, tổ chức và cá nhân trong xã hội đều có thể trở thành chủ thể của quan hệ pháp luật"
    ],
    "a": "C"
  },
  {
    "n": 228,
    "q": "Khi nghiên cứu về quyền chủ thể trong quan hệ pháp luật, thì khẳng định nào sau đây là đúng?",
    "o": [
      "Khả năng được lựa chọn những xử sự theo ý muốn chủ quan của mình",
      "Khả năng yêu cầu các chủ thể khác thực hiện nghĩa vụ để bảo đảm việc thực hiện quyền của mình",
      "Khả năng yêu cầu cơ quan Nhà nước có thẩm quyền bảo vệ quyền của mình khi bị phía chủ thể bên kia vi phạm",
      "Cả a, b, c đều đúng"
    ],
    "a": "D"
  },
  {
    "n": 229,
    "q": "Nghĩa vụ pháp lý của chủ thể gồm có?",
    "o": [
      "Chủ thể phải tiến hành một số hành vi nhất định do pháp luật quy định",
      "Chủ thể phải tự kiềm chế, không được thực hiện một số hành vi nhất định",
      "Chủ thể phải chịu trách nhiệm pháp lý khi không thực hiện theo cách xử sự bắt buộc mà pháp luật đã quy định",
      "Cả a, b, c đều đúng"
    ],
    "a": "D"
  },
  {
    "n": 230,
    "q": "Khách thể của quan hệ pháp luật là?",
    "o": [
      "Các lợi ích vật chất hoặc tinh thần",
      "Các quy định của cơ quan Nhà nước",
      "Lợi ích vật chất mà các chủ thể của quan hệ đó hướng tới khi tham gia quan hệ",
      "Yếu tố thúc đẩy chủ thể tham gia quan hệ pháp luật"
    ],
    "a": "D"
  },
  {
    "n": 231,
    "q": "Sự kiện pháp lý là những sự kiện xảy ra?",
    "o": [
      "Từ hành vi xử sự của con người",
      "Từ thực tiễn đời sống xã hội",
      "Trong thực tiễn đời sống mà sự xuất hiện hay mất đi của nó được pháp luật gắn với việc hình thành, thay đổi hay chấm dứt quan hệ pháp luật",
      "Cả a, b, c đều đúng"
    ],
    "a": "C"
  },
  {
    "n": 232,
    "q": "Khi nghiên cứu về chủ thể quan hệ pháp luật thì khẳng định nào sau đây là đúng?",
    "o": [
      "Mọi cá nhân đều có năng lực hành vi như nhau",
      "Mọi cá nhân đạt độ tuổi do luật định được tham gia vào tất cả quan hệ pháp luật",
      "Mọi tổ chức đều được tham gia vào tất cả quan hệ pháp luật",
      "Mọi chủ thể tham gia vào quan hệ pháp luật đều có quyền và nghĩa vụ nhất định"
    ],
    "a": "D"
  },
  {
    "n": 233,
    "q": "Khi nghiên cứu về đặc điểm của quan hệ pháp luật thì khẳng định nào sau đây là sai?",
    "o": [
      "Quan hệ pháp luật là loại quan hệ có ý chí",
      "Quan hệ pháp luật xuất hiện dựa trên cơ sở quy phạm pháp luật",
      "Quan hệ pháp luật do Nhà nước quy định",
      "Quan hệ pháp luật luôn gắn liền với sự kiện pháp lý"
    ],
    "a": "C"
  },
  {
    "n": 234,
    "q": "Khả năng chủ thể có quyền hoặc có nghĩa vụ pháp lý do Nhà nước quy định, gọi là?",
    "o": [
      "Khả năng pháp lý",
      "Năng lực pháp luật",
      "Năng lực hành vi",
      "Bao gồm các đáp án"
    ],
    "a": "B"
  },
  {
    "n": 235,
    "q": "Khả năng Nhà nước thừa nhận cho chủ thể bằng hành vi của mình có thể xác lập và thực hiện quyền hoặc nghĩa vụ pháp lý, gọi là?",
    "o": [
      "Khả năng hành vi",
      "Năng lực pháp luật",
      "Năng lực hành vi",
      "Năng lực pháp lý"
    ],
    "a": "C"
  },
  {
    "n": 236,
    "q": "Năng lực pháp luật và năng lực hành vi là những thuộc tính không tách rời của mỗi cá nhân, đều do Nhà nước thừa nhận cho họ nên gọi là?",
    "o": [
      "Thuộc tính tự nhiên",
      "Năng lực pháp lý",
      "Thuộc tính pháp lý",
      "Bao gồm các đáp án"
    ],
    "a": "C"
  },
  {
    "n": 237,
    "q": "Khẳng định nào sau đây là sai?",
    "o": [
      "Năng lực pháp luật là tiền đề của năng lực hành vi",
      "Năng lực hành vi đầy đủ chỉ có ở những chủ thể đáp ứng đầy đủ các điều kiện do pháp luật quy định",
      "Năng lực pháp luật và năng lực hành vi là những thuộc tính tự nhiên của mỗi cá nhân, có sẵn khi cá nhân sinh ra",
      "Năng lực chủ thể pháp luật luôn mang tính giai cấp"
    ],
    "a": "C"
  },
  {
    "n": 238,
    "q": "Chủ thể phổ biến nhất tham gia vào quan hệ pháp luật là?",
    "o": [
      "Cá nhân",
      "Pháp nhân",
      "Tổ chức",
      "Hộ gia đình"
    ],
    "a": "A"
  },
  {
    "n": 239,
    "q": "Điều kiện để một tổ chức tham gia vào một Quan hệ pháp luật cụ thể:",
    "o": [
      "Chỉ cần có Năng lực hành vi.",
      "Chỉ cần có Năng lực pháp luật.",
      "Có năng lực chủ thể.",
      "Tất cả các đáp án đều sai."
    ],
    "a": "C",
    "e": "Để tham gia vào một quan hệ pháp luật cụ thể, chủ thể (cá nhân hoặc tổ chức) phải có năng lực chủ thể (bao gồm đầy đủ cả năng lực pháp luật và năng lực hành vi).",
    "src": "PL1-EPU Câu 53"
  },
  {
    "n": 240,
    "q": "Điều kiện để làm phát sinh, thay đổi hay chấm dứt một Quan hệ pháp luật?",
    "o": [
      "Khi có Quy phạm pháp luật điều chỉnh Quan hệ pháp luật tương ứng.",
      "Khi xảy ra sự kiện pháp lý.",
      "Khi xuất hiện chủ thể pháp luật trong trường hợp cụ thể.",
      "Tất cả các đáp án đều đúng."
    ],
    "a": "D",
    "e": "Quan hệ pháp luật chỉ phát sinh, thay đổi hoặc chấm dứt khi hội đủ 3 điều kiện: có quy phạm pháp luật điều chỉnh, có chủ thể có năng lực chủ thể và có sự kiện pháp lý xảy ra.",
    "src": "PL1-EPU Câu 54"
  },
  {
    "n": 241,
    "q": "Khẳng định nào sau đây là đúng:",
    "o": [
      "Sự kiện pháp lý là sự cụ thể hoá phần giả định của Quy phạm pháp luật trong thực tiễn.",
      "Sự kiện pháp lý là sự cụ thể hoá phần giả định và quy định của Quy phạm pháp luật trong thực tiễn.",
      "Sự kiện pháp lý là sự cụ thể hoá phần giả định, quy định và chế tài của Quy phạm pháp luật trong thực tiễn.",
      "Tất cả các đáp án đều đúng."
    ],
    "a": "A",
    "e": "Sự kiện pháp lý là những hoàn cảnh, tình huống, điều kiện thực tế của đời sống cụ thể hóa phần giả định của quy phạm pháp luật, làm phát sinh, thay đổi hoặc chấm dứt QHPL.",
    "src": "PL1-EPU Câu 55"
  },
  {
    "n": 242,
    "q": "Điều kiện để trở thành chủ thể của Quan hệ pháp luật:",
    "o": [
      "Có năng lực chủ thể.",
      "Có Năng lực hành vi.",
      "Có Năng lực pháp luật.",
      "Tất cả các đáp án đều sai."
    ],
    "a": "A",
    "e": "Điều kiện để cá nhân, tổ chức trở thành chủ thể của quan hệ pháp luật là phải có năng lực chủ thể (gồm năng lực pháp luật và năng lực hành vi).",
    "src": "PL1-EPU Câu 56"
  },
  {
    "n": 243,
    "q": "Năng lực pháp luật của chủ thể Quan hệ pháp luật là:",
    "o": [
      "Khả năng của chủ thể có được các quyền chủ thể và mang các nghĩa vụ pháp lý mà nhà nước thừa nhận.",
      "Khả năng của chủ thể được nhà nước thừa nhận, bằng các hành vi của mình thực hiện các quyền chủ thể và nghĩa vụ pháp lý, tham gia vào các Quan hệ pháp luật.",
      "Khả năng nhận thức, khả năng điều khiển hành vi và đạt độ tuổi nhất định.",
      "Tất cả các đáp án đều sai."
    ],
    "a": "A",
    "e": "Năng lực pháp luật là khả năng của chủ thể có được các quyền chủ thể và mang các nghĩa vụ pháp lý do Nhà nước quy định/thừa nhận.",
    "src": "PL1-EPU Câu 57"
  },
  {
    "n": 244,
    "q": "Điều kiện để một tổ chức được coi là pháp nhân:",
    "o": [
      "Được thành lập hợp pháp; Có cơ cấu tổ chức chặt chẽ.",
      "Có tài sản độc lập với tài sản của tổ chức, cá nhân khác và tự chịu trách nhiệm bằng tài sản đó",
      "Nhân danh mình tham gia vào các Quan hệ pháp luật một cách độc lập.",
      "Được thành lập hợp pháp; có cơ cấu tổ chức chặt chẽ, có tài sản độc lập với tài sản của tổ chức, cá nhân khác và tự chịu trách nhiệm bằng tài sản đó; nhân danh mình tham gia vào các Quan hệ pháp luật một cách độc lập."
    ],
    "a": "D",
    "e": "Theo Điều 74 Bộ luật Dân sự 2015, một tổ chức được công nhận là pháp nhân khi có đủ 4 điều kiện: được thành lập hợp pháp; có cơ cấu tổ chức chặt chẽ; có tài sản độc lập và tự chịu trách nhiệm bằng tài sản đó; nhân danh mình tham gia QHPL một cách độc lập.",
    "src": "PL1-EPU Câu 58"
  },
  {
    "n": 245,
    "q": "Chủ thể của Quan hệ pháp luật là:",
    "o": [
      "Bất kỳ cá nhân, tổ chức nào trong một nhà nước.",
      "Cá nhân, tổ chức được nhà nước công nhận có khả năng tham gia vào các Quan hệ pháp luật.",
      "Cá nhân, tổ chức cụ thể có được những quyền và mang những nghĩa vụ pháp lý nhất định được chỉ ra trong các Quan hệ pháp luật cụ thể.",
      "Tất cả các đáp án đều sai."
    ],
    "a": "C",
    "e": "Chủ thể của quan hệ pháp luật là những cá nhân, tổ chức cụ thể đáp ứng năng lực chủ thể, trực tiếp tham gia và mang các quyền, nghĩa vụ pháp lý nhất định trong quan hệ pháp luật cụ thể đó.",
    "src": "PL1-EPU Câu 59"
  },
  {
    "n": 246,
    "q": "Khẳng định nào sau đây là đúng:",
    "o": [
      "Các quy phạm xã hội không phải là Quy phạm pháp luật cũng mang tính bắt buộc chung.",
      "Quy phạm pháp luật mang tính bắt buộc chung.",
      "Các quy phạm xã hội không phải là Quy phạm pháp luật cũng mang tính cưỡng chế nhưng không mang tính bắt buộc chung.",
      "Tất cả các đáp án đều sai."
    ],
    "a": "B",
    "e": "Chỉ quy phạm pháp luật mới mang tính bắt buộc chung (quy phạm phổ biến) đối với mọi cá nhân, tổ chức thuộc phạm vi điều chỉnh; các quy phạm xã hội khác không có tính bắt buộc chung trên phạm vi toàn xã hội.",
    "src": "PL1-EPU Câu 60"
  },
  {
    "n": 247,
    "q": "Năng lực hành vi của chủ thể Quan hệ pháp luật là:",
    "o": [
      "Khả năng của chủ thể có được các quyền chủ thể và mang các nghĩa vụ pháp lý mà nhà nước thừa nhận.",
      "Khả năng của chủ thể được nhà nước thừa nhận, bằng các hành vi của mình thực hiện các quyền chủ thể và nghĩa vụ pháp lý, tham gia vào các Quan hệ pháp luật.",
      "Khả năng của chủ thể được nhà nước cho phép tham gia các Quan hệ pháp luật.",
      "Khả năng của các chủ thể được làm những gì mà pháp luật không cấm."
    ],
    "a": "B",
    "e": "Năng lực hành vi là khả năng của chủ thể được Nhà nước thừa nhận, bằng chính hành vi của mình xác lập và thực hiện các quyền, nghĩa vụ pháp lý khi tham gia quan hệ pháp luật.",
    "src": "PL1-EPU Câu 61"
  },
  {
    "n": 248,
    "q": "Khẳng định nào sau đây là đúng:",
    "o": [
      "Sự kiện pháp lý là sự cụ thể hoá phần giả định của Quy phạm pháp luật trong thực tiễn.",
      "Sự kiện pháp lý là sự cụ thể hoá phần quy định của Quy phạm pháp luật trong thực tiễn.",
      "Sự kiện pháp lý là sự cụ thể hoá phần chế tài của Quy phạm pháp luật trong thực tiễn.",
      "Tất cả các đáp án đều sai."
    ],
    "a": "A",
    "e": "Sự kiện pháp lý chính là sự cụ thể hóa phần giả định của quy phạm pháp luật trong thực tiễn đời sống.",
    "src": "PL1-EPU Câu 62"
  },
  {
    "n": 249,
    "q": "Sự kiện pháp lý có thể:",
    "o": [
      "Làm phát sinh một Quan hệ pháp luật cụ thể.",
      "Làm thay đổi một Quan hệ pháp luật cụ thể.",
      "Làm chấm dứt một Quan hệ pháp luật cụ thể.",
      "Tất cả các đáp án đều đúng."
    ],
    "a": "D",
    "e": "Sự kiện pháp lý khi xảy ra có thể làm phát sinh, làm thay đổi hoặc làm chấm dứt một hoặc nhiều quan hệ pháp luật cụ thể.",
    "src": "PL1-EPU Câu 63"
  },
  {
    "n": 250,
    "q": "Theo quy định của Pháp luật:",
    "o": [
      "Năng lực pháp luật của các chủ thể là giống nhau.",
      "Năng lực pháp luật của các chủ thể là khác nhau.",
      "Năng lực pháp luật của các chủ thể có thể giống nhau, có thể khác nhau, tùy theo từng trường hợp cụ thể.",
      "Tất cả các đáp án đều sai."
    ],
    "a": "C",
    "e": "Tùy từng loại chủ thể (cá nhân với pháp nhân, các pháp nhân khác lĩnh vực) và từng ngành luật cụ thể mà năng lực pháp luật của các chủ thể có thể giống nhau (như NLPL dân sự của mọi cá nhân) hoặc khác nhau.",
    "src": "PL1-EPU Câu 64"
  },
  {
    "n": 251,
    "q": "Việc hạn chế Năng lực hành vi của cá nhân do cơ quan nào có thẩm quyền tuyên:",
    "o": [
      "Viện kiểm sát nhân dân",
      "Tòa án nhân dân",
      "Hội đồng nhân dân; UBND",
      "Quốc hội"
    ],
    "a": "B",
    "e": "Theo Điều 24 Bộ luật Dân sự 2015, chỉ Tòa án nhân dân mới có thẩm quyền ra quyết định tuyên bố hạn chế năng lực hành vi dân sự của cá nhân.",
    "src": "PL2-EPU Câu 179"
  },
  {
    "n": 252,
    "q": "Những yếu tố nào sau đây là thành phần của Quan hệ pháp luật:",
    "o": [
      "Chủ thể, khách thể, mặt chủ quan, mặt khách quan",
      "Quy phạm pháp luật, Chủ thể, sự kiện pháp lý",
      "Quy phạm pháp luật, khách thể, chủ thể",
      "Chủ thể, khách thể, nội dung, sự kiện pháp lý"
    ],
    "a": "D",
    "e": "Theo giáo trình Pháp luật đại cương (002018 - EPU), các yếu tố thành phần liên quan cấu thành quan hệ pháp luật được liệt kê gồm: Chủ thể, khách thể, nội dung (và gắn với sự kiện pháp lý).",
    "src": "PL2-EPU Câu 180"
  },
  {
    "n": 253,
    "q": "Theo quy định của Hệ thống Pháp luật Việt nam thì:",
    "o": [
      "Năng lực pháp luật của cá nhân là giống nhau",
      "Năng lực pháp luật của cá nhân là khác nhau",
      "Năng lực pháp luật của cá nhân có thể giống nhau, có thể khác nhau, tùy theo từng trường hợp cụ thể",
      "Tất cả các đáp án đều sai"
    ],
    "a": "A",
    "e": "Theo Khoản 2 Điều 16 Bộ luật Dân sự 2015 và nguyên tắc bình đẳng trước pháp luật, mọi cá nhân đều có năng lực pháp luật dân sự như nhau (giống nhau) từ khi sinh ra.",
    "src": "PL2-EPU Câu 181"
  },
  {
    "n": 254,
    "q": "Khẳng định nào sau đây là đúng về Quan hệ pháp luật (QHPL)",
    "o": [
      "Chủ thể QHPL là chủ thể có năng lực pháp luật",
      "Chủ thể QHPL là chủ thể có năng lực hành vi",
      "Chủ thể QHPL là chủ thể có năng lực chủ thể",
      "Tất cả các đáp đều sai"
    ],
    "a": "C",
    "e": "Để trở thành chủ thể trực tiếp của quan hệ pháp luật, cá nhân hoặc tổ chức phải có đầy đủ năng lực chủ thể (bao gồm cả năng lực pháp luật và năng lực hành vi).",
    "src": "PL2-EPU Câu 182"
  },
  {
    "n": 255,
    "q": "Quan hệ pháp luật hình thành do:",
    "o": [
      "Ý chí của cá nhân kinh doanh",
      "Ý chí của Nhà nước",
      "Ý chí của doanh nghiệp",
      "Ý chí của tổ chức xã hội"
    ],
    "a": "B",
    "e": "Quan hệ pháp luật là quan hệ xã hội được quy phạm pháp luật điều chỉnh, nên trước hết phản ánh và hình thành trên cơ sở ý chí của Nhà nước (thông qua QPPL), kết hợp với ý chí các bên trong khuôn khổ luật định.",
    "src": "PL2-EPU Câu 184"
  },
  {
    "n": 256,
    "q": "Năng lực pháp luật xuất hiện ở cá nhân khi:",
    "o": [
      "Có khả năng nhận thức",
      "Được sinh ra",
      "Đạt đến độ tuổi nhất định",
      "Đạt đến độ tuổi nhất định và có khả năng nhận thức, khả năng điều khiển hành vi"
    ],
    "a": "B",
    "e": "Theo Khoản 3 Điều 16 Bộ luật Dân sự 2015, năng lực pháp luật của cá nhân có từ khi người đó được sinh ra và chấm dứt khi người đó chết.",
    "src": "PL2-EPU Câu 185"
  },
  {
    "n": 257,
    "q": "Năng lực hành vi xuất hiện ở cá nhân khi:",
    "o": [
      "Có khả năng nhận thức",
      "Được sinh ra",
      "Đạt đến độ tuổi nhất định",
      "Đạt đến độ tuổi nhất định và có khả năng nhận thức, khả năng điều khiển hành vi"
    ],
    "a": "D",
    "e": "Khác với năng lực pháp luật có từ khi sinh ra, năng lực hành vi của cá nhân chỉ xuất hiện khi cá nhân đạt đến độ tuổi nhất định và có khả năng nhận thức, làm chủ/điều khiển hành vi.",
    "src": "PL2-EPU Câu 186"
  },
  {
    "n": 258,
    "q": "Năng lực hành vi của pháp nhân xuất hiện khi nào:",
    "o": [
      "Khi được cấp con dấu",
      "Khi được cấp mã số thuế",
      "Khi có quyết định thành lập pháp nhân hoặc các giấy tờ tương đương",
      "Tất cả các đáp án đều đúng"
    ],
    "a": "C",
    "e": "Năng lực pháp luật và năng lực hành vi của pháp nhân phát sinh đồng thời kể từ thời điểm pháp nhân được cơ quan có thẩm quyền thành lập hoặc cho phép thành lập (có quyết định thành lập/giấy chứng nhận đăng ký).",
    "src": "PL2-EPU Câu 187"
  },
  {
    "n": 259,
    "q": "Sự biến pháp lý được hiểu là:",
    "o": [
      "Không phản ánh ý chí của con người",
      "Phản ánh ý chí của con người",
      "Được pháp luật quy định",
      "Sự kiện xảy ra không phụ thuộc vào ý chí của con người và được pháp luật quy định"
    ],
    "a": "D",
    "e": "Sự biến pháp lý là những sự kiện tự nhiên/khách quan xảy ra không phụ thuộc vào ý chí của con người (như thiên tai, sinh tử tự nhiên...) nhưng được pháp luật gắn với việc làm phát sinh, thay đổi, chấm dứt QHPL.",
    "src": "PL2-EPU Câu 188"
  },
  {
    "n": 260,
    "q": "Năng lực hành vi dân sự của cá nhân chưa đầy đủ khi cá nhân đó:",
    "o": [
      "Không có khả năng nhận thức",
      "Đủ 6 tuổi đến chưa đủ 18 tuổi",
      "Bị nghiện ma tuý",
      "Tất cả các đáp án đều sai"
    ],
    "a": "B",
    "e": "Theo Điều 21 Bộ luật Dân sự 2015, người từ đủ 06 tuổi đến chưa đủ 18 tuổi là người có năng lực hành vi dân sự chưa đầy đủ.",
    "src": "PL2-EPU Câu 189"
  },
  {
    "n": 261,
    "q": "Cá nhân không có năng lực hành vi dân sự khi:",
    "o": [
      "Nghiện rượu",
      "Bị Toà án tuyên bố hạn chế năng lực hành vi dân sự",
      "Nghiện ma túy hoặc các chất kích thích khác mà không nhận thức được hành vi",
      "Chưa đủ 6 tuổi"
    ],
    "a": "D",
    "e": "Theo Khoản 2 Điều 21 Bộ luật Dân sự 2015, người chưa đủ 06 tuổi là người không có năng lực hành vi dân sự (giao dịch dân sự do người đại diện theo pháp luật xác lập, thực hiện).",
    "src": "PL2-EPU Câu 190"
  },
  {
    "n": 262,
    "q": "Năng lực hành vi là:",
    "o": [
      "Khả năng của chủ thể có được các quyền chủ thể và mang các nghĩa vụ pháp lý mà nhà nước thừa nhận.",
      "Khả năng của chủ thể được nhà nước thừa nhận, bằng các hành vi của mình thực hiện các quyền chủ thể và nghĩa vụ pháp lý, tham gia vào các QHPL.",
      "Là chủ thể đủ độ tuổi theo quy định của pháp luật.",
      "Tất các đáp án đều đúng."
    ],
    "a": "B",
    "e": "Năng lực hành vi là khả năng của chủ thể được Nhà nước thừa nhận, bằng chính hành vi của mình xác lập, thực hiện các quyền chủ thể và nghĩa vụ pháp lý khi tham gia vào các QHPL.",
    "src": "PL2-EPU Câu 191"
  },
  {
    "n": 263,
    "q": "Một quan hệ pháp luật có bao nhiêu yếu tố cấu thành",
    "o": [
      "4 yếu tố",
      "5 yếu tố",
      "6 yếu tố",
      "7 yếu tố"
    ],
    "a": "A",
    "e": "Theo khung đề cương học phần 002018 của EPU (đối chiếu với Câu 180 và Câu 193 trong cùng bộ đề), phương án đúng trong 4 lựa chọn là 4 yếu tố (Chủ thể, khách thể, nội dung, sự kiện pháp lý).",
    "src": "PL2-EPU Câu 192"
  },
  {
    "n": 264,
    "q": "Những nội dung nào sau đây là yếu tố cấu thành một quan hệ pháp luật",
    "o": [
      "Chủ thể, khách thể, nội dung, sự kiện pháp lý",
      "Chủ thể, khách thể, mặt khách quan",
      "Khách thể, mặt chủ quan, mặt khách quan",
      "Chủ thể, khách thể, mặt chủ quan"
    ],
    "a": "A",
    "e": "Các yếu tố cấu thành quan hệ pháp luật bao gồm: Chủ thể, khách thể và nội dung (trong bộ đề 002018 gộp chung phương án với sự kiện pháp lý để phân biệt với mặt khách quan/chủ quan của VPPL).",
    "src": "PL2-EPU Câu 193"
  },
  {
    "n": 265,
    "q": "Năng lực pháp luật của pháp nhân chấm dứt khi nào:",
    "o": [
      "Không hoàn thành nghĩa vụ theo hợp đồng",
      "Bị giải thể",
      "Bị yêu cầu tuyên bố phá sản",
      "Tất cả đều đúng"
    ],
    "a": "B",
    "e": "Theo Điều 86 và Điều 96 BLDS 2015, năng lực pháp luật của pháp nhân chấm dứt khi pháp nhân chấm dứt tồn tại (như bị giải thể hoặc có quyết định tuyên bố phá sản đã có hiệu lực; mới 'bị yêu cầu tuyên bố phá sản' thì chưa chấm dứt).",
    "src": "PL2-EPU Câu 198"
  },
  {
    "n": 266,
    "q": "Quá trình hoạt động có mục đích nhằm đưa pháp luật vào cuộc sống, trở thành hành vi thực tế hợp pháp của các chủ thể pháp luật, gọi là?",
    "o": [
      "Áp dụng pháp luật",
      "Thực thi pháp luật",
      "Thực hiện pháp luật",
      "Thi hành pháp luật"
    ],
    "a": "C"
  },
  {
    "n": 267,
    "q": "Hãy xác định khẳng định nào sau đây là sai?",
    "o": [
      "Hành vi thực hiện pháp luật của chủ thể rất phong phú, đa dạng",
      "Chủ thể thực hiện pháp luật biểu hiện bằng hành vi hành động hoặc không hành động",
      "Việc thực hiện pháp luật biểu hiện bằng hành vi hành động hoặc không hành động, hành vi hợp pháp hoặc không hợp pháp",
      "Quá trình thực hiện pháp luật thể hiện nhận thức và thái độ của chủ thể trước pháp luật"
    ],
    "a": "C",
    "e": "Thực hiện pháp luật là hành vi hợp pháp của các chủ thể nhằm đưa pháp luật vào đời sống; hành vi không hợp pháp là vi phạm/trái pháp luật chứ không phải thực hiện pháp luật."
  },
  {
    "n": 268,
    "q": "Hoạt động áp dụng pháp luật được tiến hành trong các trường hợp?",
    "o": [
      "Khi cần áp dụng các biện pháp cưỡng chế Nhà nước đối với những chủ thể có hành vi vi phạm pháp luật.",
      "Khi cần có sự tham gia của Nhà nước để làm phát sinh quyền và nghĩa vụ pháp lý của các chủ thể pháp luật.",
      "Khi xảy ra tranh chấp về quyền và nghĩa vụ pháp lý giữa các bên tham gia quan hệ pháp luật mà các bên không tự giải quyết được.",
      "Cả a, b, c đều đúng"
    ],
    "a": "D"
  },
  {
    "n": 269,
    "q": "Có...... hình thức thực hiện pháp luật, bao gồm?",
    "o": [
      "4 - Tuân thủ pháp luật, thực thi pháp luật, thi hành pháp luật, áp dụng pháp luật",
      "4- Tuân thủ pháp luật, thực thi pháp luật, sử dụng pháp luật, áp dụng pháp luật",
      "4- Tuân thủ pháp luật, thi hành pháp luật, sử dụng pháp luật, áp dụng pháp luật",
      "4- Tuân theo pháp luật, thi hành pháp luật, sử dụng pháp luật, áp dụng pháp luật"
    ],
    "a": "C"
  },
  {
    "n": 270,
    "q": "Các chủ thể pháp luật kiềm chế không tiến hành những hành vi mà pháp luật ngăn cấm, đây là hình thức thực hiện pháp luật nào?",
    "o": [
      "Tuân theo pháp luật",
      "Chấp hành pháp luật",
      "Tuân thủ pháp luật",
      "Tuân thủ và chấp hành pháp luật"
    ],
    "a": "C"
  },
  {
    "n": 271,
    "q": "Loại quy phạm pháp luật nào được thực hiện trong hình thức tuân thủ pháp luật?",
    "o": [
      "Cho phép",
      "Ngăn ngừa",
      "Cấm đoán",
      "Bắt buộc"
    ],
    "a": "C"
  },
  {
    "n": 272,
    "q": "Tuân thủ pháp luật là hình thức thực hiện pháp luật mang tính?",
    "o": [
      "Chủ động",
      "Bất động",
      "Thụ động",
      "Năng động"
    ],
    "a": "C"
  },
  {
    "n": 273,
    "q": "So với tuân thủ pháp luật, thi hành pháp luật là hình thức thực hiện pháp luật mang tính?",
    "o": [
      "Biến động",
      "Bất động",
      "Chủ động",
      "Bị động"
    ],
    "a": "C"
  },
  {
    "n": 274,
    "q": "Khẳng định nào sai khi nghiên cứu về hình thức thi hành pháp luật?",
    "o": [
      "Việc thi hành pháp luật phụ thuộc chủ thể muốn hay không mong muốn thực hiện",
      "Tương ứng với hình thức thi hành pháp luật, có loại quy phạm pháp luật bắt buộc",
      "Chủ thể thực hiện pháp luật mang tính tích cực, chủ động",
      "Thi hành pháp luật là chủ thể pháp luật phải thực hiện nghĩa vụ pháp lý của mình bằng hành động tích cực"
    ],
    "a": "A",
    "e": "Thi hành pháp luật là việc chủ thể thực hiện nghĩa vụ pháp lý bằng hành động tích cực mang tính bắt buộc, không phụ thuộc vào ý muốn chủ quan có muốn thực hiện hay không."
  },
  {
    "n": 275,
    "q": "Khẳng định nào sai khi nghiên cứu về hình thức sử dụng pháp luật?",
    "o": [
      "Chủ thể pháp luật có thể thực hiện hoặc không thực hiện quyền pháp luật quy định",
      "Tương ứng với hình thức sử dụng pháp luật là loại quy phạm pháp luật bắt buộc",
      "Việc sử dụng pháp luật phụ thuộc rất lớn vào năng lực hành vi của chủ thể",
      "Chủ thể sử dụng pháp luật để hiện thực hóa các quyền và lợi ích của mình được pháp luật cho phép"
    ],
    "a": "B"
  },
  {
    "n": 276,
    "q": "Hoạt động áp dụng pháp luật được tiến hành bởi?",
    "o": [
      "Tất cả các chủ thể",
      "Các cơ quan Nhà nước có thẩm quyền",
      "Công dân, người nước ngoài",
      "Các tổ chức tôn giáo"
    ],
    "a": "B",
    "e": "Áp dụng pháp luật là hình thức thực hiện pháp luật mang tính quyền lực Nhà nước, chỉ do các cơ quan Nhà nước, nhà chức trách có thẩm quyền (hoặc tổ chức được trao quyền) tiến hành."
  },
  {
    "n": 277,
    "q": "Quyết định áp dụng pháp luật?",
    "o": [
      "Nội dung phải đúng thẩm quyền cơ quan và người ký (ban hành) phải là người có thẩm quyền ký",
      "Phải phù hợp với văn bản của cấp trên",
      "Phải phù hợp với lợi ích của Nhà nước và lợi ích hợp pháp của công dân",
      "Tất cả các phương án đều đúng"
    ],
    "a": "D"
  },
  {
    "n": 278,
    "q": "Hoạt động áp dụng pháp luật?",
    "o": [
      "Là hoạt động mang tính cá biệt - cụ thể và không thể hiện quyền lực Nhà nước",
      "Là hoạt động không mang tính cá biệt - cụ thể nhưng thể hiện quyền lực Nhà nước",
      "Là hoạt động vừa mang tính cá biệt - cụ thể, vừa thể hiện quyền lực Nhà nước",
      "Tất cả các phương án đều đúng"
    ],
    "a": "C"
  },
  {
    "n": 279,
    "q": "Văn bản áp dụng pháp luật được ban hành trong hoạt động?",
    "o": [
      "Thi hành pháp luật",
      "Áp dụng pháp luật",
      "Tuân thủ pháp luật",
      "Sử dụng pháp luật"
    ],
    "a": "B"
  },
  {
    "n": 280,
    "q": "Khẳng định nào sai khi nghiên cứu về hình thức áp dụng pháp luật?",
    "o": [
      "Áp dụng pháp luật là hình thức thực hiện pháp luật đồng thời còn là hoạt động của cơ quan Nhà nước",
      "Trong hình thức áp dụng pháp luật, các chủ thể pháp luật tự mình thực hiện quyền và nghĩa vụ pháp lý do pháp luật quy định",
      "Hoạt động áp dụng pháp luật luôn mang tính quyền lực Nhà nước",
      "Văn bản áp dụng pháp luật có tính chất cá biệt, áp dụng một lần đối với cá nhân, tổ chức cụ thể trong những trường hợp cụ thể"
    ],
    "a": "B",
    "e": "Chủ thể tự mình thực hiện quyền/nghĩa vụ là tuân thủ, thi hành hoặc sử dụng pháp luật; còn áp dụng pháp luật phải có sự can thiệp mang tính quyền lực của cơ quan Nhà nước có thẩm quyền."
  },
  {
    "n": 281,
    "q": "Tìm đáp án đúng điền vào chỗ trống trong câu sau: .....là hành vi trái pháp luật, có lỗi, do chủ thể có năng lực trách nhiệm pháp lí thực hiện, xâm hại đến các quan hệ xã hội được pháp luật bảo vệ?",
    "o": [
      "Quy phạm pháp luật",
      "Hành vi bất hợp pháp",
      "Tội phạm",
      "Vi phạm pháp luật"
    ],
    "a": "D"
  },
  {
    "n": 282,
    "q": "Hành vi nào sau đây là hành vi trái pháp luật?",
    "o": [
      "Hành vi vi phạm Nghị quyết Đảng",
      "Hành vi vi phạm Điều lệ Hội Phụ nữ",
      "Sao chép bài của người khác trong giờ thi học kỳ",
      "Cả a, b, c đều đúng"
    ],
    "a": "C",
    "e": "Quy chế thi học kỳ thuộc quy định pháp luật về giáo dục; vi phạm Nghị quyết Đảng hay Điều lệ Hội chỉ là vi phạm quy phạm của tổ chức chính trị - xã hội."
  },
  {
    "n": 283,
    "q": "Vi phạm pháp luật là?",
    "o": [
      "Tàn dư của xã hội cũ",
      "Hiện tượng xã hội",
      "Hiện tượng chủ quan",
      "Hiện tượng nhất thời"
    ],
    "a": "B"
  },
  {
    "n": 284,
    "q": "Hành vi trái pháp luật nào sau đây là dạng hành vi không hành động?",
    "o": [
      "Giúp người khác tự sát",
      "Tàng trữ vũ khí",
      "Không tố giác người phạm tội",
      "Môi giới mại dâm"
    ],
    "a": "C"
  },
  {
    "n": 285,
    "q": "Ông A vận chuyển gia cầm bị bệnh, bị cơ quan có thẩm quyền phát hiện và buộc phải tiêu hủy hết số gia cầm bị bệnh này. Đây là biện pháp chế tài?",
    "o": [
      "Dân sự",
      "Hình sự",
      "Hành chính",
      "Kỷ luật"
    ],
    "a": "C"
  },
  {
    "n": 286,
    "q": "Khi nghiên cứu về các dấu hiệu bắt buộc của vi phạm pháp luật, hãy xác định nhận định sai?",
    "o": [
      "Vi phạm pháp luật là hành vi xác định của con người, hành vi đó đã thể hiện ra thực tế khách quan",
      "Chủ thể thực hiện hành vi vi phạm pháp luật chỉ cần có năng lực pháp luật",
      "Vi phạm pháp luật là hành vi trái pháp luật, xâm hại các quan hệ xã hội được pháp luật xác lập và bảo vệ",
      "Chủ thể thực hiện hành vi vi phạm pháp luật phải có lỗi"
    ],
    "a": "B",
    "e": "Nhận định sai là B: Mọi cá nhân từ khi sinh ra đều có năng lực pháp luật, nhưng để cấu thành vi phạm pháp luật thì chủ thể bắt buộc phải có năng lực trách nhiệm pháp lý."
  },
  {
    "n": 287,
    "q": "Khi phân biệt quy phạm pháp luật và vi phạm pháp luật, hãy xác định nhận định sai?",
    "o": [
      "Quy phạm pháp luật là hành vi xác định của con người, hành vi đó đã thể hiện ra thực tế khách quan",
      "Chủ thể thực hiện hành vi vi phạm pháp luật phải có năng lực trách nhiệm pháp lý",
      "Vi phạm pháp luật là hành vi trái pháp luật, xâm hại các quan hệ xã hội được pháp luật xác lập và bảo vệ",
      "Chủ thể thực hiện hành vi vi phạm pháp luật phải có lỗi"
    ],
    "a": "A",
    "e": "Nhận định sai là A: Quy phạm pháp luật là quy tắc xử sự chung do Nhà nước ban hành hoặc thừa nhận; còn 'hành vi xác định của con người thể hiện ra thực tế khách quan' là dấu hiệu của vi phạm pháp luật."
  },
  {
    "n": 288,
    "q": "Chủ thể có năng lực trách nhiệm pháp lý khi có đủ điều kiện sau?",
    "o": [
      "Đạt độ tuổi do pháp luật quy định, có khả năng nhận thức và điều khiển hành vi",
      "Đạt độ tuổi do pháp luật quy định, có năng lực pháp luật",
      "Có năng lực pháp luật và năng lực hành vi",
      "Từ 18 tuổi trở lên và có trí óc bình thường"
    ],
    "a": "A"
  },
  {
    "n": 289,
    "q": "Các hành vi sau đều trái pháp luật, ngoại trừ?",
    "o": [
      "Tổ chức đánh bạc",
      "Đổ rác thải xuống kênh rạch",
      "Không thực hiện nghĩa vụ quân sự",
      "Không cho bạn mượn xe đạp"
    ],
    "a": "D"
  },
  {
    "n": 290,
    "q": "Khi phân biệt hành vi trái pháp luật với vi phạm pháp luật, nhận định nào sau đây là sai?",
    "o": [
      "Vi phạm pháp luật là hành vi xác định của con người, hành vi đó đã thể hiện ra thực tế khách quan",
      "Mọi chủ thể thực hiện hành vi trái pháp luật đều phải có năng lực trách nhiệm pháp lý",
      "Vi phạm pháp luật là hành vi trái pháp luật, xâm hại các quan hệ xã hội được pháp luật xác lập và bảo vệ",
      "Chủ thể thực hiện hành vi vi phạm pháp luật phải có lỗi"
    ],
    "a": "B",
    "e": "Nhận định sai là B: Người không có năng lực trách nhiệm pháp lý (trẻ nhỏ, người mất năng lực hành vi) vẫn có thể thực hiện 'hành vi trái pháp luật', nhưng hành vi đó không bị coi là 'vi phạm pháp luật'."
  },
  {
    "n": 291,
    "q": "Hành vi nào sau đây không là hành vi vi phạm pháp luật?",
    "o": [
      "Anh A chia tay người yêu",
      "A ngược đãi cha mẹ",
      "A ép buộc con gái kết hôn",
      "A hành hung vợ"
    ],
    "a": "A"
  },
  {
    "n": 292,
    "q": "Những biểu hiện ra bên ngoài của vi phạm pháp luật gọi là?",
    "o": [
      "Mặt khách quan của vi phạm pháp luật",
      "Dấu hiệu của vi phạm pháp luật",
      "Hành vi vi phạm pháp luật",
      "Hậu quả của hành vi vi phạm pháp luật"
    ],
    "a": "A"
  },
  {
    "n": 293,
    "q": "Các yếu tố cấu thành vi phạm pháp luật bao gồm?",
    "o": [
      "Chủ thể, mặt khách thể, mặt khách quan, chủ quan",
      "Chủ thể, khách thể, mặt khách quan, mặt chủ quan",
      "Chủ thể, chủ quan, khách thể, khách quan",
      "Chủ thể, mặt chủ quan, khách thể, khách quan"
    ],
    "a": "B"
  },
  {
    "n": 294,
    "q": "Mặt khách quan của hành vi vi phạm pháp luật bao gồm?",
    "o": [
      "Hành vi trái pháp luật và hậu quả do hành vi trái pháp luật gây ra",
      "Mối quan hệ nhân quả giữa hành vi trái pháp luật và thiệt hại gây ra cho xã hội",
      "Thời gian, địa điểm, công cụ, phương tiện thực hiện hành vi vi phạm pháp luật",
      "Bao gồm các đáp án"
    ],
    "a": "D"
  },
  {
    "n": 295,
    "q": "Những biểu hiện, diễn biến tâm lý bên trong của chủ thể vi phạm pháp luật gọi là?",
    "o": [
      "Mặt chủ quan của vi phạm pháp luật",
      "Nhận thức, thái độ của chủ thể",
      "Chủ thể vi phạm pháp luật",
      "Bao gồm các đáp án"
    ],
    "a": "A"
  },
  {
    "n": 296,
    "q": "Các yếu tố thuộc mặt chủ quan của vi phạm pháp luật bao gồm?",
    "o": [
      "Lỗi, động cơ, mục đích",
      "Lỗi, động cơ, kết quả",
      "Lỗi, động cơ, mục tiêu",
      "Các đáp án đều sai"
    ],
    "a": "A"
  },
  {
    "n": 297,
    "q": "Khẳng định nào sai khi nghiên cứu về mặt chủ quan của vi phạm pháp luật?",
    "o": [
      "Chỉ khi nào hành vi trái pháp luật được chủ thể thực hiện một cách cố ý thì mới có thể là hành vi vi phạm pháp luật",
      "Lỗi là một trong những căn cứ để xác định mức độ trách nhiệm pháp lý đối với chủ thể vi phạm pháp luật",
      "Lỗi là thái độ tâm lý của chủ thể đối với hành vi trái pháp luật mà mình đã thực hiện và hậu quả do hành vi gây ra",
      "Động cơ là cái thúc đẩy chủ thể thực hiện hành vi vi phạm pháp luật"
    ],
    "a": "A"
  },
  {
    "n": 298,
    "q": "Khẳng định nào đúng khi nghiên cứu về mặt chủ quan của vi phạm pháp luật?",
    "o": [
      "Tùy thuộc vào trách nhiệm pháp lý áp dụng đối với chủ thể để xác định lỗi của chủ thể vi phạm pháp luật",
      "Mục đích của hành vi vi phạm pháp luật là yếu tố bắt buộc trong mọi cấu thành vi phạm pháp luật",
      "Mục đích là cái mốc đạt đến của chủ thể thực hiện hành vi vi phạm pháp luật",
      "Lỗi là thái độ tâm lý của chủ thể đối với hành vi trái pháp luật mà mình đã thực hiện"
    ],
    "a": "D"
  },
  {
    "n": 299,
    "q": "Chọn đáp án phù hợp: Chủ thể vi phạm pháp luật là cá nhân hoặc tổ chức có...... đã thực hiện hành vi vi phạm pháp luật?",
    "o": [
      "Khả năng",
      "Năng lực pháp luật",
      "Năng lực trách nhiệm pháp lý",
      "Năng lực hành vi"
    ],
    "a": "C",
    "e": "Chủ thể vi phạm pháp luật phải là cá nhân hoặc tổ chức có năng lực trách nhiệm pháp lý (đạt độ tuổi luật định và có khả năng nhận thức, điều khiển hành vi)."
  },
  {
    "n": 300,
    "q": "Chọn đáp án phù hợp: Khách thể của vi phạm pháp luật là những...... được pháp luật xác lập, bảo vệ nhưng đã bị xâm hại bởi hành vi vi phạm pháp luật?",
    "o": [
      "Quan hệ pháp luật",
      "Quan hệ tài sản",
      "Quan hệ xã hội",
      "Đối tượng"
    ],
    "a": "C",
    "e": "Khách thể của vi phạm pháp luật là những quan hệ xã hội được pháp luật xác lập và bảo vệ nhưng bị hành vi vi phạm pháp luật xâm hại."
  },
  {
    "n": 301,
    "q": "Xác định đáp án sai trong các khẳng định sau?",
    "o": [
      "Khách thể của vi phạm pháp luật là những quan hệ xã hội được pháp luật xác lập, bảo vệ nhưng đã bị xâm hại bởi hành vi vi phạm pháp luật",
      "Cá nhân không có năng lực trách nhiệm pháp lý thì không trở thành chủ thể của vi phạm pháp luật",
      "Tính chất và tầm quan trọng của khách thể bị xâm hại không liên quan đến việc xác định trách nhiệm pháp lý của chủ thể đã vi phạm pháp luật",
      "Khách thể của vi phạm pháp luật là yếu tố bắt buộc trong mọi cấu thành vi phạm pháp luật"
    ],
    "a": "C"
  },
  {
    "n": 302,
    "q": "Nguyên nhân của vi phạm pháp luật?",
    "o": [
      "Mâu thuẫn giữa quan hệ sản xuất và lực lượng sản xuất",
      "Tàn dư, tập tục đã lỗi thời của xã hội cũ còn rơi rớt lại",
      "Trình độ dân trí và ý thức pháp luật thấp của nhiều tầng lớp dân cư",
      "Tất cả các phương án đều đúng"
    ],
    "a": "D"
  },
  {
    "n": 303,
    "q": "Khẳng định nào sau đây là đúng?",
    "o": [
      "Trách nhiệm hình sự là trách nhiệm thuộc về cá nhân người phạm tội, phải do chính họ gánh chịu một cách trực tiếp, chứ không thể chuyển hay ủy thác cho người khác",
      "Trách nhiệm hình sự là trách nhiệm thuộc về cá nhân người phạm tội, họ có thể chuyển hay ủy thác cho người khác thực hiện",
      "Trách nhiệm hình sự là trách nhiệm thuộc về cá nhân người phạm tội, họ có thể chuyển hay ủy thác cho người khác thực hiện khi được Tòa án cho phép",
      "Tất cả các phương án đều sai"
    ],
    "a": "A"
  },
  {
    "n": 304,
    "q": "Khẳng định nào sau đây là đúng?",
    "o": [
      "Chỉ có vi phạm pháp luật mới phải chịu trách nhiệm pháp lý",
      "Các vi phạm pháp luật, vi phạm đạo đức, vi phạm quy tắc tôn giáo, vi phạm tập quán... đều phải chịu trách nhiệm pháp lý",
      "Cả a và b đều đúng",
      "Cả a và b đều sai"
    ],
    "a": "A"
  },
  {
    "n": 305,
    "q": "Khẳng định nào sau đây là đúng?",
    "o": [
      "Trách nhiệm hình sự chỉ áp dụng đối với cá nhân thực hiện hành vi phạm tội",
      "Trách nhiệm hình sự chỉ áp dụng đối với tổ chức thực hiện hành vi phạm tội",
      "Trách nhiệm hình sự vừa áp dụng đối với cá nhân, vừa áp dụng đối với tổ chức có hành vi phạm tội",
      "Tất cả các phương án đều sai"
    ],
    "a": "D",
    "e": "Theo Điều 2 Bộ luật Hình sự 2015, chỉ cá nhân phạm tội và pháp nhân thương mại phạm tội mới chịu trách nhiệm hình sự (không phải mọi tổ chức), nên cả A, B, C đều chưa chính xác."
  },
  {
    "n": 306,
    "q": "Vi phạm pháp luật hình sự là hành vi vi phạm nguy hiểm cho xã hội được quy định trong?",
    "o": [
      "Pháp luật của Nhà nước",
      "Văn bản quy phạm pháp luật",
      "Bộ luật Hình sự",
      "Quy phạm pháp luật"
    ],
    "a": "C"
  },
  {
    "n": 307,
    "q": "Vi phạm pháp luật hình sự còn được gọi là?",
    "o": [
      "Tội trạng",
      "Tội danh",
      "Tội phạm",
      "Các đáp án đều đúng"
    ],
    "a": "C"
  },
  {
    "n": 308,
    "q": "Vi phạm pháp luật hành chính là hành vi do cá nhân, tổ chức thực hiện một cách cố ý hoặc vô ý, xâm phạm đến các?",
    "o": [
      "Quy tắc xử sự",
      "Quy phạm pháp luật",
      "Quy tắc quản lý Nhà nước",
      "Quy định pháp luật"
    ],
    "a": "C"
  },
  {
    "n": 309,
    "q": "Chọn đáp án phù hợp: Vi phạm pháp luật dân sự là hành vi trái pháp luật, có lỗi, do cá nhân, tổ chức thực hiện, xâm phạm đến các..... được pháp luật..... điều chỉnh?",
    "o": [
      "Quan hệ xã hội - pháp luật",
      "Quan hệ pháp luật - tác động",
      "Quan hệ tài sản và quan hệ nhân thân - dân sự",
      "Quan hệ tài sản và quan hệ thân nhân - dân sự"
    ],
    "a": "C"
  },
  {
    "n": 310,
    "q": "Yếu tố không thuộc mặt chủ quan của vi phạm pháp luật?",
    "o": [
      "Đối tượng của hành vi vi phạm pháp luật",
      "Lỗi",
      "Động cơ",
      "Mục đích"
    ],
    "a": "A"
  },
  {
    "n": 311,
    "q": "Chọn đáp án đúng: .....là loại trách nhiệm pháp lí nghiêm khắc nhất, do..... áp dụng cho chủ thể đã thực hiện hành vi phạm tội?",
    "o": [
      "Trách nhiệm pháp lý hình sự - Tòa án",
      "Trách nhiệm pháp lý hình sự - Viện Kiểm sát",
      "Trách nhiệm pháp lý hình sự - Công an",
      "Trách nhiệm pháp lý hình sự - Cơ quan Nhà nước có thẩm quyền"
    ],
    "a": "A"
  },
  {
    "n": 312,
    "q": "Chọn đáp án đúng cho chỗ trống trong câu sau: ..... do..... áp dụng đối với cá nhân, tổ chức đã vi phạm pháp luật dân sự?",
    "o": [
      "Trách nhiệm pháp lý dân sự - Tòa án",
      "Trách nhiệm pháp lý hình sự - Viện Kiểm sát",
      "Trách nhiệm pháp lý dân sự - Công an",
      "Trách nhiệm pháp lý dân sự - Cơ quan Nhà nước có thẩm quyền"
    ],
    "a": "A"
  },
  {
    "n": 313,
    "q": "Chọn đáp án đúng cho chỗ trống trong câu sau: ..... do..... áp dụng đối với cá nhân, tổ chức đã vi phạm pháp luật hành chính?",
    "o": [
      "Trách nhiệm pháp lí hành chính - Tòa án",
      "Trách nhiệm pháp lí hành chính - Viện Kiểm sát",
      "Trách nhiệm pháp lý dân sự - Công an",
      "Trách nhiệm pháp lí hành chính - Cơ quan quản lí Nhà nước có thẩm quyền"
    ],
    "a": "D"
  },
  {
    "n": 314,
    "q": "Chọn đáp án đúng cho chỗ trống trong câu sau: ..... do..... áp dụng đối với học sinh, sinh viên, cán bộ của nhà trường đã vi phạm nội quy, quy chế của nhà trường?",
    "o": [
      "Trách nhiệm kỷ luật - Bộ trưởng",
      "Trách nhiệm kỷ luật - Hiệu trưởng",
      "Trách nhiệm kỷ luật - Trưởng phòng",
      "Trách nhiệm kỷ luật - Giám đốc xí nghiệp"
    ],
    "a": "B"
  },
  {
    "n": 315,
    "q": "Hành vi vi phạm pháp luật?",
    "o": [
      "Không bao giờ vi phạm đạo đức",
      "Có thể đồng thời là vi phạm đạo đức",
      "Cả a và b đều đúng",
      "Cả a và b đều sai"
    ],
    "a": "B"
  },
  {
    "n": 316,
    "q": "Chủ thể phải chịu trách nhiệm pháp lý về hành vi vi phạm pháp luật của mình khi?",
    "o": [
      "Chủ thể đó đủ 18 tuổi và không mắc bệnh tâm thần",
      "Chủ thể đó đủ 16 tuổi và có trí óc bình thường",
      "Chủ thể đó đã đạt đến độ tuổi nhất định và có khả năng nhận thức và điều khiển hành vi của mình",
      "Thông thường là 18 tuổi và không mắc bệnh tâm thần"
    ],
    "a": "C"
  },
  {
    "n": 317,
    "q": "Khi nghiên cứu về đặc điểm của trách nhiệm pháp lý thì khẳng định nào sau đây là sai?",
    "o": [
      "Cơ sở của trách nhiệm pháp lý là vi phạm pháp luật",
      "Trong mọi trường hợp, trách nhiệm pháp lý luôn gắn liền với những biện pháp cưỡng chế Nhà nước đối với chủ thể đã vi phạm pháp luật",
      "Việc truy cứu trách nhiệm pháp lý chỉ do các cơ quan Nhà nước hay nhà chức trách có thẩm quyền tiến hành đối với chủ thể vi phạm pháp luật",
      "Truy cứu trách nhiệm pháp lý là một quá trình hoạt động phức tạp của các cơ quan Nhà nước, nhà chức trách có thẩm quyền"
    ],
    "a": "B"
  },
  {
    "n": 318,
    "q": "Mặt chủ quan của vi phạm pháp luật gồm?",
    "o": [
      "Lỗi cố ý và lỗi vô ý",
      "Cố ý trực tiếp và cố ý gián tiếp; vô ý vì quá tự tin và vô ý vì quá cẩu thả",
      "Lỗi; động cơ; mục đích",
      "Hành vi trái pháp luật và hậu quả nguy hiểm cho xã hội"
    ],
    "a": "C"
  },
  {
    "n": 319,
    "q": "Chủ thể thực hiện hành vi trái pháp luật bị coi là có lỗi khi?",
    "o": [
      "Nhận thức rất rõ về hành vi mình thực hiện là trái pháp luật và có thể gây ra hậu quả nghiêm trọng cho xã hội",
      "Có khả năng nhận thức về hành vi mình thực hiện là trái pháp luật và có thể gây ra hậu quả nguy hiểm cho xã hội",
      "Do vô ý nên không có khả năng nhận thức về hành vi mình đã thực hiện là trái pháp luật và có thể gây ra hậu quả nguy hiểm cho xã hội",
      "Cố ý thực hiện hành vi trái pháp luật"
    ],
    "a": "B"
  },
  {
    "n": 320,
    "q": "Hành vi nào sau đây là vi phạm pháp luật hành chính?",
    "o": [
      "Vượt đèn đỏ gây chết người",
      "Cướp tài sản",
      "Buôn bán gia cầm nhiễm cúm",
      "Sử dụng tài liệu khi làm bài thi"
    ],
    "a": "C"
  },
  {
    "n": 321,
    "q": "Hành vi nào sau đây là vi phạm pháp luật hình sự?",
    "o": [
      "Điều khiển xe máy chạy lấn tuyến",
      "Bán hàng lấn chiếm lòng, lề đường",
      "Chứa chấp hoạt động mại dâm",
      "Điều khiển xe gắn máy không có bằng lái xe"
    ],
    "a": "C"
  },
  {
    "n": 322,
    "q": "Hành vi nào sau đây là vi phạm pháp luật dân sự?",
    "o": [
      "Kinh doanh sai ngành nghề đã đăng ký",
      "Buôn bán phụ nữ",
      "Tuyên truyền văn hóa phẩm đồi trụy",
      "Không trả tiền thuê nhà"
    ],
    "a": "D"
  },
  {
    "n": 323,
    "q": "Để truy cứu trách nhiệm pháp lý cần xác định?",
    "o": [
      "Có hành vi vi phạm pháp luật xảy ra, còn thời hiệu truy cứu trách nhiệm pháp lý",
      "Lỗi của chủ thể vi phạm pháp luật",
      "Hành vi trái pháp luật của chủ thể",
      "Hậu quả gây thiệt hại cho xã hội"
    ],
    "a": "A"
  },
  {
    "n": 324,
    "q": "Nguyên tắc truy cứu trách nhiệm pháp lý là?",
    "o": [
      "Việc truy cứu trách nhiệm pháp lý luôn cần phải áp dụng biện pháp cưỡng chế Nhà nước",
      "Việc truy cứu trách nhiệm pháp lý phải được tiến hành trên cơ sở quy định của pháp luật",
      "Việc truy cứu trách nhiệm pháp lý chỉ được áp dụng đối với cá nhân vi phạm pháp luật",
      "Việc truy cứu trách nhiệm pháp lý chỉ được áp dụng đối với tổ chức vi phạm pháp luật"
    ],
    "a": "B",
    "e": "Nguyên tắc pháp chế đòi hỏi việc truy cứu trách nhiệm pháp lý phải được tiến hành trên cơ sở quy định của pháp luật (cả cá nhân lẫn tổ chức vi phạm đều có thể bị truy cứu)."
  },
  {
    "n": 325,
    "q": "Đối với các trường hợp áp dụng thời hiệu truy cứu trách nhiệm pháp lý, thời hiệu đó được tính từ thời điểm nào sau đây?",
    "o": [
      "Thời điểm cơ quan Nhà nước có thẩm quyền phát hiện hành vi vi phạm",
      "Thời điểm chủ thể người phạm tội ra đầu thú",
      "Thời điểm vi phạm pháp luật được thực hiện",
      "Các đáp án đều sai"
    ],
    "a": "C",
    "e": "Thời hiệu truy cứu trách nhiệm pháp lý được tính từ thời điểm hành vi vi phạm pháp luật được thực hiện."
  },
  {
    "n": 326,
    "q": "Tìm đáp án sai trong các nhận định sau?",
    "o": [
      "Pháp luật và pháp chế có mối quan hệ mật thiết với nhau",
      "Trong mối quan hệ giữa pháp luật với pháp chế thì pháp luật là yếu tố tiền đề",
      "Pháp chế đồng nghĩa với cưỡng chế",
      "Tôn trọng tính tối cao của Hiến pháp và pháp luật là một trong những yêu cầu của pháp chế XHCN"
    ],
    "a": "C"
  },
  {
    "n": 327,
    "q": "“Quyền lực Nhà nước là thống nhất, có sự phân công và phối hợp chặt chẽ giữa các cơ quan Nhà nước trong việc thực hiện các quyền lập pháp, hành pháp và tư pháp” là một trong những đặc trưng của?",
    "o": [
      "Nhà nước pháp quyền TBCN",
      "Nhà nước dân chủ",
      "Nhà nước pháp quyền XHCN Việt Nam",
      "Cả 3 Nhà nước trên"
    ],
    "a": "C"
  },
  {
    "n": 328,
    "q": "Hình thức trách nhiệm nghiêm khắc nhất theo quy định của pháp luật Việt Nam:",
    "o": [
      "Trách nhiệm hành chính.",
      "Trách nhiệm hình sự.",
      "Trách nhiệm dân sự.",
      "Trách nhiệm kỹ luật."
    ],
    "a": "B",
    "e": "Trách nhiệm hình sự là loại trách nhiệm pháp lý nghiêm khắc nhất, do Tòa án áp dụng đối với chủ thể phạm tội (có thể tước quyền tự do, tài sản, thậm chí tính mạng).",
    "src": "PL1-EPU Câu 65"
  },
  {
    "n": 329,
    "q": "Các loại vi phạm pháp luật:",
    "o": [
      "Vi phạm hình sự.",
      "Vi phạm hình sự, vi phạm hành chính.",
      "Vi phạm hình sự, vi phạm hành chính và vi phạm dân sự.",
      "Vi phạm hình sự, vi phạm hành chính, vi phạm dân sự và vi phạm kỉ luật."
    ],
    "a": "D",
    "e": "Căn cứ vào tính chất và mức độ nguy hiểm cho xã hội, vi phạm pháp luật được chia thành 4 loại: vi phạm hình sự (tội phạm), vi phạm hành chính, vi phạm dân sự và vi phạm kỷ luật.",
    "src": "PL1-EPU Câu 66"
  },
  {
    "n": 330,
    "q": "Loại vi phạm pháp luật nào gây hậu quả lớn nhất cho xã hội:",
    "o": [
      "Vi phạm hình sự.",
      "Vi phạm hành chính.",
      "Vi phạm dân sự.",
      "Vi phạm kỷ luật."
    ],
    "a": "A",
    "e": "Vi phạm hình sự (tội phạm) là loại vi phạm pháp luật có tính nguy hiểm cao nhất, gây hậu quả nghiêm trọng nhất cho xã hội được quy định trong Bộ luật Hình sự.",
    "src": "PL1-EPU Câu 67"
  },
  {
    "n": 331,
    "q": "Khẳng định nào là đúng:",
    "o": [
      "Mọi hành vi trái pháp luật là hành vi vi phạm pháp luật.",
      "Mọi hành vi vi phạm pháp luật là hành vi trái pháp luật.",
      "Hành vi trái pháp luật có thể là hành vi vi phạm pháp luật, có thể không phải là hành vi vi phạm pháp luật.",
      "Tất cả các đáp án đều sai."
    ],
    "a": "C",
    "e": "Hành vi trái pháp luật rộng hơn vi phạm pháp luật: nếu hành vi trái pháp luật nhưng chủ thể không có lỗi hoặc không có năng lực trách nhiệm pháp lý (trẻ nhỏ, người mất NLHV) thì không phải là vi phạm pháp luật.",
    "src": "PL1-EPU Câu 68"
  },
  {
    "n": 332,
    "q": "Yếu tố nào sau đây không thể hiện nội dung mối quan hệ nhân quả giữa hành vi trái pháp luật và sự thiệt hại của xã hội:",
    "o": [
      "Hành vi trái pháp luật là nguyên nhân trực tiếp.",
      "Sự thiệt hại của xã hội là kết quả tất yếu.",
      "Hậu quả của vi phạm pháp luật phù hợp với mục đích của chủ thể.",
      "Hành vi xảy ra trước sự thiệt hại."
    ],
    "a": "C",
    "e": "Mối quan hệ nhân quả thuộc mặt khách quan của VPPL (hành vi xảy ra trước thiệt hại, là nguyên nhân trực tiếp và thiệt hại là kết quả tất yếu); còn 'mục đích của chủ thể' thuộc mặt chủ quan.",
    "src": "PL1-EPU Câu 69"
  },
  {
    "n": 333,
    "q": "Cấu thành của một vi phạm pháp luật bao gồm:",
    "o": [
      "Chủ thể, khách thể, mặt chủ quan, mặt khách quan",
      "Quy phạm pháp luật, Chủ thể, sự kiện pháp lý",
      "Quy phạm pháp luật, khách thể, chủ thể",
      "Chủ thể, khách thể, nội dung, sự kiện pháp lý"
    ],
    "a": "A",
    "e": "Bốn yếu tố cấu thành của một vi phạm pháp luật bao gồm: Chủ thể, khách thể, mặt khách quan và mặt chủ quan.",
    "src": "PL2-EPU Câu 195"
  },
  {
    "n": 334,
    "q": "Nội dung của trách nhiệm pháp lý thể hiện:",
    "o": [
      "Quyền và nghĩa vụ của các chủ thể tham gia.",
      "Thời hiệu truy cứu trách nhiệm pháp lý.",
      "Căn cứ truy cứu trách nhiệm pháp lý.",
      "Việc chủ thể vi phạm pháp luật có nghĩa vụ gánh chịu hậu quả bất lợi"
    ],
    "a": "D",
    "e": "Trách nhiệm pháp lý thể hiện mối quan hệ đặc biệt giữa Nhà nước và chủ thể vi phạm pháp luật, trong đó chủ thể vi phạm có nghĩa vụ phải gánh chịu những hậu quả pháp lý bất lợi (biện pháp cưỡng chế) theo quy định.",
    "src": "PL2-EPU Câu 197"
  },
  {
    "n": 335,
    "q": "Luật Hiến pháp là một ngành luật chủ đạo trong hệ thống pháp luật Việt Nam vì?",
    "o": [
      "Do Quốc hội - cơ quan quyền lực Nhà nước cao nhất ban hành",
      "Quy định về những vấn đề cơ bản nhất, quan trọng nhất của Nhà nước",
      "Có giá trị pháp lý cao nhất",
      "Cả a, b, c đều đúng"
    ],
    "a": "D"
  },
  {
    "n": 336,
    "q": "Độ tuổi được ứng cử vào Quốc hội và Hội đồng nhân dân các cấp theo quy định của pháp luật ở nước ta là?",
    "o": [
      "Đủ 18 tuổi trở lên",
      "Đủ 19 tuổi trở lên",
      "Đủ 20 tuổi trở lên",
      "Đủ 21 tuổi trở lên"
    ],
    "a": "D"
  },
  {
    "n": 337,
    "q": "Hiến pháp có những đặc trưng, khác với các văn bản pháp luật khác ở chỗ?",
    "o": [
      "Hiến pháp chỉ quy định những vấn đề cơ bản nhất, quan trọng nhất của một Nhà nước, một xã hội làm cơ sở nền tảng cho hệ thống pháp luật",
      "Hiến pháp có một phạm vi điều chỉnh rất rộng, trên tất cả các lĩnh vực, các văn bản pháp luật khác có phạm vi điều chỉnh hẹp hơn",
      "Hiến pháp có hiệu lực pháp lý cao nhất và có thủ tục làm mới và sửa đổi đặc biệt là thủ tục lập hiến",
      "Bao gồm cả a, b, c"
    ],
    "a": "D"
  },
  {
    "n": 338,
    "q": "Pháp luật nước ta quy định người nào có quyền bầu cử ra cơ quan Quốc hội và Hội đồng nhân dân các cấp?",
    "o": [
      "Tất cả công dân Việt Nam",
      "Công dân Việt Nam từ đủ 18 tuổi trở lên",
      "Công dân Việt Nam từ đủ 16 tuổi trở lên",
      "Công dân Việt Nam từ đủ 21 tuổi trở lên"
    ],
    "a": "B"
  },
  {
    "n": 339,
    "q": "Văn bản pháp luật nào quy định về quyền và nghĩa vụ cơ bản của công dân?",
    "o": [
      "Luật Hành chính",
      "Luật Dân sự",
      "Luật Lao động",
      "Luật Hiến pháp"
    ],
    "a": "D"
  },
  {
    "n": 340,
    "q": "Những quyền và nghĩa vụ của công dân được quy định trong?",
    "o": [
      "Rất nhiều văn bản pháp luật khác nhau",
      "Luật Dân sự",
      "Luật Lao động",
      "Hiến pháp"
    ],
    "a": "A"
  },
  {
    "n": 341,
    "q": "Hiến pháp Nhà nước ta quy định: Công dân đủ 21 tuổi trở lên có quyền ứng cử vào cơ quan nào sau đây?",
    "o": [
      "Chính phủ",
      "Quốc hội và Hội đồng nhân dân các cấp",
      "Ủy ban nhân dân các cấp",
      "Ủy ban nhân dân cấp tỉnh và tương đương"
    ],
    "a": "B"
  },
  {
    "n": 342,
    "q": "Lịch sử lập hiến Việt Nam đã có những bản Hiến pháp nào?",
    "o": [
      "Hiến pháp 1946 - Hiến pháp 1959 - Hiến pháp 1980 - Hiến pháp 1992 – Hiến pháp 2013",
      "Hiến pháp 1959 - Hiến pháp 1980 - Hiến pháp 1992",
      "Hiến pháp 1946 - Hiến pháp 1959 - Hiến pháp 1980 - Hiến pháp 1992",
      "Hiến pháp 1946 - Hiến pháp 1980 - Hiến pháp 1992"
    ],
    "a": "A",
    "e": "Lịch sử lập hiến Việt Nam đến nay có 5 bản Hiến pháp: 1946, 1959, 1980, 1992 và 2013."
  },
  {
    "n": 343,
    "q": "Hiến pháp đang có hiệu lực thi hành ở Việt Nam hiện nay được ban hành năm nào?",
    "o": [
      "Năm 1980",
      "Năm 1959",
      "Năm 1992",
      "Năm 2013"
    ],
    "a": "D",
    "e": "Bản Hiến pháp đang có hiệu lực thi hành tại Việt Nam hiện nay là Hiến pháp năm 2013 (thông qua ngày 28/11/2013, có hiệu lực từ 01/01/2014)."
  },
  {
    "n": 344,
    "q": "Các quan hệ xã hội cơ bản được Luật Hiến pháp điều chỉnh là?",
    "o": [
      "Chế độ chính trị",
      "Chế độ kinh tế, văn hóa, xã hội, giáo dục, khoa học, công nghệ...",
      "Quyền và nghĩa vụ cơ bản của công dân, tổ chức và hoạt động của bộ máy Nhà nước",
      "Cả a, b, c đều đúng"
    ],
    "a": "D"
  },
  {
    "n": 345,
    "q": "Hiến pháp 1992 đã được thay thế bằng hiến pháp năm nào?",
    "o": [
      "Năm 1996",
      "Năm 1998",
      "Năm 2001",
      "Năm 2013"
    ],
    "a": "D",
    "e": "Hiến pháp năm 1992 (sửa đổi, bổ sung năm 2001) đã được thay thế bởi Hiến pháp năm 2013."
  },
  {
    "n": 346,
    "q": "Hiến pháp được thông qua khi ít nhất có?",
    "o": [
      "Một phần hai tổng số đại biểu Quốc hội biểu quyết tán thành",
      "Hai phần ba tổng số đại biểu Quốc hội biểu quyết tán thành",
      "Ba phần tư tổng số đại biểu Quốc hội biểu quyết tán thành",
      "Một trăm phần trăm tổng số đại biểu Quốc hội biểu quyết tán thành"
    ],
    "a": "B"
  },
  {
    "n": 347,
    "q": "Những chức danh nào sau đây bắt buộc phải là đại biểu Quốc hội?",
    "o": [
      "Phó Thủ tướng Chính phủ",
      "Thủ tướng Chính phủ",
      "Bộ trưởng",
      "Chủ tịch UBND tỉnh, thành phố trực thuộc Trung ương"
    ],
    "a": "B"
  },
  {
    "n": 348,
    "q": "Cơ cấu bộ máy Nhà nước Cộng hòa XHCN Việt Nam bao gồm?",
    "o": [
      "Quốc hội, Chính phủ, Ủy ban nhân dân các cấp",
      "Quốc hội, Viện Kiểm sát nhân dân, Tòa án nhân dân các cấp",
      "Hệ thống cơ quan quyền lực, hệ thống cơ quan quản lý Nhà nước, hệ thống cơ quan kiểm sát, hệ thống cơ quan xét xử",
      "Cả a, b, c đều sai"
    ],
    "a": "C"
  },
  {
    "n": 349,
    "q": "Hệ thống cơ quan quyền lực Nhà nước bao gồm?",
    "o": [
      "Quốc hội, Chính phủ",
      "Quốc hội, Ủy ban nhân dân các cấp",
      "Chính phủ, Ủy ban nhân dân các cấp",
      "Quốc hội, Hội đồng nhân dân các cấp"
    ],
    "a": "D"
  },
  {
    "n": 350,
    "q": "Vị trí của Chủ tịch nước Cộng hòa XHCN Việt Nam?",
    "o": [
      "Là nguyên thủ quốc gia, có quyền quyết định những vấn đề quan trọng nhất của đất nước",
      "Là người đứng đầu Nhà nước",
      "Thay mặt Nhà nước về đối nội và đối ngoại",
      "Cả b và c"
    ],
    "a": "D"
  },
  {
    "n": 351,
    "q": "Chính phủ nước Cộng hòa XHCN Việt Nam?",
    "o": [
      "Là cơ quan trung tâm của Nhà nước, có thẩm quyền trong cả 3 lĩnh vực lập pháp, hành pháp, tư pháp",
      "Là cơ quan Hành chính Nhà nước cao nhất, thực hiện quyền hành pháp, tư pháp",
      "Là cơ quan chấp hành của Quốc hội, cơ quan Hành chính Nhà nước cao nhất, thực hiện quyền hành pháp",
      "Cả a, b, c đều sai"
    ],
    "a": "C",
    "e": "Theo Điều 94 Hiến pháp 2013, Chính phủ là cơ quan hành chính nhà nước cao nhất của nước CHXHCN Việt Nam, thực hiện quyền hành pháp, là cơ quan chấp hành của Quốc hội."
  },
  {
    "n": 352,
    "q": "Chức năng của Viện Kiểm sát nhân dân các cấp?",
    "o": [
      "Kiểm sát hoạt động của tất cả các cơ quan Nhà nước",
      "Kiểm sát hoạt động tư pháp",
      "Thực hành quyền công tố theo quy định của pháp luật",
      "Gồm b và c"
    ],
    "a": "D"
  },
  {
    "n": 353,
    "q": "Tìm đáp án sai trong nhận định sau: Quan hệ xã hội mà Luật Hành chính điều chỉnh có đặc trưng?",
    "o": [
      "Quyền lực phục tùng",
      "Các bên tham gia quan hệ pháp luật hành chính có địa vị pháp lý ngang nhau",
      "Không có sự bình đẳng về mặt ý chí giữa các bên tham gia quan hệ",
      "Một bên có quyền nhân danh Nhà nước đơn phương đưa ra quyết định quản lý và phía bên kia có nghĩa vụ chấp hành các quyết định đơn phương đó"
    ],
    "a": "B"
  },
  {
    "n": 354,
    "q": "Phương pháp điều chỉnh của Luật Hành chính là?",
    "o": [
      "Phương pháp bình đẳng, thỏa thuận",
      "Phương pháp độc lập, tự định đoạt",
      "Phương pháp mệnh lệnh đơn phương",
      "Phương pháp quyền uy và phương pháp thông qua hoạt động của tổ chức công đoàn"
    ],
    "a": "C"
  },
  {
    "n": 355,
    "q": "Tìm đáp án sai trong nhận định sau: Các cơ quan Hành chính Nhà nước ở Trung ương bao gồm?",
    "o": [
      "Chính phủ",
      "Cơ quan thuộc Chính phủ",
      "Cơ quan ngang Bộ",
      "Bộ"
    ],
    "a": "B"
  },
  {
    "n": 356,
    "q": "Cơ quan Hành chính Nhà nước cấp tỉnh bao gồm?",
    "o": [
      "Ủy ban nhân dân tỉnh, các Sở, phòng, ban thuộc Ủy ban nhân dân tỉnh",
      "Ủy ban nhân dân tỉnh, Hội đồng nhân dân tỉnh",
      "Hội đồng nhân dân, Ủy ban nhân dân, các Sở, phòng, ban cấp tỉnh",
      "Ủy ban nhân dân, Hội đồng nhân dân, các tổ chức Đảng, đoàn thể cấp tỉnh"
    ],
    "a": "A"
  },
  {
    "n": 357,
    "q": "Đảng lãnh đạo cơ quan Hành chính Nhà nước bằng phương pháp?",
    "o": [
      "Thuyết phục",
      "Cưỡng chế",
      "Thuyết phục và cưỡng chế",
      "Tất cả đều sai"
    ],
    "a": "D",
    "e": "Trong bộ máy hành chính nhà nước, các cơ quan ngang Bộ (như Ngân hàng Nhà nước, Thanh tra Chính phủ, Văn phòng Chính phủ, Ủy ban Dân tộc) có thẩm quyền chuyên môn ngang Bộ."
  },
  {
    "n": 358,
    "q": "Tìm đáp án đúng trong nhận định sau: Một trong những đặc trưng cơ bản của quan hệ pháp luật hành chính?",
    "o": [
      "Các bên tham gia quan hệ pháp luật hành chính luôn luôn lệ thuộc nhau về mặt tổ chức",
      "Các bên tham gia quan hệ pháp luật hành chính đều là chủ thể được sử dụng quyền lực Nhà nước",
      "Một bên tham gia quan hệ pháp luật hành chính phải là chủ thể được sử dụng quyền lực Nhà nước",
      "Các bên tham gia quan hệ pháp luật hành chính không bắt buộc phải là chủ thể được sử dụng quyền lực Nhà nước"
    ],
    "a": "C"
  },
  {
    "n": 359,
    "q": "Đặc điểm cơ bản của vi phạm hành chính?",
    "o": [
      "Hành vi trái pháp luật xâm phạm các quy tắc quản lý Nhà nước",
      "Hành vi có lỗi do cá nhân, tổ chức thực hiện",
      "Hành vi đó không phải là tội phạm và theo quy định của pháp luật phải bị xử lý hành chính",
      "Cả a, b, c"
    ],
    "a": "D"
  },
  {
    "n": 360,
    "q": "Trường hợp nào sau đây không bị xử lý vi phạm hành chính?",
    "o": [
      "Phòng vệ chính đáng, tình thế cấp thiết",
      "Vi phạm khi đang mắc các chứng bệnh làm mất khả năng nhận thức cũng như khả năng điều khiển hành vi",
      "Sự kiện bất ngờ",
      "Cả a, b, c"
    ],
    "a": "D"
  },
  {
    "n": 361,
    "q": "Tìm đáp án đúng trong nhận định sau: Hình thức xử phạt chính vi phạm hành chính là?",
    "o": [
      "Khiển trách",
      "Phạt tiền",
      "Cảnh cáo",
      "Cảnh cáo và phạt tiền"
    ],
    "a": "D"
  },
  {
    "n": 362,
    "q": "Độ tuổi bắt đầu chịu trách nhiệm hành chính?",
    "o": [
      "14 tuổi",
      "15 tuổi",
      "16 tuổi",
      "18 tuổi"
    ],
    "a": "A"
  },
  {
    "n": 363,
    "q": "A 15 tuổi thực hiện hành vi vi phạm hành chính với lỗi cố ý. Trách nhiệm hành chính đối với A như thế nào?",
    "o": [
      "Có thể phạt cảnh cáo hoặc phạt tiền theo quy định của pháp luật",
      "Chỉ có thể phạt cảnh cáo theo quy định của pháp luật",
      "Cha mẹ hoặc người giám hộ của A phải chịu trách nhiệm thay vì A chưa thành niên",
      "A dưới 16 tuổi nên chưa phải chịu trách nhiệm hành chính"
    ],
    "a": "B"
  },
  {
    "n": 364,
    "q": "Tìm đáp án đúng trong nhận định sau: C là người chưa thành niên thực hiện hành vi vi phạm hành chính?",
    "o": [
      "C sẽ phải chịu trách nhiệm hành chính do lỗi cố ý nếu tuổi C từ đủ 14 đến dưới 16. Nếu C từ đủ 16 tuổi trở lên, có thể phải chịu trách nhiệm hành chính trong mọi trường hợp vi phạm",
      "C không phải chịu trách nhiệm hành chính",
      "C phải chịu trách nhiệm hành chính trong mọi trường hợp vi phạm",
      "C chỉ phải chịu trách nhiệm hành chính khi C đủ 16 tuổi trở lên"
    ],
    "a": "A"
  },
  {
    "n": 365,
    "q": "Tìm đáp án đúng trong nhận định sau: T 17 tuổi thực hiện hành vi vi phạm hành chính và bị xử phạt tiền?",
    "o": [
      "Mức tiền phạt đối với T giống như mức phạt đối với người thành niên",
      "Mức tiền phạt đối với T không được quá 1/2 mức phạt đối với người thành niên. Trường hợp T không có tiền nộp phạt thì cha mẹ hoặc người giám hộ T phải nộp phạt thay",
      "Trong mọi trường hợp, cha mẹ hoặc người giám hộ T phải nộp thay",
      "Trường hợp T không có tiền nộp phạt thì áp dụng hình thức phạt cảnh cáo với T"
    ],
    "a": "B"
  },
  {
    "n": 366,
    "q": "Đối tượng điều chỉnh của Luật Lao động?",
    "o": [
      "Quan hệ lao động",
      "Quan hệ việc làm",
      "Các quan hệ liên quan đến quan hệ lao động",
      "Cả a và c"
    ],
    "a": "D"
  },
  {
    "n": 367,
    "q": "Quan hệ học nghề là?",
    "o": [
      "Quan hệ lao động",
      "Quan hệ về quản lý lao động",
      "Quan hệ liên quan đến quan hệ lao động",
      "Cả a, b, c đều sai"
    ],
    "a": "C"
  },
  {
    "n": 368,
    "q": "Việc làm là?",
    "o": [
      "Mọi hoạt động lao động trong cơ quan Nhà nước",
      "Mọi hoạt động lao động tạo ra thu nhập",
      "Mọi hoạt động lao động tạo ra nguồn thu nhập không bị pháp luật cấm",
      "Cả a, b, c đều đúng"
    ],
    "a": "C"
  },
  {
    "n": 369,
    "q": "Các chế định của Bộ luật Lao động điều chỉnh?",
    "o": [
      "Quan hệ lao động giữa người làm công ăn lương với người sử dụng lao động",
      "Các quan hệ liên quan đến lao động",
      "Cả a và b đều đúng",
      "Cả a và b đều sai"
    ],
    "a": "C"
  },
  {
    "n": 370,
    "q": "Tiền lương là một chế định của ngành luật?",
    "o": [
      "Dân sự",
      "Hành chính",
      "Bảo hiểm xã hội",
      "Lao động"
    ],
    "a": "D"
  },
  {
    "n": 371,
    "q": "Hợp đồng lao động phải có nội dung chủ yếu nào sau đây?",
    "o": [
      "Công việc phải làm, thời giờ làm việc, nghỉ ngơi",
      "Tiền lương, địa điểm làm việc, thời hạn hợp đồng",
      "Điều kiện về an toàn lao động, vệ sinh lao động và bảo hiểm xã hội đối với người lao động",
      "Cả a, b, c"
    ],
    "a": "D"
  },
  {
    "n": 372,
    "q": "Theo Bộ luật Lao động năm 2019, có mấy loại hợp đồng lao động?",
    "o": [
      "Hai loại",
      "Ba loại",
      "Bốn loại",
      "Năm loại"
    ],
    "a": "A",
    "e": "Theo Điều 20 Bộ luật Lao động 2019, hợp đồng lao động chỉ gồm 02 loại: hợp đồng lao động không xác định thời hạn và hợp đồng lao động xác định thời hạn (không quá 36 tháng); đã bỏ loại hợp đồng theo mùa vụ."
  },
  {
    "n": 373,
    "q": "Hợp đồng lao động loại nào có lợi nhất cho người lao động?",
    "o": [
      "Hợp đồng có xác định thời hạn",
      "Hợp đồng không xác định thời hạn",
      "Hợp đồng theo mùa vụ",
      "Các hợp đồng đều như nhau"
    ],
    "a": "B"
  },
  {
    "n": 374,
    "q": "Có mấy hình thức giao kết hợp đồng lao động?",
    "o": [
      "Một",
      "Hai",
      "Ba",
      "Bốn"
    ],
    "a": "B",
    "e": "Theo Điều 14 Bộ luật Lao động 2019 (và BLLĐ 2012), hợp đồng lao động có 2 hình thức giao kết: bằng văn bản (kể cả thông điệp dữ liệu điện tử) và bằng lời nói."
  },
  {
    "n": 375,
    "q": "Thời giờ làm việc theo quy định của Bộ luật Lao động là?",
    "o": [
      "Không quá 10 giờ trong một ngày",
      "Từ 8 đến 10 giờ trong một ngày",
      "Tùy thỏa thuận giữa người lao động và người sử dụng lao động",
      "Không quá 8 giờ trong một ngày hoặc 48 giờ trong một tuần"
    ],
    "a": "D"
  },
  {
    "n": 376,
    "q": "Thời giờ làm việc ban đêm theo quy định của Bộ luật Lao động hiện hành được tính từ?",
    "o": [
      "21 giờ đến 4 giờ sáng",
      "22 giờ đến 5 giờ sáng",
      "22 giờ đến 06 giờ sáng ngày hôm sau",
      "Tùy sự thỏa thuận giữa người lao động và người sử dụng lao động"
    ],
    "a": "C",
    "e": "Theo Điều 106 Bộ luật Lao động 2019, giờ làm việc ban đêm được tính thống nhất trên cả nước từ 22 giờ đến 06 giờ sáng ngày hôm sau."
  },
  {
    "n": 377,
    "q": "Bảo hiểm tự nguyện có mấy chế độ?",
    "o": [
      "Ba",
      "Bốn",
      "Hai",
      "Sáu"
    ],
    "a": "C"
  },
  {
    "n": 378,
    "q": "Nguyên tắc giao kết hợp đồng lao động là?",
    "o": [
      "Tự nguyện",
      "Thỏa thuận",
      "Bình đẳng",
      "Cả a, b, c đều đúng"
    ],
    "a": "D"
  },
  {
    "n": 379,
    "q": "Văn bản pháp luật nào quy định về hợp đồng lao động?",
    "o": [
      "Luật Dân sự",
      "Luật Lao động",
      "Luật Doanh nghiệp",
      "Luật Thương mại"
    ],
    "a": "B",
    "e": "Quan hệ hợp đồng lao động thuộc phạm vi điều chỉnh trực tiếp của Bộ luật Lao động."
  },
  {
    "n": 380,
    "q": "Bộ luật Lao động hiện hành quy định: Tiền lương của người lao động trong thời gian thử việc là?",
    "o": [
      "Ít nhất phải bằng 85% mức lương của công việc đó",
      "Ít nhất phải bằng 50% mức lương cấp bậc của công việc đó",
      "Ít nhất phải bằng 60% mức lương cấp bậc của công việc đó",
      "Ít nhất phải bằng 40% mức lương cấp bậc của công việc đó"
    ],
    "a": "A",
    "e": "Theo Điều 26 Bộ luật Lao động 2019, tiền lương của người lao động trong thời gian thử việc do hai bên thỏa thuận nhưng ít nhất phải bằng 85% mức lương của công việc đó."
  },
  {
    "n": 381,
    "q": "Điền vào chỗ trống trong câu sau: Bộ luật Lao động quy định: “Tiền lương của người lao động..... được trả theo năng suất lao động, chất lượng và hiệu quả công việc. Mức lương của người lao động..... do Nhà nước quy định.”",
    "o": [
      "Do Nhà nước quy định và - có thể thấp hoặc cao hơn mức lương tối thiểu",
      "Sẽ - có thể thấp hoặc cao hơn mức lương tối thiểu",
      "Do hai bên thỏa thuận trong hợp đồng lao động và - không được thấp hơn mức lương tối thiểu",
      "Phải - phải bằng mức lương tối thiểu"
    ],
    "a": "C"
  },
  {
    "n": 382,
    "q": "Luật Lao động quy định: Thời gian thử việc là?",
    "o": [
      "Không được quá 90 ngày đối với lao động chuyên môn kĩ thuật cao",
      "Không được quá 60 ngày đối với lao động chuyên môn kĩ thuật cao",
      "Không được quá 60 ngày đối với lao động khác",
      "Không được quá 40 ngày đối với lao động khác"
    ],
    "a": "B"
  },
  {
    "n": 383,
    "q": "Luật Lao động quy định: Đối với hợp đồng lao động không xác định thời hạn, người lao động có quyền đơn phương chấm dứt hợp đồng khi?",
    "o": [
      "Báo cho người sử dụng lao động biết trước ít nhất 45 ngày",
      "Do ốm đau, đã điều trị 6 tháng nhưng chưa khỏi",
      "Do tai nạn, đã điều trị 6 tháng nhưng chưa khỏi",
      "Cả a, b, c đều đúng"
    ],
    "a": "A"
  },
  {
    "n": 384,
    "q": "Theo quy định tại Điều 112 Bộ luật Lao động năm 2019, người lao động được nghỉ làm việc, hưởng nguyên lương bao nhiêu ngày lễ, Tết chính thức trong năm?",
    "o": [
      "Chín ngày",
      "Mười ngày",
      "Mười một ngày",
      "Tám ngày"
    ],
    "a": "C",
    "e": "Theo Điều 112 Bộ luật Lao động 2019, người lao động được nghỉ lễ, Tết hưởng nguyên lương 11 ngày (Tết Dương lịch 1 ngày, Tết Âm lịch 5 ngày, Chiến thắng 30/4 1 ngày, Quốc tế lao động 1/5 1 ngày, Quốc khánh 2/9 2 ngày, Giỗ Tổ Hùng Vương 1 ngày)."
  },
  {
    "n": 385,
    "q": "Luật Lao động quy định: Tranh chấp lao động là tranh chấp về quyền và lợi ích phát sinh trong quan hệ lao động giữa?",
    "o": [
      "Người lao động với tập thể lao động",
      "Tổ chức Công đoàn với người sử dụng lao động",
      "Người lao động, tập thể lao động với người sử dụng lao động",
      "Người lao động, tập thể lao động với tổ chức Công đoàn"
    ],
    "a": "C"
  },
  {
    "n": 386,
    "q": "Khi nghiên cứu về quyền của người sử dụng lao động thì khẳng định nào sau đây là sai?",
    "o": [
      "Được tuyển chọn người lao động, bố trí công việc theo quy định của pháp luật",
      "Được khen thưởng, xử lí người lao động vi phạm kỉ luật theo quy định của pháp luật",
      "Được đơn phương chấm dứt hợp đồng lao động trong mọi trường hợp",
      "Được cử đại diện để kí kết thỏa ước lao động tập thể"
    ],
    "a": "C"
  },
  {
    "n": 387,
    "q": "Người lao động có nghĩa vụ?",
    "o": [
      "Chấp hành đúng quy định về an toàn lao động",
      "Hoàn thành những công việc được giao trong mọi trường hợp",
      "Tuân theo sự điều động của người sử dụng lao động trong mọi trường hợp",
      "Cả a, b, c đều đúng"
    ],
    "a": "A"
  },
  {
    "n": 388,
    "q": "Người sử dụng lao động có nghĩa vụ?",
    "o": [
      "Thực hiện đúng hợp đồng lao động",
      "Bảo đảm an toàn lao động cho người lao động",
      "Tôn trọng nhân phẩm của người lao động",
      "Cả a, b, c đều đúng"
    ],
    "a": "D"
  },
  {
    "n": 389,
    "q": "Sự thỏa thuận nào làm phát sinh hợp đồng dân sự?",
    "o": [
      "Mọi sự thỏa thuận",
      "Mọi sự thỏa thuận được lập thành văn bản",
      "Mọi sự thỏa thuận nhằm làm phát sinh, thay đổi, chấm dứt quyền và nghĩa vụ dân sự",
      "Cả a, b, c đều đúng"
    ],
    "a": "C"
  },
  {
    "n": 390,
    "q": "Chọn đáp án đúng: Chủ thể của pháp luật dân sự là cá nhân, có thể là?",
    "o": [
      "Công dân Việt Nam",
      "Người nước ngoài",
      "Người không quốc tịch",
      "Cả a, b, c"
    ],
    "a": "D"
  },
  {
    "n": 391,
    "q": "Hình thức giao dịch dân sự nào có giá trị pháp lý cao nhất?",
    "o": [
      "Hình thức giao dịch bằng hợp đồng miệng",
      "Hình thức giao dịch bằng văn bản",
      "Hình thức giao dịch bằng văn bản có công chứng, chứng thực",
      "Cả a, b, c đều sai"
    ],
    "a": "D"
  },
  {
    "n": 392,
    "q": "Tìm đáp án sai trong nhận định sau: Người có quyền chiếm hữu hợp pháp đối với tài sản là?",
    "o": [
      "Chủ sở hữu đối với tài sản đó",
      "Chỉ có thể là chủ sở hữu đối với tài sản đó",
      "Người được ủy quyền hợp pháp",
      "Cả a và c"
    ],
    "a": "B"
  },
  {
    "n": 393,
    "q": "Quyền sử dụng đối với tài sản là một loại quyền năng của?",
    "o": [
      "Quyền chiếm hữu",
      "Quyền định đoạt",
      "Quyền sở hữu",
      "Quyền khai thác lợi ích tài sản"
    ],
    "a": "C"
  },
  {
    "n": 394,
    "q": "Quyền sở hữu đối với tài sản bao gồm?",
    "o": [
      "Quyền quyết định số phận của tài sản",
      "Quyền nắm giữ, quản lý tài sản",
      "Quyền khai thác lợi ích tài sản",
      "Cả a, b, c"
    ],
    "a": "D"
  },
  {
    "n": 395,
    "q": "Tìm đáp án đúng trong tình huống sau: A mua của B một máy vi tính xách tay và không biết đó là đồ do B trộm cắp mà có?",
    "o": [
      "A là người chiếm hữu hợp pháp",
      "A là người chiếm hữu bất hợp pháp ngay tình",
      "A là người chiếm hữu bất hợp pháp không ngay tình",
      "Cả a, b, c đều sai"
    ],
    "a": "B"
  },
  {
    "n": 396,
    "q": "Việc chiếm hữu của một người với đối với một tài sản nhưng không biết đó là chiếm hữu bất hợp pháp thì?",
    "o": [
      "Đều là chiếm hữu hợp pháp",
      "Có thể là chiếm hữu bất hợp pháp ngay tình hoặc chiếm hữu bất hợp pháp không ngay tình",
      "Đều là chiếm hữu bất hợp pháp ngay tình",
      "Đều là chiếm hữu bất hợp pháp không ngay tình"
    ],
    "a": "C"
  },
  {
    "n": 397,
    "q": "Quyền nào sau đây không phải là quyền nhân thân quy định trong Luật Dân sự năm 2015?",
    "o": [
      "Quyền được thông tin",
      "Quyền xác định lại giới tính",
      "Quyền được bảo vệ danh dự, nhân phẩm",
      "Quyền được khai sinh"
    ],
    "a": "A",
    "e": "Các quyền ở B, C, D được quy định trực tiếp trong mục Quyền nhân thân (Điều 30, 34, 36 BLDS 2015); riêng quyền tiếp cận thông tin được điều chỉnh theo Hiến pháp và Luật Tiếp cận thông tin."
  },
  {
    "n": 398,
    "q": "A ủy quyền cho B bán một ngôi nhà?",
    "o": [
      "B có quyền định đoạt đối với ngôi nhà đó",
      "B có quyền chiếm hữu đối với ngôi nhà đó",
      "B có quyền sở hữu đối với ngôi nhà đó",
      "Cả a, b, c đều sai"
    ],
    "a": "D"
  },
  {
    "n": 399,
    "q": "Tìm đáp án đúng trong các nhận định sau?",
    "o": [
      "Mọi hợp đồng dân sự đều phải được lập thành văn bản",
      "Mọi hợp đồng dân sự đều phải được lập thành văn bản có công chứng, chứng thực",
      "Hợp đồng dân sự về mua bán nhà cửa, đất đai bắt buộc phải có công chứng, chứng thực",
      "Cả a, b, c đều đúng"
    ],
    "a": "C"
  },
  {
    "n": 400,
    "q": "Bộ luật Dân sự hiện hành của Việt Nam được ban hành vào năm nào?",
    "o": [
      "Năm 1995, có hiệu lực từ ngày 01/7/1996",
      "Năm 2015, có hiệu lực từ ngày 01/7/2016",
      "Năm 2005, có hiệu lực từ ngày 01/01/2006",
      "Năm 1995, được sửa đổi bổ sung năm 2005"
    ],
    "a": "B",
    "e": "Bộ luật Dân sự hiện hành của Việt Nam được Quốc hội thông qua năm 2015 và có hiệu lực thi hành từ ngày 01/01/2017 (trong bộ đề gốc ghi mốc 2015 là phương án B)."
  },
  {
    "n": 401,
    "q": "Luật Dân sự điều chỉnh những quan hệ nào?",
    "o": [
      "Quan hệ nhân thân và quan hệ kinh tế",
      "Quan hệ nhân thân và quan hệ tài sản",
      "Quan hệ tài sản và quan hệ gia đình",
      "Tất cả các quan hệ xã hội có liên quan đến tài sản"
    ],
    "a": "B"
  },
  {
    "n": 402,
    "q": "Nội dung của quyền sở hữu bao gồm?",
    "o": [
      "Quyền chiếm hữu",
      "Quyền sử dụng",
      "Quyền định đoạt",
      "Cả a, b, c đều đúng"
    ],
    "a": "D"
  },
  {
    "n": 403,
    "q": "Khách thể của quyền sở hữu bao gồm?",
    "o": [
      "Tài sản là vật có thực",
      "Tiền và giấy tờ trị giá được bằng tiền",
      "Các quyền về tài sản",
      "Cả a, b, c đều đúng"
    ],
    "a": "D"
  },
  {
    "n": 404,
    "q": "Nguyên tắc giao kết hợp đồng dân sự là?",
    "o": [
      "Tự do giao kết hợp đồng nhưng không trái pháp luật, đạo đức xã hội",
      "Tự nguyện, bình đẳng",
      "Không được vi phạm phong tục tập quán tốt đẹp của dân tộc",
      "Cả a và b đều đúng"
    ],
    "a": "D",
    "e": "Theo Điều 3 Bộ luật Dân sự 2015, giao kết hợp đồng dân sự dựa trên nguyên tắc tự do, tự nguyện cam kết, thỏa thuận, bình đẳng, không vi phạm điều cấm của luật và không trái đạo đức xã hội."
  },
  {
    "n": 405,
    "q": "Diện những người thừa kế theo pháp luật bao gồm?",
    "o": [
      "Những người có tên trong nội dung của di chúc",
      "Những người theo thứ tự hàng thừa kế được quy định tại Điều 651 Bộ luật Dân sự 2015",
      "Vợ, chồng; cha, mẹ; các con; người giám hộ của người để lại di sản",
      "Những người có quan hệ huyết thống trong phạm vi ba đời với người để lại di sản"
    ],
    "a": "B",
    "e": "Theo Điều 651 Bộ luật Dân sự 2015 (trước đây là Điều 676 BLDS 2005), diện những người thừa kế theo pháp luật được xác định theo 3 hàng thừa kế."
  },
  {
    "n": 406,
    "q": "Theo quy định của Luật Hôn nhân - gia đình thì những trường hợp nào sau đây không bị cấm kết hôn?",
    "o": [
      "Có quan hệ trong phạm vi ba đời, có cùng dòng máu về trực hệ",
      "Kết hôn với người bị nhiễm HIV/AIDS",
      "Người mất năng lực hành vi dân sự",
      "Những người cùng giới tính"
    ],
    "a": "B"
  },
  {
    "n": 407,
    "q": "Thủ tục kết hôn theo quy định của Luật Hôn nhân - gia đình Việt Nam là?",
    "o": [
      "Chỉ cần tổ chức tiệc cưới",
      "Phải đăng ký kết hôn ở Ủy ban nhân dân nơi bên nam thường trú",
      "Phải đăng ký kết hôn tại Tòa án",
      "Phải đăng ký tại Ủy ban nhân dân nơi bên nam hoặc bên nữ thường trú"
    ],
    "a": "D"
  },
  {
    "n": 408,
    "q": "Khi tìm hiểu về quyền và nghĩa vụ tài sản của vợ chồng thì khẳng định nào sau đây là đúng?",
    "o": [
      "Vợ, chồng có trách nhiệm ngang nhau đối với tài sản chung và tài sản riêng của vợ, chồng",
      "Vợ chồng có quyền ủy quyền cho nhau trong mọi vấn đề",
      "Vợ, chồng có quyền có tài sản riêng",
      "Khi ly hôn thì toàn bộ tài sản của vợ, chồng phải chia đôi"
    ],
    "a": "C"
  },
  {
    "n": 409,
    "q": "Năng lực hành vi đầy đủ của công dân khi tham gia quan hệ tố tụng dân sự là?",
    "o": [
      "Người không mắc bệnh tâm thần, chưa thành niên",
      "Người không mắc bệnh tâm thần, đủ 16 tuổi trở lên",
      "Người không mắc bệnh tâm thần, đủ 18 tuổi trở lên",
      "Người không mắc bệnh tâm thần, đủ 21 tuổi trở lên"
    ],
    "a": "C"
  },
  {
    "n": 410,
    "q": "Tìm đáp án đúng trong các nhận định sau: A 17 tuổi được hưởng thừa kế một ngôi nhà của cha mẹ?",
    "o": [
      "A không thể tự mình ký hợp đồng để bán ngôi nhà mà phải được người giám hộ thay mặt ký",
      "A có thể tự mình ký hợp đồng để bán ngôi nhà",
      "A chỉ được ký hợp đồng bán ngôi nhà nếu họ hàng của A đồng ý",
      "A không được bán ngôi nhà khi chưa đủ 18 tuổi"
    ],
    "a": "A"
  },
  {
    "n": 411,
    "q": "Trình tự, thủ tục giải quyết một vụ án dân sự nói chung là?",
    "o": [
      "Thụ lý vụ án - hòa giải - xét xử - thi hành án dân sự",
      "Xét xử sơ thẩm - xét xử phúc thẩm - xét lại bản án theo thủ tục giám đốc thẩm, tái thẩm",
      "Hòa giải - xét xử sơ thẩm - xét xử phúc thẩm",
      "Xét xử sơ thẩm - xét xử phúc thẩm"
    ],
    "a": "A"
  },
  {
    "n": 412,
    "q": "Thừa kế là?",
    "o": [
      "Sự chuyển quyền sở hữu đối với tài sản của cha mẹ, ông bà cho con, cháu",
      "Sự chuyển quyền sở hữu đối với tài sản của người chết cho người thừa kế thông qua ý nguyện cá nhân bằng di chúc hoặc căn cứ vào quy định của pháp luật",
      "Sự chuyển quyền sở hữu đối với tài sản của người chết cho con cháu và được lập thành văn bản theo quy định của pháp luật",
      "Cả a, b, c đều không đúng"
    ],
    "a": "B"
  },
  {
    "n": 413,
    "q": "Người để lại di sản thừa kế là?",
    "o": [
      "Tổ chức hoặc cá nhân đã chết có tài sản để lại",
      "Cá nhân có tài sản muốn để lại cho con cháu và đã lập thành di chúc",
      "Cá nhân đã chết có tài sản để lại",
      "Người lập di chúc để lại tài sản của mình cho người thân"
    ],
    "a": "C",
    "e": "Theo Bộ luật Dân sự, chỉ cá nhân (con người tự nhiên) khi chết mới để lại di sản thừa kế; pháp nhân/tổ chức chấm dứt tồn tại thì xử lý tài sản theo quy định giải thể, phá sản."
  },
  {
    "n": 414,
    "q": "Người thừa kế là người được hưởng di sản của người chết để lại theo di chúc hoặc theo quy định của pháp luật. Người thừa kế có thể là?",
    "o": [
      "Cá nhân",
      "Tổ chức",
      "Nhà nước",
      "Cả a, b, c"
    ],
    "a": "D",
    "e": "Người thừa kế theo pháp luật chỉ có thể là cá nhân, nhưng người thừa kế theo di chúc (hoặc nhận tài sản không người thừa kế) có thể là cá nhân, tổ chức hoặc Nhà nước."
  },
  {
    "n": 415,
    "q": "Điền đáp án thích hợp vào chỗ trống: Theo Bộ luật Dân sự 2015, thời hiệu để người thừa kế yêu cầu xác nhận quyền thừa kế của mình hoặc bác bỏ quyền thừa kế của người khác là ....., kể từ thời điểm mở thừa kế?",
    "o": [
      "3 năm",
      "5 năm",
      "10 năm",
      "15 năm"
    ],
    "a": "C",
    "e": "Theo Điều 623 BLDS 2015: Thời hiệu yêu cầu xác nhận hoặc bác bỏ quyền thừa kế là 10 năm; thời hiệu yêu cầu chia di sản là 30 năm đối với bất động sản và 10 năm đối với động sản kể từ thời điểm mở thừa kế."
  },
  {
    "n": 416,
    "q": "Hình thức thừa kế theo di chúc bao gồm?",
    "o": [
      "Di chúc bằng văn bản không có người làm chứng",
      "Di chúc bằng văn bản có người làm chứng",
      "Di chúc bằng văn bản có công chứng, chứng thực",
      "Cả a, b, c"
    ],
    "a": "D"
  },
  {
    "n": 417,
    "q": "Theo quy định tại Bộ luật Dân sự thì những người nào sau đây là người thừa kế không phụ thuộc vào nội dung của di chúc?",
    "o": [
      "Cha mẹ đẻ, vợ, chồng",
      "Con chưa thành niên, cha mẹ đẻ",
      "Con chưa thành niên, cha, mẹ, vợ, chồng; con thành niên mà không có khả năng lao động",
      "Cha mẹ đẻ, con đẻ"
    ],
    "a": "C",
    "e": "Theo Khoản 1 Điều 644 Bộ luật Dân sự 2015, những người thừa kế không phụ thuộc vào nội dung của di chúc gồm: con chưa thành niên, cha, mẹ, vợ, chồng; con thành niên mà không có khả năng lao động."
  },
  {
    "n": 418,
    "q": "Hàng thừa kế thứ nhất theo quy định của pháp luật bao gồm?",
    "o": [
      "Vợ, chồng",
      "Cha mẹ đẻ, con đẻ",
      "Cha mẹ nuôi, con nuôi",
      "Cả a, b, c"
    ],
    "a": "D"
  },
  {
    "n": 419,
    "q": "A kết hôn với B, có 2 con chung là C và D (C đã kết hôn, D 15 tuổi). Tài sản của vợ chồng A là 400 triệu. A chết để lại di chúc cho bà E 200 triệu đồng. Hỏi trong tình huống trên những người nào được hưởng di sản thừa kế của A?",
    "o": [
      "Chỉ bà E được hưởng",
      "Chỉ hai con của A là C và D được hưởng",
      "E, B, C, D được hưởng",
      "E, C, D được hưởng"
    ],
    "a": "C",
    "e": "Tài sản chung vợ chồng 400 triệu -> di sản của A là 200 triệu. Dù A lập di chúc cho bà E hết 200 triệu, vợ B và con chưa thành niên D (15 tuổi) vẫn được hưởng kỷ phần bắt buộc theo Điều 644 BLDS (ngân hàng đề gốc tính cả hàng thừa kế thứ nhất B, C, D cùng E)."
  },
  {
    "n": 420,
    "q": "Quyền sở hữu tài sản được bảo vệ bởi Luật nào?",
    "o": [
      "Chỉ có Luật Dân sự mới bảo vệ quyền sở hữu tài sản",
      "Chỉ có Luật Hình sự và Luật Dân sự bảo vệ",
      "Quyền sở hữu tài sản được bảo vệ bởi nhiều luật như Luật Dân sự, Luật Hình sự, Luật Hành chính...",
      "Tất cả các Luật đều bảo vệ"
    ],
    "a": "C"
  },
  {
    "n": 421,
    "q": "Kết hôn trái pháp luật là?",
    "o": [
      "Nam nữ về chung sống với nhau như vợ, chồng nhưng không có đăng ký kết hôn",
      "Nam nữ đăng ký kết hôn không có sự đồng ý của cha mẹ",
      "Việc xác lập quan hệ vợ chồng có đăng ký kết hôn nhưng vi phạm điều kiện kết hôn do pháp luật quy định",
      "Nam nữ xác lập quan hệ vợ chồng có đăng ký kết hôn nhưng không tổ chức lễ cưới"
    ],
    "a": "C"
  },
  {
    "n": 422,
    "q": "Theo quy định của Luật Hôn nhân và gia đình Việt Nam, gia đình là những người?",
    "o": [
      "Cùng chung sống với nhau dưới một mái nhà",
      "Có cùng huyết thống và cùng chung sống trong một nhà",
      "Gắn bó với nhau do quan hệ hôn nhân, quan hệ huyết thống, quan hệ nuôi dưỡng, có quyền và nghĩa vụ pháp lý theo quy định của pháp luật",
      "Cả a, b, c đều đúng"
    ],
    "a": "C"
  },
  {
    "n": 423,
    "q": "Tìm đáp án đúng trong tình huống sau: A và B yêu nhau thắm thiết cùng hẹn ước tiến tới hôn nhân nhưng khi A và B đi đăng ký kết hôn thì UBND xã nơi thường trú của A và B không cho phép A và B kết hôn vì?",
    "o": [
      "Phát hiện B có cùng họ Nguyễn với A",
      "Phát hiện B đang mắc căn bệnh hiểm nghèo",
      "Phát hiện B đã có con riêng",
      "Cả a, b, c đều sai"
    ],
    "a": "D"
  },
  {
    "n": 424,
    "q": "A yêu và làm lễ đính hôn với B, sau đó A lại yêu và kết hôn với C. Việc làm của A là?",
    "o": [
      "Vi phạm Luật Hôn nhân và gia đình",
      "Không vi phạm Luật Hôn nhân và gia đình",
      "Vừa vi phạm pháp luật, vừa vi phạm đạo đức",
      "Cả a và c đều đúng"
    ],
    "a": "B"
  },
  {
    "n": 425,
    "q": "Quan hệ vợ, chồng chấm dứt khi nào?",
    "o": [
      "Chỉ khi vợ, chồng ly hôn",
      "Khi vợ, chồng không còn yêu thương nhau và thỏa thuận chia tài sản, sống riêng",
      "Khi vợ chồng hủy giấy đăng ký kết hôn",
      "Khi một hoặc 2 bên vợ, chồng chết hoặc vợ, chồng có quyết định cho ly hôn có hiệu lực của Toà án"
    ],
    "a": "D"
  },
  {
    "n": 426,
    "q": "A và B là vợ chồng, đã có con chung. Sau thời gian chung sống phát sinh mâu thuẫn và hai bên thỏa thuận cắt đôi giấy hôn thú, viết cam kết trả tự do cho nhau. Sau đó A yêu C và được UBND xã cho phép đăng ký kết hôn. Việc làm của UBND xã là?",
    "o": [
      "Đúng theo quy định của pháp luật",
      "Sai, vì A và B chưa đến UBND xã xin thỏa thuận ly hôn mà tự cắt đôi giấy hôn thú",
      "Sai,vì A và B vẫn tồn tại hôn nhân hợp pháp",
      "Sai, vì UBND xã chưa hòa giải cho A và B mà đã kết hôn cho A và C"
    ],
    "a": "C"
  },
  {
    "n": 427,
    "q": "Tài sản của vợ chồng được chia khi nào?",
    "o": [
      "Chỉ khi vợ, chồng ly hôn",
      "Khi vợ chồng ly hôn và cả khi hôn nhân còn tồn tại",
      "Khi Tòa án cho phép chia",
      "Chỉ khi vợ chồng thỏa thuận chia"
    ],
    "a": "B"
  },
  {
    "n": 428,
    "q": "A và B là vợ chồng. Vì bị bệnh hiểm nghèo A đã chết. Một năm sau B kết hôn với người khác. B có được hưởng di sản thừa kế do A để lại không?",
    "o": [
      "B không được hưởng vì đã kết hôn với người khác",
      "B chỉ được hưởng nếu A có di chúc cho B",
      "B được hưởng vì tại thời điểm mở thừa kế A và B vẫn tồn tại hôn nhân hợp pháp",
      "Cả a, b, c đều sai"
    ],
    "a": "C"
  },
  {
    "n": 429,
    "q": "Tội phạm và hình phạt được quy định ở đâu?",
    "o": [
      "Trong nhiều văn bản Luật",
      "Trong Luật Hiến pháp, Luật Hình sự",
      "Chỉ trong Luật Hình sự",
      "Trong Luật Hình sự và Luật Hành chính"
    ],
    "a": "C"
  },
  {
    "n": 430,
    "q": "Bộ luật Hình sự hiện hành ở nước ta là?",
    "o": [
      "Bộ luật Hình sự năm 1985 được sửa đổi, bổ sung năm 2009",
      "Bộ luật Hình sự năm 1995 được sửa đổi, bổ sung năm 2000",
      "Bộ luật Hình sự năm 1999 được sửa đổi, bổ sung năm 2009",
      "Bộ luật Hình sự năm 2015 được sửa đổi, bổ sung năm 2017"
    ],
    "a": "D",
    "e": "Bộ luật Hình sự hiện hành là Bộ luật Hình sự năm 2015 (Luật số 100/2015/QH13), được sửa đổi, bổ sung năm 2017 (có hiệu lực từ 01/01/2018)."
  },
  {
    "n": 431,
    "q": "Theo quy định tại Điều 5 Bộ luật Hình sự hiện hành thì?",
    "o": [
      "Mọi hành vi phạm tội trên lãnh thổ Việt Nam đều bị truy cứu trách nhiệm hình sự theo pháp luật hình sự Việt Nam",
      "Mọi hành vi phạm tội trên lãnh thổ Việt Nam đều bị truy cứu trách nhiệm hình sự theo pháp luật hình sự Việt Nam, trừ một số trường hợp người phạm tội là người nước ngoài thuộc đối tượng giải quyết bằng con đường ngoại giao",
      "Chỉ hành vi phạm tội trên lãnh thổ Việt Nam của người Việt Nam mới bị truy cứu trách nhiệm hình sự theo pháp luật hình sự Việt Nam",
      "Tất cả những người nước ngoài phạm tội trên lãnh thổ Việt Nam đều bị truy cứu trách nhiệm hình sự theo pháp luật hình sự Việt Nam"
    ],
    "a": "B"
  },
  {
    "n": 432,
    "q": "Tìm đáp án sai trong nhận định sau: Yếu tố loại trừ trách nhiệm hình sự của người gây thiệt hại là?",
    "o": [
      "Sự kiện bất ngờ",
      "Phòng vệ chính đáng",
      "Thực hiện tội phạm trong trạng thái tinh thần bị kích động mạnh",
      "Tình thế cấp thiết"
    ],
    "a": "C"
  },
  {
    "n": 433,
    "q": "Theo quy định của pháp luật hình sự hiện hành thì giá trị tài sản tối thiểu trong hành vi trộm cắp phải là bao nhiêu mới bị coi là tội phạm?",
    "o": [
      "500.000 đồng",
      "1.000.000 đồng",
      "1.500.000 đồng",
      "2.000.000 đồng"
    ],
    "a": "D",
    "e": "Theo Điều 173 Bộ luật Hình sự 2015, hành vi trộm cắp tài sản trị giá từ 2.000.000 đồng trở lên (nếu không thuộc các trường hợp định khung đặc biệt khác) mới cấu thành tội trộm cắp tài sản."
  },
  {
    "n": 434,
    "q": "Tội phạm khác với các vi phạm pháp luật khác ở dấu hiệu nào sau đây?",
    "o": [
      "Tính nguy hiểm đáng kể cho xã hội của hành vi",
      "Tính có lỗi của người thực hiện hành vi",
      "Tính phải chịu trách nhiệm pháp lý",
      "Xâm hại quan hệ xã hội được pháp luật bảo vệ"
    ],
    "a": "A"
  },
  {
    "n": 435,
    "q": "Tìm đáp án đúng trong các nhận định sau?",
    "o": [
      "Tất cả các hành vi vi phạm pháp luật đều có thể phải chịu hình phạt",
      "Hành vi tội phạm được quy định trong nhiều văn bản pháp luật",
      "Hình phạt chỉ áp dụng cho tội phạm",
      "Cả a, b, c đều đúng"
    ],
    "a": "C"
  },
  {
    "n": 436,
    "q": "Phân biệt tội phạm với các vi phạm pháp luật khác qua các dấu hiệu?",
    "o": [
      "Tội phạm có tính nguy hiểm đáng kể",
      "Tội phạm được quy định trong Luật Hình sự",
      "Tội phạm phải chịu hình phạt",
      "Cả a, b, c đều đúng"
    ],
    "a": "D"
  },
  {
    "n": 437,
    "q": "Độ tuổi bắt đầu chịu trách nhiệm hình sự?",
    "o": [
      "14 tuổi",
      "16 tuổi",
      "18 tuổi",
      "20 tuổi"
    ],
    "a": "A"
  },
  {
    "n": 438,
    "q": "Bộ luật Hình sự Việt Nam 2015 chia tội phạm thành các loại?",
    "o": [
      "Tội ít nghiêm trọng; tội nghiêm trọng; tội rất nghiêm trọng và tội đặc biệt nghiêm trọng",
      "Tội ít nghiêm trọng và tội nghiêm trọng",
      "Tội ít nghiêm trọng và tội rất nghiêm trọng",
      "Tội không nghiêm trọng và tội đặc biệt nghiêm trọng"
    ],
    "a": "A"
  },
  {
    "n": 439,
    "q": "Tìm đáp án đúng cho nhận định sau: A 14 tuổi 2 tháng, A phạm tội rất nghiêm trọng do cố ý?",
    "o": [
      "A không phải chịu trách nhiệm hình sự vì tuổi còn nhỏ",
      "A phải chịu trách nhiệm hành chính do hành vi mà mình gây ra",
      "A phải chịu trách nhiệm hình sự",
      "Cha mẹ hoặc người giám hộ của A phải chịu trách nhiệm thay A"
    ],
    "a": "C",
    "e": "Theo Điều 12 khoản 2 BLHS 2015, người từ đủ 14 tuổi đến dưới 16 tuổi phải chịu trách nhiệm hình sự về tội phạm rất nghiêm trọng, tội phạm đặc biệt nghiêm trọng thuộc danh mục điều luật quy định."
  },
  {
    "n": 440,
    "q": "B 16 tuổi 1 tháng, B chỉ phải chịu trách nhiệm hình sự khi?",
    "o": [
      "B thực hiện tội phạm",
      "B phạm tội nghiêm trọng do cố ý",
      "B phạm tội rất nghiêm trọng và tội đặc biệt nghiêm trọng",
      "Cả b và c đều đúng"
    ],
    "a": "A"
  },
  {
    "n": 441,
    "q": "A 17 tuổi, có hành vi gây thương tích cho B 15%. A sẽ phải chịu trách nhiệm hình sự trong trường hợp nào?",
    "o": [
      "Trong mọi trường hợp",
      "A không phải chịu trách nhiệm hình sự, chỉ phải chịu trách nhiệm hành chính",
      "Trong trường hợp A cố ý gây thương tích cho B",
      "Cả a, b, c đều sai"
    ],
    "a": "C",
    "e": "Theo Điều 134 & 138 BLHS 2015, tỷ lệ tổn thương cơ thể 15% chỉ cấu thành tội phạm khi thực hiện với lỗi cố ý (từ 11% trở lên); nếu vô ý phải từ 31% trở lên mới cấu thành tội phạm."
  },
  {
    "n": 442,
    "q": "A là tài xế đi đúng phần đường, đúng tốc độ, kỹ thuật xe bảo đảm an toàn; trong ngõ có một người phóng vụt ra, lao đầu vào xe và chết?",
    "o": [
      "A phải chịu trách nhiệm hình sự vì gây ra tai nạn đặc biệt nghiêm trọng",
      "A không phải chịu trách nhiệm hình sự vì A không có lỗi trong việc gây ra tai nạn",
      "A chỉ phải chịu trách nhiệm hình sự khi gia đình nạn nhân khiếu kiện",
      "Cả a, b, c đều chưa đúng"
    ],
    "a": "B"
  },
  {
    "n": 443,
    "q": "Chủ thể của tội phạm là?",
    "o": [
      "Tổ chức hoặc cá nhân từ 18 tuổi trở lên thực hiện hành vi phạm tội",
      "Người thực hiện hành vi phạm tội, đạt độ tuổi luật định và có năng lực trách nhiệm hình sự",
      "Người thực hiện tội phạm và gây ra hậu quả",
      "Người đủ 16 tuổi trở lên và cố ý thực hiện tội phạm"
    ],
    "a": "B"
  },
  {
    "n": 444,
    "q": "Hình phạt được áp dụng với?",
    "o": [
      "Vi phạm hành chính và vi phạm hình sự",
      "Các vi phạm pháp luật",
      "Tội phạm",
      "Hành vi cố ý phạm tội"
    ],
    "a": "C"
  },
  {
    "n": 445,
    "q": "Theo quy định của Bộ luật Hình sự Việt Nam thì hệ thống hình phạt gồm?",
    "o": [
      "Hình phạt tù giam và các hình phạt khác",
      "Hình phạt cơ bản và hình phạt không cơ bản",
      "Hình phạt chủ yếu và hình phạt không chủ yếu",
      "Các hình phạt chính và các hình phạt bổ sung"
    ],
    "a": "D"
  },
  {
    "n": 446,
    "q": "Hình phạt trong Luật Hình sự Việt Nam được áp dụng nhằm mục đích?",
    "o": [
      "Trừng trị người phạm tội, giáo dục và đấu tranh phòng chống tội phạm",
      "Bắt người phạm tội bồi thường thiệt hại đã gây ra",
      "Trừng trị người phạm tội",
      "Giáo dục phòng ngừa chung"
    ],
    "a": "A"
  },
  {
    "n": 447,
    "q": "Một người bị coi là có tội khi?",
    "o": [
      "Bị cơ quan công an bắt theo lệnh bắt của Viện Kiểm sát",
      "Bị cơ quan công an khởi tố, điều tra về hành vi vi phạm pháp luật",
      "Bị Tòa án đưa ra xét xử",
      "Có bản án kết tội có hiệu lực pháp luật của Toà án"
    ],
    "a": "D"
  },
  {
    "n": 448,
    "q": "Cơ quan tiến hành tố tụng hình sự là?",
    "o": [
      "Cơ quan điều tra - Tòa án - Cơ quan thi hành án",
      "Viện Kiểm sát - Tòa án - Cơ quan thi hành án",
      "Tòa án - Viện Kiểm sát - Cơ quan điều tra",
      "Cả a, b, c đều đúng"
    ],
    "a": "C"
  },
  {
    "n": 449,
    "q": "Thủ tục tố tụng giải quyết một vụ án hình sự là?",
    "o": [
      "Khởi tố - điều tra - truy tố - xét xử - thi hành án hình sự",
      "Điều tra - xét xử sơ thẩm - xét xử phúc thẩm",
      "Thụ lý vụ án - điều tra - xét xử - thi hành án",
      "Điều tra - truy tố - xét xử sơ thẩm - xét xử phúc thẩm - xét xử theo thủ tục giám đốc thẩm, tái thẩm"
    ],
    "a": "A"
  },
  {
    "n": 450,
    "q": "Chủ thể kinh doanh ở nước ta hiện nay bao gồm mấy loại?",
    "o": [
      "2 loại: Doanh nghiệp và hộ kinh doanh cá thể",
      "2 loại: Doanh nghiệp Nhà nước và doanh nghiệp tư nhân",
      "3 loại: Doanh nghiệp, công ty cổ phần, công ty trách nhiệm hữu hạn",
      "4 loại: Công ty cổ phần, công ty hợp danh, công ty trách nhiệm hữu hạn, doanh nghiệp Nhà nước"
    ],
    "a": "A"
  },
  {
    "n": 451,
    "q": "Các loại hình doanh nghiệp ở Việt Nam bao gồm?",
    "o": [
      "Công ty trách nhiệm hữu hạn một thành viên; hai thành viên trở lên",
      "Công ty cổ phần; công ty hợp danh",
      "Doanh nghiệp tư nhân",
      "Cả a, b, c"
    ],
    "a": "D"
  },
  {
    "n": 452,
    "q": "Doanh nghiệp tư nhân là?",
    "o": [
      "Doanh nghiệp do nhiều cá nhân làm chủ",
      "Doanh nghiệp do một cá nhân làm chủ và tự chịu trách nhiệm",
      "Mọi quyền lợi và nghĩa vụ của doanh nghiệp do mọi người tham gia vào doanh nghiệp quyết định",
      "Doanh nghiệp do một hoặc hai cá nhân làm chủ"
    ],
    "a": "B"
  },
  {
    "n": 453,
    "q": "Theo Hiến pháp Việt Nam 2013, Chủ tịch Quốc hội nước CHXHCN Việt Nam:",
    "o": [
      "Do nhân dân bầu ra.",
      "Do Quốc hội bầu ra.",
      "Do Chủ tịch nước chỉ định.",
      "Do Đảng cộng sản bầu ra."
    ],
    "a": "B",
    "e": "Theo Khoản 7 Điều 70 Hiến pháp 2013, Chủ tịch Quốc hội do Quốc hội bầu trong số các đại biểu Quốc hội.",
    "src": "PL1-EPU Câu 70"
  },
  {
    "n": 454,
    "q": "Theo Hiến pháp Việt Nam 2013, Chủ tịch Nước CHXHCN Việt Nam:",
    "o": [
      "Do nhân dân bầu ra.",
      "Do Quốc hội bầu ra.",
      "Do Chủ tịch quốc hội chỉ định.",
      "Do Đảng cộng sản bầu ra."
    ],
    "a": "B",
    "e": "Theo Điều 87 Hiến pháp 2013, Chủ tịch nước do Quốc hội bầu trong số các đại biểu Quốc hội.",
    "src": "PL1-EPU Câu 71"
  },
  {
    "n": 455,
    "q": "Theo Hiến pháp Việt Nam 2013, Thủ tướng Chính phủ nước CHXHCN Việt Nam:",
    "o": [
      "Do nhân dân bầu ra.",
      "Do Quốc hội bầu ra.",
      "Do Chủ tịch nước chỉ định.",
      "Do Đảng cộng sản bầu ra."
    ],
    "a": "B",
    "e": "Theo Điều 98 Hiến pháp 2013, Thủ tướng Chính phủ do Quốc hội bầu trong số các đại biểu Quốc hội.",
    "src": "PL1-EPU Câu 72"
  },
  {
    "n": 456,
    "q": "Theo Hiến pháp Việt Nam 2013, Chánh án Tòa án nhân dân tối cao nước CHXHCN Việt Nam:",
    "o": [
      "Do nhân dân bầu ra.",
      "Do Quốc hội bầu ra.",
      "Do Chủ tịch nước chỉ định.",
      "Do Đảng cộng sản bầu ra."
    ],
    "a": "B",
    "e": "Theo Khoản 7 Điều 70 và Điều 105 Hiến pháp 2013, Chánh án Tòa án nhân dân tối cao do Quốc hội bầu.",
    "src": "PL1-EPU Câu 73"
  },
  {
    "n": 457,
    "q": "Theo Hiến pháp Việt Nam 2013, Viện trưởng Viện kiểm sát nhân dân tối cao nước CHXHCN Việt Nam:",
    "o": [
      "Do nhân dân bầu ra.",
      "Do Quốc hội bầu ra.",
      "Do Chủ tịch nước chỉ định.",
      "Do Đảng cộng sản bầu ra."
    ],
    "a": "B",
    "e": "Theo Khoản 7 Điều 70 và Điều 108 Hiến pháp 2013, Viện trưởng Viện kiểm sát nhân dân tối cao do Quốc hội bầu.",
    "src": "PL1-EPU Câu 74"
  },
  {
    "n": 458,
    "q": "Theo Hiến pháp Việt Nam 2013, người được bầu vào chức danh Chủ tịch nước, Chủ tịch Quốc hội, Thủ tướng Chính phủ, Bộ trưởng, Thủ trưởng cơ quan ngang bộ, có nhiệm kỳ:",
    "o": [
      "3 năm.",
      "4 năm.",
      "5 năm.",
      "6 năm."
    ],
    "a": "C",
    "e": "Theo Hiến pháp 2013, nhiệm kỳ của Chủ tịch nước, Chủ tịch Quốc hội, Thủ tướng Chính phủ, Bộ trưởng, Thủ trưởng cơ quan ngang bộ theo nhiệm kỳ của Quốc hội là 5 năm.",
    "src": "PL1-EPU Câu 75"
  },
  {
    "n": 459,
    "q": "Cơ quan hành chính có tên gọi là “Sở” là cơ quan nhà nước thuộc cấp nào:",
    "o": [
      "Cấp trung ương.",
      "Cấp tỉnh.",
      "Cấp huyện.",
      "Tất cả các đáp án đều đúng."
    ],
    "a": "B",
    "e": "Các Sở là cơ quan chuyên môn thuộc Ủy ban nhân dân cấp tỉnh (tỉnh, thành phố trực thuộc trung ương).",
    "src": "PL1-EPU Câu 76"
  },
  {
    "n": 460,
    "q": "Chế định “Chế độ chính trị” do ngành luật nào điều chỉnh:",
    "o": [
      "Ngành luật nhà nước (Ngành luật hiến pháp).",
      "Ngành luật hành chính.",
      "Ngành luật hình sự.",
      "Ngành luật dân sự."
    ],
    "a": "A",
    "e": "Chế định 'Chế độ chính trị' là chế định nền tảng thuộc Chương I Hiến pháp 2013, do ngành Luật Nhà nước (Luật Hiến pháp) điều chỉnh.",
    "src": "PL1-EPU Câu 77"
  },
  {
    "n": 461,
    "q": "Chế định “Chế độ kinh tế” do ngành luật nào điều chỉnh:",
    "o": [
      "Ngành luật kinh tế.",
      "Ngành luật tài chính.",
      "Ngành luật lao động.",
      "Ngành luật nhà nước (ngành luật hiến pháp)."
    ],
    "a": "D",
    "e": "Các nguyên tắc cơ bản về chế độ kinh tế được quy định tại Chương III Hiến pháp 2013, thuộc chế định của ngành Luật Nhà nước (Luật Hiến pháp).",
    "src": "PL1-EPU Câu 78"
  },
  {
    "n": 462,
    "q": "Theo Hiến pháp Việt Nam 2013, Thủ tướng Chính phủ Nước CHXHCN Việt Nam:",
    "o": [
      "Do Chủ tịch nước giới thiệu.",
      "Do Quốc hội bầu theo sự giới thiệu của Chủ tịch nước.",
      "Do nhân dân bầu ra.",
      "Do Đảng cộng sản bầu ra."
    ],
    "a": "B",
    "e": "Theo Khoản 7 Điều 70 và Khoản 1 Điều 88 Hiến pháp 2013, Thủ tướng Chính phủ do Quốc hội bầu theo sự đề nghị (giới thiệu) của Chủ tịch nước.",
    "src": "PL1-EPU Câu 79"
  },
  {
    "n": 463,
    "q": "Bản Hiến pháp đang có hiệu lực của Nhà nước CHXHCN Việt Nam:",
    "o": [
      "Hiến pháp 2013.",
      "Hiến pháp 2001.",
      "Hiến pháp 1992.",
      "Hiến pháp 1980."
    ],
    "a": "A",
    "e": "Bản Hiến pháp đang có hiệu lực pháp luật tại Việt Nam hiện nay là Hiến pháp năm 2013 (thông qua ngày 28/11/2013).",
    "src": "PL1-EPU Câu 80"
  },
  {
    "n": 464,
    "q": "Theo quy định Hiến pháp Việt Nam 2013, cơ quan nào sau đây có chức năng xét xử:",
    "o": [
      "Chính phủ.",
      "Quốc hội.",
      "Cơ quan Tòa án.",
      "Viện kiểm sát nhân dân."
    ],
    "a": "C",
    "e": "Theo Điều 102 Hiến pháp 2013, Tòa án nhân dân là cơ quan xét xử của nước CHXHCN Việt Nam, thực hiện quyền tư pháp.",
    "src": "PL1-EPU Câu 81"
  },
  {
    "n": 465,
    "q": "Chế định “Quyền và nghĩa vụ cơ bản của công dân” thuộc ngành luật nào:",
    "o": [
      "Ngành luật hành chính.",
      "Ngành luật hôn nhân và gia đình.",
      "Ngành luật lao động.",
      "Ngành luật nhà nước (ngành luật hiến pháp)."
    ],
    "a": "D",
    "e": "Chế định 'Quyền con người, quyền và nghĩa vụ cơ bản của công dân' (Chương II Hiến pháp 2013) thuộc ngành Luật Nhà nước (Luật Hiến pháp).",
    "src": "PL1-EPU Câu 82"
  },
  {
    "n": 466,
    "q": "Phương pháp điều chỉnh của ngành luật nhà nước (ngành luật hiến pháp):",
    "o": [
      "Phương pháp định nghĩa.",
      "Phương pháp bắt buộc.",
      "Phương pháp quyền uy.",
      "Tất cả các đáp án đều đúng."
    ],
    "a": "D",
    "e": "Ngành Luật Nhà nước (Luật Hiến pháp) sử dụng kết hợp các phương pháp điều chỉnh: xác lập nguyên tắc/định nghĩa, bắt buộc và quyền uy.",
    "src": "PL1-EPU Câu 83"
  },
  {
    "n": 467,
    "q": "Nguồn của ngành luật nhà nước (ngành luật hiến pháp):",
    "o": [
      "Hiến pháp là nguồn duy nhất của ngành luật nhà nước.",
      "Ngoài Hiến pháp thì các đạo luật về tổ chức bộ máy nhà nước cũng là nguồn của ngành luật nhà nước.",
      "Ngoài Hiến pháp và các đạo luật về tổ chức bộ máy nhà nước thì các nghị quyết của ĐCS cũng là nguồn của ngành luật nhà nước.",
      "Tất cả các đáp án đều sai."
    ],
    "a": "B",
    "e": "Nguồn của ngành Luật Nhà nước là các VBQPPL chứa quy phạm luật hiến pháp như Hiến pháp và các đạo luật về tổ chức bộ máy nhà nước (Nghị quyết của Đảng là văn kiện chính trị, không phải nguồn pháp luật).",
    "src": "PL1-EPU Câu 84"
  },
  {
    "n": 468,
    "q": "Theo Hiến pháp Việt Nam 2013, Thủ tướng Chính phủ Nước CHXHCN Việt Nam:",
    "o": [
      "Do nhân dân bầu.",
      "Do Quốc hội bầu theo sự giới thiệu của Chủ tịch nước.",
      "Do Chủ tịch nước giới thiệu.",
      "Do Chính phủ bầu."
    ],
    "a": "B",
    "e": "Theo Hiến pháp 2013, Thủ tướng Chính phủ do Quốc hội bầu theo sự giới thiệu của Chủ tịch nước.",
    "src": "PL1-EPU Câu 85"
  },
  {
    "n": 469,
    "q": "Cơ quan nào sau đây không phải là cơ quan hành chính Nhà nước:",
    "o": [
      "Bộ Khoa học công nghệ.",
      "Bộ Nội vụ.",
      "Bộ Tài nguyên môi trường.",
      "Tòa án nhân dân tối cao."
    ],
    "a": "D",
    "e": "Tòa án nhân dân tối cao là cơ quan xét xử cao nhất (cơ quan tư pháp), không phải cơ quan hành chính nhà nước.",
    "src": "PL1-EPU Câu 86"
  },
  {
    "n": 470,
    "q": "Cơ quan nào sau đây không phải là cơ quan hành chính Nhà nước:",
    "o": [
      "Bộ Công thương.",
      "Bộ Nông nghiệp và phát triển nông thôn.",
      "Bộ Công an.",
      "Viện kiểm sát nhân dân tối cao."
    ],
    "a": "D",
    "e": "Viện kiểm sát nhân dân tối cao thực hành quyền công tố và kiểm sát hoạt động tư pháp, không phải cơ quan hành chính nhà nước.",
    "src": "PL1-EPU Câu 87"
  },
  {
    "n": 471,
    "q": "Theo quy định của Hiến pháp Việt Nam 2013, cơ quan duy nhất có quyền lập hiến và lập pháp là cơ quan nào:",
    "o": [
      "Chủ tịch nước.",
      "Quốc hội.",
      "Chính phủ.",
      "Tòa án nhân dân và Viện kiểm sát nhân dân."
    ],
    "a": "B",
    "e": "Theo Điều 69 Hiến pháp 2013, Quốc hội là cơ quan duy nhất có quyền lập hiến và lập pháp.",
    "src": "PL1-EPU Câu 88"
  },
  {
    "n": 472,
    "q": "Cơ quan nào sau đây có chức năng quản lý hành chính:",
    "o": [
      "Các Bộ.",
      "Chính phủ.",
      "UBND các cấp.",
      "Tất cả các đáp án đều đúng."
    ],
    "a": "D",
    "e": "Chính phủ, các Bộ/cơ quan ngang Bộ và UBND các cấp đều thuộc hệ thống cơ quan hành chính nhà nước, có chức năng quản lý hành chính nhà nước.",
    "src": "PL1-EPU Câu 89"
  },
  {
    "n": 473,
    "q": "Cơ quan thực hiện chức năng thực hành quyền công tố và kiểm sát các hoạt động tư pháp là:",
    "o": [
      "Quốc hội.",
      "Chính phủ.",
      "Tòa án nhân dân.",
      "Viện kiểm sát nhân dân."
    ],
    "a": "D",
    "e": "Theo Điều 107 Hiến pháp 2013, Viện kiểm sát nhân dân là cơ quan thực hành quyền công tố và kiểm sát hoạt động tư pháp.",
    "src": "PL1-EPU Câu 90"
  },
  {
    "n": 474,
    "q": "Chế định “Văn hóa, giáo dục, khoa học, công nghệ” thuộc ngành luật nào:",
    "o": [
      "Luật hành chính.",
      "Luật dân sự.",
      "Luật quốc tế.",
      "Luật nhà nước (Luật hiến pháp)."
    ],
    "a": "D",
    "e": "Chế định cơ bản về 'Văn hóa, giáo dục, khoa học, công nghệ' được quy định tại Chương III Hiến pháp 2013, thuộc ngành Luật Nhà nước (Luật Hiến pháp).",
    "src": "PL1-EPU Câu 91"
  },
  {
    "n": 475,
    "q": "Theo quy định của Hiến pháp Việt Nam 2013:",
    "o": [
      "Quốc hội là cơ quan quyền lực nhà nước cao nhất, đại diện cho quyền lợi của nhân dân Thủ đô Hà Nội.",
      "Quốc hội là cơ quan quyền lực nhà nước cao nhất, đại diện cho quyền lợi của nhân dân cả nước.",
      "Quốc hội là cơ quan quyền lực nhà nước cao nhất, đại diện cho quyền lợi của nhân dân địa phương nơi đại biểu được bầu ra.",
      "Tất cả các đáp án đều đúng."
    ],
    "a": "B",
    "e": "Theo Điều 69 Hiến pháp 2013, Quốc hội là cơ quan đại biểu cao nhất của Nhân dân, cơ quan quyền lực nhà nước cao nhất, đại diện cho ý chí và quyền lợi của Nhân dân cả nước.",
    "src": "PL1-EPU Câu 92"
  },
  {
    "n": 476,
    "q": "Theo quy định của Hiến pháp Việt Nam 2013 và Luật tổ chức Tòa án thì Tòa án nhân dân có mấy cấp?",
    "o": [
      "2 cấp.",
      "3 cấp.",
      "4 cấp.",
      "5 cấp."
    ],
    "a": "B",
    "e": "Theo đáp án gốc ngân hàng đề EPU và mô hình Luật Tổ chức Tòa án nhân dân sửa đổi hiện hành (tinh gọn còn 3 cấp: TAND tối cao, TAND cấp tỉnh, TAND khu vực; bỏ cấp cao và cấp huyện), đáp án là 3 cấp.",
    "src": "PL1-EPU Câu 93"
  },
  {
    "n": 477,
    "q": "Theo Hiến pháp Việt Nam 2013, Chủ tịch nước Nước CHXHCN Việt Nam:",
    "o": [
      "Do nhân dân bầu ra.",
      "Do Quốc hội bầu ra.",
      "Do nhân dân bầu và Quốc hội phê chuẩn.",
      "Do Chính phủ bầu ra."
    ],
    "a": "B",
    "e": "Theo Điều 87 Hiến pháp 2013, Chủ tịch nước do Quốc hội bầu trong số các đại biểu Quốc hội.",
    "src": "PL1-EPU Câu 94"
  },
  {
    "n": 478,
    "q": "Nếu không có kỳ họp bất thường, theo quy định của Hiến pháp Việt Nam 2013, mỗi năm Quốc hội Việt Nam có mấy kỳ họp:",
    "o": [
      "1 kỳ.",
      "2 kỳ.",
      "3 kỳ.",
      "Không có quy định phải triệu tập mấy kỳ họp."
    ],
    "a": "B",
    "e": "Theo Khoản 2 Điều 83 Hiến pháp 2013, Quốc hội họp thường lệ mỗi năm 2 kỳ (trừ trường hợp họp bất thường).",
    "src": "PL1-EPU Câu 95"
  },
  {
    "n": 479,
    "q": "Cơ quan nào sau đây có chức năng truy tố ai đó ra trước pháp luật:",
    "o": [
      "Cơ quan Viện kiểm sát.",
      "Cơ quan cảnh sát nhân dân.",
      "Cơ quan công an nhân dân.",
      "Tòa án nhân dân các cấp."
    ],
    "a": "A",
    "e": "Viện kiểm sát nhân dân thực hành quyền công tố, có thẩm quyền quyết định việc truy tố bị can ra trước Tòa án để xét xử.",
    "src": "PL1-EPU Câu 96"
  },
  {
    "n": 480,
    "q": "Theo quy định pháp luật về bầu cử của Việt Nam, muốn tham gia ứng cử, ngoài các điều kiện khác, về độ tuổi được quy định:",
    "o": [
      "Từ đủ 18 tuổi.",
      "Từ đủ 21 tuổi.",
      "Không quy định độ tuổi chung mà quy định theo các dân tộc khác nhau.",
      "Không quy định về độ tuổi cụ thể mà quy định theo giới tính."
    ],
    "a": "B",
    "e": "Theo Điều 27 Hiến pháp 2013, công dân đủ 18 tuổi trở lên có quyền bầu cử và đủ 21 tuổi trở lên có quyền ứng cử vào Quốc hội, Hội đồng nhân dân.",
    "src": "PL1-EPU Câu 97"
  },
  {
    "n": 481,
    "q": "Cơ quan nào sau đây có chức năng quản lý hành chính:",
    "o": [
      "Tòa án nhân dân và viện kiểm sát nhân dân.",
      "Chính phủ.",
      "Hội đồng nhân dân các cấp.",
      "Trường Đại học Điện lực."
    ],
    "a": "B",
    "e": "Chính phủ là cơ quan hành chính nhà nước cao nhất, thực hiện quyền hành pháp và chức năng quản lý hành chính nhà nước.",
    "src": "PL1-EPU Câu 98"
  },
  {
    "n": 482,
    "q": "Theo quy định của Hiến pháp Việt Nam 2013, Hội đồng nhân dân là cơ quan quyền lực nhà nước ở địa phương:",
    "o": [
      "Đại diện cho quyền lợi nhân dân địa phương nơi được bầu ra.",
      "Đại diện cho quyền lợi của nhân dân cả nước.",
      "Đại diện cho quyền lợi của nhân dân cả nước và đại diện cho quyền lợi của nhân dân địa phương nơi được bầu ra.",
      "Đại diện cho UBND địa phương."
    ],
    "a": "A",
    "e": "Theo Điều 113 Hiến pháp 2013, Hội đồng nhân dân là cơ quan quyền lực nhà nước ở địa phương, đại diện cho ý chí, nguyện vọng và quyền làm chủ của Nhân dân địa phương.",
    "src": "PL1-EPU Câu 99"
  },
  {
    "n": 483,
    "q": "Khái niệm “Hành pháp” tương đương với khái niệm nào:",
    "o": [
      "Hành chính.",
      "Lập pháp.",
      "Tư pháp.",
      "Kiểm sát."
    ],
    "a": "A",
    "e": "Quyền hành pháp gắn liền với hệ thống cơ quan hành chính nhà nước, tương đương với hoạt động hành chính nhà nước.",
    "src": "PL1-EPU Câu 100"
  },
  {
    "n": 484,
    "q": "Khái niệm “Hành pháp” tương đương với khái niệm nào:",
    "o": [
      "Lập pháp.",
      "Tư pháp.",
      "Quản lý nhà nước.",
      "Kiểm sát."
    ],
    "a": "C",
    "e": "Trong ba nhánh quyền lực (lập pháp, hành pháp, tư pháp), khái niệm 'Hành pháp' tương ứng với hoạt động quản lý nhà nước (quản lý hành chính nhà nước).",
    "src": "PL1-EPU Câu 101"
  },
  {
    "n": 485,
    "q": "Chủ thể thực hiện hoạt động quản lý nhà nước:",
    "o": [
      "Cơ quan hành chính Nhà nước.",
      "Cơ quan Nhà nước.",
      "Tòa án nhân dân tối cao.",
      "Viện kiểm sát nhân dân tối cao."
    ],
    "a": "A",
    "e": "Chủ thể chuyên trách, chủ yếu thực hiện hoạt động quản lý nhà nước (chấp hành và điều hành) là hệ thống Cơ quan hành chính Nhà nước.",
    "src": "PL1-EPU Câu 102"
  },
  {
    "n": 486,
    "q": "Phương pháp quyền uy – phục tùng là phương pháp điều chỉnh của ngành luật nào:",
    "o": [
      "Ngành luật hình sự.",
      "Ngành luật dân sự.",
      "Ngành luật hôn nhân – gia đình.",
      "Ngành luật Nhà nước."
    ],
    "a": "A",
    "e": "Trong 4 phương án, Luật Hình sự sử dụng phương pháp quyền uy – phục tùng tuyệt đối (Nhà nước buộc người phạm tội chịu trách nhiệm hình sự); Dân sự và Hôn nhân – gia đình dùng bình đẳng, thỏa thuận.",
    "src": "PL1-EPU Câu 103"
  },
  {
    "n": 487,
    "q": "Khái niệm “Hành pháp” tương đương với khái niệm nào:",
    "o": [
      "Lập pháp.",
      "Chấp hành và điều hành.",
      "Tư pháp.",
      "Kiểm sát."
    ],
    "a": "B",
    "e": "Hoạt động hành pháp về bản chất là hoạt động chấp hành pháp luật và điều hành các lĩnh vực của đời sống xã hội (chấp hành và điều hành).",
    "src": "PL1-EPU Câu 104"
  },
  {
    "n": 488,
    "q": "Đối tượng điều chỉnh của ngành luật nhà nước (ngành luật hiến pháp), là những QHXH:",
    "o": [
      "Liên quan đến nguồn gốc của quyền lực nhà nước, bản chất của nhà nước.",
      "Liên quan đến nguyên tắc tổ chức và hoạt động của các cơ quan, các tổ chức, các cá nhân thực hiện quyền lực nhà nước.",
      "Liên quan đến việc xác định mối quan hệ giữa nhà nước và công dân.",
      "Tất cả các đáp án đều đúng."
    ],
    "a": "D",
    "e": "Đối tượng điều chỉnh của Luật Nhà nước (Luật Hiến pháp) bao gồm cả 3 nhóm quan hệ xã hội cơ bản về nguồn gốc quyền lực nhà nước, tổ chức bộ máy nhà nước và mối quan hệ giữa Nhà nước với công dân.",
    "src": "PL1-EPU Câu 105"
  },
  {
    "n": 489,
    "q": "Độ tuổi mà cá nhân có thể phải chịu trách nhiệm hành chính là:",
    "o": [
      "Từ đủ 14 tuổi.",
      "Từ đủ 16 tuổi.",
      "Từ đủ 18 tuổi.",
      "Từ đủ 21 tuổi."
    ],
    "a": "A",
    "e": "Theo Điều 5 Luật Xử lý vi phạm hành chính 2012, người từ đủ 14 tuổi trở lên bắt đầu phải chịu trách nhiệm hành chính (từ đủ 14 đến dưới 16 tuổi chịu trách nhiệm về VPHC do cố ý; từ đủ 16 tuổi chịu trách nhiệm về mọi VPHC).",
    "src": "PL1-EPU Câu 106"
  },
  {
    "n": 490,
    "q": "Đối tượng điều chỉnh của ngành luật hành chính:",
    "o": [
      "Những Quan hệ xã hội mang tính chất chấp hành và điều hành phát sinh trong hoạt động của các cơ quan quản lý nhà nước.",
      "Những Quan hệ xã hội mang tính chất chấp hành và điều hành phát sinh trong hoạt động xây dựng, tổ chức công tác nội bộ của các cơ quan Nhà nước khác.",
      "Những Quan hệ xã hội mang tính chất chấp hành và điều hành phát sinh trong hoạt động của các cơ quan Nhà nước khác hoặc các Tổ chức xã hội khi được nhà nước trao quyền thực hiện chức năng quản lý nhà nước.",
      "Tất cả các đáp án đều đúng."
    ],
    "a": "D",
    "e": "Đối tượng điều chỉnh của Luật Hành chính gồm cả 3 nhóm quan hệ xã hội mang tính chất chấp hành và điều hành nêu ở A, B và C.",
    "src": "PL1-EPU Câu 107"
  },
  {
    "n": 491,
    "q": "Phương pháp điều chỉnh của ngành luật hành chính:",
    "o": [
      "Phương pháp mệnh lệnh đơn phương.",
      "Phương pháp quyền uy – phục tùng.",
      "Phương pháp bình đẳng, thỏa thuận.",
      "Định nghĩa, bắt buộc, quyền uy."
    ],
    "a": "A",
    "e": "Trong giáo trình Pháp luật đại cương, phương pháp điều chỉnh đặc trưng của Luật Hành chính được xác định là phương pháp mệnh lệnh đơn phương (mệnh lệnh – phục tùng).",
    "src": "PL1-EPU Câu 108"
  },
  {
    "n": 492,
    "q": "Chủ thể của ngành luật hành chính:",
    "o": [
      "Mọi CQNN, những người có chức vụ cũng như mọi cán bộ, công chức, viên chức.",
      "Các tổ chức xã hội, cơ quan xã hội.",
      "Công dân, người nước ngoài và người không quốc tịch cư trú làm ăn sinh sống lâu dài trên lãnh thổ Việt Nam.",
      "Tất cả các đáp án đều đúng."
    ],
    "a": "D",
    "e": "Chủ thể của Luật Hành chính rất đa dạng: cơ quan nhà nước, cán bộ công chức viên chức, tổ chức xã hội, công dân Việt Nam, người nước ngoài, người không quốc tịch tại Việt Nam.",
    "src": "PL1-EPU Câu 109"
  },
  {
    "n": 493,
    "q": "Hành vi “gây rối trật tự công cộng” là:",
    "o": [
      "Hành vi vi phạm hành chính.",
      "Hành vi vi phạm dân sự.",
      "Hành vi vi phạm luật lao động.",
      "Hành vi vi phạm kỷ luật."
    ],
    "a": "A",
    "e": "Hành vi gây rối trật tự công cộng (khi chưa đến mức truy cứu trách nhiệm hình sự) xâm phạm quy tắc quản lý nhà nước về an ninh trật tự, là hành vi vi phạm hành chính.",
    "src": "PL1-EPU Câu 110"
  },
  {
    "n": 494,
    "q": "Khẳng định nào sau đây là đúng:",
    "o": [
      "Chủ thể của pháp luật hành chính là các cơ quan, nhân viên nhà nước, công dân và các chủ thể khác.",
      "Chủ thể của pháp luật hành chính chỉ là các cơ quan, nhân viên nhà nước.",
      "Chủ thể của pháp luật hành chính là các cơ quan, nhân viên nhà nước, công dân và người nước ngoài.",
      "Tất cả các đáp án đều sai."
    ],
    "a": "A",
    "e": "Chủ thể của pháp luật hành chính bao gồm các cơ quan nhà nước, cán bộ/nhân viên nhà nước, công dân và các chủ thể khác (tổ chức xã hội, người nước ngoài, người không quốc tịch...).",
    "src": "PL1-EPU Câu 111"
  },
  {
    "n": 495,
    "q": "Cơ quan nào có quyền xét xử tội phạm và tuyên bản án hình sự:",
    "o": [
      "Tòa kinh tế.",
      "Tòa hành chính.",
      "Tòa dân sự.",
      "Tòa hình sự."
    ],
    "a": "D",
    "e": "Tòa hình sự thuộc Tòa án nhân dân là cơ quan chuyên trách xét xử các vụ án hình sự (tội phạm) và tuyên bản án hình sự.",
    "src": "PL1-EPU Câu 112"
  },
  {
    "n": 496,
    "q": "Tòa án nào có quyền xét xử tội phạm và tuyên bản án hình sự:",
    "o": [
      "Tòa kinh tế.",
      "Tòa hình sự.",
      "Tòa hành chính.",
      "Tòa dân sự, tòa hành chính."
    ],
    "a": "B",
    "e": "Tòa hình sự có thẩm quyền xét xử các vụ án hình sự và tuyên bản án hình sự đối với người/pháp nhân thương mại phạm tội.",
    "src": "PL1-EPU Câu 113"
  },
  {
    "n": 497,
    "q": "Tùy theo mức độ phạm tội, tội phạm hình sự được chia thành các loại:",
    "o": [
      "Tội phạm nghiêm trọng; tội phạm rất nghiêm trọng.",
      "Tội phạm ít nghiêm trọng; tội phạm nghiêm trọng; tội phạm rất nghiêm trọng.",
      "Tội phạm nghiêm trọng; tội phạm rất nghiêm trọng; tội phạm đặc biệt nghiêm trọng.",
      "Tội phạm ít nghiêm trọng; tội phạm nghiêm trọng; tội phạm rất nghiêm trọng; tội phạm đặc biệt nghiêm trọng."
    ],
    "a": "D",
    "e": "Theo Điều 9 Bộ luật Hình sự 2015, tội phạm được phân thành 4 loại: tội phạm ít nghiêm trọng, tội phạm nghiêm trọng, tội phạm rất nghiêm trọng và tội phạm đặc biệt nghiêm trọng.",
    "src": "PL1-EPU Câu 114"
  },
  {
    "n": 498,
    "q": "Chế định “Hình phạt” thuộc ngành luật nào:",
    "o": [
      "Ngành luật lao động.",
      "Ngành luật hành chính.",
      "Ngành luật hình sự.",
      "Ngành luật dân sự."
    ],
    "a": "C",
    "e": "Chế định 'Hình phạt' là chế định cốt lõi thuộc ngành Luật Hình sự (chỉ áp dụng đối với tội phạm).",
    "src": "PL1-EPU Câu 115"
  },
  {
    "n": 499,
    "q": "Theo quy định của Bộ luật hình sự Việt Nam 2015, độ tuổi nhỏ nhất phải chịu trách nhiệm hình sự là:",
    "o": [
      "Từ đủ 6 tuổi.",
      "Từ đủ 14 tuổi.",
      "Từ đủ 16 tuổi.",
      "Từ đủ 18 tuổi."
    ],
    "a": "B",
    "e": "Theo Khoản 2 Điều 12 Bộ luật Hình sự 2015, độ tuổi nhỏ nhất phải chịu trách nhiệm hình sự là từ đủ 14 tuổi (đối với một số tội rất nghiêm trọng hoặc đặc biệt nghiêm trọng luật định).",
    "src": "PL1-EPU Câu 116"
  },
  {
    "n": 500,
    "q": "Chế định “Tội phạm” thuộc ngành luật nào:",
    "o": [
      "Ngành luật hình sự.",
      "Ngành luật tố tụng hình sự.",
      "Ngành luật dân sự.",
      "Ngành luật tố tụng dân sự."
    ],
    "a": "A",
    "e": "Chế định 'Tội phạm' thuộc ngành Luật Hình sự (Luật Tố tụng hình sự quy định về trình tự, thủ tục khởi tố, điều tra, truy tố, xét xử).",
    "src": "PL1-EPU Câu 117"
  },
  {
    "n": 501,
    "q": "Đối tượng điều chỉnh của ngành luật hình sự:",
    "o": [
      "Những Quan hệ xã hội phát sinh giữa nhà nước và chủ thể phạm tội khi chủ thể này thực hiện một hành vi mà nhà nước quy định là tội phạm.",
      "Những Quan hệ xã hội phát sinh giữa nhà nước với tất cả các cá nhân công dân, người nước ngoài, người không quốc tịch.",
      "Những Quan hệ xã hội phát sinh giữa nhà nước với tất cả các cơ quan, tổ chức, cá nhân công dân, người nước ngoài, người không quốc tịch.",
      "Tất cả các đáp án đều đúng."
    ],
    "a": "A",
    "e": "Đối tượng điều chỉnh của Luật Hình sự là quan hệ xã hội phát sinh giữa Nhà nước và người/pháp nhân thương mại phạm tội khi chủ thể này thực hiện hành vi được BLHS quy định là tội phạm.",
    "src": "PL1-EPU Câu 118"
  },
  {
    "n": 502,
    "q": "Phương pháp điều chỉnh của luật hình sự:",
    "o": [
      "Phương pháp bình đẳng thỏa thuận.",
      "Phương pháp quyền uy – phục tùng.",
      "Kết hợp phương pháp quyền uy và phương pháp bình đẳng thỏa thuận.",
      "Tất cả các đáp án đều sai."
    ],
    "a": "B",
    "e": "Luật Hình sự sử dụng phương pháp điều chỉnh quyền uy – phục tùng (quyền lực tối cao của Nhà nước đối với chủ thể phạm tội, không có thỏa thuận).",
    "src": "PL1-EPU Câu 119"
  },
  {
    "n": 503,
    "q": "Khẳng định nào sau đây là đúng:",
    "o": [
      "Trách nhiệm hình sự chỉ áp dụng đối với cá nhân thực hiện hành vi phạm tội.",
      "Trách nhiệm hình sự chỉ áp dụng đối với pháp nhân thương mại thực hiện hành vi phạm tội.",
      "Trách nhiệm hình sự vừa áp dụng đối với cá nhân, vừa áp dụng đối với pháp nhân thương mại có hành vi phạm tội.",
      "Tất cả các đáp án đều sai."
    ],
    "a": "C",
    "e": "Theo Điều 2 Bộ luật Hình sự 2015, trách nhiệm hình sự vừa áp dụng đối với cá nhân phạm tội, vừa áp dụng đối với pháp nhân thương mại phạm tội.",
    "src": "PL1-EPU Câu 120"
  },
  {
    "n": 504,
    "q": "Những dấu hiệu cơ bản của tội phạm:",
    "o": [
      "Tính nguy hiểm cho xã hội; Tính phải chịu hình phạt.",
      "Tính có lỗi của tội phạm; Tính trái pháp luật hình sự.",
      "Tính nguy hiểm cho xã hội, Tính trái pháp luật hình sự.",
      "Tính nguy hiểm cho xã hội; Tính phải chịu hình phạt, Tính có lỗi của tội phạm; Tính trái pháp luật hình sự."
    ],
    "a": "D",
    "e": "Theo Điều 8 BLHS 2015 và lý luận Luật Hình sự, tội phạm có 4 dấu hiệu cơ bản: tính nguy hiểm đáng kể cho xã hội, tính có lỗi, tính trái pháp luật hình sự và tính phải chịu hình phạt.",
    "src": "PL1-EPU Câu 121"
  },
  {
    "n": 505,
    "q": "Tội phạm hình sự được chia thành:",
    "o": [
      "3 loại.",
      "4 loại.",
      "5 loại.",
      "6 loại."
    ],
    "a": "B",
    "e": "Theo Điều 9 Bộ luật Hình sự 2015, tội phạm hình sự được chia thành 4 loại.",
    "src": "PL1-EPU Câu 122"
  },
  {
    "n": 506,
    "q": "Số lượng các hình phạt trong trách nhiệm hình sự:",
    "o": [
      "Có 10 hình phạt chính và 10 hình phạt bổ sung.",
      "Có 9 hình phạt chính và 9 hình phạt bổ sung.",
      "Có 8 hình phạt chính và 8 hình phạt bổ sung.",
      "Có 7 hình phạt chính và 7 hình phạt bổ sung."
    ],
    "a": "D",
    "e": "Theo Điều 32 Bộ luật Hình sự 2015, hệ thống hình phạt đối với người phạm tội gồm 7 hình phạt chính và 7 hình phạt bổ sung.",
    "src": "PL1-EPU Câu 123"
  },
  {
    "n": 507,
    "q": "Trong các hình phạt của trách nhiệm hình sự:",
    "o": [
      "Phạt tiền là hình phạt chính.",
      "Phạt tiền là hình phạt bổ sung.",
      "Phạt tiền vừa là hình thức xử phạt chính vừa là hình thức xử phạt bổ sung.",
      "Tất cả các đáp án đều sai."
    ],
    "a": "C",
    "e": "Theo Điều 32 BLHS 2015, Phạt tiền vừa là hình phạt chính, vừa có thể được áp dụng là hình phạt bổ sung (khi không áp dụng là hình phạt chính).",
    "src": "PL1-EPU Câu 124"
  },
  {
    "n": 508,
    "q": "Trong các hình phạt của trách nhiệm hình sự:",
    "o": [
      "Trục xuất là hình phạt chính",
      "Trục xuất là hình phạt bổ sung",
      "Trục xuất vừa là hình thức xử phạt chính vừa là hình thức xử phạt bổ sung",
      "Tất cả các đáp án đều sai"
    ],
    "a": "C",
    "e": "Theo Điều 32 BLHS 2015, Trục xuất vừa là hình phạt chính, vừa có thể được áp dụng là hình phạt bổ sung (khi không áp dụng là hình phạt chính).",
    "src": "PL1-EPU Câu 125"
  },
  {
    "n": 509,
    "q": "Hình phạt bổ sung trong Bộ Luật hình sự là:",
    "o": [
      "Cải tạo không giam giữ.",
      "Cảnh cáo.",
      "Tù có thời hạn.",
      "Tịch thu tài sản."
    ],
    "a": "D",
    "e": "Theo Khoản 2 Điều 32 BLHS 2015, Tịch thu tài sản là hình phạt bổ sung; còn Cảnh cáo, Cải tạo không giam giữ và Tù có thời hạn là hình phạt chính.",
    "src": "PL1-EPU Câu 126"
  },
  {
    "n": 510,
    "q": "Nguyên tắc áp dụng hình phạt chính và hình phạt bổ sung trong pháp luật hình sự là:",
    "o": [
      "Có thể áp dụng một lúc nhiều hình phạt chính và nhiều hình phạt bổ sung.",
      "Chỉ có thể áp dụng một lúc được nhiều hình phạt chính, và chỉ áp dụng được một hình phạt bổ sung.",
      "Chỉ có thể áp dụng được một hình phạt chính và một hình phạt bổ sung.",
      "Chỉ có thể áp dụng được một hình phạt chính và áp dụng được nhiều hình phạt bổ sung."
    ],
    "a": "D",
    "e": "Theo Khoản 3 Điều 32 BLHS 2015: Đối với mỗi tội phạm, người phạm tội chỉ bị áp dụng một hình phạt chính và có thể bị áp dụng một hoặc một số (nhiều) hình phạt bổ sung.",
    "src": "PL1-EPU Câu 127"
  },
  {
    "n": 511,
    "q": "Chế định “Xóa án tích” thuộc ngành luật nào:",
    "o": [
      "Ngành luật đất đai.",
      "Ngành luật quốc tế.",
      "Ngành luật lao động.",
      "Ngành luật hình sự."
    ],
    "a": "D",
    "e": "Chế định 'Xóa án tích' gắn liền với trách nhiệm hình sự của người bị kết án, thuộc ngành Luật Hình sự.",
    "src": "PL1-EPU Câu 128"
  },
  {
    "n": 512,
    "q": "Khẳng định nào sau đây là đúng:",
    "o": [
      "Chỉ có ngành luật hình sự mới quy định tội phạm và hình phạt.",
      "Chỉ có ngành luật dân sự mới quy định tội phạm và hình phạt.",
      "Cả ngành luật hình sự và ngành luật dân sự đều quy định tội phạm và hình phạt.",
      "Tất cả các đáp án đều sai."
    ],
    "a": "A",
    "e": "Trong hệ thống pháp luật Việt Nam, chỉ duy nhất ngành Luật Hình sự (cụ thể là Bộ luật Hình sự) mới quy định về tội phạm và hình phạt.",
    "src": "PL1-EPU Câu 129"
  },
  {
    "n": 513,
    "q": "Tội phạm hình sự được chia thành:",
    "o": [
      "Tội phạm nghiêm trọng và tội phạm đặc biệt nghiêm trọng.",
      "Tội phạm ít nghiêm trọng và tội phạm nghiêm trọng.",
      "Tội phạm ít nghiêm trọng, tội phạm nghiêm trọng và tội phạm rất nghiêm trọng.",
      "Tội phạm ít nghiêm trọng, tội phạm nghiêm trọng, tội phạm rất nghiêm trọng và tội phạm đặc biệt nghiêm trọng."
    ],
    "a": "D",
    "e": "Theo Điều 9 BLHS 2015, tội phạm chia thành 4 loại: ít nghiêm trọng, nghiêm trọng, rất nghiêm trọng và đặc biệt nghiêm trọng.",
    "src": "PL1-EPU Câu 131"
  },
  {
    "n": 514,
    "q": "Khung hình phạt tương ứng với các mức độ tội phạm:",
    "o": [
      "Tội phạm ít nghiêm trọng có khung hình phạt nhỏ hơn hoặc bằng 3 năm.",
      "Tội phạm nghiêm trọng có khung hình phạt nhỏ hơn hoặc bằng 3 năm.",
      "Tội phạm rất nghiêm trọng có khung hình phạt nhỏ hơn hoặc bằng 3 năm.",
      "Tội phạm đặc biệt nghiêm trọng có khung hình phạt nhỏ hơn hoặc bằng 3 năm."
    ],
    "a": "A",
    "e": "Theo Điểm a Khoản 1 Điều 9 BLHS 2015, tội phạm ít nghiêm trọng có mức cao nhất của khung hình phạt đến 03 năm tù (hoặc phạt tiền, phạt cải tạo không giam giữ).",
    "src": "PL1-EPU Câu 132"
  },
  {
    "n": 515,
    "q": "Khung hình phạt tương ứng với các mức độ tội phạm:",
    "o": [
      "Tội phạm ít nghiêm trọng có khung hình phạt nhỏ hơn hoặc bằng 7 năm.",
      "Tội phạm nghiêm trọng có khung hình phạt nhỏ hơn hoặc bằng 7 năm.",
      "Tội phạm rất nghiêm trọng có khung hình phạt nhỏ hơn hoặc bằng 7 năm.",
      "Tội phạm đặc biệt nghiêm trọng có khung hình phạt nhỏ hơn hoặc bằng 7 năm."
    ],
    "a": "B",
    "e": "Theo Điểm b Khoản 1 Điều 9 BLHS 2015, tội phạm nghiêm trọng có mức cao nhất của khung hình phạt từ trên 03 năm tù đến 07 năm tù.",
    "src": "PL1-EPU Câu 133"
  },
  {
    "n": 516,
    "q": "Khung hình phạt tương ứng với các mức độ tội phạm:",
    "o": [
      "Tội phạm ít nghiêm trọng có khung hình phạt nhỏ hơn hoặc bằng 15 năm.",
      "Tội phạm nghiêm trọng có khung hình phạt nhỏ hơn hoặc bằng 15 năm.",
      "Tội phạm rất nghiêm trọng có khung hình phạt nhỏ hơn hoặc bằng 15 năm.",
      "Tội phạm đặc biệt nghiêm trọng có khung hình phạt nhỏ hơn hoặc bằng 15 năm."
    ],
    "a": "C",
    "e": "Theo Điểm c Khoản 1 Điều 9 BLHS 2015, tội phạm rất nghiêm trọng có mức cao nhất của khung hình phạt từ trên 07 năm tù đến 15 năm tù.",
    "src": "PL1-EPU Câu 134"
  },
  {
    "n": 517,
    "q": "Khung hình phạt tương ứng với các mức độ tội phạm:",
    "o": [
      "Tội phạm ít nghiêm trọng có khung hình phạt trên 15 năm tù, chung thân hoặc tử hình.",
      "Tội phạm nghiêm trọng có khung hình phạt trên 15 năm tù, chung thân hoặc tử hình.",
      "Tội phạm rất nghiêm trọng có khung hình phạt trên 15 năm tù, chung thân hoặc tử hình.",
      "Tội phạm đặc biệt nghiêm trọng có khung hình phạt trên 15 năm tù, chung thân hoặc tử hình."
    ],
    "a": "D",
    "e": "Theo Điểm d Khoản 1 Điều 9 BLHS 2015, tội phạm đặc biệt nghiêm trọng có mức cao nhất của khung hình phạt từ trên 15 năm tù đến 20 năm tù, tù chung thân hoặc tử hình.",
    "src": "PL1-EPU Câu 135"
  },
  {
    "n": 518,
    "q": "Độ tuổi chịu trách nhiệm hình sự là:",
    "o": [
      "Người từ đủ 12 tuổi phải chịu trách nhiệm hình sự về mọi tội phạm.",
      "Người từ đủ 14 tuổi phải chịu trách nhiệm hình sự về mọi tội phạm.",
      "Người từ đủ 16 tuổi phải chịu trách nhiệm hình sự về mọi tội phạm.",
      "Người từ đủ 18 tuổi phải chịu trách nhiệm hình sự về mọi tội phạm."
    ],
    "a": "C",
    "e": "Theo Khoản 1 Điều 12 BLHS 2015, người từ đủ 16 tuổi trở lên phải chịu trách nhiệm hình sự về mọi tội phạm (trừ những tội phạm mà BLHS có quy định khác).",
    "src": "PL1-EPU Câu 136"
  },
  {
    "n": 519,
    "q": "Trong trách nhiệm hình sự, xét về độ tuổi:",
    "o": [
      "Người từ đủ 12 tuổi đến dưới 14 tuổi chỉ phải chịu trách nhiệm hình sự về tội phạm rất nghiêm trọng do cố ý hoặc tội phạm đặc biệt nghiêm trọng.",
      "Người từ đủ 14 tuổi đến dưới 16 tuổi chỉ phải chịu trách nhiệm hình sự về tội phạm rất nghiêm trọng do cố ý hoặc tội phạm đặc biệt nghiêm trọng.",
      "Người từ đủ 16 tuổi đến dưới 18 tuổi chỉ phải chịu trách nhiệm hình sự về tội phạm rất nghiêm trọng do cố ý hoặc tội phạm đặc biệt nghiêm trọng.",
      "Tất cả các đáp án trên đều sai."
    ],
    "a": "B",
    "e": "Theo Khoản 2 Điều 12 BLHS 2015, người từ đủ 14 tuổi đến dưới 16 tuổi chỉ phải chịu TNHS về tội phạm rất nghiêm trọng hoặc tội phạm đặc biệt nghiêm trọng thuộc danh mục điều luật quy định.",
    "src": "PL1-EPU Câu 137"
  },
  {
    "n": 520,
    "q": "Khẳng định nào sau đây là đúng:",
    "o": [
      "Trách nhiệm hình sự là dạng trách nhiệm pháp lý nghiêm khắc nhất.",
      "Trách nhiệm hành chính là dạng trách nhiệm pháp lý nghiêm khắc nhất.",
      "Trách nhiệm dân sự là dạng trách nhiệm pháp lý nghiêm khắc nhất.",
      "Trách nhiệm kỷ luật và trách nhiệm vật chất là dạng trách nhiệm pháp lý nghiêm khắc nhất."
    ],
    "a": "A",
    "e": "Trách nhiệm hình sự là dạng trách nhiệm pháp lý nghiêm khắc nhất trong hệ thống pháp luật.",
    "src": "PL1-EPU Câu 138"
  },
  {
    "n": 521,
    "q": "Khẳng định nào sau đây là đúng:",
    "o": [
      "Mọi hành vi trái pháp luật hình sự được coi là tội phạm.",
      "Mọi tội phạm đều đã thực hiện hành vi trái pháp luật hình sự.",
      "Mọi hành vi gây thiệt hại cho xã hội và có lỗi đều bị coi là tội phạm.",
      "Mọi hành vi trái pháp luật hình sự được coi là vi phạm phá luật hình sự."
    ],
    "a": "B",
    "e": "Tính trái pháp luật hình sự là dấu hiệu bắt buộc của mọi tội phạm nên mọi tội phạm đều đã thực hiện hành vi trái pháp luật hình sự (chiều ngược lại chưa chắc đúng nếu thiếu lỗi hoặc chưa đủ tuổi chịu TNHS).",
    "src": "PL1-EPU Câu 139"
  },
  {
    "n": 522,
    "q": "Hình phạt tịch thu tài sản:",
    "o": [
      "Là hình phạt chính.",
      "Là hình phạt bổ sung.",
      "Vừa là hình phạt chính, vừa là hình phạt bổ sung.",
      "Tất cả các đáp án trên đều sai."
    ],
    "a": "B",
    "e": "Theo Điểm e Khoản 2 Điều 32 BLHS 2015, Tịch thu tài sản chỉ được quy định là hình phạt bổ sung.",
    "src": "PL1-EPU Câu 141"
  },
  {
    "n": 523,
    "q": "Khẳng định nào sau đây là đúng:",
    "o": [
      "Quốc hội có thẩm quyền quy định tội phạm và hình phạt trong Bộ luật hình sự.",
      "Tòa án nhân dân tối cao có thẩm quyền quy định tội phạm và hình phạt.",
      "Chính phủ có thẩm quyền quy định tội phạm và hình phạt.",
      "Tất cả các đáp án đều đúng."
    ],
    "a": "A",
    "e": "Theo Hiến pháp 2013 và BLHS 2015, chỉ Quốc hội mới có thẩm quyền ban hành Bộ luật Hình sự để quy định về tội phạm và hình phạt.",
    "src": "PL1-EPU Câu 142"
  },
  {
    "n": 524,
    "q": "Khẳng định nào sau đây là đúng:",
    "o": [
      "Chỉ có Tòa án có thẩm quyền mới được quyền áp dụng hình phạt đối với tội phạm.",
      "Ngoài Tòa án thì Chính phủ cũng có quyền áp dụng hình phạt đối với tội phạm.",
      "Ngoài Tòa án, Chính phủ thì Viện kiểm sát cũng có quyền áp dụng hình phạt đối với tội phạm.",
      "Ngoài tòa án, Chính phủ, Viện kiểm sát thì Quốc hội cũng có quyền áp dụng hình phạt đối với tội phạm."
    ],
    "a": "A",
    "e": "Theo Điều 31 Hiến pháp 2013 và BLHS 2015, chỉ Tòa án có thẩm quyền xét xử mới có quyền tuyên bản án và áp dụng hình phạt đối với tội phạm.",
    "src": "PL1-EPU Câu 143"
  },
  {
    "n": 525,
    "q": "Xét về độ tuổi, người có Năng lực hành vi dân sự chưa đầy đủ khi:",
    "o": [
      "Dưới 18 tuổi.",
      "Từ đủ 6 tuổi đến dưới 18 tuổi.",
      "Từ đủ 15 tuổi đến dưới 18 tuổi.",
      "Dưới 21 tuổi."
    ],
    "a": "B",
    "e": "Theo Điều 21 Bộ luật Dân sự 2015, người chưa thành niên từ đủ 06 tuổi đến chưa đủ 18 tuổi là người có năng lực hành vi dân sự chưa đầy đủ.",
    "src": "PL1-EPU Câu 144"
  },
  {
    "n": 526,
    "q": "Xét về độ tuổi, người không có Năng lực hành vi dân sự khi:",
    "o": [
      "Dưới 18 tuổi.",
      "Từ đủ 6 tuổi đến dưới 18 tuổi.",
      "Từ đủ 15 tuổi đến dưới 18 tuổi.",
      "Từ 0 tuổi đến dưới 6 tuổi."
    ],
    "a": "D",
    "e": "Theo Khoản 2 Điều 21 Bộ luật Dân sự 2015, người chưa đủ 06 tuổi (từ 0 đến dưới 6 tuổi) là người không có năng lực hành vi dân sự.",
    "src": "PL1-EPU Câu 145"
  },
  {
    "n": 527,
    "q": "Chế định “Giao dịch dân sự” thuộc ngành luật nào:",
    "o": [
      "Ngành luật kinh tế.",
      "Ngành luật hình sự.",
      "Ngành luật hành chính.",
      "Ngành luật dân sự."
    ],
    "a": "D",
    "e": "Chế định 'Giao dịch dân sự' (hợp đồng và hành vi pháp lý đơn phương) là chế định trung tâm thuộc ngành Luật Dân sự.",
    "src": "PL1-EPU Câu 146"
  },
  {
    "n": 528,
    "q": "Chế định “Tài sản và quyền sở hữu” thuộc ngành luật nào:",
    "o": [
      "Ngành luật kinh tế.",
      "Ngành luật hôn nhân và gia đình.",
      "Ngành luật lao động.",
      "Ngành luật dân sự."
    ],
    "a": "D",
    "e": "Chế định 'Tài sản và quyền sở hữu' thuộc ngành Luật Dân sự (quy định tại Phần thứ hai Bộ luật Dân sự 2015).",
    "src": "PL1-EPU Câu 147"
  },
  {
    "n": 529,
    "q": "Người nghiện ma túy hoặc các chất kích khác bị hạn chế Năng lực hành vi dân sự, khi:",
    "o": [
      "Bị công an hạn chế Năng lực hành vi dân sự.",
      "Bị tòa án tuyên bố hạn chế Năng lực hành vi dân sự.",
      "Bị viện kiểm sát hạn chế Năng lực hành vi dân sự.",
      "Tất cả các đáp án đều đúng."
    ],
    "a": "B",
    "e": "Theo Điều 24 BLDS 2015, một người nghiện ma túy, chất kích thích dẫn đến phá tán tài sản gia đình chỉ bị hạn chế NLHVDS khi có quyết định tuyên bố của Tòa án.",
    "src": "PL1-EPU Câu 148"
  },
  {
    "n": 530,
    "q": "Chế định “Thừa kế” thuộc ngành luật nào:",
    "o": [
      "Ngành luật hành chính.",
      "Ngành luật tố tụng hình sự.",
      "Ngành luật quốc tế.",
      "Ngành luật dân sự."
    ],
    "a": "D",
    "e": "Chế định 'Thừa kế' thuộc ngành Luật Dân sự (quy định tại Phần thứ tư Bộ luật Dân sự 2015).",
    "src": "PL1-EPU Câu 149"
  },
  {
    "n": 531,
    "q": "Tài sản theo ngành luật dân sự bao gồm:",
    "o": [
      "Vật; Tiền.",
      "Giấy tờ có giá; Các quyền tài sản.",
      "Vật; tiền, giấy tờ có giá; các quyền tài sản.",
      "Tất cả các đáp án đều sai."
    ],
    "a": "C",
    "e": "Theo Khoản 1 Điều 105 Bộ luật Dân sự 2015, tài sản bao gồm: vật, tiền, giấy tờ có giá và quyền tài sản.",
    "src": "PL1-EPU Câu 150"
  },
  {
    "n": 532,
    "q": "Trong các quan hệ dân sự:",
    "o": [
      "Các bên có sự bình đẳng về địa vị pháp lý.",
      "Các bên không có sự bình đẳng về địa vị pháp lý.",
      "Tùy từng trường hợp mà các bên có thể bình đẳng hoặc không bình đẳng về địa vị pháp lý.",
      "Tất cả các đáp án đều sai."
    ],
    "a": "A",
    "e": "Theo Điều 3 Bộ luật Dân sự 2015, trong các quan hệ dân sự, mọi cá nhân, pháp nhân đều bình đẳng, không được lấy bất kỳ lý do nào để phân biệt đối xử.",
    "src": "PL1-EPU Câu 151"
  },
  {
    "n": 533,
    "q": "Cá nhân trong ngành luật dân sự gồm:",
    "o": [
      "Người VN.",
      "Người nước ngoài.",
      "Người không quốc tịch.",
      "Tất cả các đáp án đều đúng."
    ],
    "a": "D",
    "e": "Chủ thể cá nhân trong Luật Dân sự Việt Nam bao gồm công dân Việt Nam, người nước ngoài và người không quốc tịch.",
    "src": "PL1-EPU Câu 152"
  },
  {
    "n": 534,
    "q": "Đối tượng điều chỉnh của ngành luật dân sự:",
    "o": [
      "Chỉ bao gồm các quan hệ tài sản.",
      "Chỉ bao gồm các quan hệ nhân thân.",
      "Các quan hệ tài sản và các quan hệ nhân thân.",
      "Tất cả các đáp án đều sai."
    ],
    "a": "C",
    "e": "Theo Điều 1 Bộ luật Dân sự 2015, đối tượng điều chỉnh của Luật Dân sự là các quan hệ nhân thân và quan hệ tài sản hình thành trên cơ sở bình đẳng, tự do ý chí, độc lập về tài sản.",
    "src": "PL1-EPU Câu 153"
  },
  {
    "n": 535,
    "q": "Xét về độ tuổi, người có Năng lực hành vi dân sự đầy đủ:",
    "o": [
      "Từ đủ 16 tuổi.",
      "Từ đủ 18 tuổi.",
      "Từ đủ 21 tuổi.",
      "Từ đủ 25 tuổi"
    ],
    "a": "B",
    "e": "Theo Điều 20 Bộ luật Dân sự 2015, người thành niên (từ đủ 18 tuổi trở lên) là người có năng lực hành vi dân sự đầy đủ (trừ trường hợp mất, hạn chế NLHVDS hoặc có khó khăn trong nhận thức).",
    "src": "PL1-EPU Câu 154"
  },
  {
    "n": 536,
    "q": "Người bị mất Năng lực hành vi dân sự là người do bị bệnh tâm thần hoặc mắc bệnh khác:",
    "o": [
      "Mà không thể nhận thức, làm chủ được hành vi của mình.",
      "Mà không thể nhận thức, làm chủ được hành vi của mình thì theo yêu cầu của người có quyền, lợi ích liên quan, Tòa án ra quyết định tuyên bố mất Năng lực hành vi dân sự kể cả khi chưa có kết luận của tổ chức giám định.",
      "Mà không thể nhận thức, làm chủ được hành vi của mình thì theo yêu cầu của người có quyền, lợi ích liên quan, Tòa án ra quyết định tuyên bố mất Năng lực hành vi dân sự trên cơ sở kết luận của tổ chức giám định.",
      "Tất cả các đáp án trên đều đúng."
    ],
    "a": "C",
    "e": "Theo Khoản 1 Điều 22 BLDS 2015, Tòa án chỉ ra quyết định tuyên bố một người mất NLHVDS theo yêu cầu của người có quyền, lợi ích liên quan trên cơ sở kết luận giám định pháp y tâm thần.",
    "src": "PL1-EPU Câu 155"
  },
  {
    "n": 537,
    "q": "Chế định “Pháp nhân” thuộc ngành luật nào:",
    "o": [
      "Ngành luật dân sự.",
      "Ngành luật tố tụng dân sự.",
      "Ngành luật hôn nhân và gia đình.",
      "Ngành luật lao động."
    ],
    "a": "A",
    "e": "Chế định 'Pháp nhân' được quy định tại Chương IV Phần thứ nhất Bộ luật Dân sự 2015, thuộc ngành Luật Dân sự.",
    "src": "PL1-EPU Câu 156"
  },
  {
    "n": 538,
    "q": "Một cá nhân bị coi là mất Năng lực hành vi dân sự khi:",
    "o": [
      "Họ nghiện ma túy hoặc các chất kích thích khác dẫn đến phát tán tài sản của gia đình, theo yêu cầu của những người có quyền và nghĩa vụ liên quan Tòa sẽ tuyên.",
      "Từ đủ 6 tuổi đến dưới 18 tuổi.",
      "Họ bị bệnh tâm thần hoặc các bệnh khác không nhận thức và làm chủ hành vi của mình theo yêu cầu của những người có quyền và nghĩa vụ liên quan Tòa án sẽ tuyên.",
      "Họ từ 0 đến dưới 6 tuổi."
    ],
    "a": "C",
    "e": "Theo Điều 22 BLDS 2015, người do bị bệnh tâm thần hoặc mắc bệnh khác mà không thể nhận thức, làm chủ được hành vi thì theo yêu cầu của người có quyền/lợi ích liên quan, Tòa án tuyên bố mất NLHVDS.",
    "src": "PL1-EPU Câu 157"
  },
  {
    "n": 539,
    "q": "Một cá nhân bị coi là hạn chế Năng lực hành vi dân sự khi:",
    "o": [
      "Họ nghiện ma túy hoặc các chất kích thích khác dẫn đến phát tán tài sản của gia đình, theo yêu cầu của những người có quyền và nghĩa vụ liên quan Tòa sẽ tuyên họ bị hạn chế Năng lực hành vi.",
      "Từ đủ 6 tuổi đến dưới 18 tuổi.",
      "Họ bị bệnh tâm thần hoặc các bệnh khác không nhận thức và làm chủ hành vi của mình theo yêu cầu của những người có quyền và nghĩa vụ liên quan Tòa án sẽ tuyên.",
      "Họ từ 0 đến dưới 6 tuổi."
    ],
    "a": "A",
    "e": "Theo Điều 24 BLDS 2015, người nghiện ma túy, chất kích thích khác dẫn đến phá tán tài sản của gia đình thì theo yêu cầu của người có quyền, lợi ích liên quan, Tòa án tuyên bố hạn chế NLHVDS.",
    "src": "PL1-EPU Câu 158"
  },
  {
    "n": 540,
    "q": "Phương pháp điều chỉnh của ngành luật dân sự có đặc điểm:",
    "o": [
      "Bảo đảm sự bình đẳng về mặt pháp lý giữa các chủ thể.",
      "Bảo đảm quyền tự định đoạt của các chủ thể.",
      "Truy cứu trách nhiệm tài sản của những người có hành vi gây thiệt hại cho người khác nếu có đủ điều kiện quy định về việc bồi thường thiệt hại.",
      "Tất cả các đáp án đều đúng."
    ],
    "a": "D",
    "e": "Phương pháp điều chỉnh của Luật Dân sự có đủ các đặc điểm: bình đẳng pháp lý giữa các bên, tự do ý chí/tự định đoạt và trách nhiệm dân sự chủ yếu là trách nhiệm tài sản.",
    "src": "PL1-EPU Câu 159"
  },
  {
    "n": 541,
    "q": "Chủ thể của ngành luật dân sự bao gồm:",
    "o": [
      "Cá nhân, pháp nhân.",
      "Cá nhân, pháp nhân, tổ hợp tác.",
      "Cá nhân.",
      "Cá nhân, pháp nhân, tổ hợp tác, hộ gia đình."
    ],
    "a": "A",
    "e": "Theo Điều 1 Bộ luật Dân sự 2015 hiện hành, chủ thể của quan hệ pháp luật dân sự gồm cá nhân và pháp nhân (hộ gia đình, tổ hợp tác tham gia thông qua các thành viên theo Điều 101 BLDS 2015).",
    "src": "PL1-EPU Câu 160"
  },
  {
    "n": 542,
    "q": "Người lập di chúc chưa chết thì có thể hủy bỏ di chúc do mình lập ra hay không, nếu nó đã được trao cho người thừa kế:",
    "o": [
      "Được hủy bỏ.",
      "Không được hủy bỏ.",
      "Có thể hủy bỏ nếu những người thừa kế thỏa thuận được với nhau.",
      "Có thể hủy bỏ nếu được cơ quan nhà nước có thẩm quyền cho phép."
    ],
    "a": "A",
    "e": "Theo Khoản 1 Điều 640 Bộ luật Dân sự 2015, người lập di chúc có thể sửa đổi, bổ sung, thay thế, hủy bỏ di chúc đã lập vào bất cứ lúc nào khi còn sống.",
    "src": "PL1-EPU Câu 161"
  },
  {
    "n": 543,
    "q": "Trong các vụ án hình sự:",
    "o": [
      "Không bao giờ liên quan đến phần dân sự.",
      "Có thể liên quan đến phần dân sự.",
      "Luôn liên quan đến phần dân sự.",
      "Tất cả các đáp án đều sai."
    ],
    "a": "B",
    "e": "Vụ án hình sự có thể liên quan đến phần dân sự (ví dụ yêu cầu bồi thường thiệt hại về tài sản, sức khỏe, tính mạng do hành vi phạm tội gây ra) hoặc không có phần dân sự tùy từng vụ án.",
    "src": "PL1-EPU Câu 162"
  },
  {
    "n": 544,
    "q": "Theo Hiến pháp Việt Nam 2013, thì:",
    "o": [
      "Cá nhân, tổ chức, hộ gia đình, tổ hợp tác chỉ có quyền sử dụng đối với đất đai",
      "Cá nhân, tổ chức, hộ gia đình, tổ hợp tác có quyền sử dụng và quyền định đoạt đối với đất đai",
      "Cá nhân, tổ chức, hộ gia đình, tổ hợp tác vừa có quyền sử dụng, vừa có quyền sở hữu đối với đất đai",
      "Cá nhân, tổ chức, hộ gia đình, tổ hợp tác vừa có quyền sử dụng, vừa có quyền chiếm hữu và định đoạt đối với đất đai"
    ],
    "a": "A",
    "e": "Theo Điều 53, 54 Hiến pháp 2013, đất đai thuộc sở hữu toàn dân do Nhà nước đại diện chủ sở hữu và thống nhất quản lý; tổ chức, hộ gia đình, cá nhân chỉ được Nhà nước giao đất, cho thuê đất, công nhận quyền sử dụng đất.",
    "src": "PL2-EPU Câu 200"
  },
  {
    "n": 545,
    "q": "Chế định “Giao dịch dân sự” do ngành luật nào điều chỉnh:",
    "o": [
      "Ngành luật kinh tế",
      "Ngành luật tài chính",
      "Ngành luật đất đai",
      "Ngành luật dân sự"
    ],
    "a": "D",
    "e": "Chế định 'Giao dịch dân sự' (hợp đồng và hành vi pháp lý đơn phương) do ngành Luật Dân sự điều chỉnh (Chương VI Phần thứ nhất BLDS 2015).",
    "src": "PL2-EPU Câu 204"
  },
  {
    "n": 546,
    "q": "Chủ tịch nước CHXHCN Việt Nam đã tổ chức cuộc họp báo về việc ban hành ……………, công bố các luật đã được thông qua tại kỳ họp thứ 3 Quốc hội khóa XII.",
    "o": [
      "Lệnh",
      "Quyết định",
      "Nghị quyết",
      "Tất cả các đáp đều sai"
    ],
    "a": "A",
    "e": "Theo Điều 88 Hiến pháp 2013 và Luật Ban hành VBQPPL, Chủ tịch nước ban hành Lệnh để công bố Hiến pháp, luật, pháp lệnh.",
    "src": "PL2-EPU Câu 205"
  },
  {
    "n": 547,
    "q": "Cơ quan quyền lực Nhà nước là:",
    "o": [
      "Chính phủ",
      "Chủ tịch nước",
      "Ủy ban nhân dân",
      "Quốc hội"
    ],
    "a": "D",
    "e": "Hệ thống cơ quan quyền lực nhà nước (cơ quan đại biểu của Nhân dân) gồm Quốc hội (ở trung ương) và Hội đồng nhân dân các cấp (ở địa phương).",
    "src": "PL2-EPU Câu 206"
  },
  {
    "n": 548,
    "q": "Hệ thống cơ quan Tòa án hiện nay bao gồm:",
    "o": [
      "Toà hình sự, Toà dân sự và các Toà khác.",
      "Toà sơ thẩm và Toà phúc thẩm.",
      "Toà án nhân dân huyện (quận), tỉnh (thành phố), Toà án nhân dân tối cao.",
      "Toà án nhân dân và Tòa án quân sự."
    ],
    "a": "D",
    "e": "Theo Luật Tổ chức Tòa án nhân dân, hệ thống cơ quan Tòa án ở Việt Nam bao gồm các Tòa án nhân dân và các Tòa án quân sự.",
    "src": "PL2-EPU Câu 207"
  },
  {
    "n": 549,
    "q": "Bộ máy quản lý hành chính của Nhà nước CHXHCN Việt Nam hiện nay có bao nhiêu bộ:",
    "o": [
      "16 Bộ",
      "17 Bộ",
      "18 Bộ",
      "15 Bộ"
    ],
    "a": "C",
    "e": "Theo cơ cấu Chính phủ tại thời điểm biên soạn ngân hàng câu hỏi 002018 (trước đợt hợp nhất, tinh gọn bộ máy năm 2025), Chính phủ gồm 18 Bộ và 4 cơ quan ngang Bộ.",
    "src": "PL2-EPU Câu 209"
  },
  {
    "n": 550,
    "q": "Bộ máy quản lý hành chính của Nhà nước CHXHCN Việt Nam hiện nay có bao nhiêu cơ quan ngang bộ:",
    "o": [
      "2 cơ quan",
      "3 cơ quan",
      "4 cơ quan",
      "5 cơ quan"
    ],
    "a": "C",
    "e": "Theo cơ cấu Chính phủ trong ngân hàng câu hỏi 002018, bộ máy quản lý hành chính ở trung ương có 4 cơ quan ngang bộ (Văn phòng Chính phủ, Thanh tra Chính phủ, Ngân hàng Nhà nước, Ủy ban Dân tộc).",
    "src": "PL2-EPU Câu 210"
  },
  {
    "n": 551,
    "q": "Cơ quan nào sau đây là cơ quan ngang bộ:",
    "o": [
      "Bộ tư pháp",
      "Tổng cục thuế",
      "Thanh tra chính phủ",
      "Tập đoàn Than khoáng sản Việt Nam"
    ],
    "a": "C",
    "e": "Thanh tra Chính phủ là cơ quan ngang bộ của Chính phủ (Bộ Tư pháp là Bộ; Tổng cục Thuế trực thuộc Bộ Tài chính; TKV là tập đoàn kinh tế nhà nước).",
    "src": "PL2-EPU Câu 211"
  },
  {
    "n": 552,
    "q": "Cơ quan nào sau đây là cơ quan ngang bộ:",
    "o": [
      "Bộ ngoại giao",
      "Văn phòng chính phủ",
      "Tổng cục thuế",
      "Tập đoàn Điện lực Việt Nam"
    ],
    "a": "B",
    "e": "Văn phòng Chính phủ là cơ quan ngang bộ (Bộ Ngoại giao là Bộ; Tổng cục Thuế thuộc Bộ Tài chính; EVN là tập đoàn kinh tế).",
    "src": "PL2-EPU Câu 212"
  },
  {
    "n": 553,
    "q": "Cơ quan nào sau đây là cơ quan ngang bộ:",
    "o": [
      "Ủy ban dân tộc",
      "Tổng cục thuế",
      "Ủy ban thanh thiếu niên nhi đồng",
      "Tòa án nhân dân tối cao"
    ],
    "a": "A",
    "e": "Trong cấu trúc Chính phủ chuẩn của bộ đề, Ủy ban Dân tộc là cơ quan ngang bộ (TAND tối cao là cơ quan xét xử).",
    "src": "PL2-EPU Câu 213"
  },
  {
    "n": 554,
    "q": "Cơ quan nào sau đây là cơ quan ngang bộ:",
    "o": [
      "Bộ tư pháp",
      "Tổng cục thuế",
      "Tổng kiểm toán Nhà nước",
      "Ngân hàng Nhà nước"
    ],
    "a": "D",
    "e": "Ngân hàng Nhà nước Việt Nam là cơ quan ngang bộ của Chính phủ (lưu ý: Kiểm toán Nhà nước là cơ quan do Quốc hội thành lập, hoạt động độc lập, không thuộc Chính phủ).",
    "src": "PL2-EPU Câu 214"
  },
  {
    "n": 555,
    "q": "Cơ quan ngang Bộ là:",
    "o": [
      "Ủy ban thể dục, thể thao",
      "Ủy ban dân số gia đình và trẻ em",
      "Văn phòng chính phủ",
      "Tất các đáp án đều đúng"
    ],
    "a": "C",
    "e": "Văn phòng Chính phủ là cơ quan ngang Bộ hiện hành (Ủy ban Thể dục thể thao và Ủy ban Dân số, Gia đình và Trẻ em đã giải thể/sáp nhập từ năm 2007).",
    "src": "PL2-EPU Câu 215"
  },
  {
    "n": 556,
    "q": "Các biện pháp xử phạt chính của trách nhiệm hành chính là:",
    "o": [
      "Phạt tiền, tước quyền sử dụng giấy phép",
      "Phạt tiền, tịch thu tang vật, phương tiện vi phạm",
      "Tước quyền sử dụng giấy phép, tịch thu tang vật, phương tiện vi phạm",
      "Cảnh cáo, phạt tiền"
    ],
    "a": "D",
    "e": "Theo Khoản 1, 2 Điều 21 Luật Xử lý vi phạm hành chính 2012, Cảnh cáo và Phạt tiền luôn được quy định và áp dụng là hình thức xử phạt chính.",
    "src": "PL2-EPU Câu 217"
  },
  {
    "n": 557,
    "q": "Các biện pháp xử phạt bổ sung của trách nhiệm hành chính là:",
    "o": [
      "Cảnh cáo, phạt tiền",
      "Cảnh cáo, tịch thu tang vật, phương tiện vi phạm",
      "Tước quyền sử dụng giấy phép, tịch thu tang vật, phương tiện vi phạm",
      "Phạt tiền, tước quyền sử dụng giấy phép"
    ],
    "a": "C",
    "e": "Theo Điều 21 Luật Xử lý vi phạm hành chính, Tước quyền sử dụng giấy phép/chứng chỉ hành nghề có thời hạn và Tịch thu tang vật, phương tiện VPHC có thể được quy định là hình thức xử phạt bổ sung (Cảnh cáo và Phạt tiền chỉ là xử phạt chính).",
    "src": "PL2-EPU Câu 218"
  },
  {
    "n": 558,
    "q": "Nguyên tắc xử phạt hành chính:",
    "o": [
      "Áp dụng biện pháp xử phạt chính và biện pháp xử phạt bổ sung một cách độc lập",
      "Áp dụng độc lập biện pháp xử phạt chính và áp dụng phụ thuộc các biện pháp xử phạt bổ sung",
      "Áp dụng độc lập các biện pháp xử phạt bổ sung, và áp dụng phụ thuộc các biện pháp xử phạt chính",
      "Áp dụng phụ thuộc cả biện pháp xử phạt chính và cả biện pháp xử phạt bổ sung"
    ],
    "a": "B",
    "e": "Theo Khoản 3 Điều 21 Luật Xử lý VPHC: Đối với mỗi VPHC, cá nhân/tổ chức chỉ bị áp dụng một hình thức xử phạt chính (áp dụng độc lập); hình thức xử phạt bổ sung thường áp dụng kèm theo (phụ thuộc) xử phạt chính trừ trường hợp luật có quy định riêng.",
    "src": "PL2-EPU Câu 219"
  },
  {
    "n": 559,
    "q": "Những biện pháp nào sau đây là biện pháp cưỡng chế Hành chính:",
    "o": [
      "Nhóm các biện pháp xử phạt vi phạm hành chính",
      "Nhóm các biện pháp ngăn chặn và bảo đảm xử lý vi phạm hành chính",
      "Nhóm các biện pháp phòng ngừa hành chính",
      "Tất cả các đáp án đều đúng"
    ],
    "a": "D",
    "e": "Các biện pháp cưỡng chế hành chính trong quản lý nhà nước bao gồm cả 3 nhóm: phòng ngừa hành chính, ngăn chặn và bảo đảm xử lý VPHC, và xử phạt VPHC / cưỡng chế thi hành quyết định xử phạt.",
    "src": "PL2-EPU Câu 220"
  },
  {
    "n": 560,
    "q": "Trách nhiệm Hành chính là:",
    "o": [
      "Là sự áp dụng những biện pháp cưỡng chế hành chính mang tính chất xử phạt hoặc khôi phục lại những quyền lợi bị xâm hại đối với những chủ thể thực hiện hành vi vi phạm Hành chính",
      "Là sự áp dụng những biện pháp cưỡng chế hành chính mang tính chất trừng phạt hoặc khôi phục lại những quyền lợi bị xâm hại đối với những chủ thể thực hiện hành vi vi phạm Hành chính",
      "Là sự áp dụng những biện pháp cưỡng chế hành chính mang tính chất khôi phục lại những quyền lợi bị xâm hại đối với những chủ thể thực hiện hành vi vi phạm Hành chính",
      "Tất các đáp án đều đúng"
    ],
    "a": "A",
    "e": "Trách nhiệm hành chính là việc cơ quan/người có thẩm quyền áp dụng các biện pháp cưỡng chế hành chính mang tính chất xử phạt hoặc khôi phục quyền lợi bị xâm hại đối với chủ thể thực hiện hành vi VPHC ('trừng phạt' dùng cho hình sự).",
    "src": "PL2-EPU Câu 221"
  },
  {
    "n": 561,
    "q": "Độ tuổi để một cá nhân có thể bị áp dụng các biện pháp cưỡng chế Hành chính là:",
    "o": [
      "Đủ từ 14 tuổi trở lên",
      "Đủ từ 15 tuổi trở lên",
      "Đủ từ 16 tuổi trở lên",
      "Đủ từ 17 tuổi trở lên"
    ],
    "a": "A",
    "e": "Theo Điều 5 Luật Xử lý vi phạm hành chính, cá nhân từ đủ 14 tuổi trở lên bắt đầu là chủ thể chịu trách nhiệm hành chính và bị áp dụng chế tài xử phạt VPHC (đối với hành vi cố ý).",
    "src": "PL2-EPU Câu 222"
  },
  {
    "n": 562,
    "q": "Hình thức xử phạt bổ sung trong các hình thức xử phạt hành chính:",
    "o": [
      "Cảnh cáo và tịch thu tang vật, phương tiện vi phạm",
      "Cảnh cáo và tước quyền sử dụng giấy phép",
      "Phạt tiền và tước quyền sử dụng giấy phép",
      "Tước quyền sử dụng giấy phép và tịch thu tang vật, phương tiện vi phạm"
    ],
    "a": "D",
    "e": "Trong xử phạt vi phạm hành chính, Cảnh cáo và Phạt tiền chỉ là hình thức xử phạt chính; còn Tước quyền sử dụng giấy phép và Tịch thu tang vật, phương tiện vi phạm là hình thức xử phạt bổ sung.",
    "src": "PL2-EPU Câu 223"
  },
  {
    "n": 563,
    "q": "Đặc điểm nào sau đây của Quan hệ pháp luật Hành chính là đúng:",
    "o": [
      "Phát sinh do yêu cầu hợp pháp của bất kỳ bên nào, sự thoả thuận của bên kia không phải là điều kiện bắt buộc phải có.",
      "Có ít nhất một chủ thể mang quyền lực nhà nước, nhân danh nhà nước và để thực hiện quyền lực của nhà nước.",
      "Phần lớn các tranh chấp được giải quyết theo một trình tự, thủ tục của pháp luật Hành chính hoặc của Toà án hành chính.",
      "Tất cả các đáp án đều đúng"
    ],
    "a": "D",
    "e": "Cả 3 đặc điểm nêu ở A, B, C đều là những đặc trưng pháp lý cơ bản của Quan hệ pháp luật Hành chính.",
    "src": "PL2-EPU Câu 224"
  },
  {
    "n": 564,
    "q": "Đặc điểm: “Bên vi phạm phải chịu trách nhiệm pháp lý trước nhà nước” là đặc điểm của Quan hệ pháp luật nào:",
    "o": [
      "Quan hệ pháp luật Hành chính",
      "Quan hệ pháp luật Dân sự",
      "Quan hệ pháp luật Hôn nhân và gia đình",
      "Quan hệ pháp luật lao động"
    ],
    "a": "A",
    "e": "Trong quan hệ pháp luật hành chính, bên vi phạm không chỉ chịu trách nhiệm trước bên kia mà phải chịu trách nhiệm pháp lý trực tiếp trước Nhà nước.",
    "src": "PL2-EPU Câu 225"
  },
  {
    "n": 565,
    "q": "Đặc điểm: “Quan hệ phát sinh do yêu cầu hợp pháp của bất kỳ bên nào, sự thoả thuận của bên kia không phải là điều kiện bắt buộc phải có” là đặc điểm của Quan hệ pháp luật nào:",
    "o": [
      "Quan hệ pháp luật Hành chính",
      "Quan hệ pháp luật Dân sự",
      "Quan hệ pháp luật Hôn nhân và gia đình",
      "Quan hệ pháp luật lao động"
    ],
    "a": "A",
    "e": "Quan hệ pháp luật hành chính có thể phát sinh theo yêu cầu hợp pháp của bất kỳ bên nào (cơ quan quản lý hoặc công dân) mà sự đồng ý/thỏa thuận của bên kia không phải là điều kiện bắt buộc.",
    "src": "PL2-EPU Câu 226"
  },
  {
    "n": 566,
    "q": "Đặc điểm: “Quyền và nghĩa vụ của các bên tham gia luôn gắn liền với hoạt động chấp hành và điều hành của các cơ quan quản lý nhà nước” là đặc điểm của Quan hệ pháp luật nào:",
    "o": [
      "Quan hệ pháp luật Hôn nhân và gia đình",
      "Quan hệ pháp luật lao động",
      "Quan hệ pháp luật Hành chính",
      "Quan hệ pháp luật Dân sự"
    ],
    "a": "C",
    "e": "Quyền và nghĩa vụ của các bên trong quan hệ pháp luật hành chính luôn gắn liền với hoạt động chấp hành và điều hành (quản lý hành chính nhà nước).",
    "src": "PL2-EPU Câu 227"
  },
  {
    "n": 567,
    "q": "Bộ luật hình sự được ban hành năm nào sau đây là bộ luật đang có hiệu lực:",
    "o": [
      "Bộ luật ban hành năm 1999",
      "Bộ luật ban hành năm 2000",
      "Bộ luật ban hành năm 2015",
      "Bộ luật ban hành năm 2016"
    ],
    "a": "C",
    "e": "Bộ luật Hình sự đang có hiệu lực pháp luật hiện hành tại Việt Nam là Bộ luật Hình sự năm 2015 (được sửa đổi, bổ sung một số điều năm 2017).",
    "src": "PL2-EPU Câu 229"
  },
  {
    "n": 568,
    "q": "Chế định “Khởi tố bị can và hỏi cung bị can” do ngành luật nào điều chỉnh:",
    "o": [
      "Ngành luật dân sự.",
      "Ngành luật tố tụng dân sự",
      "Ngành luật tố tụng hình sự",
      "Ngành luật hành chính"
    ],
    "a": "C",
    "e": "Các hoạt động trình tự, thủ tục giải quyết vụ án như 'Khởi tố bị can và hỏi cung bị can' do ngành Luật Tố tụng hình sự điều chỉnh.",
    "src": "PL2-EPU Câu 230"
  },
  {
    "n": 569,
    "q": "Chế định “Điều tra” do ngành luật nào điều chỉnh:",
    "o": [
      "Ngành luật tố tụng hình sự",
      "Ngành luật tố tụng dân sự",
      "Ngành luật hình sự",
      "Ngành luật dân sự"
    ],
    "a": "A",
    "e": "Chế định 'Điều tra' vụ án hình sự thuộc quy trình tố tụng, do ngành Luật Tố tụng hình sự điều chỉnh.",
    "src": "PL2-EPU Câu 231"
  },
  {
    "n": 570,
    "q": "Nguyên tắc nào sau đây là nguyên tắc cơ bản của Luật Hình sự:",
    "o": [
      "Pháp chế XHCN",
      "Nhân đạo XHCN",
      "Tất cả các đáp án đều đúng",
      "Dân chủ XHCN"
    ],
    "a": "C",
    "e": "Lưu ý vị trí đáp án: Cả Pháp chế XHCN, Nhân đạo XHCN và Dân chủ XHCN đều là nguyên tắc cơ bản của Luật Hình sự Việt Nam, nên chọn phương án 'Tất cả các đáp án đều đúng' (ở vị trí C).",
    "src": "PL2-EPU Câu 232"
  },
  {
    "n": 571,
    "q": "Nguyên tắc nào sau đây là nguyên tắc cơ bản của Luật Hình sự:",
    "o": [
      "Pháp chế XHCN",
      "Tất cả các đáp án đều đúng",
      "Kết hợp hài hòa giữa chủ nghĩa yêu nước và tinh thần quốc tế",
      "Dân chủ XHCN"
    ],
    "a": "B",
    "e": "Lưu ý vị trí đáp án: Pháp chế XHCN, Dân chủ XHCN và Kết hợp hài hòa giữa chủ nghĩa yêu nước với tinh thần quốc tế đều là nguyên tắc cơ bản của Luật Hình sự → chọn 'Tất cả các đáp án đều đúng' (ở vị trí B).",
    "src": "PL2-EPU Câu 233"
  },
  {
    "n": 572,
    "q": "Nguyên tắc nào sau đây là nguyên tắc cơ bản của Luật Hình sự:",
    "o": [
      "Nhân đạo XHCN",
      "Tất cả các đáp án đều đúng",
      "Kết hợp hài hòa giữa chủ nghĩa yêu nước và tinh thần quốc tế",
      "Dân chủ XHCN"
    ],
    "a": "B",
    "e": "Lưu ý vị trí đáp án: Nhân đạo XHCN, Dân chủ XHCN và Kết hợp hài hòa giữa chủ nghĩa yêu nước với tinh thần quốc tế đều là nguyên tắc cơ bản của Luật Hình sự → chọn 'Tất cả các đáp án đều đúng' (ở vị trí B).",
    "src": "PL2-EPU Câu 234"
  },
  {
    "n": 573,
    "q": "Nguyên tắc áp dụng hình phạt là:",
    "o": [
      "Có thể áp dụng nhiều hình phạt chính và nhiều hình phạt bổ sung",
      "Chỉ có thể áp dụng một hình phạt chính và có thể áp dụng một hoặc nhiều hình phạt bổ sung cho một loại tội phạm",
      "Chỉ có thể áp dụng một hình phạt bổ sung và có thể áp dụng một hoặc nhiều hình phạt chính",
      "Chỉ có thể áp dụng một hình phạt chính và một hình phạt bổ sung"
    ],
    "a": "B",
    "e": "Theo Khoản 3 Điều 32 BLHS 2015: Đối với mỗi tội phạm, người phạm tội chỉ bị áp dụng một hình phạt chính và có thể bị áp dụng một hoặc một số (nhiều) hình phạt bổ sung.",
    "src": "PL2-EPU Câu 235"
  },
  {
    "n": 574,
    "q": "Hình phạt cấm đảm nhiệm chức vụ, làm những nghề hoặc công việc nhất định:",
    "o": [
      "Là hình phạt chính",
      "Là hình phạt bổ sung",
      "Vừa là hình phạt chính, vừa là hình phạt bổ sung",
      "Tất cả các đáp đều đúng"
    ],
    "a": "B",
    "e": "Theo Điểm a Khoản 2 Điều 32 Bộ luật Hình sự 2015, 'Cấm đảm nhiệm chức vụ, cấm hành nghề hoặc làm công việc nhất định' là hình phạt bổ sung.",
    "src": "PL2-EPU Câu 239"
  },
  {
    "n": 575,
    "q": "Trong các hình phạt của trách nhiệm hình sự:",
    "o": [
      "Hình phạt cải tạo không giam giữ chính là án phạt tù treo",
      "Hình phạt cải tạo không giam giữ chính là hình phạt cảnh cáo",
      "Hình phạt cải tạo không giam giữ vừa là hình phạt chính vừa là hình phạt bổ sung",
      "Tất cả các đáp đều sai"
    ],
    "a": "D",
    "e": "Tất cả các đáp án A, B, C đều sai: Cải tạo không giam giữ là một hình phạt chính độc lập (Điều 32, 36 BLHS 2015), không phải án treo, không phải cảnh cáo và không phải hình phạt bổ sung.",
    "src": "PL2-EPU Câu 240"
  },
  {
    "n": 576,
    "q": "Tội phạm theo quy định của Bộ luật Hình sự 2015 bao gồm:",
    "o": [
      "Cá nhân và pháp nhân thương mại",
      "Cá nhân và tổ chức",
      "Chỉ có thể là cá nhân",
      "Tất cả các đáp án đều đúng"
    ],
    "a": "A",
    "e": "Theo Điều 2 và Điều 8 Bộ luật Hình sự 2015, chủ thể thực hiện tội phạm và chịu trách nhiệm hình sự bao gồm cá nhân phạm tội và pháp nhân thương mại phạm tội.",
    "src": "PL2-EPU Câu 241"
  },
  {
    "n": 577,
    "q": "Chủ thể của Tội phạm bao gồm:",
    "o": [
      "Chủ thể, khách thể",
      "Cá nhân và pháp nhân thương mại",
      "Chỉ có thể là cá nhân",
      "Chỉ có thể là pháp nhân thương mại"
    ],
    "a": "B",
    "e": "Theo Bộ luật Hình sự 2015, chủ thể của tội phạm bao gồm cá nhân (đủ tuổi và có năng lực TNHS) và pháp nhân thương mại.",
    "src": "PL2-EPU Câu 242"
  },
  {
    "n": 578,
    "q": "Cấu thành của tội phạm bao gồm:",
    "o": [
      "Chủ thể, khách thể, mặt chủ quan, mặt khách quan",
      "Quy phạm pháp luật, Chủ thể, sự kiện pháp lý",
      "Quy phạm pháp luật, khách thể, chủ thể",
      "Chủ thể, khách thể, nội dung, sự kiện pháp lý"
    ],
    "a": "A",
    "e": "Bốn yếu tố cấu thành tội phạm (cũng như cấu thành VPPL) gồm: Chủ thể, Khách thể, Mặt khách quan và Mặt chủ quan của tội phạm.",
    "src": "PL2-EPU Câu 243"
  },
  {
    "n": 579,
    "q": "Trong các vụ án hình sự:",
    "o": [
      "Không bao giờ liên quan đến phần Dân sự",
      "Đa số liên quan đến phần Hành chính",
      "Có thể liên quan đến phần Dân sự",
      "Tất cả các đáp đều đúng"
    ],
    "a": "C",
    "e": "Trong các vụ án hình sự, ngoài việc giải quyết trách nhiệm hình sự, Tòa án có thể giải quyết kèm phần dân sự (như bồi thường thiệt hại do tội phạm gây ra) nếu có thiệt hại/yêu cầu.",
    "src": "PL2-EPU Câu 244"
  },
  {
    "n": 580,
    "q": "Khung hình phạt tù có thời hạn cao nhất được quy định trong Bộ luật Hình sự năm 2015 cho một cá nhân một lúc phạm nhiều tội là:",
    "o": [
      "20 năm",
      "30 năm",
      "35 năm",
      "50 năm"
    ],
    "a": "B",
    "e": "Theo Điểm a Khoản 1 Điều 55 Bộ luật Hình sự 2015, khi xét xử một lần một người phạm nhiều tội đều bị phạt tù có thời hạn thì tổng hợp hình phạt chung không được vượt quá 30 năm tù.",
    "src": "PL2-EPU Câu 245"
  },
  {
    "n": 581,
    "q": "Hình phạt tù có thời hạn cao nhất đối với cá nhân phạm một tội theo quy định của Bộ luật Hình sự 2015 là:",
    "o": [
      "20 năm",
      "30 năm",
      "35 năm",
      "50 năm"
    ],
    "a": "A",
    "e": "Theo Khoản 1 Điều 38 Bộ luật Hình sự 2015, tù có thời hạn đối với người phạm một tội có mức tối thiểu là 03 tháng và mức tối đa là 20 năm.",
    "src": "PL2-EPU Câu 246"
  },
  {
    "n": 582,
    "q": "Hình phạt được áp dụng khi:",
    "o": [
      "Bản án có hiệu lực pháp luật",
      "Chấp hành xong án phạt tù",
      "Khi tòa đã tuyên án",
      "Được hưởng án treo"
    ],
    "a": "A",
    "e": "Hình phạt do Tòa án quyết định trong bản án và chỉ được đưa ra thi hành/áp dụng trên thực tế khi bản án hình sự đó đã có hiệu lực pháp luật.",
    "src": "PL2-EPU Câu 247"
  },
  {
    "n": 583,
    "q": "Trình tự tố tụng Hình sự được sắp xếp theo thứ tự nào sau đây:",
    "o": [
      "Điều tra - khởi tố - truy tố - xét xử.",
      "Khởi tố - truy tố - điều tra – xét xử.",
      "Truy tố - điều tra - khởi tố - xét xử.",
      "Khởi tố - điều tra – truy tố - xét xử."
    ],
    "a": "D",
    "e": "Trình tự các giai đoạn tố tụng giải quyết vụ án hình sự diễn ra theo đúng thứ tự: Khởi tố → Điều tra → Truy tố → Xét xử (và Thi hành án hình sự).",
    "src": "PL2-EPU Câu 248"
  },
  {
    "n": 584,
    "q": "Cơ quan nào là cơ quan hành chính Nhà nước:",
    "o": [
      "Hội đồng nhân dân",
      "Viện Kiểm sát nhân dân",
      "Toà án nhân dân",
      "Bộ tư pháp"
    ],
    "a": "D",
    "e": "Bộ Tư pháp là cơ quan của Chính phủ, thuộc hệ thống cơ quan hành chính nhà nước (HĐND là cơ quan quyền lực nhà nước; TAND là cơ quan xét xử; VKSND là cơ quan kiểm sát).",
    "src": "PL2-EPU Câu 249"
  },
  {
    "n": 585,
    "q": "Hình phạt cấm đảm nhiệm chức vụ, cấm hành nghề hoặc làm công việc nhất định được áp dụng khi:",
    "o": [
      "Chấp hành xong hình phạt chính",
      "Từ ngày bản án có hiệu lực pháp luật nếu hình phạt là cảnh cáo",
      "Từ ngày bản án có hiệu lực pháp luật nếu hình phạt là cải tạo không giam giữ",
      "Từ ngày được hưởng án treo"
    ],
    "a": "B",
    "e": "Theo Điều 41 BLHS 2015, thời hạn cấm đảm nhiệm chức vụ, cấm hành nghề tính từ ngày chấp hành xong hình phạt tù hoặc từ ngày bản án có hiệu lực pháp luật nếu hình phạt chính là cảnh cáo, phạt tiền, cải tạo không giam giữ hoặc hưởng án treo (vế đầu tiên trong điều luật là cảnh cáo).",
    "src": "PL2-EPU Câu 250"
  },
  {
    "n": 586,
    "q": "Hình phạt nào là hình phạt chính trong các hình phạt sau đây:",
    "o": [
      "Cải tạo không giam giữ",
      "Án treo",
      "Cấm cư trú",
      "Tước một số quyền công dân"
    ],
    "a": "A",
    "e": "Theo Khoản 1 Điều 32 BLHS 2015, Cải tạo không giam giữ là hình phạt chính (Án treo là biện pháp miễn chấp hành hình phạt tù có điều kiện; Cấm cư trú và Tước một số quyền công dân là hình phạt bổ sung).",
    "src": "PL2-EPU Câu 251"
  },
  {
    "n": 587,
    "q": "Hình phạt nào là hình phạt chính trong các hình phạt sau đây:",
    "o": [
      "Cải tạo tại gia",
      "Án treo",
      "Chung thân",
      "Tước một số quyền công dân"
    ],
    "a": "C",
    "e": "Tù chung thân là hình phạt chính (Khoản 1 Điều 32 BLHS 2015); 'cải tạo tại gia' không tồn tại trong BLHS, Án treo không phải hình phạt, Tước một số quyền công dân là hình phạt bổ sung.",
    "src": "PL2-EPU Câu 252"
  },
  {
    "n": 588,
    "q": "Hình phạt nào là hình phạt chính trong các hình phạt sau đây:",
    "o": [
      "Cấm đảm nhiệm chức vụ",
      "Cấm làm nghề nhất định",
      "Tù có thời hạn",
      "Tước một số quyền công dân"
    ],
    "a": "C",
    "e": "Tù có thời hạn là hình phạt chính (Khoản 1 Điều 32 BLHS 2015); 3 phương án còn lại đều thuộc nhóm hình phạt bổ sung.",
    "src": "PL2-EPU Câu 253"
  },
  {
    "n": 589,
    "q": "Hình phạt nào vừa là hình phạt chính vừa là hình phạt bổ sung trong các hình phạt sau đây:",
    "o": [
      "Trục xuất và phạt tiền",
      "Cấm đảm nhiệm công việc và làm nghề nhất định",
      "Trục xuất và cấm cư trú",
      "Phạt tiền và cải tạo không giam giữ"
    ],
    "a": "A",
    "e": "Theo Điều 32 BLHS 2015, chỉ có 2 loại hình phạt vừa có thể là hình phạt chính vừa có thể là hình phạt bổ sung (khi không áp dụng là hình phạt chính) là Phạt tiền và Trục xuất.",
    "src": "PL2-EPU Câu 254"
  },
  {
    "n": 590,
    "q": "Hình phạt nào là hình phạt bổ sung trong các hình phạt sau đây:",
    "o": [
      "Cảnh cáo",
      "Án treo",
      "Tù có thời hạn",
      "Tước một số quyền công dân"
    ],
    "a": "D",
    "e": "Theo Khoản 2 Điều 32 BLHS 2015, Tước một số quyền công dân là hình phạt bổ sung (Cảnh cáo và Tù có thời hạn là hình phạt chính; Án treo không phải hình phạt).",
    "src": "PL2-EPU Câu 255"
  },
  {
    "n": 591,
    "q": "Trục xuất là hình phạt không áp dụng với chủ thể Tội phạm nào:",
    "o": [
      "Người không có quốc tịch",
      "Công dân Việt Nam",
      "Người nước ngoài",
      "Tất cả các đáp án đều sai"
    ],
    "a": "B",
    "e": "Theo Điều 37 BLHS 2015, Trục xuất là buộc người nước ngoài bị kết án phải rời khỏi lãnh thổ Việt Nam, nên tuyệt đối không áp dụng đối với công dân Việt Nam.",
    "src": "PL2-EPU Câu 256"
  },
  {
    "n": 592,
    "q": "Tử hình là hình phạt:",
    "o": [
      "Hạn chế quyền công dân của tội phạm",
      "Tước quyền sống của tội phạm",
      "Cách ly tội phạm ra khỏi xã hội",
      "Tất cả các đáp án đều đúng"
    ],
    "a": "B",
    "e": "Theo Điều 40 BLHS 2015, Tử hình là hình phạt đặc biệt tước bỏ quyền sống của người phạm tội đặc biệt nghiêm trọng.",
    "src": "PL2-EPU Câu 257"
  },
  {
    "n": 593,
    "q": "Hình phạt được quy định trong Bộ luật Hình sự là:",
    "o": [
      "Giáo dục tại xã, phường, thị trấn",
      "Cải tạo không giam giữ",
      "Án treo",
      "Tất cả các đáp án đều đúng"
    ],
    "a": "B",
    "e": "Trong 4 phương án, chỉ có Cải tạo không giam giữ là hình phạt được quy định tại Điều 32 BLHS 2015 (Giáo dục tại xã/phường là biện pháp xử lý hành chính hoặc biện pháp giám sát đối với người dưới 18 tuổi; Án treo không phải hình phạt).",
    "src": "PL2-EPU Câu 258"
  },
  {
    "n": 594,
    "q": "Biện pháp cưỡng chế nào sau đây là hình phạt:",
    "o": [
      "Phạt tiền",
      "Bắt tạm giam",
      "Đưa vào trường giáo dưỡng",
      "Tất cả các đáp án đều sai"
    ],
    "a": "A",
    "e": "Phạt tiền là hình phạt quy định trong BLHS (hoặc xử phạt VPHC); còn Bắt tạm giam là biện pháp ngăn chặn tố tụng, Đưa vào trường giáo dưỡng là biện pháp tư pháp/xử lý hành chính.",
    "src": "PL2-EPU Câu 259"
  },
  {
    "n": 595,
    "q": "Theo quy định của Bộ luật Dân sự 2015 thì cá nhân chưa thành niên là người:",
    "o": [
      "Chưa đủ 18 tuổi",
      "Từ đủ 6 tuổi đến dưới 18 tuổi",
      "Từ đủ 15 tuổi đến dưới 18 tuổi",
      "Dưới 21 tuổi"
    ],
    "a": "A",
    "e": "Theo Khoản 1 Điều 21 Bộ luật Dân sự 2015: 'Người chưa thành niên là người chưa đủ mười tám tuổi' (từ 0 đến dưới 18 tuổi).",
    "src": "PL2-EPU Câu 261"
  },
  {
    "n": 596,
    "q": "Người nhận cầm cố tài sản có quyền gì đối với tài sản?",
    "o": [
      "Quyền sở hữu",
      "Quyền chiếm hữu",
      "Quyền sử dụng.",
      "Quyền định đoạt"
    ],
    "a": "B",
    "e": "Theo Điều 309 và 314 Bộ luật Dân sự 2015, cầm cố tài sản là việc bên cầm cố giao tài sản thuộc quyền sở hữu của mình cho bên nhận cầm cố để bảo đảm thực hiện nghĩa vụ, nên bên nhận cầm cố có quyền chiếm hữu tài sản đó.",
    "src": "PL2-EPU Câu 262"
  },
  {
    "n": 597,
    "q": "Khi một cá nhân chết thì người thuộc hàng thừa kế thứ nhất là:",
    "o": [
      "Vợ",
      "Con",
      "Bố đẻ, mẹ đẻ",
      "Tất cả đều đúng"
    ],
    "a": "D",
    "e": "Theo Điểm a Khoản 1 Điều 651 Bộ luật Dân sự 2015, hàng thừa kế thứ nhất gồm: vợ, chồng, cha đẻ, mẹ đẻ, cha nuôi, mẹ nuôi, con đẻ, con nuôi của người chết.",
    "src": "PL2-EPU Câu 263"
  },
  {
    "n": 598,
    "q": "Người thừa kế tài sản là:",
    "o": [
      "Người đủ 18 tuổi vào thời điểm mở thừa kế",
      "Người còn sống vào thời điểm mở thừa kế",
      "Người không có tài sản",
      "Là công dân Việt Nam"
    ],
    "a": "B",
    "e": "Theo Điều 613 Bộ luật Dân sự 2015, người thừa kế là cá nhân phải là người còn sống vào thời điểm mở thừa kế hoặc sinh ra và còn sống sau thời điểm mở thừa kế nhưng đã thành thai trước khi người để lại di sản chết.",
    "src": "PL2-EPU Câu 264"
  },
  {
    "n": 599,
    "q": "Hình thức chia thừa kế theo pháp luật được áp dụng khi:",
    "o": [
      "Phần tài sản không định đoạt theo di chúc",
      "Phần di sản theo di chúc của người thừa kế chết trước hoặc chết cùng thời điểm với người để lại thừa kế",
      "Người thừa kế theo di chúc từ chối nhận di sản",
      "Tất cả đều đúng"
    ],
    "a": "D",
    "e": "Theo Khoản 1 Điều 650 Bộ luật Dân sự 2015, thừa kế theo pháp luật được áp dụng trong cả 3 trường hợp: phần di sản không được định đoạt trong di chúc; người thừa kế theo di chúc chết trước/cùng thời điểm mở thừa kế; người thừa kế theo di chúc từ chối nhận di sản hoặc không có quyền hưởng.",
    "src": "PL2-EPU Câu 265"
  },
  {
    "n": 600,
    "q": "Người được hưởng thừa kế không phụ thuộc vào nội dung của di chúc là:",
    "o": [
      "Con chưa thành niên",
      "Cháu đích tôn",
      "Con trưởng",
      "Con thứ"
    ],
    "a": "A",
    "e": "Theo Khoản 1 Điều 644 Bộ luật Dân sự 2015, người thừa kế không phụ thuộc vào nội dung của di chúc gồm: con chưa thành niên, cha, mẹ, vợ, chồng; con thành niên mà không có khả năng lao động.",
    "src": "PL2-EPU Câu 266"
  },
  {
    "n": 601,
    "q": "Người được hưởng thừa kế không phụ thuộc vào nội dung của di chúc là:",
    "o": [
      "Vợ hoặc chồng",
      "Ông bà nội ngoại",
      "Con trưởng",
      "Cháu ruột"
    ],
    "a": "A",
    "e": "Theo Khoản 1 Điều 644 Bộ luật Dân sự 2015, vợ hoặc chồng của người lập di chúc thuộc diện người thừa kế không phụ thuộc vào nội dung của di chúc.",
    "src": "PL2-EPU Câu 267"
  },
  {
    "n": 602,
    "q": "Người được hưởng thừa kế không phụ thuộc vào nội dung của di chúc là:",
    "o": [
      "Con đã thành niên",
      "Cháu đích tôn",
      "Cha, mẹ",
      "Con thứ"
    ],
    "a": "C",
    "e": "Theo Khoản 1 Điều 644 Bộ luật Dân sự 2015, cha, mẹ của người lập di chúc thuộc diện người thừa kế không phụ thuộc vào nội dung của di chúc.",
    "src": "PL2-EPU Câu 268"
  },
  {
    "n": 603,
    "q": "Người được hưởng thừa kế không phụ thuộc vào nội dung của di chúc là:",
    "o": [
      "Con trưởng",
      "Cháu đích tôn",
      "Con đã thành niên nhưng không có khả năng lao động",
      "Con thứ"
    ],
    "a": "C",
    "e": "Theo Khoản 1 Điều 644 Bộ luật Dân sự 2015, con đã thành niên nhưng không có khả năng lao động được hưởng kỷ phần bắt buộc không phụ thuộc vào nội dung của di chúc.",
    "src": "PL2-EPU Câu 269"
  },
  {
    "n": 604,
    "q": "Di chúc bằng miệng có hiệu lực trong thời gian tối đa …. tháng. Sau thời gian này nếu người để lại di sản vẫn còn sống và minh mẫn thì di chúc này hết hiệu lực:",
    "o": [
      "2",
      "3",
      "4",
      "5"
    ],
    "a": "B",
    "e": "Theo Khoản 2 Điều 629 Bộ luật Dân sự 2015, sau 03 tháng kể từ thời điểm di chúc miệng mà người lập di chúc còn sống, minh mẫn, sáng suốt thì di chúc miệng mặc nhiên bị hủy bỏ (hết hiệu lực).",
    "src": "PL2-EPU Câu 270"
  },
  {
    "n": 605,
    "q": "Những người được hưởng thừa kế ở hàng thứ nhất theo quy định của Bộ luật Dân sự bao gồm:",
    "o": [
      "Cha đẻ, mẹ đẻ, cha nuôi, mẹ nuôi",
      "Con đẻ, con nuôi",
      "Vợ hoặc chồng",
      "Tất cả các đáp án đều đúng"
    ],
    "a": "D",
    "e": "Theo Điểm a Khoản 1 Điều 651 Bộ luật Dân sự 2015, hàng thừa kế thứ nhất bao gồm đầy đủ: vợ, chồng, cha đẻ, mẹ đẻ, cha nuôi, mẹ nuôi, con đẻ, con nuôi của người chết.",
    "src": "PL2-EPU Câu 271"
  }
];

  function makeDeckFromList(presetId, title, code, subset, showBankPrefix) {
    const letters = ['A', 'B', 'C', 'D'];
    const questions = subset.map((item, idx) => {
      const tag = item.src ? item.src : `Câu ${item.n} gốc`;
      const prefix = showBankPrefix
        ? (item.src ? `[${item.src}] ` : `[Câu ${item.n}] `)
        : '';
      return {
        id: `q_${presetId}_${item.n}`,
        number: idx + 1,
        origBankNumber: item.n,
        sourceDeck: tag,
        text: `${prefix}${item.q}`,
        options: item.o.map((txt, i) => ({ label: letters[i], text: txt })),
        answer: item.a,
        explanation: item.e || '',
        images: []
      };
    });

    return {
      id: `deck_${presetId}`,
      presetId,
      isPreset: true,
      title,
      code,
      subject: 'Pháp luật đại cương (Hệ ĐH & Đề cương PL1 + PL2 EPU)',
      duration: 40,
      createdAt: 1733915000000,
      questions
    };
  }

  function makeDeck(presetId, title, code, sliceStart, sliceEnd, showBankPrefix) {
    return makeDeckFromList(
      presetId,
      title,
      code,
      PLDC_QUESTIONS.slice(sliceStart, sliceEnd),
      showBankPrefix
    );
  }

  function sortByOrigNum(list) {
    return [...list].sort((a, b) => {
      const na = parseInt((a.src || '').replace(/^.*Câu\s+/i, ''), 10) || 0;
      const nb = parseInt((b.src || '').replace(/^.*Câu\s+/i, ''), 10) || 0;
      return na - nb;
    });
  }

  function buildPldcDecks() {
    const pl1Only = sortByOrigNum(PLDC_QUESTIONS.filter(item => (item.src || '').startsWith('PL1-EPU')));
    const pl2Only = sortByOrigNum(PLDC_QUESTIONS.filter(item => (item.src || '').startsWith('PL2-EPU')));
    const epuCombined = [...pl1Only, ...pl2Only];

    const decks = [
      makeDeck('pldc_all605', 'Pháp luật đại cương — Trọn bộ 605 câu (ĐH + PL1 + PL2 EPU)', '605 CÂU', 0, 605, false),
      makeDeckFromList('pldc_epu_all270', 'Pháp luật đại cương — Trọn bộ Đề cương EPU PL1 + PL2 (270 câu)', 'EPU 270 CÂU', epuCombined, true),
      makeDeckFromList('pldc_epu_pl1', 'Pháp luật đại cương — Đề cương ôn tập PL1 EPU (160 câu)', 'PL1 EPU', pl1Only, true),
      makeDeckFromList('pldc_epu_pl2', 'Pháp luật đại cương — Đề cương ôn tập PL2 EPU (110 câu mới)', 'PL2 EPU', pl2Only, true),
      makeDeck('pldc_c1', 'Pháp luật đại cương — Chương 1: Nhà nước (58 câu)', 'CHƯƠNG 1', 0, 58, true),
      makeDeck('pldc_c2', 'Pháp luật đại cương — Chương 2: Pháp luật (54 câu)', 'CHƯƠNG 2', 58, 112, true),
      makeDeck('pldc_c3', 'Pháp luật đại cương — Chương 3: Quy phạm & Hệ thống PL (94 câu)', 'CHƯƠNG 3', 112, 206, true),
      makeDeck('pldc_c4', 'Pháp luật đại cương — Chương 4: Quan hệ pháp luật (59 câu)', 'CHƯƠNG 4', 206, 265, true),
      makeDeck('pldc_c56', 'Pháp luật đại cương — Chương 5 & 6: Thực hiện PL, VPPL & Pháp chế (69 câu)', 'CHƯƠNG 5-6', 265, 334, true),
      makeDeck('pldc_c7', 'Pháp luật đại cương — Chương 7: Các ngành luật Việt Nam (271 câu)', 'CHƯƠNG 7', 334, 605, true)
    ];

    if (global.QUIZ_KB && typeof global.QUIZ_KB.registerQuestions === 'function') {
      global.QUIZ_KB.registerQuestions(decks[0].questions);
    }

    return decks;
  }

  global.buildPldcDecks = buildPldcDecks;
})(window);
