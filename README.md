# Hộ Chiếu Số Thế Giới (Digital World Passport)

Ứng dụng web tĩnh (HTML/CSS/JS thuần, không cần build) với quả cầu 3D tương tác, tem hộ chiếu nghệ thuật và bộ công cụ du lịch sinh tồn.

## Link web trực tuyến (GitHub Pages)
Sau khi bật Pages, ứng dụng sẽ chạy tại:
- `https://ducloi21.github.io/world-passport/`

## Cách bật GitHub Pages (chỉ làm 1 lần)
1. Vào **Settings** → **Pages**
2. Ở mục **Build and deployment / Source**, chọn **Deploy from a branch**
3. Chọn nhánh **`main`**, thư mục **`/ (root)`** → bấm **Save**
4. Đợi khoảng 1–2 phút rồi mở lại link phía trên.

## Cấu trúc mã nguồn (đã tách module gọn nhẹ)
- `index.html` — Khung HTML chính & các modal
- `styles.css` — Giao diện Obsidian `#0b0f19` & Champagne Gold `#d4af37`
- `data-i18n.js` — Đa ngôn ngữ giao diện (8 ngôn ngữ: VI, EN, ZH, KO, JA, TH, FR, ES)
- `data-phrases.js` — Sổ câu du lịch 21 ngôn ngữ
- `data-regions.js` — Dữ liệu 206 cờ ISO, 63 tỉnh Việt Nam, 34 tỉnh Trung Quốc, checklist theo nước & số khẩn cấp
- `app-core.js` — Quả cầu 3D tương tác (`d3-geo` + `topojson`), trạng thái `localStorage`, tìm kiếm & bộ lọc
- `app-modals.js` — Modal chi tiết quốc gia/khu vực, Sổ câu & phát âm TTS, đặt lại dữ liệu
- `app-features.js` — Ảnh Story 9:16 bản đồ phẳng, Duel Card, Trang tem hộ chiếu
- `app-v5.js` — Thẻ Cứu Trợ Không Mạng 9:16, Time-lapse phát sáng, Thẻ Ký Ức tem, Hóa đơn ký ức, Time Capsule, Quả cầu đôi & Sương bản đồ

## Mở rộng sau này
Khi cần gộp thêm các mini app khác, chỉ cần tạo thêm thư mục con (ví dụ `/scratch-2027/`, `/vietnam-guide/`...) ngay trong repository này.
