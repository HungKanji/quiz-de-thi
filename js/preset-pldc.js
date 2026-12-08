/**
 * Ngân hàng 335 câu hỏi trắc nghiệm Pháp luật đại cương (Hệ ĐH, CĐ — 7 Chương)
 * Đã chuẩn hóa định dạng và thẩm định pháp lý theo Hiến pháp 2013, BLDS 2015, BLHS 2015 (sửa đổi 2017) & BLLĐ 2019.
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
    "n": 44,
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
    "n": 45,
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
    "n": 46,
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
    "n": 47,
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
    "n": 48,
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
    "n": 49,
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
    "n": 50,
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
    "n": 51,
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
    "n": 52,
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
    "n": 53,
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
    "n": 54,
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
    "n": 55,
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
    "n": 56,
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
    "n": 57,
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
    "n": 58,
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
    "n": 59,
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
    "n": 60,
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
    "n": 61,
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
    "n": 62,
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
    "n": 63,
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
    "n": 64,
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
    "n": 65,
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
    "n": 66,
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
    "n": 67,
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
    "n": 68,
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
    "n": 69,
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
    "n": 70,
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
    "n": 71,
    "q": "Trong lịch sử xã hội đã tồn tại các hình thức pháp luật sau?",
    "o": [
      "Tập quán pháp",
      "Án lệ pháp",
      "Tiền lệ pháp",
      "Các đáp án đều sai"
    ],
    "a": "D"
  },
  {
    "n": 72,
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
    "n": 73,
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
    "n": 74,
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
    "n": 75,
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
    "n": 76,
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
    "n": 77,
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
    "n": 78,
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
    "n": 79,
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
    "n": 80,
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
    "n": 81,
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
    "n": 82,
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
    "n": 83,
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
    "n": 84,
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
    "n": 85,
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
    "n": 86,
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
    "n": 87,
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
    "n": 88,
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
    "n": 89,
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
    "n": 90,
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
    "n": 91,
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
    "n": 92,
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
    "n": 93,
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
    "n": 94,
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
    "n": 95,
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
    "n": 96,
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
    "n": 97,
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
    "n": 98,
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
    "n": 99,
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
    "n": 100,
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
    "n": 101,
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
    "n": 102,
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
    "n": 103,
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
    "n": 104,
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
    "n": 105,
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
    "n": 106,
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
    "n": 107,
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
    "n": 108,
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
    "n": 109,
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
    "n": 110,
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
    "n": 111,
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
    "n": 112,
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
    "n": 113,
    "q": "Các cơ quan được phép ban hành Nghị quyết?",
    "o": [
      "Quốc hội; Ủy ban Thường vụ Quốc hội",
      "Chính phủ, Quốc hội",
      "Quốc hội; Hội đồng nhân dân",
      "Cả a, b, c đều đúng"
    ],
    "a": "D"
  },
  {
    "n": 114,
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
    "n": 115,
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
    "n": 116,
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
    "n": 117,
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
    "n": 118,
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
    "n": 119,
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
    "n": 120,
    "q": "Thời điểm có hiệu lực của văn bản quy phạm pháp luật?",
    "o": [
      "Được quy định trong văn bản quy phạm pháp luật",
      "Được quy định trong văn bản quy phạm pháp luật nhưng không sớm hơn bốn mươi lăm ngày, kể từ ngày công bố hoặc ký ban hành",
      "Kể từ ngày công bố văn bản quy phạm pháp luật",
      "Kể từ ngày ký ban hành văn bản quy phạm pháp luật"
    ],
    "a": "B"
  },
  {
    "n": 121,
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
    "n": 122,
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
    "n": 123,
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
    "n": 124,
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
    "n": 125,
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
    "n": 126,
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
    "n": 127,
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
    "n": 128,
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
    "n": 129,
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
    "n": 130,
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
    "n": 131,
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
    "n": 132,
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
    "n": 133,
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
    "n": 134,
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
    "n": 135,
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
    "n": 136,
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
    "n": 137,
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
    "n": 138,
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
    "n": 139,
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
    "n": 140,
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
    "n": 141,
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
    "n": 142,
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
    "n": 143,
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
    "n": 144,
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
    "n": 145,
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
    "n": 146,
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
    "n": 147,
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
    "n": 148,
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
    "n": 149,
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
    "n": 150,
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
    "n": 151,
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
    "n": 152,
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
    "n": 153,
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
    "n": 154,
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
    "n": 155,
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
    "n": 156,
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
    "n": 157,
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
    "n": 158,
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
    "n": 159,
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
    "n": 160,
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
    "n": 161,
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
    "n": 162,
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
    "n": 163,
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
    "n": 164,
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
    "n": 165,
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
    "n": 166,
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
    "n": 167,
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
    "n": 168,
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
    "n": 169,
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
    "n": 170,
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
    "n": 171,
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
    "n": 172,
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
    "n": 173,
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
    "n": 174,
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
    "n": 175,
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
    "n": 176,
    "q": "Hãy xác định câu sai?",
    "o": [
      "Vi phạm pháp luật là hành vi xác định của con người, hành vi đó đã thể hiện ra thực tế khách quan",
      "Chủ thể thực hiện hành vi trái pháp luật phải có năng lực pháp luật",
      "Vi phạm pháp luật là hành vi trái pháp luật, xâm hại các quan hệ xã hội được pháp luật xác lập và bảo vệ",
      "Chủ thể thực hiện hành vi trái pháp luật phải có lỗi"
    ],
    "a": "B",
    "e": "Câu sai là B: Mọi cá nhân từ khi sinh ra đều có năng lực pháp luật, nhưng để cấu thành vi phạm pháp luật thì chủ thể bắt buộc phải có năng lực trách nhiệm pháp lý."
  },
  {
    "n": 177,
    "q": "Hãy xác định câu sai?",
    "o": [
      "Quy phạm pháp luật là hành vi xác định của con người, hành vi đó đã thể hiện ra thực tế khách quan",
      "Chủ thể thực hiện hành vi trái pháp luật phải có năng lực trách nhiệm pháp lý",
      "Vi phạm pháp luật là hành vi trái pháp luật, xâm hại các quan hệ xã hội được pháp luật xác lập và bảo vệ",
      "Chủ thể thực hiện hành vi trái pháp luật phải có lỗi"
    ],
    "a": "A"
  },
  {
    "n": 178,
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
    "n": 179,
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
    "n": 180,
    "q": "Hãy xác định câu sai?",
    "o": [
      "Vi phạm pháp luật là hành vi xác định của con người, hành vi đó đã thể hiện ra thực tế khách quan",
      "Chủ thể thực hiện hành vi trái pháp luật phải có năng lực trách nhiệm pháp lý",
      "Vi phạm pháp luật là hành vi trái pháp luật, xâm hại các quan hệ xã hội được pháp luật xác lập và bảo vệ",
      "Chủ thể thực hiện hành vi trái pháp luật phải có lỗi"
    ],
    "a": "B",
    "e": "Không phải mọi chủ thể thực hiện hành vi trái pháp luật đều có năng lực trách nhiệm pháp lý (ví dụ trẻ nhỏ, người tâm thần thực hiện hành vi trái pháp luật thì không bị coi là vi phạm pháp luật)."
  },
  {
    "n": 181,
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
    "n": 182,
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
    "n": 183,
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
    "n": 184,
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
    "n": 185,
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
    "n": 186,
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
    "n": 187,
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
    "n": 188,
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
    "n": 189,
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
    "n": 190,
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
    "n": 191,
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
    "n": 192,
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
    "n": 193,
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
    "n": 194,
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
    "n": 195,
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
    "n": 196,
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
    "n": 197,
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
    "n": 198,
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
    "n": 199,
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
    "n": 200,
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
    "n": 201,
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
    "n": 202,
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
    "n": 203,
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
    "n": 204,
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
    "n": 205,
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
    "n": 206,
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
    "n": 207,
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
    "n": 208,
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
    "n": 209,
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
    "n": 210,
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
    "n": 211,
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
    "n": 212,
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
    "n": 213,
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
    "n": 214,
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
    "n": 215,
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
    "n": 216,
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
    "n": 217,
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
    "n": 218,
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
    "n": 219,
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
    "n": 220,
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
    "n": 221,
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
    "n": 222,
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
    "n": 223,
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
    "n": 224,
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
    "n": 225,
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
    "n": 226,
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
    "n": 227,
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
    "n": 228,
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
    "n": 229,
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
    "n": 230,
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
    "n": 231,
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
    "n": 232,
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
    "n": 233,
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
    "n": 234,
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
    "n": 235,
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
    "n": 236,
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
    "n": 237,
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
    "n": 238,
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
    "n": 239,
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
    "n": 240,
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
    "n": 241,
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
    "n": 242,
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
    "n": 243,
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
    "n": 244,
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
    "n": 245,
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
    "n": 246,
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
    "n": 247,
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
    "n": 248,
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
    "n": 249,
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
    "n": 250,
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
    "n": 251,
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
    "n": 252,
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
    "n": 253,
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
    "n": 254,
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
    "n": 255,
    "q": "Có mấy loại hợp đồng lao động?",
    "o": [
      "Hai loại",
      "Ba loại",
      "Bốn loại",
      "Năm loại"
    ],
    "a": "B"
  },
  {
    "n": 256,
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
    "n": 257,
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
    "n": 258,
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
    "n": 259,
    "q": "Thời giờ làm việc ban đêm theo quy định của Bộ luật Lao động được tính từ?",
    "o": [
      "21 giờ đến 4 giờ sáng",
      "22 giờ đến 5 giờ sáng",
      "22 giờ đến 6 giờ sáng hoặc từ 21 giờ đến 5 giờ sáng tùy theo vùng khí hậu",
      "Tùy sự thỏa thuận giữa người lao động và người sử dụng lao động"
    ],
    "a": "C"
  },
  {
    "n": 260,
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
    "n": 261,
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
    "n": 262,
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
    "n": 263,
    "q": "Luật Lao động quy định: Tiền lương của người lao động trong thời gian thử việc là?",
    "o": [
      "Ít nhất phải bằng 70% mức lương cấp bậc của công việc đó",
      "Ít nhất phải bằng 50% mức lương cấp bậc của công việc đó",
      "Ít nhất phải bằng 60% mức lương cấp bậc của công việc đó",
      "Ít nhất phải bằng 40% mức lương cấp bậc của công việc đó"
    ],
    "a": "A",
    "e": "Theo ngân hàng đề gốc (BLLĐ cũ) mức tối thiểu trong 4 đáp án là 70%; lưu ý theo Điều 26 Bộ luật Lao động 2019 hiện hành, tiền lương thử việc ít nhất phải bằng 85% mức lương của công việc đó."
  },
  {
    "n": 264,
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
    "n": 265,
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
    "n": 266,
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
    "n": 267,
    "q": "Theo quy định của Luật Lao động thì người lao động được nghỉ bao nhiêu ngày lễ, Tết trong năm?",
    "o": [
      "Tám ngày",
      "Chín ngày",
      "Mười ngày",
      "Nhà nước sẽ quy định số ngày nghỉ cho năm đó"
    ],
    "a": "C"
  },
  {
    "n": 268,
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
    "n": 269,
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
    "n": 270,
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
    "n": 271,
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
    "n": 272,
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
    "n": 273,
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
    "n": 274,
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
    "n": 275,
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
    "n": 276,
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
    "n": 277,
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
    "n": 278,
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
    "n": 279,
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
    "n": 280,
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
    "n": 281,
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
    "n": 282,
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
    "n": 283,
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
    "n": 284,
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
    "n": 285,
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
    "n": 286,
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
    "n": 287,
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
    "n": 288,
    "q": "Diện những người thừa kế theo pháp luật bao gồm?",
    "o": [
      "Những người có tên trong nội dung của di chúc",
      "Những người theo thứ tự hàng thừa kế được quy định tại Điều 676 Bộ luật Dân sự",
      "Vợ, chồng; cha, mẹ; các con; người giám hộ của người để lại di sản",
      "Những người có quan hệ huyết thống trong phạm vi ba đời với người để lại di sản"
    ],
    "a": "B"
  },
  {
    "n": 289,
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
    "n": 290,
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
    "n": 291,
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
    "n": 292,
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
    "n": 293,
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
    "n": 294,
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
    "n": 295,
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
    "n": "296a",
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
    "n": "296b",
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
    "n": 297,
    "q": "Điền đáp án thích hợp vào chỗ trống: Thời hiệu khởi kiện về quyền thừa kế là....., kể từ thời điểm mở thừa kế?",
    "o": [
      "3 năm",
      "5 năm",
      "10 năm",
      "15 năm"
    ],
    "a": "C",
    "e": "Lưu ý: Trong bộ đề gốc (theo BLDS 2005) thời hiệu khởi kiện thừa kế chung là 10 năm; theo Điều 623 BLDS 2015 hiện hành, thời hiệu chia di sản là 30 năm đối với bất động sản và 10 năm đối với động sản."
  },
  {
    "n": 298,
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
    "n": 299,
    "q": "Theo quy định tại Bộ luật Dân sự thì những người nào sau đây là người thừa kế không phụ thuộc vào nội dung của di chúc?",
    "o": [
      "Cha mẹ đẻ, vợ, chồng",
      "Con chưa thành niên, cha mẹ đẻ",
      "Cha mẹ, vợ, chồng, con thành niên, con chưa thành niên không còn khả năng lao động",
      "Cha mẹ đẻ, con đẻ"
    ],
    "a": "C"
  },
  {
    "n": 300,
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
    "n": 301,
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
    "n": 302,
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
    "n": 303,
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
    "n": 304,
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
    "n": 305,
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
    "n": 306,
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
    "n": 307,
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
    "n": 308,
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
    "n": 309,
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
    "n": 310,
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
    "n": 311,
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
    "n": 312,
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
    "n": 313,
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
    "n": 314,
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
    "n": 315,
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
    "n": 316,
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
    "n": 317,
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
    "n": 318,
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
    "n": 319,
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
    "n": 320,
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
    "n": 321,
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
    "n": 322,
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
    "n": 323,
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
    "n": 324,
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
    "n": 325,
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
    "n": 326,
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
    "n": 327,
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
    "n": 328,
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
    "n": 329,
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
    "n": 330,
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
    "n": 331,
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
    "n": 332,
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
    "n": 333,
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
    "n": 334,
    "q": "Doanh nghiệp tư nhân là?",
    "o": [
      "Doanh nghiệp do nhiều cá nhân làm chủ",
      "Doanh nghiệp do một cá nhân làm chủ và tự chịu trách nhiệm",
      "Mọi quyền lợi và nghĩa vụ của doanh nghiệp do mọi người tham gia vào doanh nghiệp quyết định",
      "Doanh nghiệp do một hoặc hai cá nhân làm chủ"
    ],
    "a": "B"
  }
];

  function makeDeck(presetId, title, code, sliceStart, sliceEnd) {
    const letters = ['A', 'B', 'C', 'D'];
    const subset = PLDC_QUESTIONS.slice(sliceStart, sliceEnd);
    const questions = subset.map((item, idx) => ({
      id: `q_${presetId}_${item.n}`,
      number: idx + 1,
      origBankNumber: item.n,
      sourceDeck: `Câu ${item.n} gốc`,
      text: presetId === 'pldc_all335' ? item.q : `[Câu ${item.n}] ${item.q}`,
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
      subject: 'Pháp luật đại cương (Hệ ĐH, CĐ)',
      duration: 40,
      createdAt: 1733640000000,
      questions
    };
  }

  function buildPldcDecks() {
    const decks = [
      makeDeck('pldc_all335', 'Pháp luật đại cương — Trọn bộ 335 câu', '335 CÂU', 0, 335),
      makeDeck('pldc_c1', 'Pháp luật đại cương — Chương 1: Nhà nước (42 câu)', 'CHƯƠNG 1', 0, 42),
      makeDeck('pldc_c2', 'Pháp luật đại cương — Chương 2: Pháp luật (39 câu)', 'CHƯƠNG 2', 42, 81),
      makeDeck('pldc_c3', 'Pháp luật đại cương — Chương 3: Quy phạm & Hệ thống PL (42 câu)', 'CHƯƠNG 3', 81, 123),
      makeDeck('pldc_c4', 'Pháp luật đại cương — Chương 4: Quan hệ pháp luật (32 câu)', 'CHƯƠNG 4', 123, 155),
      makeDeck('pldc_c56', 'Pháp luật đại cương — Chương 5 & 6: Thực hiện PL, VPPL & Pháp chế (62 câu)', 'CHƯƠNG 5-6', 155, 217),
      makeDeck('pldc_c7', 'Pháp luật đại cương — Chương 7: Các ngành luật Việt Nam (118 câu)', 'CHƯƠNG 7', 217, 335)
    ];

    // Đăng ký toàn bộ 335 câu vào global.QUIZ_KB để tự động khớp đáp án & lời giải khi người dùng dán đề Pháp luật đại cương mới!
    if (global.QUIZ_KB && typeof global.QUIZ_KB.registerQuestions === 'function') {
      global.QUIZ_KB.registerQuestions(decks[0].questions);
    }

    return decks;
  }

  global.buildPldcDecks = buildPldcDecks;
})(window);
