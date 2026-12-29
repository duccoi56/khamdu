// Kham Dư v31.6 — 81 Tổ hợp Song Tinh Huyền Không (1–1 đến 9–9)
// Chuẩn Huyền Không Bí Chỉ · Phi Tinh Phú · Thẩm Thị Huyền Không Học
const STAR_COMBO_PAIRS = {
  "1-1": {
    name: "Song Nhất Đồng Cung · Văn Tài Tỷ Hòa",
    han: "雙一同宮",
    tone: "good",
    elem: "Thủy – Thủy tỷ hòa",
    meaning: "Đắc vận (Vận 9 là Sinh Khí, Vận 1 Đương Vận) chủ thông minh, học hành đỗ đạt, nhân duyên và ngoại giao hanh thông. Thất vận dễ hao tán tiền bạc, lạnh lẽo, nam giới hay đi xa hoặc bệnh về thận – tai.",
    remedy: "Vận 9 là Sinh Khí rất đáng kích hoạt: giữ sáng thoáng, sạch sẽ, có thể đặt bàn học/bàn làm việc hoặc thủy cảnh nhỏ động nhẹ."
  },
  "1-2": {
    name: "Nhị Hắc Khắc Nhất Bạch · Thổ Khắc Thủy",
    han: "土剋水",
    tone: "bad",
    elem: "Thổ khắc Thủy",
    meaning: "Khôn Thổ (2) khắc Khảm Thủy (1): khi thất vận dễ sinh bệnh tiêu hóa, thận – tiết niệu, phụ nữ lấn quyền hoặc gia đạo bất hòa. Trong Vận 9, sao 1 là Sinh Khí và sao 2 bắt đầu chuyển Tiến Khí nên hung tính giảm nhưng vẫn cần tiết Thổ.",
    remedy: "Ưu tiên dùng hành Kim để thông quan (Thổ sinh Kim, Kim sinh Thủy): tông màu trắng/xám bạc, đồ kim loại tròn, giữ khô ráo thoáng khí, tránh đặt chậu đất/đá lớn."
  },
  "1-3": {
    name: "Nhất Tam Thủy Mộc Tương Sinh",
    han: "水木相生",
    tone: "warn",
    elem: "Thủy sinh Mộc",
    meaning: "Khảm Thủy (1) sinh Chấn Mộc (3): đắc vận chủ năng động, dám nghĩ dám làm, danh tiếng tăng nhanh. Thất vận (sao 3 là Thị Phi) dễ sinh khẩu thiệt, tranh cãi pháp lý hoặc nóng nảy bốc đồng.",
    remedy: "Vận 9 sao 1 là sinh khí nhưng sao 3 thất vận: giữ gọn gàng, thêm ánh sáng ấm (Hỏa nhẹ) để tiết bớt Mộc khí thị phi, tránh để đồ gỗ cũ ẩm mốc."
  },
  "1-4": {
    name: "Tứ Nhất Đồng Cung · Văn Xương Khoa Bảng",
    han: "四一同宮",
    tone: "good",
    elem: "Thủy sinh Mộc",
    meaning: "Cổ thư ghi 'Tứ Nhất đồng cung, chuẩn phát khoa danh chi hiển': Khảm Thủy sinh Tốn Mộc là tổ hợp Văn Xương bậc nhất, chủ trí tuệ, thi cử, sáng tác và thanh danh. Nếu Loan Đầu xấu (ẩm thấp, u tối) mới dễ sinh đào hoa phiền toái.",
    remedy: "Rất hợp đặt phòng học, phòng làm việc, tủ sách; giữ ánh sáng tự nhiên dồi dào, không khí lưu thông sạch sẽ."
  },
  "1-5": {
    name: "Ngũ Hoàng Khắc Nhất Bạch · Thủy Thổ Giao Chiến",
    han: "五一剋戰",
    tone: "bad",
    elem: "Thổ khắc Thủy",
    meaning: "Ngũ Hoàng đại sát (Thổ) khắc Nhất Bạch (Thủy): chủ bệnh về tai, thận, huyết áp, tiêu hóa hoặc trắc trở công việc nếu bị động khí (cửa, bếp, khoan đục) kích phát.",
    remedy: "Tuyệt đối giữ tĩnh, tránh sửa chữa/động thổ; dùng hành Kim tĩnh (vật liệu kim loại tĩnh, tông trắng–xám bạc) để tiết Thổ sinh Thủy, tránh treo vật chuyển động hay phát tiếng ồn."
  },
  "1-6": {
    name: "Nhất Lục Cộng Tông · Kim Thủy Tương Sinh",
    han: "一六共宗",
    tone: "good",
    elem: "Kim sinh Thủy",
    meaning: "Theo Hà Đồ, 1–6 đồng tông Bắc phương, Càn Kim sinh Khảm Thủy: chủ trí tuệ sắc bén, uy tín nghề nghiệp, quý nhân phù trợ, rất lợi cho quản lý, kỹ thuật và học thuật. Chỉ kỵ khi quá ẩm tối dễ sinh cô độc.",
    remedy: "Giữ không gian ngăn nắp, ánh sáng cân bằng; phù hợp làm phòng làm việc, phòng khách hoặc phòng ngủ người lớn tuổi."
  },
  "1-7": {
    name: "Nhất Thất Kim Thủy Đa Tình · Đào Hoa Giao Tiếp",
    han: "金水多情",
    tone: "warn",
    elem: "Kim sinh Thủy",
    meaning: "Đoài Kim (7) sinh Khảm Thủy (1): đắc vận lợi cho giao tiếp, nghệ thuật, bán hàng, truyền thông. Thất vận (sao 7 là Phá Quân) dễ vướng thị phi tình cảm, lời ăn tiếng nói hoặc hao tài vì người quen.",
    remedy: "Giữ ánh sáng rõ ràng, không gian thanh lịch, tránh trang trí quá lòe loẹt hoặc đặt gương đối diện giường ngủ tại cung này."
  },
  "1-8": {
    name: "Nhất Bát Thổ Khắc Thủy · Bạch Tinh Tương Khắc",
    han: "一八相剋",
    tone: "warn",
    elem: "Thổ khắc Thủy",
    meaning: "Cấn Thổ (8) khắc Khảm Thủy (1): tuy cả hai đều là Bạch Tinh cát lợi nhưng Ngũ Hành tương khắc. Vận 9 sao 8 đã thoái khí nên dễ gây trở ngại nhỏ cho trẻ em, bệnh tai/thận hoặc áp lực tài chính nếu bày trí nặng nề.",
    remedy: "Dùng hành Kim làm cầu nối (trắng, bạc, thiết bị kim loại gọn gàng) và tăng thông gió để điều hòa Thổ – Thủy."
  },
  "1-9": {
    name: "Nhất Cửu Thủy Hỏa Ký Tế · Đương Sinh Tương Phùng",
    han: "水火既濟",
    tone: "good",
    elem: "Thủy – Hỏa ký tế",
    meaning: "Trong Vận 9, sao 9 là Đương Vận và sao 1 là Sinh Khí kế tiếp: đây là cặp sao rực rỡ bậc nhất giai đoạn 2024–2043, chủ danh tài song toàn, sáng tạo, hỷ sự và cơ hội đột phá. Cần cân bằng sáng–mát để tránh Thủy Hỏa xung trực diện (mắt, tim mạch).",
    remedy: "Dùng hành Mộc trung hòa (cây xanh khỏe mạnh, nội thất gỗ ấm) để Thủy sinh Mộc, Mộc sinh Hỏa, nối hai sao cát 1 và 9 lại với nhau."
  },
  "2-2": {
    name: "Song Nhị Hắc Hội Tụ · Tỷ Hòa Trì Trệ",
    han: "雙二同宮",
    tone: "bad",
    elem: "Thổ – Thổ tỷ hòa",
    meaning: "Hai sao Nhị Hắc (Bệnh Phù) chồng lên nhau: khi thất vận chủ sức khỏe suy giảm, bệnh dạ dày/tiêu hóa, phụ nữ mệt mỏi, công việc trì trệ. Sang Vận 9 sao 2 là Tiến Khí tương lai nên bớt hung nhưng vẫn chưa đắc lệnh hoàn toàn.",
    remedy: "Giữ khô ráo, sáng sủa, sạch mùi ẩm; dùng hành Kim (màu trắng, đồ kim loại sáng) để tiết bớt Thổ khí nặng nề, tránh đặt bếp hoặc đồ màu đỏ đậm."
  },
  "2-3": {
    name: "Đấu Ngưu Sát · Mộc Khắc Thổ Tranh Chấp",
    han: "鬥牛煞",
    tone: "bad",
    elem: "Mộc khắc Thổ",
    meaning: "Kinh điển gọi là 'Đấu Ngưu Sát' (Tam Bích Mộc khắc Nhị Hắc Thổ): chủ mâu thuẫn nội bộ, vợ chồng/đồng nghiệp khắc khẩu, dễ vướng kiện tụng, thị phi hoặc đau dạ dày – gan mật.",
    remedy: "Dùng hành Hỏa để thông quan (Mộc sinh Hỏa, Hỏa sinh Thổ): tăng đèn ánh sáng vàng ấm, thảm/điểm nhấn tông ấm dịu; tránh đặt cây rậm rạp hoặc hồ nước lớn."
  },
  "2-4": {
    name: "Nhị Tứ Mộc Khắc Thổ · Mẹ Chồng Nàng Dâu Bất Hòa",
    han: "二四相剋",
    tone: "bad",
    elem: "Mộc khắc Thổ",
    meaning: "Tốn Mộc (4) khắc Khôn Thổ (2): trong gia đình thường ứng với bất hòa giữa các thành viên nữ, lo âu kéo dài, bệnh tiêu hóa hoặc phong thấp nếu phòng ẩm tối.",
    remedy: "Mở rộng ánh sáng tự nhiên, dùng đèn vàng ấm (Hỏa) để hóa giải Mộc khắc Thổ, giữ phòng thông thoáng."
  },
  "2-5": {
    name: "Nhị Ngũ Giao Gia · Bệnh Phù Gặp Ngũ Hoàng",
    han: "二五交加",
    tone: "bad",
    elem: "Thổ – Thổ trùng sát",
    meaning: "Một trong những sát cục nặng nhất của Huyền Không (Tử Bạch Quyết: 'Nhị Ngũ giao gia, tất tổn chủ'): nếu cung này có cửa lớn, bếp, giường ngủ hoặc bị khoan đục dễ gây bệnh nặng, tai nạn, hao tổn tài sản.",
    remedy: "Giữ yên tĩnh tuyệt đối, không động thổ/sửa chữa, tránh dùng màu đỏ/nến/bếp kích Hỏa sinh Thổ. Hóa giải chủ lực bằng hành Kim mạnh (tông trắng–bạc, vật dụng kim loại khối nặng, thông gió sạch)."
  },
  "2-6": {
    name: "Nhị Lục Thổ Sinh Kim · Phú Túc Điền Sản",
    han: "二六相生",
    tone: "good",
    elem: "Thổ sinh Kim",
    meaning: "Khôn Thổ (2) sinh Càn Kim (6): chủ tích lũy tài sản bền vững, bất động sản, quý nhân lớn tuổi giúp đỡ, gia đạo có kỷ cương. Chỉ cần tránh không gian quá bí bách kẻo sinh tính bảo thủ.",
    remedy: "Giữ sạch thoáng, có thể bố trí phòng khách, phòng làm việc hoặc khu vực tiếp đón; kết hợp ánh sáng dịu và đồ gỗ/kim loại hài hòa."
  },
  "2-7": {
    name: "Nhị Thất Tiên Thiên Hỏa · Thổ Sinh Kim",
    han: "二七同道",
    tone: "warn",
    elem: "Thổ sinh Kim (hợp Hà Đồ Hỏa)",
    meaning: "Theo Hà Đồ 2–7 hóa Hỏa: nếu gặp khí nóng, bếp hoặc hình thế nhọn dễ phát hỏa hoạn, nóng tính, khẩu thiệt hoặc hao tài. Nếu sạch mát, cân bằng thì vẫn có khả năng tích lũy nhờ giao tiếp.",
    remedy: "Chú ý an toàn điện – gas nếu đặt bếp gần cung này; dùng tông màu trung tính mát dịu (xanh nhạt, trắng) và tránh chất đồ dễ cháy."
  },
  "2-8": {
    name: "Nhị Bát Thổ Khí Tương Phùng · Điền Sản Tích Lũy",
    han: "二八合十",
    tone: "good",
    elem: "Thổ – Thổ hợp Thập",
    meaning: "2 và 8 cộng thành 10 (Hợp Thập), lại cùng hành Thổ: chủ sự ổn định, giữ tiền tốt, thuận lợi cho đất đai – tài sản dài hạn. Do Vận 9 sao 8 đã thoái khí, cần tránh để ẩm mốc hoặc thiếu sáng khiến khí trì trệ.",
    remedy: "Giữ sáng sủa, lưu thông không khí tốt, điểm thêm chi tiết kim loại nhẹ để Thổ khí linh hoạt."
  },
  "2-9": {
    name: "Nhị Cửu Hỏa Sinh Thổ · Ngu Phu Chi Tượng (Tùy Vận)",
    han: "火生土",
    tone: "warn",
    elem: "Hỏa sinh Thổ",
    meaning: "Cửu Tử Hỏa (9) sinh Nhị Hắc Thổ (2): trong Vận 9 sao 9 đang đương vượng và sao 2 chuyển Tiến Khí nên chủ tài lộc, bất động sản và gia đình đông vui; nhưng nếu Loan Đầu bí nóng vẫn dễ sinh bệnh dạ dày, nóng trong hoặc trì trệ tư duy.",
    remedy: "Giữ không gian thoáng mát, tránh quá nhiều đèn nóng/màu đỏ gắt; điểm xuyết màu trắng/kim loại nhẹ để tiết Thổ thông khí."
  },
  "3-3": {
    name: "Song Tam Bích · Mộc Khí Quá Vượng",
    han: "雙三同宮",
    tone: "bad",
    elem: "Mộc – Mộc tỷ hòa",
    meaning: "Hai sao Tam Bích (Lộc Tồn – Thị Phi) gặp nhau khi thất vận: chủ nóng nảy, tranh chấp, kiện tụng, dễ va chạm chân tay hoặc mất trộm nếu cửa chính mở tại đây.",
    remedy: "Dùng hành Hỏa để tiết Mộc khí (đèn vàng ấm, vật dụng tông ấm dịu), tăng cường an ninh cửa nẻo và giữ không gian gọn gàng."
  },
  "3-4": {
    name: "Tam Tứ Bích Lục Phong Ma · Mộc Khí Hỗn Tạp",
    han: "碧綠風魔",
    tone: "bad",
    elem: "Mộc – Mộc tỷ hòa",
    meaning: "Chấn Mộc (3) gặp Tốn Mộc (4) khi thất vận: dễ sinh tâm lý bất an, suy nghĩ rối rắm, thị phi tình cảm, hoặc bệnh về gan mật – thần kinh nếu phòng tối và bí.",
    remedy: "Tăng ánh sáng ấm (Hỏa tiết Mộc), giữ phòng ngủ/làm việc thoáng đãng, không để quá nhiều cây rậm trong phòng kín."
  },
  "3-5": {
    name: "Tam Ngũ Mộc Khắc Thổ · Cố Tật Hao Tài",
    han: "三五剋戰",
    tone: "bad",
    elem: "Mộc khắc Thổ",
    meaning: "Tam Bích (Mộc) khắc Ngũ Hoàng (Thổ): kích động sát khí của Ngũ Hoàng, dễ gây hao tài bất ngờ, kiện tụng, bệnh gan – dạ dày hoặc chấn thương vùng chân.",
    remedy: "Giữ yên tĩnh tuyệt đối, tránh sửa chữa và tránh Hỏa (đèn đỏ, lửa mạnh vì Hỏa sinh Ngũ Hoàng Thổ); dùng yếu tố Kim tĩnh (trắng, xám bạc, kim loại tĩnh) tiết Thổ đồng thời kiềm Mộc và giữ sạch khô ráo."
  },
  "3-6": {
    name: "Tam Lục Kim Khắc Mộc · Túc Bệnh Đao Thương",
    han: "金剋木",
    tone: "bad",
    elem: "Kim khắc Mộc",
    meaning: "Càn Kim (6) khắc Chấn Mộc (3): dễ gây căng thẳng giữa cấp trên–cấp dưới hoặc cha–con trưởng, đồng thời ứng với chấn thương tay chân, đau đầu, áp lực thần kinh.",
    remedy: "Dùng hành Thủy để thông quan (Kim sinh Thủy, Thủy sinh Mộc): màu xanh dương dịu, đen/xám xanh, giữ không gian êm ái và tránh vật sắc nhọn lộ thiên."
  },
  "3-7": {
    name: "Tam Thất Xuyên Tâm Sát · Kim Mộc Tương Chiến",
    han: "穿心煞",
    tone: "bad",
    elem: "Kim khắc Mộc",
    meaning: "Đoài Kim (7) khắc Chấn Mộc (3): cổ thư gọi là Xuyên Tâm Sát / Tặc Khấu, chủ mất mát tiền bạc, tiểu nhân đâm sau lưng, cãi vã hoặc va chạm kim khí.",
    remedy: "Dùng hành Thủy thông quan (xanh dương/đen dịu, tiểu cảnh nước tĩnh sạch nếu hợp vị trí), kiểm tra kỹ khóa cửa và hợp đồng tài chính."
  },
  "3-8": {
    name: "Tam Bát Tiên Thiên Mộc · Mộc Khắc Thổ",
    han: "三八朋合",
    tone: "warn",
    elem: "Mộc khắc Thổ (hợp Hà Đồ Mộc)",
    meaning: "Hà Đồ 3–8 đồng đạo Mộc nhưng bản chất Chấn Mộc khắc Cấn Thổ: khi đắc vận vẫn có danh lợi, nhưng sang Vận 9 cả 3 và 8 đều thất vận nên dễ bất lợi cho trẻ nhỏ (tay chân, tiêu hóa) hoặc chậm tiến độ công việc.",
    remedy: "Thêm ánh sáng vàng ấm (Hỏa thông quan Mộc – Thổ) và giữ khu vực gọn gàng, tránh để vật nặng chèn lối đi."
  },
  "3-9": {
    name: "Tam Cửu Mộc Hỏa Thông Minh · Văn Tài Rực Rỡ",
    han: "木火通明",
    tone: "good",
    elem: "Mộc sinh Hỏa",
    meaning: "Chấn Mộc (3) sinh Cửu Tử Hỏa (9): trong Vận 9 sao 9 đương vận nên tổ hợp 'Mộc Hỏa Thông Minh' phát huy rất đẹp, chủ tư duy nhanh nhạy, sáng tạo, danh tiếng lan rộng, rất hợp công nghệ – truyền thông – kinh doanh.",
    remedy: "Kích hoạt bằng ánh sáng tốt, không gian mở, điểm xuyết cây xanh nhỏ gọn; tránh để bừa bộn kẻo sinh nóng nảy."
  },
  "4-4": {
    name: "Song Tứ Lục · Văn Xương Tỷ Hòa",
    han: "雙四同宮",
    tone: "warn",
    elem: "Mộc – Mộc tỷ hòa",
    meaning: "Hai sao Tứ Lục (Văn Khúc) gặp nhau: nếu Loan Đầu thanh tú, sáng thoáng thì lợi cho học tập, nghệ thuật, thiết kế; nếu ẩm tối hoặc thất vận dễ sinh do dự, suy nghĩ lan man hoặc tình cảm thiếu ổn định.",
    remedy: "Giữ sáng sủa, sạch sẽ, gọn gàng; phù hợp làm góc đọc sách hoặc làm việc sáng tạo."
  },
  "4-5": {
    name: "Tứ Ngũ Mộc Khắc Thổ · Liêm Trinh Sát Động",
    han: "四五剋戰",
    tone: "bad",
    elem: "Mộc khắc Thổ",
    meaning: "Tốn Mộc (4) khắc Ngũ Hoàng (5): dễ gây bệnh về da, tiêu hóa, hô hấp hoặc thất thoát tài chính vì quyết định vội vàng, nhất là khi có ẩm mốc hoặc công trình khoan đục.",
    remedy: "Giữ khô ráo, yên tĩnh, dùng hành Kim (trắng, kim loại gọn) tiết Ngũ Hoàng và không để chậu cây lớn ẩm ướt tại đây."
  },
  "4-6": {
    name: "Tứ Lục Kim Khắc Mộc · Thất Vận Dễ Tranh Chấp",
    han: "四六相剋",
    tone: "warn",
    elem: "Kim khắc Mộc",
    meaning: "Càn Kim (6) khắc Tốn Mộc (4): dễ gây áp lực tinh thần, bất đồng giữa vợ chồng hoặc căng thẳng công việc; tuy nhiên người làm quản trị/kỹ thuật có kỷ luật vẫn có thể xoay chuyển nếu biết mềm mỏng.",
    remedy: "Dùng hành Thủy thông quan (xanh dương nhạt, kính trong, ánh sáng dịu) để Kim sinh Thủy, Thủy sinh Mộc."
  },
  "4-7": {
    name: "Tứ Thất Kim Khắc Mộc · Khẩu Thiệt Đào Hoa",
    han: "四七相剋",
    tone: "bad",
    elem: "Kim khắc Mộc",
    meaning: "Đoài Kim (7) khắc Tốn Mộc (4): chủ lời qua tiếng lại, dễ bị đàm tiếu, tổn thương tinh thần hoặc rắc rối tình cảm khi thất vận.",
    remedy: "Dùng hành Thủy trung hòa (tông xanh biển/xám dịu), giữ không gian thanh tĩnh, tránh để vật sắc nhọn hoặc gương chiếu giường."
  },
  "4-8": {
    name: "Tứ Bát Mộc Khắc Thổ · Tốn Khắc Cấn",
    han: "四八相剋",
    tone: "warn",
    elem: "Mộc khắc Thổ",
    meaning: "Tốn Mộc (4) khắc Cấn Thổ (8): sang Vận 9 sao 8 đã thoái khí nên dễ ảnh hưởng hệ tiêu hóa, xương khớp hoặc việc học của con nhỏ bị phân tâm.",
    remedy: "Dùng đèn vàng ấm (Hỏa thông quan Mộc – Thổ) và bố trí không gian sáng thoáng, ngăn nắp."
  },
  "4-9": {
    name: "Tứ Cửu Mộc Hỏa Thông Minh · Văn Chương Danh Vọng",
    han: "木火通明",
    tone: "good",
    elem: "Mộc sinh Hỏa",
    meaning: "Tốn Mộc (4) sinh Cửu Tử Hỏa (9): cực kỳ cát lợi trong Vận 9, chủ tài hoa, thi cử, truyền thông, thương hiệu cá nhân và hỷ sự gia đình.",
    remedy: "Rất thích hợp làm phòng khách, phòng làm việc hoặc phòng học; giữ sáng ấm, thoáng khí và sạch đẹp."
  },
  "5-5": {
    name: "Song Ngũ Hoàng · Đại Sát Trùng Phùng",
    han: "雙五同宮",
    tone: "bad",
    elem: "Thổ – Thổ đại sát",
    meaning: "Hai sao Ngũ Hoàng hội tụ: sát khí cực mạnh, đại kỵ mở cửa chính, đặt bếp, kê giường ngủ hay khoan đục sửa chữa; dễ phát sinh sự cố sức khỏe nghiêm trọng hoặc tổn thất lớn.",
    remedy: "Ưu tiên dùng làm kho tĩnh/khu ít sinh hoạt; hóa giải bằng hành Kim mạnh (màu trắng/bạc, vật dụng kim loại khối tĩnh), tuyệt đối không dùng màu đỏ đậm hay ánh sáng gắt."
  },
  "5-6": {
    name: "Ngũ Lục Thổ Sinh Kim · Sát Hóa Quyền Uy (Cẩn Trọng Đầu Cổ)",
    han: "五六相生",
    tone: "warn",
    elem: "Thổ sinh Kim",
    meaning: "Ngũ Hoàng Thổ (5) sinh Lục Bạch Kim (6): Lục Bạch tiết bớt sát khí của Ngũ Hoàng nên giảm hung, người làm quân đội/kỹ thuật/quản lý có thể gặp uy quyền; nhưng nếu Loan Đầu xấu vẫn dễ đau đầu, cứng cổ hoặc áp lực nặng.",
    remedy: "Bổ sung nhẹ hành Kim sáng sạch và giữ yên tĩnh, tránh động thổ hay để vật sắc nhọn."
  },
  "5-7": {
    name: "Ngũ Thất Thổ Sinh Kim · Khẩu Thiệt Hao Tài",
    han: "五七相生",
    tone: "bad",
    elem: "Thổ sinh Kim (hung tinh tương phùng)",
    meaning: "Ngũ Hoàng (5) sinh Thất Xích (7): sao xấu được nuôi thêm lực, mà Đoài (7) lại chủ miệng, nên dễ vướng bệnh đường miệng/hô hấp, ngộ độc thực phẩm, khẩu thiệt nặng hoặc hao tài vì tin nhầm người.",
    remedy: "Giữ vệ sinh sạch sẽ (đặc biệt nếu gần bếp/phòng ăn), dùng yếu tố Thủy tĩnh sạch (màu xanh dương dịu) tiết Thất Xích và giữ không gian yên tĩnh."
  },
  "5-8": {
    name: "Ngũ Bát Thổ Khí Trùng Điệp · Chậm Chạp Cố Tật",
    han: "五八相疊",
    tone: "bad",
    elem: "Thổ – Thổ tỷ hòa",
    meaning: "Vận 8 trước đây sao 8 chế ngự được sao 5, nhưng sang Vận 9 sao 8 đã thoái khí nên cặp 5–8 trở nên trì trệ, dễ gây bệnh xương khớp, dạ dày hoặc cản trở công việc nếu bị động khí.",
    remedy: "Giữ tĩnh, thoáng sáng, hóa giải bằng hành Kim (trắng, xám bạc, kim loại gọn gàng)."
  },
  "5-9": {
    name: "Tử Hoàng Độc Dược · Hỏa Sinh Ngũ Hoàng",
    han: "紫黃毒藥",
    tone: "bad",
    elem: "Hỏa sinh Thổ",
    meaning: "Cửu Tử Hỏa (9) đương vận lại sinh mạnh cho Ngũ Hoàng Thổ (5). Phi Tinh Phú gọi cặp này là 'Tử Hoàng độc dược' (Tử là sao 9, Hoàng là sao 5), gặp thêm sao 7 thì càng phải cẩn thận đồ ăn thức uống. Dễ kích phát bệnh mắt, tim mạch, huyết áp, nóng giận hoặc sự cố bất ngờ nếu cung này có bếp/cửa lớn.",
    remedy: "Cần tiết Thổ bằng hành Kim (màu trắng, kim loại sáng, không gian mát thoáng), tránh thêm đèn đỏ/đồ trang trí rực lửa tại cung này."
  },
  "6-6": {
    name: "Song Lục Bạch · Càn Kim Uy Nghiêm",
    han: "雙六同宮",
    tone: "warn",
    elem: "Kim – Kim tỷ hòa",
    meaning: "Hai sao Lục Bạch (Vũ Khúc) gặp nhau: chủ tính kỷ luật, quyền lực, di chuyển nhiều hoặc công việc kỹ thuật/tài chính; nhưng khi thất vận Kim quá cứng dễ gây cô độc, cứng nhắc hoặc đau đầu/xương khớp.",
    remedy: "Làm mềm bằng yếu tố Thủy nhẹ (màu xanh dương dịu, ánh sáng ấm vừa) để Kim khí không quá sắc lạnh."
  },
  "6-7": {
    name: "Giao Kiếm Sát · Nhị Kim Tương Chiến",
    han: "交劍煞",
    tone: "bad",
    elem: "Kim – Kim tương chiến",
    meaning: "Càn Kim (6) gặp Đoài Kim (7): cổ thư gọi là 'Giao Kiếm Sát', chủ va chạm gay gắt, tranh giành quyền lợi, mất trộm, tai nạn kim khí hoặc phẫu thuật nếu bị hình sát ngoài cửa kích ứng.",
    remedy: "Hóa giải kinh điển bằng hành Thủy (Kim sinh Thủy để tiết sát): tông xanh dương/đen dịu, tiểu cảnh nước tĩnh sạch nếu hợp vị trí, giữ lối đi gọn gàng không để vật sắc nhọn."
  },
  "6-8": {
    name: "Lục Bát Thổ Sinh Kim · Vũ Khúc Phú Quý",
    han: "六八相生",
    tone: "good",
    elem: "Thổ sinh Kim",
    meaning: "Cấn Thổ (8) sinh Càn Kim (6): là cặp Bạch Tinh tương sinh rất đẹp, chủ sự nghiệp vững chắc, tài chính ổn định, uy tín và quý nhân nâng đỡ. Vận 9 tuy không phải đương lệnh nhưng vẫn giữ cát tính bình hòa.",
    remedy: "Giữ sạch thoáng, sáng sủa; phù hợp làm phòng làm việc, phòng khách hoặc khu vực lưu trữ tài sản."
  },
  "6-9": {
    name: "Hỏa Thiêu Thiên Môn · Cửu Hỏa Khắc Lục Kim",
    han: "火燒天門",
    tone: "bad",
    elem: "Hỏa khắc Kim",
    meaning: "Cửu Tử Hỏa (9) khắc Càn Kim (6): cổ thư gọi là 'Hỏa Thiêu Thiên Môn', dễ ảnh hưởng người trụ cột (cha/chồng/lãnh đạo), gây đau đầu, huyết áp, hô hấp hoặc bất đồng thế hệ — đặc biệt đáng lưu ý trong Vận 9 khi Hỏa khí rất vượng.",
    remedy: "Dùng hành Thổ để thông quan (Hỏa sinh Thổ, Thổ sinh Kim): tông màu vàng kem, be ấm, gốm sứ/đá tự nhiên; tránh đặt bếp nấu ngay cung này."
  },
  "7-7": {
    name: "Song Thất Xích · Phá Quân Khẩu Thiệt",
    han: "雙七同宮",
    tone: "bad",
    elem: "Kim – Kim tỷ hòa",
    meaning: "Hai sao Thất Xích (thất vận) hội tụ: chủ tranh cãi, thị phi, tiểu nhân quấy phá, hao tài hoặc dễ gặp sự cố về răng miệng – hô hấp – kim khí.",
    remedy: "Dùng hành Thủy tiết Kim (tông xanh dương dịu, giữ không gian êm dịu), cẩn trọng lời nói và kiểm soát an ninh."
  },
  "7-8": {
    name: "Thất Bát Thổ Sinh Kim · Bình Hòa Tích Tụ",
    han: "七八相生",
    tone: "warn",
    elem: "Thổ sinh Kim",
    meaning: "Cấn Thổ (8) sinh Đoài Kim (7): có khả năng sinh tài qua giao tiếp, dịch vụ, nhưng vì Vận 9 cả 7 và 8 đều đã thoái khí nên cần tránh phô trương và giữ không gian gọn sạch để không sinh khẩu thiệt.",
    remedy: "Giữ sạch thoáng, ánh sáng hài hòa; không nên đầu tư mạo hiểm dựa vào cung này trong Vận 9."
  },
  "7-9": {
    name: "Hồi Lộc Chi Tai · Hỏa Khắc Đoài Kim",
    han: "回祿之災",
    tone: "bad",
    elem: "Hỏa khắc Kim",
    meaning: "Cửu Tử Hỏa (9) khắc Thất Xích Kim (7): cổ thư gọi là 'Hồi Lộc Chi Tai', cảnh báo nguy cơ chập điện, hỏa hoạn, nóng nảy, khẩu thiệt hoặc bệnh hô hấp – da liễu, nhất là trong Vận 9 khi sao 9 đang cực vượng.",
    remedy: "Dùng hành Thổ thông quan (Hỏa sinh Thổ, Thổ sinh Kim — màu be/vàng đất, gốm sứ), kiểm tra kỹ dây điện/ổ cắm/thiết bị nhiệt tại cung này."
  },
  "8-8": {
    name: "Song Bát Bạch · Thoái Khí Điền Sản",
    han: "雙八同宮",
    tone: "warn",
    elem: "Thổ – Thổ tỷ hòa",
    meaning: "Hai sao Bát Bạch tụ hội: vẫn là cát tinh ôn hòa chủ tích lũy, gia đạo êm ấm và đất đai, nhưng từ 2024 (Vận 9) sao 8 đã chuyển sang Thoái Khí nên tốc độ phát tài chậm lại so với Vận 8.",
    remedy: "Giữ sáng thoáng, sạch sẽ, không chất đồ nặng ẩm mốc để duy trì sự ổn định dài lâu."
  },
  "8-9": {
    name: "Bát Cửu Tương Phùng · Hôn Hỷ Điền Sản",
    han: "八九相逢",
    tone: "good",
    elem: "Hỏa sinh Thổ",
    meaning: "Cửu Tử Hỏa (9) đương vận sinh Bát Bạch Thổ (8): Tử Bạch Quyết ghi 'Bát phùng Tử diệu, hôn hỷ trùng lai' (八逢紫曜，婚喜重來), chủ tin vui gia đạo, kết hôn, sinh con, mua nhà đất và tài lộc bền vững trong Vận 9.",
    remedy: "Rất tốt để đặt phòng khách, cửa chính hoặc phòng ngủ vợ chồng; giữ ánh sáng ấm áp, sạch đẹp và thông thoáng."
  },
  "9-9": {
    name: "Song Cửu Đương Vận · Lưỡng Hỏa Huy Hoàng",
    han: "雙九當運",
    tone: "good",
    elem: "Hỏa – Hỏa đương vận",
    meaning: "Hai sao Cửu Tử cùng tụ trong Vận 9 (2024–43): khí vận rực rỡ nhất cho danh tiếng, sáng tạo, hỷ sự và bước ngoặt sự nghiệp. Tuy nhiên Hỏa quá mạnh dễ gây nóng nảy, mất ngủ hoặc khô mắt nếu không gian bí nóng.",
    remedy: "Tận dụng làm không gian sinh hoạt chính/phòng khách; cân bằng bằng thông gió tự nhiên, ánh sáng dịu và điểm xuyết tông màu be/gỗ nhẹ (Thổ tiết Hỏa ôn hòa)."
  }
};
