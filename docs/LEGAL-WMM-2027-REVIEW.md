# Lịch rà soát Pháp lý & Độ từ thiên định kỳ (Mốc 07/2027)

Tài liệu này theo dõi các hạng mục cần đối chiếu văn bản gốc trước và ngay sau mốc **01/07/2027** để bảo đảm nội dung trong **Kham Dư v30.0+** luôn chính xác.

## 1. Pháp lý nhà ở, chung cư mini & PCCC (Mốc 01/07/2027)
- **Văn bản cần rà soát lại:**
  - Luật Nhà ở sửa đổi (dự kiến hiệu lực **01/07/2027**) — đặc biệt đối chiếu lại quy định nhà ở nhiều tầng nhiều căn hộ (chung cư mini) tại Chương 15, Chương 20 (Đèn Đỏ #6, Đèn Đỏ #7).
  - Luật PCCC và CNCH 55/2024/QH15 & Sửa đổi 1:2023 QCVN 06:2022/BXD (kiểm tra có thông tư/QCVN thay thế hay sửa đổi bổ sung không).
  - Luật Đất đai 31/2024/QH15 (kiểm tra các nghị định hướng dẫn chuyển mục đích, quy hoạch treo).
- **Vị trí trong mã nguồn:** `data/articles.js` (Chương 15, 16, 20), `data/glossary.js` (`loi-thoat-nan-thu-hai`, `van-cua-chung-cu`), `index.html` (Trợ lý 5 Bước / Đèn Đỏ).

## 2. Độ từ thiên WMM (World Magnetic Model) — Cập nhật định kỳ mỗi 1–2 năm
Giá trị đang dùng (WMM 2026):
- **Hà Nội:** `−1,7°`
- **Đà Nẵng:** `−1,4°`
- **TP.HCM:** `−0,6°`

Khi cập nhật bảng độ từ thiên mới (WMM 2027/2028/2030), kiểm tra đồng bộ tại:
- Nút chọn nhanh thành phố trong công cụ La Kinh (`index.html`).
- Ví dụ giải thích trong `data/articles.js` (Chương 9 §3 & Chương 20 §3).
- Mục `do-tu-thien` trong `data/glossary.js`.

## 3. Quy trình phát hành bản cập nhật mới
1. Cập nhật nội dung & chạy `node bump-version.mjs <major.minor>`.
2. Chạy `node self-test.mjs` (đạt 13/13).
3. Chạy kiểm thử E2E trên máy cục bộ (`npm run serve` rồi `npm run test:e2e`).
4. Triển khai lên Cloudflare Pages / Netlify / Vercel — `MEDIA_CACHE` (`kham-du-plates-v2`) được giữ nguyên nên người dùng không phải tải lại 145 ảnh WebP.
