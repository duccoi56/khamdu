KHAM DƯ — CẨM NANG & CÔNG CỤ PHONG THỦY CHÍNH TÔNG (v32.0 · 145 TRANH KIẾN TRÚC · 100% OFFLINE)
======================================================================================================

Điểm mới ở bản v27.0 (Gói Vá QA 1 & 2):
- Khắc phục hoàn toàn lỗi mất dữ liệu sau khi tải lại trang: saveState() lưu đầy đủ Hồ sơ nhà (homeProfiles), kết quả 63 câu Mini-Quiz, tiến độ 47 Flashcards và toàn bộ cấu hình Tinh Bàn / Mặt Bằng / TTS / La bàn.
- Bảo vệ chống crash khi nhập rỗng/NaN ở Tinh Bàn (getMountainByDeg), Trợ lý 5 Bước (computeAuditSummary), Thước Lỗ Ban (evalLoBan) và Trạch Nhật (chuẩn hóa ngày tháng hợp lệ + bổ sung năm 2025).
- Tôn trọng tuyệt đối lựa chọn Tắt Lưu Niên (0) trên Trợ lý 5 Bước và Báo cáo Khảo sát.
- Nâng cấp Service Worker (lọc riêng yêu cầu GET + fallback offline về ./index.html) và chống kéo cuộn nền trên iOS Safari (.ios-sheet overscroll-behavior: contain).
- Đồng bộ phiên bản v27.0 trong tệp sao lưu JSON và tài liệu hướng dẫn.

Tổng quan toàn bộ tính năng hiện có (v32.0):
- 21 Chương học chuyên sâu (kèm hộp Ghi nhớ nhanh và trích dẫn ẩn 3 lớp Kinh điển · Drive · Hiệu đính).
- 212 Thuật ngữ chuẩn chữ Hán phồn thể (212/212 thuật ngữ đủ trường & gắn thẻ chạm-giải-nghĩa trực tiếp trong bài; 0 mục mồ côi; đã đối chiếu trực tiếp 12/36 tập Drive).
- 64 câu Mini-Quiz (đảo phương án ngẫu nhiên, cân bằng độ dài) + Bài kiểm tra cuối khóa 20 câu + 47 Thẻ Ghi Nhớ (Flashcards, 0 thẻ bị cắt, ≤ 160 ký tự) có bộ lọc "Chỉ ôn chưa thuộc".
- 16 Án lệ (8 cổ điển + 8 đô thị VN) kèm sơ đồ SVG Trước/Sau và nút mở nhanh Tinh Bàn 1 chạm.
- 6 Công cụ tính toán thực chiến (Quái Mệnh Lập Xuân, Thước Lỗ Ban 52.2/42.9/38.8 cm, Tinh Bàn 24 Sơn + Thế Quái + Lưu Niên 2025–2035, Áp Mặt Bằng, Trạch Nhật 2025–2030, Khảo sát Loan Đầu 39 mục (13 mục × 3 loại nhà, đủ 3 mức chi phí)) + Trợ lý 5 Bước + Bảng Tra Nhanh 1 Trang + 3 Sơ đồ Trực quan Nhập môn + Lộ trình 30 Ngày.

Hướng dẫn mở nhanh:
- Mở trực tiếp tệp index.html trên trình duyệt, hoặc triển khai thư mục kham-du-v32.0 lên máy chủ tĩnh/HTTPS và chọn "Thêm vào Màn hình chính" (Add to Home Screen) trên iPhone/iPad để dùng như ứng dụng offline 100%.


=== v31.7 (Sửa triệt để lỗi bung thanh tiêu đề & mất Tabbar trên iOS PWA) ===
- Kiến trúc App-Shell Viewport cố định (#app-shell + #app-scroll): khóa cứng viewport ngoài ở (0, 0), đặt #ios-navbar (top: 0) và #ios-tabbar (bottom: 0) tách biệt khỏi vùng cuộn nội bộ #app-scroll. Loại bỏ triệt để lỗi iOS WebKit kéo lệch position: fixed khi thoát chương sâu hoặc đổi chiều cao DOM.
- Gỡ bỏ hoàn toàn inline mutation nb.style.top / tb.style.bottom trong initIOSFixedChromeGuard cũ và gỡ transform: translate3d(0, 0, 0) gây xung đột backdrop-filter trên Safari/PWA.
- Thống nhất hệ hàm getAppScroller / getAppScrollTop / scrollAppTo / resetAppScroll cho toàn bộ trình đọc, #nav-back-btn, chuyển tab, Quick TOC, thanh tiến độ, Reading Pill, Back-to-top, và Command Palette ⌘K (ngắt quán tính cuộn trước & sau khi đổi DOM).


=== v31.6 (Đợt 1 + Đợt 2 + Đợt 3: Kiểm toán toàn diện, Nâng cấp Thị giác, Slider Án lệ & Tách mô-đun) ===
- Vá lỗi cốt lõi (Đợt 1): Sửa tháng 11 nhuận năm 2033 & biên tháng 12 nhuận trong Lịch Âm (js/lunar-vn.js, 0 lỗi 1901–2099); cache đầy đủ 145 ảnh thumbnail + fallback offline trong Service Worker (sw.js); bổ sung đủ utility CSS còn thiếu (nút đóng 44×44px, Flashcard 210px, banner PWA căn giữa); nâng chuẩn tương phản WCAG AA Dark/OLED (--accent-solid 5.26:1, OLED --bad 6.35:1, đồng bộ Lightbox Giấy gốc); sửa badge "Đang đọc X%" đè tiêu đề mobile, ẩn visibility/aria-hidden cho .ios-sheet đóng, xóa trùng lặp Toast & Progress Bar, cập nhật readMinutes thực tế 21 chương.
- Trải nghiệm Đọc & Điều hướng (Đợt 2): Hợp nhất Command Palette ⌘K / Ctrl+K / / (8 phạm vi, tìm 8 công cụ, phím ↑↓/Enter/Esc, focus trap); thêm Desktop hover popover cho 212 thuật ngữ (#kd-term-popover); neo thanh tiến độ sát y=0 trong Zen Mode; Drop Cap thông minh không tách chữ khỏi nút thuật ngữ (Ch 13); Toast xuống dưới navbar; 6 tab Công cụ gọn 1 hàng trên Desktop; Lịch Trạch Nhật Mobile hiện đủ tên 12 Trực; hiệu ứng mờ mép .kd-scroll-fade.
- Nâng cấp Cao cấp & Kiến trúc (Đợt 3): Slider kéo so sánh Trước → Sau tương tác cho 16 sơ đồ Án lệ (js/before-after.js) + nút chuyển Song song + Lightbox cắt riêng nửa Trước/Sau; đưa dải 4 Lối tắt Thực địa & ô Lọc nhanh 21 chương lên ngay đầu Thư viện; nâng cấp mỹ thuật Bản in Báo cáo Khảo sát A4 WYSIWYG giấy ngà có dấu triện Chu Sa & thanh điểm 70/20/10 (cả Dark/OLED & bản tải .html); tách ~126 KB dữ liệu tĩnh sang data/star-combos.js, data/plates-catalog.js, data/gallery-catalog.js (index.html giảm từ 942 KB còn ~815 KB).


=== v27.4 (Hoàn thiện Gói 1 + Gói 2 + Gói 3) ===
- Gói 1: Hiệu đính Thất Tinh Đả Kiếp, Thế Quái Ngũ Hoàng, Chính Thành Môn Thẩm Thị, Tam Sát Tọa Sơn Hiệp Kỷ, Trực Nguy, Thước 38.8cm Bàn thờ, 62 đoạn Markdown thô, 4 preset Án lệ và trọng số So sánh Nhà.
- Gói 2: Xáo trộn cân bằng 63 Quiz (21A/21B/21C), gộp 3 cặp từ điển trùng + thêm 3 thuật ngữ (200 mục chuẩn, phủ 187/200 thẻ), nâng cấp Song Tinh 5 trạng thái + chiều Sinh/Khắc, bồi đắp lý thuyết 14 chương.
- Gói 3: Bổ sung 4 sơ đồ SVG Trước/Sau cho Án lệ cổ điển, tối ưu cắt từ Flashcards, cảnh báo đỏ Đại Không Vong trong Trợ lý 5 Bước, làm sạch 100% mã tệp nội bộ pt_*.pdf.


=== v28.2 (Gói 1A: hiệu chỉnh Công cụ tính) ===
- Tinh Bàn: Thế Quái giữ nguyên sao 5 (trước đây sai 48/216 bàn). Đả Kiếp nhận đủ 6 cung hướng. Chính/Phụ Thành Môn phân theo số Hà Đồ. Thêm cảnh báo Nhập Tù, Phục Ngâm, Phản Ngâm.
- Vượng suy của sao luận theo Vận 9 đang hành, kể cả với nhà Vận 7, Vận 8 (Tinh Bàn, 81 Tổ hợp, Trợ lý 5 Bước, Báo cáo).
- Ngưỡng Phân Kim thống nhất: lệch từ 3° trở xuống là Hạ Quái; trên 3° đến dưới 6° là Thế Quái; từ 6° trở lên là Không Vong, phải đo lại.
- Trạch Nhật: xét năm phạm tọa trước (Tuế Phá, Thái Tuế, Tam Sát, Ngũ Hoàng), rồi mới xét ngày. Quy 24 Sơn về 12 Chi theo Song Sơn.
- Trợ lý 5 Bước và So sánh 2 Nhà dùng chung một thang 70/20/10. Hồ sơ lưu từ Trợ lý giữ đủ ngày sinh, giới tính và các lỗi đã chấm.
- Lời giải Lưu Niên, Lưu Nguyệt viết riêng cho từng sao.


=== v28.3 (Gói 1B: hiệu đính bài học, thuật ngữ, sơ đồ) ===
- 12 Trực xếp lại theo Hiệp Kỷ Biện Phương Thư quyển 4, 10, 11 và chấm riêng cho dọn về ở, động thổ, khai trương. Công cụ Trạch Nhật có thêm mức "Dùng được" và nói rõ lý do từng ngày bị loại.
- Chương 5: Ngoại sinh Nội phải xét kèm Du Niên; Tĩnh, Động, Biến, Hóa Trạch đếm theo số lớp nhà, không theo số tầng.
- Chương 9: cách định chiều bay của sao, kèm ví dụ tính tay cho hướng Ngọ và hướng Bính.
- Chương 10: bảng 24 sơn hướng Vận 9 do chính công cụ Tinh Bàn sinh ra; Chiếu Thần Vận 9 ở Đông Nam, có ghi dị bản.
- Nhật Phá là giờ xung Chi ngày, tách khỏi Nguyệt Phá. "Tử Hoàng Độc Dược" chuyển về cặp 5–9.
- Sơ đồ 1 ô Tinh Bàn dùng ô có thật; sơ đồ Bát Quái tách số gốc của cung và sao Vận 9 bay tới.


=== v28.4 (Gói 1C: hiệu đính 16 án lệ & vá roleNote Song Tinh) ===
- Vá getStarCombo: khi sao bị sinh là hung tinh thất vận (2, 3, 5, 7), dòng roleNote ghi rõ "sinh trợ hung tinh, làm tăng lực sát" thay vì "vượng/lợi" (khớp cặp 5–9 Tử Hoàng Độc Dược và 5–7).
- Án lệ cổ điển (case-01 đến case-08): đối chiếu lại đúng nguồn Drive về Vận, tọa hướng và diễn biến (Thân Đại Vận 3 tọa Cấn hướng Khôn kiêm Sửu–Mùi 221.5°; Hiệu ảnh Vận 6 tọa Mão hướng Dậu 270°; Nhà ông Hồ Vận 4 58°; Trịnh–Trần Ma Cao Vận 4 131.5°; Mỹ Trân tọa Tốn hướng Càn luận theo hình nhà & mộ họ Tôn tọa Quý hướng Đinh Vận 6; gỡ preset tự gán ở Bưu cục và Đường Sơn).
- Án lệ đô thị VN (case-09 đến case-16): gắn rõ nhãn "Ca minh họa tổng hợp (không phải hồ sơ thật)", hiệu chỉnh lời giải khớp 100% Tinh Bàn preset ở ca 09 (V9 180° Hội Tọa), ca 12 (V9 90° Hội Hướng), ca 14 (V9 225° dùng Đông Bắc 9–9 thay vì Trung Cung 3–6, ghi hạn Lưu Niên 2026).
- Sơ đồ SVG Trước → Sau: sửa lại 4 sơ đồ classic-thandai, classic-loxung (đường đâm hông Ly), classic-ongkhoi (cách nhiệt/thỏa thuận) và office-23 (Đông Bắc 9–9).


=== v28.5 (Gói 1D: dọn mâu thuẫn chéo toàn app) ===
- Đồng bộ mốc Lập Xuân về một chuẩn duy nhất "3–5/2" trên toàn app (0 kết quả "3–4/2").
- Thống nhất quy tắc đo La Kinh: lệch kim "vài độ đến hàng chục độ tùy vật và khoảng cách"; khoảng cách đứng đo "tối thiểu 2 m, tốt nhất 3 m (lùi thêm 1 m số không đổi là đạt)".
- Thống nhất nhãn sao Vận 9 (Sao 6 = Bình hòa, Sao 7 = Hao tổn) giữa VAN9_GRID, STAR_INFO và CS_STARS_VAN9; đồng bộ tổ hợp 3–5 và 4–5 cùng dùng hành Kim tĩnh (bỏ ánh sáng ấm/Hỏa ở 3–5).
- Bỏ khuyên vật phẩm động (chuông 6 ống, đồng hồ quả lắc) tại cung sao 5 và cặp 1–5; tách rõ ánh sáng/thông gió giếng trời (vi khí hậu) với hành Hỏa ở Ch16.
- Sửa Bảng Tra Nhanh bàn thờ sang thước 38.8 cm; tách rõ tủ bếp/tủ áo (42.9 cm) và bàn thờ/tủ thờ (38.8 cm) ở công cụ Lỗ Ban.
- Chỉnh đồng bộ: Quiz 3 Q3 & #17 (3 tầng Minh Đường), Ch2 (5 trục), Ch4 (Bảy Hình Sát, tách nắng Tây), Ch6 (phân biệt 2 phép xem bếp Tam Yếu vs Bát Trạch), Quiz 13 Q2 (thêm Linh Thần), np4/cc2/#85/#132 (thống nhất Xuyên Đường Sát), bt3 (thêm trường hợp nhà hướng Nam Hội Tọa), cmp-water (Loan Đầu trước Huyền Không), Ch19 & Quiz 19 Q3 (tách 0 đồng và chi phí thấp), Ch20 (tách Đèn Đỏ ngoại cảnh và kết cấu), và đồng bộ số đếm thực tế (21 chương, 200 thuật ngữ, 16 án lệ, đối chiếu 12/36 tập Drive).

=== v28.6 (Gói 1E: Nguồn trích dẫn & chữ Hán) ===
- Chữ Hán, chiết tự & chính tả (B-02 → B-14): sửa Hà Đồ ('Nhất lục cộng tông'), Tổ Sơn ('quá hạp 過峽, bác hoán 剝換'), xóa lặp chữ 'tụ tụ', sửa Quái Mệnh (命卦 / 飛宮命卦), bỏ chữ Hán tự chế '覆皮' ở Thông Thủy/Phủ Bì, đổi 水星 thành 向星 (水神), sửa 孤獨風 thành 孤峰煞 (Cô Phong Sát), sửa 810 mm thành cung Nhân Lộc, chuẩn hóa Thiên Môn–Địa Hộ (天門地戶), sửa chiết tự Đấu Ngưu Sát ('kẻ hiếu đấu gặp trâu'), giải nghĩa 'vị toàn' (未全 = chưa trọn vẹn), đổi toàn bộ 'Nhược Quán' → 'Nhược Quan', chuyển 5 thuật ngữ nền tảng (#25, #26, #27, #95, #96) sang nhóm 'Nền tảng'.
- Nguồn trích dẫn & phi mê tín (E-01, E-03 → E-06, E-08 → E-24): loại bỏ tên bài sai ở công cụ Áp Mặt Bằng và 5 chủ đề Đối chiếu (thay bằng Phụ lục 2); xóa 100% dòng 'Chuyên đề:' không tập/trang ở Ch15–Ch21, #198–#200 và UI; tách rõ 'Tổng hợp hiện đại' / 'Quan điểm biên soạn của Kham Dư' cho mục không có cổ thư/Drive; hiệu đính NON_SUPERSTITION_MYTHS (1–5), #99 Tử Bạch Quyết, tổ hợp 8–9 & 4–6, tục ngữ Bạch Hổ, câu 'Hình pháp bất chân', quy ước 70/30, Command Position, Tọa Hung Hướng Cát (Bát Trạch Minh Cảnh), 3 thước Lỗ Ban, Dương Trạch Thập Thư (đời Minh — Vương Quân Vinh), Tứ Thủy Quy Đường (Huy Châu/Giang Nam), bỏ T31.B2 ở Hà Đồ, sửa 12 vị trí lệch trang, bỏ T36.B5 ở Ch9 §2, sửa Ch6 §1 lớp Hiệu đính, dọn trùng lặp lớp Hiệu đính Ch1–Ch18 và bỏ tự dẫn Kham Dư ở Ch20–Ch21.

=== v28.7 (Gói 1F: An toàn & vi khí hậu — Hoàn tất 100% Ưu tiên 1) ===
- G-01: Bổ sung cảnh báo An toàn cháy (cửa ngăn cháy/ngăn khói tách khu để xe tầng 1 với trục cầu thang–giếng trời, không sạc xe điện qua đêm ở lối thoát, đầu báo khói mỗi tầng, lối thoát nạn thứ hai qua ban công/mái; tham chiếu Luật 55/2024/QH15 & QCVN 06:2022/BXD SD1:2023) tại mọi vị trí nhắc giếng trời–cầu thang (Ch16 §1–§3, callout, #168, Quiz 16 Q1, Án lệ 10).
- G-02: Bổ sung an toàn PCCC khu bếp (ưu tiên mặt đá/inox, thớt gỗ/cây xanh chỉ là phụ và phải cách mép bếp ≥30–40 cm, không để khăn/giấy/cây khô sát bếp) ở Ch1, Ch13, Bảng Tra Nhanh và Trợ lý 5 Bước.
- G-03: Bổ sung hướng dẫn bật quạt hút 15–20 phút sau tắm và chừa khe gió dưới cửa WC ở Ch19 §3.
- G-04 & G-05: Hiệu đính vật lý vi khí hậu (mặt nước/khoảng trống có độ nhám thấp nên gió đi nhanh hơn, cây/công trình mới làm chậm gió; hiệu ứng Venturi ở Thiên Trảm Sát làm tốc độ gió tăng và áp suất giảm).
- G-06 & G-07: Sửa hướng dẫn che nắng (mái hiên ngang hợp hướng Nam, nắng Tây dùng lam đứng/chớp/che di động) và đặc thù mùa mưa bão/nồm ẩm theo vùng miền Việt Nam ở #164, #165.
- G-08 & G-09: Sửa nhận định về cây xanh (một hàng cây không giảm ồn đáng kể, giảm ồn cần kính hộp/gioăng/tường đặc; hạn chế cây đất trong phòng ngủ kín vì ẩm, mốc đất và muỗi chứ không phải CO2).
- G-10 & G-11: Thay mốc cứng tầng 6 / 8–22 ở Ch15 bằng tiêu chí đo được (ban công vượt vật cản, tầm nhìn trống, độ ồn đo bằng điện thoại); nêu rõ điều kiện dùng tủ đầu giường 35–40 cm (chỉ khi dầm sát tường và hẹp <40 cm).
- G-12: Thêm nút chọn nhanh Độ từ thiên theo thành phố Việt Nam (WMM 2026: Hà Nội −1,7°, Đà Nẵng −1,4°, TP.HCM −0,6°) kèm thanh chỉnh bước 0.1° trong công cụ La Kinh và giải thích tại Ch9 §3, Ch20 §3.

=== v28.8 (Gói 2A: 6 ví dụ tính tay trọn vẹn, đáp số 100% trùng công cụ) ===
- Ví dụ 1 (Ch5 §1): Bảng tra nhanh Môn–Chủ 8×8 (64 cặp đối xứng) + 3 ví dụ cát (Khảm–Tốn Sinh Khí, Khôn–Càn Diên Niên, Cấn–Càn Thiên Y) + 1 phản ví dụ (Càn–Khảm Lục Sát).
- Ví dụ 2 (Ch6 §1–§2): Đổi biến s → t, bổ sung quy tắc biên (0 → 9, >9 cộng gộp), thêm 2 ví dụ Nữ 1992 (Đoài) & Nam 2009 (Ly), và làm rõ Trạch Quái tính theo TỌA (nhà hướng Tây → tọa Đông → Chấn trạch Đông Tứ).
- Ví dụ 3 (Ch7 §2): Thêm khẩu quyết chế hóa Bát Trạch, chỉnh callout về mức thực tế ('giảm đáng kể') và bổ sung ví dụ số trọn vẹn vợ chồng khác nhóm (Nam 1990 Khảm + Nữ 1992 Đoài, căn hộ cửa Tây Nam).
- Ví dụ 4 (Ch9 §2): Hướng dẫn lập Tinh Bàn 6 bước bằng tay cho nhà Vận 9 hướng Ngọ 180° (ra Song Tinh Hội Tọa 9–9 ở Bắc, 1–8 ở Nam, 5–4 ở Trung Cung).
- Ví dụ 5 (Ch11 §1): Đối chiếu 1 ca Thành Môn Vận 9 đủ điều kiện (Tọa Dậu Hướng Mão 90° — Đông Bắc) và 1 ca không đủ điều kiện (Tọa Tý Hướng Ngọ 180°).
- Ví dụ 6 (Ch18 §2): Quy trình 4 tầng Năm → Tháng → Ngày → Giờ với ví dụ nhà Tọa Tý năm 2027 (09/03/2027 Đinh Hợi Trực Thành, phân biệt Nhập trạch Cát vs Động thổ Cân nhắc do Ngũ Hoàng tọa Bắc) kèm nhánh buộc phải làm trong năm phạm.

=== v28.9 (Gói 2B: Bổ sung đầy đủ trường cho 66 thuật ngữ #132–#197) ===
- Hoàn thiện 66/66 thuật ngữ (#132 xuyen-duong-sat → #197 la-kinh-tam-hop-tam-nguyen): mỗi mục đều có đủ ví dụ thực tế (example), trích dẫn chuẩn cấu trúc 2 lớp {classic, drive} (hoặc ghi rõ 'Tổng hợp hiện đại' khi không có bài Drive) và 3 liên kết thuật ngữ liên quan (related) hợp lệ 100%.
- Đưa toàn bộ 200/200 thuật ngữ trong Từ điển về cùng chuẩn đầy đủ.

=== v28.18 (Gói 2C: 12 thuật ngữ mới, 17 cụm trùng có mục chính, 0 mục mồ côi) ===
- Bổ sung 12 thuật ngữ mới đầy đủ trường (example, citation 2 lớp, >=3 related): Nhập Tù, Trạch Quái, Song Sơn, Độ Từ Thiên, Thổ Ôn–Thổ Phủ, Giờ Nhật Phá, Kim Lâu, Hoang Ốc, Khẩu Quyết Chế Hóa, Nồm Ẩm, Lối Thoát Nạn Thứ Hai, Vận Của Chung Cư (nâng tổng Từ điển lên 212 thuật ngữ).
- Chỉ định rõ mục chính ('Xem mục chính: ...' + liên kết hai chiều) cho toàn bộ 17/17 cụm thuật ngữ trùng lặp.
- Nối toàn bộ 13 mục mồ côi cũ và 12 thuật ngữ mới vào các chương bài học tương ứng: đạt 212/212 thuật ngữ được gắn thẻ trực tiếp trong bài, 0 mục mồ côi, 0 thẻ hỏng.

Cập nhật v28.18 (Gói 2D — Kịch bản nhà Việt Nam × 3 mức chi phí):
- Bổ sung 12 kịch bản nhà Việt Nam (Phụ lục 3) vào Cẩm nang Hóa giải 2 Lớp, mỗi kịch bản đủ 3 mức chi phí (0 đồng · Chi phí thấp · Cải tạo) và đủ 2 lớp (Lớp 1 kiến trúc/vi khí hậu trước, Lớp 2 ngũ hành sau).
- Nâng cấp 30/30 mục Khảo sát Loan Đầu (Nhà phố, Chung cư, Biệt thự) hiển thị đủ 3 mức chi phí ngay dưới Lớp 1.
- Nâng cấp 10/10 lỗi trong Trợ lý 5 Bước (Bước 5) xuất đầy đủ lộ trình 3 mức chi phí cho từng lỗi đã chọn.

Cập nhật v28.18 (Gói 2E — An toàn cháy, pháp lý, nồm ẩm):
- Bổ sung mục chuyên sâu về An toàn cháy, chung cư mini, pháp lý giao dịch và kiểm soát nồm ẩm tại Chương 15, Chương 16 (kèm bảng giếng trời theo chiều sâu nhà).
- Nâng cấp Chương 20 từ 5 lên 7 lỗi 'Đèn Đỏ' (bổ sung Đèn Đỏ #6: chỉ có 1 lối thoát nạn/bịt lồng sắt và Đèn Đỏ #7: không rõ giấy tờ pháp lý/vướng quy hoạch).
- Mở rộng Khảo sát Loan Đầu thêm 3 mục/loại nhà (10 → 13 mục × 3 loại = 39 mục, giữ chuẩn thang 100/100 điểm và đủ 3 mức chi phí cho 39/39 mục).
- Toàn bộ điều khoản pháp luật (Luật PCCC và CNCH 55/2024/QH15, Sửa đổi 1:2023 QCVN 06:2022/BXD, Luật Nhà ở 27/2023/QH15, Luật Đất đai 31/2024/QH15) đã đối chiếu văn bản gốc. (Hiệu đính v28.20: hai chỗ khi đó ghi sai — Điều 57 Luật Nhà ở và mức lối đi 90 cm gán cho QCVN 06 — nay đã sửa.)

Cập nhật v28.18 (Gói 2F — Nhà hướng Nam trong Vận 9 · Hoàn tất 100% Ưu tiên 2):
- Bổ sung mục riêng '4. Nhà hướng Nam trong Vận 9: Không xấu — và cách bố trí đúng' kèm sơ đồ SVG (có mũi tên Bắc, phân biệt Ngọ 180°/Đinh 195° Hội Tọa và Bính 165° Hội Hướng, lộ trình 3 mức chi phí) tại Chương 10.
- Bổ sung Ngộ nhận 13 ('Nhà hướng Nam sang Vận 9 là xấu') tại Chương 21.
- Bổ sung 1 câu quiz tình huống về nhà hướng Nam (Ngọ 180°) trong Vận 9 tại Chương 10.

Cập nhật v28.18 (Gói 3A — Tối ưu Quiz F-01 đến F-06):
- F-01: Đảo ngẫu nhiên thứ tự phương án (Fisher-Yates) khi hiển thị và đảo lại khi bấm Làm lại chương, vẫn giữ nguyên tương thích đáp án đã lưu.
- F-02: Cân bằng độ dài phương án ở 21+ câu (đáp án đúng dài nhất giảm xuống ≤ 24/64 câu, so với phương án nhiễu dài nhất thì không câu nào dài gấp ≥ 1,6 lần; v28.20 cân thêm các câu có một phương án nhiễu quá ngắn).
- F-03: Thay thế 2 câu hỏi kiến thức chưa dạy (Quiz 2 Q2 & Quiz 5 Q2) bằng câu tình huống đúng nội dung chương.
- F-04, F-05, F-06: Sửa phương án nhiễu trùng nghĩa (Quiz 18 Q1), bổ sung lưu ý Vận 9 không có Vượng Sơn Vượng Hướng (Quiz 10 Q2) và tách lỗi Đèn Đỏ đơn lẻ (Quiz 20 Q1); bảo đảm 21/21 chương đều có ít nhất 1 câu tình huống.

Cập nhật v28.18 (Gói 3B — Tối ưu 47 Flashcards F-07):
- Viết riêng mặt sau súc tích (≤ 160 ký tự, không cắt tự động '…') cho toàn bộ 30 thẻ Nhập môn, giữ trọn công thức Quái Mệnh, trục Chính–Linh–Chiếu Thần Vận 9 và bảng Hà Đồ.
- Tinh gọn nhãn 8 thẻ Bát Quái để cả 47/47 thẻ (30 Nhập môn + 9 Sao Vận 9 + 8 Bát Quái) đều đạt 0 thẻ bị cắt và ≤ 160 ký tự.

Cập nhật v28.18 (Gói 3C — Lộ trình 30 ngày chi tiết F-08):
- Nâng cấp Lộ trình 30 ngày lên đủ 30/30 ngày có nhiệm vụ cụ thể (đánh dấu tiến độ từng ngày, nút mở trực tiếp chương/công cụ/flashcard).
- Sắp xếp lại thứ tự tuần: dời Chương 12 (Ngày 20) và Chương 13 (Ngày 22) ra sau Chương 10 (Ngày 18) để không gặp khái niệm Hướng Tinh trước khi học.
- Bổ sung đủ 4 ngày ôn tập định kỳ (Ngày 7, 14, 21, 28) và Bài kiểm tra tổng hợp 20 câu tương tác (Ngày 30) có đảo phương án và chấm điểm tức thì.

Cập nhật v28.18 (Gói 3D — 16/16 sơ đồ án lệ có mũi tên Bắc):
- Bổ sung 4 sơ đồ SVG Trước → Sau còn thiếu cho Án lệ 03 (Bưu cục 6–7), Án lệ 06 (Nhà Trịnh–Trần 131.5°), Án lệ 07 (WC Càn Đường Sơn) và Án lệ 08 (Mỹ Trân & Mộ họ Tôn), đạt đủ 16/16 án lệ có sơ đồ.
- Bổ sung mũi tên hướng Bắc (↑ B) chuẩn trực quan trên cả 16/16 sơ đồ án lệ.

Cập nhật v28.18 (Gói 3E — Bộ tự kiểm tra trước phát hành · Hoàn tất 100% Lộ trình Ưu tiên 1–3):
- Bổ sung bộ kiểm thử tự động self-test.mjs (chạy bằng lệnh: node self-test.mjs trong thư mục ứng dụng, không cần cài thêm thư viện).
- Tự động bắt lỗi trước mỗi lần phát hành: cú pháp JS (index.html & sw.js), đồng bộ phiên bản cache, thẻ {{key}} hỏng & thuật ngữ mồ côi, số đếm lệch giữa các màn hình, trích dẫn thiếu trang/lỗi chữ Hán hồi quy, độ dài/cân bằng Quiz & Flashcards, 16/16 sơ đồ có mũi tên Bắc, và đối chiếu ví dụ tính tay với các công cụ JS thực tế.

Cập nhật v28.19 (Vá 5 điểm tồn dư sau kiểm định độc lập):
- Sửa câu bị lồng ngoặc lặp chữ ở Chương 11 §2 (D-08).
- Đồng bộ chân trang giao diện sang số đếm động từ dữ liệu thực tế (21 Chương · 64 Quiz · 212 Thuật ngữ · 47 Flashcards) và phiên bản v28.19.
- Hiệu đính tổ hợp Song Tinh 1–3 ("sao 1 là sinh khí" thay cho "vượng") và đổi màu tổ hợp 8–8 từ "good" sang "warn" (trung bình) cho khớp trạng thái Thoái Khí (mục 3.5).
- Đồng bộ thông số tổng quan trong README.txt và bổ sung kiểm tra chống hồi quy các điểm trên vào self-test.mjs.

Cập nhật v28.20 (Vá các điểm còn lại sau lần kiểm v28.19):
- La Kinh: Tinh Bàn lập theo Bắc từ, tức đúng số đọc trên la bàn. Độ từ thiên chỉ dùng để quy đổi sang góc trên bản đồ, không cộng vào số chốt nữa; mở lại la bàn không còn bị cộng lần hai.
- Nhà hướng 0° (chính Bắc) không còn bị đổi thành 180° khi mở từ án lệ, la bàn, hồ sơ nhà hoặc báo cáo. Mở Tinh Bàn từ án lệ tự đặt lại Lưu Niên, Lưu Nguyệt và chế độ quẻ.
- Pháp luật: sửa Điều 57 Luật Nhà ở 27/2023/QH15 (có căn hộ để bán hoặc cho thuê mua thì phải theo dự án dù ít căn; mốc 20 căn chỉ áp cho nhà chỉ để cho thuê). Bỏ mức lối đi 90 cm gán nhầm cho QCVN 06, đổi thành khuyến nghị từ 1 m. Luật Nhà ở sửa đổi có hiệu lực từ 01/7/2027, cần đối chiếu lại khi đó.
- Huyền Không: viết lại điều kiện Thành Môn (Vận Tinh phải bay nghịch), sửa sơn Thiên Nguyên của quẻ Tốn (Tốn, không phải Thìn), sửa Tam Sát tọa Tý (Dần, Ngọ, Tuất) và thêm Đông Bắc (Tuế Phá 2027).
- Vẽ lại sơ đồ 4 án lệ (Án lệ 02, 04, 05 và Đô thị VN 06) cho đúng phương vị; xoay đúng mũi tên Bắc ở Đô thị VN 02, 04, 05.
- Sửa số bài, số trang và tên sách ở các mục Giao Kiếm, Hồi Lộc, Nhị Ngũ, Tứ Nhất, Bát Cửu, Mộc Hỏa, Kim Lâu, Hoang Ốc, Thước Lỗ Ban, Phong Thủy; gộp hai mục Nhật Phá về một mục chính.
- An toàn bếp: ưu tiên khoảng đệm mặt đá hoặc inox khô; đồ gỗ và cây xanh cách mép bếp ít nhất 30–40 cm.
- self-test.mjs có thêm mục 9 để bắt lại các lỗi trên nếu tái diễn.

Cập nhật v29.5 (Giai đoạn 1 — Tối ưu PWA 2 tầng cache, Đồng bộ phiên bản & Bảo mật):
- Tách Service Worker (sw.js) thành 2 tầng cache độc lập: SHELL_CACHE (kham-du-v28-28-offline) và MEDIA_CACHE (kham-du-plates-v1) để khi nâng cấp mã nguồn không còn xóa 145 ảnh WebP (~22,15 MB) đã tải offline.
- Gỡ icons/icon-1024.png (1,15 MB) khỏi CORE_ASSETS giúp giảm hơn 50% dung lượng cài đặt lần đầu của Core Shell.
- Bỏ gọi self.skipWaiting() tự động trong install để thanh thông báo bản cập nhật PWA hoạt động đúng cơ chế chờ người dùng xác nhận qua SKIP_WAITING.
- Đồng bộ thống nhất phiên bản v29.5 trên toàn bộ tệp (index.html, sw.js, _headers, DEPLOY.md, README.txt) và bổ sung công cụ tự động bump-version.mjs.
- Bổ sung tiêu đề bảo mật (Content-Security-Policy, X-Frame-Options: DENY, Permissions-Policy) trong cả _headers và vercel.json.
- Nâng cấp self-test.mjs lên 10 hạng mục kiểm tra (thêm mục 10 bảo vệ chống hồi quy 2 tầng cache, đồng bộ phiên bản đa tệp và tiêu đề bảo mật).

Cập nhật v29.5 (Giai đoạn 2 — Tách mô-đun kiến trúc, 145 Thumbnail WebP, IndexedDB & Bảo mật DOM):
- Tách 4 tệp dữ liệu tĩnh (data/glossary.js, data/articles.js, data/study-data.js, data/cases-and-compare.js) và 2 mô-đun nền tảng (js/sanitize.js, js/storage-idb.js) khỏi index.html — giảm dung lượng index.html từ 1,54 MB xuống còn ~825 KB mà vẫn mở trực tiếp được cả HTTPS PWA lẫn file://.
- Tạo trọn bộ 145 ảnh thu nhỏ WebP 480px (assets/thumbs/) giúp giảm ~88% dung lượng nạp khi duyệt lưới Thư viện 145 Tranh và chống dịch chuyển bố cục (CLS) bằng width/height cố định; Lightbox vẫn hiển thị ảnh gốc 1344×756.
- Bổ sung động cơ lưu trữ IndexedDB (js/storage-idb.js) giúp ảnh mặt bằng người dùng tải lên tự động lưu bền vững qua các lần tải lại trang và sao lưu song song Hồ sơ Nhà (homeProfiles).
- Bổ sung tầng kiểm định chống XSS & Prototype Pollution (js/sanitize.js) bảo vệ luồng khôi phục JSON sao lưu và giải mã chuỗi đồng bộ KD28.
- Nâng cấp self-test.mjs lên 11/11 hạng mục kiểm tra (bổ sung mục 11 kiểm định mô-đun, 145 thumbnail, IndexedDB và lọc dữ liệu nhập).

Cập nhật v29.5 (Giai đoạn 3 — Tìm kiếm tiếng Việt chịu lỗi, Lặp lại ngắt quãng SM-2, Trọn 20 năm Vận 9 & A11y):
- Bổ sung bộ máy tìm kiếm tiếng Việt không dấu & chịu lỗi chính tả 1 ký tự (js/search-vn.js) áp dụng thống nhất cho 21 Chương học, 212 Thuật ngữ và Thư viện 145 Tranh.
- Bổ sung động cơ Lặp lại ngắt quãng SM-2 (js/srs-sm2.js) tự động tính chu kỳ ôn tập (1 ngày → 6 ngày → nhân hệ số EF) cho 64 câu Quiz và 47 Flashcards, đồng bộ qua JSON/KD28 và ưu tiên hiển thị câu đến hạn trong Ôn nhanh.
- Mở rộng Trạch Nhật và Lưu Niên lên trọn 20 năm Vận 9 (2024–2043) chạy trực tiếp bằng thuật toán thiên văn/lịch pháp.
- Bổ sung js/a11y-enhancer.js: tự động đồng bộ Dark/Light theo hệ điều hành (prefers-color-scheme) ở lần mở đầu, khóa tiêu điểm bàn phím (Focus Trap) và đóng nhanh bằng phím Escape trên mọi sheet/modal.
- Nâng cấp self-test.mjs lên 12/12 hạng mục kiểm tra.

Cập nhật v30.0 (Giai đoạn 4 — Chuẩn hóa CI/CD, E2E Playwright, Lighthouse CI & Mốc pháp lý 07/2027):
- Bổ sung package.json (scripts: test, version:check, serve, test:e2e), tests/e2e.spec.mjs (5 kịch bản Playwright trên iPhone/iPad: nạp mô-đun, 4 PWA shortcuts, góc biên 0°, tìm kiếm VN, 145 thumbnails) và lighthouserc.json (ngưỡng Accessibility/Best Practices ≥ 95, PWA offline).
- Bổ sung quy trình tự động GitHub Actions (.github/workflows/ci.yml) chạy kiểm đồng bộ phiên bản và 13 bài tự kiểm tra trước mỗi lần phát hành.
- Bổ sung tài liệu theo dõi rà soát định kỳ docs/LEGAL-WMM-2027-REVIEW.md cho mốc Luật Nhà ở sửa đổi 01/07/2027 và bảng độ từ thiên WMM.
- Nâng cấp self-test.mjs lên trọn vẹn 13/13 hạng mục kiểm tra.

Cập nhật v30.1 (Vá 5 lỗi sau kiểm toán sâu):
- Sửa lỗi nghiêm trọng trong buildSmartQuizQueue(): đổi it.qkey (undefined) sang it.key để câu hỏi đến hạn SM-2 hoạt động đúng và thêm Set seenKeys chống lặp câu trong cùng phiên 5 câu.
- Vá 9 điểm chèn dữ liệu người dùng chưa thoát ký tự (state.readSearch, state.glossarySearch, tên & ghi chú Hồ sơ Nhà) bằng trợ giúp _esc() / KhamDuSanitize.escHtml() chống lỗi vỡ HTML và XSS.
- Sửa decodeAndApplySyncCode() lọc toàn bộ các trường qua cleanSync (KhamDuSanitize.sanitizeImportedState) thay vì chỉ lọc riêng homeProfiles.
- Sửa biểu thức regex trong bump-version.mjs để đồng bộ & kiểm tra cả trường v: trong mã đồng bộ KD28 (encodeSyncCode).
- Bổ sung mục kiểm tra số 14 trong self-test.mjs (14/14 hạng mục).

Cập nhật v31.0 (Gói Nâng cấp Thị giác, Trải nghiệm Đọc & Sử dụng — "Mực – Giấy – Ngọc"):
- Bổ sung hệ thẩm mỹ css/editorial-v31.css: chất liệu giấy dó siêu nhẹ (SVG noise inline 100% offline), bộ màu nhấn cổ điển (Son ấn triện #B44C38 & Vàng đồng cổ #A67C2E), bóng đổ phân tầng mượt mà, giảm chói tự động cho 145 tranh mực-nước trên nền Dark/OLED.
- Nâng tầm trải nghiệm đọc: chữ hoa đầu chương (Drop Cap), gạch chấm mảnh cho thẻ giải nghĩa thuật ngữ {{key}}, thanh tiến độ đọc siêu mảnh 2.5px gắn mép dưới thanh điều hướng (#kd-top-progress), và tôn trọng prefers-reduced-motion.
- Bổ sung Hộp Tìm kiếm Toàn cục ⌘K / Ctrl+K (js/ui-v31.js) tìm chéo 1 chạm xuyên suốt 21 Chương, 212 Thuật ngữ, 16 Án lệ và 145 Tranh bằng công cụ không dấu chịu lỗi KhamDuSearch.
- Bổ sung Dải Công cụ Thực địa 1 chạm (La Kinh · Tinh Bàn · Khám Nhà · 145 Tranh) và hiển thị % tiến độ trên thẻ Đọc tiếp ngay đầu Thư viện.
- Nâng cấp self-test.mjs lên 15/15 hạng mục kiểm tra.

Cập nhật v31.1 (Vá 6 lỗi thực tế sau kiểm toán v31.0):
- Sửa lỗi hiển thị NaN% trên thẻ Đọc tiếp bằng cách đọc đúng thuộc tính .pct từ state.articleScroll[id] ({ y, pct }).
- Sửa regex chuyển đường dẫn thumbnail trong renderArtGallery() (/^(?:\.\/)?assets\//) để 145/145 thẻ lưới nạp đúng ảnh 480px từ ./assets/thumbs/ (2,57 MB thay vì 22,15 MB).
- Sửa tên hàm trong Hộp Tìm kiếm Toàn cục ⌘K (js/ui-v31.js) sang openTermSheet(id) và openGalleryItemInLightbox(ART_GALLERY_CATALOG, idx) để bấm mở trực tiếp Thuật ngữ và Lightbox Tranh.
- Gỡ nút tìm kiếm & thanh tiến độ đọc bị chèn trùng trên #ios-navbar, tái sử dụng trực tiếp #nav-spotlight-btn và nâng cấp màu chuyển sắc ngọc–vàng cho #read-progress-fill có sẵn.
- Loại trừ #tts-player-card khỏi quy tắc .editorial-strip và hạ z-index lớp phủ giấy dó trong css/editorial-v31.css; thoát ký tự HTML cho textarea #hp-note.
- Nâng cấp self-test.mjs lên 16/16 hạng mục kiểm tra.
