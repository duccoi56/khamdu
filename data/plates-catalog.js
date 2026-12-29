// Kham Dư v31.6 — Danh mục 11 bảng tranh minh họa & tọa độ chú thích Lightbox (100% Offline)

const CHAPTER_HERO_PLATES = {
  "ch-01": {
    src: "assets/ch-01.webp",
    badge: "Minh họa Chương 01",
    caption: "Tàng Phong Đắc Thủy: lưng tựa lũy tre chắn gió bấc, hiên mở rộng đón gió nồm mát qua mặt nước tĩnh."
  },
  "ch-02": {
    src: "assets/ch-02.webp",
    badge: "Minh họa Chương 02",
    caption: "Tứ Linh đô thị: hai nhà hai bên che chở cân đối (Thanh Long – Bạch Hổ), sau có điểm tựa xanh, trước mở đường thoáng."
  },
  "ch-03": {
    src: "assets/ch-03.webp",
    badge: "Minh họa Chương 03",
    caption: "Tam tầng Minh Đường: trục nhìn nối liền phòng khách (Nội) → hiên sảnh (Trung) → sân vườn sáng nắng (Ngoại)."
  },
  "ch-04": {
    src: "assets/ch-04.webp",
    badge: "Minh họa Chương 04",
    caption: "Hóa giải Lộ Xung đô thị: tường đá thấp, tán cây xanh làm vùng đệm và cổng gỗ dịch lệch khỏi trục đường đâm."
  },
  "ch-05": {
    src: "assets/ch-05.webp",
    badge: "Minh họa Chương 05",
    caption: "Dương Trạch Tam Yếu: trục liên kết hài hòa giữa Cửa chính (Môn), Phòng ngủ tựa tường vững (Chủ) và Gian bếp sáng sạch (Táo)."
  },
  "ch-06": {
    src: "assets/ch-06.webp",
    badge: "Minh họa Chương 06",
    caption: "Bát Trạch phương vị: phân chia mặt bằng theo 8 cung chuẩn xác trên bản vẽ trước khi đối chiếu Đông – Tây Tứ Mệnh."
  },
  "ch-07": {
    src: "assets/ch-07.webp",
    badge: "Minh họa Chương 07",
    caption: "Hóa giải Mệnh–Trạch bất phối: giữ nguyên ngôi nhà sáng thoáng, chỉ xoay đầu giường tựa tường đặc và bố trí góc làm việc theo cung cát."
  },
  "ch-08": {
    src: "assets/ch-08.webp",
    badge: "Minh họa Chương 08",
    caption: "Tam Nguyên Cửu Vận & Lạc Thư: kết hợp không gian Cửu Cung (3×3) với chu kỳ thời gian 180 năm để luận vượng suy của ngôi nhà."
  },
  "ch-09": {
    src: "assets/ch-09.webp",
    badge: "Minh họa Chương 09",
    caption: "Đo 24 Sơn & Phân Kim: đặt la bàn cân bằng, song song chuẩn xác với ngưỡng cửa gỗ và cách xa khung sắt nhiễu từ."
  },
  "ch-10": {
    src: "assets/ch-10.webp",
    badge: "Minh họa Chương 10",
    caption: "Nhà hướng Nam trong Vận 9: giữ mặt tiền Nam (Chính Thần) khô ráo sáng sủa, mở thoáng sân sau Bắc (Linh Thần) đón khí lành."
  },
  "ch-11": {
    src: "assets/ch-11.webp",
    badge: "Minh họa Chương 11",
    caption: "Thành Môn quyết: mở cửa phụ lệch bên hông đúng cung cát dẫn khí êm ả vào nhà, kết hợp giữ yên tĩnh cung Thái Tuế lưu niên."
  },
  "ch-12": {
    src: "assets/ch-12.webp",
    badge: "Minh họa Chương 12",
    caption: "Minh Tài Vị góc 45°: góc hai tường đặc yên tĩnh, sáng sủa với tủ gỗ gọn, đèn bàn ánh sáng ấm và chậu cây lá tròn khỏe mạnh."
  },
  "ch-13": {
    src: "assets/ch-13.webp",
    badge: "Minh họa Chương 13",
    caption: "Bếp chữ L chuẩn công năng: tách riêng bếp nấu và chậu rửa bằng khoảng đệm khô ≥ 60 cm, mở cửa sổ đón gió sạch và ánh sáng tự nhiên."
  },
  "ch-14": {
    src: "assets/ch-14.webp",
    badge: "Minh họa Chương 14",
    caption: "Đo Thước Lỗ Ban 52.2 cm đúng chuẩn: luôn đo kích thước lọt lòng (thông thủy) mép trong khung cửa, không đo phủ bì khuôn gỗ."
  },
  "ch-15": {
    src: "assets/ch-15.webp",
    badge: "Minh họa Chương 15",
    caption: "Chung cư cao tầng: lấy logia ban công thoáng sáng làm Minh Đường chính, kết hợp rèm 2 lớp điều tiết gió và bức xạ nhiệt."
  },
  "ch-16": {
    src: "assets/ch-16.webp",
    badge: "Minh họa Chương 16",
    caption: "Nhà ống & Giếng trời an toàn: mở giếng trời hút sáng giữa nhà đi kèm vách kính ngăn khói tách khu tầng 1 và cầu thang thoáng."
  },
  "ch-17": {
    src: "assets/ch-17.webp",
    badge: "Minh họa Chương 17",
    caption: "Không gian Tĩnh Khí chuẩn kiến trúc: bàn thờ đứng tựa tường đặc yên tĩnh, che nhẹ bằng vách lam gỗ lọc sáng dịu, gọn gàng không khói bức."
  },
  "ch-18": {
    src: "assets/ch-18.webp",
    badge: "Minh họa Chương 18",
    caption: "Trạch Nhật chính tông: đối chiếu Lịch tiết khí, 12 Trực Kiến Trừ và hướng tọa trên la bàn để chọn thời điểm thuận khí cho việc lớn."
  },
  "ch-19": {
    src: "assets/ch-19.webp",
    badge: "Minh họa Chương 19",
    caption: "Tiểu Thái Cực cho phòng ngủ & studio 20 m²: dùng vách lam gỗ thoáng tách vùng nghỉ yên tĩnh khỏi bàn làm việc sáng tự nhiên và bếp gọn."
  },
  "ch-20": {
    src: "assets/ch-20.webp",
    badge: "Minh họa Chương 20",
    caption: "Khảo sát thực địa 15 phút: kiểm tra trục thông gió, ánh sáng tự nhiên, tầm nhìn mở ra ban công và đối chiếu nhanh trên bản vẽ mặt bằng."
  },
  "ch-21": {
    src: "assets/ch-21.webp",
    badge: "Minh họa Chương 21",
    caption: "Phong Thủy chính tông không mê tín: lấy nắng sớm, gió đối lưu, tỷ lệ kiến trúc cân đối và không gian thoáng sạch làm nền tảng bền vững."
  }
};

const FEATURE_HERO_PLATES = {
  "quai": {
    src: "assets/tool-quaimenh.webp",
    badge: "Công cụ · Quái Mệnh & Bát Trạch",
    caption: "Định hướng không gian theo Đông – Tây Tứ Mệnh: đối chiếu tọa hướng nhà với 4 cung Cát và bố cục sân vườn thông thoáng."
  },
  "loban": {
    src: "assets/tool-loban.webp",
    badge: "Công cụ · Thước Lỗ Ban 3 Hệ",
    caption: "Tra cứu kích thước lọt lòng (52.2 cm), dương trạch (42.9 cm) và nội thất – bàn thờ (38.8 cm) chuẩn tỷ lệ kiến trúc mộc."
  },
  "van9": {
    src: "assets/tool-tinhban.webp",
    badge: "Công cụ · Tinh Bàn Huyền Không",
    caption: "Lập Cửu Cung Phi Tinh 432 cách cục từ độ số La Kinh thực đo: phân tách Sơn tinh (tĩnh) và Hướng tinh (động) theo từng Vận."
  },
  "floorplan": {
    src: "assets/tool-matbang.webp",
    badge: "Công cụ · Mặt Bằng & Bố Trí",
    caption: "Áp lưới Bát Quái lên mặt bằng nhà thực tế để cân đối phòng khách, bếp nấu, phòng ngủ và lõi thông gió trung tâm."
  },
  "trachnhat": {
    src: "assets/tool-trachnhat.webp",
    badge: "Công cụ · Trạch Nhật Chính Tông",
    caption: "Chọn ngày lành nhập trạch, động thổ theo 12 Trực Kiến Trừ, Tiết Khí và loại trừ ngày xung tọa nhà hay Ngũ Hoàng."
  },
  "checklist": {
    src: "assets/tool-khaosat.webp",
    badge: "Công cụ · Khảo Sát Thực Địa",
    caption: "Bảng kiểm 39 hạng mục Loan Đầu & thực địa giúp đánh giá nhanh bất động sản theo trọng số khoa học 70/20/10."
  },
  "plan": {
    src: "assets/tab-plan.webp",
    badge: "Lộ trình 30 Ngày · Tự Học Bài Bản",
    caption: "4 tuần thực hành có hệ thống từ nền tảng Loan Đầu, Bát Trạch, Huyền Không đến tự lập hồ sơ khảo sát ngôi nhà của bạn."
  },
  "glossary": {
    src: "assets/tab-glossary.webp",
    badge: "Từ Điển · 212 Thuật Ngữ Chính Tông",
    caption: "Kho tra cứu thuật ngữ Phong Thủy kèm chữ Hán, chiết tự nguyên nghĩa và ứng dụng thực tế trong kiến trúc đương đại."
  }
};

const MODULE_PLATES = {
  "Học phần I":   { src: "assets/plate-m1.webp", han: "龍脈 · 巒頭", alt: "Tranh nét mực kiến trúc: Nhà sân vườn tựa núi hướng thủy (Loan Đầu)" },
  "Học phần II":  { src: "assets/plate-m2.webp", han: "陽宅 · 八宅", alt: "Tranh nét mực kiến trúc: Mặt cắt trục đo nhà sân vườn Á Đông (Bát Trạch)" },
  "Học phần III": { src: "assets/plate-m3.webp", han: "飛星 · 九運", alt: "Tranh nét mực kiến trúc: La bàn trắc địa bên bản vẽ mặt bằng (Huyền Không)" },
  "Học phần IV":  { src: "assets/plate-m4.webp", han: "魯班 · 尺度", alt: "Tranh nét mực kiến trúc: Mặt đứng cửa gỗ và thước tỷ lệ (Thước Lỗ Ban)" },
  "Học phần V":   { src: "assets/plate-m5.webp", han: "都宅 · 實戰", alt: "Tranh nét mực kiến trúc: Mặt cắt nhà ống Việt Nam có giếng trời (Đô thị Việt)" }
};

const LESSON_DIAGRAM_PLATES = {
  "tang-phong-vi-khi-hau": {
    src: "assets/diag-01-tang-phong.webp",
    badge: "Mặt Cắt Vi Khí Hậu · Tàng Phong Tụ Khí",
    caption: "Địa thế lưng tựa đồi cây chắn gió lạnh phía sau, mặt trước mở sân thoáng đón nắng ấm và dòng nước uốn lượn điều hòa vi khí hậu quanh năm."
  },
  "dong-tay-tu-trach": {
    src: "assets/diag-02-dong-tay-tu-trach.webp",
    badge: "Sơ Đồ Bát Trạch · Đông Tứ Trạch & Tây Tứ Trạch",
    caption: "Đối chiếu hai hệ trục định hướng không gian Đông – Tây Tứ Trạch trên mặt bằng nhà vườn, phân bố phòng sinh hoạt và khoảng đệm theo nhóm cung Cát."
  },
  "luong-thien-xich-lac-thu": {
    src: "assets/diag-03-lac-thu.webp",
    badge: "Lạc Thư Cửu Cung · Lượng Thiên Xích",
    caption: "Bố cục 9 cung đối xứng xoay quanh sân thiên tỉnh Trung Cung, nền tảng xác định đường bay thuận – nghịch của Cửu Tinh trong Huyền Không."
  },
  "phan-kim-15-do": {
    src: "assets/diag-04-phan-kim.webp",
    badge: "Kỹ Thuật Đo Hướng · Phân Kim 15° & 24 Sơn",
    caption: "Xác định tâm nhà và kẻ tia chiếu 24 Sơn (mỗi sơn 15°) bằng La Kinh chuẩn Bắc từ để tránh rơi vào ranh giới Kiêm hướng hay Không Vong."
  },
  "tu-linh-nha-pho": {
    src: "assets/diag-05-tu-linh-nha-pho.webp",
    badge: "Loan Đầu Đô Thị · Thế Tứ Linh Nhà Phố",
    caption: "Chuyển dịch Tứ Linh cổ điển vào phố thị: khối nhà cao vững tựa lưng Huyền Vũ, hai nhà liền kề ôm hai bên Thanh Long – Bạch Hổ, mặt đường sáng thoáng Chu Tước."
  },
  "ba-tang-minh-duong": {
    src: "assets/diag-06-ba-tang-minh-duong.webp",
    badge: "Không Gian Nạp Khí · Ba Tầng Minh Đường",
    caption: "Ba lớp tụ khí nối tiếp từ trong ra ngoài: Nội Minh Đường (phòng khách sáng gọn), Trung Minh Đường (sân trước sạch thoáng) và Ngoại Minh Đường (phố cây, công viên)."
  },
  "hinh-sat-do-thi": {
    src: "assets/diag-07-hinh-sat-do-thi.webp",
    badge: "Loan Đầu Đô Thị · Nhận Diện Hình Sát & Đệm Xanh",
    caption: "Các áp lực kiến trúc đô thị thường gặp (góc nhọn tòa nhà, khe hút gió giữa hai khối cao tầng, cầu vượt ôm cua) được làm dịu bằng hàng cây tán dày và hệ lam gỗ mặt tiền."
  },
  "mon-chu-tao": {
    src: "assets/diag-08-mon-chu-tao.webp",
    badge: "Dương Trạch Tam Yếu · Tam Giác Môn – Chủ – Táo",
    caption: "Ba trục sinh khí trọng yếu của ngôi nhà: Cửa chính có khoảng đệm Huyền Quan, Phòng ngủ chủ tựa tường vững phía sau và Bếp nấu đặt kín đáo lệch trục nhìn trực diện."
  },
  "nha-huong-nam-v9": {
    src: "assets/diag-09-nha-huong-nam-v9.webp",
    badge: "Huyền Không Vận 9 · Chính Thần (Nam) & Linh Thần (Bắc)",
    caption: "Bố cục chuẩn cho nhà hướng Nam trong Hạ Nguyên Vận 9 (2024–43): giữ sân trước phương Nam khô ráo, sạch thoáng (tránh hồ nước lớn) và mở mặt nước tĩnh tại vườn sau phương Bắc."
  },
  "thanh-mon-thai-tue": {
    src: "assets/diag-10-thanh-mon-thai-tue.webp",
    badge: "Kỹ Pháp Huyền Không · Thành Môn & Khu Vực Tĩnh Thái Tuế",
    caption: "Cổng phụ Thành Môn mở lệch 45° tại góc sinh khí bên cạnh mặt nước tĩnh để dẫn khí bổ trợ, đồng thời giữ hậu viện phương Thái Tuế yên tĩnh, tránh đào xới động thổ."
  },
  "bep-ngu-guong-noi-that": {
    src: "assets/diag-11-bep-ngu-guong.webp",
    badge: "Nội Thất Thực Hành · Bếp Nấu, Giường Ngủ & Gương Soi",
    caption: "Khu bếp tách rõ bếp – chậu rửa bằng bàn soạn và máy hút mùi; phòng ngủ kê đầu giường tựa tường đặc dưới trần phẳng, gương soi giấu gọn bên hông tủ tránh chiếu thẳng giường."
  },
  "huong-chung-cu-3-lop": {
    src: "assets/diag-12-huong-chung-cu.webp",
    badge: "Chung Cư Hiện Đại · Xác Định Hướng 3 Lớp",
    caption: "Đọc khí căn hộ theo 3 cấp độ từ lớn đến nhỏ: cửa sảnh chính toàn tòa nhà, mặt thoáng ban công phòng khách và cửa ra vào từng căn hộ."
  },
  "ban-tho-kien-truc": {
    src: "assets/diag-13-ban-tho-kien-truc.webp",
    badge: "Không Gian Thờ Cúng · Bàn Thờ Đúng Chuẩn Kiến Trúc",
    caption: "Đặt ở tầng cao yên tĩnh, lưng tựa tường đặc chịu lực (tránh WC hay cửa kính phía sau), hai bên có vách thoáng nhẹ và ánh sáng gián tiếp dịu mắt."
  },
  "minh-tai-vi-45": {
    src: "assets/diag-14-minh-tai-vi.webp",
    badge: "Tài Vị Loan Đầu · Góc Chéo 45° Phòng Khách",
    caption: "Góc tường đặc yên tĩnh nằm chéo 45° từ cửa chính mở vào là vị trí tụ khí tự nhiên: giữ sáng thoáng, sạch sẽ, không trổ cửa đi hay đặt đồ ồn động."
  },
  "lo-ban-lot-long-phu-bi": {
    src: "assets/diag-15-lo-ban.webp",
    badge: "Thước Lỗ Ban · Phân Biệt Lọt Lòng & Phủ Bì",
    caption: "Đo đúng thông thủy là khoảng trống lọt lòng giữa hai mép trong khuôn cửa nơi người và khí đi qua, không tính phần dày khuôn gỗ hay khung tường xây."
  },
  "gieng-troi-pccc": {
    src: "assets/diag-16-gieng-troi-pccc.webp",
    badge: "Nhà Ống An Toàn · Giếng Trời & Tách Khói PCCC",
    caption: "Kết hợp thông gió tự nhiên với an toàn thoát nạn: kho xe máy/xe điện tầng 1 tách vách ngăn cháy, cửa thang các tầng kín khói và ban công có lối mở thoát nhanh."
  },
  "hoa-giai-menh-trach-4-buoc": {
    src: "assets/diag-17-hoa-giai-4-buoc.webp",
    badge: "Ứng Dụng Bát Trạch · Hóa Giải Mệnh – Trạch 4 Bước",
    caption: "Đi theo thứ tự ưu tiên ít tốn kém nhất: dựng đệm Huyền Quan, xoay lại vị trí giường ngủ/bàn làm việc, cân bằng vật liệu – ánh sáng tự nhiên trước khi tính đến cải tạo lớn."
  },
  "trach-nhat-3-lop-loc-ngay": {
    src: "assets/diag-18-trach-nhat-3-lop.webp",
    badge: "Trạch Nhật Thực Hành · 3 Lớp Lọc Ngày Cát",
    caption: "Lọc ngày theo 3 tầng từ rộng đến hẹp: tiết khí – năm – tháng (tránh Ngũ Hoàng, Tam Sát), đối chiếu Can Chi tuổi gia chủ, rồi mới chọn trực và giờ hoàng đạo."
  },
  "quy-trinh-15-phut-xem-nha": {
    src: "assets/diag-19-xem-nha-15-phut.webp",
    badge: "Thực Địa Nhanh · Quy Trình 15 Phút Xem Nhà",
    caption: "Ưu tiên khảo sát thực tế 7 Đèn Đỏ trước: độ thông thoáng, ánh sáng ban ngày, dốc thoát nước, độ ẩm tường và hướng đo la bàn tại cửa chính trước khi chấm điểm chi tiết."
  },
  "ma-tran-hoc-thuat-vs-ngo-nhan": {
    src: "assets/diag-20-hoc-thuat-vs-ngo-nhan.webp",
    badge: "Phản Biện Khoa Học · Học Thuật vs Ngộ Nhận",
    caption: "Bên trái: giải pháp kiến trúc lấy ánh sáng, gió mát và bố cục thông thoáng làm gốc. Bên phải: lạm dụng gương bát quái, vật phẩm bày kín lối đi gây tối bí và rối mắt."
  },
  "studio-18-25m2": {
    src: "assets/diag-21-studio-18-25m2.webp",
    badge: "Nhà Nhỏ Đô Thị · Căn Hộ Studio 18–25 m²",
    caption: "Tách riêng khu vệ sinh và bếp nhỏ có hút mùi sát cửa, dùng kệ gỗ thoáng ngăn góc ngủ tựa tường đặc khỏi tầm nhìn trực diện và mở trọn sáng về phía ban công xanh."
  }
};

const CASE_STUDY_PLATES = {
  "case-01": {
    src: "assets/case-01.webp",
    badge: "Phối cảnh án lệ · Thân Đại (Thượng Hải)",
    caption: "Mở lại khí khẩu chính hướng về sân rộng và dòng sông thoáng đãng giúp xoay cục, đón sinh khí thay vì nạp sát từ mặt sau bí gió."
  },
  "case-02": {
    src: "assets/case-02.webp",
    badge: "Phối cảnh án lệ · Nhà Giáp Sơn Canh Hướng",
    caption: "Dựng tường đá đặc kết hợp hàng tre và cây tán cao ở mặt hông phương Ly để hóa giải Lộ Xung, bảo toàn sân trong yên tĩnh."
  },
  "case-03": {
    src: "assets/case-03.webp",
    badge: "Phối cảnh án lệ · Bưu cục Giao Kiếm Sát",
    caption: "Tái cân bằng sảnh lớn bằng mái vòm gỗ dịu mắt, ánh sáng gián tiếp đều và chậu nước tĩnh trung tâm điều hòa trục khí xung đột."
  },
  "case-04": {
    src: "assets/case-04.webp",
    badge: "Phối cảnh án lệ · Hiệu chụp ảnh đường Kiến Thiết",
    caption: "Minh họa ngoại cục thực tế: ống khói cao mảnh vươn thẳng ở hậu cảnh phía Tốn được làm dịu bằng tán cây xanh và mái hiên che mặt tiền."
  },
  "case-05": {
    src: "assets/case-05.webp",
    badge: "Phối cảnh án lệ · Nhà ông Hồ (1925)",
    caption: "Che chắn đường đâm thẳng phía Nam bằng tường đá bình phong ngoài cổng, đồng thời bố trí cầu thang gỗ nép sát hông nhà thay vì xung thẳng cửa."
  },
  "case-06": {
    src: "assets/case-06.webp",
    badge: "Phối cảnh án lệ · Nhà Trịnh – Trần (Ma Cao, 1932)",
    caption: "Kiến trúc hai tầng ven biển có hàng hiên vòm tầng trệt và ban công tầng trên lệch nhẹ góc nhìn: cần đo tách riêng hai độ số khi kiêm hướng."
  },
  "case-07": {
    src: "assets/case-07.webp",
    badge: "Phối cảnh án lệ · Gia đình Đường Sơn",
    caption: "Nhà vệ sinh đặt gọn ở góc Tây Bắc (Tọa Hung): khô ráo, kín cửa, có cửa sổ thông gió trực tiếp ra ngoài giúp đè sát mà không ảnh hưởng sinh hoạt."
  },
  "case-08": {
    src: "assets/case-08.webp",
    badge: "Phối cảnh án lệ · Cửa hàng Mỹ Trân",
    caption: "Hình khối kiến trúc hài hòa 3 yếu tố: cột gỗ và cây xanh (Mộc), mái ngói dốc (Hỏa), và nền đá vuông vững chãi (Thổ) mở rộng đón khách góc phố."
  },
  "case-13": {
    src: "assets/case-13.webp",
    badge: "Phối cảnh án lệ · Nhà ống thóp hậu vát xéo",
    caption: "Vuông hóa không gian sống bằng cách biến dải xéo thành tủ âm tường, WC phụ và vườn sau thoáng sáng, giữ phòng khách – phòng ngủ vuông vức."
  },
  "case-14": {
    src: "assets/case-14.webp",
    badge: "Phối cảnh án lệ · Văn phòng khởi nghiệp Vận 9",
    caption: "Giải phóng kho giấy bừa bộn ở góc Đông Bắc (9–9) để chuyển thành khu tiếp khách và bàn giám đốc đón ánh sáng tự nhiên dồi dào."
  },
  "case-15": {
    src: "assets/case-15.webp",
    badge: "Phối cảnh án lệ · Bàn thờ chung cư chuẩn tĩnh khí",
    caption: "Dời bàn thờ rời khỏi vách WC và dầm xà sang tường đặc phẳng, trần gọn sạch và che nhẹ bằng vách lam gỗ thoáng tách phòng khách."
  },
  "case-16": {
    src: "assets/case-16.webp",
    badge: "Phối cảnh án lệ · Bếp chữ L & tách cửa WC tầng 1",
    caption: "Bố trí bếp nấu – chậu rửa theo hệ tủ chữ L có khoảng đệm khô cạnh cửa sổ vườn sau, dựng tường đệm xoay khuất cửa WC khỏi tầm nhìn."
  },
  "case-09": {
    src: "assets/case-09.webp",
    badge: "Phối cảnh án lệ · Chung cư 2PN cửa đối thang máy",
    caption: "Lập sảnh đệm huyền quan bằng vách lam gỗ thoáng, tủ giày thấp và cây lá to để chặn tầm nhìn từ hành lang và phá luồng gió xuyên ban công."
  },
  "case-10": {
    src: "assets/case-10.webp",
    badge: "Phối cảnh án lệ · Nhà ống 4×16m cầu thang & hậu trạch",
    caption: "Che nhịp cầu thang bằng vách lam gỗ lùi sâu khỏi cửa chính, đồng thời mở sân vườn giếng trời phía sau giúp đối lưu gió suốt chiều dài nhà."
  },
  "case-11": {
    src: "assets/case-11.webp",
    badge: "Phối cảnh án lệ · Ban công hướng Tây chống nắng & 5–4",
    caption: "Lắp hệ lam gỗ xoay kết hợp cây tán dày ngoài ban công và rèm hai lớp cản nhiệt bên trong, giữ phòng khách sáng dịu, mát mẻ buổi chiều."
  },
  "case-12": {
    src: "assets/case-12.webp",
    badge: "Phối cảnh án lệ · Nhà phố góc ngã ba Phản Cung",
    caption: "Dựng tường đá uốn cong cùng hàng tre xanh nhiều lớp bao bọc góc mặt tiền hướng Đông, mở cổng gỗ lệch trục vào sân vườn yên tĩnh."
  }
};

const VN_SCENARIO_PLATES = {
  "vn-lo-xung": {
    src: "assets/vn-01.webp",
    badge: "Phối cảnh hóa giải · Kịch bản 1",
    caption: "Hóa giải đường đâm thẳng: lập tường bồn đá trồng hàng tre đệm, đặt cổng gỗ lệch trục và tạo khoảng hiên đệm sâu che cửa chính."
  },
  "vn-nha-ong-bi": {
    src: "assets/vn-02.webp",
    badge: "Phối cảnh hóa giải · Kịch bản 2",
    caption: "Nhà ống thông khí tự nhiên: mở giếng trời trung tâm kèm mái chớp hút gió, vườn cây tầng 1 và cầu thang hở bậc dẫn khí lên trên."
  },
  "vn-huong-tay": {
    src: "assets/vn-03.webp",
    badge: "Phối cảnh hóa giải · Kịch bản 3",
    caption: "Chống nắng Tây 2 lớp: kết hợp tường gạch bông gió đất nung, hệ lam gỗ chắn nắng xoay và logia lùi sâu phủ cây xanh làm mát."
  },
  "vn-huong-nam-v9": {
    src: "assets/vn-04.webp",
    badge: "Phối cảnh hóa giải · Kịch bản 4",
    caption: "Nhà hướng Nam Vận 9: mở cửa kính khung gỗ rộng ra sân Minh Đường thoáng sáng kết hợp mặt nước tĩnh điều hòa vi khí hậu."
  },
  "vn-thap-hon-duong": {
    src: "assets/vn-05.webp",
    badge: "Phối cảnh hóa giải · Kịch bản 5",
    caption: "Nhà thấp hơn mặt đường: làm bậc chắn dốc kèm rãnh thu nước ngang trước hiên, nâng cốt sảnh đệm khô và sàn gỗ phòng khách."
  },
  "vn-tang-1-xe-dien": {
    src: "assets/vn-06.webp",
    badge: "Phối cảnh hóa giải · Kịch bản 6",
    caption: "Tầng 1 để xe máy & xe điện an toàn: tách khu để xe bằng vách kính khung thép ngăn khói, lắp quạt thông gió cao và bình chữa cháy."
  },
  "vn-mien-bac-nom": {
    src: "assets/vn-07.webp",
    badge: "Phối cảnh hóa giải · Kịch bản 7",
    caption: "Miền Bắc mùa nồm: đóng kín cửa kính gioăng kín, bật máy hút ẩm giữ sàn gỗ khô ráo và ưu tiên tường vôi thoáng khí."
  },
  "vn-cua-thang-may": {
    src: "assets/vn-08.webp",
    badge: "Phối cảnh hóa giải · Kịch bản 8",
    caption: "Căn hộ cửa đối thang máy: tạo sảnh đệm huyền quan bằng vách lam gỗ thoáng kết hợp tủ giày thấp, giữ kín đáo cho phòng khách."
  },
  "vn-cua-ban-cong": {
    src: "assets/vn-09.webp",
    badge: "Phối cảnh hóa giải · Kịch bản 9",
    caption: "Căn hộ cửa thông ban công: đặt tủ gỗ bo tròn kèm cây lá to giảm luồng gió thẳng, kết hợp rèm voan hai lớp lọc nắng ở cửa ban công."
  },
  "vn-studio-nha-tro": {
    src: "assets/vn-10.webp",
    badge: "Phối cảnh hóa giải · Kịch bản 10",
    caption: "Studio 18–25 m²: dùng bình phong khung tre vải thoáng tách giường ngủ khỏi góc làm việc sáng cửa sổ và bếp gọn gần cửa vào."
  },
  "vn-ccmn-mot-thang": {
    src: "assets/vn-11.webp",
    badge: "Phối cảnh hóa giải · Kịch bản 11",
    caption: "Chung cư mini một thang: tách khu để xe bằng cửa kính khung thép ngăn khói, mở giếng trời thoát khói đỉnh thang và bố trí thang thoát hiểm ngoài trời."
  },
  "vn-bep-wc-sat": {
    src: "assets/vn-12.webp",
    badge: "Phối cảnh hóa giải · Kịch bản 12",
    caption: "Bếp và WC sát nhau: xoay bếp chữ L ra sát cửa sổ thoáng khí, dựng tường đệm đặc che tầm nhìn thẳng và giữ cửa WC đóng kín có thông gió."
  }
};

const VN_SCENARIO_DIAGRAM_PLATES = {
  "vn-lo-xung": {
    src: "assets/vndiag-01-lo-xung.webp",
    badge: "Trước → Sau · Hóa Giải Lộ Xung Ngã Ba",
    caption: "Trái (Trước): cửa chính mở thẳng trục đường đâm trực diện. Phải (Sau): dựng bồn gạch trồng tre tán dày chắn xung lực, nâng bậc đệm và dịch cổng gỗ lệch trục."
  },
  "vn-nha-ong-bi": {
    src: "assets/vndiag-02-nha-ong-bi.webp",
    badge: "Trước → Sau · Mở Sáng & Thông Gió Nhà Ống",
    caption: "Trái (Trước): nhà ống 4 tầng kín mít, tối ẩm ở khu cầu thang giữa. Phải (Sau): mở giếng trời kính lấy sáng giữa nhà kèm cây xanh và ô thoát khí sau, thông thoáng mọi tầng."
  },
  "vn-huong-tay": {
    src: "assets/vndiag-03-huong-tay.webp",
    badge: "Trước → Sau · Chống Nóng Mặt Tiền Hướng Tây",
    caption: "Trái (Trước): mảng kính lớn hướng Tây phơi nắng chiều gay gắt làm phòng nóng bức. Phải (Sau): bổ sung lô-gia sâu, lam gỗ che nắng đứng và mảng xanh ban công hạ nhiệt rõ rệt."
  },
  "vn-huong-nam-v9": {
    src: "assets/vndiag-04-huong-nam-v9.webp",
    badge: "Trước → Sau · Cân Bằng Nhà Hướng Nam Vận 9",
    caption: "Trái (Trước): đặt hồ nước lớn ngay sân trước phương Nam (Chính Thần hạ thủy), sân sau bừa bộn. Phải (Sau): giữ sân Nam lát đá khô thoáng, dời hồ sen tĩnh ra vườn Bắc (Linh Thần)."
  },
  "vn-thap-hon-duong": {
    src: "assets/vndiag-05-thap-hon-duong.webp",
    badge: "Trước → Sau · Xử Lý Nền Nhà Thấp Hơn Mặt Đường",
    caption: "Trái (Trước): nước mưa từ mặt đường cao tràn thẳng vào nền nhà trũng gây ẩm mốc. Phải (Sau): làm rãnh thu nước có song chắn trước cửa, nâng gờ bậc và cốt nền khô ráo."
  },
  "vn-tang-1-xe-dien": {
    src: "assets/vndiag-06-tang-1-xe-dien.webp",
    badge: "Trước → Sau · Tầng 1 Để & Sạc Xe Điện An Toàn PCCC",
    caption: "Trái (Trước): sạc xe điện ngay dưới cầu thang hở kèm đồ dễ cháy chất quanh. Phải (Sau): tách riêng kho xe bằng vách ngăn cháy, lắp bình chữa cháy cạnh cửa và cửa thang kín khói."
  },
  "vn-mien-bac-nom": {
    src: "assets/vndiag-07-mien-bac-nom.webp",
    badge: "Trước → Sau · Kiểm Soát Nồm Ẩm Miền Bắc",
    caption: "Trái (Trước): mở toang cửa khi trời nồm khiến hơi ẩm ngưng tụ ướt sũng nền gạch và tường. Phải (Sau): đóng kín cửa kính ngăn ẩm ngoài trời và chạy máy hút ẩm giữ sàn khô thoáng."
  },
  "vn-cua-thang-may": {
    src: "assets/vndiag-08-cua-thang-may.webp",
    badge: "Trước → Sau · Cửa Căn Hộ Đối Diện Thang Máy",
    caption: "Trái (Trước): cửa thang máy mở thẳng tầm nhìn và tiếng ồn vào sofa phòng khách. Phải (Sau): dựng vách lam gỗ thoáng kết hợp tủ giày tạo khoảng đệm Huyền Quan kín đáo, êm dịu."
  },
  "vn-cua-ban-cong": {
    src: "assets/vndiag-09-cua-ban-cong.webp",
    badge: "Trước → Sau · Hóa Giải Cửa Chính Thông Ban Công",
    caption: "Trái (Trước): cửa chính mở thẳng ra cửa kính ban công tạo luồng gió lùa xuyên tâm. Phải (Sau): đặt tủ thấp kèm vách lam gỗ thoáng tạo Huyền Quan và rèm voan làm dịu dòng khí."
  },
  "vn-studio-nha-tro": {
    src: "assets/vndiag-10-studio-nha-tro.webp",
    badge: "Trước → Sau · Tối Ưu Phòng Studio & Nhà Trọ Nhỏ",
    caption: "Trái (Trước): giường kê đối thẳng cửa mở, sát khu bếp và đồ đạc phơi bừa bộn. Phải (Sau): tách góc ngủ tựa tường đặc sau kệ sách gỗ thoáng, dọn lối đi sạch và đặt bàn học gần cửa sổ."
  },
  "vn-ccmn-mot-thang": {
    src: "assets/vndiag-11-ccmn-mot-thang.webp",
    badge: "Trước → Sau · An Toàn PCCC Chung Cư Mini 1 Thang",
    caption: "Trái (Trước): bãi xe tầng 1 thông thẳng thang bộ hở lên các tầng ngủ, ban công bịt chuồng cọp kín. Phải (Sau): ngăn cháy kho xe, lắp cửa ngăn khói từng tầng, mở ô thoát nạn ban công và sân thượng."
  },
  "vn-bep-wc-sat": {
    src: "assets/vndiag-12-bep-wc-sat.webp",
    badge: "Trước → Sau · Hóa Giải Bếp Nấu Sát Nhà Vệ Sinh",
    caption: "Trái (Trước): bếp nấu đặt ngay cạnh cửa WC mở toang, bám khói dầu và thiếu thông gió. Phải (Sau): lắp máy hút mùi công suất đủ, dựng vách gỗ chắn và gắn tay co tự đóng kèm quạt hút cho WC."
  }
};

const GLOSSARY_PLATES = {
  "tang-phong-tu-khi": {
    src: "assets/gl-tang-phong.webp",
    badge: "Minh họa thuật ngữ · Tàng Phong Tụ Khí",
    caption: "Thế đất lý tưởng được đồi núi uốn cong che gió dữ sau lưng và hai bên, phía trước có dòng nước êm uốn lượn tụ khí."
  },
  "tu-linh": {
    src: "assets/gl-tu-linh.webp",
    badge: "Minh họa thuật ngữ · Tứ Linh (Tứ Tượng)",
    caption: "Thế ghế bành tự nhiên: Huyền Vũ cao vững phía sau, Thanh Long bên trái nhỉnh hơn Bạch Hổ bên phải, trước mặt là Chu Tước minh đường thoáng đãng."
  },
  "minh-duong": {
    src: "assets/gl-minh-duong.webp",
    badge: "Minh họa thuật ngữ · Minh Đường",
    caption: "Khoảng sân sáng, rộng và gọn gàng trước cửa chính giúp đón nắng gió hiền hòa, điều tiết nhịp khí trước khi vào nhà."
  },
  "am-duong": {
    src: "assets/gl-am-duong.webp",
    badge: "Minh họa thuật ngữ · Âm Dương",
    caption: "Sự cân bằng động – tĩnh trong kiến trúc: hiên gỗ ngoài trời ngập nắng (Dương) chuyển tiếp hài hòa vào góc trà tĩnh dịu bóng râm (Âm)."
  },
  "ngu-hanh": {
    src: "assets/gl-ngu-hanh.webp",
    badge: "Minh họa thuật ngữ · Ngũ Hành Vật Liệu",
    caption: "Năm thuộc tính vật liệu cơ bản: Mộc (gỗ), Hỏa (gạch nung & nến ấm), Thổ (đá vôi), Kim (đồng thau) và Thủy (nước tĩnh trong bát men ngọc)."
  },
  "la-kinh": {
    src: "assets/gl-la-kinh.webp",
    badge: "Minh họa thuật ngữ · La Kinh",
    caption: "Sơ đồ kỹ thuật 3 vòng cốt lõi: Thiên Trì tâm kim (mũi đỏ chỉ Bắc từ 0°), Hậu Thiên Bát Quái (8 quẻ vẽ hào từ trong ra ngoài) và 24 Sơn Tam Nguyên Long."
  },
  "huyen-quan": {
    src: "assets/gl-huyen-quan.webp",
    badge: "Minh họa thuật ngữ · Huyền Quan",
    caption: "Sảnh đệm giữa cửa chính và phòng khách dùng sàn đá thấp, ghế gỗ và vách lam thoáng để giảm xung khí trực diện và giữ riêng tư."
  },
  "tai-vi": {
    src: "assets/gl-tai-vi.webp",
    badge: "Minh họa thuật ngữ · Minh Tài Vị",
    caption: "Góc chéo 45° yên tĩnh tựa hai tường đặc vững chãi: giữ gọn gàng, sạch sáng, bày đèn bàn ấm áp và cây lá tròn xanh tốt."
  },
  "thong-thuy-phu-bi": {
    src: "assets/gl-thong-thuy.webp",
    badge: "Minh họa thuật ngữ · Thông Thủy & Phủ Bì",
    caption: "Luôn phân biệt rõ kích thước lọt lòng sử dụng (thông thủy bên trong khuôn) với kích thước phủ bì (tính cả nẹp gỗ ngoài) khi đo thước Lỗ Ban."
  },
  "phan-cung-sat": {
    src: "assets/gl-phan-cung.webp",
    badge: "Minh họa thuật ngữ · Phản Cung Sát",
    caption: "Nhà nằm ở lưng ngoài khúc cua đường: lùi sân đệm, dựng tường đá uốn cong và trồng hàng tre dày nhiều lớp để chắn ồn và bụi giao thông."
  },
  "lo-xung-sat": {
    src: "assets/ld-lo-xung.webp",
    badge: "Sơ đồ minh họa · Lộ Xung Sát",
    caption: "Đường đâm thẳng vào cửa chính gây ồn, bụi và đèn pha: ưu tiên tạo sảnh đệm, bồn cây hoặc bình phong giảm xung trước khi mở cửa."
  },
  "xuyen-duong-sat": {
    src: "assets/ld-xuyen-duong.webp",
    badge: "Sơ đồ minh họa · Xuyên Đường Sát",
    caption: "Cửa chính thông thẳng cửa sau/ban công khiến luồng gió lùa nhanh: hóa giải bằng tủ thấp bo tròn, lam gỗ hoặc cây xanh điều tiết khí."
  },
  "xa-ngang-ap-dinh": {
    src: "assets/ld-giuong-xa.webp",
    badge: "Sơ đồ minh họa · Xà Ngang Áp Đỉnh",
    caption: "Dầm ngang đè trực tiếp trên giường ngủ/bàn làm việc tạo áp lực thị giác: ưu tiên dịch chuyển vị trí hoặc đóng trần phẳng che dầm."
  },
  "guong-chieu-sat": {
    src: "assets/ld-guong-giuong.webp",
    badge: "Sơ đồ minh họa · Gương Chiếu Sát",
    caption: "Gương soi phản chiếu trực tiếp giường ngủ dễ gây giật mình về đêm: chuyển sang mặt hông tủ hoặc cánh trong tủ áo."
  },
  "ban-tho-huong-tho": {
    src: "assets/diag-13-ban-tho-kien-truc.webp",
    badge: "Sơ đồ kiến trúc · Bàn Thờ & Hướng Thờ",
    caption: "Bố trí bàn thờ tựa tường đặc tĩnh, tránh sát vách WC hoặc bếp, đảm bảo an toàn khói hương và thông gió nhẹ."
  },
  "bat-trach": {
    src: "assets/diag-02-dong-tay-tu-trach.webp",
    badge: "Sơ đồ thuật ngữ · Bát Trạch",
    caption: "Đối chiếu Đông Tứ Trạch và Tây Tứ Trạch dựa trên Mệnh Quái từng thành viên để tham khảo phương hướng phụ trợ."
  },
  "duong-trach-tam-yeu": {
    src: "assets/diag-08-mon-chu-tao.webp",
    badge: "Sơ đồ thuật ngữ · Dương Trạch Tam Yếu",
    caption: "Ba trọng điểm cốt lõi của nhà ở: Môn (cửa chính), Chủ (phòng ngủ chính) và Táo (khu bếp nấu)."
  },
  "gieng-troi": {
    src: "assets/vn-02.webp",
    badge: "Phối cảnh minh họa · Giếng Trời",
    caption: "Giếng trời trung tâm kèm mái chớp hút gió giúp nhà ống sâu nhận ánh sáng tự nhiên và thoát khí nóng đối lưu."
  },
  "cau-thang-khi-dao": {
    src: "assets/diag-16-gieng-troi-pccc.webp",
    badge: "Sơ đồ kỹ thuật · Cầu Thang Khí Đạo",
    caption: "Trục thang vừa dẫn luồng khí liên tầng vừa là tuyến thoát nạn quan trọng — luôn giữ thông thoáng và sáng rõ."
  },
  "hoa-giai-khong-dung-vat-pham": {
    src: "assets/diag-17-hoa-giai-4-buoc.webp",
    badge: "Quy trình 4 bước · Hóa Giải Không Dùng Vật Phẩm",
    caption: "Ưu tiên điều chỉnh kiến trúc, ánh sáng, thông gió và công năng trước khi cân nhắc bất kỳ giải pháp trang trí nào."
  },
  "hoa-giai-thong-quan": {
    src: "assets/diag-17-hoa-giai-4-buoc.webp",
    badge: "Nguyên lý · Hóa Giải Thông Quan",
    caption: "Dùng hành trung gian để giảm xung khắc giữa hai yếu tố không gian theo quy trình thẩm định 4 bước."
  },
  "huyen-khong-phi-tinh": {
    src: "assets/tool-tinhban.webp",
    badge: "Công cụ · Huyền Không Phi Tinh",
    caption: "Lập tinh bàn cửu cung theo Vận nhập trạch và độ số 24 Sơn để đối chiếu cặp Sơn – Hướng và Lưu Niên."
  },
  "huyen-khong-dai-quai": {
    src: "assets/vb-bagua.webp",
    badge: "Sơ đồ gốc · Bát Quái & 24 Sơn",
    caption: "Nền tảng 8 cung × 3 sơn (mỗi sơn 15°) giúp đối chiếu độ số la kinh trước khi học sâu các lớp quái nâng cao."
  },
  "huong-nha-toa-son": {
    src: "assets/diag-12-huong-chung-cu.webp",
    badge: "Sơ đồ thực địa · Tọa Sơn & Hướng Nhà",
    caption: "Nguyên tắc xác định mặt đón khí (hướng) và phần tựa (tọa) cho nhà phố lẫn căn hộ chung cư trên cao."
  },
  "van-9": {
    src: "assets/vn-04.webp",
    badge: "Phối cảnh Vận 9 · 2024–2043",
    caption: "Giai đoạn Hạ Nguyên Vận 9 (Hỏa – Ly): minh họa không gian hướng Nam thông thoáng kết hợp mặt nước tĩnh điều hòa vi khí hậu."
  },
  "van-chung-cu": {
    src: "assets/diag-12-huong-chung-cu.webp",
    badge: "Sơ đồ thực địa · Vận Chung Cư",
    caption: "Phân tích hướng ban công, sảnh tầng và thời điểm nhận bàn giao/nhập trạch để tính Vận cho căn hộ."
  },
  "thuoc-lo-ban": {
    src: "assets/diag-15-lo-ban.webp",
    badge: "Sơ đồ thước · Thước Lỗ Ban",
    caption: "Phân biệt rõ công dụng 3 loại thước (52.2 cm Thông thủy · 42.9 cm Dương trạch · 38.8 cm Âm phần) khi đo cửa và nội thất."
  },
  "thai-tue": {
    src: "assets/diag-10-thanh-mon-thai-tue.webp",
    badge: "Sơ đồ phương vị · Thái Tuế",
    caption: "Đối chiếu phương vị Thái Tuế và Tam Sát hàng năm để tránh động thổ, khoan đục kéo dài không cần thiết."
  },
  "tam-sat": {
    src: "assets/diag-10-thanh-mon-thai-tue.webp",
    badge: "Sơ đồ phương vị · Tam Sát",
    caption: "Khoanh vùng 3 sơn Tam Sát theo địa chi năm để quản lý rủi ro khi sửa chữa và khởi công."
  },
  "nom-am": {
    src: "assets/vn-07.webp",
    badge: "Vi khí hậu VN · Mùa Nồm Ẩm",
    caption: "Đóng kín cửa gioăng cao su, dùng máy hút ẩm và chọn vật liệu thoáng khí giúp giảm đọng nước sàn nhà miền Bắc."
  },
  "duong-trach": {
    src: "assets/diag-05-tu-linh-nha-pho.webp",
    badge: "Sơ đồ thuật ngữ · Dương Trạch",
    caption: "Ứng dụng bố cục Tứ Linh vào nhà ở hiện đại: tựa sau vững chắc, mở thoáng phía trước và cân đối hai bên."
  },
  "thien-tram-sat": {
    src: "assets/diag-07-hinh-sat-do-thi.webp",
    badge: "Hình sát đô thị · Thiên Trảm Sát",
    caption: "Nhận diện khe hở hẹp giữa hai cao ốc gây gió luồn mạnh và cách che chắn bằng lam gió, cây xanh, kính cách âm."
  },
  "dai-khong-vong": {
    src: "assets/diag-04-phan-kim.webp",
    badge: "Kỹ thuật đo · Đại Không Vong",
    caption: "Ranh giới giáp cung (giữa hai quái Hậu Thiên): tránh lấy độ số rơi đúng vạch phân cung vì khí dễ lẫn tạp."
  },
  "tieu-khong-vong": {
    src: "assets/diag-04-phan-kim.webp",
    badge: "Kỹ thuật đo · Tiểu Không Vong",
    caption: "Ranh giới giữa hai sơn liền kề trong cùng một cung: cần đo lặp lại nhiều lần ở khoảng thoáng xa kim loại."
  },
  "xuat-quai-khong-vong": {
    src: "assets/diag-04-phan-kim.webp",
    badge: "Kỹ thuật đo · Xuất Quái Không Vong",
    caption: "Sơ đồ phân kim giúp kiểm tra độ lệch ±1.5° ở ranh giới sơn/quái trước khi chốt tinh bàn."
  },
  "luu-nien-phi-tinh": {
    src: "assets/diag-09-nha-huong-nam-v9.webp",
    badge: "Huyền Không · Lưu Niên Phi Tinh",
    caption: "Chồng lớp sao năm hiện hành lên tinh bàn gốc để nhận biết cung kích hoạt hoặc cần giữ yên trong năm."
  },
  "long-mach": {
    src: "assets/diag-01-tang-phong.webp",
    badge: "Loan Đầu · Long Mạch",
    caption: "Hiểu đúng Long Mạch dưới góc độ địa hình, thoát nước và độ ổn định nền đất trước khi xây dựng."
  },
  "thuy-phap-duong-trach": {
    src: "assets/diag-06-ba-tang-minh-duong.webp",
    badge: "Sơ đồ · Thủy Pháp Dương Trạch",
    caption: "Ứng dụng đường nước, sảnh thoáng và giao thông 3 tầng Minh Đường trong quy hoạch nhà phố hiện đại."
  },
  "thuy-tinh-ho-ca": {
    src: "assets/vn-04.webp",
    badge: "Ứng dụng · Mặt Nước Tĩnh",
    caption: "Mặt nước êm, sạch đặt ở hướng đón gió trước sân giúp làm mát không khí và tăng chiều sâu Minh Đường."
  },
  "chinh-than-linh-than": {
    src: "assets/diag-09-nha-huong-nam-v9.webp",
    badge: "Huyền Không · Chính Thần & Linh Thần",
    caption: "Nguyên lý phối hợp Sơn (đặc, tĩnh) và Thủy (thoáng, động) theo thời vận để giữ cân bằng nhà Vận 9."
  }
};

const AUDIT_LOAN_DAU_PLATES = {
  "xuyen-duong": {
    src: "assets/ld-xuyen-duong.webp",
    badge: "Lỗi 01 · Xuyên Đường Sát",
    caption: "Cửa chính nhìn thẳng ra ban công hoặc cửa hậu tạo luồng gió lùa xuyên nhà, khiến sinh khí không kịp tụ lại tại Minh Đường nội thất."
  },
  "lo-xung": {
    src: "assets/ld-lo-xung.webp",
    badge: "Lỗi 02 · Lộ Xung Sát",
    caption: "Trục đường hoặc ngõ thẳng đâm trực diện vào cửa chính ở cuối ngã ba chữ T, mang theo luồng gió mạnh, ánh đèn pha và bụi ồn áp sát mặt tiền."
  },
  "minh-duong-toi": {
    src: "assets/ld-minh-duong-toi.webp",
    badge: "Lỗi 03 · Minh Đường Tối & Chật",
    caption: "Khoảng đệm trước cửa chính bị tủ giày, đồ đạc bừa bộn và tường chắn làm tối hẹp, cản trở ánh sáng tự nhiên và lối nạp khí vào nhà."
  },
  "nang-on-tay": {
    src: "assets/ld-nang-on-tay.webp",
    badge: "Lỗi 04 · Mặt Tiền Tây Nắng Gắt",
    caption: "Mặt tiền kính mở thẳng hướng Tây không có lam gỗ hay ban công sâu che chắn, khiến bức xạ nhiệt chiều gắt và tiếng ồn đường phố dội thẳng vào phòng."
  },
  "nha-ong-bi": {
    src: "assets/ld-nha-ong-bi.webp",
    badge: "Lỗi 05 · Nhà Ống Bí Khí",
    caption: "Nhà ống chiều sâu lớn, ba mặt tường kín không có giếng trời hay cửa thoáng sau, tạo vùng khí tù ẩm tối kéo dài giữa thân nhà."
  },
  "wc-doi-cua": {
    src: "assets/ld-wc-doi-cua.webp",
    badge: "Lỗi 06 · WC Đối Cửa Chính / Phòng Ăn",
    caption: "Cửa nhà vệ sinh mở thẳng trục với cửa chính hoặc khu ăn uống, dễ làm uế khí và ẩm mùi thoát trực tiếp vào không gian sinh hoạt chung."
  },
  "bep-xung": {
    src: "assets/ld-bep-xung.webp",
    badge: "Lỗi 07 · Bếp Xung Thủy – Hỏa & WC",
    caption: "Bếp nấu kẹp sát giữa chậu rửa và tủ lạnh, lại mở gần cửa nhà vệ sinh, gây bất tiện thao tác, ẩm nóng xung khắc và ảnh hưởng vệ sinh thực phẩm."
  },
  "giuong-xa": {
    src: "assets/ld-giuong-xa.webp",
    badge: "Lỗi 08 · Giường Dưới Xà Ngang & Thiếu Điểm Tựa",
    caption: "Dầm bê tông lớn vắt ngang phía trên giường ngủ trong khi đầu giường tựa vào mảng kính cửa sổ thay vì tường đặc, gây cảm giác đè nén và bất an."
  },
  "guong-giuong": {
    src: "assets/ld-guong-giuong.webp",
    badge: "Lỗi 09 · Gương Soi Chiếu Thẳng Giường Ngủ",
    caption: "Tấm gương lớn đặt đối diện trực tiếp cuối giường phản chiếu toàn bộ vùng ngủ và ánh sáng ngoài cửa, dễ gây giật mình và rối loạn giấc ngủ ban đêm."
  },
  "ban-tho-wc": {
    src: "assets/ld-ban-tho-wc.webp",
    badge: "Lỗi 10 · Bàn Thờ Tựa Lưng Tường Nhà Vệ Sinh",
    caption: "Bàn thờ kê áp sát bức tường ngăn mỏng dùng chung với đường ống cấp thoát nước và bồn cầu phía sau, làm mất sự trang nghiêm và dễ thấm ẩm lâu dài."
  }
};

const VISUAL_BASICS_PLATES = {
  "elem": {
    src: "assets/vb-elem.webp",
    badge: "Nhập Môn · Ngũ Hành Trong Vật Liệu Kiến Trúc",
    caption: "Năm hành Mộc – Hỏa – Thổ – Kim – Thủy hiện diện trực tiếp qua vật liệu, ánh sáng và chất cảm không gian: gỗ tre, gạch nung, đất gốm, kim loại đá và mặt nước tĩnh."
  },
  "bagua": {
    src: "assets/vb-bagua.webp",
    badge: "Nhập Môn · Bát Quái & 24 Sơn Trên La Kinh",
    caption: "Đối chiếu 8 phương vị Bát Quái và 24 Sơn trên bản vẽ địa hình tổng thể để xác định chính xác tọa hướng ngôi nhà theo chuẩn Bắc từ."
  },
  "star": {
    src: "assets/vb-star.webp",
    badge: "Nhập Môn · Cửu Cung & Đọc Tinh Bàn Huyền Không",
    caption: "Chia mặt bằng thành 9 cung xoay quanh Trung Cung sáng thoáng để đọc cặp Sơn Tinh (nhân đinh, sức khỏe) và Hướng Tinh (tài lộc, sinh khí) theo từng phòng."
  },
  "compare": {
    src: "assets/hc-compare.webp",
    badge: "So Sánh 2 Phương Án · Quy Tắc 70 / 20 / 10",
    caption: "Đặt hai lựa chọn nhà ở cạnh nhau trên cùng hệ quy chiếu khách quan: 70% Loan Đầu nắng gió, 20% công năng mặt bằng và 10% Lý Khí trước khi quyết định mua hoặc thuê."
  }
};

const LIGHTBOX_ANNOTATIONS = {
  "case-10.webp": [
    { x: 20, y: 74, label: "Sảnh xe & cửa đệm" },
    { x: 35, y: 76, label: "Phòng khách (Nội)" },
    { x: 48, y: 54, label: "Cầu thang nan thoáng" },
    { x: 64, y: 74, label: "Bếp & bàn ăn" },
    { x: 84, y: 54, label: "Giếng trời & cây xanh" },
    { x: 50, y: 24, label: "Tầng mái thông gió" }
  ],
  "vndiag-01-lo-xung.webp": [
    { x: 26, y: 70, label: "Trước: Cửa trực xung" },
    { x: 70, y: 55, label: "Sau: Tre + tường đệm" },
    { x: 79, y: 69, label: "Cổng lệch trục" }
  ],
  "gl-la-kinh.webp": [
    { x: 67, y: 50, label: "Thiên Trì (tâm kim 0°)" },
    { x: 67, y: 36, label: "8 quẻ Hậu Thiên" },
    { x: 67, y: 17, label: "24 Sơn (15°/sơn)" }
  ],
  "vb-bagua.webp": [
    { x: 30, y: 50, label: "Kim đỏ Bắc từ (0°)" },
    { x: 30, y: 34, label: "Khảm · Nhâm–Tý–Quý" },
    { x: 69, y: 36, label: "Bảng 8 cung × 3 sơn" }
  ]
};
