# QuizForge — Web Tạo Trắc Nghiệm (Quiz) Tự Động Từ Đề Thi

Ứng dụng web thuần **HTML / CSS / JavaScript** (không cần cài đặt phức tạp), cho phép **vứt thẳng đề thi từ Word / PDF / Web / `.docx`** vào để tự động tách câu hỏi, nhận diện hình vẽ, gán đáp án và làm bài như Quiz chuyên nghiệp.

## 🚀 Cách mở và sử dụng ngay
1. **Chạy trực tiếp không cần cài đặt:** Mở trực tiếp file [`index.html`](./index.html) bằng trình duyệt (Chrome / Edge), hoặc dùng tiện ích **Live Server** trên VS Code.
2. **Tích hợp sẵn kho ngân hàng đề đại học (1.455+ câu hỏi):**
   - **Năng lực số — Mã HP `004547` ĐH Điện lực (200 câu — 5 Chương):** Chia sẵn thành **Trọn bộ 200 câu** và 5 bộ ôn theo từng chương (**Chương 1: Nền tảng CNTT & Công nghệ số**, **Chương 2: Dữ liệu, Internet & Năng lực số**, **Chương 3: Kỹ năng CNTT & Cộng tác số [Word/Docs, Excel/Sheets/Pivot Table, PowerPoint/Presenter View, Google Workspace]**, **Chương 4: An toàn số & Đạo đức số**, **Chương 5: Ứng dụng AI & Sáng tạo nội dung số**) bám sát đề cương EPU & Thông tư `02/2025/TT-BGDĐT`, đủ 200/200 đáp án và lời giải chi tiết.
   - **Pháp luật đại cương (605 câu — Đã gộp trọn bộ Đề cương PL1 + PL2 EPU):** Chia sẵn thành **Trọn bộ 605 câu**, **Trọn bộ Đề cương EPU PL1 + PL2 (270 câu đã lọc trùng)**, **Bộ riêng Đề cương PL1 EPU (160 câu)**, **Bộ riêng Đề cương PL2 EPU (110 câu mới)** và 6 bộ ôn theo từng chương (**Chương 1: Nhà nước**, **Chương 2: Pháp luật**, **Chương 3: Quy phạm & Hệ thống PL**, **Chương 4: Quan hệ pháp luật**, **Chương 5 & 6: Thực hiện PL, VPPL & Pháp chế**, **Chương 7: Các ngành luật Việt Nam**) — đã lọc trùng và thẩm định pháp lý 605/605 đáp án kèm lời giải chi tiết.
   - **Triết học Mác - Lênin (450 câu):** Chia sẵn thành **Trọn bộ 450 câu**, **Chương 1 (70 câu)**, **Chương 2 (190 câu)** và **Chương 3 (190 câu)** — đủ 450/450 đáp án chuẩn.
   - **Kinh tế vi mô (200 câu — 5 mã đề):** `Mã đề 101`, `102`, `103`, `104`, `105` + bộ `Ngân hàng tổng hợp` kèm **đồ thị SVG sắc nét, đáp án chuẩn 40/40 mỗi đề và lời giải chi tiết**.

## ✨ Tính năng nổi bật
- **📥 Vứt đề vào là nhận diện ngay:**
  - Hỗ trợ `Ctrl + V` trực tiếp từ Microsoft Word / Google Docs / Web (giữ nguyên cả **hình ảnh minh họa** và tự động bắt đáp án được **in đậm / gạch chân / tô màu / đánh dấu `*A.`** hoặc dòng `Đáp án: A`).
  - Hỗ trợ kéo thả trực tiếp file **`.docx`**, **`.txt`**, **`.json`**.
  - Tự động lọc bỏ phần khung *Phiếu trả lời*, tiêu đề trường/lớp và tự tách thành nhiều bộ đề nếu file có nhiều `MÃ ĐỀ`.
- **🔑 4 cách gán đáp án linh hoạt khi đề gốc chưa có đáp án:**
  1. Dán nhanh chuỗi đáp án rời (`1C 2B 3B 4A...` hoặc chuỗi chữ liền `CBBAD...`).
  2. Tự khớp với ngân hàng câu hỏi đã giải sẵn (kể cả khi đáp án A, B, C, D bị đảo thứ tự).
  3. Bấm trực tiếp vào phương án `A / B / C / D` trong danh sách câu hỏi hoặc ngay lúc đang luyện tập để lưu đáp án gốc 1-click.
  4. **🤖 AI Giải Đề Tự Động:** Nhập Gemini API Key để AI tự giải và viết lời giải cho mọi đề mới chưa có đáp án.
- **📖 Kho Đọc Đáp Án Sạch (Chỉ Câu hỏi + Đáp án đúng — Không lẫn đáp án nhiễu):**
  - Gom toàn bộ các môn và các bộ đề (kể cả đề tự thêm) vào một khu vực đọc lướt riêng biệt, phân loại rõ **Môn học → Chương / Mã đề** (có chế độ tự động lọc không lặp câu hoặc tách riêng bộ đề trọng tâm EPU `PL1` + `PL2`).
  - Loại bỏ hoàn toàn các phương án sai/gây nhiễu; tự động bung thông minh các câu có đáp án dạng *"Tất cả các đáp án đều đúng"*, *"Cả a và c"*, *"Cả 2 phương án trên"* thành danh sách các mệnh đề đúng cụ thể để đọc thuộc lòng không sợ nhớ nhầm.
  - Hỗ trợ tìm kiếm từ khóa tức thì, chế độ **🙈 Che đáp án để tự nhẩm**, **📋 Copy văn bản sạch** và **🖨️ In / Lưu PDF** đề cương gọn đẹp.
- **🎙️ Chọn đáp án rảnh tay bằng Giọng nói (Mic Tiếng Việt):**
  - Bật nút **🎙️ Bật Mic** (hoặc phím tắt `M`) khi đang làm bài và đọc tự nhiên: *"Chọn A / B / C / D"*, *"Đáp án A..D"*, hoặc chỉ cần đọc *"A / B / C / D"*, *"1 / 2 / 3 / 4"*.
  - Khi chọn **Đúng**, hệ thống tự động chuyển sang câu hỏi tiếp theo; khi chọn **Sai**, hệ thống dừng lại hiển thị đáp án chuẩn & lời giải (hỗ trợ nói *"Câu tiếp"*, *"Quay lại"*, *"Đặt cờ"*, *"Nộp bài"*).
- **⚡ 2 Chế độ làm bài & Phím tắt tốc độ cao:**
  - **Chế độ Luyện tập:** Chọn xong biết Đúng/Sai tức thì + hiện giải thích công thức.
  - **Chế độ Thi thử:** Đếm ngược thời gian (40 phút), đặt cờ xem lại, nộp bài chấm điểm thang 10 và **🔥 Làm lại riêng các câu sai**.
  - **Phím tắt:** `1`-`4` hoặc `A`-`D` để chọn đáp án • `←` `→` chuyển câu • `F` gắn cờ xem lại.
