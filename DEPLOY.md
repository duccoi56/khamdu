# Hướng dẫn Phát hành Kham Dư v28.23 (100% Static PWA)

Thư mục này đã cấu hình sẵn `_headers` (Cloudflare Pages / Netlify) và `vercel.json` (Vercel) để tối ưu tốc độ tải 145 ảnh WebP và tự động báo cập nhật Service Worker.

## 1. Cloudflare Pages (Khuyên dùng — Miễn phí, băng thông không giới hạn)
1. Vào **Cloudflare Dashboard → Workers & Pages → Create → Pages → Direct Upload**.
2. Kéo thả toàn bộ thư mục `kham-du-v28.20/` (hoặc tải file ZIP lên).
3. Nhấn **Deploy site** — tệp `_headers` sẽ tự động kích hoạt cache bất biến 1 năm cho `/assets/*` và `no-cache` cho `sw.js`.

## 2. Netlify (Kéo thả 30 giây)
1. Mở [app.netlify.com/drop](https://app.netlify.com/drop).
2. Kéo thả thư mục ứng dụng vào khung trình duyệt. Tệp `_headers` tự động có hiệu lực.

## 3. Vercel
1. Chạy `npx vercel --prod` ngay trong thư mục ứng dụng (hoặc kết nối Git repo).
2. Tệp `vercel.json` tự động áp dụng cấu hình cache và bảo mật.

## 4. Kiểm thử nội bộ trước khi phát hành
```bash
node self-test.mjs
npx serve .
```
