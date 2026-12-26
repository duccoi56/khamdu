KHAM DƯ — CẨM NANG & CÔNG CỤ PHONG THỦY CHÍNH TÔNG (v27.0 · HOÀN TẤT A–F & VÁ LỖI QA · 100% OFFLINE)
======================================================================================================

Điểm mới ở bản v27.0 (Gói Vá QA 1 & 2):
- Khắc phục hoàn toàn lỗi mất dữ liệu sau khi tải lại trang: saveState() lưu đầy đủ Hồ sơ nhà (homeProfiles), kết quả 63 câu Mini-Quiz, tiến độ 47 Flashcards và toàn bộ cấu hình Tinh Bàn / Mặt Bằng / TTS / La bàn.
- Bảo vệ chống crash khi nhập rỗng/NaN ở Tinh Bàn (getMountainByDeg), Trợ lý 5 Bước (computeAuditSummary), Thước Lỗ Ban (evalLoBan) và Trạch Nhật (chuẩn hóa ngày tháng hợp lệ + bổ sung năm 2025).
- Tôn trọng tuyệt đối lựa chọn Tắt Lưu Niên (0) trên Trợ lý 5 Bước và Báo cáo Khảo sát.
- Nâng cấp Service Worker (lọc riêng yêu cầu GET + fallback offline về ./index.html) và chống kéo cuộn nền trên iOS Safari (.ios-sheet overscroll-behavior: contain).
- Đồng bộ phiên bản v27.0 trong tệp sao lưu JSON và tài liệu hướng dẫn.

Tổng quan toàn bộ tính năng có trong v27.0:
- 21 Chương học chuyên sâu (kèm hộp Ghi nhớ nhanh và trích dẫn ẩn 3 lớp Kinh điển · Drive · Hiệu đính).
- 200 Thuật ngữ chuẩn chữ Hán phồn thể (158/200 thuật ngữ gắn thẻ chạm-giải-nghĩa trực tiếp trong bài).
- 63 câu Mini-Quiz cân bằng đáp án 21/21/21, 47 Thẻ Ghi Nhớ (Flashcards) có bộ lọc "Chỉ ôn chưa thuộc".
- 16 Án lệ (8 cổ điển + 8 đô thị VN) kèm sơ đồ SVG Trước/Sau và nút mở nhanh Tinh Bàn 1 chạm.
- 6 Công cụ tính toán thực chiến (Quái Mệnh Lập Xuân, Thước Lỗ Ban 52.2/42.9/38.8 cm, Tinh Bàn 24 Sơn + Thế Quái + Lưu Niên 2025–2035, Áp Mặt Bằng, Trạch Nhật 2025–2030, Khảo sát Loan Đầu 30 mục) + Trợ lý 5 Bước + Bảng Tra Nhanh 1 Trang + 3 Sơ đồ Trực quan Nhập môn + Lộ trình 30 Ngày.

Hướng dẫn mở nhanh:
- Mở trực tiếp tệp index.html trên trình duyệt, hoặc triển khai thư mục kham-du-v27 lên máy chủ tĩnh/HTTPS và chọn "Thêm vào Màn hình chính" (Add to Home Screen) trên iPhone/iPad để dùng như ứng dụng offline 100%.


=== v27.4 (Hoàn thiện Gói 1 + Gói 2 + Gói 3) ===
- Gói 1: Hiệu đính Thất Tinh Đả Kiếp, Thế Quái Ngũ Hoàng, Chính Thành Môn Thẩm Thị, Tam Sát Tọa Sơn Hiệp Kỷ, Trực Nguy, Thước 38.8cm Bàn thờ, 62 đoạn Markdown thô, 4 preset Án lệ và trọng số So sánh Nhà.
- Gói 2: Xáo trộn cân bằng 63 Quiz (21A/21B/21C), gộp 3 cặp từ điển trùng + thêm 3 thuật ngữ (200 mục chuẩn, phủ 187/200 thẻ), nâng cấp Song Tinh 5 trạng thái + chiều Sinh/Khắc, bồi đắp lý thuyết 14 chương.
- Gói 3: Bổ sung 4 sơ đồ SVG Trước/Sau cho Án lệ cổ điển, tối ưu cắt từ Flashcards, cảnh báo đỏ Đại Không Vong trong Trợ lý 5 Bước, làm sạch 100% mã tệp nội bộ pt_*.pdf.
