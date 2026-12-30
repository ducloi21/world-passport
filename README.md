# Hộ Chiếu Số Thế Giới (Digital World Passport) — v1.1

Ứng dụng web tĩnh (HTML/CSS/JS thuần, không cần build) với quả cầu 3D tương tác, tem hộ chiếu nghệ thuật, sổ câu 21 ngôn ngữ và hỗ trợ **PWA offline**.

## Link web trực tuyến (GitHub Pages)
- `https://ducloi21.github.io/world-passport/`

## Tính năng mới trong v1.1
- **PWA offline (`manifest.json`, `icon.svg`, `sw.js` cache `world-passport-v1.1`):** cache toàn bộ app shell + thư viện bản đồ CDN (`d3`, `topojson-client`, `world-atlas`) để mở app, xoay quả cầu, tra Sổ câu và mở Thẻ cứu trợ ngay cả khi bật chế độ máy bay (sau 1 lần tải có mạng).
- **An toàn dữ liệu & quyền riêng tư:** bỏ fallback số khẩn cấp mặc định `112/911` cho nước chưa xác minh; chọn **Quốc tịch** để không gán cứng nhãn visa hộ chiếu Việt Nam; ghi rõ nguồn & ngày rà soát **`12/2026`**; thông báo minh bạch khi nút `Dịch nhanh` gửi địa chỉ tới MyMemory.
- **Sao lưu & Khôi phục `.json`:** xuất/nhập toàn bộ dữ liệu `localStorage` trong tab `Khám phá`.
- **Onboarding 10 giây:** chọn nhanh quốc gia đã đi lần đầu mở (có nút `Bỏ qua`).
- **1 cửa `Xuất & Chia sẻ`:** gom Story 9:16, Hóa đơn ký ức, Trang tem hộ chiếu và Duel Card vào 1 modal có nút `Chia sẻ` (`navigator.share` fallback tải PNG) và công tắc gắn link/QR trung lập về `https://ducloi21.github.io/world-passport/`.

## Cấu trúc mã nguồn
- `index.html`, `styles.css`, `manifest.json`, `icon.svg`, `sw.js`
- `data-i18n.js`, `data-phrases.js`, `data-regions.js`
- `app-core.js`, `app-modals.js`, `app-features.js`, `app-v5.js`, `app-v11.js`

## Cách bật GitHub Pages (chỉ làm 1 lần)
1. Vào **Settings** → **Pages**
2. Ở mục **Build and deployment / Source**, chọn **Deploy from a branch**
3. Chọn nhánh **`main`**, thư mục **`/ (root)`** → bấm **Save**
