# Hộ Chiếu Số Thế Giới (Digital World Passport)

Ứng dụng web tĩnh chạy hoàn toàn trên trình duyệt (1 file `index.html` độc lập, lưu dữ liệu riêng trên máy bằng `localStorage`).

## Tính năng chính
- **Bản đồ hình cầu 3D tương tác:** Kéo xoay bằng 1 ngón, pinch-zoom 2 ngón trên điện thoại, hiển thị 206 cờ ISO đầy đủ, tự hiện tên quốc gia khi zoom (`>= 1.6x`), chế độ **Mở sương bản đồ (Fog of War)** và **Quả cầu đôi 3 màu**.
- **Check-in & Drill-down từng nước:** Đủ **63 tỉnh thành Việt Nam**, **34 tỉnh/khu tự trị/TP Trung Quốc**, tự chọn sẵn `Đã đi` khi mở nước mới.
- **Time-lapse hành trình theo năm:** Tự xoay quả cầu về từng nước theo năm kèm vòng hào quang vàng nhấp nháy.
- **Trang tem hộ chiếu SVG & Thẻ Ký Ức:** Con dấu SVG nghệ thuật theo từng quốc gia, bấm vào từng tem để ghi kỷ niệm và tải ảnh tự nén (~600px).
- **Sổ câu 21 ngôn ngữ:** Đầy đủ nhóm tình huống sân bay, taxi, Wi-Fi, gọi món, khách sạn, mua sắm, hỗ trợ y tế (có phiên âm, nút nghe TTS thông minh và chế độ giơ màn hình lớn).
- **Trước bay & Thực chiến mất mạng:** Checklist tách riêng từng nước (tách hẳn Hàn Quốc vs Nhật Bản), **Thẻ Cứu Trợ Không Mạng 9:16** (địa chỉ bản địa + dịch nhanh + 5 câu mất mạng), **Lá thư gửi bản thân (Time Capsule dấu sáp vàng)**.
- **Xuất ảnh 9:16 sạch đẹp:** **Story bản đồ phẳng Natural Earth**, **Duel Card "So sánh với bạn"**, **Hóa đơn ký ức (Memory Receipt)** — không chứa nhãn biển đảo hay thông tin cá nhân/Zalo trên ảnh xuất ra.
- **Đa ngôn ngữ:** 8 ngôn ngữ giao diện (`VI`, `EN`, `ZH`, `KO`, `JA`, `TH`, `FR`, `ES`) kèm thẻ gợi ý **Welcome to Vietnam** khi dùng ngôn ngữ khác tiếng Việt.

## Cách bật GitHub Pages
1. Vào **Settings** → **Pages** trên repo này.
2. Tại mục **Build and deployment / Source**, chọn **Deploy from a branch**.
3. Chọn nhánh **`main`** và thư mục **`/ (root)`**, sau đó bấm **Save**.
4. Chờ 1–2 phút, ứng dụng sẽ hoạt động tại: `https://ducloi21.github.io/world-passport/`

## Mở rộng thêm mini app sau này
Bạn có thể gộp thêm các mini app độc lập vào từng thư mục con ngay trong repo này, ví dụ:
- `/index.html` — Hộ Chiếu Số Thế Giới
- `/thecao2027/index.html` — Mini app Thẻ Cào 2027 (truy cập qua `https://ducloi21.github.io/world-passport/thecao2027/`)
