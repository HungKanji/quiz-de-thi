/**
 * Pre-loaded & Verified Exam Bank: Kinh tế vi mô — Trường Đại học Điện lực
 * Includes Mã đề 101, 102, 103, 104, 105 (200 questions total)
 * With vector SVG diagrams, verified answer keys, and step-by-step explanations.
 */

(function (global) {
  'use strict';

  const D = global.QUIZ_DIAGRAMS || {};

  const RAW_EXAMS_TEXT = String.raw`
| TRƯỜNG ĐẠI HỌC ĐIỆN LỰC  ─────────    MÃ ĐỀ: 101     | ĐỀ KIỂM TRA THÚC HỌC PHẦN  Học phần: Kinh tế vi mô   Hình thức thi: Trắc nghiệm   Thời gian làm bài: 40 phút    |
PHIẾU TRẢ LỜI (Sinh viên ghi chữ cái A, B, C hoặc D tương ứng với phương án đúng vào ô của từng câu)
NỘI DUNG ĐỀ THI
Câu 1. Sự chênh lệch giữa giá mà người tiêu dùng sẵn sàng trả cho 1 đơn vị hàng hóa và giá thực phải trả được gọi là:
A. Thặng dư mua hàng	B. Tổng lợi ích tiêu dùng
C. Thặng dư tiêu dùng	D. Không phải phương án nào trên
Câu 2. Chi phí cận biên là:
A. Chi phí tăng thêm trong tổng chi phí khi sản xuất khi nhiều đơn vị sản phẩm
B. Chi phí tăng thêm trong tổng chi phí khi sản xuất khi thêm một đơn vị sản phẩm
C. Chi phí tăng thêm trong chi phí sản xuất khi sản xuất thêm một đơn vị sản phẩm
D. Chi phí giảm đi trong tổng chi phí khi sản xuất khi thêm một đơn vị sản phẩm
Câu 3. Đối với hàng hóa thông thường, khi thu nhập giảm:
A. Đường cầu không dịch chuyển	B. Đường cầu dịch chuyển sang trái
C. Đường cung dịch chuyển sang phải	D. Không phải phương án nào trên
Câu 4. Theo hình bên, đường cầu của hàng hóa X lúc đầu là D2. Nếu thu nhập tăng và hàng hóa X là hàng hóa thứ cấp thì sẽ có sự vận động từ điểm A đến điểm:
A. D2 di chuyển tới C	B. D2 di chuyển tới B
C. D2 di chuyển tới D	D. D2 di chuyển tới E
Câu 5. Các kết hợp hàng hóa nằm phía ngoài đường giới hạn khả năng sản xuất là:
A. Phân bổ sản xuất hiệu quả	B. Chưa tận dụng hết nguồn lực sản xuất
C. Cả 2 phương án trên	D. Nằm ngoài khả năng nguồn lực sản xuất
Câu 6. Một nền kinh tế có đường giới hạn năng lực sản xuất được biểu diễn bằng phương trình sau: 2X2 + 3Y2 = 875. Đường giới hạn năng lực sản xuất trên là:
A. Đường thẳng tuyến tính	B. Đường cong lồi so với gốc tọa độ
C. Đường cong lõm so với gốc tọa độ	D. Phương án 1 và 3
Câu 7. Nếu giá hàng hóa X giảm đi gây ra sự dịch chuyển của đường cầu đối với hàng hóa Y về phía bên trái thì:
A. X và Y là hàng hóa độc lập	B. X và Y là hàng hóa thay thế
C. X và Y là hàng hóa bổ sung	D. Không phải phương án nào trên
Câu 8. Lợi ích cận biên lớn hơn chi phí cận biên nghĩa là:
A. MB>MC	B. MB<MC
C. MB=MC	D. Không phải phương án nào trên
Câu 9. Quặng, mỏ dầu, rừng, thủy hải sản… là loại nguồn lực:
A. Lao động	B. Tài nguyên
C. Vốn	D. Tất cả các ý trên
Câu 10. Giả sử người tiêu dùng dành hết tiền tiền lương để mua hai hàng hóa X và Y. Nếu giá hàng hóa X và Y đều tăng lên gấp 2, đồng thời tiền lương cũng tăng lên gấp 2 thì đường ngân sách của người tiêu dùng sẽ:
A. Không thay đổi	B. Dịch sang trái
C. Dịch phải trái	D. Không phải phương án nào trên
Câu 11. Nếu cầu không co giãn (ít co giãn) theo giá thì:
A. Giảm giá sẽ làm giảm doanh thu	B. Tăng giá sẽ làm tăng doanh thu
C. Giảm giá sẽ làm tăng doanh thu	D. Tăng giá sẽ làm giảm doanh thu
Câu 12. Một hãng độc quyền có đường cầu Q = 2.500 - P. Có hàm chi phí biến đổi VC = 2Q2 + 1.000Q; và chi phí cố định: FC = 2.200. Phần mất không do độc quyền gây ra bằng:
A. 652	B. 605	C. 6250	D. 602
Câu 13. Yếu tố tác động tới cung lao động:
A. Luật pháp	B. Áp lực kinh tế
C. Áp lực tâm lý xã hội	D. Cả 3 phương án trên
Câu 14. Co giãn của cầu theo giá là -0,5, giá tăng 1% thì:
A. Lượng cầu tăng gấp 1 lần	B. Lượng cầu giảm 0.5%
C. Lượng cầu tăng 0.5%	D. Không phải phương án nào trên
Câu 15. Yếu tố nào dưới đây gây ra sự di chuyển dọc theo đường cung:
A. Chi phí sản xuất đầu vào giảm	B. Giá của bản thân hàng hóa đó thay đổi
C. Chính phủ giảm thuế doanh nghiệp	D. Cải tiến công nghệ sản xuất
Câu 16. Cho hàm chi phí biên của DN trong ngắn hạn: MC = 20 + 2Q; Chi phí cố định FC = 200. Giá và sản lượng đóng cửa sản xuất của DN là:
A. P=20, Q=0	B. P=10, Q=5	C. P=5, Q=15	D. P=10, Q=10
Câu 17. Độ dốc của đường đồng phí là:
A. -Pl/Pk	B. Pk/Pl	C. -Pk/Pl	D. Pl/Pk
Câu 18. Theo hình trên, nếu đường cầu là D2 thì giá và lượng cân bằng là:
A. P1 và Q1	B. P2 và Q4	C. P2 và Q2	D. P3 và Qq
Câu 19. Nền kinh tế Triều Tiên là:
A. Nền kinh tế đóng cửa	B. Nền kinh tế hỗn hợp
C. Nền kinh tế chỉ huy	D. Nền kinh tế thị trường
Câu 20. Giả sử hàm số cầu thị trường của một loại nông sản: Qd = - 3P + 50, và lượng cung nông sản trong mùa vụ là 20 sp. Nếu chính phủ trợ giá cho người sản xuất là 2 đvt/sp thì tổng doanh thu của họ trong mùa vụ này là:
A. 14	B. 42	C. 240	D. 24
Câu 21. Độ dốc của đường bàng quan được gọi là:
A. Tỷ lệ thay thế cận biên	B. Tỷ lệ cận biên
C. Tỷ lệ thay thế	D. Không phải phương án nào trên
Câu 22. Phối hợp tối ưu của người tiêu dùng là phối hợp thỏa mãn điều kiện:
A. Độ dốc của đường ngân sách bằng độ dốc của đường bàng quan
B. Tỷ lệ thay thế biên giữa các hàng hóa bằng tỷ giá của chúng
C. Đường ngân sách tiếp xúc với đường bàng quan
D. Cả 3 phương án đều đúng
Câu 23. Hàm tổng chi phí của doanh nghiệp là: TC = Q2 + 2Q +50. Hàm chi phí biên là:
A. 2Q+2	B. Q+2	C. 2Q-2	D. 2Q
Câu 24. Chi phí nào sau đây được coi là chi phí cơ hội của việc đi học đại học:
A. Chi phí đi lại cơ bản
B. Chi phí ăn uống cơ bản
C. Thu nhập lẽ ra có thể kiếm được nếu không đi học
D. Học phí
Câu 25. Hãng cạnh tranh hoàn hảo nên rời bỏ thị trường khi:
A. Không thể thu được doanh thu ít nhất là bằng chi phí biến đổi, và giá lớn hơn mức tối thiểu của đường chi phí biến đổi trung bình
B. Không thể thu được doanh thu ít nhất là bằng chi phí biến đổi, và giá nhỏ hơn mức tối thiểu của đường chi phí biến đổi
C. Không thể thu được doanh thu ít nhất là bằng chi phí biến đổi, và giá nhỏ hơn mức tối thiểu của đường chi phí biến đổi trung bình
D. Không thể thu được doanh thu ít nhất là bằng chi phí biến đổi, và giá nhỏ hơn mức tối thiểu của đường chi phí cố định trung bình
Câu 26. Khi có sự kết hợp tối ưu của 2 yếu tố sản xuất. Tại đó:
A. Tỷ lệ thay thế kỹ thuật cận biên bằng tỷ số giá của 2 yếu tố sản xuất, và hệ số góc của đường đồng phí và đồng lượng khác nhau
B. Tỷ lệ thay thế kỹ thuật cận biên bằng tích số giá của 2 yếu tố sản xuất, và hệ số góc của đường đồng phí và đồng lượng bằng nhau
C. Tỷ lệ thay thế kỹ thuật cận biên bằng tỷ số giá của 2 yếu tố sản xuất, và hệ số góc của đường đồng phí và đồng lượng bằng nhau
D. Tỷ lệ thay thế kỹ thuật cận biên bằng tích số giá của 2 yếu tố sản xuất, và hệ số góc của đường đồng phí và đẳng đồng bằng nhau
Câu 27. Các kết hợp hàng hóa nằm phía trong đường giới hạn khả năng sản xuất là:
A. Phân bổ sản xuất hiệu quả	B. Nằm ngoài khả năng sản xuất
C. Cả 2 phương án trên	D. Chưa tận dụng hết nguồn lực sản xuất
Câu 28. Yếu tố làm dịch chuyển đường cung hàng hóa sang trái:
A. Giá thiết bị, máy móc sản xuất ra hàng hóa X tăng
B. Giá hàng hóa X tăng
C. Một yếu tố khác
D. Giá hàng hóa X giảm
Câu 29. Hàm cầu của hàng hóa X theo thu nhập được biểu diễn như sau: Q = 70I – 350. Độ co giãn của cầu theo thu nhập tại mức thu nhập I = 15 bằng:
A. 5	B. -1	C. -5	D. 1,5
Câu 30. Theo hình bên, khi giá bằng 10 thì tổng doanh thu bằng:
A. 5	B. 1	C. 0	D. 100
Câu 31. Hàm sản xuất của doanh nghiệp X có dạng: Q = K0,7L0,4. Có thể kết luận doanh nghiệp này có:
A. Năng suất tăng dần theo quy mô	B. Năng suất giảm dần theo quy mô
C. Năng suất không đổi theo quy mô	D. Không phải các phương án trên
Câu 32. Các yếu tố sản xuất cố định là:
A. Các yếu tố phụ thuộc vào mức sản lượng
B. Các yếu tố tác động vào mức sản lượng
C. Các yếu tố không phụ thuộc vào mức sản lượng
D. Không phải các phương án trên
Câu 33. Theo hình bên, khi giá bằng 4 thì tổng doanh thu bằng:
A. 0	B. 80	C. 8	D. 1
Câu 34. Một đường cầu nằm ngang có độ co giãn của cầu theo giá:
A. Bằng 0	B. Nhỏ hơn 1	C. Lớn hơn 1	D. Bằng vô cùng
Câu 35. Một hãng độc quyền có đường cầu Q= 15-P , có chi phí bình quân ATC = Q/2 + 3/Q. Để tối đa hóa lợi nhuận thì hãng sẽ sản xuất tại mức giá và sản lượng:
A. Q=5, P=10	B. Q=10, P=50	C. Q=90, P=60	D. Q=60, P=90
Câu 36. Nhà độc quyền tối đa hóa lợi nhuận bằng cách:
A. Sản xuất số lượng sản phẩm tại mức doanh thu trung bình bằng chi phí cận biên
B. Sản xuất số lượng sản phẩm tại mức doanh thu cận biên bằng chi phí
C. Sản xuất số lượng sản phẩm tại mức doanh thu bằng chi phí cận biên
D. Sản xuất số lượng sản phẩm tại mức doanh thu cận biên bằng chi phí cận biên
Câu 37. Nếu thu nhập tăng lên 6% dẫn đến lượng cầu giảm 12%, co giãn của cầu theo thu nhập bằng:
A. 0,05	B. 0,5	C. 0,55	D. -2
Câu 38. Nếu thu nhập tăng lên 8% dẫn đến sự gia tăng 4% của lượng cầu, co giãn của cầu theo thu nhập bằng:
A. -1	B. -5	C. -15	D. 0,5
Câu 39. Loại hàng hóa mà người tiêu dùng không phải trả tiền mà vẫn được sử dụng, không bị loại trừ khỏi sự tiêu dùng, gọi là:
A. Hàng hóa tư nhân	B. Hàng hóa công cộng
C. Hàng hóa hỗn hợp	D. Không phải ý nào trên
Câu 40. Đường cầu có dạng: P = 90 – Q; đường cung có dạng: P = Q + 10. Điểm cân bằng là:
A. Q = 450, P = 550	B. Q = 550, P = 450	C. Q = 40, P = 50	D. Q = 450, P = 500
------------------------ HẾT ------------------------
| TRƯỜNG ĐẠI HỌC ĐIỆN LỰC  ─────────    MÃ ĐỀ: 102     | ĐỀ KIỂM TRA THÚC HỌC PHẦN  Học phần: Kinh tế vi mô   Hình thức thi: Trắc nghiệm   Thời gian làm bài: 40 phút    |
NỘI DUNG ĐỀ THI
Câu 1. Một thị trường cạnh tranh hoàn hảo có hàm cung và hàm cầu như sau:(S) : Qs = Ps – 8; (D) : Qd = 90 – Pd . Giá và sản lượng tại điểm cân bằng:
A. P=31, Q=39	B. P=49, Q=41	C. P=41, Q=49	D. P=39, Q=31
Câu 2. Yếu tố nào dưới đây gây ra sự dịch chuyển của đường cung:
A. Cải tiến công nghệ sản xuất	B. Chi phí sản xuất đầu vào giảm
C. Chính phủ giảm thuế doanh nghiệp	D. Cả 3 phương án trên
Câu 3. Một nền kinh tế có đường giới hạn năng lực sản xuất được biểu diễn bằng phương trình sau: 4X + 5Y = 180. Đường giới hạn năng lực sản xuất trên cho biết:
A. Để sản xuất thêm 1 đơn vị Y phải từ bỏ sản xuất 250 đơn vị X
B. Để sản xuất thêm 1 đơn vị X phải từ bỏ sản xuất 2500 đơn vị Y
C. Để sản xuất thêm 1 đơn vị Y phải từ bỏ sản xuất 1,25 đơn vị X
D. Để sản xuất thêm 1 đơn vị X phải từ bỏ sản xuất 25 đơn vị Y
Câu 4. Một hãng độc quyền có đường cầu Q= 2500 - P , có hàm chi phí bình quân AVC = 4Q + 2200/Q + 1000 . Tổng của thặng dư tiêu dùng và thặng dư sản xuất bằng:
A. 12357	B. 21375	C. 13275	D. 123750
Câu 5. Điều nào dưới đây là tuyên bố thực chứng:
A. Tôi cho là: Tiền thuê nhà nên thấp
B. Tôi cho rằng: Việc hạn chế cung nhà ở là điều nên thực hiện
C. Tiền thuê nhà thấp sẽ hạn chế cung nhà ở, theo các kết quả số liệu, thông tin nghiên cứu
D. Không phải phương án nào trên
Câu 6. Nếu một người ra quyết định bằng cách so sánh lợi ích cận biên với chi phí cận biên của sự lựa chọn, anh ta phải:
A. Chọn quyết định khi mà lợi ích cận biên lớn hơn chi phí cận biên
B. Chọn quyết định khi mà lợi ích cận biên nhỏ hơn chi phí cận biên
C. Chọn quyết định khi lợi ích cận biên bằng chi phí cận biên
D. Không phải phương án nào trên
Câu 7. Theo hình bên, nếu giá tăng từ P1 lên P2 thì thặng dư tiêu dùng:
A. Giảm một lượng là e+d	B. Tăng một lượng là e+d
C. Giảm một lượng là f+e+d	D. Tăng một lượng là f+e+d
Câu 8. Co giãn của cầu theo giá là -0,5, giá giảm 1% thì:
A. Lượng cầu tăng 0,5%	B. Lượng cầu tăng gấp 1 lần
C. Lượng cầu giảm 0,5%	D. Không phải phương án nào trên
Câu 9. Năng suất cận biên của một yếu tố sản xuất là:
A. Số sản phẩm tăng thêm từ việc sử dụng thêm 1 đơn vị yếu tố sản xuất đó
B. Số sản phẩm tăng thêm từ việc bỏ đi 1 đơn vị yếu tố sản xuất đó
C. Số sản phẩm tăng đột biến từ việc bỏ đi 1 đơn vị yếu tố sản xuất đó
D. Số sản phẩm tăng đột biến từ việc sử dụng thêm 1 đơn vị yếu tố sản xuất đó
Câu 10. Nếu giá là 15đ thì lượng cung là 480chiếc/ngày; nếu giá là 12đ thì lượng cung là 420chiếc/ngày. Độ co giãn của cung theo giá xấp xỉ bằng:
A. 2	B. 1	C. 6	D. 0,6
Câu 11. Lượng cầu giảm có nghĩa là:
A. Di chuyển phía dưới (bên phải) dọc theo đường cung
B. Di chuyển phía trên (bên phải) dọc theo đường cung
C. Di chuyển phía dưới (bên trái) dọc theo đường cầu
D. Di chuyển phía trên (bên trái) dọc theo đường cầu
Câu 12. Khi các nhà kinh tế sử dụng từ ”cận biên” họ ám chỉ:
A. Vừa đủ	B. Bổ sung 1 đơn vị lượng
C. Giảm bớt	D. Không phải phương án nào trên
Câu 13. Đối với một DN trong một ngành cạnh tranh hoàn hảo, thì vấn đề nào dưới đây không thể quyết định được:
A. Giá bán sản phẩm	B. Sản xuất như thế nào
C. Số lượng các yếu tố sản xuất	D. Số lượng sản phẩm sản xuất
Câu 14. Đường cung dịch chuyển sang trái có nghĩa là:
A. Lượng cung ứng với mỗi mức giá không đổi
B. Lượng cung ứng với mỗi mức giá giảm xuống
C. Lượng cung ứng với mỗi mức giá tăng lên
D. Không phải phương án nào trên
Câu 15. Công nghệ sản xuất xe máy tiên tiến hơn sẽ làm cho:
A. Đường cung dịch chuyển sang bên phải	B. Đường cung dịch chuyển sang bên trái
C. Đường cung di chuyển dọc sang bên phải	D. Đường cung di chuyển dọc sang bên trái
Câu 16. Đường cầu dịch chuyển sang phải có nghĩa là:
A. Lượng cầu ứng với mỗi mức giá không đổi
B. Lượng cầu ứng với mỗi mức giá giảm xuống
C. Lượng cầu ứng với mỗi mức giá tăng lên
D. Không phải phương án nào trên
Câu 17. Cho hàm cung và hàm cầu của hàng hóa X như sau: (S) : Ps = 20 + 0,5Qs ; (D) : Pd = 80 – Qd. Khi chính phủ áp đặt mức giá P = 50, hàng hóa trên thị trường sẽ:
A. Dư thừa 30	B. Thiếu hụt 3001	C. Dư thừa 3000	D. Thiếu hụt 3000
Câu 18. Trình độ công nghệ, dây chuyền máy móc sản xuất…. là loại nguồn lực:
A. Kỹ thuật công nghệ	B. Tài nguyên
C. Lao động	D. Vốn
Câu 19. Chi phí cố định là:
A. Chi phí thay đổi khi tăng hoặc giảm mức sản lượng
B. Chi phí không đổi khi tăng hoặc giảm mức sản lượng
C. Chi phí thay đổi khi thay đổi mức sản lượng
D. Không phải các phương án trên
Câu 20. Khi giá gas tăng lên 6% thì lượng cầu đối với bếp gas giảm 3%. Độ co giãn chéo giữa bếp gas và gas bằng:
A. 6	B. 3	C. 4	D. -0,5
Câu 21. Nếu co giãn của cầu theo giá bằng 0, khi giảm giá thì:
A. Lượng cầu tăng	B. Lượng cầu giảm
C. Lượng cầu không thay đổi	D. Không phải phương án nào trên
Câu 22. Để tối đa hóa lợi nhuận, doanh nghiệp độc quyền nên sản xuất ở mức sản lượng:
A. MC = MR	B. Không câu nào đúng
C. MC > MR	D. MC < MR
Câu 23. Khả năng tối đa hóa lợi nhuận bằng việc đặt giá là:
A. Một đặc trưng cơ bản của độc quyền
B. Một đặc trưng cơ bản của cạnh tranh
C. Một đặc trưng cơ bản của cạnh tranh độc quyền
D. Không có đáp án đúng
Câu 24. Đường cung thẳng đứng:
A. Có độ co giãn của cung theo giá bằng vô cùng
B. Có độ co giãn của cung theo giá bằng 1
C. Có độ co giãn của cung theo giá bằng 2
D. Có độ co giãn của cung theo giá bằng 0
Câu 25. Một nền kinh tế có đường giới hạn năng lực sản xuất được biểu diễn bằng phương trình sau: X + 2Y = 100. Đường giới hạn năng lực sản xuất trên minh họa:
A. Chi phí cơ hội tăng dần	B. Chi phí cơ hội giảm dần
C. Chi phí cơ hội không đổi	D. Không phải phương án nào trên
Câu 26. Hàm tổng chi phí ngắn hạn của một công ty được cho bởi phương trình: TC = 190 + 53Q (đơn vị tính 10.000). Nếu sản xuất 100.000 đvsp, Chi phí biên mỗi đvsp là:
A. 3,5	B. 530	C. 35	D. 53
Câu 27. Cho hàm sản xuất: Q = 2K(L-2). Hàm năng suất biên của các yếu tố K và L là :
A. MPk=3L-4, MPl=2K	B. MPk=2L-4, MPl=2K	C. MPk=2K, MPl=2L-4	D. MPk=2L-4, MPl=3K
Câu 28. Một tuyên bố chuẩn tắc là tuyên bố:
A. Mang tính khách quan
B. Cần phải như thế nào
C. Căn cứ theo các số liệu, thông tin khách quan
D. Không phải phương án nào trên
Câu 29. Nếu Px = 10 và Py = 20 và I = 1000 thì đường ngân sách có dạng:
A. Y= 40 - 4.X	B. Y= 40 - 1/4.X	C. Y= 40 - 1/5.X	D. Y= 50 - 1/2.X
Câu 30. Thặng dư của người tiêu dùng trên thị trường là:
A. Diện tích của phần nằm trên đường cầu thị trường và phía dưới giá thị trường của hàng hóa
B. Diện tích của phần nằm dưới đường cầu thị trường và phía trên giá thị trường của hàng hóa
C. Có thể cả hai phương án trên
D. Không phải phương án nào trên
Câu 31. Hàm cung sản phẩm X cho bởi phương trình sau: PS = 65 + 5Q. Độ co giãn của cung theo giá tại mức giá P = 150 bằng:
A. 167,74	B. 17,467	C. 1,7647	D. 1674,7
Câu 32. Khi có dự án công viên cây xanh, người dân sống ở quanh đó được lợi về cảnh quan và không khí, đó là điển hình của:
A. Phân phối thu nhập không công bằng	B. Độc quyền
C. Ngoại ứng tích cực	D. Cung cấp hàng hóa và dịch vụ công cộng
Câu 33. Đường cầu có dạng: P = 200 – 4Q; đường cung có dạng: P = 5Q + 20. Điểm cân bằng là:
A. Q = 450, P = 550	B. Q = 550, P = 450	C. Q = 20, P = 120	D. Q = 450, P = 500
Câu 34. Công nghệ sản xuất ô tô tiên tiến hơn sẽ làm cho:
A. Đường cung di chuyển dọc sang bên trái	B. Đường cung dịch chuyển sang bên trái
C. Đường cung dịch chuyển sang bên phải	D. Đường cung di chuyển dọc sang bên phải
Câu 35. Đường cung thẳng đứng:
A. Có độ co giãn của cung theo giá bằng vô cùng
B. Có độ co giãn của cung theo giá bằng 0
C. Có độ co giãn của cung theo giá bằng 1
D. Không có phương án nào trên đúng
Câu 36. Cầu tăng có nghĩa là:
A. Đường cung di chuyển phía dưới (bên phải)
B. Đường cung di chuyển phía dưới (bên trái)
C. Đường cầu di chuyển phía trên (bên trái)
D. Đường cầu di chuyển phía trên (bên phải)
Câu 37. Không nắm được trình độ công nghệ, không có dây chuyền máy móc sản xuất…. là doanh nghiệp đang thiếu hụt loại nguồn lực:
A. Kỹ thuật công nghệ	B. Vốn
C. Lao động	D. Tài nguyên
Câu 38. Chi phí đầu vào để sản xuất ra hàng hóa X tăng lên làm cho:
A. Đường cung hàng hóa X dịch chuyển sang phải
B. Đường cung hàng hóa X di chuyển dọc sang bên trái
C. Đường cung hàng hóa X di chuyển dọc sang bên phải
D. Đường cung hàng hóa X dịch chuyển sang trái
Câu 39. Hàm sản xuất sản phẩm của một doanh nghiệp là: Q = L2 + K2 - KL (Q là sản lượng; L là số lao động; K là số vốn). Năng suất biên của lao động (MPL) và vốn (MPK):
A. MPk=2L-4, MPl=3K	B. MPl=2L-K, MPk =2K-L
C. MPk=2L-4, MPl=2K	D. MPk=2K, MPl=2L-4
Câu 40. Khi giá của hàng hóa được biểu diễn trên trục tung giảm thì đường ngân sách:
A. Thoải hơn	B. Dốc hơn
C. Có thể thoải, có thể dốc hơn	D. Không phải phương án nào trên
------------------------ HẾT ------------------------
| TRƯỜNG ĐẠI HỌC ĐIỆN LỰC  ─────────    MÃ ĐỀ: 103     | ĐỀ KIỂM TRA THÚC HỌC PHẦN  Học phần: Kinh tế vi mô   Hình thức thi: Trắc nghiệm   Thời gian làm bài: 40 phút    |
NỘI DUNG ĐỀ THI
Câu 1. Nếu cầu ít co giãn, muốn tăng doanh thu thì phải:
A. Giảm giá	B. Tăng giá
C. Giữ nguyên giá	D. Không có phương án nào trên đúng
Câu 2. Đường ngân sách biểu diễn:
A. Các tập hợp hàng hóa khi người tiêu dùng chi hết ngân sách của mình
B. Các tập hợp hàng hóa khi người tiêu dùng chi một phần ngân sách của mình
C. Các tập hợp hàng hóa khi người tiêu dùng chi vượt ngân sách của mình
D. Không phải phương án nào trên
Câu 3. Tổng chi phí là:
A. Chi phí cố định cộng với chi phí biến đổi trung bình
B. Chi phí cố định trung bình cộng với chi phí biến đổi
C. Chi phí cố định cộng với chi phí biến đổi
D. Không phải các phương án trên
Câu 4. Cho biểu cung, cầu về sản phẩm X như sau:
Phương trình đường cung và đường cầu của sản phẩm X là Ps=2+Q, Pd=50-2Q
Nếu nhà nước áp giá là 14 nghìn đ/sp thì doanh thu của nhà sản xuất là
A. 6 nghìn đ	B. 1 nghìn đ	C. 8 nghìn đ	D. 168 nghìn đ
Câu 5. Một đường đồng lượng cho biết:
A. Các kết hợp vốn và lao động khác nhau để sản xuất một lượng sản phẩm đầu ra cố định
B. Các kết hợp vốn và lao động khác nhau để sản xuất một lượng sản phẩm đầu ra khác nhau
C. Các kết hợp vốn và lao động giống nhau để sản xuất một lượng sản phẩm đầu ra cố định
D. Không phải các phương án trên
Câu 6. Hình bên minh họa thị trường gas. Lúc đầu, điểm cân bằng là điểm 1. Nếu chính phủ đánh thuế vào nhà cung cấp gas thì điểm cân bằng mới là:
A. 5	B. 6	C. 8	D. 2
Câu 7. Một nền kinh tế có đường giới hạn năng lực sản xuất được biểu diễn bằng phương trình sau: 2X2 + Y2 = 225. Trong đó X là hàng hóa nông nghiệp còn Y là hàng hóa công nghiệp. Có thể nhận xét gì về kết hợp hàng hóa X = 8 và Y = 6
A. Nền kinh tế không có khả năng sản xuất kết hợp hàng hóa này
B. Nền kinh tế có khả năng sản xuất kết hợp hàng hóa này, nhưng không đạt hiệu quả sản xuất
C. Kết hợp sản xuất này là tối ưu
D. Không phải phương án nào trên
Câu 8. Theo hình bên, giá nào gây ra dư cung là:
A. P=4	B. P=10	C. P=2	D. P=6
Câu 9. Đường cầu có dạng: P = 100 – 3Q; đường cung có dạng: P = 3Q + 10. Điểm cân bằng là:
A. Q = 450, P = 500	B. Q = 450, P = 550	C. Q = 550, P = 450	D. Q = 15, P = 55
Câu 10. Một hãng độc quyền có đường cầu Q = 21 – 0,25P. Có hàm chi phí biến đổi VC = 0,5Q2 + 3Q; và chi phí cố định: FC = 115. Thặng dư tiêu dùng và phần mất không do độc quyền gây ra bằng:
A. CS=162, DWL=129.6	B. CS=1620, DWL=126.9
C. CS=1260, DWL=126.9	D. CS=1260, DWL=129.6
Câu 11. Yếu tố nào dưới đây không gây ra sự di chuyển dọc theo đường cung:
A. Cải tiến công nghệ sản xuất	B. Chi phí sản xuất đầu vào giảm
C. Chính phủ giảm thuế doanh nghiệp	D. Cả 3 phương án trên
Câu 12. Hàm sản xuất sản phẩm của một doanh nghiệp là: Q = L2 + K2 - KL (Q là sản lượng; L là số lao động; K là số vốn). Giá các yếu tố đầu vào PK=20; PL=10. Chi phí sản xuất không đổi TC=210. Sản lượng tối ưu :
A. 4,257	B. 4,275	C. 4,752	D. 47,25
Câu 13. Một hãng cạnh tranh hoàn hảo đóng cửa tạm thời nếu tổng doanh thu không đủ bù đắp
A. Chi phí cố định	B. Tổng chi phí
C. Chi phí biến đổi	D. Không có đáp án đúng
Câu 14. Dư thừa hàng hóa trên thị trường tồn tại khi:
A. Giá cao hơn giá cân bằng	B. Giá thấp hơn giá cân bằng
C. Giá bằng với giá cân bằng	D. Không phải phương án nào trên
Câu 15. Rào cản gia nhập thị trường bao gồm:
A. Bằng phát minh sáng chế	B. Đặc quyền kinh doanh của chính phủ
C. Tính kinh tế của quy mô	D. Cả 3 phương án trên
Câu 16. Một nền kinh tế có đường giới hạn năng lực sản xuất được biểu diễn bằng phương trình sau: 2X2 + Y2 = 225. Trong đó X là hàng hóa nông nghiệp còn Y là hàng hóa công nghiệp. Nếu X = 10 thì lượng Y tối đa có thể sản xuất được bằng:
A. Y = 5	B. Y = 25
C. Y=10	D. Không phải phương án nào trên
Câu 17. Độ dốc của cầu theo giá là số âm, điều đó có nghĩa là:
A. Đường cầu là dốc lên
B. Đường cầu là dốc xuống
C. Đường cầu là thẳng đứng so với trục hoành
D. Đường cầu là nằm ngang so với trục hoành
Câu 18. Nếu thu nhập tăng, đường ngân sách sẽ:
A. Dịch chuyển sang trái và song song với đường ngân sách ban đầu
B. Không dịch chuyển
C. Dịch chuyển sang phải và song song với đường ngân sách ban đầu
D. Không phải phương án nào trên
Câu 19. Một hãng cạnh tranh hoàn hảo sẽ có doanh thu sản phẩm cận biên của lao động bằng:
A. Giá bán sản phẩm trừ đi sản phẩm hiện vật cận biên của lao động
B. Giá bán sản phẩm nhân với sản phẩm hiện vật cận biên của lao động
C. Giá bán sản phẩm cộng với với sản phẩm hiện vật cận biên của lao động
D. Giá bán sản phẩm chia cho sản phẩm hiện vật cận biên của lao động
Câu 20. Mỗi xã hội cần phải giải quyết vấn đề kinh tế nào sau đây:
A. Sản xuất cái gì	B. Sản xuất như thế nào
C. Sản xuất cho ai	D. Cả 3 phương án trên
Câu 21. Gọi MUX và MUY là lợi ích cận biên của hàng hóa X và Y; PX và PY là giá của hai loại hàng hóa đó. Công thức nào dưới đây thể hiện tại điểm cân bằng:
A. MUy/MUx=Px/Py	B. MUx/MUy=Py/Px
C. MUx/MUy=Px/Py	D. Không phải phương án nào trên
Câu 22. Tiền, giấy tờ có giá, tín dụng…. là loại nguồn lực:
A. Lao động	B. Tài nguyên
C. Vốn	D. Tất cả các ý trên
Câu 23. Khi giá cước điện thoại giảm 6% thì lượng cầu đối với máy điện thoại tăng lên 3%. Độ co giãn chéo giữa máy điện thoại và dịch vụ điện thoại bằng:
A. 4	B. 6	C. -0,5	D. 3
Câu 24. Lượng cung giảm được thể hiện:
A. Di chuyển dọc theo đường cung lên trên
B. Di chuyển dọc theo đường cung xuống dưới
C. Dịch chuyển dọc theo đường cung xuống dưới
D. Dịch chuyển dọc theo đường cung lên trên
Câu 25. Một nền kinh tế có đường giới hạn năng lực sản xuất được biểu diễn bằng phương trình sau: X + 2Y = 100. Đường giới hạn năng lực sản xuất trên là:
A. Đường thẳng tuyến tính	B. Đường cong lồi so với gốc tọa độ
C. Đường cong lóm so với gốc tọa độ	D. Không phải phương án nào trên
Câu 26. Thặng dư tiêu dùng được định nghĩa là:
A. Sự chênh lệch giữa lợi ích thu được từ việc tiêu dùng hàng hóa với nỗ lực để mua hàng hóa đó
B. Sự chênh lệch giữa lợi ích thu được từ việc tiêu dùng hàng hóa với chi phí để mua hàng hóa đó
C. Sự chênh lệch giữa lợi ích thu được từ việc tiêu dùng hàng hóa với cơ hội để mua hàng hóa đó
D. Sự chênh lệch giữa cảm nhận thu được từ việc tiêu dùng hàng hóa với chi phí để mua hàng hóa đó
Câu 27. Một nền kinh tế có đường giới hạn năng lực sản xuất được biểu diễn bằng phương trình sau: 2X2 + 3Y2 = 875. Nếu Y = 5 thì lượng X tối đa có thể sản xuất được bằng:
A. X= 1	B. X= 3	C. X= 5	D. X= 20
Câu 28. Lượng cầu giảm được thể hiện:
A. Di chuyển dọc theo đường cầu lên trên
B. Di chuyển dọc theo đường cầu xuống dưới
C. Dịch chuyển dọc theo đường cầu xuống dưới
D. Dịch chuyển dọc theo đường cầu lên trên
Câu 29. Độ dốc (hệ số góc) của đường đồng phí chính là:
A. Tỷ lệ đánh đổi giữa 2 yếu tố sản xuất trên thị trường
B. Là tỷ số giá của cả 2 yếu tố sản xuất
C. Tỷ lệ đánh đổi giữa 2 yếu tố sản xuất trên thị trường và là tỷ số giá của cả 2 yếu tố sản xuất
D. Không phải các phương án trên
Câu 30. Nếu một hãng cạnh tranh hoàn hảo đang sản xuất tại mức sản lượng mà tại đó giá bằng tổng chi phí bình quân thì hãng:
A. Đang lời	B. Đang hòa vốn
C. Đang lỗ	D. Không có đáp án đúng
Câu 31. Co giãn của cầu theo thu nhập là 0,5, thu nhập tăng 1% thì:
A. Lượng cầu tăng 0,5%	B. Lượng cung tăng 0,5%
C. Lượng cung giảm 0,5%	D. Không phải phương án nào trên
Câu 32. Ngoại ứng nào sau đây là tiêu cực:
A. Trồng hoa dọc đường
B. Cải tạo cây xanh
C. Nhà máy đổ chất thải ra sông nơi mọi người dùng làm nước sinh hoạt
D. Giáo dục cộng đồng
Câu 33. Khi giá quít tăng lên 3% thì lượng cầu đối với táo tăng lên 6%. Độ co giãn chéo giữa táo và quít bằng:
A. 0,3	B. 0,4	C. 0,6	D. 2
Câu 34. Chi phí cơ hội của một người cắt tóc mất 50.000đ là:
A. Thời gian đi cắt tóc
B. Việc sử dụng tốt nhất cả thời gian và 50.000 đồng của người đó vào việc khác
C. Việc sử dụng tốt nhất 50.000đ của người đó vào việc khác
D. 50.000 đồng
Câu 35. Lan có thu nhập (I) là 500.00đ để mua truyện (X) với giá 20.000đ/quyển và mua sách (Y) với giá 15.000đ/quyển. Phương trình minh họa đường ngân sách của Lan là:
A. 100.000= 15.000X + 20.000Y	B. 10.000= 20.000X + 15.000Y
C. 10.000= 15.000X + 20.000Y	D. 500.000= 20.000X + 15.000Y
Câu 36. Doanh thu cận biên là:
A. Doanh thu tăng thêm trong tổng giá thành khi bán thêm 1 sản phẩm
B. Doanh thu tăng thêm trong tổng giá vốn hàng bán khi bán thêm 1 sản phẩm
C. Doanh thu tăng thêm trong tổng doanh thu khi bán thêm 1 sản phẩm
D. Không phải các phương án trên
Câu 37. Co giãn của cầu theo giá là -4, giá tăng 1% thì:
A. Lượng cầu tăng gấp 1 lần	B. Lượng tăng giảm 4%
C. Lượng cầu giảm 4%	D. Không phải phương án nào trên
Câu 38. Doanh thu cận biên của một hãng độc quyền bán là:
A. Sự thay đổi tổng doanh thu khi bán thêm nhiều đơn vị sản phẩm
B. Sự thay đổi doanh thu trung bình khi bán thêm 1 đơn vị sản phẩm
C. Sự thay đổi tổng doanh thu cận biên khi bán thêm 1 đơn vị sản phẩm
D. Sự thay đổi tổng doanh thu khi bán thêm 1 đơn vị sản phẩm
Câu 39. Nếu hàm sản xuất có dạng Q = 0,5*(K0,2 )*(L0,5). Khi gia tăng các yếu tố đầu vào cùng tỷ lệ thì:
A. Năng suất giảm theo quy mô	B. Năng suất tăng theo quy mô
C. Năng suất không đổi theo quy mô	D. Không phải các phương án trên
Câu 40. Nhân tố nào sau đây gây ra sự vận động dọc theo đường cầu:
A. Giá của chính hàng hóa đó	B. Giá hàng hóa thay thế
C. Giá hàng hóa bổ sung	D. Cả 3 phương án trên
------------------------ HẾT ------------------------
| TRƯỜNG ĐẠI HỌC ĐIỆN LỰC  ─────────    MÃ ĐỀ: 104     | ĐỀ KIỂM TRA THÚC HỌC PHẦN  Học phần: Kinh tế vi mô   Hình thức thi: Trắc nghiệm   Thời gian làm bài: 40 phút    |
NỘI DUNG ĐỀ THI
Câu 1. Một nền kinh tế có đường giới hạn năng lực sản xuất được biểu diễn bằng phương trình sau: 2X2 + Y2 = 225. Trong đó X là hàng hóa nông nghiệp còn Y là hàng hóa công nghiệp. Đường giới hạn năng lực sản xuất trên là:
A. Đường thẳng tuyến tính	B. Đường cong lồi so với gốc tọa độ
C. Đường cong lõm so với gốc tọa độ	D. Không phải phương án nào trên
Câu 2. Các đường đồng lượng tương ứng với các mức sản lượng lớn hơn:
A. Càng gần gốc tọa độ hơn	B. Càng xa gốc tọa độ hơn
C. Có thể cả 2 phương án trên	D. Không phải các phương án trên
Câu 3. Internet, nguồn tin từ mối quan hệ, tư vấn kinh doanh…. là loại nguồn lực:
A. Lao động	B. Vốn	C. Tài nguyên	D. Thông tin
Câu 4. Co giãn chéo của cầu hàng hóa X theo giá hàng hóa Y là – 1,5, giá của hàng hóa Y tăng 2% thì:
A. Lượng cầu hàng hóa Y tăng 2%	B. Lượng cầu hàng hóa X giảm 2%
C. Lượng cầu hàng hóa X giảm 3%	D. Không phải phương án nào trên
Câu 5. Đối với hàng hóa thứ cấp, khi thu nhập tăng:
A. Đường cầu không dịch chuyển	B. Đường cầu dịch chuyển sang trái
C. Đường cung dịch chuyển sang phải	D. Không phải phương án nào trên
Câu 6. Công nghệ sản xuất laptop tiên tiến hơn sẽ làm cho:
A. Đường cung di chuyển dọc sang bên trái	B. Đường cung dịch chuyển sang bên trái
C. Đường cung di chuyển dọc sang bên phải	D. Đường cung dịch chuyển sang bên phải
Câu 7. Theo hình bên, giá = 10 thì lượng cung là:
A. Q=20	B. Q=30	C. Q=40	D. Q=50
Câu 8. Nếu giá hàng hóa X tăng lên gây ra sự dịch chuyển của đường cầu đối với hàng hóa Y về phía bên phải thì:
A. X và Y là hàng hóa độc lập	B. X và Y là hàng hóa thay thế
C. X và Y là hàng hóa bổ sung	D. Không phải phương án nào trên
Câu 9. Nếu thu nhập tăng 12% dẫn đến lượng cầu giảm 6%, co giãn của cầu theo thu nhập bằng:
A. -0,5	B. 1	C. 1,5	D. 5
Câu 10. Một hãng chấp nhận giá là hãng:
A. Có thể trong 1 số trường hợp tác động đến giá sản phẩm của hãng
B. Không thể tác động đến giá sản phẩm của hãng
C. Cả 2 phương án trên
D. Không phải phương án nào trên
Câu 11. Khi giá thịt bò tăng lên 6% thì lượng cầu đối với thịt lợn tăng lên 3%. Độ co giãn chéo giữa thịt bò và thịt lợn bằng:
A. 3	B. 4	C. 0,5	D. 6
Câu 12. Cầu đối với một hàng hóa sẽ co giãn nhiều hơn giá nếu:
A. Hàng hóa đó có nhiều hàng hóa thay thế	B. Hàng hóa đó có ít hàng hóa thay thế
C. Hàng hóa đó không có hàng hóa thay thế	D. Không có phương án nào trên đúng
Câu 13. Khi doanh nghiệp nguồn lực để xây dựng một cơ sở kinh doanh, nguồn lực đó sẽ không còn để gửi ngân hàng lấy lãi. Ví dụ này minh họa khái niệm:
A. Chi phí cơ hội	B. Sự cân nhắc
C. Sự đánh đổi	D. Không phải phương án nào nói trên
Câu 14. Theo hình bên, tại mức giá là 10 thì:
A. Dư thừa 40	B. Dư thừa 200	C. Thiếu hụt 400	D. Thiếu hụt 200
Câu 15. Hàm chi phí sản xuất ngắn hạn của DN: TC=255+10Q+Q2. Giá đóng cửa sản xuất của DN là
A. 1	B. 15	C. 5	D. 10
Câu 16. Một nền kinh tế đóng là nền kinh tế:
A. Xuất khẩu nhiều hơn nhập khẩu
B. Không có mối liên hệ với các nền kinh tế khác
C. Nhập khẩu nhiều hơn xuất khẩu
D. Không phải phương án nào nói trên
Câu 17. Khi có dự án nhà máy nhiệt điện, người dân sống ở quanh đó gặp nhiều vấn đề về sức khỏe do ô nhiễm không khí, đó là điển hình của:
A. Ngoại ứng tích cực	B. Cung cấp hàng hóa và dịch vụ công cộng
C. Ngoại ứng tiêu cực	D. Phân phối thu nhập không công bằng
Câu 18. Cho phương trình đường cung và đường cầu của sản phẩm X là Ps=2+Q,Pd=50-2Q
Nếu nhà nước áp giá là 14 nghìn đ/sp thì điều gì xảy ra ?
A. Thiếu hụt 6 sp	B. Dư thừa 8x103sp
C. Dư thừa 6x103sp	D. Thiếu hụt 8x103sp
Câu 19. Một nền kinh tế có đường giới hạn năng lực sản xuất được biểu diễn bằng phương trình sau: 2X2 + Y2 = 225. Trong đó X là hàng hóa nông nghiệp còn Y là hàng hóa công nghiệp. Nền kinh tế có khả năng sản xuất kết hợp hàng hóa gồm 10 đơn vị hàng hóa X và 10 đơn vị hàng hóa Y hay không?
A. Không. Vì kết hợp hàng hóa này nằm ngoài khả năng của nền kinh tế
B. Có. Vì kết hợp hàng hóa này nằm trong khả năng của nền kinh tế
C. Có. Vì kết hợp này nằm trên đường giới hạn năng lực sản xuất
D. Không phải phương án nào trên
Câu 20. Năng suất biên của một yếu tố sản xuất biến đổi là:
A. Sản phẩm tăng đột biến trong tổng sản phẩm khi sử dụng thêm một đơn vị YTSX biến đổi, các yếu tố sản xuất còn lại giữ nguyên
B. Sản phẩm tăng thêm trong tổng sản phẩm khi sử dụng thêm một đơn vị YTSX biến đổi, các yếu tố sản xuất cũng thay đổi
C. Sản phẩm tăng đột biến trong tổng sản phẩm khi sử dụng thêm một đơn vị YTSX biến đổi, các yếu tố sản xuất cũng thay đổi
D. Sản phẩm tăng thêm trong tổng sản phẩm khi sử dụng thêm một đơn vị YTSX biến đổi, các yếu tố sản xuất còn lại giữ nguyên
Câu 21. Khoảng cách theo chiều thẳng đứng giữa TC và VC là:
A. AFC	B. ATC	C. FC	D. AVC
Câu 22. Co giãn của cầu theo thu nhập là phần trăm:
A. Thay đổi về giá chia cho phần trăm thay đổi về thu nhập
B. Thay đổi về lượng cầu chia cho phần trăm thay đổi về thu nhập
C. Thay đổi về lượng cầu nhân với phần trăm thay đổi về thu nhập
D. Không có phương án nào trên đúng
Câu 23. Đường cung dịch chuyển sang phải có nghĩa là:
A. Lượng cung ứng với mỗi mức giá không đổi
B. Lượng cung ứng với mỗi mức giá giảm xuống
C. Lượng cung ứng với mỗi mức giá tăng lên
D. Không phải phương án nào trên
Câu 24. Đường ngân sách là:
A. Tập hợp các phối hợp có thể có giữa 2 sản phẩm mà người tiêu thụ có thể mua với giá sản phẩm cho trước khi thu nhập không đổi
B. Tập hợp các phối hợp có thể có giữa 2 sản phẩm mà người tiêu thụ có thể mua với giá sản phẩm cho trước khi thu nhập thay đổi
C. Tập hợp các phối hợp có thể có giữa 2 sản phẩm mà người bán có thể bán với giá sản phẩm cho trước khi thu nhập thay đổi
D. Tập hợp các phối hợp có thể có giữa 2 sản phẩm mà người bán có thể bán với giá sản phẩm cho trước khi thu nhập thay đổi hoặc không đổi
Câu 25. Một hãng độc quyền có đường cầu Q = 54 – P/2 , có hàm chi phí biến đổi bình quân AVC = Q/2 + 3 và có chi phí cố định FC = 95. Lợi nhuận tối đa mà hãng có thể thu được là:
A. 100,5	B. 107,5	C. 105,7	D. 1007,5
Câu 26. Để tối đa hóa lợi nhuận, doanh nghiệp phải:
A. Sản xuất tại mức sản lượng mà tại đó MC > MR
B. Sản xuất tại mức sản lượng mà tại đó MC < MR
C. Sản xuất tại mức sản lượng mà tại đó MC = MR
D. Không phải các phương án trên
Câu 27. Thị trường sản phẩm X có hàm cung và hàm cầu như sau: P = 15 + Qs; P = 85 – Qd. Nếu chính phủ đặt mức giá trần Po = 40 thì xảy ra dư thừa (hay thiếu hụt) bao nhiêu?
A. Thiếu hụt 2000	B. Dư thừa 2001	C. Thiếu hụt 20	D. Dư thừa 2000
Câu 28. Điểm phối hợp tiêu dùng tối ưu giữa 2 sản phẩm X và Y là:
A. Tiếp điểm của đường bàng quan và đường ngân sách
B. Điểm cắt của đường bàng quan và đường ngân sách
C. Có thể cả hai phương án trên
D. Không phải phương án nào trên
Câu 29. Một hãng độc quyền có đường cầu Q = 2.500 – P; Có hàm chi phí biến đổi VC = 3Q2 + 1.000Q; và chi phí cố định: FC = 2.200. Tổng lợi ích xã hội thu được bằng:
A. NSB = 185.203,225	B. NSB = 158.302,225
C. NSB = 185.302,225	D. NSB = 158.203,125
Câu 30. Chi phí đầu vào để sản xuất ra dầu gội đầu Sunsilk giảm xuống sẽ làm cho:
A. Đường cung về dầu gội đầu Sunsilk dịch chuyển sang phải
B. Đường cầu về dầu gội đầu Sunsilk di chuyển dọc sang trái
C. Đường cầu về dầu gội đầu Sunsilk di chuyển dọc sang phải
D. Đường cung về dầu gội đầu Sunsilk dịch chuyển sang trái
Câu 31. Nền kinh tế Mỹ là:
A. Nền kinh tế chỉ huy	B. Nền kinh tế hỗn hợp
C. Nền kinh tế thị trường	D. Nền kinh tế đóng cửa
Câu 32. Nếu MUA = 1/QA; MUB = 1/QB, giá của A là 50đ/sp, giá của B là 400đ/sp và thu nhập của người tiêu dùng là 12.000đ. Để tối đa hoá thoả mãn, người tiêu dùng sẽ mua mỗi loại hàng hoá bao nhiêu?
A. QA = 1,20, QB =5,1	B. QA = 1,02, QB =1,5
C. QA = 1,2, QB =1,5	D. A = 120, QB =15
Câu 33. Phương trình đường đồng phí là:
A. K=TC/Pl - (Pk/Pl)L	B. K=TC/Pk + (Pl/Pk)L
C. K=TC/Pk - (Pl/Pk)L	D. L=TC/Pk - (Pl/Pk)K
Câu 34. Hãng muốn tối đa hóa lợi nhuận thì họ thuê đến số lượng lao động mà:
A. Chi phí thuê thêm lao động lớn hơn doanh thu gia tăng do lao động này tạo ra
B. Chi phí thuê thêm lao động bằng doanh thu gia tăng do lao động này tạo ra
C. Chi phí thuê thêm lao động nhỏ hơn doanh thu gia tăng do lao động này tạo ra
D. Không có phương án nào đúng
Câu 35. Sức mạnh thị trường đề cập tới:
A. Khả năng tạo phúc lợi	B. Khả năng đặt giá
C. Khả năng áp chế	D. Không có đáp án đúng
Câu 36. Công nghệ sản xuất máy nghe nhạc tiên tiến hơn sẽ làm cho:
A. Đường cung di chuyển dọc sang bên phải	B. Đường cung dịch chuyển sang bên trái
C. Đường cung di chuyển dọc sang bên trái	D. Đường cung dịch chuyển sang bên phải
Câu 37. Một nền kinh tế có đường giới hạn năng lực sản xuất được biểu diễn bằng phương trình sau: 2X2 + Y2 = 225. Trong đó X là hàng hóa nông nghiệp còn Y là hàng hóa công nghiệp. Điều gì xảy ra với đường giới hạn năng lực sản xuất khi công nghệ sản xuất của cả hai hàng hóa X và Y đều được cải tiến:
A. Đường giới hạn năng lực sản xuất không đổi
B. Đường giới hạn năng lực sản xuất dịch chuyển ra ngoài
C. Đường giới hạn năng lực sản xuất dịch chuyển vào trong
D. Không phải phương án nào trên
Câu 38. Gọi MUX và MUY là lợi ích cận biên của hàng hóa X và Y; PX và PY là giá của hai loại hàng hóa đó. Công thức nào dưới đây thể hiện tại điểm cân bằng:
A. MUy/MUx=Px/Py	B. MUx/MUy=Py/Px
C. MUx/Px = MUy/Py	D. Không phải phương án nào trên
Câu 39. Lợi ích biên (MU) đo lường:
A. Mức thỏa mãn tăng thêm khi sử dụng thêm 1 đvsp, trong khi các yếu tố khác không đổi
B. Mức thỏa mãn tăng thêm khi sử dụng thêm 1 đvsp, trong khi các yếu tố thay đổi
C. Mức thỏa mãn tăng thêm khi sử dụng thêm đvsp, trong khi các yếu tố khác không đổi
D. Mức thỏa mãn tăng thêm khi sử dụng thêm đvsp, trong khi các yếu tố thay đổi
Câu 40. Giả sử giá thuê lao động là 60.000 đồng/ngày, giá thuê máy móc là 120.000 đồng/ngày. Với tổng chi phí là 1,2 triệu đồng, kết hợp vốn và lao động nào hãng có thể thuê:
A. 10 máy móc và 5 lao động	B. 15 máy móc và 20 lao động
C. 20 máy móc và 15 lao động	D. 5 máy móc và 10 lao động
------------------------ HẾT ------------------------
| TRƯỜNG ĐẠI HỌC ĐIỆN LỰC  ─────────    MÃ ĐỀ: 105     | ĐỀ KIỂM TRA THÚC HỌC PHẦN  Học phần: Kinh tế vi mô   Hình thức thi: Trắc nghiệm   Thời gian làm bài: 40 phút    |
NỘI DUNG ĐỀ THI
Câu 1. Nếu Px = 20 và Py = 20 và I = 1000 thì đường ngân sách có dạng:
A. Y= 50 - X	B. Y= 40 - 1/4.X	C. Y= 40 - 4.X	D. Y= 40 - 1/5.X
Câu 2. Một đường cầu nằm ngang có độ co giãn của cầu theo giá:
A. Bằng 1	B. Bằng 0
C. Bằng vô cùng	D. Không phải phương án nào trên
Câu 3. Đường cung của hãng độc quyền bán là:
A. Không câu nào đúng
B. Trong độc quyền bán có đường cung
C. Trong độc quyền bán có tổ hợp các đường cung
D. Trong độc quyền bán không có đường cung
Câu 4. Hàm sản xuất được cho bởi: Q = K2 + L2 + 2KL - 3K - 2L. Hàm năng suất biên của các yếu tố K và L là:
A. MPk =2K+2L-3, MPl=2L+K-2	B. MPk =K+2L-3, MPl=2L+2K-2
C. MPk =2K+L-3, MPl=2L+2K-2	D. MPk =2K+2L-3, MPl=2L+2K-2
Câu 5. Trong thực tế, cốc bia thứ 4 không mang lại sự thỏa mãn nhiều bằng cốc bia thứ 3. Đây là ví dụ về:
A. Lợi ích cận biên tăng dần	B. Lợi ích cận biên giảm dần
C. Lợi ích cận biên không đổi	D. Không phải phương án nào trên
Câu 6. Co giãn của cung theo giá là thước đo sự phản ứng của:
A. Lượng cầu khi cung thay đổi
B. Lượng cung khi giá của hàng hóa thay đổi
C. Lượng cung khi cầu của hàng hóa thay đổi
D. Không có phương án nào đúng
Câu 7. Cho hàm chi phí biên của DN trong ngắn hạn: MC = 10 + 2Q; Chi phí cố định FC = 255 Giá đóng cửa sản xuất của DN là:
A. 10	B. 15	C. 5	D. 1
Câu 8. Năng suất bình quân của một đơn vị yếu tố sản xuất (YTSX) biến đổi là:
A. Sản phẩm tính cho mỗi đơn vị YTSX biến đổi
B. Sản phẩm tăng thêm tính cho mỗi đơn vị YTSX biến đổi
C. Sản phẩm trung bình tính cho mỗi đơn vị YTSX biến đổi
D. Không phải phương án nào trên
Câu 9. Khi nhà nước đánh thuế vào hàng hóa thì:
A. Chỉ người tiêu dùng chịu thuế
B. Cả người tiêu dùng và người sản xuất chịu thuế phụ thuộc vào độ co giãn của cầu và cung
C. Cả người tiêu dùng và người sản xuất chịu thuế
D. Chỉ người sản xuất chịu thuế
Câu 10. Theo hình bên, đường cầu của hàng hóa X lúc đầu là D2. Nếu hàng hóa Y là hàng hóa thay thế của hàng hóa X và giá hàng hóa Y tăng thì:
A. D2 di chuyển tới D	B. D2 di chuyển tới E
C. D2 di chuyển tới C	D. D2 di chuyển tới B
Câu 11. Theo hình bên, giá nào gây ra dư cầu là:
A. P=6	B. P=4	C. P=10	D. P=8
Câu 12. Đối với hàng hóa thứ cấp, khi thu nhập giảm:
A. Đường cầu không dịch chuyển	B. Đường cung dịch chuyển sang trái
C. Đường cầu dịch chuyển sang phải	D. Không phải phương án nào trên
Câu 13. Hàng hóa nào sau đây là hàng hóa công cộng thuần túy:
A. Ô tô	B. Laptop	C. Quốc phòng	D. Bộ bàn ghế
Câu 14. Co giãn của cầu theo giá là -5, giá tăng 1% thì:
A. Lượng cầu tăng gấp 1 lần	B. Lượng cầu tăng 5%
C. Lượng cầu giảm 5%	D. Không phải phương án nào trên
Câu 15. Một thị trường độc quyền bán:
A. Chỉ có một hãng duy nhất	B. Có nhiều hãng
C. Có 1 số lượng nhỏ các hãng	D. Không có đáp án đúng
Câu 16. Một hãng độc quyền có đường cầu Q = 2.500 - P. Có hàm chi phí biến đổi VC = 2Q2 + 1.000Q; và chi phí cố định: FC = 2.200. Chính phủ đánh thuế t = 6/sp bán ra, lợi nhuận lớn nhất mà hãng độc quyền thu được sau khi đã nộp thuế bằng:
A. 18308	B. 183803	C. 18303	D. 18383
Câu 17. Hàm cung sản phẩm X cho bởi phương trình sau: PS = 65 + 5Q. Độ co giãn của cung theo giá trong khoảng P = 90 đến P = 120 bằng:
A. 2,625	B. 265,2	C. 2256	D. 22,65
Câu 18. Chính phủ đặt giá trần đối với xăng dầu sẽ dẫn đến:
A. Buôn lậu xăng dầu qua biên giới nếu giá xăng dầu cao hơn giá thị trường
B. Nhập lậu xăng dầu qua biên giới nếu giá xăng dầu thấp hơn giá thị trường
C. Buôn lậu xăng dầu qua biên giới nếu giá xăng dầu thấp hơn giá thị trường
D. Không phải phương án nào trên
Câu 19. Một hãng nên đóng cửa sản xuất nếu giá
A. Lớn hơn chi phí biến đổi trung bình tối thiểu
B. Nhỏ hơn chi phí biến đổi trung bình tối thiểu
C. Bằng chi phí biến đổi trung bình tối thiểu
D. Không có đáp án đúng
Câu 20. Tỷ lệ thay thế kỹ thuật cận biên được đo lường bởi độ dốc của:
A. Đường đồng phí	B. Đường ngân sách	C. Đường bàng quan	D. Đường đồng lượng
Câu 21. Một đường cầu thẳng đứng có độ co giãn của cầu theo giá:
A. Nhỏ hơn 1	B. Bằng 0	C. Lớn hơn 1	D. Bằng vô cùng
Câu 22. Một nền kinh tế có đường giới hạn năng lực sản xuất được biểu diễn bằng phương trình sau: 4X + 5Y = 180. Đường giới hạn năng lực sản xuất trên cho biết:
A. Lượng X tối đa là 180 và lượng Y tối đa là 900
B. Lượng X tối đa là 360 và lượng Y tối đa là 450
C. Lượng X tối đa là 900 và lượng Y tối đa là 180
D. Lượng X tối đa là 45 và lượng Y tối đa là 36
Câu 23. Chi phí cơ hội của một người đi sửa xe mất 500.000đ là:
A. 500.000 đồng
B. Thời gian đi sửa xe
C. Việc sử dụng tốt nhất 500.000đ của người đó vào việc khác
D. Việc sử dụng tốt nhất cả thời gian và 500.000 đồng của người đó vào việc khác
Câu 24. Hàm tổng chi phí của doanh nghiệp là: TC = Q2 + 2Q +50. Hàm chi phí biến đổi là:
A. Q2 +2Q	B. Q2 +Q	C. Q2	D. Q2 +3Q
Câu 25. Lợi ích tăng thêm khi tiêu dùng thêm một đơn vị sản phẩm gọi là :
A. Lợi ích cận biên	B. Lợi ích thuần	C. Tổng lợi ích	D. Lợi ích đơn vị
Câu 26. Nếu thị trường lao động là cạnh tranh hoàn toàn, lượng lao động được thuê tối đa hóa lợi nhuận khi:
A. MRP(L)=1/W	B. MRP(L)=Q*W	C. MRP(L)=W	D. MRP(L)=L*W
Câu 27. Hàm sản xuất sản phẩm của một doanh nghiệp là: Q = L2 + K2 - KL (Q là sản lượng; L là số lao động; K là số vốn). Giá các yếu tố đầu vào PK=20; PL=10. Chi phí sản xuất không đổi TC=140. Phương án sản xuất tối ưu là:
A. K=5, L=4	B. K=40, L=50	C. K=50, L=40	D. K=40, L=40
Câu 28. Lợi ích cận biên nhỏ hơn chi phí cận biên nghĩa là:
A. MB>MC	B. MB<MC
C. MB=MC	D. Không phải phương án nào trên
Câu 29. Không tiếp cận được các trang web thông tin, thiếu nguồn tin từ mối quan hệ, không được tư vấn kinh doanh…. là doanh nghiệp đang thiếu hụt loại nguồn lực:
A. Tài nguyên	B. Vốn	C. Thông tin	D. Lao động
Câu 30. Nếu giá của thịt bò đang ở điểm cân bằng thì:
A. Lượng cung nhỏ hơn lượng cầu	B. Lượng cung lớn hơn lượng cầu
C. Lượng cung bằng với lượng cầu	D. Không phải phương án nào trên
Câu 31. Nguồn lực của nền kinh tế bao gồm:
A. Lao động	B. Tài nguyên
C. Vốn	D. Tất cả các ý trên
Câu 32. Trong mô hình kinh tế hỗn hợp các vấn đề kinh tế cơ bản được giải quyết:
A. Thông qua thị trường
B. Thông qua các kế hoạch của chính phủ
C. Thông qua thị trường và kế hoạch của chính phủ
D. Không phải phương án nào nói trên
Câu 33. Một nền kinh tế hỗn hợp bao gồm:
A. Cả cơ chế mệnh lệnh và thị trường	B. Cả nội thương và ngoại thương
C. Cả tư nhân và nhà nước	D. Không phải phương án nào nói trên
Câu 34. Trong nền kinh tế thị trường, giá cân bằng được xác định bởi :
A. Tương tác giữa Cung và cầu hàng hóa	B. Tương tác giữa giá và lượng hàng hóa
C. Tương tác giữa người mua và người bán	D. Không phải phương án nào trên
Câu 35. Sự thay đổi % về lượng cầu hàng hóa này do sự thay đổi 1% của giá hàng hóa khác có liên quan là :
A. Co giãn của cầu theo thu nhập
B. Co giãn chéo của cầu
C. Co giãn của cầu theo giá của chính hàng hóa đó
D. Không có phương án nào đúng
Câu 36. Theo hình bên, nếu giá là P2 thì thặng dư tiêu dùng là:
A. F+e	B. F	C. E+d	D. F+e+d
Câu 37. Khi tổng lợi ích giảm, lợi ích biên:
A. Âm và tăng dần	B. Dương và tăng dần
C. Dương và giảm dần	D. Âm và giảm dần
Câu 38. Một nhà sản xuất chi ra khoản tiền TC = 15.000 để mua 2 yếu tố K và L với giá PK = 600, PL = 300. Hàm sản xuất được cho Q = 2K(L-2). Phương án sản xuất tối ưu là:
A. K=12, L=26	B. K=210, L=620	C. K=620, L=210	D. K=260, L=120
Câu 39. Theo hình bên, tại mức giá là 4 thì:
A. Dư thừa 400	B. Dư thừa 200	C. Thiếu hụt 400	D. Thiếu hụt 20
Câu 40. Chi phí đầu vào để sản xuất ra hàng hóa X giảm đi làm cho:
A. Đường cung hàng hóa X dịch chuyển sang trái
B. Đường cung hàng hóa X di chuyển dọc sang bên phải
C. Đường cung hàng hóa X di chuyển dọc sang bên trái
D. Đường cung hàng hóa X dịch chuyển sang phải
------------------------ HẾT ------------------------
`;

  // Explicit 1..40 verified maps so every index is 100% transparent & auditable
  const VERIFIED_ANSWERS = {
    '101': {
      1:'C', 2:'B', 3:'B', 4:'A', 5:'D', 6:'C', 7:'B', 8:'A', 9:'B', 10:'A',
      11:'B', 12:'C', 13:'D', 14:'B', 15:'B', 16:'A', 17:'A', 18:'C', 19:'C', 20:'C',
      21:'A', 22:'D', 23:'A', 24:'C', 25:'C', 26:'C', 27:'D', 28:'A', 29:'D', 30:'D',
      31:'A', 32:'C', 33:'B', 34:'D', 35:'A', 36:'D', 37:'D', 38:'D', 39:'B', 40:'C'
    },
    '102': {
      1:'B', 2:'D', 3:'C', 4:'D', 5:'C', 6:'A', 7:'A', 8:'A', 9:'A', 10:'D',
      11:'D', 12:'B', 13:'A', 14:'B', 15:'A', 16:'C', 17:'A', 18:'A', 19:'B', 20:'D',
      21:'C', 22:'A', 23:'A', 24:'D', 25:'C', 26:'D', 27:'B', 28:'B', 29:'D', 30:'B',
      31:'C', 32:'C', 33:'C', 34:'C', 35:'B', 36:'D', 37:'A', 38:'D', 39:'B', 40:'B'
    },
    '103': {
      1:'B', 2:'A', 3:'C', 4:'D', 5:'A', 6:'B', 7:'B', 8:'B', 9:'D', 10:'A',
      11:'D', 12:'D', 13:'C', 14:'A', 15:'D', 16:'A', 17:'B', 18:'C', 19:'B', 20:'D',
      21:'C', 22:'C', 23:'C', 24:'B', 25:'A', 26:'B', 27:'D', 28:'A', 29:'C', 30:'B',
      31:'A', 32:'C', 33:'D', 34:'B', 35:'D', 36:'C', 37:'C', 38:'D', 39:'A', 40:'A'
    },
    '104': {
      1:'C', 2:'B', 3:'D', 4:'C', 5:'B', 6:'D', 7:'D', 8:'B', 9:'A', 10:'B',
      11:'C', 12:'A', 13:'A', 14:'A', 15:'D', 16:'B', 17:'C', 18:'A', 19:'A', 20:'D',
      21:'C', 22:'B', 23:'C', 24:'A', 25:'D', 26:'C', 27:'C', 28:'A', 29:'D', 30:'A',
      31:'B', 32:'D', 33:'C', 34:'B', 35:'B', 36:'D', 37:'B', 38:'C', 39:'A', 40:'D'
    },
    '105': {
      1:'A', 2:'C', 3:'D', 4:'D', 5:'B', 6:'B', 7:'A', 8:'C', 9:'B', 10:'D',
      11:'B', 12:'C', 13:'C', 14:'C', 15:'A', 16:'B', 17:'A', 18:'C', 19:'B', 20:'D',
      21:'B', 22:'D', 23:'D', 24:'A', 25:'A', 26:'C', 27:'A', 28:'B', 29:'C', 30:'C',
      31:'D', 32:'C', 33:'A', 34:'A', 35:'B', 36:'B', 37:'D', 38:'A', 39:'D', 40:'D'
    }
  };

  // Diagram attachments for each exam's graph questions
  const DIAGRAM_MAP = {
    '101': { 4: D.SHIFT_1, 18: D.SHIFT_2, 30: D.NUMBERS, 33: D.NUMBERS },
    '102': { 7: D.CS },
    '103': { 6: D.TAX_9PTS, 8: D.NUMBERS },
    '104': { 7: D.NUMBERS, 14: D.NUMBERS },
    '105': { 10: D.SHIFT_1, 11: D.NUMBERS, 36: D.CS, 39: D.NUMBERS }
  };

  // Detailed explanations for calculation & key conceptual questions
  const EXPLANATIONS = {
    '101': {
      4: 'Hàng hóa X là hàng thứ cấp nên khi thu nhập tăng, cầu giảm → đường cầu dịch sang trái từ D₂ về D₁. Điểm cân bằng mới là giao của S và D₁ tại điểm C.',
      6: 'Phương trình 2X² + 3Y² = 875 (với X, Y ≥ 0) biểu diễn đường PPF cong lõm so với gốc tọa độ, phản ánh quy luật chi phí cơ hội tăng dần.',
      7: 'Giá X giảm làm người tiêu dùng mua nhiều X hơn và giảm mua Y (đường cầu Y dịch trái) → X và Y là hai hàng hóa thay thế.',
      11: 'Khi cầu ít co giãn (|Ed| < 1), giá P và tổng doanh thu TR biến thiên cùng chiều: tăng giá làm tăng doanh thu (Lưu ý: phương án A "Giảm giá làm giảm doanh thu" cũng đúng bản chất kinh tế).',
      12: 'P = 2500 - Q ⇒ MR = 2500 - 2Q; MC = VC\' = 4Q + 1000. Độc quyền (MR = MC): Qm = 250, Pm = 2250, MC(250) = 2000. Tối ưu xã hội (P = MC): 2500 - Q = 4Q + 1000 ⇒ Qc = 300. DWL = ½ × (2250 - 2000) × (300 - 250) = 6250.',
      16: 'VC = ∫MC dQ = 20Q + Q² ⇒ AVC = 20 + Q. Với Q ≥ 0, AVC đạt cực tiểu bằng 20 tại Q = 0 ⇒ ngưỡng đóng cửa: P = 20, Q = 0.',
      17: 'Phương trình đường đồng phí (K trục tung, L trục hoành): K = TC/Pk - (Pl/Pk)·L ⇒ độ dốc bằng -Pl/Pk.',
      18: 'Đường cầu là D₂ cắt đường cung S tại điểm cân bằng A, chiếu sang hai trục được P₂ và Q₂.',
      20: 'Cân bằng mùa vụ: Qd = Qs ⇒ -3P + 50 = 20 ⇒ P = 10. Chính phủ trợ giá 2 đvt/sp nên giá thực nhận của người sản xuất là Ps = 10 + 2 = 12 ⇒ TR = 12 × 20 = 240.',
      29: 'Tại I = 15 ⇒ Q = 70×15 - 350 = 700. Độ co giãn theo thu nhập: E_I = Q\'(I) × (I/Q) = 70 × (15/700) = 1,5.',
      30: 'Tại P = 10 (cao hơn giá cân bằng 6): Qd = 10, Qs = 50 ⇒ lượng giao dịch thực tế Q = min(10, 50) = 10 ⇒ TR = P × Q = 10 × 10 = 100.',
      31: 'Hàm Cobb-Douglas Q = K^0,7 · L^0,4 có α + β = 0,7 + 0,4 = 1,1 > 1 ⇒ hiệu suất (năng suất) tăng dần theo quy mô.',
      33: 'Tại P = 4 (thấp hơn giá cân bằng 6): Qs = 20, Qd = 40 ⇒ lượng giao dịch thực tế bị giới hạn bởi lượng cung Q = 20 ⇒ TR = 4 × 20 = 80.',
      35: 'P = 15 - Q ⇒ MR = 15 - 2Q. TC = ATC × Q = Q²/2 + 3 ⇒ MC = Q. Tối đa hóa lợi nhuận: MR = MC ⇔ 15 - 2Q = Q ⇒ Q = 5, P = 10.',
      40: 'Cân bằng: 90 - Q = Q + 10 ⇔ 2Q = 80 ⇒ Q = 40, P = 50.'
    },
    '102': {
      1: 'Ps = Pd = P ⇒ P - 8 = 90 - P ⇔ 2P = 98 ⇒ P = 49, Q = 41.',
      3: '4X + 5Y = 180 ⇒ X = 45 - 1,25Y. Để tăng thêm 1 đơn vị Y phải hy sinh 5/4 = 1,25 đơn vị X.',
      4: 'P = 2500 - Q ⇒ MR = 2500 - 2Q. TC = 4Q² + 1000Q + 2200 ⇒ MC = 8Q + 1000. MR = MC ⇒ Q = 150, P = 2350, MC(150) = 2200. CS = ½(2500 - 2350)×150 = 11.250; PS = (2350 - 2200)×150 + ½(2200 - 1000)×150 = 112.500 ⇒ CS + PS = 123.750.',
      7: 'Tại P₁, CS = f + e + d. Khi giá tăng lên P₂, CS chỉ còn vùng f ⇒ thặng dư tiêu dùng giảm đi phần diện tích (e + d).',
      10: 'Co giãn khoảng: Es = [(420 - 480)/450] / [(12 - 15)/13,5] = (-60/450) / (-3/13,5) = 0,6.',
      17: 'Tại P = 50: 50 = 20 + 0,5Qs ⇒ Qs = 60; Pd = 50 ⇒ Qd = 80 - 50 = 30. Cung vượt cầu: Qs - Qd = 60 - 30 = 30 (Dư thừa 30).',
      26: 'MC = d(TC)/dQ = (190 + 53Q)\' = 53.',
      27: 'Q = 2K(L - 2) = 2KL - 4K ⇒ MPk = ∂Q/∂K = 2L - 4; MPl = ∂Q/∂L = 2K.',
      29: '10X + 20Y = 1000 ⇔ Y = 50 - 0,5X.',
      31: 'Ps = 65 + 5Q ⇒ Q = 0,2P - 13. Tại P = 150 ⇒ Q = 17. Es = Q\'(P) × (P/Q) = 0,2 × (150/17) ≈ 1,7647.',
      33: '200 - 4Q = 5Q + 20 ⇔ 9Q = 180 ⇒ Q = 20, P = 120.',
      39: 'MPl = ∂Q/∂L = 2L - K; MPk = ∂Q/∂K = 2K - L.',
      40: 'Đường ngân sách Y = I/Py - (Px/Py)X có độ dốc tuyệt đối Px/Py. Khi Py giảm thì Px/Py tăng lên ⇒ đường ngân sách dốc hơn.'
    },
    '103': {
      4: 'Tại P = 14: 14 = 2 + Qs ⇒ Qs = 12; 14 = 50 - 2Qd ⇒ Qd = 18. Lượng bán thực tế Q = min(12, 18) = 12 sp ⇒ Doanh thu TR = 14 × 12 = 168 nghìn đ.',
      6: 'Đánh thuế vào nhà cung cấp làm giảm cung → đường cung dịch sang trái/lên trên từ S₀ sang S₁, giao với D₀ tại điểm cân bằng mới là điểm 6.',
      7: 'Thay X = 8, Y = 6 vào 2X² + Y² = 2(64) + 36 = 164 < 225 → điểm nằm bên trong đường PPF (khả thi nhưng chưa hiệu quả).',
      8: 'Điểm cân bằng tại P = 6. Mức giá P = 10 > 6 làm Qs (50) > Qd (10) → gây ra dư cung.',
      9: '100 - 3Q = 3Q + 10 ⇔ 6Q = 90 ⇒ Q = 15, P = 55.',
      10: 'P = 84 - 4Q ⇒ MR = 84 - 8Q; MC = Q + 3. MR = MC ⇒ Qm = 9, Pm = 48, MC(9) = 12. CS = ½(84 - 48)×9 = 162. Tối ưu xã hội (P = MC): 84 - 4Q = Q + 3 ⇒ Qc = 16,2. DWL = ½(48 - 12)×(16,2 - 9) = 129,6.',
      12: 'MPl/MPk = PL/PK ⇔ (2L - K)/(2K - L) = 10/20 = 1/2 ⇒ 4K = 5L. Thay vào 10L + 20K = 210 ⇒ 35L = 210 ⇒ L = 6, K = 7,5 ⇒ Q = 6² + 7,5² - 6×7,5 = 47,25.',
      16: '2(10)² + Y² = 225 ⇒ Y² = 25 ⇒ Y = 5.',
      27: '2X² + 3(5)² = 875 ⇒ 2X² = 800 ⇒ X² = 400 ⇒ X = 20.',
      39: 'Tổng số mũ α + β = 0,2 + 0,5 = 0,7 < 1 ⇒ năng suất giảm dần theo quy mô.'
    },
    '104': {
      4: '%ΔQx = Exy × %ΔPy = (-1,5) × 2% = -3% (giảm 3%).',
      7: 'Dựa vào đồ thị, tại mức giá P = 10 chiếu sang đường cung S và gióng xuống trục hoành được Qs = 50.',
      14: 'Tại P = 10: lượng cung Qs = 50, lượng cầu Qd = 10 ⇒ dư thừa (dư cung) = 50 - 10 = 40.',
      15: 'VC = 10Q + Q² ⇒ AVC = 10 + Q đạt min = 10 tại Q = 0 ⇒ giá đóng cửa bằng 10.',
      18: 'Tại P = 14: Qs = 14 - 2 = 12; Qd = (50 - 14)/2 = 18 ⇒ thiếu hụt 18 - 12 = 6 sp.',
      19: 'Thay X = 10, Y = 10: 2(10)² + 10² = 300 > 225 ⇒ nằm ngoài đường PPF nên không đủ khả năng sản xuất.',
      25: 'P = 108 - 2Q ⇒ MR = 108 - 4Q. VC = Q²/2 + 3Q ⇒ MC = Q + 3. MR = MC ⇒ 5Q = 105 ⇒ Q = 21, P = 66. π = 66×21 - (21²/2 + 3×21 + 95) = 1386 - 378,5 = 1007,5.',
      27: 'Tại giá trần Po = 40: Qs = 40 - 15 = 25; Qd = 85 - 40 = 45 ⇒ thiếu hụt = 45 - 25 = 20.',
      29: 'P = 2500 - Q ⇒ MR = 2500 - 2Q; MC = 6Q + 1000. MR = MC ⇒ 8Q = 1500 ⇒ Qm = 187,5. Tổng lợi ích xã hội NSB = ∫₀^{187,5} (P - MC) dQ = ∫₀^{187,5} (1500 - 7Q) dQ = 1500×187,5 - 3,5×(187,5)² = 158.203,125.',
      32: 'MUA/PA = MUB/PB ⇔ 1/(50·QA) = 1/(400·QB) ⇒ QA = 8·QB. Thay vào 50·QA + 400·QB = 12.000 ⇒ 800·QB = 12.000 ⇒ QB = 15, QA = 120.',
      40: 'Kiểm tra chi phí: 5 máy móc × 120.000 + 10 lao động × 60.000 = 600.000 + 600.000 = 1.200.000 đ (vừa khớp 1,2 triệu).'
    },
    '105': {
      1: '20X + 20Y = 1000 ⇔ Y = 50 - X.',
      4: 'MPk = ∂Q/∂K = 2K + 2L - 3; MPl = ∂Q/∂L = 2L + 2K - 2.',
      7: 'VC = 10Q + Q² ⇒ AVC = 10 + Q ⇒ AVC_min = 10 (tại Q = 0).',
      10: 'Y là hàng thay thế cho X. Giá Y tăng → người tiêu dùng chuyển sang mua X → cầu X tăng → đường cầu dịch phải từ D₂ sang D₃, điểm cân bằng chuyển tới B.',
      11: 'Giá cân bằng P = 6. Khi P = 4 < 6 thì Qd (40) > Qs (20) → xảy ra dư cầu (thiếu hụt).',
      16: 'Sau thuế t = 6/sp: TC_t = 2Q² + 1006Q + 2200 ⇒ MC_t = 4Q + 1006. MR = MC_t ⇔ 2500 - 2Q = 4Q + 1006 ⇒ Q = 249, P = 2251. Lợi nhuận π = 2251×249 - (2×249² + 1006×249 + 2200) = 560.499 - 376.696 = 183.803.',
      17: 'Tại P₁ = 90 ⇒ Q₁ = 5; tại P₂ = 120 ⇒ Q₂ = 11. Co giãn khoảng: Es = [(11 - 5)/8] / [(120 - 90)/105] = (6/8) × (105/30) = 2,625.',
      22: 'Cho Y = 0 ⇒ X_max = 180/4 = 45; cho X = 0 ⇒ Y_max = 180/5 = 36.',
      27: '(2L - K)/(2K - L) = 10/20 ⇒ 4K = 5L. Thay vào 10L + 20K = 140 ⇒ 35L = 140 ⇒ L = 4, K = 5.',
      36: 'Tại mức giá P₂, thặng dư tiêu dùng là diện tích nằm dưới đường cầu và phía trên đường giá P₂ → vùng tam giác f (F).',
      38: 'MPk/PK = MPl/PL ⇔ 2(L - 2)/600 = 2K/300 ⇒ L - 2 = 2K. Thay vào 600K + 300L = 15.000 (⇔ 2K + L = 50) ⇒ 2L - 2 = 50 ⇒ L = 26, K = 12.',
      39: 'Tại P = 4: lượng cung Qs = 20, lượng cầu Qd = 40 ⇒ thiếu hụt = 40 - 20 = 20.'
    }
  };

  /**
   * Build preset decks and initialize global QUIZ_KB lookup engine
   */
  function buildPresetDecksAndKB() {
    if (!global.QuizParser) return [];

    // First parse the 5 exams without KB so we can attach verified keys, diagrams & explanations
    const decks = global.QuizParser.parseExamInput({
      text: RAW_EXAMS_TEXT,
      splitMultiExams: true,
      useKnowledgeBase: false
    });

    // Lookup maps for QUIZ_KB
    const exactStemAndOpts = new Map();
    const stemToEntries = new Map();

    function indexQuestionIntoKB(q) {
      const cleanQText = (q.text || '').replace(/^\[[^\]]+\]\s*/, '');
      const stemFp = global.QuizParser.normalizeFingerprint(cleanQText);
      const normOpts = (q.options || []).map(o => global.QuizParser.normalizeOptionText(o.text));
      const optSig = (q.options || [])
        .map((o, idx) => `${o.label}:${normOpts[idx]}`)
        .join('|');
      const sortedOptSig = [...normOpts].sort().join('|');
      const correctOpt = (q.options || []).find(o => o.label === q.answer);
      const correctOptNorm = correctOpt ? global.QuizParser.normalizeOptionText(correctOpt.text) : '';

      const entry = {
        answer: q.answer,
        correctOptNorm,
        sortedOptSig,
        normOpts,
        explanation: q.explanation || '',
        image: (q.images && q.images[0]) || null
      };

      exactStemAndOpts.set(`${stemFp}::${optSig}`, entry);
      if (!stemToEntries.has(stemFp)) stemToEntries.set(stemFp, []);
      stemToEntries.get(stemFp).push(entry);
    }

    for (const deck of decks) {
      const code = deck.code;
      const ansMap = VERIFIED_ANSWERS[code] || {};
      const imgMap = DIAGRAM_MAP[code] || {};
      const expMap = EXPLANATIONS[code] || {};

      deck.id = `deck_ktvm_${code}`;
      deck.presetId = `ktvm_${code}`;
      deck.title = `Kinh tế vi mô — Mã đề ${code}`;
      deck.subject = 'Kinh tế vi mô (ĐH Điện lực)';
      deck.isPreset = true;

      for (const q of deck.questions) {
        const num = q.number;
        q.id = `q_ktvm_${code}_${num}`;
        if (ansMap[num]) q.answer = ansMap[num];
        if (imgMap[num]) q.images = [imgMap[num]];
        if (expMap[num]) q.explanation = expMap[num];

        indexQuestionIntoKB(q);
      }
    }

    // Expose Knowledge Base for future pasted exams (even with shuffled A/B/C/D!)
    global.QUIZ_KB = {
      registerQuestions(questions) {
        for (const q of (questions || [])) {
          indexQuestionIntoKB(q);
        }
      },
      lookup(question) {
        const cleanQText = (question.text || '').replace(/^\[[^\]]+\]\s*/, '');
        const stemFp = global.QuizParser.normalizeFingerprint(cleanQText);
        const qNormOpts = (question.options || []).map(o => global.QuizParser.normalizeOptionText(o.text));
        const optSig = (question.options || [])
          .map((o, idx) => `${o.label}:${qNormOpts[idx]}`)
          .join('|');

        // 1. Exact stem + exact option order match
        const exact = exactStemAndOpts.get(`${stemFp}::${optSig}`);
        if (exact) return exact;

        // 2. Same stem + shuffled options: require same option set (or >=3/4 shared options)
        // so generic stems like "Nhận định nào sau đây sai?" or "Văn bản nào có hiệu lực cao nhất..." never cross-match wrong options!
        const candidates = stemToEntries.get(stemFp);
        if (candidates && candidates.length > 0) {
          const qSortedSig = [...qNormOpts].sort().join('|');

          // 2a. Exact 4-option set match (any order)
          for (const cand of candidates) {
            if (!cand.correctOptNorm || cand.sortedOptSig !== qSortedSig) continue;
            const matchedOpt = (question.options || []).find(
              o => global.QuizParser.normalizeOptionText(o.text) === cand.correctOptNorm
            );
            if (matchedOpt) {
              return {
                answer: matchedOpt.label,
                explanation: cand.explanation,
                image: cand.image
              };
            }
          }

          // 2b. High option-set overlap (>= 3 shared options, or unique stem with >= 2 shared options)
          const qOptSet = new Set(qNormOpts.filter(Boolean));
          for (const cand of candidates) {
            if (!cand.correctOptNorm) continue;
            const shared = (cand.normOpts || []).filter(x => x && qOptSet.has(x)).length;
            const minRequired = candidates.length === 1 ? 2 : 3;
            if (shared < minRequired) continue;
            const matchedOpt = (question.options || []).find(
              o => global.QuizParser.normalizeOptionText(o.text) === cand.correctOptNorm
            );
            if (matchedOpt) {
              return {
                answer: matchedOpt.label,
                explanation: cand.explanation,
                image: cand.image
              };
            }
          }
        }
        return null;
      }
    };

    // Also build a 6th deduplicated Mega Bank deck from all 5 exams!
    const mergedBank = global.QuizParser.mergeAndDeduplicateDecks(
      decks,
      'Kinh tế vi mô — Ngân hàng tổng hợp (5 mã đề đã lọc trùng)'
    );
    mergedBank.id = 'deck_ktvm_bank';
    mergedBank.presetId = 'ktvm_bank';
    mergedBank.subject = 'Kinh tế vi mô (ĐH Điện lực)';
    mergedBank.isPreset = true;

    return [...decks, mergedBank];
  }

  global.buildPresetDecksAndKB = buildPresetDecksAndKB;
  global.RAW_SAMPLE_EXAM_TEXT = RAW_EXAMS_TEXT;
})(window);
