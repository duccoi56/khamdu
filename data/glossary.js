// Kham Dư v29.0 — Dữ liệu Học phần & 212 Thuật ngữ (tách từ index.html)
    // =========================================================================
    // 1. GROUNDED GLOSSARY DATA (30+ core terms, Drive PDFs + Classical Texts)
    // =========================================================================
    const MODULES = [
  {
    "id": "Tất cả",
    "label": "Tất cả (21)",
    "short": "Tất cả"
  },
  {
    "id": "Học phần I",
    "label": "HP I · Loan Đầu",
    "short": "Học phần I: Triết lý & Loan Đầu Đô Thị"
  },
  {
    "id": "Học phần II",
    "label": "HP II · Bát Trạch",
    "short": "Học phần II: Dương Trạch Tam Yếu & Bát Trạch"
  },
  {
    "id": "Học phần III",
    "label": "HP III · Huyền Không",
    "short": "Học phần III: Huyền Không Phi Tinh Vận 9"
  },
  {
    "id": "Học phần IV",
    "label": "HP IV · Ứng Dụng",
    "short": "Học phần IV: Nội Thất & Trạch Nhật Cơ Bản"
  },
  {
    "id": "Học phần V",
    "label": "HP V · Đô Thị VN",
    "short": "Học phần V: Thực Chiến Nhà Ở Đô Thị Việt Nam"
  }
];

    const GLOSSARY = {
  "phong-thuy": {
    "term": "Phong Thủy",
    "han": "風水",
    "etymology": "Phong (gió) · Thủy (nước) — hai tác nhân điều tiết Khí",
    "category": "Loan Đầu",
    "short": "Nghệ thuật giữ sinh khí bằng hai điều kiện: chắn gió dữ (tàng phong) và tụ nước êm (đắc thủy).",
    "detail": "Không chỉ là gió và nước theo nghĩa thời tiết. Theo định nghĩa cổ nhất trong Táng Thư, chủ thể cốt lõi là Khí: gió mạnh làm khí tản mất, nước giới hạn làm khí dừng lại. Người xưa tìm nơi gom khí không cho tán, giữ khí có chỗ dừng nên gọi là Phong Thủy.",
    "example": "Nhà phố có khoảng sân lùi thoáng sáng phía trước và không bị gió lùa xuyên thẳng từ cửa chính ra cửa hậu là biểu hiện thực tiễn của Phong Thủy tốt.",
    "citation": {
      "classic": "Táng Thư (Quách Phác, đời Tấn) — Nội Thiên, câu 9–11: 'Khí thừa phong tắc tán, giới thủy tắc chỉ'.",
      "drive": "Tuyển tập Phong Thủy chọn lọc số 9 · Bài 18 (tr. 87–91) & Bài 14 (tr. 68)."
    },
    "related": [
      "sinh-khi",
      "tang-phong-tu-khi",
      "minh-duong",
      "loan-dau"
    ]
  },
  "sinh-khi": {
    "term": "Sinh Khí",
    "han": "生氣",
    "etymology": "Sinh (sinh trưởng) · Khí (luồng năng lượng sống)",
    "category": "Loan Đầu",
    "short": "Nguồn năng lượng sống hài hòa, luân chuyển êm ả trong lòng đất và không gian sống.",
    "detail": "Trong Loan Đầu, Sinh Khí là luồng địa khí và dương khí ôn hòa giúp vạn vật sinh trưởng, con người minh mẫn. Trong Bát Trạch, Sinh Khí đồng thời là tên Du Niên cát lợi bậc nhất (ứng sao Tham Lang hành Mộc), chủ về thăng tiến, tài lộc và sức sống.",
    "example": "Ánh sáng tự nhiên dịu, gió đối lưu nhẹ và không gian sạch gọn giúp duy trì Sinh Khí; ngược lại góc tối ẩm mốc, đồ hỏng tích tụ sinh ra Tử Khí.",
    "citation": {
      "classic": "Táng Thư (Quách Phác) — Nội Thiên; Bát Trạch Minh Cảnh (Nhược Quan Đạo Nhân).",
      "drive": "Tuyển tập số 5 · Bài 1; Tuyển tập số 21 · Bài 37 & tr. 147."
    },
    "related": [
      "phong-thuy",
      "tang-phong-tu-khi",
      "tu-khi",
      "tham-lang"
    ]
  },
  "tu-khi": {
    "term": "Tử Khí",
    "han": "死氣",
    "etymology": "Tử (tĩnh lặng cực độ, suy kiệt) · Khí",
    "category": "Loan Đầu",
    "short": "Luồng khí trì trệ, thiếu ánh sáng, ẩm thấp hoặc bị bế tắc lâu ngày.",
    "detail": "Đối lập với Sinh Khí, Tử Khí hình thành ở những nơi không khí không lưu thông, thiếu ánh sáng mặt trời, nhà bỏ hoang, đồ đạc hư hỏng chất đống hoặc góc khuất ẩm mốc. Sống lâu trong môi trường Tử Khí khiến tinh thần uể oải, dễ phát sinh bệnh tật và suy giảm tài vận.",
    "example": "Phòng ngủ tầng trệt kín mít không có cửa sổ, hoặc kho chứa đầy đồ vỡ không dùng đến nhiều năm là điểm tụ Tử Khí điển hình trong nhà phố.",
    "citation": {
      "classic": "Hoàng Đế Trạch Kinh — nguyên lý Dương khí dưỡng sinh.",
      "drive": "Tuyển tập số 31 · Bài 87 ('Nhà đổ nát và Tử khí'); Tuyển tập số 21 · Bài 75."
    },
    "related": [
      "sinh-khi",
      "tang-phong-tu-khi",
      "minh-duong"
    ]
  },
  "tang-phong-tu-khi": {
    "term": "Tàng Phong Tụ Khí",
    "han": "藏風聚氣",
    "etymology": "Tàng (giữ kín, che chắn) · Phong (gió) · Tụ (gom lại) · Khí",
    "category": "Loan Đầu",
    "short": "Nguyên tắc chắn gió dữ để giữ lại và tích tụ sinh khí trong ngôi nhà hoặc huyệt đất.",
    "detail": "Tàng phong không có nghĩa là bịt kín nhà cửa gây ngột ngạt. Gió nhẹ giúp trao đổi dưỡng khí là cát; điều cần tránh là gió xoáy, gió lùa tốc độ cao cuốn trôi sinh khí khỏi không gian sống.",
    "example": "Căn hộ chung cư có cửa chính nhìn thẳng ra cửa ban công nên bố trí vách nan gỗ hoặc tủ trang trí lệch trục để dòng khí đi chậm và vòng quanh phòng khách.",
    "citation": {
      "classic": "Táng Thư (Quách Phác) — Nội Thiên, câu 9–11: 'Phong thủy chi pháp, đắc thủy vi thượng, tàng phong thứ chi'.",
      "drive": "Tuyển tập số 9 · Bài 18 (tr. 87–91); Tuyển tập số 36 · Bài 27."
    },
    "related": [
      "phong-thuy",
      "minh-duong",
      "thuy-khau",
      "xuyen-tam-sat"
    ]
  },
  "loan-dau": {
    "term": "Loan Đầu",
    "han": "巒頭",
    "etymology": "Loan (đỉnh núi nhỏ) · Đầu (khởi nguồn) — tên gọi phái Hình Thế",
    "category": "Loan Đầu",
    "short": "Trường phái xem phong thủy qua địa hình, núi sông, đường sá và kiến trúc nhìn thấy bằng mắt thường.",
    "detail": "Còn gọi là Phái Giang Tây hay Hình Pháp, do Dương Quân Tùng (đời Đường) làm tổ sư. Loan Đầu lấy 5 trục Long – Huyệt – Sa – Thủy – Hướng làm gốc. Giới thực hành thường truyền tụng câu 'Hình pháp bất chân, lý khí vô dụng' (chưa rõ xuất xứ cổ thư), coi Loan Đầu là Thể (nền tảng hữu hình) còn Lý Khí là Dụng.",
    "example": "Trước khi đo la bàn, cần quan sát nhà có bị ngã ba đâm thẳng không, bên trái phải có nhà che chắn cân đối không, mặt tiền có thoáng sáng không.",
    "citation": {
      "classic": "Hám Long Kinh & Nghi Long Kinh (Dương Quân Tùng, cuối Đường).",
      "drive": "Tuyển tập số 1 · Bài 22 (tr. 87–89); Tuyển tập số 5 · Bài 23 & Bài 76."
    },
    "related": [
      "ly-khi",
      "long-mach",
      "tu-linh",
      "binh-duong-long"
    ]
  },
  "long-mach": {
    "term": "Long Mạch",
    "han": "龍脈",
    "etymology": "Long (rồng — mạch núi uốn lượn) · Mạch (huyết mạch dẫn khí)",
    "category": "Loan Đầu",
    "short": "Mạch dẫn địa khí từ nơi khởi nguồn đến điểm dừng kết huyệt, ví như mạch máu của đất.",
    "detail": "Ở vùng núi, Long Mạch là dãy sơn mạch uốn lượn nhấp nhô (Sơn Long). Ở đồng bằng và đô thị, nơi không có núi cao, Long Mạch được nhận diện qua sự chênh lệch cao độ nền đất và các dòng sông, kênh rạch, trục đường giao thông bao bọc (Bình Dương Long).",
    "example": "Trong đô thị, trục đường lớn uốn lượn kết nối khu dân cư sầm uất, nơi nền đất cao ráo thoát nước tốt đóng vai trò dẫn khí tương tự Long Mạch.",
    "citation": {
      "classic": "Hám Long Kinh (Dương Quân Tùng) — Tổng luận Tầm Long.",
      "drive": "Tuyển tập số 1 · Bài 17 & Bài 34; Tuyển tập số 15 · Bài 45."
    },
    "related": [
      "son-long",
      "binh-duong-long",
      "huyet-vi",
      "loan-dau"
    ]
  },
  "son-long": {
    "term": "Sơn Long",
    "han": "山龍",
    "etymology": "Sơn (núi) · Long (mạch núi)",
    "category": "Loan Đầu",
    "short": "Mạch đất ở vùng đồi núi, nhận diện bằng hình dáng đỉnh núi, sườn dốc và các tầng hộ vệ.",
    "detail": "Sơn Long có đặc trưng địa hình nhấp nhô rõ rệt, khởi từ Thái Tổ Sơn qua Thiếu Tổ Sơn rồi hạ mạch kết huyệt. Sơn Long ưa thanh tú, uốn lượn mềm mại, kỵ núi đá lởm chởm, trọc lốc hoặc đứt gãy đột ngột.",
    "example": "Biệt thự nghỉ dưỡng vùng đồi nên tọa lưng vào sườn đồi thoai thoải có cây xanh che chắn, tránh tựa sát vách đá dựng đứng dễ sạt lở.",
    "citation": {
      "classic": "Hám Long Kinh (Dương Quân Tùng).",
      "drive": "Tuyển tập số 15 · Bài 45 & Bài 69; Tuyển tập số 36 · Bài 20."
    },
    "related": [
      "long-mach",
      "binh-duong-long",
      "to-son"
    ]
  },
  "binh-duong-long": {
    "term": "Bình Dương Long",
    "han": "平洋龍",
    "etymology": "Bình Dương (đồng bằng rộng phẳng) · Long (mạch khí)",
    "category": "Loan Đầu",
    "short": "Phép xem mạch khí ở vùng đồng bằng và đô thị, nơi không có núi cao.",
    "detail": "Hám Long Kinh dạy rằng ở đồng bằng, 'cao hơn một tấc tính là Sơn, thấp hơn một tấc tính là Thủy' và 'hai dòng nước kẹp lại là chân long'. Vì vậy trong đô thị, dãy nhà và công trình cao đóng vai trò Sơn/Sa, còn đường phố, sông kênh, công viên trũng đóng vai trò Thủy và Minh Đường.",
    "example": "Nhà phố ở đồng bằng cần xem độ cao nền so với mặt đường, thế ôm của con đường và sự cân đối chiều cao giữa hai dãy nhà lân cận thay vì đi tìm núi thật.",
    "citation": {
      "classic": "Hám Long Kinh (Dương Quân Tùng) — Bình Dương pháp.",
      "drive": "Tuyển tập số 15 · Bài 45 & Bài 48; Tuyển tập số 36 · Bài 28."
    },
    "related": [
      "son-long",
      "long-mach",
      "minh-duong",
      "thuy-khau"
    ]
  },
  "huyet-vi": {
    "term": "Huyệt Vị (Chân Huyệt)",
    "han": "穴位 / 真穴",
    "etymology": "Huyệt (điểm hội tụ khí huyết trên thân thể hay mặt đất)",
    "category": "Loan Đầu",
    "short": "Điểm trung tâm nơi sinh khí dừng lại và ngưng tụ đậm đặc nhất để đặt nhà hoặc mộ.",
    "detail": "Cổ thư phân Chân Huyệt thành 4 hình thái kinh điển gọi là Oa (lõm như tổ chim), Kiềm (như gọng kìm ôm lấy), Nhũ (rủ xuống mềm mại), Đột (nhô lên tròn trịa). Trong Dương Trạch, vị trí nền nhà chính và phòng khách/trung cung đóng vai trò điểm tụ khí của cả khuôn đất.",
    "example": "Lô đất vuông vức, nền cao ráo ổn định, nằm ở đoạn đường cong ôm nhẹ vào trong là vị trí dễ tụ khí hơn lô đất chéo góc kẹt sát ngã ba.",
    "citation": {
      "classic": "Táng Pháp Đảo Trượng (Dương Quân Tùng); Táng Thư (Quách Phác).",
      "drive": "Tuyển tập số 1 · Bài 53 ('4 Thế Đất Oa, Kiềm, Nhũ, Đột'); Tuyển tập số 36 · Bài 44."
    },
    "related": [
      "oa-kiem-nhu-dot",
      "long-mach",
      "minh-duong"
    ]
  },
  "oa-kiem-nhu-dot": {
    "term": "Oa – Kiềm – Nhũ – Đột",
    "han": "窩鉗乳突",
    "etymology": "Bốn hình thái chuẩn mực của điểm kết huyệt trong Loan Đầu",
    "category": "Loan Đầu",
    "short": "Bốn dạng địa hình tự nhiên giúp khí dừng lại và tụ: lõm tròn (Oa), gọng kìm (Kiềm), rủ mềm (Nhũ), gò tròn (Đột).",
    "detail": "Oa và Kiềm thường gặp ở vùng núi cao cần thế ôm kín để tránh gió; Nhũ và Đột thường gặp ở vùng đồi thấp hoặc đồng bằng cần nhô nhẹ để thoát nước. Nguyên tắc chung là 'âm dương tương phối': nơi gồ cao thì mở rộng trước mặt, nơi lõm sâu thì cần thoát thủy thông thoáng.",
    "example": "Trong quy hoạch khu đô thị, mảnh đất hơi cao ráo tròn đầy giữa khu vực bằng phẳng (tượng Đột) tránh ngập úng là ưu thế Loan Đầu rõ rệt.",
    "citation": {
      "classic": "Táng Pháp Đảo Trượng (Dương Quân Tùng).",
      "drive": "Tuyển tập số 1 · Bài 53 ('Giải Mã 4 Thế Đất Oa, Kiềm, Nhũ, Đột')."
    },
    "related": [
      "huyet-vi",
      "loan-dau",
      "binh-duong-long"
    ]
  },
  "sa": {
    "term": "Sa (Hộ Sa)",
    "han": "砂 / 護砂",
    "etymology": "Sa (cát — xưa dùng cát đắp mô hình núi non bao quanh huyệt)",
    "category": "Loan Đầu",
    "short": "Toàn bộ đồi núi, gò đất hoặc công trình kiến trúc bao bọc xung quanh ngôi nhà.",
    "detail": "Sa có vai trò che gió, bảo vệ và giữ khí cho điểm trung tâm, gồm Thanh Long (trái), Bạch Hổ (phải), Huyền Vũ (sau), Án Sơn và Triều Sơn (trước). Trong đô thị, các tòa nhà lân cận, hàng cây lớn, tường rào đều là Sa.",
    "example": "Nếu tòa nhà sát bên phải quá cao và áp sát còn bên trái trống trải, đó là thế Bạch Hổ bức áp làm mất cân bằng Hộ Sa.",
    "citation": {
      "classic": "Hám Long Kinh & Nghi Long Kinh (Dương Quân Tùng).",
      "drive": "Tuyển tập số 1 · Bài 22 (tr. 87–89); Tuyển tập số 15 · Bài 69."
    },
    "related": [
      "tu-linh",
      "thanh-long",
      "bach-ho",
      "an-son"
    ]
  },
  "tu-linh": {
    "term": "Tứ Linh (Tứ Tượng Hộ Vệ)",
    "han": "四靈 / 四象",
    "etymology": "Bốn phương hộ vệ quanh ngôi nhà: Trái Long, Phải Hổ, Sau Vũ, Trước Tước",
    "category": "Loan Đầu",
    "short": "Mô hình địa hình lý tưởng: sau có chỗ tựa (Huyền Vũ), trái cao động (Thanh Long), phải thấp tĩnh (Bạch Hổ), trước thoáng sáng (Chu Tước).",
    "detail": "Quan trọng: Tứ Linh xác định theo tư thế đứng từ trong nhà nhìn ra cửa chính (trước là Chu Tước, sau là Huyền Vũ, trái là Thanh Long, phải là Bạch Hổ), KHÔNG cố định theo Đông–Tây–Nam–Bắc địa lý. Cách đánh đồng Thanh Long luôn là hướng Đông là hiểu lầm phổ biến.",
    "example": "Nhà phố có dãy nhà sau vững chắc, nhà bên trái nhỉnh hơn hoặc cân bằng với bên phải, mặt tiền có khoảng sân sáng là đạt chuẩn Tứ Linh đô thị.",
    "citation": {
      "classic": "Táng Thư (Quách Phác); Hám Long Kinh (Dương Quân Tùng).",
      "drive": "Tuyển tập số 1 · Bài 18 & tr. 72; Tuyển tập số 5 · Bài 75."
    },
    "related": [
      "thanh-long",
      "bach-ho",
      "huyen-vu",
      "chu-tuoc"
    ]
  },
  "thanh-long": {
    "term": "Thanh Long",
    "han": "青龍",
    "etymology": "Rồng Xanh — phương hộ vệ bên tay trái khi từ nhà nhìn ra cửa",
    "category": "Loan Đầu",
    "short": "Cánh hộ vệ bên trái ngôi nhà, đại diện cho Dương khí, sự sinh trưởng, quý nhân và nam giới.",
    "detail": "Cổ quyết viết 'Long bão Hổ tối quý, Hổ bão Long vị toàn' (bên trái ôm lấy bên phải là quý nhất; 'vị toàn' 未全 nghĩa là chưa trọn vẹn, không phải vẹn toàn). Thanh Long ưa cao ráo vừa phải, vươn dài, sinh động (có lối đi êm, cây xanh tốt), kỵ bị khuyết hãm hoặc trống trơ so với bên phải.",
    "example": "Khi bố trí cổng vào sân biệt thự hoặc cửa mở lệch trên mặt tiền, đặt lối vào bên phía Thanh Long (từ trong nhìn ra là bên trái) thường thuận khí hơn nếu hợp Lý Khí.",
    "citation": {
      "classic": "Táng Thư (Quách Phác); Dương Trạch Thập Thư.",
      "drive": "Tuyển tập số 1 · Bài 18, Bài 50 & tr. 72; Tuyển tập số 5 · Bài 60."
    },
    "related": [
      "tu-linh",
      "bach-ho",
      "huyen-vu",
      "chu-tuoc"
    ]
  },
  "bach-ho": {
    "term": "Bạch Hổ",
    "han": "白虎",
    "etymology": "Hổ Trắng — phương hộ vệ bên tay phải khi từ nhà nhìn ra cửa",
    "category": "Loan Đầu",
    "short": "Cánh hộ vệ bên phải ngôi nhà, đại diện cho Âm khí, sự bảo vệ, tài sản và nữ giới.",
    "detail": "Bạch Hổ cần thấp hơn hoặc ngang bằng Thanh Long, thuần phục và yên tĩnh (tục ngữ dân gian: 'Thà để Thanh Long cao vạn trượng, chớ để Bạch Hổ ngẩng đầu'). Nếu bên phải có công trình quá cao, máy móc ồn ào hoặc đường đâm sát gọi là Bạch Hổ bức áp, dễ gây căng thẳng và va chạm.",
    "example": "Nếu bên phải nhà có cao ốc đè sát, có thể trồng hàng cây cao hoặc bố trí tiểu cảnh động nhẹ ở bên trái để kéo lại cân bằng Long – Hổ.",
    "citation": {
      "classic": "Tục ngữ dân gian & Loan Đầu thực địa (câu 'Thà để Thanh Long...' không có trong văn bản Hám Long Kinh).",
      "drive": "Tuyển tập số 1 · Bài 18 & tr. 72; Tuyển tập số 5 · Bài 60."
    },
    "related": [
      "tu-linh",
      "thanh-long",
      "huyen-vu"
    ]
  },
  "huyen-vu": {
    "term": "Huyền Vũ",
    "han": "玄武",
    "etymology": "Rùa Rắn — phương tọa sơn phía sau lưng ngôi nhà",
    "category": "Loan Đầu",
    "short": "Điểm tựa phía sau lưng ngôi nhà (Hậu Sơn), chủ về sức khỏe, sự ổn định và hậu thuẫn lâu dài.",
    "detail": "Huyền Vũ cần vững chắc, đầy đặn, hơi cao ráo để che gió lạnh thổi từ phía sau. Ngược lại, sau nhà là vực sâu, ao trũng lớn hoặc đường lớn sát vách khiến Huyền Vũ không tọa (vô kháo), gia chủ dễ bất an và khó giữ thành quả.",
    "example": "Không chỉ áp dụng cho ngôi nhà, nguyên lý Huyền Vũ còn áp dụng cho ghế sofa phòng khách, giường ngủ và bàn làm việc: lưng phải tựa tường đặc vững chắc.",
    "citation": {
      "classic": "Táng Thư (Quách Phác); Dương Trạch Tam Yếu.",
      "drive": "Tuyển tập số 1 · Bài 52; Tuyển tập số 22 · Bài 14 ('Phía sau sofa cần chỗ dựa')."
    },
    "related": [
      "tu-linh",
      "chu-tuoc",
      "to-son"
    ]
  },
  "chu-tuoc": {
    "term": "Chu Tước",
    "han": "朱雀",
    "etymology": "Chim Đỏ — phương phía trước mặt ngôi nhà",
    "category": "Loan Đầu",
    "short": "Không gian phía trước mặt tiền ngôi nhà, nơi mở tầm nhìn và đón ánh sáng, sinh khí đi vào.",
    "detail": "Chu Tước ưa rộng thoáng, sáng sủa, sạch sẽ và có Minh Đường tụ khí. Kỵ nhất là bức tường cao chắn sát cửa, cột điện, cây khô hoặc góc nhọn đâm thẳng làm nghẽn tầm nhìn (Chu Tước bị thương).",
    "example": "Nhà phố có ban công hoặc sân trước thoáng, không chất đầy vật dụng cản lối đi giúp Chu Tước khai minh, thuận lợi cho giao tiếp và cơ hội công việc.",
    "citation": {
      "classic": "Táng Thư (Quách Phác).",
      "drive": "Tuyển tập số 5 · Bài 75; Tuyển tập số 22 · Bài 15 & Bài 18."
    },
    "related": [
      "tu-linh",
      "minh-duong",
      "an-son"
    ]
  },
  "minh-duong": {
    "term": "Minh Đường",
    "han": "明堂",
    "etymology": "Minh (sáng rõ) · Đường (khoảng sân/đại sảnh hội tụ)",
    "category": "Loan Đầu",
    "short": "Khoảng không gian sáng thoáng phía trước ngôi nhà nơi khí hội tụ trước khi đi vào cửa chính.",
    "detail": "Thống nhất 3 tầng như Chương 3: Nội Minh Đường (tiền sảnh/sân trong ngay trước cửa), Trung Minh Đường (mặt đường hoặc sân nội khu ngay trước mặt tiền), và Ngoại Minh Đường (công viên, hồ điều hòa, quảng trường ở tầm nhìn xa phía trước). Minh Đường cần rộng vừa phải, sáng sạch, không quá chật gây bí cũng không quá trống trải khiến khí tán.",
    "example": "Ở căn hộ chung cư, khoảng tiền sảnh nhỏ ngay sau cửa chính (huyền quan) và khoảng hành lang sạch sáng bên ngoài chính là Nội Minh Đường thu nhỏ.",
    "citation": {
      "classic": "Hám Long Kinh (Dương Quân Tùng).",
      "drive": "Tuyển tập số 1 · Bài 4 (tr. 20) & Bài 16; Tuyển tập số 15 · Bài 24; Tuyển tập số 36 · Bài 42."
    },
    "related": [
      "thuy-khau",
      "chu-tuoc",
      "tang-phong-tu-khi",
      "tai-vi"
    ]
  },
  "thuy-khau": {
    "term": "Thủy Khẩu",
    "han": "水口",
    "etymology": "Thủy (dòng nước / dòng khí) · Khẩu (cửa vào và cửa ra)",
    "category": "Loan Đầu",
    "short": "Nơi dòng nước (hoặc dòng giao thông đô thị) chảy đến và thoát đi khỏi khu vực ngôi nhà.",
    "detail": "Thủy Khẩu gồm Thiên Môn (nơi nước đến — ưa rộng mở, đón khí) và Địa Hộ (nơi nước đi — ưa khép kín, uốn lượn để giữ tài khí không trôi tuột). Trong đô thị, ngã tư, lối rẽ đầu đường và điểm kết thúc tuyến phố chính là Thủy Khẩu hiện đại.",
    "example": "Cửa hàng nằm ở đoạn đường cong ôm vào, có lưu lượng người đi chậm qua mặt tiền sẽ dễ tụ khách hơn vị trí ngay đầu dốc lao thẳng xuống.",
    "citation": {
      "classic": "Táng Thư (Quách Phác); Thiên Ngọc Kinh.",
      "drive": "Tuyển tập số 1 · Bài 4 (tr. 20); Tuyển tập số 5 · Bài 97; Tuyển tập số 36 · Bài 46."
    },
    "related": [
      "minh-duong",
      "thien-quan-dia-ho",
      "kim-thanh-hoan-bao"
    ]
  },
  "thien-quan-dia-ho": {
    "term": "Thiên Môn & Địa Hộ",
    "han": "天門地戶",
    "etymology": "Cửa đón nước/khí đến (Thiên Môn 天門) và cửa khóa nước/khí đi (Địa Hộ 地戶); lưu ý cặp Thiên Quan đi với Địa Trục là khái niệm khác.",
    "category": "Loan Đầu",
    "short": "Nguyên tắc giữ tài khí: đầu đón khí cần rộng mở, đầu thoát khí cần thu hẹp và có vật che chắn.",
    "detail": "Cổ quyết dạy 'Thiên Môn dục kỳ khai, Địa Hộ dục kỳ bế' (cửa đón phải mở thoáng để nạp khí, cửa thoát phải khép lại để giữ lộc). Nếu nước hoặc đường chạy thẳng tuột không có điểm ngoặt, tài lộc đến rồi đi rất nhanh.",
    "example": "Trong nhà ở, cửa chính đón khí vào nên sáng thoáng, còn cửa hậu hoặc lối thoát nước sau nhà nên nhỏ hơn và lệch trục để tránh 'tiền vào cửa trước, ra cửa sau'.",
    "citation": {
      "classic": "Địa Lý Nhân Tử Tu Tri; Dương Công thủy pháp.",
      "drive": "Tuyển tập số 15 · Bài 49; Tuyển tập số 36 · Bài 46."
    },
    "related": [
      "thuy-khau",
      "minh-duong",
      "tang-phong-tu-khi"
    ]
  },
  "an-son": {
    "term": "Án Sơn & Triều Sơn",
    "han": "案山 / 朝山",
    "etymology": "Án (chiếc bàn thấp trước mặt) · Triều (chầu về phía chủ)",
    "category": "Loan Đầu",
    "short": "Công trình hoặc dãy núi ở phía trước mặt: Án Sơn ở gần và thấp như bàn làm việc, Triều Sơn ở xa và cao hơn tạo hậu cảnh.",
    "detail": "Án Sơn giúp ngăn khí trước Minh Đường không bị thoát thẳng đi mất; chiều cao lý tưởng ngang tầm mắt, không đè nén cửa chính. Triều Sơn nằm ngoài Án Sơn, tạo cảm giác trang nghiêm và tầm nhìn có chiều sâu.",
    "example": "Nhà đối diện một công viên rộng có dãy nhà thấp vừa phải phía bên kia đường làm Án Sơn sẽ dễ tụ khí hơn nhà nhìn thẳng ra cánh đồng trống hút gió.",
    "citation": {
      "classic": "Hám Long Kinh & Nghi Long Kinh (Dương Quân Tùng).",
      "drive": "Tuyển tập số 1 · Bài 14; Tuyển tập số 15 · Bài 69; Tuyển tập số 36 · Bài 41."
    },
    "related": [
      "to-son",
      "minh-duong",
      "chu-tuoc"
    ]
  },
  "to-son": {
    "term": "Tổ Sơn",
    "han": "祖山",
    "etymology": "Tổ (cội nguồn) · Sơn (ngọn núi khởi mạch)",
    "category": "Loan Đầu",
    "short": "Ngọn núi cao lớn nơi khởi phát Long Mạch (Thái Tổ Sơn và Thiếu Tổ Sơn).",
    "detail": "Trong địa lý cổ, Tổ Sơn ví như ông bà tổ tiên sinh ra mạch đất. Mạch núi từ Thái Tổ Sơn chuyển qua nhiều tầng đồi (quá hạp 過峽, bác hoán 剝換) tới Thiếu Tổ Sơn rồi mới kết huyệt. Tổ Sơn hùng vĩ, thanh tú báo hiệu nguồn địa khí dồi dào.",
    "example": "Khi khảo sát đất vùng đồi hoặc nghĩa trang gia tộc, cần nhìn từ vị trí huyệt ngược về phía sau để xác định hướng mạch chính đi tới.",
    "citation": {
      "classic": "Hám Long Kinh (Dương Quân Tùng).",
      "drive": "Tuyển tập số 15 · Bài 69 & Bài 76."
    },
    "related": [
      "son-long",
      "long-mach",
      "an-son"
    ]
  },
  "kim-thanh-hoan-bao": {
    "term": "Kim Thành Hoàn Bão",
    "han": "金城環抱",
    "etymology": "Kim Thành (hình vòng cung tròn như hành Kim) · Hoàn Bão (ôm vòng lấy)",
    "category": "Loan Đầu",
    "short": "Thế nước hoặc con đường uốn cong ôm lấy mặt tiền ngôi nhà như chiếc đai ngọc.",
    "detail": "Còn gọi là Ngọc Đái Hoàn Yêu (đai ngọc quấn ngang lưng). Khi dòng nước hoặc con đường uốn cong có phần bụng vòng cung hướng vào nhà, dòng khí đi qua sẽ chậm lại và cuộn tụ vào Minh Đường, rất lợi cho tài vận và sự bình an.",
    "example": "Lô đất nằm ở bụng trong của đoạn đường cong nhẹ (ngược lại với lưng ngoài bị xe rọi đèn thẳng — Phản Cung) là thế Kim Thành Hoàn Bão trong đô thị.",
    "citation": {
      "classic": "Táng Thư & Dương Công thủy pháp.",
      "drive": "Tuyển tập số 15 · Bài 68; Tuyển tập số 19 · Bài 25."
    },
    "related": [
      "phan-cung-sat",
      "thuy-khau",
      "minh-duong"
    ]
  },
  "ngoai-luc-su": {
    "term": "Ngoại Lục Sự",
    "han": "外六事",
    "etymology": "Sáu yếu tố cảnh quan bên ngoài ngôi nhà ảnh hưởng trực tiếp tới trạch khí",
    "category": "Loan Đầu",
    "short": "Sáu yếu tố ngoại cảnh bắt buộc phải khảo sát quanh nhà: Đường sá, Ao hồ, Chùa tháp/Công trình lớn, Cầu cống, Đất trũng và Cây cối.",
    "detail": "Hệ thống hóa trong Dương Trạch Thập Thư, Ngoại Lục Sự là khung kiểm tra thực địa giúp gia chủ đánh giá môi trường xung quanh trước khi mua đất hoặc xây nhà, tránh mua nhầm nơi có hình sát nặng mà nội thất không thể cứu vãn.",
    "example": "Trước khi chốt mua nhà phố, kiểm tra lần lượt 6 mục: hướng đường có đâm thẳng không, gần cầu vượt/cống thoát không, cây cổ thụ có chắn cửa không.",
    "citation": {
      "classic": "Dương Trạch Thập Thư (Vương Quân Vinh, đời Minh).",
      "drive": "Tuyển tập số 19 · Bài 23; Tuyển tập số 22 · Bài 16; Tuyển tập số 26 · Bài 41."
    },
    "related": [
      "noi-luc-su",
      "loan-dau",
      "lo-xung-sat"
    ]
  },
  "noi-luc-su": {
    "term": "Nội Lục Sự",
    "han": "內六事",
    "etymology": "Sáu hạng mục trọng yếu bên trong ngôi nhà",
    "category": "Loan Đầu",
    "short": "Sáu khu vực chức năng quyết định dòng khí nội thất: Môn (cửa), Lộ (lối đi/cầu thang), Táo (bếp), Tỉnh (nguồn nước), Sàng (giường ngủ), Xí (nhà vệ sinh).",
    "detail": "Nội Lục Sự cụ thể hóa Dương Trạch Tam Yếu vào toàn bộ mặt bằng sinh hoạt. Trong nhà hiện đại, 'Tỉnh' tương ứng với bồn rửa, bể nước, hồ cá, máy lọc nước; 'Lộ' tương ứng với hành lang và cầu thang dẫn khí lên các tầng.",
    "example": "Bố trí nhà vệ sinh (Xí) không đặt ngay trung cung hay đối diện thẳng cửa bếp (Táo) là nguyên tắc cốt lõi của Nội Lục Sự.",
    "citation": {
      "classic": "Dương Trạch Thập Thư; Dương Trạch Tam Yếu (Triệu Cửu Phong).",
      "drive": "Tuyển tập số 21 · Bài 74 & Bài 79; Tuyển tập số 22 · Bài 2; Tuyển tập số 36 · Bài 90."
    },
    "related": [
      "ngoai-luc-su",
      "duong-trach-tam-yeu",
      "tao-vi"
    ]
  },
  "ly-khi": {
    "term": "Lý Khí",
    "han": "理氣",
    "etymology": "Lý (quy luật dịch lý, phương vị, thời gian) · Khí",
    "category": "Nền tảng",
    "short": "Trường phái tính toán cát hung vô hình qua La Kinh, phương vị, Ngũ Hành, Bát Quái và thời vận.",
    "detail": "Khởi phát mạnh từ phái Phúc Kiến và hoàn thiện qua các hệ thống lớn như Bát Trạch, Huyền Không Phi Tinh, Huyền Không Đại Quái, Tam Hợp. Lý Khí giúp xác định chính xác độ số nạp khí và thời điểm vượng suy mà mắt thường không thấy được, nhưng phải luôn đặt trên nền Loan Đầu thực tế.",
    "example": "Hai căn nhà có thiết kế giống hệt nhau nhưng quay hai hướng độ số khác nhau hoặc xây ở hai Vận khác nhau sẽ có trường khí Lý Khí hoàn toàn khác biệt.",
    "citation": {
      "classic": "Kham Dư Ngũ Kinh; Thẩm Thị Huyền Không Học.",
      "drive": "Tuyển tập số 5 · Bài 23 & Bài 76; Tuyển tập số 12 · Bài 93."
    },
    "related": [
      "loan-dau",
      "bat-trach",
      "huyen-khong-phi-tinh",
      "la-kinh"
    ]
  },
  "duong-trach": {
    "term": "Dương Trạch",
    "han": "陽宅",
    "etymology": "Dương (người sống, động) · Trạch (nơi cư trú)",
    "category": "Nền tảng",
    "short": "Phong thủy dành cho nhà ở, căn hộ, văn phòng, cửa hàng của người đang sống.",
    "detail": "Khác với Âm Trạch (mồ mả), Dương Trạch trọng sự cân bằng động–tĩnh, ánh sáng, thông gió và công năng sinh hoạt hằng ngày. Dương Trạch thường có tốc độ cảm ứng nhanh hơn Âm Trạch vì con người trực tiếp hít thở và tương tác với không gian mỗi ngày.",
    "example": "Cải tạo ánh sáng phòng khách, xoay lại đầu giường ngủ tránh xà ngang và tách bếp khỏi nhà vệ sinh là các tác động Dương Trạch trực tiếp.",
    "citation": {
      "classic": "Hoàng Đế Trạch Kinh; Dương Trạch Tam Yếu (Triệu Cửu Phong, 1786).",
      "drive": "Tuyển tập số 5 · Bài 1 & Bài 35; Tuyển tập số 22 · Bài 5."
    },
    "related": [
      "am-trach",
      "duong-trach-tam-yeu",
      "bat-trach"
    ]
  },
  "am-trach": {
    "term": "Âm Trạch",
    "han": "陰宅",
    "etymology": "Âm (người đã khuất, tĩnh) · Trạch (nơi an nghỉ)",
    "category": "Nền tảng",
    "short": "Phong thủy địa lý dành cho mộ phần, lăng tẩm và nơi an táng tổ tiên.",
    "detail": "Âm Trạch trọng mạch đất tự nhiên (Long – Huyệt – Sa – Thủy) và sự yên tĩnh lâu dài. Nhiều nguyên lý hình thế cổ như Táng Thư và Hám Long Kinh vốn viết cho Âm Trạch, sau được chuyển hóa linh hoạt sang Dương Trạch.",
    "example": "Khi đọc tài liệu cổ về Tầm Long Điểm Huyệt, cần phân biệt đâu là quy tắc riêng của Âm Trạch và đâu là nguyên lý có thể áp dụng cho nhà ở đô thị.",
    "citation": {
      "classic": "Táng Thư (Quách Phác).",
      "drive": "Tuyển tập số 5 · Bài 1 & Bài 57; Tuyển tập số 12 · Bài 72."
    },
    "related": [
      "duong-trach",
      "loan-dau",
      "huyet-vi"
    ]
  },
  "duong-trach-tam-yeu": {
    "term": "Dương Trạch Tam Yếu",
    "han": "陽宅三要",
    "etymology": "Ba yếu tố trọng yếu bậc nhất của nhà ở: Môn – Chủ – Táo",
    "category": "Bát Trạch",
    "short": "Học thuyết kinh điển của Triệu Cửu Phong lấy 3 huyệt đạo Cửa chính (Môn), Phòng chủ (Chủ) và Bếp (Táo) làm gốc.",
    "detail": "Nguyên văn viết: 'Môn nãi do chi lộ, Chủ nãi cư chi sở, Táo nãi thực chi phương; tam giả tương sinh tắc cát, tương khắc tắc hung'. Cửa là lối dẫn khí vào, Phòng chủ là nơi gia chủ nghỉ ngơi nạp thần, Bếp là nơi nuôi dưỡng sinh mệnh; ba yếu tố phải tương sinh tỷ hòa.",
    "example": "Nếu cửa chính ở cung Khảm (Thủy), phòng ngủ chính ở cung Tốn (Mộc — Thủy sinh Mộc) và hướng bếp hợp lý, bộ ba Môn–Chủ–Táo tương sinh là cách cục cát lợi.",
    "citation": {
      "classic": "Dương Trạch Tam Yếu (Triệu Cửu Phong, đời Thanh Càn Long năm thứ 51 — 1786), Quyển 1.",
      "drive": "Tuyển tập số 21 · Bài 2 & Bài 78; Tuyển tập số 36 · Bài 90."
    },
    "related": [
      "mon-vi",
      "chu-phong",
      "tao-vi",
      "tu-trach"
    ]
  },
  "mon-vi": {
    "term": "Đại Môn (Môn Vị)",
    "han": "大門 / 門位",
    "etymology": "Cổng chính hoặc cửa chính — khí khẩu số 1 của ngôi nhà",
    "category": "Bát Trạch",
    "short": "Cửa chính đón dòng khí chủ đạo từ ngoài vào nhà, giữ vai trò trọng yếu nhất trong Dương Trạch Tam Yếu.",
    "detail": "Đại Môn quyết định phần lớn chất lượng khí nạp vào nhà. Cửa chính cần sáng sạch, kích thước cân đối với ngôi nhà (đo lọt lòng theo Thước Lỗ Ban 52.2 cm), mở vào không gian thoáng, tránh đối diện thẳng cầu thang lao xuống, cửa vệ sinh hoặc góc nhọn bên ngoài.",
    "example": "Nhà phố có cửa cổng lệch sang một bên thì xét cả cổng ngoài lẫn cửa chính vào nhà, trong đó cửa chính vào không gian sống là khí khẩu trực tiếp.",
    "citation": {
      "classic": "Dương Trạch Tam Yếu (Triệu Cửu Phong).",
      "drive": "Tuyển tập số 9 · Bài 37; Tuyển tập số 21 · Bài 4; Tuyển tập số 22 · tr. 157."
    },
    "related": [
      "duong-trach-tam-yeu",
      "thuoc-lo-ban",
      "minh-duong"
    ]
  },
  "chu-phong": {
    "term": "Chủ Phòng",
    "han": "主房",
    "etymology": "Gian chính hoặc phòng ngủ chính của gia chủ",
    "category": "Bát Trạch",
    "short": "Nơi gia chủ nghỉ ngơi hằng ngày (nhà cổ là gian chính cao nhất, nhà hiện đại là phòng ngủ Master).",
    "detail": "Trong Dương Trạch Tam Yếu, Chủ Phòng là nơi 'tàng tinh dưỡng thần', chiếm khoảng 1/3 thời gian sống của con người. Phòng ngủ chính cần yên tĩnh, kín gió lùa, vuông vức, đầu giường có tường tựa vững và tránh đặt gương lớn chiếu thẳng vào giường.",
    "example": "Căn hộ chung cư nên chọn phòng ngủ chính ở cung cát của gia chủ, tránh phòng có cửa đối diện thẳng cửa chính hay đầu giường áp sát tường bồn cầu.",
    "citation": {
      "classic": "Dương Trạch Tam Yếu (Triệu Cửu Phong).",
      "drive": "Tuyển tập số 22 · Bài 1, Bài 43 & tr. 234–236; Tuyển tập số 36 · Bài 91."
    },
    "related": [
      "duong-trach-tam-yeu",
      "toa-hung-huong-cat",
      "huyen-vu"
    ]
  },
  "tao-vi": {
    "term": "Táo Vị (Vị trí & Hướng Bếp)",
    "han": "灶位",
    "etymology": "Táo (bếp lửa) · Vị (vị trí tọa lạc)",
    "category": "Bát Trạch",
    "short": "Vị trí đặt bếp nấu và hướng bếp — đại diện cho sức khỏe, ẩm thực và tài lộc giữ nhà.",
    "detail": "Bếp thuộc hành Hỏa nên áp dụng nguyên tắc Tọa Hung Hướng Cát: đặt bếp tại cung xấu để dùng lửa trấn áp hung khí, còn mặt hướng bếp quay về cung tốt để đón sinh khí. Bếp đại kỵ đặt giữa hai nguồn Thủy (chậu rửa và tủ lạnh kẹp sát), đối diện cửa vệ sinh hoặc dưới xà ngang.",
    "example": "Với bếp từ hoặc bếp gas hiện đại, hướng bếp được tính theo hướng lưng người đứng nấu (tức hướng mặt núm điều khiển quay ra) để đón dòng khí đi vào.",
    "citation": {
      "classic": "Bát Trạch Minh Cảnh (phép Tọa Hung Hướng Cát); Dương Trạch Tam Yếu (phép phối Môn–Chủ–Táo tương sinh).",
      "drive": "Tuyển tập số 9 · Bài 36; Tuyển tập số 21 · Bài 74 & tr. 177–179; Tuyển tập số 22 · Bài 60 (tr. 330–334)."
    },
    "related": [
      "toa-hung-huong-cat",
      "hoa-thieu-thien-mon",
      "duong-trach-tam-yeu"
    ]
  },
  "tu-trach": {
    "term": "Tĩnh – Động – Biến – Hóa Trạch",
    "han": "靜動變化宅",
    "etymology": "Bốn loại nhà trong Dương Trạch Tam Yếu, chia theo số lớp (進) từ trước ra sau",
    "category": "Bát Trạch",
    "short": "Cách phân loại nhà theo số lớp nhà nối nhau theo chiều sâu, dùng để xếp Phiên Tinh cho từng lớp.",
    "detail": "Triệu Cửu Phong đếm số lớp nhà cách nhau bởi khoảng sân: Tĩnh Trạch 1 lớp, Động Trạch 2–5 lớp, Biến Trạch 6–10 lớp, Hóa Trạch 11–15 lớp. Cách đếm này viết cho nhà có sân trong, không đếm tầng. Coi số tầng như số lớp là cách áp dụng hiện đại, sách gốc không nói.",
    "example": "Căn hộ một mặt sàn là 1 lớp, thuộc Tĩnh Trạch. Nhà ống có khối trước và khối sau cách nhau bởi giếng trời là 2 lớp, thuộc Động Trạch, dù xây 2 hay 5 tầng.",
    "citation": {
      "classic": "Dương Trạch Tam Yếu (Triệu Cửu Phong, 1786).",
      "drive": "Tuyển tập số 26 · Bài 97 (tr. 500: phép biến trạch nhà 8 ngăn)."
    },
    "related": [
      "duong-trach-tam-yeu",
      "bat-trach"
    ]
  },
  "bat-trach": {
    "term": "Bát Trạch",
    "han": "八宅",
    "etymology": "Bát (tám phương vị Bát Quái) · Trạch (ngôi nhà)",
    "category": "Bát Trạch",
    "short": "Trường phái chia ngôi nhà thành 8 phương vị theo tọa hướng và phối với Quái Mệnh gia chủ để định 4 cung tốt, 4 cung xấu.",
    "detail": "Bát Trạch Minh Cảnh (đời Thanh) hệ thống hóa 8 trạch thành Đông Tứ Trạch (Khảm, Ly, Chấn, Tốn) và Tây Tứ Trạch (Càn, Khôn, Cấn, Đoài). Điểm mạnh của Bát Trạch là dễ ứng dụng cho bố trí cá nhân (giường, bàn làm việc, bếp), nhưng hạn chế là không xét biến đổi thời vận như Huyền Không.",
    "example": "Gia chủ mệnh Đông Tứ Mệnh nên ưu tiên hướng cửa, đầu giường và bàn làm việc quay về các phương Bắc, Nam, Đông hoặc Đông Nam.",
    "citation": {
      "classic": "Bát Trạch Minh Cảnh (Nhược Quan Đạo Nhân, đời Thanh Càn Long 1790).",
      "drive": "Tuyển tập số 21 · Bài 41 (tr. 117); Tuyển tập số 24 · Bài 39 (tr. 209–211)."
    },
    "related": [
      "quai-menh",
      "dong-tay-tu-trach",
      "du-nien",
      "huyen-khong-phi-tinh"
    ]
  },
  "quai-menh": {
    "term": "Quái Mệnh (Cung Phi)",
    "han": "命卦 / 飛宮命卦",
    "etymology": "Quái (quẻ Bát Quái) · Mệnh (bản mệnh theo năm sinh và giới tính)",
    "category": "Bát Trạch",
    "short": "Quẻ Bát Quái gắn với năm sinh (tính theo tiết Lập Xuân) và giới tính của mỗi người trong Bát Trạch.",
    "detail": "Quái Mệnh KHÁC hoàn toàn với Ngũ Hành Nạp Âm (ví dụ cùng sinh năm 1993 Kiếm Phong Kim nhưng Nam là Đoài Kim, Nữ là Cấn Thổ). Công thức chuẩn: lấy tổng rút gọn s = ((năm − 1) mod 9) + 1; Nam = ((11 − s − 1) mod 9) + 1 (5 quy Khôn 2); Nữ = ((s + 4 − 1) mod 9) + 1 (5 quy Cấn 8).",
    "example": "Nam sinh 1993 có s = 4 → 11 − 4 = 7 (Đoài, Tây Tứ Mệnh). Nữ sinh 1993 có 4 + 4 = 8 (Cấn, Tây Tứ Mệnh). Lưu ý người sinh trước tiết Lập Xuân (3–5/2, tùy năm) tính theo năm trước.",
    "citation": {
      "classic": "Bát Trạch Minh Cảnh (Nhược Quan Đạo Nhân) — Niên Mệnh phối Quái.",
      "drive": "Tuyển tập số 21 · Bài 42 (tr. 120–121).",
      "revision": "Hiệu đính lỗi in tại Tập 21 tr. 119–120: bài viết Nam 1993 là Ly, nhưng tính theo chính công thức trong bài (100 − 93 = 7) thì ra Đoài (7)."
    },
    "related": [
      "dong-tay-tu-trach",
      "bat-trach",
      "lap-xuan"
    ]
  },
  "dong-tay-tu-trach": {
    "term": "Đông Tứ Trạch & Tây Tứ Trạch",
    "han": "東四宅 / 西四宅",
    "etymology": "Hai nhóm trạch và mệnh tương phối trong Bát Trạch",
    "category": "Bát Trạch",
    "short": "Sự phân chia 8 cung thành 2 nhóm: Đông Tứ (Khảm, Ly, Chấn, Tốn) và Tây Tứ (Càn, Khôn, Cấn, Đoài).",
    "detail": "Nguyên tắc cơ bản của Bát Trạch là 'Trạch Mệnh tương phối': người Đông Tứ Mệnh hợp nhà Đông Tứ Trạch (Bắc, Nam, Đông, Đông Nam); người Tây Tứ Mệnh hợp nhà Tây Tứ Trạch (Tây Bắc, Tây Nam, Đông Bắc, Tây). Tuy nhiên khi nhà không hợp mệnh, vẫn có nhiều phép hóa giải bằng nội thất và Lý Khí mà không cần cực đoan bỏ nhà.",
    "example": "Nếu chồng Đông Tứ Mệnh còn vợ Tây Tứ Mệnh, thường lấy mệnh người trụ cột xem hướng nhà/cửa chính, và tối ưu hướng bếp hoặc góc làm việc phù hợp cho người còn lại.",
    "citation": {
      "classic": "Bát Trạch Minh Cảnh (Nhược Quan Đạo Nhân).",
      "drive": "Tuyển tập số 12 · Bài 13; Tuyển tập số 21 · Bài 41 (tr. 117) & Bài 33."
    },
    "related": [
      "quai-menh",
      "bat-trach",
      "du-nien"
    ]
  },
  "du-nien": {
    "term": "Bát Du Niên (8 Sao Du Tinh)",
    "han": "八遊年",
    "etymology": "Tám sao cát hung sinh ra khi phối Quái Mệnh với 8 phương vị",
    "category": "Bát Trạch",
    "short": "Hệ thống 4 sao Cát (Sinh Khí, Thiên Y, Diên Niên, Phục Vị) và 4 sao Hung (Tuyệt Mệnh, Ngũ Quỷ, Lục Sát, Họa Hại).",
    "detail": "Mỗi sao Du Niên ứng với một sao trong Cửu Tinh và một Ngũ Hành riêng: Sinh Khí (Tham Lang – Mộc), Thiên Y (Cự Môn – Thổ), Diên Niên (Vũ Khúc – Kim), Phục Vị (Tả Phụ – Mộc), Tuyệt Mệnh (Phá Quân – Kim), Ngũ Quỷ (Liêm Trinh – Hỏa), Lục Sát (Văn Khúc – Thủy), Họa Hại (Lộc Tồn – Thổ).",
    "example": "Dùng 4 cung Cát đặt cửa chính, phòng khách, phòng ngủ, bàn thờ; dùng 4 cung Hung đặt kho, nhà vệ sinh hoặc làm vị trí tọa của bếp.",
    "citation": {
      "classic": "Bát Trạch Minh Cảnh (Nhược Quan Đạo Nhân).",
      "drive": "Tuyển tập số 5 · Bài 58 & Bài 93; Tuyển tập số 21 · Bài 37–39 & tr. 147–148."
    },
    "related": [
      "tham-lang",
      "thien-y",
      "dien-nien",
      "phuc-vi",
      "tuyet-menh",
      "ngu-quy"
    ]
  },
  "tham-lang": {
    "term": "Tham Lang (Sinh Khí)",
    "han": "貪狼 / 生氣",
    "etymology": "Đệ nhất cát tinh trong Bát Trạch (hành Mộc)",
    "category": "Bát Trạch",
    "short": "Cung tốt nhất trong 4 cát tinh Bát Trạch, chủ về tài lộc, danh tiếng, thăng tiến và sức sống.",
    "detail": "Tham Lang thuộc Dương Mộc, mang năng lượng phát triển mạnh mẽ. Rất thích hợp để mở cửa chính, đặt phòng làm việc hoặc phòng khách nhằm thúc đẩy sự nghiệp.",
    "example": "Với người mệnh Càn (Tây Bắc), phương Chính Tây (Đoài) là cung Sinh Khí — rất lợi đặt cửa chính hoặc bàn làm việc.",
    "citation": {
      "classic": "Bát Trạch Minh Cảnh.",
      "drive": "Tuyển tập số 5 · Bài 79; Tuyển tập số 21 · Bài 37 & tr. 147."
    },
    "related": [
      "du-nien",
      "sinh-khi",
      "thien-y",
      "dien-nien"
    ]
  },
  "thien-y": {
    "term": "Thiên Y (Cự Môn)",
    "han": "天醫 / 巨門",
    "etymology": "Thiên Y (thầy thuốc trời) — cát tinh hành Thổ chủ sức khỏe",
    "category": "Bát Trạch",
    "short": "Cung cát lợi bậc hai trong Bát Trạch, chủ về sức khỏe, bình phục bệnh tật, gặp quý nhân và giấc ngủ sâu.",
    "detail": "Cự Môn thuộc Dương Thổ, mang tính ổn định và nuôi dưỡng. Rất thích hợp đặt phòng ngủ chính, phòng người lớn tuổi hoặc khu vực ăn uống.",
    "example": "Người làm việc căng thẳng hay mất ngủ nên ưu tiên kê giường tại cung Thiên Y của bản mệnh.",
    "citation": {
      "classic": "Bát Trạch Minh Cảnh.",
      "drive": "Tuyển tập số 21 · tr. 147–148; Tuyển tập số 5 · Bài 58."
    },
    "related": [
      "du-nien",
      "dien-nien",
      "chu-phong"
    ]
  },
  "dien-nien": {
    "term": "Diên Niên (Vũ Khúc)",
    "han": "延年 / 武曲",
    "etymology": "Diên Niên (kéo dài tuổi thọ, bền vững) — cát tinh hành Kim",
    "category": "Bát Trạch",
    "short": "Cung cát lợi chủ về hòa thuận gia đạo, quan hệ ngoại giao, nhân duyên và sự bền bỉ lâu dài.",
    "detail": "Còn gọi là cung Phúc Đức, ứng với sao Vũ Khúc hành Dương Kim. Thích hợp cho phòng ngủ vợ chồng, phòng khách tiếp đối tác và cửa chính của gia đình muốn ổn định lâu dài.",
    "example": "Đặt phòng ngủ vợ chồng tại cung Diên Niên giúp củng cố sự gắn kết và giảm xung đột thường ngày.",
    "citation": {
      "classic": "Bát Trạch Minh Cảnh.",
      "drive": "Tuyển tập số 21 · Bài 39 & tr. 147–148."
    },
    "related": [
      "du-nien",
      "thien-y",
      "phuc-vi"
    ]
  },
  "phuc-vi": {
    "term": "Phục Vị (Tả Phụ)",
    "han": "伏位 / 左輔",
    "etymology": "Phục Vị (trở về vị trí gốc, an định) — cát tinh hành Mộc",
    "category": "Bát Trạch",
    "short": "Cung trùng với chính Quái Mệnh bản thân, chủ về sự bình yên, tập trung, học hành và thi cử.",
    "detail": "Phục Vị mang năng lượng tĩnh lặng, vững vàng, không bùng nổ như Sinh Khí nhưng rất tốt cho trí tuệ, nghiên cứu và tâm linh. Trong căn hộ hiện đại, cung Phục Vị rất hợp đặt bàn học, góc đọc sách hoặc bàn thờ vì mang trường khí bình ổn, ít biến động.",
    "example": "Rất phù hợp để đặt phòng học, phòng đọc sách, bàn làm việc cần sự tập trung cao hoặc vị trí đặt bàn thờ.",
    "citation": {
      "classic": "Bát Trạch Minh Cảnh.",
      "drive": "Tuyển tập số 21 · tr. 147–148 & Bài 76."
    },
    "related": [
      "du-nien",
      "quai-menh",
      "dien-nien"
    ]
  },
  "tuyet-menh": {
    "term": "Tuyệt Mệnh (Phá Quân)",
    "han": "絕命 / 破軍",
    "etymology": "Hung tinh nặng nhất trong Bát Trạch (hành Kim)",
    "category": "Bát Trạch",
    "short": "Cung hung bậc nhất trong Bát Trạch, chủ về suy kiệt sức khỏe, thất thoát lớn và trắc trở.",
    "detail": "Tuyệt Mệnh ứng sao Phá Quân hành Âm Kim. Trong bố trí Dương Trạch, tuyệt đối tránh đặt cửa chính hoặc phòng ngủ tại cung này; ngược lại rất thích hợp để đặt nhà vệ sinh, kho chứa hoặc làm vị trí tọa của bếp (lấy lửa khắc chế hung khí).",
    "example": "Nếu cửa chính vô tình phạm Tuyệt Mệnh, có thể hóa giải bằng cách xoay bếp về hướng Sinh Khí/Thiên Y và cân chỉnh lại đường dẫn khí tại tiền sảnh.",
    "citation": {
      "classic": "Bát Trạch Minh Cảnh.",
      "drive": "Tuyển tập số 21 · tr. 147–148 & Bài 33."
    },
    "related": [
      "du-nien",
      "ngu-quy",
      "toa-hung-huong-cat"
    ]
  },
  "ngu-quy": {
    "term": "Ngũ Quỷ (Liêm Trinh)",
    "han": "五鬼 / 廉貞",
    "etymology": "Hung tinh hành Hỏa trong Bát Trạch",
    "category": "Bát Trạch",
    "short": "Cung hung chủ về thị phi, tranh chấp, nóng nảy, hao tài và sự cố bất ngờ.",
    "detail": "Ngũ Quỷ ứng sao Liêm Trinh hành Hỏa. Không nên đặt phòng ngủ, bàn làm việc hay két sắt ở cung này. Thích hợp đặt nhà vệ sinh, phòng giặt hoặc khu vực kỹ thuật ít người lưu trú lâu.",
    "example": "Nếu phòng bếp tọa tại cung Ngũ Quỷ và quay mặt về cung Thiên Y hoặc Sinh Khí sẽ giúp trấn áp tính xung động của Liêm Trinh.",
    "citation": {
      "classic": "Bát Trạch Minh Cảnh.",
      "drive": "Tuyển tập số 21 · Bài 38 ('Sao Liên Trinh trong Bát Trạch') & tr. 147–148."
    },
    "related": [
      "du-nien",
      "tuyet-menh",
      "luc-sat"
    ]
  },
  "luc-sat": {
    "term": "Lục Sát & Họa Hại",
    "han": "六煞 / 禍害",
    "etymology": "Hai hung tinh mức trung bình trong Bát Trạch (Văn Khúc Thủy & Lộc Tồn Thổ)",
    "category": "Bát Trạch",
    "short": "Lục Sát chủ rắc rối tình cảm và kiện tụng; Họa Hại chủ trục trặc nhỏ kéo dài và hao tổn tinh thần.",
    "detail": "Mức độ bất lợi của Lục Sát và Họa Hại nhẹ hơn Tuyệt Mệnh và Ngũ Quỷ, nhưng nếu đặt phòng ngủ hoặc bàn thờ lâu ngày vẫn gây bất hòa, mất tập trung. Thích hợp làm khu phụ, kho hoặc nhà vệ sinh.",
    "example": "Khi nhà phố có chiều ngang hẹp không tránh hết được cung xấu, ưu tiên né Tuyệt Mệnh và Ngũ Quỷ trước, sau đó mới xử lý Lục Sát và Họa Hại.",
    "citation": {
      "classic": "Bát Trạch Minh Cảnh.",
      "drive": "Tuyển tập số 21 · tr. 147–148 & Bài 79."
    },
    "related": [
      "du-nien",
      "tuyet-menh",
      "ngu-quy"
    ]
  },
  "toa-hung-huong-cat": {
    "term": "Tọa Hung Hướng Cát",
    "han": "坐凶向吉",
    "etymology": "Tọa (vị trí đặt) ở cung xấu · Hướng (mặt quay về) ở cung tốt",
    "category": "Bát Trạch",
    "short": "Nguyên tắc vàng đặt bếp nấu (Táo Vị): thân bếp đặt ở cung xấu để trấn hung, mặt bếp quay về cung tốt để đón cát.",
    "detail": "Người mới hay nhầm lẫn đặt bếp tại cung tốt nhất của nhà. Thực chất, bếp là nơi có lửa, khói dầu và mùi thức ăn; đặt tọa ở cung xấu (Tuyệt Mệnh, Ngũ Quỷ, Lục Sát, Họa Hại) để 'dùng lửa đốt hung khí', đồng thời xoay mặt bếp đón khí từ cung cát (Sinh Khí, Thiên Y, Diên Niên).",
    "example": "Gia chủ Tây Tứ Mệnh có thể đặt bếp tọa ở góc Đông hoặc Đông Nam (cung xấu với Tây Tứ) và xoay mặt bếp quay về Tây hoặc Tây Bắc (cung tốt).",
    "citation": {
      "classic": "Bát Trạch Minh Cảnh (lưu ý: Dương Trạch Tam Yếu phối Môn–Chủ–Táo tương sinh, không dùng phép này).",
      "drive": "Tuyển tập số 21 · tr. 177–179; Tuyển tập số 22 · Bài 60 (tr. 330–334)."
    },
    "related": [
      "tao-vi",
      "du-nien",
      "hoa-thieu-thien-mon"
    ]
  },
  "huyen-khong-phi-tinh": {
    "term": "Huyền Không Phi Tinh",
    "han": "玄空飛星",
    "etymology": "Huyền (thời gian biến dịch) · Không (không gian) · Phi Tinh (chín sao bay theo Lạc Thư)",
    "category": "Huyền Không",
    "short": "Trường phái Lý Khí chuyên sâu kết hợp không gian (24 Sơn hướng) và thời gian (Tam Nguyên Cửu Vận) qua 9 sao Lạc Thư.",
    "detail": "Khác với Bát Trạch chỉ cố định theo mệnh người và 8 hướng 45°, Huyền Không Phi Tinh tính toán sự thịnh suy của ngôi nhà theo từng chu kỳ 20 năm (Vận) và từng năm/tháng (Lưu Niên). Mỗi ngôi nhà có một Tinh Bàn riêng gồm Vận Tinh, Sơn Tinh (chủ nhân đinh, sức khỏe) và Hướng Tinh (chủ tài lộc).",
    "example": "Một căn nhà hướng Nam xây năm 2025 (Vận 9) có Tinh Bàn hoàn toàn khác cùng căn nhà đó xây năm 2015 (Vận 8), dù gia chủ không đổi.",
    "citation": {
      "classic": "Kham Dư Ngũ Kinh; Địa Lý Biện Chính (Tưởng Đại Hồng); Thẩm Thị Huyền Không Học (Thẩm Trúc Nhưng).",
      "drive": "Tuyển tập số 5 · Bài 17; Tuyển tập số 24 · Bài 39 (tr. 209–211)."
    },
    "related": [
      "tam-nguyen-cuu-van",
      "van-9",
      "son-tinh-huong-tinh",
      "hai-muoi-bon-son"
    ]
  },
  "tam-nguyen-cuu-van": {
    "term": "Tam Nguyên Cửu Vận",
    "han": "三元九運",
    "etymology": "Ba Nguyên (Thượng, Trung, Hạ) × Ba Vận mỗi Nguyên = 9 Vận (180 năm)",
    "category": "Huyền Không",
    "short": "Chu kỳ thời gian 180 năm của Huyền Không học, chia thành 9 Vận, mỗi Vận kéo dài đúng 20 năm.",
    "detail": "Thượng Nguyên gồm Vận 1, 2, 3 (60 năm); Trung Nguyên gồm Vận 4, 5, 6 (60 năm); Hạ Nguyên gồm Vận 7, 8, 9 (60 năm). Mỗi Vận có một sao trong Cửu Tinh làm Đương Vận (vượng nhất), sao kế tiếp là Sinh Khí (tương lai vượng), các sao đã qua gọi là Thoái Khí/Suy Khí.",
    "example": "Từ năm 2004–2023 là Hạ Nguyên Vận 8 (Bát Bạch Thổ); từ 04/02/2024 đến 2043 đã chính thức bước sang Hạ Nguyên Vận 9 (Cửu Tử Hỏa).",
    "citation": {
      "classic": "Thiên Ngọc Kinh; Thẩm Thị Huyền Không Học (Thẩm Trúc Nhưng).",
      "drive": "Tuyển tập số 15 · Bài 90; Tuyển tập số 24 · Bài 43."
    },
    "related": [
      "van-9",
      "cuu-tinh",
      "chinh-than-linh-than",
      "tam-nguyen-cuu-van-chu-ky"
    ]
  },
  "van-9": {
    "term": "Hạ Nguyên Vận 9 (2024–2043)",
    "han": "下元九運",
    "etymology": "Chu kỳ 20 năm hiện hành do sao Cửu Tử Ly Hỏa làm chủ",
    "category": "Huyền Không",
    "short": "Giai đoạn 2024–2043 do sao Cửu Tử (Hỏa, quẻ Ly) đương vận — Chính Thần tại Chính Nam, Linh Thần tại Chính Bắc.",
    "detail": "Trong Vận 9, Cửu Tử Hỏa là Đương Vận (vượng nhất), Nhất Bạch Thủy (vận 1 tương lai) là Sinh Khí, Nhị Hắc Thổ (vận 2 tương lai) là Tiến Khí. Sao Bát Bạch (vốn cực vượng ở Vận 8) đã chuyển sang Thoái Khí nên không còn là tài tinh mạnh nhất như tài liệu cũ viết.",
    "example": "Từ 2024 trở đi, khu vực phía Bắc của ngôi nhà (Linh Thần) rất lợi có nước sạch, hồ cá hoặc khoảng thoáng động; phía Nam (Chính Thần) ưa cao ráo, vững chãi.",
    "citation": {
      "classic": "Thẩm Thị Huyền Không Học (Thẩm Trúc Nhưng).",
      "drive": "Tuyển tập số 24 · Bài 18 (tr. 97–99); Tuyển tập số 36 · Bài 3.",
      "revision": "Nhiều bài trong Tập 19, 22, 24 viết từ thời Vận 8 (2004–2023); ứng dụng Kham Dư đã hiệu đính toàn bộ sang hệ quy chiếu Vận 9 hiện hành."
    },
    "related": [
      "tam-nguyen-cuu-van",
      "chinh-than-linh-than",
      "cuu-tu"
    ]
  },
  "cuu-tinh": {
    "term": "Cửu Tinh (Huyền Không)",
    "han": "九星",
    "etymology": "Chín sao tương ứng 9 con số Lạc Thư",
    "category": "Huyền Không",
    "short": "Chín trường năng lượng: 1 Nhất Bạch, 2 Nhị Hắc, 3 Tam Bích, 4 Tứ Lục, 5 Ngũ Hoàng, 6 Lục Bạch, 7 Thất Xích, 8 Bát Bạch, 9 Cửu Tử.",
    "detail": "Mỗi sao mang một Ngũ Hành và tính chất cát/hung thay đổi theo Vận. Không có sao nào tốt vĩnh viễn hay xấu tuyệt đối: ngay cả Ngũ Hoàng khi đương vận (Vận 5) từng là đế tinh, còn Thất Xích hay Bát Bạch khi thất vận đều giảm lực.",
    "example": "Trong Vận 9, ba sao mạnh nhất cần tận dụng là 9 Cửu Tử (Đương Vận), 1 Nhất Bạch (Sinh Khí) và 2 Nhị Hắc (Tiến Khí, nhưng vẫn cần thận trọng với tính bệnh phù khi bị xung sát).",
    "citation": {
      "classic": "Thẩm Thị Huyền Không Học (Thẩm Trúc Nhưng).",
      "drive": "Tuyển tập số 5 · Bài 40; Tuyển tập số 24 · Bài 38; Tuyển tập số 26 · Bài 45."
    },
    "related": [
      "cuu-tu",
      "nhat-bach",
      "ngu-hoang",
      "nhi-hac",
      "lac-thu"
    ]
  },
  "cuu-tu": {
    "term": "Cửu Tử Hữu Bật (9 Hỏa)",
    "han": "九紫右弼",
    "etymology": "Sao số 9 hành Hỏa, quẻ Ly — Đương Vận tinh của giai đoạn 2024–2043",
    "category": "Huyền Không",
    "short": "Sao vượng nhất trong Vận 9, chủ về hỷ sự, văn minh, công nghệ, danh vọng và tài lộc bứt phá.",
    "detail": "Cửu Tử thuộc Ly Hỏa, tượng trưng cho ánh sáng, trí tuệ, văn hóa, năng lượng và sự kết nối. Khi đắc vị tại hướng nhà hoặc cửa chính trong Vận 9, Cửu Tử thúc đẩy hỷ tín và danh tài rất nhanh; nhưng nếu gặp Hỏa quá vượng kết hợp sao hung (như 2–9, 5–9) lại dễ sinh nóng nảy, bệnh mắt hoặc hỏa hoạn.",
    "example": "Giữ khu vực có sao Cửu Tử sáng sủa, sạch đẹp, thông thoáng giúp kích hoạt vượng khí Vận 9 một cách tự nhiên.",
    "citation": {
      "classic": "Thẩm Thị Huyền Không Học (Thẩm Trúc Nhưng).",
      "drive": "Tuyển tập số 19 · Bài 60; Tuyển tập số 24 · Bài 25."
    },
    "related": [
      "van-9",
      "chinh-than-linh-than",
      "cuu-tinh"
    ]
  },
  "nhat-bach": {
    "term": "Nhất Bạch Tham Lang (1 Thủy)",
    "han": "一白貪狼",
    "etymology": "Sao số 1 hành Thủy, quẻ Khảm — Sinh Khí tinh của Vận 9",
    "category": "Huyền Không",
    "short": "Sao đại cát trong Vận 9 (Sinh Khí), chủ về trí tuệ, nhân duyên, văn xương, quan lộc và tài vận bền vững.",
    "detail": "Cùng với Lục Bạch và Bát Bạch hợp thành 'Tam Bạch' cát tinh. Trong Vận 9, Nhất Bạch là sao Sinh Khí (sắp làm chủ Vận 1 kế tiếp) nên sức bật rất mạnh, đặc biệt tốt khi gặp thủy sạch hoặc đặt phòng làm việc, cửa chính.",
    "example": "Trong năm 2026 (Bính Ngọ), sao Nhất Bạch nhập Trung Cung; khi phối hợp với cung có nước sạch ở phương Bắc (Linh Thần Vận 9) tạo thế tương trợ rất tốt.",
    "citation": {
      "classic": "Thẩm Thị Huyền Không Học.",
      "drive": "Tuyển tập số 15 · Bài 91; Tuyển tập số 24 · Bài 41; Tuyển tập số 5 · Bài 78."
    },
    "related": [
      "cuu-tinh",
      "van-9",
      "luc-bach"
    ]
  },
  "nhi-hac": {
    "term": "Nhị Hắc Cự Môn (2 Thổ)",
    "han": "二黑巨門",
    "etymology": "Sao số 2 hành Thổ, quẻ Khôn — còn gọi là Bệnh Phù tinh",
    "category": "Huyền Không",
    "short": "Sao chủ về điền sản và tính tích tụ, nhưng khi thất vận hoặc bị xung động dễ gây bệnh tật, u uất.",
    "detail": "Ở Vận 8, Nhị Hắc là sao bệnh nặng chỉ sau Ngũ Hoàng. Bước sang Vận 9, Nhị Hắc bắt đầu chuyển thành sao Tiến Khí (chuẩn bị cho Vận 2 tương lai) nên hung tính giảm bớt ở các nhà mới hợp cách, tuy nhiên với Lưu Niên Nhị Hắc vẫn cần giữ yên tĩnh, tránh động thổ và tránh màu đỏ/lửa kích hoạt Thổ.",
    "example": "Khu vực có Lưu Niên Nhị Hắc nên giữ sạch gọn, yên tĩnh, dùng vật liệu kim loại (Kim tiết Thổ) thay vì đặt bếp hoặc đồ điện tỏa nhiệt lớn.",
    "citation": {
      "classic": "Thẩm Thị Huyền Không Học.",
      "drive": "Tuyển tập số 19 · Bài 66; Tuyển tập số 24 · Bài 43."
    },
    "related": [
      "ngu-hoang",
      "cuu-tinh",
      "van-9"
    ]
  },
  "tam-bich-tu-luc": {
    "term": "Tam Bích (3 Mộc) & Tứ Lục (4 Mộc)",
    "han": "三碧祿存 / 四綠文曲",
    "etymology": "Hai sao hành Mộc: Tam Bích chủ tranh đấu, Tứ Lục chủ văn chương",
    "category": "Huyền Không",
    "short": "Tam Bích thất vận là sao thị phi, kiện tụng (Xi Vưu); Tứ Lục là sao Văn Xương chủ học hành, nghệ thuật.",
    "detail": "Trong Hạ Nguyên Vận 9, cả Tam Bích và Tứ Lục đều là sao thất vận. Tam Bích gặp Nhị Hắc tạo thành 'Đấu Ngưu Sát' gây cãi vã, kiện tụng; còn Tứ Lục nếu bố trí sạch sẽ, có sách vở và ánh sáng tốt vẫn hỗ trợ học tập, viết lách (nhất là khi gặp Nhất Bạch thành 'Nhất Tứ Đồng Cung').",
    "example": "Phòng học con cái hoặc bàn nghiên cứu nên tận dụng cung có Tứ Lục Văn Xương sạch thoáng; khu vực có Tam Bích nên tránh để cây rậm rạp hoặc đồ sắt sắc nhọn.",
    "citation": {
      "classic": "Thẩm Thị Huyền Không Học.",
      "drive": "Tuyển tập số 19 · Bài 57 & Bài 88; Tuyển tập số 26 · Bài 3 & Bài 89."
    },
    "related": [
      "dau-nguu-sat",
      "nhat-bach",
      "cuu-tinh"
    ]
  },
  "ngu-hoang": {
    "term": "Ngũ Hoàng Đại Sát (5 Thổ)",
    "han": "五黃廉貞",
    "etymology": "Sao số 5 hành Thổ, vốn ngự Trung Cung — đại hung tinh khi thất vận",
    "category": "Huyền Không",
    "short": "Hung tinh mạnh nhất trong Huyền Không khi thất vận, đại kỵ động thổ, khoan đục, tiếng ồn lớn và lửa mạnh.",
    "detail": "Cổ quyết dạy Ngũ Hoàng 'nghi tĩnh bất nghi động' (chỉ nên giữ yên, tuyệt đối không kích động). Gặp Hỏa (màu đỏ, bếp, đèn sáng gắt) sẽ làm Hỏa sinh Thổ tăng hung tính. Phép hóa giải chuẩn theo Ngũ Hành là dùng hành Kim tĩnh (vật kim loại đặc tròn, gam trắng/xám, giữ yên lặng — tránh vật động phát âm thanh như chuông gió hay đồng hồ quả lắc) để tiết khí Thổ.",
    "example": "Mỗi năm cần xem phương vị Ngũ Hoàng Lưu Niên bay tới cung nào của nhà để tránh sửa chữa, đục tường tại góc đó trong suốt năm.",
    "citation": {
      "classic": "Thẩm Thị Huyền Không Học — Ngũ Hoàng hội lực.",
      "drive": "Tuyển tập số 24 · Bài 20 & Bài 40 (tr. 215–217); Tuyển tập số 26 · Bài 6."
    },
    "related": [
      "nhi-hac",
      "tam-sat",
      "thai-tue",
      "cuu-tinh"
    ]
  },
  "luc-bach": {
    "term": "Lục Bạch (6 Kim) & Thất Xích (7 Kim)",
    "han": "六白武曲 / 七赤破軍",
    "etymology": "Hai sao hành Kim trong Cửu Tinh",
    "category": "Huyền Không",
    "short": "Lục Bạch chủ quyền uy, kỷ luật, thiên tài; Thất Xích thất vận chủ khẩu thiệt, hao tổn hoặc cạnh tranh gay gắt.",
    "detail": "Lục Bạch thuộc Càn Kim, khi đắc cách giúp sự nghiệp quản lý, tài chính vững vàng (Lục Bạch gặp Bát Bạch là phú quý, nhưng gặp Cửu Tử thành 'Hỏa thiêu Thiên Môn' dễ đau đầu, bất hòa). Thất Xích thuộc Đoài Kim, ở Vận 9 đã suy khí nên tránh bị vật nhọn kim loại xung sát.",
    "example": "Không nên đặt bếp lửa tại cung có Sơn/Hướng tinh Lục Bạch kết hợp Cửu Tử để tránh tượng Hỏa khắc Kim.",
    "citation": {
      "classic": "Thẩm Thị Huyền Không Học.",
      "drive": "Tuyển tập số 19 · Bài 63 & Bài 64; Tuyển tập số 24 · Bài 16 & Bài 23."
    },
    "related": [
      "hoa-thieu-thien-mon",
      "cuu-tinh",
      "nhat-bach"
    ]
  },
  "bat-bach": {
    "term": "Bát Bạch Tả Phụ (8 Thổ)",
    "han": "八白左輔",
    "etymology": "Sao số 8 hành Thổ, quẻ Cấn — Đương Vận của Vận 8, nay đã Thoái Khí",
    "category": "Huyền Không",
    "short": "Cát tinh từng cực vượng giai đoạn 2004–2023; sang Vận 9 đã chuyển sang Thoái Khí nhưng vẫn giữ tính ôn hòa, điền sản.",
    "detail": "Khác với các hung tinh, Bát Bạch dù đã qua vận vẫn là cát tinh ôn hòa, không gây họa lớn nhưng sức phát tài không còn bùng nổ như thời Vận 8. Cần nhận rõ điểm chuyển vận này khi đọc các sách phong thủy xuất bản trước năm 2024.",
    "example": "Nếu bố cục nhà cũ từng kích hoạt mạnh cung có Bát Bạch từ năm 2015, bước sang 2024–2043 nên chuyển trọng tâm kích hoạt sang cung có Cửu Tử (9) và Nhất Bạch (1).",
    "citation": {
      "classic": "Thẩm Thị Huyền Không Học.",
      "drive": "Tuyển tập số 24 · Bài 18 (tr. 97–99); Tuyển tập số 26 · Bài 91.",
      "revision": "Cập nhật trạng thái Bát Bạch từ Đương Vận (trong bài viết cũ thời Vận 8) sang Thoái Khí trong Vận 9 (2024–2043)."
    },
    "related": [
      "van-9",
      "cuu-tu",
      "chinh-than-linh-than"
    ]
  },
  "chinh-than-linh-than": {
    "term": "Chính Thần, Linh Thần & Chiếu Thần",
    "han": "正神 / 零神 / 照神",
    "etymology": "Ba khái niệm cốt lõi định vị Sơn – Thủy theo từng Vận trong Huyền Không",
    "category": "Huyền Không",
    "short": "Chính Thần là phương của sao Đương Vận (ưa Sơn/tĩnh), Linh Thần là phương đối diện (ưa Thủy/động), Chiếu Thần hỗ trợ Linh Thần.",
    "detail": "Cổ quyết dạy: 'Chính Thần chính vị trang, bát thủy nhập linh đường' (Chính Thần cần chỗ cao ráo vững chắc, dẫn nước/khí động vào phương Linh Thần thì phát tài). Trong Vận 9 (2024–2043): Chính Thần là Chính Nam (Ly 9), Linh Thần là Chính Bắc (Khảm 1). Nếu đặt hồ nước lớn ở Chính Nam Vận 9 gọi là 'Chính Thần hạ thủy', dễ hao tài.",
    "example": "Nhà xây hoặc cải tạo trong Vận 9 rất lợi nếu phía Bắc có mặt nước sạch, sân thoáng, lối đi động; còn phía Nam nên có tường đặc, tủ kệ cao hoặc tòa nhà vững làm Sơn.",
    "citation": {
      "classic": "Thiên Ngọc Kinh; Thẩm Thị Huyền Không Học.",
      "drive": "Tuyển tập số 24 · Bài 18 (tr. 97–99)."
    },
    "related": [
      "van-9",
      "cuu-tu",
      "nhat-bach",
      "son-tinh-huong-tinh"
    ]
  },
  "hai-muoi-bon-son": {
    "term": "24 Sơn Hướng",
    "han": "二十四山",
    "etymology": "Vòng tròn 360° chia 24 sơn (mỗi sơn 15°), gồm 8 Thiên Can, 12 Địa Chi và 4 Quẻ Tứ Duy",
    "category": "Huyền Không",
    "short": "Hệ thống định vị chính xác gấp 3 lần 8 hướng thông thường: mỗi quẻ 45° chia thành 3 sơn là Địa – Thiên – Nhân Nguyên Long.",
    "detail": "8 phương chia thành 24 sơn: Khảm (Nhâm–Tý–Quý), Cấn (Sửu–Cấn–Dần), Chấn (Giáp–Mão–Ất), Tốn (Thìn–Tốn–Tỵ), Ly (Bính–Ngọ–Đinh), Khôn (Mùi–Khôn–Thân), Đoài (Canh–Dậu–Tân), Càn (Tuất–Càn–Hợi). Mỗi sơn có thuộc tính Âm/Dương riêng. Khi lập bàn, chiều bay lấy theo sơn cùng nguyên long trong quẻ gốc của Vận Tinh, không lấy theo chính sơn của nhà (trừ khi Vận Tinh là 5).",
    "example": "Cùng là nhà hướng Nam, nhưng Tọa Tý Hướng Ngọ (172.5°–187.5°, Thiên Nguyên Long) có Tinh Bàn khác hoàn toàn Tọa Nhâm Hướng Bính (157.5°–172.5°, Địa Nguyên Long).",
    "citation": {
      "classic": "Thẩm Thị Huyền Không Học; Địa Lý Biện Chính.",
      "drive": "Tuyển tập số 24 · Bài 31, Bài 44 (tr. 235–237) & Bài 45 (tr. 240–245)."
    },
    "related": [
      "tam-nguyen-long",
      "phan-kim",
      "la-kinh",
      "huyen-khong-phi-tinh"
    ]
  },
  "tam-nguyen-long": {
    "term": "Tam Nguyên Long (Địa – Thiên – Nhân)",
    "han": "三元龍",
    "etymology": "Ba sơn trong mỗi cung 45°: Địa Nguyên Long (sơn đầu), Thiên Nguyên Long (sơn giữa), Nhân Nguyên Long (sơn cuối)",
    "category": "Huyền Không",
    "short": "Cách chia 3 sơn trong từng phương vị 45° để kiểm soát sự thuần khiết của khí (nhất quái thanh thuần).",
    "detail": "Địa Nguyên Long gồm Giáp Canh Nhâm Bính, Thìn Tuất Sửu Mùi; Thiên Nguyên Long gồm Càn Khôn Cấn Tốn, Tý Ngọ Mão Dậu; Nhân Nguyên Long gồm Dần Thân Tỵ Hợi, Ất Tân Đinh Quý. Khi đo độ hướng, cần giữ độ số thuần trong cùng một Nguyên Long, tránh kẹp giữa ranh giới gây tạp khí.",
    "example": "Trong cung Khảm (Bắc): Nhâm là Địa Nguyên Long, Tý là Thiên Nguyên Long, Quý là Nhân Nguyên Long — mỗi sơn rộng đúng 15°.",
    "citation": {
      "classic": "Thiên Ngọc Kinh; Thẩm Thị Huyền Không Học.",
      "drive": "Tuyển tập số 24 · Bài 45 (tr. 240–245); Tuyển tập số 26 · Bài 74."
    },
    "related": [
      "hai-muoi-bon-son",
      "phan-kim",
      "xuat-quai-khong-vong"
    ]
  },
  "phan-kim": {
    "term": "Phân Kim (Chính Hướng & Kiêm Hướng)",
    "han": "分金 / 正向兼向",
    "etymology": "Kỹ thuật đo độ chi tiết trên La Kinh để định hướng thuần hay hướng kiêm",
    "category": "Huyền Không",
    "short": "Phép xác định ngôi nhà thuộc Chính Hướng (lệch tâm sơn từ 3° trở xuống) hay Kiêm Hướng (lệch trên 3° đến dưới 6°, dùng Thế Quái).",
    "detail": "Theo Thẩm Trúc Nhưng, mỗi sơn 15° có tâm chuẩn ở chính giữa. Nếu độ hướng nằm trong ±3° quanh tâm sơn thì lập Hạ Quái (Chính Hướng). Nếu lệch trên 3° đến dưới 6° thì dùng Thế Quái (Khởi tinh thay thế). Lệch từ 6° trở lên là Tiểu Không Vong, còn sát vạch ranh giữa hai quẻ (±1,5°) là Xuất Quái, Đại Không Vong: phải đo lại, không luận nhà theo bàn đó. Mốc 3° là cách phổ biến; có sách chỉ dùng Thế Quái khi lệch 4–6°.",
    "example": "Nhà hướng Chính Nam (tâm Ngọ 180°): từ 177° đến 183° là Chính Hướng (Hạ Quái); trên 174° đến dưới 177° là Ngọ kiêm Bính (Thế Quái); từ 172,5° đến 174° là Tiểu Không Vong, cần đo lại.",
    "citation": {
      "classic": "Thẩm Thị Huyền Không Học (Thẩm Trúc Nhưng) — phép Hạ Quái và Thế Quái.",
      "drive": "Tuyển tập số 5 · Bài 18; Tuyển tập số 19 (tr. 297, 299, 437); Tuyển tập số 26 (tr. 353); Tuyển tập số 31 · Bài 86; Tuyển tập số 36 · Bài 5."
    },
    "related": [
      "hai-muoi-bon-son",
      "xuat-quai-khong-vong",
      "la-kinh"
    ]
  },
  "xuat-quai-khong-vong": {
    "term": "Xuất Quái & Đại Không Vong",
    "han": "出卦 / 大空亡",
    "etymology": "Độ hướng rơi đúng đường ranh giới giữa hai quẻ Bát Quái trên La Kinh",
    "category": "Huyền Không",
    "short": "Trạng thái tạp khí nghiêm trọng khi hướng nhà nằm sát vạch phân ranh giữa 2 cung 45° (ví dụ giữa Càn và Khảm).",
    "detail": "Các vạch ranh giới 22.5°, 67.5°, 112.5°, 157.5°, 202.5°, 247.5°, 292.5°, 337.5° (±1.5°) gọi là Đại Không Vong (Xuất Quái). Khí tại tuyến này hỗn tạp, âm dương lẫn lộn, khiến Tinh Bàn mất chuẩn, gia đạo dễ bất ổn và công việc thiếu nhất quán.",
    "example": "Nếu mặt tiền nhà vô tình rơi đúng 157.5° (ranh giới Tỵ–Bính, tức giữa Tốn và Ly), kiến trúc sư phong thủy thường xoay nhẹ cửa chính lệch vài độ để thu khí thuần về một sơn.",
    "citation": {
      "classic": "Thẩm Thị Huyền Không Học.",
      "drive": "Tuyển tập số 31 · Bài 86 ('Tương Kiêm Xuất Quái và Cách Hóa Giải')."
    },
    "related": [
      "phan-kim",
      "tam-nguyen-long",
      "hai-muoi-bon-son",
      "dai-khong-vong"
    ]
  },
  "son-tinh-huong-tinh": {
    "term": "Sơn Tinh & Hướng Tinh",
    "han": "山星 / 向星",
    "etymology": "Hai cặp sao cốt lõi trong mỗi cung của Tinh Bàn Huyền Không",
    "category": "Huyền Không",
    "short": "Sơn Tinh (góc trên trái) quản nhân đinh và sức khỏe; Hướng Tinh (góc trên phải) quản tài lộc và sự nghiệp.",
    "detail": "Nguyên tắc bất biến của Huyền Không là 'Sơn quản nhân đinh, Thủy quản tài'. Cung có Sơn Tinh đương vượng cần tĩnh và có điểm tựa cao (tường, núi, phòng ngủ); cung có Hướng Tinh đương vượng cần động, thoáng hoặc có nước (cửa chính, đường đi, hồ cá).",
    "example": "Khi lập Tinh Bàn, nếu phòng ngủ nằm ở cung có Sơn Tinh vượng (như 9 hoặc 1 trong Vận 9) và cửa chính nằm ở cung có Hướng Tinh vượng thì nhà đạt cả sức khỏe lẫn tài vận.",
    "citation": {
      "classic": "Thẩm Thị Huyền Không Học; Thanh Nang Áo Ngữ.",
      "drive": "Tuyển tập số 19 · Bài 3; Tuyển tập số 26 · Bài 92."
    },
    "related": [
      "vuong-son-vuong-huong",
      "thuong-son-ha-thuy",
      "huyen-khong-phi-tinh",
      "thuy-tinh-son-tinh"
    ]
  },
  "vuong-son-vuong-huong": {
    "term": "Vượng Sơn Vượng Hướng",
    "han": "旺山旺向",
    "etymology": "Cách cục đẹp nhất trong Tứ Đại Cách Cục Huyền Không",
    "category": "Huyền Không",
    "short": "Sơn Tinh đương vận bay về tọa sơn (phía sau), Hướng Tinh đương vận bay về hướng thủ (phía trước).",
    "detail": "Đây là cục diện thuận lý nhất: phía sau (tọa) vừa có núi/tường tựa vừa gặp Sơn Tinh vượng nên vượng nhân đinh, sức khỏe; phía trước (hướng) vừa có đường/Minh Đường vừa gặp Hướng Tinh vượng nên phát tài lộc. Tuy nhiên vẫn phải khớp với Loan Đầu thực tế mới phát huy hết lực. Vận 9 lập Hạ Quái không có nhà nào đạt cách này (0/24 sơn).",
    "example": "Nhà đạt cách Vượng Sơn Vượng Hướng nhưng phía trước lại bị tường cao bịt kín thì Hướng Tinh vẫn bị nghẽn, cần mở thoáng Minh Đường.",
    "citation": {
      "classic": "Thẩm Thị Huyền Không Học.",
      "drive": "Tuyển tập số 19 · Bài 3; Tuyển tập số 31 · Bài 66 & Bài 72."
    },
    "related": [
      "thuong-son-ha-thuy",
      "song-tinh-hoi-huong",
      "son-tinh-huong-tinh"
    ]
  },
  "thuong-son-ha-thuy": {
    "term": "Thượng Sơn Hạ Thủy",
    "han": "上山下水",
    "etymology": "Cách cục đảo ngược: sao tài lên núi, sao đinh xuống nước",
    "category": "Huyền Không",
    "short": "Hướng Tinh đương vận lại bay về tọa sau, còn Sơn Tinh đương vận bay ra hướng trước — dễ tổn cả đinh lẫn tài nếu địa hình không đặc biệt.",
    "detail": "Thượng Sơn Hạ Thủy là thế đảo nghịch công năng: sao quản tài bị đẩy ra sau lưng (nơi tĩnh/cao), sao quản sức khỏe bị đẩy ra trước cửa (nơi động/thấp). Cách hóa giải kinh điển là tận dụng địa hình đặc thù (sau có nước/đường, trước có núi/nhà cao) hoặc mở cửa đón khí tại cung Thành Môn hợp cách. Vận 9 lập Hạ Quái không có nhà nào phạm cách này (0/24 sơn).",
    "example": "Nhà Vận 8 hướng Đông Bắc (Cấn 45°) hoặc Tây Nam (Khôn 225°) phạm Thượng Sơn Hạ Thủy trong thời Vận 8. Nay sang Vận 9 thì đọc lại theo vị trí sao 9 và sao 1 trên Tinh Bàn.",
    "citation": {
      "classic": "Thẩm Thị Huyền Không Học.",
      "drive": "Tuyển tập số 26 · Bài 67, Bài 70, Bài 71 & Bài 94; Tuyển tập số 31 · Bài 89."
    },
    "related": [
      "vuong-son-vuong-huong",
      "thanh-mon-quyet",
      "son-tinh-huong-tinh"
    ]
  },
  "song-tinh-hoi-huong": {
    "term": "Song Tinh Hội Hướng & Hội Tọa",
    "han": "雙星會向 / 雙星會坐",
    "etymology": "Cả Sơn Tinh và Hướng Tinh đương vận cùng tụ tại một đầu",
    "category": "Huyền Không",
    "short": "Hai sao vượng cùng đổ về phía trước (Hội Hướng — vượng tài nếu có thủy rồi có án sơn) hoặc cùng tụ phía sau (Hội Tọa — vượng đinh).",
    "detail": "Song Tinh Hội Hướng trong Vận 9 xuất hiện ở nhiều hướng rất phổ biến: phía trước cần có Minh Đường/nước trước rồi mới tới nhà đối diện làm Án Sơn thì 'đinh tài lưỡng vượng'. Ngược lại Song Tinh Hội Tọa mạnh về sức khỏe và hậu phương, nhưng phía trước cần mượn cung phụ hoặc Thành Môn để thúc đẩy tài vận.",
    "example": "Nhà phố có mặt đường thoáng phía trước (Thủy) và dãy nhà đối diện vừa tầm (Sơn) rất hợp cách Song Tinh Hội Hướng.",
    "citation": {
      "classic": "Thẩm Thị Huyền Không Học.",
      "drive": "Tuyển tập số 31 · Bài 90 ('Song Tinh Hội Hợp Ở Đầu Hướng')."
    },
    "related": [
      "vuong-son-vuong-huong",
      "thuong-son-ha-thuy",
      "an-son"
    ]
  },
  "phan-ngam-phuc-ngam": {
    "term": "Phản Ngâm & Phục Ngâm",
    "han": "反吟 / 伏吟",
    "etymology": "Phản Ngâm (đối xung 180°, cộng thành 10) · Phục Ngâm (trùng lặp tại chỗ, đình trệ)",
    "category": "Huyền Không",
    "short": "Hai cách cục biến động mạnh của Tinh Bàn: Phản Ngâm chủ dao động bất ngờ, Phục Ngâm chủ bế tắc kéo dài.",
    "detail": "Phục Ngâm xảy ra khi Sơn Tinh hoặc Hướng Tinh bay về đúng cung nguyên đán Lạc Thư (ví dụ 1 ở Khảm, 9 ở Ly) khiến khí bị khóa cứng. Phản Ngâm xảy ra khi sao bay sang cung đối diện nguyên đán (ví dụ 9 ở Khảm, 1 ở Ly — tổng bằng 10) tạo xung động mạnh. Cần xem Loan Đầu cát hay hung để luận họa phúc chính xác.",
    "example": "Nhà có Tinh Bàn phạm Phản Ngâm nếu bên ngoài gặp thêm Lộ Xung hoặc ngã ba đâm cửa sẽ dễ biến động mạnh; cần chấn chỉnh Loan Đầu và giữ không gian ổn định.",
    "citation": {
      "classic": "Thẩm Thị Huyền Không Học.",
      "drive": "Tuyển tập số 24 · Bài 19; Tuyển tập số 26 · Bài 65 & Bài 72."
    },
    "related": [
      "huyen-khong-phi-tinh",
      "thuong-son-ha-thuy",
      "lac-thu"
    ]
  },
  "thanh-mon-quyet": {
    "term": "Thành Môn Quyết",
    "han": "城門訣",
    "etymology": "Cổng thành phụ dẫn vượng khí từ hai cung kề bên hướng chính",
    "category": "Huyền Không",
    "short": "Bí quyết mượn vượng khí tại một trong hai cung nằm sát hai bên cung Hướng của ngôi nhà (Chính Thành Môn và Phụ Thành Môn).",
    "detail": "Chính hay Phụ là theo vị trí: cung kề hợp số Hà Đồ với cung Hướng (1–6, 2–7, 3–8, 4–9) là Chính, cung kề kia là Phụ. Dùng được hay không là theo phi tinh: Vận Tinh ở cung đó phải nhập Trung Cung bay nghịch thì sao đương vận mới về đúng cung ấy, và ngoài thực địa phải có khoảng thoáng, nước hoặc cửa mở được. Thành Môn thường dùng để cứu các cách cục chưa trọn, và chỉ có lực trong đúng Vận đó.",
    "example": "Nhà hướng Nam (cung số 9): Đông Nam (4) là Chính Thành Môn vì 4–9 hợp Hà Đồ, Tây Nam (2) là Phụ. Cung nào đắc Thành Môn mà có cửa phụ hoặc ngã tư tụ thủy thì trợ thêm tài khí.",
    "citation": {
      "classic": "Thẩm Thị Huyền Không Học — Thành Môn Quyết.",
      "drive": "Tuyển tập số 26 · Bài 77 & Bài 88; Tuyển tập số 36 · Bài 8 (tr. 47, 49)."
    },
    "related": [
      "thuong-son-ha-thuy",
      "that-tinh-da-kiep",
      "huyen-khong-phi-tinh"
    ]
  },
  "that-tinh-da-kiep": {
    "term": "Thất Tinh Đả Kiếp",
    "han": "七星打劫",
    "etymology": "Phép 'đoạt khí tương lai' qua ba Hướng Tinh hợp bộ 1–4–7, 2–5–8 hoặc 3–6–9",
    "category": "Huyền Không",
    "short": "Cách cục đặc biệt trong Huyền Không giúp ngôi nhà thông khí xuyên ba Nguyên (Thượng–Trung–Hạ) để vượng lâu dài.",
    "detail": "Chỉ xét với cách Song Tinh Hội Hướng. Xem ba Hướng Tinh nằm tại Ly, Chấn, Càn hoặc tại Khảm, Tốn, Đoài: nếu hợp thành bộ 1–4–7, 2–5–8 hoặc 3–6–9 thì có Đả Kiếp. Nhà hướng về Ly, Chấn, Càn là Ly Cung Đả Kiếp (chân). Nhà hướng về Khảm, Tốn, Đoài là Khảm Cung Đả Kiếp (giả), sách coi là không có hiệu quả thật. Một số sách còn nêu loại không cần Song Tinh Hội Hướng; công cụ không tính loại này.",
    "example": "Nhà Vận 9 hướng Mão (90°) là Song Tinh Hội Hướng ở cung Chấn. Hướng Tinh tại Ly, Chấn, Càn là 3, 9, 6, hợp bộ 3–6–9, nên là Ly Cung Đả Kiếp (chân). Vẫn cần ba khu vực này thông thoáng với nhau thì mới dùng được.",
    "citation": {
      "classic": "Thiên Ngọc Kinh; Thẩm Thị Huyền Không Học.",
      "drive": "Tuyển tập số 19 · Bài 8, tr. 42 ('Phép Bắc Đẩu Đả Kiếp: Khi nào dùng được và khi nào tránh')."
    },
    "related": [
      "song-tinh-hoi-huong",
      "thanh-mon-quyet",
      "huyen-khong-phi-tinh"
    ]
  },
  "am-duong": {
    "term": "Âm Dương",
    "han": "陰陽",
    "etymology": "Hai mặt đối lập nhưng nương tựa và chuyển hóa lẫn nhau",
    "category": "Dịch Lý & Tiết Khí",
    "short": "Quy luật gốc của vũ trụ: sáng–tối, động–tĩnh, cao–thấp, cứng–mềm luôn cần cân bằng và điều hòa.",
    "detail": "Phong thủy không tôn sùng Dương tuyệt đối hay triệt tiêu Âm. Phòng khách cần Dương (sáng, mở, năng động), còn phòng ngủ cần thiên về Âm (dịu nhẹ, yên tĩnh) để hồi phục sức khỏe. 'Cô âm bất sinh, độc dương bất trưởng' — lệch về một cực đều sinh bất ổn.",
    "example": "Phòng ngủ lắp kính trong suốt quá lớn đón nắng gắt cả ngày là Dương quá thịnh, gây khó ngủ; ngược lại phòng khách đóng kín rèm tối om là Âm quá nặng.",
    "citation": {
      "classic": "Chu Dịch; Thanh Nang Kinh ('Thiên tôn địa ti, dương kỳ âm ngẫu').",
      "drive": "Tuyển tập số 9 · Bài 6 & Bài 17; Tuyển tập số 31 · Bài 4."
    },
    "related": [
      "ngu-hanh",
      "sinh-khi",
      "thien-nhan-hop-nhat",
      "am-duong-can-bang"
    ]
  },
  "ngu-hanh": {
    "term": "Ngũ Hành",
    "han": "五行",
    "etymology": "Năm trạng thái vận động của khí: Kim, Mộc, Thủy, Hỏa, Thổ",
    "category": "Dịch Lý & Tiết Khí",
    "short": "Hệ thống tương sinh (nuôi dưỡng) và tương khắc (kiểm soát) giữa 5 hành Kim – Mộc – Thủy – Hỏa – Thổ.",
    "detail": "Tương Sinh: Mộc sinh Hỏa → Hỏa sinh Thổ → Thổ sinh Kim → Kim sinh Thủy → Thủy sinh Mộc. Tương Khắc: Mộc khắc Thổ → Thổ khắc Thủy → Thủy khắc Hỏa → Hỏa khắc Kim → Kim khắc Mộc. Trong ứng dụng phong thủy, nguyên tắc 'Tham sinh vong khắc' (dùng hành trung gian thông quan) được ưu tiên hơn là đối kháng trực tiếp.",
    "example": "Khi bếp (Hỏa) quá gần chậu rửa (Thủy) gây Thủy Hỏa tương xung, thêm chất liệu gỗ hoặc cây thảo mộc (Mộc) ở giữa tạo cầu Thủy sinh Mộc, Mộc sinh Hỏa.",
    "citation": {
      "classic": "Thượng Thư – Hồng Phạm; Thanh Nang Kinh.",
      "drive": "Tuyển tập số 1 · Bài 43 (tr. 205–207); Tuyển tập số 5 · Bài 37; Tuyển tập số 9 · Bài 39."
    },
    "related": [
      "am-duong",
      "ha-do",
      "lac-thu",
      "ngu-hoang"
    ]
  },
  "ha-do": {
    "term": "Hà Đồ",
    "han": "河圖",
    "etymology": "Đồ hình số học cổ tương truyền xuất hiện trên sông Hoàng Hà — biểu thị Thể và Tương Sinh",
    "category": "Dịch Lý & Tiết Khí",
    "short": "Cấu trúc ghép đôi số Âm–Dương sinh thành Ngũ Hành: 1–6 Thủy (Bắc), 2–7 Hỏa (Nam), 3–8 Mộc (Đông), 4–9 Kim (Tây), 5–10 Thổ (Trung).",
    "detail": "Thanh Nang Kinh viết: 'Nhất lục cộng tông (一六共宗), nhị thất đồng đạo, tam bát vi bằng, tứ cửu vi hữu, ngũ thập đồng đồ'. Hà Đồ là gốc của Tiên Thiên Bát Quái và là cơ sở để luận các cặp sao đồng cung cát lợi trong Huyền Không (ví dụ 1–6 đồng cung lợi văn võ, 4–9 lợi thương mại).",
    "example": "Trong Tinh Bàn Huyền Không, cung nào có cặp số 1–6 hoặc 2–7 gặp nhau đúng vận thường tạo sức mạnh cộng hưởng theo nguyên lý Hà Đồ.",
    "citation": {
      "classic": "Chu Dịch – Hệ Từ; Thanh Nang Kinh (Hoàng Thạch Công).",
      "drive": "Tuyển tập số 31 · Bài 21; Tuyển tập số 24 · Bài 38."
    },
    "related": [
      "lac-thu",
      "tien-hau-thien-bat-quai",
      "ngu-hanh"
    ]
  },
  "lac-thu": {
    "term": "Lạc Thư (Cửu Cung)",
    "han": "洛書",
    "etymology": "Ma phương 3×3 tương truyền xuất hiện trên sông Lạc Thủy — biểu thị Dụng và Sự Vận Hành",
    "category": "Dịch Lý & Tiết Khí",
    "short": "Bảng số 9 cung có tổng mọi hàng ngang, cột dọc và đường chéo đều bằng 15 — khung chuẩn để phi Cửu Tinh.",
    "detail": "Khẩu quyết Lạc Thư: 'Đới cửu lý nhất, tả tam hữu thất, nhị tứ vi kiên, lục bát vi túc, ngũ cư trung ương' (Đội 9 đạp 1, trái 3 phải 7, vai 2–4, chân 6–8, số 5 ở giữa). Mọi Tinh Bàn Huyền Không đều vận hành theo đường bay Lượng Thiên Xích của Lạc Thư: 5→6→7→8→9→1→2→3→4.",
    "example": "Mặt bằng ngôi nhà được chia thành lưới 3×3 (Cửu Cung) dựa trên Lạc Thư để định vị chính xác từng sao rơi vào phòng nào.",
    "citation": {
      "classic": "Chu Dịch; Thẩm Thị Huyền Không Học.",
      "drive": "Tuyển tập số 24 · Bài 38; Tuyển tập số 26 · Bài 45."
    },
    "related": [
      "ha-do",
      "cuu-tinh",
      "huyen-khong-phi-tinh"
    ]
  },
  "tien-hau-thien-bat-quai": {
    "term": "Tiên Thiên & Hậu Thiên Bát Quái",
    "han": "先天 / 後天八卦",
    "etymology": "Tiên Thiên (Phục Hy — Thể vũ trụ) · Hậu Thiên (Văn Vương — Dụng phương vị & mùa)",
    "category": "Dịch Lý & Tiết Khí",
    "short": "Tiên Thiên định cặp đối lập Âm Dương (Càn Nam – Khôn Bắc); Hậu Thiên định 8 phương thực địa (Ly Nam – Khảm Bắc) dùng trong Phong Thủy.",
    "detail": "Mọi La Kinh, Bát Trạch và Huyền Không đều dùng phương vị Hậu Thiên Bát Quái (Bắc Khảm, Nam Ly, Đông Chấn, Tây Đoài, Đông Bắc Cấn, Tây Nam Khôn, Đông Nam Tốn, Tây Bắc Càn) làm nền thực địa, đồng thời đối chiếu Tiên Thiên để luận các phép nâng cao như Thành Môn và Đại Quái.",
    "example": "Khi nhìn sơ đồ phong thủy cổ, phía Nam luôn nằm ở TRÊN và phía Bắc nằm ở DƯỚI (ngược với bản đồ phương Tây hiện đại) — cần lưu ý để không đọc ngược hướng nhà.",
    "citation": {
      "classic": "Chu Dịch – Thuyết Quái Truyện; Thanh Nang Kinh.",
      "drive": "Tuyển tập số 5 · Bài 36; Tuyển tập số 26 · Bài 73; Tuyển tập số 12 · Bài 31."
    },
    "related": [
      "ha-do",
      "lac-thu",
      "bat-trach",
      "la-kinh"
    ]
  },
  "thien-nhan-hop-nhat": {
    "term": "Thiên Nhân Hợp Nhất",
    "han": "天人合一",
    "etymology": "Con người và tự nhiên là một chỉnh thể tương thông",
    "category": "Dịch Lý & Tiết Khí",
    "short": "Triết lý cốt lõi của Phong Thủy: thiết kế không gian sống thuận theo khí hậu, ánh sáng, gió nước và nhịp sinh học tự nhiên.",
    "detail": "Phong thủy chân chính không phải phép màu mê tín mà là nghệ thuật tổ chức không gian để con người hòa hợp với môi trường. Khi nhà ở đủ sáng, thoáng khí, yên tĩnh và hợp công năng, sức khỏe và tâm lý gia chủ tự nhiên ổn định và sáng suốt.",
    "example": "Trồng cây xanh bản địa lọc không khí, thiết kế giếng trời lấy sáng tự nhiên và thông gió chéo là biểu hiện hiện đại của Thiên Nhân Hợp Nhất.",
    "citation": {
      "classic": "Hoàng Đế Trạch Kinh; Thanh Nang Kinh.",
      "drive": "Tuyển tập số 31 · Bài 19 & Bài 25; Tuyển tập số 12 · Bài 29 & Bài 32."
    },
    "related": [
      "phong-thuy",
      "am-duong",
      "sinh-khi"
    ]
  },
  "lap-xuan": {
    "term": "Tiết Lập Xuân & 24 Tiết Khí",
    "han": "立春 / 二十四節氣",
    "etymology": "Mốc thiên văn mặt trời đạt kinh độ 315° (khoảng 3–5/2 dương lịch)",
    "category": "Dịch Lý & Tiết Khí",
    "short": "Mốc đổi năm và đổi tháng chính thức trong Phong Thủy, Bát Tự và Huyền Không — KHÔNG dùng mùng 1 Tết Âm lịch.",
    "detail": "Lịch 24 Tiết Khí chia vòng quay Trái Đất quanh Mặt Trời thành 12 Tiết (đánh dấu đầu tháng phong thủy: Lập Xuân, Kinh Trập, Thanh Minh...) và 12 Khí. Vì vậy, người sinh sau mùng 1 Tết nhưng trước giờ Lập Xuân vẫn tính Quái Mệnh theo năm cũ; tương tự Lưu Niên Phi Tinh và Vận 9 đều chuyển giao vào đúng tiết Lập Xuân.",
    "example": "Vận 9 chính thức bắt đầu từ ngày 04/02/2024 (Lập Xuân năm Giáp Thìn), không phải mùng 1 Tết (10/02/2024).",
    "citation": {
      "classic": "Hiệp Kỷ Biện Phương Thư (đời Thanh); Thẩm Thị Huyền Không Học.",
      "drive": "Tuyển tập số 19 · Bài 86; Tuyển tập số 26 · Bài 20; Tuyển tập số 36 · Bài 49."
    },
    "related": [
      "quai-menh",
      "van-9",
      "thai-tue",
      "hai-muoi-bon-tiet-khi"
    ]
  },
  "la-kinh": {
    "term": "La Kinh (La Bàn Phong Thủy)",
    "han": "羅經 / 羅盤",
    "etymology": "La (bao trùm vạn tượng) · Kinh (kinh độ, phép tắc chuẩn mực)",
    "category": "Dịch Lý & Tiết Khí",
    "short": "Công cụ đo độ hướng từ trường chuẩn xác, tích hợp các tầng Tiên/Hậu Thiên Bát Quái, 24 Sơn, Phân Kim và 64 Quẻ.",
    "detail": "Gồm hai dòng lớn là La Kinh Tam Hợp và La Kinh Tam Nguyên (Huyền Không), hoặc La Kinh Tổng Hợp. Khi đo hướng nhà, phải đứng cách xa cửa sắt, cột bê tông cốt thép, xe máy và thiết bị điện tối thiểu 2 m, tốt nhất 3 m (lùi thêm 1 m mà số độ không đổi là đạt), đo lặp lại 3 lần để loại trừ nhiễu từ.",
    "example": "Có thể dùng la bàn trên iPhone để khảo sát sơ bộ, nhưng khi lập Tinh Bàn Huyền Không sát ranh giới sơn (Kiêm Hướng), nên kiểm chứng lại bằng La Kinh chuyên dụng và bản đồ vệ tinh.",
    "citation": {
      "classic": "La Kinh Thấu Giải; Thẩm Thị Huyền Không Học.",
      "drive": "Tuyển tập số 5 · Bài 18; Tuyển tập số 9 · Bài 61."
    },
    "related": [
      "hai-muoi-bon-son",
      "phan-kim",
      "ly-khi"
    ]
  },
  "thuoc-lo-ban": {
    "term": "Thước Lỗ Ban (52.2 / 42.9 / 38.8 cm)",
    "han": "魯班尺",
    "etymology": "Thước đo kích thước cát hung mang tên tổ sư nghề mộc Lỗ Ban",
    "category": "Dịch Lý & Tiết Khí",
    "short": "Ba loại thước đo riêng biệt: 52.2 cm đo Thông thủy (lọt lòng cửa), 42.9 cm đo Phủ bì Dương trạch (bếp, bệ, tủ), 38.8 cm đo Âm phần & Bàn thờ.",
    "detail": "Sai lầm hay gặp nhất ngoài thực tế là dùng nhầm thước 42.9 cm để đo kích thước lọt lòng cửa chính, hoặc đo luôn cả khung bao thay vì đo khoảng thông thủy (khoảng trống không khí đi qua). Mỗi thước có chu kỳ cung tốt/xấu riêng nên bắt buộc chọn đúng loại thước theo hạng mục.",
    "example": "Cửa chính căn hộ thường chọn kích thước thông thủy (lọt lòng) đẹp trên thước 52.2 cm như rộng 810 mm (cung Nhân Lộc) × cao 2120–2150 mm.",
    "citation": {
      "classic": "Ba thước theo quy ước đang dùng ở Việt Nam (38.8 cm là Đinh Lan xích).",
      "drive": "Tuyển tập số 9 · Bài 35 (tr. 166–168) & Bài 44 (tr. 210–214); Tuyển tập số 36 · Bài 47 & Bài 66."
    },
    "related": [
      "thong-thuy-phu-bi",
      "mon-vi",
      "tai-vi"
    ]
  },
  "thong-thuy-phu-bi": {
    "term": "Thông Thủy & Phủ Bì",
    "han": "Thuật ngữ xây dựng Việt Nam (Thông thủy / Phủ bì)",
    "etymology": "Thông Thủy (khoảng trống lọt lòng) · Phủ Bì (kích thước phủ ngoài vật thể)",
    "category": "Dịch Lý & Tiết Khí",
    "short": "Hai quy cách đo bắt buộc khi dùng Thước Lỗ Ban: cửa và cửa sổ đo Thông Thủy; bàn thờ, tủ, bệ bếp, giường đo Phủ Bì.",
    "detail": "Thông thủy là phần không gian trống để gió, ánh sáng và người đi qua (không tính khuôn cửa gỗ/nhôm). Phủ bì là kích thước dài × rộng × cao tính từ mép ngoài cùng của đồ nội thất hay khối xây.",
    "example": "Khi đặt thợ làm cửa gỗ, phải ghi rõ trong hợp đồng kích thước 'thông thủy lọt lòng 810 × 2140 mm' để tránh thợ cắt nhầm thành kích thước phủ bì khung bao.",
    "citation": {
      "classic": "Quy ước đo kích thước xây dựng tại Việt Nam.",
      "drive": "Tuyển tập số 9 · Bài 35 (tr. 166–168)."
    },
    "related": [
      "thuoc-lo-ban",
      "mon-vi"
    ]
  },
  "tai-vi": {
    "term": "Tài Vị (Minh Tài Vị)",
    "han": "財位 / 明財位",
    "etymology": "Vị trí tụ tài khí trong phòng khách",
    "category": "Dịch Lý & Tiết Khí",
    "short": "Góc chéo 45° tính từ cửa chính đi vào phòng khách (Minh Tài Vị) — nơi khí dừng lại êm ái và dễ tích tụ nhất.",
    "detail": "Khác với Ám Tài Vị (tính theo Hướng Tinh đương vận của Huyền Không), Minh Tài Vị xác định trực quan theo hình học cửa chính. Tài Vị cần sáng sủa, sạch gọn, phía sau là tường đặc vững chắc; kỵ bị cửa sổ mở sát làm thoát khí, kỵ đặt máy lạnh thổi thẳng, loa ồn hoặc đồ đạc bừa bộn.",
    "example": "Tại Minh Tài Vị có thể đặt cây xanh lá tròn mọng nước (như kim tiền, trầu bà) hoặc đèn ánh sáng ấm; tránh đặt bể cá lớn ngay sau lưng sofa.",
    "citation": {
      "classic": "Dương Trạch ứng dụng hiện đại.",
      "drive": "Tuyển tập số 22 · Bài 33 & Bài 34 (tr. 176–186); Tuyển tập số 19 · Bài 42."
    },
    "related": [
      "minh-duong",
      "mon-vi",
      "son-tinh-huong-tinh"
    ]
  },
  "dong-tho-nhap-trach": {
    "term": "Động Thổ & Nhập Trạch",
    "han": "動土 / 入宅",
    "etymology": "Hai mốc thời gian khởi tạo và kích hoạt trường khí ngôi nhà",
    "category": "Dịch Lý & Tiết Khí",
    "short": "Động thổ là lễ/mốc chạm vào đất khởi công; Nhập trạch là thời điểm gia đình chính thức dọn vào ở và định Vận cho Tinh Bàn.",
    "detail": "Trong Huyền Không học, Vận của ngôi nhà được xác định theo thời điểm xây xong và chính thức <strong>Nhập Trạch</strong> (có người vào ở, nổi lửa nấu ăn). Khi chọn ngày động thổ hoặc sửa chữa, nguyên tắc tối thượng là tránh khởi công đúng phương vị đang phạm Thái Tuế, Tuế Phá, Tam Sát và Ngũ Hoàng của năm/tháng đó.",
    "example": "Nhà xây xong phần thô năm 2023 nhưng hoàn thiện và chính thức dọn vào ở từ tháng 3/2024 (sau Lập Xuân 2024) sẽ được tính là nhà Vận 9.",
    "citation": {
      "classic": "Hiệp Kỷ Biện Phương Thư; Thẩm Thị Huyền Không Học.",
      "drive": "Tuyển tập số 19 · Bài 43 & Bài 44; Tuyển tập số 26 · Bài 37 & Bài 44."
    },
    "related": [
      "lap-xuan",
      "thai-tue",
      "tam-sat",
      "van-9"
    ]
  },
  "bat-dai-hoang-tuyen": {
    "term": "Bát Đại Hoàng Tuyền",
    "han": "八大黃泉",
    "etymology": "Tám tuyến thủy khẩu đại kỵ trong Tam Hợp / Địa Lý cổ",
    "category": "Dịch Lý & Tiết Khí",
    "short": "Tám cặp tương quan giữa hướng nhà và hướng thoát nước bị coi là phạm sát lộ, gây hao tài và bất lợi sức khỏe.",
    "detail": "Khẩu quyết cổ: 'Canh Đinh Khôn thượng thị Hoàng Tuyền, Ất Bính tu phòng Tốn thủy tiên, Giáp Quý hướng trung ưu kiến Cấn, Tân Nhâm thủy lộ phạ đương Càn'. Nguyên tắc này chủ yếu áp dụng cho dòng nước thoát lớn (sông, kênh, cống chính) ở biệt thự đất rộng hoặc âm trạch.",
    "example": "Khi thiết kế sân vườn biệt thự có hồ nước hoặc hướng thoát nước mưa chính, tránh xả dòng nước lớn rơi vào phương Hoàng Tuyền tương ứng với hướng nhà.",
    "citation": {
      "classic": "Địa Lý Ngũ Quyết; Dương Công thủy pháp.",
      "drive": "Tuyển tập số 1 · Bài 25 & Bài 47 (tr. 229); Tuyển tập số 9 · Bài 64."
    },
    "related": [
      "thuy-khau",
      "hai-muoi-bon-son"
    ]
  },
  "thien-tram-sat": {
    "term": "Thiên Trảm Sát",
    "han": "天斬煞",
    "etymology": "Khe hẹp giữa hai tòa nhà cao tầng nhìn thẳng vào mặt tiền như lưỡi dao bổ xuống",
    "category": "Sát Khí & Hóa Giải",
    "short": "Hiện tượng gió bị ép qua khe hẹp giữa hai cao ốc đối diện (hiệu ứng Venturi: tốc độ gió tăng mạnh, áp suất giảm), tạo luồng gió giật đánh thẳng vào nhà.",
    "detail": "Theo hiệu ứng Venturi trong vật lý khí động học, gió đi qua khe hẹp giữa hai tòa nhà cao sẽ tăng tốc đột ngột, tạo tiếng rít và dòng khí xoáy lạnh đánh thẳng vào cửa hoặc ban công đối diện. Càng hẹp và càng gần thì sát lực càng mạnh.",
    "example": "Hóa giải ưu tiên giải pháp kiến trúc: lùi cửa, lắp kính cách âm dày, trồng hàng cây tán dày hoặc dùng lam chắn gió ở ban công thay vì chỉ treo gương nhỏ.",
    "citation": {
      "classic": "Dương Trạch Hình Sát hiện đại (quy đổi từ Loan Đầu cổ).",
      "drive": "Tuyển tập số 19 · Bài 19 ('Thiên Trảm Sát: Luận Giải Và Ảnh Hưởng')."
    },
    "related": [
      "lo-xung-sat",
      "phan-cung-sat",
      "loan-dau"
    ]
  },
  "lo-xung-sat": {
    "term": "Lộ Xung Sát (Thương Sát)",
    "han": "路沖煞 / 槍煞",
    "etymology": "Con đường thẳng tắp đâm trực diện vào cửa chính ngôi nhà (nhà ngã ba chữ T)",
    "category": "Sát Khí & Hóa Giải",
    "short": "Ngôi nhà nằm ngay cuối con đường thẳng đâm tới, chịu trực tiếp luồng xe cộ, đèn pha, tiếng ồn và luồng gió thẳng.",
    "detail": "Độ dài con đường càng thẳng, lưu lượng xe càng lớn thì xung khí càng mạnh. Tuy nhiên nếu là đường cụt ngắn yên tĩnh hoặc có khoảng sân đệm rộng, hàng cây/bình phong chắn tốt thì sát lực giảm đi rất nhiều; một số cửa hàng kinh doanh đặc thù còn tận dụng vị trí dễ thấy này nếu kết hợp được Lý Khí vượng.",
    "example": "Nhà ngã ba nên xây tường rào lùi vào tạo khoảng sân đệm, trồng cây xanh tán rậm hoặc đặt hòn non bộ/bình phong che trực diện cửa chính.",
    "citation": {
      "classic": "Dương Trạch Thập Thư — Ngoại Lục Sự.",
      "drive": "Tuyển tập số 1 · Bài 37; Tuyển tập số 19 · Bài 23."
    },
    "related": [
      "thien-tram-sat",
      "phan-cung-sat",
      "ngoai-luc-su"
    ]
  },
  "phan-cung-sat": {
    "term": "Phản Cung Sát (Liêm Đao Sát)",
    "han": "反弓煞 / 鐮刀煞",
    "etymology": "Đường cong hoặc cầu vượt có phần lưng uốn cong chĩa ngược vào nhà như cánh cung hay lưỡi liềm",
    "category": "Sát Khí & Hóa Giải",
    "short": "Thế đường hoặc sông cong ngược ra ngoài làm ly tâm dòng khí và chiếu thẳng đèn xe, tiếng ồn vào mặt tiền.",
    "detail": "Trái ngược hoàn toàn với Kim Thành Hoàn Bão (ôm vào). Ở lưng ngoài khúc cua, xe cộ đi qua tạo lực ly tâm, tiếng ồn lớn và nguy cơ mất an toàn giao thông cao, khiến trường khí trước cửa luôn bị cắt ngang và tán mất.",
    "example": "Cần thiết kế tường rào đặc kiên cố, lùi sâu cửa chính, lắp cửa kính hộp có gioăng kín để giảm tiếng ồn và trồng dải cây xanh che tầm nhìn, chắn bụi và đèn xe ở mặt tiền tiếp giáp khúc cua.",
    "citation": {
      "classic": "Dương Công thủy pháp & Loan Đầu đô thị.",
      "drive": "Tuyển tập số 31 · Bài 67 ('Cát Cước Sát và Liêm Đao Sát')."
    },
    "related": [
      "kim-thanh-hoan-bao",
      "lo-xung-sat",
      "cat-cuoc-sat"
    ]
  },
  "cat-cuoc-sat": {
    "term": "Cát Cước Sát",
    "han": "割腳煞",
    "etymology": "Cát (cắt) · Cước (chân) — dòng nước hoặc đường cao tốc áp quá sát nền nhà",
    "category": "Sát Khí & Hóa Giải",
    "short": "Hiện tượng mặt đường lớn, đường sắt hoặc dòng nước chảy xiết áp sát chân móng mà không có vỉa hè hay sân đệm.",
    "detail": "Không có khoảng đệm Minh Đường khiến chân khí bị bào mòn liên tục, nền móng chịu rung chấn và ẩm ướt, gia chủ khó tích tụ tài sản lâu dài.",
    "example": "Tránh mua nhà có mặt tiền xây sát mép đường lớn xe tải chạy liên tục; nếu đã ở, nên nâng cốt nền và lùi không gian sinh hoạt chính sâu vào trong.",
    "citation": {
      "classic": "Dương Công thủy pháp.",
      "drive": "Tuyển tập số 31 · Bài 67; Tuyển tập số 26 · Bài 41."
    },
    "related": [
      "phan-cung-sat",
      "minh-duong",
      "lo-xung-sat"
    ]
  },
  "xuyen-tam-sat": {
    "term": "Xuyên Tâm Sát",
    "han": "穿心煞",
    "etymology": "Xuyên (đâm thẳng qua) · Tâm (trung tâm ngôi nhà)",
    "category": "Sát Khí & Hóa Giải",
    "short": "Thế có dầm xà, hành lang hoặc đường hầm đâm xuyên qua tâm nhà (trường hợp cửa trước thông thẳng cửa sau gọi chuẩn là Xuyên Đường Sát; nhiều sách gọi tương đương là Xuyên Tâm Sát).",
    "detail": "Dầm lớn hoặc hành lang dài chạy qua đúng tâm nhà sẽ cắt mặt bằng làm hai nửa: chỗ ngồi, chỗ nằm dưới dầm thấy nặng đầu, còn hành lang kéo gió và tiếng ồn chạy suốt nhà. Dưới nền có hầm chui hoặc đường ống lớn chạy ngang tâm nhà cũng được xếp vào thế này. Riêng cửa trước nhìn thẳng cửa sau là Xuyên Đường Sát, xem mục đó.",
    "example": "Nhà có dầm chính chạy giữa phòng khách ra tận bếp: đóng trần phẳng che dầm, dời sofa và bàn ăn khỏi mặt dưới dầm. Hành lang xuyên giữa nhà thì đặt kệ thấp hoặc cửa ngăn ở giữa đường để chặn bớt gió và tiếng ồn.",
    "citation": {
      "classic": "Dương Trạch Tam Yếu; Táng Thư (Tàng Phong Tụ Khí).",
      "drive": "Tuyển tập số 12 · Bài 94; Tuyển tập số 22 · Bài 2."
    },
    "related": [
      "tang-phong-tu-khi",
      "mon-vi",
      "xa-ngang-ap-dinh",
      "xuyen-duong-sat"
    ]
  },
  "xa-ngang-ap-dinh": {
    "term": "Xà Ngang Áp Đỉnh",
    "han": "橫樑壓頂",
    "etymology": "Dầm bê tông trần chạy ngang ngay phía trên đầu người ngồi hoặc nằm",
    "category": "Sát Khí & Hóa Giải",
    "short": "Dầm trần lộ thiên đè trực tiếp lên giường ngủ, ghế sofa, bàn làm việc hoặc bếp nấu, tạo cảm giác đè nén tâm lý và khí trường.",
    "detail": "Cấu kiện dầm chịu lực phía trên tạo áp lực thị giác liên tục và làm dòng không khí luân chuyển bị ép xuống, lâu ngày dễ gây đau đầu, ngủ không sâu giấc và căng thẳng.",
    "example": "Cách xử lý triệt để nhất là dịch chuyển giường/sofa ra khỏi vùng dầm, hoặc làm trần thạch cao phẳng che giấu dầm (nếu chiều cao trần đủ thoáng).",
    "citation": {
      "classic": "Dương Trạch nội thất học.",
      "drive": "Tuyển tập số 22 · Bài 36 ('Hóa giải xà trụ phòng khách')."
    },
    "related": [
      "chu-phong",
      "xuyen-tam-sat",
      "ap-dinh-sat"
    ]
  },
  "hoa-thieu-thien-mon": {
    "term": "Hỏa Thiêu Thiên Môn",
    "han": "火燒天門",
    "etymology": "Lửa đốt cổng trời — đặt bếp lửa tại cung Tây Bắc (Càn)",
    "category": "Sát Khí & Hóa Giải",
    "short": "Đại kỵ đặt bếp nấu (hành Hỏa) tại phương Tây Bắc (cung Càn hành Kim, đại diện cho người cha/trụ cột và vùng đầu).",
    "detail": "Cung Càn ở Tây Bắc thuộc Kim, là 'Thiên Môn' chủ về người đàn ông trụ cột, sự nghiệp và sức khỏe thần kinh/hô hấp. Đặt bếp lửa mạnh tại đây tạo thế Hỏa khắc Kim trực diện; đặc biệt nặng hơn nếu Tinh Bàn tại đó có sao Lục Bạch (6) gặp Cửu Tử (9).",
    "example": "Nếu căn hộ thiết kế sẵn khu bếp ở góc Tây Bắc không dời được, nên chuyển sang dùng bếp từ (giảm minh hỏa), tăng yếu tố Thổ (đá màu vàng kem, gốm sứ) để Hỏa sinh Thổ, Thổ sinh Kim.",
    "citation": {
      "classic": "Dương Trạch Tam Yếu; Thẩm Thị Huyền Không Học.",
      "drive": "Tuyển tập số 21 · Bài 74 & tr. 177–179; Tuyển tập số 24 · Bài 16."
    },
    "related": [
      "tao-vi",
      "luc-bach",
      "ngu-hanh"
    ]
  },
  "dau-nguu-sat": {
    "term": "Đấu Ngưu Sát",
    "han": "鬥牛煞",
    "etymology": "Kẻ hiếu đấu gặp trâu (sao 3 là hảo đấu, sao 2 là Ngưu) — tổ hợp sao Nhị Hắc (2 Thổ) gặp Tam Bích (3 Mộc)",
    "category": "Sát Khí & Hóa Giải",
    "short": "Tổ hợp sao 2–3 trong Huyền Không Phi Tinh (Mộc khắc Thổ), chủ về tranh cãi gay gắt, bất hòa gia đạo và kiện tụng.",
    "detail": "Tam Bích (Mộc) khắc Nhị Hắc (Thổ) nhưng bản thân cả hai sao đều mang sát tính khi thất vận, tạo ra xung đột dai dẳng. Phép hóa giải theo Ngũ Hành là dùng hành Hỏa (ánh sáng đèn ấm, sắc đỏ/cam vừa phải) để thông quan: Mộc sinh Hỏa, Hỏa sinh Thổ.",
    "example": "Khi cung có tổ hợp 2–3 rơi vào phòng khách hoặc cửa chính, giữ không gian hòa nhã, thêm đèn ánh sáng vàng ấm và tránh đặt cây lớn kèm đồ gốm nặng cạnh nhau.",
    "citation": {
      "classic": "Thẩm Thị Huyền Không Học — Phi Tinh phú.",
      "drive": "Tuyển tập số 26 · Bài 3 ('Đấu Ngưu Sát: Nguyên Nhân Gây Kiện Tụng Và Cách Hóa Giải')."
    },
    "related": [
      "tam-bich-tu-luc",
      "nhi-hac",
      "ngu-hanh"
    ]
  },
  "thai-tue": {
    "term": "Thái Tuế & Tuế Phá",
    "han": "太歲 / 歲破",
    "etymology": "Phương vị ứng với Địa Chi của năm hiện hành (Thái Tuế) và phương đối xung 180° (Tuế Phá)",
    "category": "Sát Khí & Hóa Giải",
    "short": "Hai phương vị tối kỵ động thổ, đào xới, khoan cắt mạnh trong năm đó ('Thái Tuế khả tọa bất khả hướng').",
    "detail": "Mỗi năm Thái Tuế ngự tại một trong 12 sơn Địa Chi (ví dụ năm Bính Ngọ 2026 Thái Tuế ở Chính Nam – Ngọ, Tuế Phá ở Chính Bắc – Tý; năm Đinh Mùi 2027 Thái Tuế ở Tây Nam – Mùi, Tuế Phá ở Đông Bắc – Sửu). Khu vực Thái Tuế và Tuế Phá chỉ cần giữ yên tĩnh, sạch sẽ, không động thổ là bình an.",
    "example": "Trong năm 2026 (Bính Ngọ), cần tránh đục phá, sửa chữa lớn tại góc Chính Nam (Ngọ) và Chính Bắc (Tý) của ngôi nhà.",
    "citation": {
      "classic": "Hiệp Kỷ Biện Phương Thư.",
      "drive": "Tuyển tập số 19 · Bài 61; Tuyển tập số 26 · Bài 75 & Bài 94."
    },
    "related": [
      "tam-sat",
      "ngu-hoang",
      "dong-tho-nhap-trach"
    ]
  },
  "tam-sat": {
    "term": "Tam Sát",
    "han": "三煞",
    "etymology": "Ba sát khí Kiếp Sát – Tai Sát – Tuế Sát tụ tại một phương 90° theo Tam Hợp năm",
    "category": "Sát Khí & Hóa Giải",
    "short": "Phương vị kỵ động thổ và kỵ ngồi quay lưng về phía đó trong năm ('Tam Sát khả hướng bất khả tọa').",
    "detail": "Quy luật Tam Hợp: Năm Dần–Ngọ–Tuất (như 2026 Bính Ngọ) Tam Sát ở phương Bắc; năm Hợi–Mão–Mùi (2027) Tam Sát ở phương Tây; năm Thân–Tý–Thìn Tam Sát ở phương Nam; năm Tỵ–Dậu–Sửu Tam Sát ở phương Đông. Tránh đào móng, đập tường tại phương Tam Sát trong năm đó.",
    "example": "Năm 2026 (Bính Ngọ), phương Bắc vừa gặp Tuế Phá vừa gặp Tam Sát nên tuyệt đối giữ yên tĩnh, không khởi công sửa chữa từ phía Bắc ngôi nhà.",
    "citation": {
      "classic": "Hiệp Kỷ Biện Phương Thư; Thẩm Thị Huyền Không Học.",
      "drive": "Tuyển tập số 5 · Bài 45 & Bài 91; Tuyển tập số 19 · Bài 22."
    },
    "related": [
      "thai-tue",
      "ngu-hoang",
      "dong-tho-nhap-trach"
    ]
  },
  "khuyet-goc": {
    "term": "Khuyết Góc (Khuyết Cung)",
    "han": "缺角",
    "etymology": "Mặt bằng ngôi nhà bị lõm hoặc thiếu hụt một phương vị Bát Quái lớn hơn 1/3 cạnh",
    "category": "Sát Khí & Hóa Giải",
    "short": "Nhà hình chữ L, tam giác hoặc khuyết sâu một góc khiến trường khí của phương vị tương ứng bị suy yếu.",
    "detail": "Mỗi phương vị ứng với một thành viên và bộ phận cơ thể (ví dụ Tây Bắc ứng người cha, Tây Nam ứng người mẹ, Đông ứng con trai trưởng). Nếu góc bị khuyết lớn, nhà mất tính vuông vức cân đối; cần ưu tiên thiết kế công năng bù sáng, giữ sạch và cân bằng Ngũ Hành cho cung bị thiếu.",
    "example": "Căn hộ hình chữ L bị khuyết góc Tây Nam có thể bố trí ánh sáng ấm, vật liệu gốm đá hành Thổ ở phần tường tiếp giáp để giảm cảm giác hụt khí.",
    "citation": {
      "classic": "Dương Trạch Thập Thư.",
      "drive": "Tuyển tập số 12 · Bài 95 ('Ảnh hưởng của ngôi nhà có quá nhiều góc khuyết'); Tuyển tập số 26 · Bài 41."
    },
    "related": [
      "duong-trach",
      "tien-hau-thien-bat-quai"
    ]
  },
  "quang-sat-thanh-sat": {
    "term": "Quang Sát & Thanh Sát",
    "han": "光煞 / 聲煞",
    "etymology": "Sát khí từ ánh sáng chói phản xạ (Quang) và tiếng ồn kéo dài (Thanh)",
    "category": "Sát Khí & Hóa Giải",
    "short": "Tác hại trực tiếp lên thần kinh và giấc ngủ do kính tòa nhà đối diện hắt nắng gắt, biển quảng cáo nhấp nháy hoặc tiếng ồn giao thông.",
    "detail": "Đây là hai dạng sát khí cực phổ biến ở đô thị hiện đại, ảnh hưởng trực tiếp tới sức khỏe tim mạch, giấc ngủ và sự bình tĩnh của người ở. Mọi phép tính Lý Khí đều khó phát huy nếu gia chủ hằng đêm bị đèn rọi và tiếng ồn tra tấn.",
    "example": "Sử dụng rèm 2 lớp cản sáng, phim dán kính chống chói và cửa kính hộp cách âm 2 lớp là biện pháp hóa giải thực tế và hiệu quả nhất.",
    "citation": {
      "classic": "Quy đổi từ nguyên lý Tĩnh – Động trong Dương Trạch.",
      "drive": "Tuyển tập số 22 · Bài 54 ('Phong thủy âm thanh'); Tuyển tập số 12 · Bài 98; Tuyển tập số 36 · Bài 70."
    },
    "related": [
      "thien-tram-sat",
      "lo-xung-sat",
      "am-duong",
      "phan-quang-sat"
    ]
  },
  "guong-chieu-sat": {
    "term": "Gương Chiếu Sát",
    "han": "鏡沖煞",
    "etymology": "Sự phản xạ hỗn loạn của gương lớn đặt sai vị trí trong nội thất",
    "category": "Sát Khí & Hóa Giải",
    "short": "Gương soi đặt đối diện thẳng cửa chính (đẩy khí ra), chiếu thẳng giường ngủ (gây giật mình, bất an) hoặc chiếu thẳng bếp (nhân đôi hỏa khí).",
    "detail": "Gương có tác dụng nhân đôi hình ảnh và dẫn sáng mở rộng không gian hẹp, nhưng nếu đặt sai chỗ sẽ gây rối loạn thị giác và tâm lý. Đặc biệt trong phòng ngủ, tỉnh dậy nửa đêm thấy bóng mình trong gương dễ gây giật mình và ngủ chập chờn.",
    "example": "Đặt gương bên trong cánh tủ quần áo hoặc xoay gương bàn trang điểm song song với cạnh giường thay vì chiếu thẳng vào người nằm.",
    "citation": {
      "classic": "Tổng hợp hiện đại.",
      "drive": "Tuyển tập số 26 · Bài 26; Tuyển tập số 36 · Bài 63, Bài 89 & Bài 95."
    },
    "related": [
      "chu-phong",
      "tao-vi",
      "mon-vi"
    ]
  },
  "thuy-hoa-tuong-xung": {
    "term": "Thủy Hỏa Tương Xung",
    "han": "水火相沖",
    "etymology": "Sự đối đầu trực tiếp giữa yếu tố Nước (Thủy) và Lửa (Hỏa) trong nhà",
    "category": "Sát Khí & Hóa Giải",
    "short": "Bếp nấu (Hỏa) đặt quá sát hoặc đối diện trực tiếp chậu rửa, máy giặt, tủ lạnh hay cửa nhà vệ sinh (Thủy).",
    "detail": "Thủy khắc Hỏa gây bất ổn về tiêu hóa, sức khỏe và dễ phát sinh tranh cãi trong gia đình. Ngoài ra về công năng, nước bắn từ chậu rửa sang bếp gas/bếp từ cũng gây mất an toàn vệ sinh và điện.",
    "example": "Giữ khoảng cách tối thiểu 60 cm giữa bếp nấu và chậu rửa (bố trí khu sơ chế ở giữa), đóng cửa nhà vệ sinh hoặc thêm vách ngăn khi không thể đổi vị trí.",
    "citation": {
      "classic": "Dương Trạch Tam Yếu; Ngũ Hành sinh khắc.",
      "drive": "Tuyển tập số 9 · Bài 3; Tuyển tập số 21 · Bài 74; Tuyển tập số 12 · Bài 77."
    },
    "related": [
      "tao-vi",
      "ngu-hanh",
      "hoa-thieu-thien-mon"
    ]
  },
  "trung-cung": {
    "term": "Trung Cung (Thái Cực Điểm)",
    "han": "中宮 / 太極點",
    "etymology": "Tâm hình học của ngôi nhà — tương ứng cung số 5 trong Lạc Thư",
    "category": "Nền tảng",
    "short": "Trái tim của ngôi nhà, thuộc hành Thổ, cần sáng sạch, thoáng đãng và yên ổn — đại kỵ đặt nhà vệ sinh hay bếp ngay chính giữa.",
    "detail": "Trung Cung là điểm giao thoa và phân phối khí ra toàn bộ 8 phương xung quanh. Nếu đặt nhà vệ sinh ngay trung tâm nhà (Thổ bị uế thủy ô nhiễm) hoặc đặt cầu thang xoắn/bếp đun nóng giữa nhà sẽ làm rối loạn toàn bộ khí trường gia trạch.",
    "example": "Khi chia lưới Cửu Cung trên bản vẽ mặt bằng, xác định ô chính giữa (Trung Cung) để ưu tiên làm khoảng sảnh thoáng, bàn ăn hoặc không gian sinh hoạt chung sạch sẽ.",
    "citation": {
      "classic": "Hoàng Đế Trạch Kinh; Dương Trạch Thập Thư.",
      "drive": "Tuyển tập số 31 · Bài 61 ('Chính giữa trong la bàn và bố cục'); Tuyển tập số 21 · Bài 79."
    },
    "related": [
      "lac-thu",
      "noi-luc-su",
      "minh-duong",
      "thai-cuc-diem"
    ]
  },
  "huong-nha-toa-son": {
    "term": "Tọa & Hướng (Tọa Sơn Triều Hướng)",
    "han": "坐山朝向",
    "etymology": "Tọa (phía lưng nhà quay về) · Hướng (phía mặt tiền nhà nhìn ra)",
    "category": "Nền tảng",
    "short": "Cặp trục 180° định vị ngôi nhà: ví dụ nhà mặt tiền quay Chính Nam thì gọi là Tọa Bắc Hướng Nam (Tọa Tý Hướng Ngọ).",
    "detail": "Một sai lầm phổ biến ở chung cư là nhầm giữa hướng cửa căn hộ và hướng ban công. Trong học thuật hiện đại, với nhà phố mặt đất hướng nhà lấy theo mặt tiền/cửa chính; còn với căn hộ chung cư cao tầng, cần xét kết hợp cả hướng tòa nhà (đại cục), cửa chính căn hộ (nạp nhân khí) và ban công lớn (nạp dương quang/gió).",
    "example": "Nhà phố có cửa chính quay về 180° (Nam) thì Hướng là Ngọ (Nam) và Tọa là Tý (Bắc), viết gọn là 'Tọa Tý Hướng Ngọ'.",
    "citation": {
      "classic": "Thẩm Thị Huyền Không Học; Bát Trạch Minh Cảnh.",
      "drive": "Tuyển tập số 24 · Bài 44 (tr. 235–237); Tuyển tập số 9 · Bài 58."
    },
    "related": [
      "hai-muoi-bon-son",
      "la-kinh",
      "mon-vi"
    ]
  },
  "thien-can-dia-chi": {
    "term": "Thiên Can & Địa Chi",
    "han": "天干地支",
    "etymology": "10 Thiên Can (Giáp–Quý) và 12 Địa Chi (Tý–Hợi) ghép thành 60 Hoa Giáp",
    "category": "Dịch Lý & Tiết Khí",
    "short": "Hệ tọa độ thời gian và phương vị của cổ học phương Đông, cấu thành 20/24 sơn trên La Kinh.",
    "detail": "Trên La Kinh 24 Sơn, 8 Thiên Can (bỏ Mậu, Kỷ ngự trung cung) và đủ 12 Địa Chi kết hợp với 4 quẻ Tứ Duy (Càn, Khôn, Cấn, Tốn) tạo nên vòng 24 Sơn. Can–Chi cũng là cơ sở định năm Thái Tuế, Tam Sát và tính nạp âm, tiết khí.",
    "example": "Năm 2026 là năm Bính Ngọ: Thiên Can Bính (Dương Hỏa), Địa Chi Ngọ (Chính Nam).",
    "citation": {
      "classic": "Hiệp Kỷ Biện Phương Thư.",
      "drive": "Tuyển tập số 15 · Bài 67; Tuyển tập số 26 · Bài 93; Tuyển tập số 31 · Bài 57 & Bài 62."
    },
    "related": [
      "hai-muoi-bon-son",
      "lap-xuan",
      "thai-tue"
    ]
  },
  "tu-duy-tu-chinh": {
    "term": "Tứ Chính & Tứ Duy",
    "han": "四正 / 四維",
    "etymology": "Tứ Chính (4 hướng chính Bắc–Nam–Đông–Tây) · Tứ Duy (4 hướng góc Đông Bắc–Đông Nam–Tây Nam–Tây Bắc)",
    "category": "Dịch Lý & Tiết Khí",
    "short": "Hai nhóm phương vị trên Bát Quái: Tứ Chính (Khảm, Ly, Chấn, Đoài) mang khí thuần một hành; Tứ Duy (Cấn, Tốn, Khôn, Càn) là cung giao mùa.",
    "detail": "Trong 24 Sơn, 4 cung Tứ Chính có tâm là Tý–Ngọ–Mão–Dậu (Đào Hoa/chính khí), còn 4 cung Tứ Duy có tâm là Cấn–Tốn–Khôn–Càn. Phân biệt Tứ Chính và Tứ Duy giúp nhận diện nhanh tính chất khí hậu (nắng gió) và cấu trúc Quái của ngôi nhà.",
    "example": "Nhà hướng Chính Tây (Tứ Chính – Đoài) chịu nắng chiều trực diện mạnh nhất, cần giải pháp chống nóng mặt tiền tốt.",
    "citation": {
      "classic": "Chu Dịch; Thẩm Thị Huyền Không Học.",
      "drive": "Tuyển tập số 31 · Bài 39 & Bài 42; Tuyển tập số 24 · Bài 44."
    },
    "related": [
      "tien-hau-thien-bat-quai",
      "hai-muoi-bon-son"
    ]
  },
  "nhat-tu-dong-cung": {
    "term": "Nhất Tứ Đồng Cung",
    "han": "一四同宮",
    "etymology": "Sao Nhất Bạch (1 Thủy) gặp sao Tứ Lục (4 Mộc) trong cùng một cung",
    "category": "Huyền Không",
    "short": "Tổ hợp cát lợi nổi tiếng chủ về khoa bảng, học thuật, sáng tạo và danh tiếng ('Nhất Tứ đồng cung chuẩn phát khoa danh').",
    "detail": "Nhất Bạch thuộc Thủy sinh cho Tứ Lục Văn Xương thuộc Mộc, tạo nên dòng khí thanh tú rất lợi cho học sinh, nhà nghiên cứu, người làm sáng tạo và công việc trí óc. Phát huy mạnh nhất khi khu vực đó sạch sẽ, đủ sáng và đặt bàn học/tủ sách.",
    "example": "Nếu Tinh Bàn ngôi nhà hoặc Lưu Niên tạo ra cặp 1–4 tại một phòng yên tĩnh, hãy tận dụng làm phòng đọc sách hoặc bàn làm việc.",
    "citation": {
      "classic": "Tử Bạch Quyết ('Tứ Nhất đồng cung, chuẩn phát khoa danh'); Thẩm Thị Huyền Không Học.",
      "drive": "Tuyển tập số 26 · Bài 89 ('Thẩm Trúc Nhưng Giải Thích: Hợp Nhất Tứ Đồng Cung')."
    },
    "related": [
      "nhat-bach",
      "tam-bich-tu-luc",
      "hop-thap",
      "tu-nhat-dong-cung"
    ]
  },
  "hop-thap": {
    "term": "Hợp Thập (Toàn Bàn Hợp Thập)",
    "han": "合十",
    "etymology": "Tổng hai sao trong cùng cung bằng 10 (1–9, 2–8, 3–7, 4–6)",
    "category": "Huyền Không",
    "short": "Cách cục đặc biệt khi Vận Tinh kết hợp với Sơn Tinh hoặc Hướng Tinh ở mọi cung đều cộng thành 10, giúp nhân hòa và quý nhân trợ lực.",
    "detail": "Hợp Thập mang năng lượng thông suốt, hóa giải phần nào xung đột nội bộ giữa các cung. Sơn Tinh hợp thập với Vận Tinh chủ vượng nhân đinh, gia đạo hòa mục; Hướng Tinh hợp thập với Vận Tinh chủ thuận lợi giao thương, tài lộc dễ kết nối.",
    "example": "Vận 9 lập Hạ Quái chỉ có 4/24 sơn hướng Hợp Thập: hướng Tốn 135° và Tỵ 150° (Sơn Tinh + Vận Tinh = 10), hướng Càn 315° và Hợi 330° (Hướng Tinh + Vận Tinh = 10).",
    "citation": {
      "classic": "Thẩm Thị Huyền Không Học.",
      "drive": "Tuyển tập số 24 · Bài 38; Tuyển tập số 26 · Bài 95."
    },
    "related": [
      "huyen-khong-phi-tinh",
      "nhat-tu-dong-cung",
      "van-9",
      "hop-thap-cach"
    ]
  },
  "ai-tinh": {
    "term": "Ải Tinh (Phép Phi Tinh)",
    "han": "挨星",
    "etymology": "Ải (xếp kề nhau tuần tự) · Tinh (các sao Cửu Tinh)",
    "category": "Huyền Không",
    "short": "Thuật ngữ cổ chỉ phương pháp khởi và sắp xếp Cửu Tinh theo thứ tự thuận/nghịch trên 9 cung Lạc Thư.",
    "detail": "Trong cổ thư Huyền Không như Thanh Nang Áo Ngữ và Thiên Ngọc Kinh, 'Ải Tinh' chính là cốt lõi của kỹ thuật lập Tinh Bàn: lấy Vận Tinh ở cung Tọa và cung Hướng, về quẻ gốc của số ấy, xem sơn cùng nguyên long thuộc Dương thì bay thuận (tăng dần), thuộc Âm thì bay nghịch (giảm dần). Vận Tinh là 5 thì dùng Âm/Dương của chính sơn nhà.",
    "example": "Nếu khởi sai chiều thuận/nghịch của Ải Tinh, toàn bộ 8 cung xung quanh sẽ đảo ngược hoàn toàn, dẫn tới bố trí sai vị trí cát hung.",
    "citation": {
      "classic": "Thanh Nang Áo Ngữ; Địa Lý Biện Chính (Tưởng Đại Hồng).",
      "drive": "Tuyển tập số 5 · Bài 19 & Bài 21 ('Ải Tinh: Nền Tảng Lý Khí Huyền Không')."
    },
    "related": [
      "huyen-khong-phi-tinh",
      "hai-muoi-bon-son",
      "lac-thu"
    ]
  },
  "luu-nien-phi-tinh": {
    "term": "Lưu Niên Phi Tinh",
    "han": "流年飛星",
    "etymology": "Lớp Cửu Tinh dịch chuyển mỗi năm một lần (từ tiết Lập Xuân)",
    "category": "Huyền Không",
    "short": "Chín sao bay thay đổi phương vị hằng năm, đóng vai trò 'ngòi kích hoạt' cát hung trên Tinh Bàn cố định của ngôi nhà.",
    "detail": "Tinh Bàn ngôi nhà ví như bản đồ mạch điện (tĩnh), còn Lưu Niên Phi Tinh ví như dòng điện chạy qua từng năm (động). Năm 2026 (Bính Ngọ), sao Nhất Bạch (1) nhập Trung Cung, Ngũ Hoàng bay về Chính Nam, Nhị Hắc bay về Tây Bắc, Cửu Tử bay về Đông Nam.",
    "example": "Nếu một phòng vốn có sao 5 hoặc 2 của Tinh Bàn cố định, vào năm Lưu Niên Ngũ Hoàng bay tới đúng phòng đó cần tuyệt đối giữ yên tĩnh và tăng hành Kim hóa giải.",
    "citation": {
      "classic": "Thẩm Thị Huyền Không Học.",
      "drive": "Tuyển tập số 5 · Bài 92; Tuyển tập số 19 · Bài 5."
    },
    "related": [
      "ngu-hoang",
      "thai-tue",
      "lap-xuan",
      "huyen-khong-phi-tinh"
    ]
  },
  "tien-than-thoai-than": {
    "term": "Tiến Thần & Thoái Thần",
    "han": "進神 / 退神",
    "etymology": "Khí đang tiến lên đón Vận mới (Tiến) và khí đã qua đỉnh đang lùi xuống (Thoái)",
    "category": "Huyền Không",
    "short": "Phân biệt sao đang tăng lực trong tương lai gần (Tiến Khí/Sinh Khí) với sao vừa hết thời (Thoái Khí).",
    "detail": "Hiểu Tiến Thần – Thoái Thần giúp gia chủ nhìn xa 10–20 năm khi mua đất hoặc xây nhà mới, tránh xây một ngôi nhà chỉ vượng được 2–3 năm cuối vận rồi suy giảm nhanh chóng.",
    "example": "Trong Vận 9 (2024–2043), sao 9 là Đương Vận, sao 1 là Sinh Khí, sao 2 là Tiến Khí; ngược lại sao 8 đã là Thoái Khí và sao 7 là Suy Khí.",
    "citation": {
      "classic": "Thẩm Thị Huyền Không Học.",
      "drive": "Tuyển tập số 5 · Bài 96; Tuyển tập số 26 · Bài 66 & Bài 91."
    },
    "related": [
      "van-9",
      "bat-bach",
      "nhat-bach",
      "tien-khi-thoai-khi"
    ]
  },
  "thuy-long-son-thuy": {
    "term": "Thủy Long",
    "han": "水龍",
    "etymology": "Dòng sông, kênh rạch uốn lượn đóng vai trò dẫn khí ở đồng bằng",
    "category": "Loan Đầu",
    "short": "Mạch khí vận hành qua hệ thống sông ngòi, kênh rạch ở vùng đồng bằng — nơi nước dẫn khí và tụ tài.",
    "detail": "Ở vùng đồng bằng châu thổ (như đồng bằng sông Hồng, sông Cửu Long), Thủy Long quan trọng hơn Sơn Long. Nước chảy uốn lượn êm đềm, trong sạch, ôm vòng lấy khu dân cư là cát thủy; nước tù đọng hôi thối hoặc chảy xiết đâm thẳng là sát thủy.",
    "example": "Khu đô thị ven sông nằm ở bờ bồi uốn cong (bên trong vòng cung) có địa thế ổn định và dễ tụ vượng khí hơn bờ lở bên ngoài khúc cua.",
    "citation": {
      "classic": "Thủy Long Kinh (Tưởng Đại Hồng).",
      "drive": "Tuyển tập số 15 · Bài 44 & Bài 70; Tuyển tập số 19 · Bài 67."
    },
    "related": [
      "binh-duong-long",
      "kim-thanh-hoan-bao",
      "thuy-khau"
    ]
  },
  "long-ho-doan-thuy": {
    "term": "Long Hổ Đoạn Thủy",
    "han": "龍虎斷水",
    "etymology": "Cánh Thanh Long và Bạch Hổ vươn dài ôm vòng khóa dòng nước thoát",
    "category": "Loan Đầu",
    "short": "Thế hai bên tả hữu ôm khép nhẹ phía trước giúp dòng khí và dòng nước không trôi tuột khỏi Minh Đường.",
    "detail": "Đây là cấu trúc chuẩn của 'khóa Thủy Khẩu' trong Loan Đầu. Khi hai bên bao bọc hài hòa, không gian trước nhà trở nên ấm áp, ít gió lùa và giữ được sự riêng tư cần thiết.",
    "example": "Khu biệt thự hoặc nhà vườn bố trí hai dải cây xanh và tường rào uốn nhẹ hai bên lối vào tạo cảm giác bao bọc tự nhiên.",
    "citation": {
      "classic": "Hám Long Kinh (Dương Quân Tùng).",
      "drive": "Tuyển tập số 1 · Bài 35 ('Vai Trò Của Long Hổ Đoạn Thủy và Minh Đường')."
    },
    "related": [
      "thanh-long",
      "bach-ho",
      "thien-quan-dia-ho"
    ]
  },
  "la-thanh": {
    "term": "La Thành",
    "han": "羅城",
    "etymology": "Vòng thành núi non hoặc kiến trúc bao bọc xa bên ngoài toàn bộ cục đất",
    "category": "Loan Đầu",
    "short": "Vòng bao bọc vòng ngoài cùng giữ kín sinh khí cho cả khu dân cư hay ngôi nhà, không bị khuyết gió tứ phía.",
    "detail": "Trong địa lý cổ, La Thành ví như tường thành bảo vệ kinh đô. Nếu một khu đất được bao quanh hài hòa bởi đồi núi xa hoặc các khu đô thị ổn định không có khe gió lớn thổi thốc vào thì khí trường rất bền vững.",
    "example": "Các khu đô thị quy hoạch khép kín có vành đai cây xanh bao quanh đóng vai trò La Thành hiện đại giúp giảm bụi và điều hòa vi khí hậu.",
    "citation": {
      "classic": "Hám Long Kinh (Dương Quân Tùng).",
      "drive": "Tuyển tập số 36 · Bài 41 ('Tầm Quan Trọng Của Triều Sơn, Án Sơn Và La Thành')."
    },
    "related": [
      "an-son",
      "to-son",
      "tang-phong-tu-khi"
    ]
  },
  "huyen-quan": {
    "term": "Huyền Quan (Tiền Sảnh)",
    "han": "玄關",
    "etymology": "Khoảng đệm chuyển tiếp ngay sau cửa chính bước vào nhà",
    "category": "Loan Đầu",
    "short": "Vùng đệm nội thất giúp giảm tốc luồng khí từ ngoài đường, chắn tầm nhìn trực diện và giữ sạch cho phòng khách.",
    "detail": "Huyền Quan là giải pháp kiến trúc tinh tế nhất để thực hành 'Tàng Phong Tụ Khí' trong nhà phố và chung cư. Một tiền sảnh nhỏ có ánh sáng ấm, tủ giày gọn gàng và vách ngăn nhẹ giúp chuyển hóa luồng khí gắt từ ngoài cửa thành sinh khí êm ái.",
    "example": "Nếu căn hộ mở cửa ra thấy ngay bếp hoặc ban công sau, chỉ cần dựng một vách lam gỗ thoáng rộng 80–100 cm tạo Huyền Quan là hóa giải rất gọn.",
    "citation": {
      "classic": "Dương Trạch ứng dụng kiến trúc hiện đại.",
      "drive": "Tuyển tập số 22 · Bài 15 & Bài 23; Tuyển tập số 12 · Bài 94."
    },
    "related": [
      "minh-duong",
      "xuyen-tam-sat",
      "mon-vi"
    ]
  },
  "ngoai-sinh-noi": {
    "term": "Ngoại Sinh Nội & Nội Sinh Ngoại",
    "han": "外生內 / 內生外",
    "etymology": "Quan hệ Ngũ Hành tương sinh giữa môi trường ngoài (cửa/sân) và không gian trong nhà",
    "category": "Bát Trạch",
    "short": "Khí từ ngoài cửa sinh cho phòng chủ bên trong (Ngoại sinh Nội) là thế nạp tài; ngược lại bên trong phải tiết sức sinh ra ngoài (Nội sinh Ngoại) dễ hao lực.",
    "detail": "Đây là nguyên lý quan trọng trong Dương Trạch Tam Yếu khi so sánh Ngũ Hành giữa Đại Môn (ngoài) và Chủ Phòng (trong). Tốt nhất là Ngoại sinh Nội hoặc Tỷ hòa (cùng hành); kém nhất là Nội khắc Ngoại hay Ngoại khắc Nội gây bất ổn. Vẫn phải xem thêm sao Du Niên: cửa Càn (Kim) với phòng chủ Khảm (Thủy) cũng là Ngoại sinh Nội mà lại ra Lục Sát.",
    "example": "Cửa chính cung Khảm (Thủy) dẫn vào phòng khách/phòng chủ cung Tốn hoặc Chấn (Mộc) là Thủy sinh Mộc (Ngoại sinh Nội) — rất thuận.",
    "citation": {
      "classic": "Dương Trạch Tam Yếu (Triệu Cửu Phong).",
      "drive": "Tuyển tập số 5 · Bài 35 ('Nguyên lý Ngoại sinh nội, Nội sinh ngoại trong Dương Trạch')."
    },
    "related": [
      "duong-trach-tam-yeu",
      "mon-vi",
      "chu-phong"
    ]
  },
  "tu-hop-vien": {
    "term": "Tứ Hợp Viện",
    "han": "四合院",
    "etymology": "Mô hình nhà cổ 4 mặt khép quanh sân trời ở giữa",
    "category": "Loan Đầu",
    "short": "Kiến trúc nhà ở cổ điển phương Đông hội tụ đầy đủ nguyên lý Tàng Phong Tụ Khí, Minh Đường nội bộ và trật tự gia đạo.",
    "detail": "Tứ Hợp Viện Bắc Kinh có sân trong (Nội Minh Đường) rộng mở đón nắng ấm mùa đông và gió mát mùa hè (lưu ý: kiểu mái dốc gom nước mưa vào thiên tỉnh gọi là 'Tứ thủy quy đường' thực chất là đặc trưng nhà cổ Huy Châu / Giang Nam), gian chính phía Bắc quay về Nam đón nắng ấm mùa đông và gió mát mùa hè. Nhiều nguyên lý trong Dương Trạch Tam Yếu được đúc kết từ mô hình này.",
    "example": "Nhà phố ống hiện đại lấy cảm hứng từ Tứ Hợp Viện bằng cách mở giếng trời giữa nhà để lấy sáng và đối lưu khí tự nhiên.",
    "citation": {
      "classic": "Dương Trạch Tam Yếu; Kiến trúc cổ phương Đông.",
      "drive": "Tuyển tập số 15 · Bài 18, Bài 71 & Bài 72."
    },
    "related": [
      "minh-duong",
      "duong-trach-tam-yeu",
      "trung-cung"
    ]
  },
  "hoa-giai-khong-dung-vat-pham": {
    "term": "Ưu Tiên Hóa Giải Kiến Trúc",
    "han": "形氣為先",
    "etymology": "Chỉnh không gian, ánh sáng, công năng trước khi dùng vật phẩm trang trí",
    "category": "Sát Khí & Hóa Giải",
    "short": "Nguyên tắc thực hành trong phong thủy chính tông: ưu tiên sửa bố cục, thông gió, ánh sáng và chắn sát vật lý trước khi dùng vật phẩm.",
    "detail": "Các đại sư cổ kim đều cảnh báo không được lạm dụng gương bát quái, bùa chú hay vật phẩm đắt tiền để che đậy lỗi kiến trúc rõ ràng. Một tấm rèm cản nắng, vách ngăn bẻ dòng gió lùa, hay việc dọn sạch đồ hư hỏng mang lại chuyển biến thực tế và bền vững hơn nhiều lần.",
    "example": "Trước khi mua vật phẩm hóa giải phòng ngủ bí tối, hãy cải thiện thông gió, thay ánh sáng ấm dịu, bỏ gương chiếu giường và kê lại đầu giường có tường tựa.",
    "citation": {
      "classic": "Dương Trạch Tam Yếu (câu 'Hình pháp bất chân, lý khí vô dụng' là câu truyền tụng, chưa rõ xuất xứ cổ thư).",
      "drive": "Tuyển tập số 21 · Bài 75; Tuyển tập số 22 · Bài 3 & Bài 4; Tuyển tập số 24 · Bài 65."
    },
    "related": [
      "loan-dau",
      "tu-khi",
      "quang-sat-thanh-sat"
    ]
  },
  "kham-du-ngu-kinh": {
    "term": "Kham Dư Ngũ Kinh",
    "han": "堪輿五經",
    "etymology": "Bộ 5 kinh điển tối thượng của phong thủy cổ điển phương Đông",
    "category": "Huyền Không",
    "short": "Năm tác phẩm gốc nền tảng của Huyền Không học: Thanh Nang Kinh, Thanh Nang Tự, Thanh Nang Áo Ngữ, Thiên Ngọc Kinh, Đô Thiên Bảo Chiếu Kinh.",
    "detail": "Thanh Nang Kinh (Hoàng Thạch Công) bàn đạo lý Âm Dương – Hà Lạc; bốn kinh sau đề tên Dương Quân Tùng và Tăng Văn Địch khai triển sâu về Loan Đầu, Tam Nguyên Cửu Vận, Long–Hướng–Thủy và thực địa.",
    "example": "Khi tra cứu một quy tắc Huyền Không hiện đại, đối chiếu ngược về Kham Dư Ngũ Kinh và Địa Lý Biện Chính giúp tách bạch chính tông với diễn giải suy đoán.",
    "citation": {
      "classic": "Kham Dư Ngũ Kinh (Hoàng Thạch Công, Dương Quân Tùng, Tăng Văn Địch).",
      "drive": "Tuyển tập số 5 · Bài 17 & Bài 54; Tuyển tập số 36 · Bài 1."
    },
    "related": [
      "huyen-khong-phi-tinh",
      "duong-cong-co-phai",
      "tam-nguyen-cuu-van"
    ]
  },
  "duong-cong-co-phai": {
    "term": "Dương Công Cổ Phái",
    "han": "楊公古派",
    "etymology": "Hệ thống địa lý truyền thừa từ tổ sư Dương Quân Tùng (Dương Cứu Bần, cuối Đường)",
    "category": "Loan Đầu",
    "short": "Dòng phong thủy cổ điển kết hợp chặt chẽ Hình Thế Loan Đầu và Lý Khí La Kinh (quy ước Kham Dư 70/30 để người mới nhớ thứ tự ưu tiên), trọng thực địa hơn mẹo vặt.",
    "detail": "Dương Quân Tùng từng giữ chức địa lý ở Linh Đài triều Đường Hy Tông, sau về Kiền Châu (Giang Tây) lập phái Hình Thế. Tư tưởng cốt lõi của ông là nhìn núi sông như cơ thể sống, giữ vững nguyên tắc hình thể là gốc.",
    "example": "Trong nhà phố hiện đại, áp dụng tinh thần Dương Công nghĩa là xử lý thông thoáng, cao độ nền, gió và đường phố trước khi tinh chỉnh La Kinh.",
    "citation": {
      "classic": "Hám Long Kinh & Nghi Long Kinh (Dương Quân Tùng).",
      "drive": "Tuyển tập số 5 · Bài 4, Bài 8, Bài 54 & Bài 55."
    },
    "related": [
      "loan-dau",
      "son-long",
      "binh-duong-long",
      "kham-du-ngu-kinh"
    ]
  },
  "ngu-hanh-nap-am": {
    "term": "Ngũ Hành Nạp Âm",
    "han": "五行納音",
    "etymology": "Hành của 60 Hoa Giáp (như Kiếm Phong Kim, Lư Trung Hỏa) — thường dùng trong Tử Vi/dân gian",
    "category": "Bát Trạch",
    "short": "Mệnh theo năm sinh 60 Hoa Giáp (giống nhau giữa Nam và Nữ cùng năm), KHÔNG dùng để tính Đông/Tây Tứ Trạch.",
    "detail": "Đây là điểm gây nhầm lẫn nhiều nhất cho người mới: xem hướng nhà trong Bát Trạch phải dùng Quái Mệnh (Cung Phi — khác nhau giữa Nam và Nữ), không dùng Ngũ Hành Nạp Âm.",
    "example": "Nam và Nữ sinh 1993 đều có Nạp Âm là Kiếm Phong Kim, nhưng Quái Mệnh Bát Trạch thì Nam là Đoài (Kim), Nữ là Cấn (Thổ).",
    "citation": {
      "classic": "Bát Trạch Minh Cảnh — phân biệt Nạp Âm và Cung Phi.",
      "drive": "Tuyển tập số 9 · Bài 39; Tuyển tập số 21 · Bài 42 (tr. 120–121)."
    },
    "related": [
      "quai-menh",
      "ngu-hanh",
      "thien-can-dia-chi"
    ]
  },
  "cung-van-xuong": {
    "term": "Vị trí Văn Xương",
    "han": "文昌位",
    "etymology": "Phương vị chủ về trí tuệ, học tập, thi cử và tư duy sáng tạo",
    "category": "Huyền Không",
    "short": "Khu vực thuận lợi nhất để đặt bàn học, tủ sách và phòng làm việc, xác định theo sao Tứ Lục (4 Mộc) hoặc Can năm sinh.",
    "detail": "Trong Huyền Không, cung có sao Tứ Lục (nhất là tổ hợp Nhất Tứ Đồng Cung 1–4) là Văn Xương của ngôi nhà. Ngoài ra có thể phối hợp Lưu Niên Tứ Lục hằng năm và giữ khu vực này yên tĩnh, đủ sáng, gọn gàng.",
    "example": "Đặt bàn học của con ở góc yên tĩnh sạch sẽ, ánh sáng tốt, lưng tựa tường và thuộc cung Phục Vị hoặc cung có sao Tứ Lục giúp tăng sự tập trung.",
    "citation": {
      "classic": "Thẩm Thị Huyền Không Học; Bát Trạch Minh Cảnh.",
      "drive": "Tuyển tập số 19 · Bài 88; Tuyển tập số 21 · Bài 76; Tuyển tập số 26 · Bài 89."
    },
    "related": [
      "nhat-tu-dong-cung",
      "tam-bich-tu-luc",
      "phuc-vi",
      "van-xuong-vi"
    ]
  },
  "cung-dao-hoa": {
    "term": "Vị trí Đào Hoa",
    "han": "桃花位",
    "etymology": "Bốn phương Tứ Chính (Tý–Ngọ–Mão–Dậu) chủ về nhân duyên, giao tiếp và sức hút xã hội",
    "category": "Dịch Lý & Tiết Khí",
    "short": "Phương vị chủ về tình cảm, quan hệ đối ngoại và sự yêu mến trong giao tiếp (gắn với sao Nhất Bạch hoặc Tam Hợp tuổi).",
    "detail": "Đào Hoa tốt giúp thuận lợi kết nối khách hàng, hôn nhân hòa hợp; nhưng nếu đặt đồ bừa bộn, hoa héo hoặc phạm sát tại cung Đào Hoa dễ sinh thị phi tình cảm. Không nên lạm dụng kích Đào Hoa khi gia đạo đã ổn định.",
    "example": "Giữ góc Đào Hoa sạch đẹp, thoáng sáng giúp công việc kinh doanh dịch vụ và quan hệ đối tác thêm thuận lợi.",
    "citation": {
      "classic": "Hiệp Kỷ Biện Phương Thư; Thẩm Thị Huyền Không Học.",
      "drive": "Tuyển tập số 15 · Bài 91; Tuyển tập số 21 · Bài 1."
    },
    "related": [
      "nhat-bach",
      "tu-duy-tu-chinh",
      "dien-nien",
      "dao-hoa-vi"
    ]
  },
  "trach-nhat": {
    "term": "Trạch Nhật (Chọn Ngày Giờ)",
    "han": "擇日",
    "etymology": "Trạch (chọn lựa) · Nhật (ngày giờ hợp tiết khí và tọa hướng)",
    "category": "Dịch Lý & Tiết Khí",
    "short": "Phép chọn thời điểm khởi công, động thổ, dựng cửa hay nhập trạch thuận với 24 Tiết Khí, tọa nhà và tuổi gia chủ.",
    "detail": "Trạch Nhật chính tông đặt trọng tâm vào việc tránh xung khắc tọa sơn ngôi nhà và tránh kích động phương vị phạm Thái Tuế, Tam Sát, Ngũ Hoàng — quan trọng hơn nhiều so với việc chỉ nhìn nhãn ngày Hoàng Đạo trên lịch phổ thông.",
    "example": "Khi chọn ngày sửa nhà, trước hết kiểm tra tháng/ngày đó có xung với tọa sơn ngôi nhà và có động vào góc Thái Tuế của năm hay không.",
    "citation": {
      "classic": "Hiệp Kỷ Biện Phương Thư (Khâm Định, đời Thanh).",
      "drive": "Tuyển tập số 24 · Bài 64; Tuyển tập số 26 · Bài 20, Bài 32 & Bài 37."
    },
    "related": [
      "dong-tho-nhap-trach",
      "lap-xuan",
      "thai-tue",
      "tam-sat"
    ]
  },
  "xung-toa-son": {
    "term": "Xung Tọa Sơn",
    "han": "沖坐山",
    "etymology": "Ngày hoặc năm có Địa Chi đối xung 180° với phương tọa của ngôi nhà",
    "category": "Sát Khí & Hóa Giải",
    "short": "Điều đại kỵ hàng đầu trong Trạch Nhật xây dựng: không động thổ hay nhập trạch vào ngày xung trực tiếp với lưng (tọa) ngôi nhà.",
    "detail": "Ví dụ nhà Tọa Tý Hướng Ngọ (lưng Bắc, mặt Nam) thì tối kỵ khởi công vào ngày Ngọ (vì Tý–Ngọ tương xung). Tọa sơn là điểm tựa tĩnh của cả căn nhà, bị xung động ngay lúc khởi tạo sẽ làm khí trường bất ổn.",
    "example": "Nhà Tọa Mão Hướng Dậu (lưng Đông, mặt Tây) cần tránh chọn ngày Dậu khi làm lễ động thổ hoặc nhập trạch.",
    "citation": {
      "classic": "Hiệp Kỷ Biện Phương Thư.",
      "drive": "Tuyển tập số 26 · Bài 37 & Bài 44."
    },
    "related": [
      "trach-nhat",
      "huong-nha-toa-son",
      "dong-tho-nhap-trach"
    ]
  },
  "hoa-giai-thong-quan": {
    "term": "Phép Thông Quan (Tham Sinh Vong Khắc)",
    "han": "通關 / 貪生忘剋",
    "etymology": "Dùng hành trung gian nối hai hành tương khắc thành chuỗi tương sinh liên hoàn",
    "category": "Sát Khí & Hóa Giải",
    "short": "Kỹ thuật điều hòa Ngũ Hành chuẩn mực: Mộc khắc Thổ dùng Hỏa thông quan; Thổ khắc Thủy dùng Kim; Thủy khắc Hỏa dùng Mộc; Hỏa khắc Kim dùng Thổ; Kim khắc Mộc dùng Thủy.",
    "detail": "Thay vì lấy mạnh đè yếu gây phản ứng ngược, phép Thông Quan chuyển hóa xung đột thành năng lượng nuôi dưỡng. Đây là nguyên tắc hóa giải cốt lõi cho cả lỗi nội thất (bếp–chậu rửa) lẫn tổ hợp sao hung Huyền Không (như 2–3 Đấu Ngưu Sát dùng Hỏa thông quan).",
    "example": "Khi phòng có tổ hợp sao 6 Kim khắc 3 Mộc hoặc 7 Kim khắc 4 Mộc (dễ gây va chạm, đau chân tay), bổ sung yếu tố hành Thủy (màu xanh lam/đen dịu) để Kim sinh Thủy, Thủy sinh Mộc.",
    "citation": {
      "classic": "Thẩm Thị Huyền Không Học; Ngũ Hành Đại Nghĩa.",
      "drive": "Tuyển tập số 1 · Bài 43; Tuyển tập số 21 · Bài 5; Tuyển tập số 26 · Bài 3."
    },
    "related": [
      "ngu-hanh",
      "dau-nguu-sat",
      "thuy-hoa-tuong-xung",
      "ngu-hanh-thong-quan"
    ]
  },
  "thuy-tinh-ho-ca": {
    "term": "Phong Thủy Bể Cá & Tiểu Cảnh Nước",
    "han": "水景 / 魚缸",
    "etymology": "Ứng dụng Thủy động nhân tạo trong Dương Trạch để kích hoạt Hướng Tinh và Linh Thần",
    "category": "Huyền Không",
    "short": "Bể cá là công cụ kích tài mạnh nhưng có tính hai mặt: đặt đúng phương Linh Thần/Hướng Tinh vượng thì phát tài, đặt sai (Chính Thần/sao hung) lại hao tài.",
    "detail": "Nước trong bể cá phải luôn trong sạch, lưu chuyển êm, tránh để nước đục, rêu bẩn hoặc máy bơm kêu ồn. Tuyệt đối không đặt bể cá trong phòng ngủ (tăng ẩm, nhiễu giấc ngủ), sau lưng sofa (mất Huyền Vũ) hay đối diện bếp (Thủy Hỏa tương xung).",
    "example": "Trong Vận 9 (2024–2043), đặt bể cá sạch tại phương Chính Bắc (Linh Thần) của phòng khách là vị trí thuận lợi và an toàn nhất.",
    "citation": {
      "classic": "Thẩm Thị Huyền Không Học — phép thôi tài bằng Thủy.",
      "drive": "Tuyển tập số 19 · Bài 39; Tuyển tập số 21 · Bài 80; Tuyển tập số 22 · Bài 14 & Bài 53."
    },
    "related": [
      "chinh-than-linh-than",
      "van-9",
      "thuy-hoa-tuong-xung"
    ]
  },
  "cay-xanh-phong-thuy": {
    "term": "Cây Xanh & Sinh Khí Nội Thất",
    "han": "植物生氣",
    "etymology": "Dùng thực vật sống hành Mộc để điều hòa vi khí hậu, thông quan và chắn sát nhẹ",
    "category": "Loan Đầu",
    "short": "Cây xanh lá tròn, khỏe mạnh giúp dịu mắt, tạo cảm giác thư giãn và làm mềm góc nhọn; tránh cây gai nhọn, cây héo úa hoặc chậu đất ẩm mốc trong nhà.",
    "detail": "Cây xanh mang lại giá trị thẩm mỹ, làm dịu nắng và làm mềm góc tường nhọn (lưu ý khả năng lọc không khí trong phòng kín của vài chậu cây là không đáng kể). Lý do thực tế không nên đặt nhiều chậu cây đất trong phòng ngủ kín là tránh đọng ẩm, nấm mốc giá thể và muỗi/côn trùng — không phải vì lượng CO₂ ban đêm (vài chậu cây thải ra không đáng kể); ban công, tiền sảnh thoáng sáng hợp cây lá khỏe hơn.",
    "example": "Đặt chậu cây lá tròn tán gọn tại góc nhọn của cột nhà trong phòng khách giúp hóa giải cảm giác sắc cạnh và bổ sung sức sống.",
    "citation": {
      "classic": "Dương Trạch cảnh quan ứng dụng.",
      "drive": "Tuyển tập số 12 · Bài 33, Bài 34 & Bài 52; Tuyển tập số 22 · Bài 34."
    },
    "related": [
      "tai-vi",
      "sinh-khi",
      "hoa-giai-khong-dung-vat-pham"
    ]
  },
  "anh-sang-phong-thuy": {
    "term": "Ánh Sáng & Khí Dương Trong Nhà",
    "han": "採光納陽",
    "etymology": "Điều tiết quang phổ và độ rọi tự nhiên – nhân tạo theo công năng từng phòng",
    "category": "Loan Đầu",
    "short": "Phòng khách và lối vào cần sáng rõ (nhiệt độ màu trung tính/ấm) để nạp Dương khí; phòng ngủ cần ánh sáng dịu ấm để dưỡng thần.",
    "detail": "Ánh sáng là biểu hiện trực tiếp nhất của hành Hỏa và Dương khí. Nhà quá tối ẩm dễ tụ Tử Khí và tâm trạng u uất; nhà chói gắt không có rèm lọc sáng lại gây Quang Sát. Giếng trời, cửa sổ thông thoáng và hệ đèn phân lớp giúp cân bằng Âm Dương rất hiệu quả.",
    "example": "Tăng cường đèn ấm tại hành lang tối và góc Tài Vị bị khuất nắng là cách kích hoạt sinh khí đơn giản và bền vững nhất.",
    "citation": {
      "classic": "Hoàng Đế Trạch Kinh.",
      "drive": "Tuyển tập số 5 · Bài 38; Tuyển tập số 22 · Bài 15; Tuyển tập số 24 · Bài 65."
    },
    "related": [
      "am-duong",
      "tu-khi",
      "quang-sat-thanh-sat"
    ]
  },
  "cau-thang-khi-dao": {
    "term": "Cầu Thang (Khí Đạo Liên Tầng)",
    "han": "樓梯氣道",
    "etymology": "Trục dẫn dòng khí theo chiều đứng trong nhà phố nhiều tầng",
    "category": "Bát Trạch",
    "short": "Cầu thang ví như xương sống dẫn khí lên các tầng trên; kỵ đặt ngay giữa Trung Cung và kỵ đổ thẳng trực diện ra cửa chính.",
    "detail": "Nếu chân cầu thang lao thẳng ra cửa chính, dòng khí từ trên tầng đổ xuống đẩy thẳng ra ngoài khiến nhà khó tụ tài. Ngoài ra bậc cầu thang cần chắc chắn, kín mặt bậc (tránh hở bậc gây thoát khí và mất an toàn) và có chiếu sáng đầy đủ.",
    "example": "Nhà ống hẹp có cầu thang gần cửa chính nên xoay chiều bậc bước sang bên hông hoặc dựng vách lam gỗ chắn giữa chân cầu thang và cửa.",
    "citation": {
      "classic": "Dương Trạch Tam Yếu — Động Trạch khí đạo.",
      "drive": "Tuyển tập số 21 · tr. 177–179; Tuyển tập số 22 · Bài 2."
    },
    "related": [
      "tu-trach",
      "trung-cung",
      "mon-vi"
    ]
  },
  "nha-ve-sinh-ue-khi": {
    "term": "Nhà Vệ Sinh (Xí Vị & Uế Khí)",
    "han": "廁位 / 穢氣",
    "etymology": "Khu vực xả thải nước và ẩm khí trong Nội Lục Sự",
    "category": "Sát Khí & Hóa Giải",
    "short": "Nên đặt tại các cung Hung của Bát Trạch để 'lấy hung trấn hung', tuyệt đối tránh Trung Cung, tránh đối diện cửa chính, bếp và đầu giường.",
    "detail": "Nhà vệ sinh hiện đại tuy đã sạch hơn xưa nhưng vẫn là nơi tích tụ ẩm khí, mùi và đường ống thoát nước lớn. Bắt buộc có quạt hút mùi thông gió tốt, luôn đóng cửa khi không sử dụng, giữ nền khô ráo và không đặt bồn cầu tầng trên đè ngay trên bếp hoặc bàn thờ tầng dưới.",
    "example": "Nếu cửa nhà vệ sinh trong phòng ngủ Master hướng thẳng vào giường, nên luôn đóng kín cửa, lắp cửa đóng tự động nhẹ và đặt vách tủ chắn tầm nhìn.",
    "citation": {
      "classic": "Dương Trạch Thập Thư — Nội Lục Sự.",
      "drive": "Tuyển tập số 12 · Bài 50 & Bài 77; Tuyển tập số 19 · Bài 41; Tuyển tập số 21 · Bài 79; Tuyển tập số 36 · Bài 97."
    },
    "related": [
      "noi-luc-su",
      "trung-cung",
      "thuy-hoa-tuong-xung"
    ]
  },
  "ban-tho-huong-tho": {
    "term": "Bàn Thờ (Tọa Cát Hướng Cát)",
    "han": "神位 / 祖先位",
    "etymology": "Không gian tâm linh trang nghiêm cần sự tĩnh lặng và vững chắc cao nhất trong nhà",
    "category": "Bát Trạch",
    "short": "Khác với bếp (Tọa Hung), bàn thờ cần Tọa Cát Hướng Cát (ưu tiên cung Phục Vị, Thiên Y, Diên Niên), lưng tựa tường đặc yên tĩnh.",
    "detail": "Kích thước phủ bì bàn thờ đo theo Thước Lỗ Ban 38.8 cm (Âm phần/Đồ thờ). Đại kỵ tựa lưng bàn thờ vào tường nhà vệ sinh, tường bếp, đặt dưới xà ngang, dưới cầu thang hoặc đối diện trực tiếp lối đi ồn ào.",
    "example": "Ở căn hộ chung cư, đặt bàn thờ tại một góc trang trọng yên tĩnh của phòng khách có vách ngăn khói hương và rèm che khi cần thiết là giải pháp gọn đẹp.",
    "citation": {
      "classic": "Dương Trạch tập thành & quy ước thước Đinh Lan 38.8 cm tại Việt Nam.",
      "drive": "Tuyển tập số 21 · tr. 177–179; Tuyển tập số 9 · Bài 44."
    },
    "related": [
      "thuoc-lo-ban",
      "phuc-vi",
      "huyen-vu"
    ]
  },
  "phong-ngu-huong-tay": {
    "term": "Tây Sái (Nắng Hướng Tây)",
    "han": "西曬",
    "etymology": "Bức xạ nhiệt buổi chiều chiếu thẳng vào tường và cửa sổ hướng Tây",
    "category": "Sát Khí & Hóa Giải",
    "short": "Nhiệt lượng tích tụ lớn ở các phòng mặt Tây gây oi bức kéo dài vào buổi tối, làm mất cân bằng Âm Dương và ảnh hưởng giấc ngủ.",
    "detail": "Tập 9 (Bài 1) phân tích rõ tác động của buồng ngủ hướng Tây: tường gạch hấp thụ nhiệt suốt buổi chiều và tỏa ngược vào phòng ban đêm khiến Hỏa khí quá thịnh, người ngủ dễ bứt rứt, mệt mỏi.",
    "example": "Xây tường 2 lớp cách nhiệt, lắp lam chắn nắng bên ngoài, trồng cây leo giảm bức xạ và dùng rèm cản nhiệt giúp hóa giải triệt để Tây Sái.",
    "citation": {
      "classic": "Hoàng Đế Trạch Kinh — điều hòa hàn nhiệt.",
      "drive": "Tuyển tập số 9 · Bài 1 ('Ảnh Hưởng Của Buồng Ngủ Hướng Tây')."
    },
    "related": [
      "am-duong",
      "quang-sat-thanh-sat",
      "chu-phong"
    ]
  },
  "chu-dich-que-dich": {
    "term": "Chu Dịch (Kinh Dịch 64 Quẻ)",
    "han": "周易",
    "etymology": "Bộ kinh triết học nền tảng của toàn bộ văn hóa và thuật số phương Đông",
    "category": "Dịch Lý & Tiết Khí",
    "short": "Hệ thống 8 đơn quái chồng thành 64 trùng quái (384 hào) mô tả mọi quy luật biến dịch của tự nhiên và nhân sự.",
    "detail": "Chu Dịch cung cấp nền tảng ngôn ngữ cho cả Bát Trạch (8 quẻ Hậu Thiên), Huyền Không Phi Tinh (Hà Lạc Cửu Cung) và Huyền Không Đại Quái (64 quẻ Tiên Thiên, 384 hào vị trên La Kinh).",
    "example": "Hiểu 4 chữ Nguyên – Hanh – Lợi – Trinh của quẻ Càn giúp người học phong thủy nhìn nhận vận khí như một chu kỳ sinh trưởng – thu hoạch tự nhiên thay vì mê tín.",
    "citation": {
      "classic": "Chu Dịch (Kinh Dịch).",
      "drive": "Tuyển tập số 26 · Bài 40; Tuyển tập số 31 · Bài 20, Bài 21 & Bài 40."
    },
    "related": [
      "tien-hau-thien-bat-quai",
      "ha-do",
      "lac-thu",
      "am-duong"
    ]
  },
  "huyen-khong-dai-quai": {
    "term": "Huyền Không Đại Quái",
    "han": "玄空大卦",
    "etymology": "Nhánh Huyền Không dùng 64 quẻ Tiên Thiên (5.625°/quẻ) và 384 hào (0.9375°/hào)",
    "category": "Huyền Không",
    "short": "Hệ thống Lý Khí độ phân giải cực cao dựa trên Quái Khí và Quái Vận của 64 quẻ Kinh Dịch trên La Kinh.",
    "detail": "Cùng chung cội nguồn Kham Dư Ngũ Kinh và Tưởng Đại Hồng với Huyền Không Phi Tinh, nhưng Đại Quái không phi Cửu Tinh theo Lạc Thư mà xét tương hợp Quái Khí – Quái Vận, hợp Thập, hợp Hà Đồ và rút hào đổi tượng. Đây là tầng học thuật chuyên sâu sau khi đã vững Loan Đầu và Phi Tinh.",
    "example": "Khi khảo sát đại cục hoặc chọn ngày giờ phối hợp 64 quẻ (Huyền Không Đại Quái Trạch Nhật), cần đo độ La Kinh chính xác dưới 1°.",
    "citation": {
      "classic": "Thanh Nang Áo Ngữ; Thiên Ngọc Kinh; Địa Lý Biện Chính (Tưởng Đại Hồng).",
      "drive": "Tuyển tập số 5 · Bài 17 & Bài 18; Tuyển tập số 36 · Bài 1."
    },
    "related": [
      "kham-du-ngu-kinh",
      "huyen-khong-phi-tinh",
      "chu-dich-que-dich"
    ]
  },
  "luc-thap-giap-ty": {
    "term": "Lục Thập Hoa Giáp (60 Năm)",
    "han": "六十花甲",
    "etymology": "Chu kỳ 60 năm tạo từ sự kết hợp tuần hoàn 10 Thiên Can và 12 Địa Chi",
    "category": "Dịch Lý & Tiết Khí",
    "short": "Một vòng Nguyên (60 năm) gồm đúng 3 Vận (mỗi Vận 20 năm), làm cơ sở cho chu kỳ 180 năm Tam Nguyên Cửu Vận.",
    "detail": "Khởi từ Giáp Tý đến Quý Hợi đủ 60 tổ hợp. Ba vòng Lục Thập Hoa Giáp hợp thành một Đại Nguyên 180 năm (Thượng – Trung – Hạ Nguyên) trong Huyền Không học.",
    "example": "Hạ Nguyên hiện tại bắt đầu từ năm Giáp Tý 1984 (Vận 7) và kết thúc vào năm Quý Hợi 2043 (cuối Vận 9) — tròn đúng 60 năm.",
    "citation": {
      "classic": "Hiệp Kỷ Biện Phương Thư; Thẩm Thị Huyền Không Học.",
      "drive": "Tuyển tập số 15 · Bài 67 ('Lục Thập Giáp Tý Và Phong Thủy Nhà Ở')."
    },
    "related": [
      "thien-can-dia-chi",
      "tam-nguyen-cuu-van",
      "van-9",
      "luc-thap-hoa-giap"
    ]
  },
  "thuy-phap-duong-trach": {
    "term": "Thủy Pháp Dương Trạch",
    "han": "陽宅水法",
    "etymology": "Phép xem hướng nước đến, nước tụ và nước thoát đối với nhà ở đô thị",
    "category": "Loan Đầu",
    "short": "Trong đô thị, 'Thủy' bao gồm cả sông hồ tự nhiên (Chân Thủy) lẫn đường phố, dòng xe, khoảng trũng (Hư Thủy).",
    "detail": "Nguyên tắc cốt lõi của Thủy Pháp là nước đến phải uốn lượn êm đềm (Hữu Tình Thủy), hội tụ sáng sạch trước Minh Đường và chảy đi kín đáo. Đường dốc lao thẳng, ngã ba đâm cửa hoặc cống nước hôi thối đều là Vô Tình Thủy / Sát Thủy.",
    "example": "Quan sát hướng dốc thoát nước mưa và chiều lưu thông một chiều của con đường trước mặt tiền nhà phố là bước thực hành Thủy Pháp đô thị.",
    "citation": {
      "classic": "Thủy Long Kinh; Dương Công thủy pháp.",
      "drive": "Tuyển tập số 1 · Bài 4 & Bài 26; Tuyển tập số 15 · Bài 66 & Bài 70; Tuyển tập số 36 · Bài 8."
    },
    "related": [
      "thuy-khau",
      "kim-thanh-hoan-bao",
      "binh-duong-long"
    ]
  },
  "thang-thuy-nhap-duong": {
    "term": "Tứ Thủy Quy Đường",
    "han": "四水歸堂",
    "etymology": "Nước mưa từ bốn mái hiên đều đổ tụ vào khoảng sân giếng trời giữa nhà",
    "category": "Loan Đầu",
    "short": "Đặc trưng kiến trúc nhà thiên tỉnh Huy Châu / Giang Nam (và một số nhà cổ phương Đông): bốn mái dốc gom nước mưa và khí về khoảng thiên tỉnh trung tâm trước khi thoát ra ngoài kín đáo.",
    "detail": "Tứ Thủy Quy Đường kết hợp hài hòa giữa kỹ thuật thu gom nước mưa, làm mát vi khí hậu qua giếng trời và biểu tượng tụ tài giữ lộc. Điều kiện kèm theo là hệ thống thoát nước dưới sân phải thông suốt để không gây ứ đọng ẩm thấp.",
    "example": "Thiết kế giếng trời giữa nhà ống hiện đại có mảng xanh nhỏ và thoát nước tốt là phiên bản tinh gọn của Tứ Thủy Quy Đường.",
    "citation": {
      "classic": "Kiến trúc cổ phương Đông & Dương Trạch Thập Thư.",
      "drive": "Tuyển tập số 15 · Bài 18 & Bài 71; Tuyển tập số 1 · Bài 16."
    },
    "related": [
      "tu-hop-vien",
      "minh-duong",
      "thien-quan-dia-ho"
    ]
  },
  "do-hu-hong-tri-tre": {
    "term": "Đồ Hư Hỏng & Khí Trì Trệ",
    "han": "破敗滯氣",
    "etymology": "Tác động tâm lý và trường khí từ vật dụng vỡ, hỏng, bừa bộn tích tụ lâu ngày",
    "category": "Sát Khí & Hóa Giải",
    "short": "Giữ lại đồ điện hỏng, bát đĩa mẻ, đồng hồ chết pin hoặc nhà cửa bừa bộn kéo dài làm ứ tắc dòng khí và nuôi dưỡng năng lượng trì trệ.",
    "detail": "Tập 21 và Tập 22 dành nhiều bài nhấn mạnh rằng 'dọn dẹp sạch sẽ, sửa hoặc bỏ đồ hư hỏng' là bước phong thủy cơ bản nhất nhưng hiệu quả nhanh nhất. Không gian gọn gàng giúp ánh sáng, không khí lưu thông tốt và giảm gánh nặng thị giác lên não bộ.",
    "example": "Định kỳ mỗi quý dọn sạch gầm giường, kho chứa đồ, thay bóng đèn cháy và bỏ vật dụng hỏng giúp làm mới trường khí ngôi nhà tức thì.",
    "citation": {
      "classic": "Dương Trạch dưỡng sinh hiện đại.",
      "drive": "Tuyển tập số 21 · Bài 75; Tuyển tập số 22 · Bài 3 & Bài 4."
    },
    "related": [
      "tu-khi",
      "sinh-khi",
      "hoa-giai-khong-dung-vat-pham"
    ]
  },
  "xuyen-duong-sat": {
    "term": "Xuyên Đường Sát",
    "han": "穿堂煞",
    "etymology": "Xuyên (đâm thẳng qua) · Đường (gian nhà chính) — khí vào cửa trước thoát thẳng ra cửa sau.",
    "category": "Sát Khí & Hóa Giải",
    "short": "Tên gọi chuẩn cho thế cửa chính thông thẳng một đường tới cửa hậu hoặc ban công lớn đối diện (một số tài liệu gọi tương đương là Xuyên Tâm Sát; nếu 3 cửa thẳng hàng gọi là Tam Môn Thông).",
    "detail": "Theo nguyên lý Tàng Phong Tụ Khí, sinh khí cần đi vòng nhẹ để nuôi dưỡng không gian sống. Nếu cửa trước và cửa sau thẳng tắp trên một trục, gió lùa mạnh khiến tài khí và nhiệt độ trong nhà khó ổn định. Hóa giải chuẩn bằng bình phong, tủ kệ chắn nhẹ, vách lam gỗ hoặc rèm vải vừa tầm để làm chậm dòng khí.",
    "citation": {
      "classic": "Táng Thư (Tàng Phong Tụ Khí); Dương Trạch Thập Thư.",
      "drive": "Tuyển tập số 9 · Bài 37 (tr. 176–180); Tuyển tập số 22 · Bài 29 (tr. 156–160)."
    },
    "example": "Căn hộ chung cư mở cửa hành lang nhìn thông thẳng ra cửa kính ban công phòng khách: dựng vách lam gỗ hoặc tủ giày lửng tạo Huyền Quan lệch trục để làm dịu luồng gió lùa.",
    "related": [
      "huyen-quan",
      "tam-mon-thong",
      "mon-vi"
    ]
  },
  "thop-hau-no-hau": {
    "term": "Thóp Hậu · Nở Hậu",
    "han": "前寬後窄 · 前窄後寬",
    "etymology": "Thóp hậu (phía sau hẹp dần) · Nở hậu (phía sau mở rộng) — hình thái khuôn đất đô thị.",
    "category": "Loan Đầu",
    "short": "Đất nở hậu tụ khí và dễ bố trí công năng về sau; đất thóp hậu dễ làm khí bị ép chặt ở phần hậu cần xử lý bằng kiến trúc.",
    "detail": "Trong nhà ống đô thị Việt Nam, đất méo hoặc thóp hậu không phải 'vô phương cứu chữa'. Kiến trúc sư phong thủy thường 'cắt vuông không gian sinh hoạt chính' bằng cách dùng phần góc vát/hẹp làm giếng trời, tủ âm tường, kho hoặc sân giặt phơi để phòng khách và phòng ngủ vẫn vuông vức tụ khí.",
    "citation": {
      "classic": "Dương Trạch Tam Yếu; Kinh nghiệm Loan Đầu đô thị.",
      "drive": "Tuyển tập số 12 · Bài 95 (tr. 456–460); Tuyển tập số 26 · Bài 41 (tr. 210–214)."
    },
    "example": "Lô đất phố mặt tiền 4,5 m nhưng cuối đất thu hẹp còn 3,2 m: dùng phần vát xéo phía sau làm sân phơi, giếng trời hoặc tủ âm tường để giữ phòng khách và phòng ngủ vuông vức.",
    "related": [
      "gieng-troi",
      "noi-minh-duong",
      "loan-dau"
    ]
  },
  "toa-cat-huong-cat": {
    "term": "Tọa Cát Hướng Cát",
    "han": "坐吉向吉",
    "etymology": "Tọa (vị trí đặt) · Hướng (mặt quay ra) — nguyên tắc đặt không gian tĩnh khí như bàn thờ.",
    "category": "Bát Trạch",
    "short": "Đặt đối tượng tại cung tốt và quay mặt về phương tốt (khác với Bếp dùng Tọa Hung Hướng Cát).",
    "detail": "Với Bàn thờ Gia tiên hoặc bàn làm việc, cả vị trí đặt (Tọa) lẫn hướng quay mặt (Hướng) đều nên tránh các cung sát khí nặng (Ngũ Hoàng, Nhị Hắc, Tuyệt Mệnh) và ưu tiên cung có Sơn Tinh đương vận hoặc Sinh Khí – Thiên Y – Diên Niên, đồng thời đảm bảo lưng tựa tường vững chắc.",
    "citation": {
      "classic": "Bát Trạch Minh Cảnh; Dương Trạch Tam Yếu.",
      "drive": "Tuyển tập số 22 · Bài 44 (tr. 239–243); Tuyển tập số 21 · Bài 61 (tr. 176–178)."
    },
    "example": "Gia chủ Đông Tứ Mệnh đặt bàn thờ tựa lưng vào tường đặc cung Đông (Thiên Y) và quay mặt về hướng Nam (Diên Niên), tránh áp lưng vào tường WC hay bếp.",
    "related": [
      "ban-tho-huong-tho",
      "toa-hung-huong-cat",
      "tu-cat-tu-hung"
    ]
  },
  "kien-tru-thap-nhi-truc": {
    "term": "Kiến Trừ Thập Nhị Trực",
    "han": "建除十二直",
    "etymology": "12 Trực (Kiến, Trừ, Mãn, Bình, Định, Chấp, Phá, Nguy, Thành, Thu, Khai, Bế) tính từ giao hội Địa Chi Tháng (Tiết Khí) và Địa Chi Ngày.",
    "category": "Dịch Lý & Tiết Khí",
    "short": "Hệ thống Trạch Nhật kinh điển của Hiệp Kỷ Biện Phương Thư dùng để phân loại tính chất cát–hung của từng ngày.",
    "detail": "Ngày có Địa Chi trùng Địa Chi tháng Tiết Khí là Trực Kiến, rồi đếm thuận 12 Trực. Nói chung, Trừ, Nguy, Định, Chấp, Thành, Khai dùng được; Kiến, Phá, Bình, Thu, Mãn, Bế nên tránh. Từng việc lại khác nhau: dọn về ở nên chọn Thành, Khai; động thổ nên chọn Định, Thành, Khai và kỵ Kiến, Mãn; khai trương nên chọn Mãn, Thành, Khai. Tháng luôn đổi theo Tiết Khí thiên văn, không theo mùng 1 âm lịch.",
    "citation": {
      "classic": "Hiệp Kỷ Biện Phương Thư: quyển 4 (xếp loại 12 Trực), quyển 10–11 (nên và kỵ theo từng việc).",
      "drive": "Tuyển tập số 26 · Bài 32 (tr. 165–169) & Bài 37 (tr. 189–193)."
    },
    "example": "Tháng Mão (sau Kinh Trập) có ngày Hợi rơi vào Trực Thành (nhóm Nên cho nhập trạch và động thổ), còn ngày Dậu rơi vào Trực Phá (Nguyệt Phá — kỵ mọi việc trọng đại).",
    "related": [
      "trach-nhat",
      "tue-pha-nguyet-pha",
      "nhat-pha"
    ]
  },
  "tue-pha-nguyet-pha": {
    "term": "Tuế Phá · Nguyệt Phá",
    "han": "歲破 · 月破",
    "etymology": "Phá (lục xung phá vỡ) — Địa Chi đối xung trực tiếp với Thái Tuế năm hoặc Địa Chi tháng Tiết Khí.",
    "category": "Dịch Lý & Tiết Khí",
    "short": "Phương vị hoặc ngày xung thẳng với khí đương lệnh của Năm (Tuế Phá) hay Tháng (Nguyệt Phá), đại kỵ động thổ sửa chữa lớn.",
    "detail": "Ví dụ năm Bính Ngọ (2026), Thái Tuế ở phương Nam (Ngọ) thì Tuế Phá ở phương Bắc (Tý); ngày Tý trong năm Ngọ là ngày Tuế Phá. Tương tự, tháng Dần (từ Lập Xuân đến Kinh Trập) thì ngày Thân là Nguyệt Phá (Trực Phá). Khởi công, nhập trạch hay động thổ cần tránh ngày xung thẳng Tọa Sơn ngôi nhà và ngày Tuế Phá – Nguyệt Phá.",
    "citation": {
      "classic": "Hiệp Kỷ Biện Phương Thư.",
      "drive": "Tuyển tập số 19 · Bài 86 (tr. 470–475); Tuyển tập số 21 · Bài 15 (tr. 44–46)."
    },
    "example": "Năm Đinh Mùi (2027) có ngày Sửu là ngày Tuế Phá (xung Mùi); tháng Dần có ngày Thân là ngày Nguyệt Phá (Trực Phá) — cả hai đều loại ngay khi lọc ngày khởi công hoặc nhập trạch.",
    "related": [
      "kien-tru-thap-nhi-truc",
      "thai-tue",
      "nhat-pha"
    ]
  },
  "giao-kiem-sat": {
    "term": "Giao Kiếm Sát",
    "han": "交劍煞",
    "etymology": "Giao (chạm nhau) · Kiếm (binh khí kim loại) — cặp sao 6–7 tương chiến.",
    "category": "Sát Khí & Hóa Giải",
    "short": "Tổ hợp Lục Bạch (6) gặp Thất Xích (7) trong Huyền Không, chủ tranh chấp, va chạm kim khí hoặc hao tài.",
    "detail": "Càn Kim (6) và Đoài Kim (7) cùng hành Kim nhưng khác tính dương–âm nên dễ sinh tương chiến khi thất vận. Hóa giải chuẩn bằng hành Thủy (màu xanh dương dịu, nước tĩnh sạch nếu hợp vị trí) để Kim sinh Thủy tiết sát.",
    "citation": {
      "classic": "Huyền Không Bí Chỉ; Thẩm Thị Huyền Không Học.",
      "drive": "Tuyển tập số 26 · Bài 3 (tr. 20–21); Tuyển tập số 19 · Bài 75 (tr. 411, 413)."
    },
    "example": "Tại cung có cặp sao 6–7 (Lục Bạch gặp Thất Xích) trong Vận 9: giữ khu vực gọn gàng, tránh đặt vật sắc nhọn hoặc máy móc va đập, ưu tiên gam màu xanh dương dịu (Thủy tiết Kim).",
    "related": [
      "huyen-khong-phi-tinh",
      "luc-bach",
      "ngu-hanh-thong-quan"
    ]
  },
  "nhi-ngu-giao-gia": {
    "term": "Nhị Ngũ Giao Gia",
    "han": "二五交加",
    "etymology": "Nhị (Nhị Hắc 2) · Ngũ (Ngũ Hoàng 5) · Giao Gia (chồng chéo hội tụ).",
    "category": "Sát Khí & Hóa Giải",
    "short": "Sát cục nặng khi Nhị Hắc Bệnh Phù gặp Ngũ Hoàng Đại Sát cùng một cung.",
    "detail": "Kinh điển ghi 'Nhị Ngũ giao gia, tất tổn chủ'. Cung có 2–5 đại kỵ động thổ, khoan đục, đặt bếp lửa hay cửa chính; hóa giải chủ lực bằng giữ yên tĩnh tuyệt đối và dùng hành Kim mạnh (trắng, bạc, kim loại tĩnh) để tiết Thổ khí.",
    "citation": {
      "classic": "Tử Bạch Quyết; Thẩm Thị Huyền Không Học.",
      "drive": "Tuyển tập số 24 · Bài 20 & Bài 40 (tr. 215–217)."
    },
    "example": "Cung có cặp 2–5 (Nhị Hắc gặp Ngũ Hoàng): giữ yên tĩnh tuyệt đối, không khoan đục sửa chữa và tránh đèn đỏ/bếp lửa (Hỏa sinh Thổ); chỉ dùng hành Kim tĩnh (vật kim loại đặc, gam trắng/xám) để tiết khí Thổ.",
    "related": [
      "ngu-hoang",
      "nhi-hac",
      "ngu-hanh-thong-quan"
    ]
  },
  "hoi-loc-chi-tai": {
    "term": "Hồi Lộc Chi Tai",
    "han": "回祿之災",
    "etymology": "Hồi Lộc (vị thần lửa cổ đại) — chỉ nguy cơ hỏa hoạn, chập điện của cặp 7–9.",
    "category": "Sát Khí & Hóa Giải",
    "short": "Tổ hợp Cửu Tử Hỏa (9) khắc Thất Xích Kim (7), cảnh báo hỏa hoạn, nóng nảy và bệnh hô hấp.",
    "detail": "Đặc biệt cần lưu ý trong Vận 9 khi Hỏa khí cực vượng. Hóa giải bằng hành Thổ thông quan (màu be/vàng đất, gốm sứ) và kiểm tra kỹ an toàn dây điện, ổ cắm, bếp nhiệt tại cung này.",
    "citation": {
      "classic": "Huyền Không Bí Chỉ.",
      "drive": "Tuyển tập số 19 · Bài 63 (tr. 345); Tuyển tập số 24 · Bài 29 (tr. 160–161: cặp 7–9 và nguy cơ cháy)."
    },
    "example": "Góc nhà có cặp 9–7 (Cửu Tử Hỏa khắc Thất Xích Kim) đặt bếp hoặc ổ điện quá tải: cần rà soát an toàn điện, lắp thiết bị báo khói và tiết chế màu đỏ gắt bằng vật liệu Thổ trung hòa (gốm, đá màu be).",
    "related": [
      "cuu-tu",
      "huyen-khong-phi-tinh",
      "hoa-thieu-trung-cung"
    ]
  },
  "tu-nhat-dong-cung": {
    "term": "Tứ Nhất Đồng Cung",
    "han": "四一同宮",
    "etymology": "Tứ Lục Mộc (4) và Nhất Bạch Thủy (1) tụ cùng một cung.",
    "category": "Huyền Không",
    "short": "Cách cục Văn Xương bậc nhất trong Huyền Không, chủ trí tuệ, thi cử, sáng tác và thanh danh.",
    "detail": "Thủy sinh Mộc hữu tình giúp tư duy mạch lạc, rất hợp bố trí phòng học, phòng làm việc hoặc thư phòng. Chỉ cần giữ sáng sạch, thoáng khí để phát huy cát tính. [Xem mục chính: Nhất Tứ Đồng Cung].",
    "citation": {
      "classic": "Tử Bạch Quyết; Thẩm Thị Huyền Không Học.",
      "drive": "Tuyển tập số 26 · Bài 89 ('Thẩm Trúc Nhưng Giải Thích: Hợp Nhất Tứ Đồng Cung')."
    },
    "example": "Phòng học hoặc góc làm việc rơi vào cung có cặp sao 1–4: giữ bàn sạch sáng, đặt 1–2 chậu cây thủy sinh nhỏ khỏe mạnh để hỗ trợ sự tập trung và sáng tạo.",
    "related": [
      "nhat-tu-dong-cung",
      "van-xuong-vi",
      "nhat-bach"
    ],
    "primaryKey": "nhat-tu-dong-cung"
  },
  "bat-cuu-tuong-phung": {
    "term": "Bát Cửu Tương Phùng",
    "han": "八九相逢",
    "etymology": "Bát Bạch Thổ (8) gặp Cửu Tử Hỏa (9) — Hỏa sinh Thổ hỷ sự.",
    "category": "Huyền Không",
    "short": "Tổ hợp cát lợi chủ hôn hỷ, sinh con, mua nhà đất và tài lộc bền vững trong Vận 9.",
    "detail": "Sao 9 đương vận sinh trợ sao 8 cát tinh tạo trường khí ấm áp, thuận lợi đặt phòng khách, cửa chính hoặc phòng ngủ vợ chồng. Trong Vận 9 (2024–2043), dù sao 8 đã chuyển sang Thoái Khí, việc được sao 9 đương vận sinh trợ vẫn giữ cho cung này rất ấm áp và cát lợi.",
    "citation": {
      "classic": "Thẩm Thị Huyền Không Học.",
      "drive": "Tuyển tập số 24 · Bài 25 (tr. 138: tổ hợp Bát Cửu)."
    },
    "example": "Trong Vận 9, cung có cặp sao 8–9 (Hỏa sinh Thổ, cát tinh tương phùng) rất hợp bố trí phòng khách, phòng sinh hoạt chung hoặc khu vực tiếp khách sáng ấm.",
    "related": [
      "cuu-tu",
      "bat-bach",
      "lenh-tinh"
    ]
  },
  "nhat-luc-cong-tong": {
    "term": "Nhất Lục Cộng Tông",
    "han": "一六共宗",
    "etymology": "Số 1 và 6 cùng nằm phương Bắc trong Hà Đồ — Kim sinh Thủy.",
    "category": "Huyền Không",
    "short": "Tổ hợp 1–6 đồng tông Hà Đồ, chủ trí tuệ sắc bén, uy tín nghề nghiệp và quý nhân nâng đỡ.",
    "detail": "Càn Kim (6) sinh Khảm Thủy (1) rất hợp người làm quản lý, kỹ thuật, nghiên cứu; giữ không gian gọn sạch, ánh sáng vừa phải. Ứng dụng thực tế: đặt góc làm việc hoặc tủ sách tại cung có cặp 1–6, giữ tông màu trắng sáng kết hợp điểm nhấn xanh dương dịu để kích hoạt trí tuệ.",
    "citation": {
      "classic": "Hà Đồ; Huyền Không Bí Chỉ.",
      "drive": "Tuyển tập số 24 · Bài 38; Tuyển tập số 31 · Bài 21."
    },
    "example": "Cung có cặp sao 1–6 (Kim sinh Thủy, hợp Hà Đồ 1–6) phù hợp làm phòng làm việc, thư phòng hoặc khu vực điều hành cần sự điềm tĩnh và kỷ luật.",
    "related": [
      "ha-do",
      "nhat-bach",
      "luc-bach"
    ]
  },
  "moc-hoa-thong-minh": {
    "term": "Mộc Hỏa Thông Minh",
    "han": "木火通明",
    "etymology": "Mộc (3 hoặc 4) sinh Hỏa (9) sáng rõ — chủ sáng tạo và danh tiếng.",
    "category": "Huyền Không",
    "short": "Tổ hợp 3–9 hoặc 4–9 khi sao 9 đương vận, chủ tư duy nhanh nhạy, truyền thông và thương hiệu.",
    "detail": "Trong Vận 9 (2024–2043), cặp 4–9 và 3–9 phát huy rất mạnh cho ngành công nghệ, giáo dục, sáng tạo nội dung và kinh doanh hiện đại.",
    "citation": {
      "classic": "Thẩm Thị Huyền Không Học.",
      "drive": "Tuyển tập số 21 · Bài 2 (tr. 9) & Bài 25 (tr. 73): Mộc sinh Hỏa theo cung bếp, cửa. Phần áp cho cặp sao 3–9, 4–9 là tổng hợp hiện đại."
    },
    "example": "Cung có cặp sao 4–9 (Tốn Mộc sinh Ly Hỏa — đương vận Vận 9): rất lợi cho người làm nghề sáng tạo, giảng dạy hoặc truyền thông khi bố trí bàn làm việc sáng gọn tại cung này.",
    "related": [
      "tam-bich-tu-luc",
      "cuu-tu",
      "van-xuong-vi"
    ]
  },
  "hop-thap-cach": {
    "term": "Hợp Thập Cách",
    "han": "合十格",
    "etymology": "Hợp Thập (cộng lại bằng 10) — Sơn/Hướng Tinh cộng Vận Tinh bằng 10 ở cả 9 cung.",
    "category": "Huyền Không",
    "short": "Cách cục đặc biệt khi mọi cung trong Tinh Bàn đều có tổng Vận Tinh + Sơn (hoặc Hướng) Tinh bằng 10.",
    "detail": "Hợp Thập giúp khí lưu thông thông suốt giữa các cung, tăng cường nhân duyên và khả năng hóa giải xung khắc nếu Loan Đầu bên ngoài cân đối. [Xem mục chính: Hợp Thập (Toàn Bàn Hợp Thập)].",
    "citation": {
      "classic": "Thẩm Thị Huyền Không Học.",
      "drive": "Tuyển tập số 26 · Bài 67 & Bài 90."
    },
    "example": "Một Tinh Bàn có tổng Sơn Tinh + Vận Tinh (hoặc Hướng Tinh + Vận Tinh) ở cả 9 cung đều bằng 10 (như 1+9, 2+8, 3+7, 4+6, 5+5) giúp các phòng trong nhà thông khí dễ hòa hợp.",
    "related": [
      "hop-thap",
      "huyen-khong-phi-tinh",
      "phu-mau-tam-ban-quai",
      "lien-chau-tam-ban-quai"
    ],
    "primaryKey": "hop-thap"
  },
  "phu-mau-tam-ban-quai": {
    "term": "Phụ Mẫu Tam Ban Quái",
    "han": "父母三般卦",
    "etymology": "Ba nhóm số 1–4–7, 2–5–8, 3–6–9 tụ đủ trong từng cung của Tinh Bàn.",
    "category": "Huyền Không",
    "short": "Cách cục quý hiếm khi cả 9 cung đều chứa trọn bộ 1–4–7, 2–5–8 hoặc 3–6–9, chủ thông khí Tam Nguyên.",
    "detail": "Nếu phối hợp được địa hình Loan Đầu rộng đẹp, Phụ Mẫu Tam Ban Quái giúp gia đạo bền vững qua nhiều vận mà ít bị suy thoái đột ngột.",
    "citation": {
      "classic": "Thẩm Thị Huyền Không Học.",
      "drive": "Tuyển tập số 26 · Bài 90 & Bài 94."
    },
    "example": "Mỗi cung trên Tinh Bàn đều hội đủ một trong ba bộ Tam Ban (1–4–7, 2–5–8 hoặc 3–6–9): cách cục quý cần Loan Đầu xung quanh cân đối, sạch thoáng để phát huy.",
    "related": [
      "lien-chau-tam-ban-quai",
      "hop-thap-cach",
      "huyen-khong-phi-tinh"
    ]
  },
  "lien-chau-tam-ban-quai": {
    "term": "Liên Châu Tam Ban Quái",
    "han": "連珠三般卦",
    "etymology": "Liên Châu (chuỗi ngọc liền nhau) — 3 số liên tiếp như 1–2–3, 8–9–1 ở mỗi cung.",
    "category": "Huyền Không",
    "short": "Cách cục cả 9 cung đều gồm 3 sao liên tiếp nhau, chủ vận khí nối tiếp hài hòa.",
    "detail": "Cần địa thế Loan Đầu bình hòa, sạch thoáng để kích hoạt sự kết nối liên hoàn giữa các phòng chức năng. Khi khảo sát nhà gặp cách cục này, hãy giữ lối đi giữa các phòng thông thoáng, tránh ngăn vách kín bưng làm đứt mạch lưu thông khí.",
    "citation": {
      "classic": "Thẩm Thị Huyền Không Học.",
      "drive": "Tuyển tập số 26 · Bài 90 & Bài 94."
    },
    "example": "Mỗi cung trên Tinh Bàn chứa ba số liên tiếp (như 1–2–3, 4–5–6, 7–8–9): tượng trưng khí lưu thông nối tiếp, cần giữ mặt bằng thông thoáng không bị chia cắt bức bí.",
    "related": [
      "phu-mau-tam-ban-quai",
      "hop-thap-cach",
      "huyen-khong-phi-tinh"
    ]
  },
  "chieu-than": {
    "term": "Chiếu Thần",
    "han": "照神",
    "etymology": "Chiếu (soi chiếu hỗ trợ Linh Thần) — phương vị phụ trợ kích hoạt Thủy pháp.",
    "category": "Huyền Không",
    "short": "Phương có nước hoặc khoảng thoáng phụ trợ cho Linh Thần. Trong Vận 9 là Đông Nam (Tốn).",
    "detail": "Cách tính app dùng là lấy số hợp Hà Đồ với Chính Thần: Vận 7 ở Tây Nam (2–7), Vận 8 ở phương Đông (3–8), Vận 9 ở Đông Nam (4–9). Dị bản: có sách lấy hai cung kề Linh Thần, khi đó Vận 9 là Tây Bắc và Đông Bắc. Thực hành trong Vận 9: mở thoáng phía Bắc (Linh Thần) trước, rồi mới tới cửa sổ sáng ở Đông Nam.",
    "citation": {
      "classic": "Thẩm Thị Huyền Không Học.",
      "drive": "Tuyển tập số 22 · Bài 21 (tr. 115) và Tuyển tập số 31 · Bài 88 (tr. 494): Chiếu Thần Vận 7 ở Tây Nam. Dị bản hai cung kề Linh Thần: Tuyển tập số 24 · Bài 18 (tr. 99)."
    },
    "example": "Trong Vận 7 (sao 7) Chiếu Thần ở Tây Nam (hợp số 2–7); suy rộng sang Vận 9 (sao 9), nhiều nhà thực hành tham khảo cung Đông Nam (4–9) làm phương phụ trợ sau Linh Thần Chính Bắc.",
    "related": [
      "chinh-than-linh-than",
      "ha-do",
      "van-9"
    ]
  },
  "lenh-tinh": {
    "term": "Lệnh Tinh (Đương Vận)",
    "han": "令星",
    "etymology": "Lệnh (đang nắm quyền thời vận) — sao trùng số với Vận hiện hành.",
    "category": "Huyền Không",
    "short": "Ngôi sao vượng khí nhất của mỗi chu kỳ 20 năm; từ 2024–2043 Lệnh Tinh là Cửu Tử (9).",
    "detail": "Mọi bố cục phòng khách, cửa chính, bàn làm việc trong Vận 9 đều ưu tiên đón vị trí có Lệnh Tinh 9 và Sinh Khí Tinh 1. Trên Tinh Bàn Vận 9, vị trí chứa Hướng Tinh 9 là ưu tiên số 1 cho cửa chính/phòng khách, còn vị trí chứa Sơn Tinh 9 ưu tiên cho phòng ngủ/bàn thờ. Khi Lệnh Tinh nằm ở Trung Cung của bàn gốc thì gọi là nhập tù: khí bí ở giữa nhà.",
    "citation": {
      "classic": "Thẩm Thị Huyền Không Học.",
      "drive": "Tuyển tập số 15 · Bài 91; Tuyển tập số 24 · Bài 16 & Bài 41."
    },
    "example": "Từ 04/02/2024 đến 2043 thuộc Hạ Nguyên Vận 9, nên sao Cửu Tử (9) là Lệnh Tinh đương vận, kế tiếp là Nhất Bạch (1) đóng vai trò Sinh Khí.",
    "related": [
      "van-9",
      "cuu-tu",
      "tien-khi-thoai-khi"
    ]
  },
  "tien-khi-thoai-khi": {
    "term": "Tiến Khí · Thoái Khí",
    "han": "進氣 · 退氣",
    "etymology": "Tiến Khí (sao sắp tới vận, đang lên) · Thoái Khí (sao vừa qua vận, đang giảm dần).",
    "category": "Huyền Không",
    "short": "Trong Vận 9: sao 1 là Sinh Khí, sao 2 là Tiến Khí đang lên; còn sao 8 là Thoái Khí giảm dần.",
    "detail": "Hiểu rõ Tiến–Thoái giúp chọn nhà có tầm nhìn 15–20 năm, không chỉ nhìn vào hào quang đã qua của Vận 8. Ví dụ khi mua nhà năm 2026, ưu tiên nhà vượng sao 9 và sao 1 sẽ bền khí đến năm 2043 thay vì chọn nhà chỉ mạnh ở sao 8 đã qua vận. [Xem mục chính: Tiến Thần & Thoái Thần].",
    "citation": {
      "classic": "Thẩm Thị Huyền Không Học.",
      "drive": "Tuyển tập số 24 · Bài 16, Bài 20 & Bài 41."
    },
    "example": "Sang Vận 9 (2024–2043), sao 1 (Nhất Bạch) là Tiến Khí/Sinh Khí đang đi lên, còn sao 8 (Bát Bạch) đã chuyển sang Thoái Khí nên không còn là sao tài chính số 1 như thời 2004–2023.",
    "related": [
      "tien-than-thoai-than",
      "lenh-tinh",
      "van-9",
      "bat-bach"
    ],
    "primaryKey": "tien-than-thoai-than"
  },
  "ha-quai-the-quai": {
    "term": "Hạ Quái · Thế Quái",
    "han": "下卦 · 替卦",
    "etymology": "Hạ Quái (lập bàn chính hướng, lệch ≤3°) · Thế Quái (kiêm hướng, lệch trên 3° đến dưới 6°, phải thay số khởi phi).",
    "category": "Huyền Không",
    "short": "Hai phương pháp lập Tinh Bàn tùy độ lệch tâm Sơn: lệch ≤3° dùng Hạ Quái, lệch trên 3° đến dưới 6° dùng Thế Quái.",
    "detail": "Công cụ Tinh Bàn của Kham Dư tự động tính chính xác bảng Thế Quái 24 Sơn của Thẩm Trúc Nhưng khi bạn nhập độ số La Kinh. Người mới nên đo La Kinh 3 lần lấy trung bình; chỉ cần lệch quá 3° so với tâm Sơn (ví dụ 183.5°) là công cụ Tinh Bàn sẽ tự chuyển sang bảng Thế Quái. Riêng sao 5 không có sao thế: khi Vận Tinh ở Tọa hoặc Hướng là 5 thì vẫn đưa 5 vào Trung Cung.",
    "citation": {
      "classic": "Thẩm Thị Huyền Không Học (Khởi Tinh Quyết).",
      "drive": "Tuyển tập số 19 (tr. 297, 299, 437); Tuyển tập số 26 (tr. 353)."
    },
    "example": "Đo hướng nhà được 180° (chính Ngọ, lệch 0° ≤ 3°) thì lập Hạ Quái; nếu đo được 183,5° (Ngọ kiêm Đinh, lệch 3,5° > 3°) thì lập Thế Quái bằng công cụ Tinh Bàn.",
    "related": [
      "phan-kim",
      "tieu-khong-vong",
      "dai-khong-vong"
    ]
  },
  "tieu-khong-vong": {
    "term": "Tiểu Không Vong",
    "han": "小空亡",
    "etymology": "Đường ranh giới giữa hai Sơn trong cùng một Quái (ví dụ giữa Nhâm và Tý).",
    "category": "Huyền Không",
    "short": "Vùng giao thoa hẹp (±1.5°) giữa hai Sơn cùng Quái, làm khí hướng kém thuần khiết.",
    "detail": "Khi đo cửa chính rơi đúng Tiểu Không Vong, nên kiểm tra lại La Kinh 3 lần hoặc điều chỉnh nhẹ góc cánh cửa nếu đang xây mới. Khi đi xem nhà phố hoặc chung cư có độ số sát mép Tiểu Không Vong, hãy đo lại cách xa khung cửa sắt tối thiểu 2 m, tốt nhất 3 m (lùi thêm 1 m số không đổi là đạt) để loại trừ sai số từ trường.",
    "citation": {
      "classic": "Thẩm Thị Huyền Không Học.",
      "drive": "Tuyển tập số 9 · Bài 61; Tuyển tập số 31 · Bài 86."
    },
    "example": "Đo hướng cửa chính rơi vào 186,5° (lệch 6,5° khỏi tâm Ngọ 180°, giáp ranh Ngọ–Đinh): cần đo lại cách cửa sắt tối thiểu 2–3 m; nếu nhà xây mới nên xoay nhẹ góc cửa vào trong ±3°.",
    "related": [
      "dai-khong-vong",
      "ha-quai-the-quai",
      "phan-kim"
    ]
  },
  "dai-khong-vong": {
    "term": "Đại Không Vong (Xuất Quái)",
    "han": "大空亡 · 出卦",
    "etymology": "Đường ranh giới giữa hai Quái khác nhau (ví dụ giữa Khảm Bắc và Cấn Đông Bắc).",
    "category": "Huyền Không",
    "short": "Vùng ranh giới âm–dương hỗn tạp giữa hai Quái trên La Kinh, đại kỵ khi định hướng nhà.",
    "detail": "Nhà phạm Đại Không Vong thường có khí trường bất ổn, dễ sinh tâm lý hoang mang hoặc khó tụ tài; cần đo đạc rất kỹ để tránh khi thiết kế. [Xem mục chính: Xuất Quái & Đại Không Vong].",
    "citation": {
      "classic": "Thẩm Thị Huyền Không Học.",
      "drive": "Tuyển tập số 9 · Bài 61; Tuyển tập số 31 · Bài 86."
    },
    "example": "Đo hướng rơi vào 202,5° ± 1,5° (ranh giới giữa quẻ Ly và quẻ Khôn): thuộc Đại Không Vong/Xuất Quái, phải đo kiểm tra lại cẩn thận và không luận Tinh Bàn theo bàn kiêm quẻ đó.",
    "related": [
      "tieu-khong-vong",
      "xuat-quai-khong-vong",
      "phan-kim"
    ],
    "primaryKey": "xuat-quai-khong-vong"
  },
  "bat-thuan-quai": {
    "term": "Bát Thuần Quái",
    "han": "八純卦",
    "etymology": "Tám quẻ thuần (Càn, Khôn, Chấn, Tốn, Khảm, Ly, Cấn, Đoài) trong Kinh Dịch.",
    "category": "Dịch Lý & Tiết Khí",
    "short": "Tám quẻ gốc nền tảng của Bát Quái Tiên Thiên và Hậu Thiên dùng trong toàn bộ hệ thống Phong Thủy.",
    "detail": "Mỗi quẻ ứng với một phương vị, một hành Ngũ Hành, một thành viên gia đình và một bộ phận cơ thể để luận giải Dương Trạch. Bạn có thể chạm trực tiếp vào từng quẻ trên Vòng tròn Hậu Thiên Bát Quái (Bản đồ Nhập môn) để thuộc nhanh hướng, hành và thành viên gia đình.",
    "citation": {
      "classic": "Chu Dịch (Thuyết Quái Truyện).",
      "drive": "Tuyển tập số 5 · Bài 17 & Bài 19; Tuyển tập số 24 · Bài 38."
    },
    "example": "Tám quẻ thuần (Càn, Khôn, Chấn, Tốn, Khảm, Ly, Cấn, Đoài) tương ứng 8 phương chính trên La Kinh và là gốc phân chia Đông Tứ – Tây Tứ trong Bát Trạch.",
    "related": [
      "bat-trach",
      "dong-tay-tu-trach",
      "lac-thu"
    ]
  },
  "thien-can": {
    "term": "Thiên Can (Thập Can)",
    "han": "天干",
    "etymology": "10 ký hiệu chu kỳ trời: Giáp, Ất, Bính, Đinh, Mậu, Kỷ, Canh, Tân, Nhâm, Quý.",
    "category": "Dịch Lý & Tiết Khí",
    "short": "Hệ đếm 10 yếu tố phối với Ngũ Hành Âm Dương dùng trong lịch Can Chi và 24 Sơn.",
    "detail": "Giáp Ất Mộc, Bính Đinh Hỏa, Mậu Kỷ Thổ, Canh Tân Kim, Nhâm Quý Thủy; trong 24 Sơn có 8 Thiên Can (trừ Mậu Kỷ ở Trung Cung). Khi đọc 24 Sơn trên La Kinh, 8 Thiên Can (Giáp, Ất, Bính, Đinh, Canh, Tân, Nhâm, Quý) luôn nằm kẹp hai bên 4 phương chính Đông–Tây–Nam–Bắc.",
    "citation": {
      "classic": "Hiệp Kỷ Biện Phương Thư.",
      "drive": "Tuyển tập số 19 · Bài 86 (tr. 470–475); Tuyển tập số 24 · Bài 44."
    },
    "example": "10 Thiên Can (Giáp, Ất, Bính, Đinh, Mậu, Kỷ, Canh, Tân, Nhâm, Quý) ghép với 12 Địa Chi tạo tên năm/tháng/ngày như Bính Ngọ 2026 hay Đinh Mùi 2027, và 8 Can (trừ Mậu, Kỷ) góp mặt trong 24 Sơn.",
    "related": [
      "dia-chi",
      "luc-thap-hoa-giap",
      "hai-muoi-bon-son"
    ]
  },
  "dia-chi": {
    "term": "Địa Chi (Thập Nhị Chi)",
    "han": "地支",
    "etymology": "12 ký hiệu chu kỳ đất: Tý, Sửu, Dần, Mão, Thìn, Tỵ, Ngọ, Mùi, Thân, Dậu, Tuất, Hợi.",
    "category": "Dịch Lý & Tiết Khí",
    "short": "Hệ đếm 12 yếu tố biểu thị 12 tháng Tiết Khí, 12 canh giờ và 12 phương vị chính trên La Kinh.",
    "detail": "Quan hệ Xung – Hợp – Hình – Hại giữa các Địa Chi là nền tảng để lọc ngày Nhập trạch, Động thổ và kiểm tra Tam Sát. Ví dụ năm Bính Ngọ 2026 có Địa Chi Ngọ ở phương Nam, nên phương đối xung là Tý (phương Bắc) trở thành phương Tuế Phá cần tránh động thổ.",
    "citation": {
      "classic": "Hiệp Kỷ Biện Phương Thư.",
      "drive": "Tuyển tập số 19 · Bài 86 (tr. 470–475); Tuyển tập số 26 · Bài 32."
    },
    "example": "12 Địa Chi (Tý đến Hợi) xác định phương vị 12 sơn chính trên La Kinh, chu kỳ 12 tháng Tiết Khí và các quan hệ Lục Xung, Tam Hợp, Tam Sát khi xem Trạch Nhật.",
    "related": [
      "thien-can",
      "luc-xung",
      "tam-hop"
    ]
  },
  "luc-thap-hoa-giap": {
    "term": "Lục Thập Hoa Giáp",
    "han": "六十花甲",
    "etymology": "Phối 10 Thiên Can với 12 Địa Chi tạo thành chu kỳ 60 đơn vị (từ Giáp Tý đến Quý Hợi).",
    "category": "Dịch Lý & Tiết Khí",
    "short": "Chu kỳ 60 năm, 60 tháng, 60 ngày dùng xuyên suốt trong lịch pháp Đông phương và Trạch Nhật.",
    "detail": "Công cụ Trạch Nhật trong Kham Dư tính Can Chi Ngày trực tiếp từ Số Ngày Julian (JDN) chuẩn thiên văn cho mọi ngày từ năm 1900 đến 2100. [Xem mục chính: Lục Thập Hoa Giáp (60 Năm)].",
    "citation": {
      "classic": "Hiệp Kỷ Biện Phương Thư.",
      "drive": "Tuyển tập số 5 · Bài 96; Tuyển tập số 24 · Bài 43."
    },
    "example": "Chu kỳ 60 năm từ Giáp Tý đến Quý Hợi: một Nguyên trong Tam Nguyên Cửu Vận đúng bằng 1 vòng Lục Thập Hoa Giáp (60 năm = 3 Vận × 20 năm).",
    "related": [
      "luc-thap-giap-ty",
      "thien-can",
      "dia-chi",
      "tam-nguyen-cuu-van-chu-ky"
    ],
    "primaryKey": "luc-thap-giap-ty"
  },
  "luc-xung": {
    "term": "Lục Xung",
    "han": "六沖",
    "etymology": "6 cặp Địa Chi đối diện 180° trên vòng tròn: Tý–Ngọ, Sửu–Mùi, Dần–Thân, Mão–Dậu, Thìn–Tuất, Tỵ–Hợi.",
    "category": "Dịch Lý & Tiết Khí",
    "short": "Quan hệ đối xung trực tiếp giữa hai phương vị hoặc hai ngày/năm, tạo biến động mạnh.",
    "detail": "Trong Trạch Nhật, ngày có Địa Chi Lục Xung với Tọa Sơn ngôi nhà (Xung Sơn) hoặc tuổi chủ lễ đều cần tránh khi khởi công, nhập trạch.",
    "citation": {
      "classic": "Hiệp Kỷ Biện Phương Thư.",
      "drive": "Tuyển tập số 21 · Bài 15 (tr. 44–46); Tuyển tập số 26 · Bài 37."
    },
    "example": "6 cặp đối xung 180° (Tý–Ngọ, Sửu–Mùi, Dần–Thân, Mão–Dậu, Thìn–Tuất, Tỵ–Hợi): nhà Tọa Tý (Bắc) kỵ động thổ vào ngày Ngọ vì phạm Lục Xung trực diện với Tọa sơn.",
    "related": [
      "dia-chi",
      "tue-pha-nguyet-pha",
      "nhat-pha"
    ]
  },
  "tam-hop": {
    "term": "Tam Hợp",
    "han": "三合",
    "etymology": "4 bộ ba Địa Chi hợp thành cục Ngũ Hành: Thân–Tý–Thìn (Thủy), Dần–Ngọ–Tuất (Hỏa), Tỵ–Dậu–Sửu (Kim), Hợi–Mão–Mùi (Mộc).",
    "category": "Dịch Lý & Tiết Khí",
    "short": "Quan hệ hòa hợp hỗ trợ mạnh giữa 3 Địa Chi, dùng trong chọn ngày và định phương Tam Sát.",
    "detail": "Ví dụ bộ Hợi–Mão–Mùi hợp Mộc cục phương Đông nên phương đối diện là Tây (Thân–Dậu–Tuất) trở thành phương Tam Sát của năm/tháng đó.",
    "citation": {
      "classic": "Hiệp Kỷ Biện Phương Thư.",
      "drive": "Tuyển tập số 5 · Bài 45; Tuyển tập số 26 · Bài 75."
    },
    "example": "Bốn cục Tam Hợp (Thân–Tý–Thìn Thủy, Dần–Ngọ–Tuất Hỏa, Tỵ–Dậu–Sửu Kim, Hợi–Mão–Mùi Mộc) là cơ sở suy ra phương vị Tam Sát từng năm (ví dụ năm Dần–Ngọ–Tuất thì Tam Sát ở Bắc).",
    "related": [
      "dia-chi",
      "tam-sat",
      "luc-hop"
    ]
  },
  "luc-hop": {
    "term": "Lục Hợp",
    "han": "六合",
    "etymology": "6 cặp Địa Chi hòa hợp: Tý–Sửu, Dần–Hợi, Mão–Tuất, Thìn–Dậu, Tỵ–Thân, Ngọ–Mùi.",
    "category": "Dịch Lý & Tiết Khí",
    "short": "Quan hệ kết hợp êm dịu giữa hai Địa Chi, thường dùng làm điểm cộng khi chọn ngày an cư, cưới hỏi.",
    "detail": "Ngày Lục Hợp với Tọa Sơn hoặc bản mệnh gia chủ giúp giảm xung động và tăng tính ổn định cho buổi lễ. Trong công cụ Trạch Nhật, ưu tiên ngày vừa đắc Trực cát (Thành, Khai, Định) vừa Lục Hợp với Tọa Sơn ngôi nhà sẽ giúp buổi lễ diễn ra êm thuận.",
    "citation": {
      "classic": "Hiệp Kỷ Biện Phương Thư.",
      "drive": "Tuyển tập số 21 · Bài 17 (tr. 50–52); Tuyển tập số 26 · Bài 44."
    },
    "example": "Sáu cặp hòa hợp (Tý–Sửu, Dần–Hợi, Mão–Tuất, Thìn–Dậu, Tỵ–Thân, Ngọ–Mùi) thường được tham khảo thêm khi chọn ngày/giờ sau khi đã vượt qua các tầng lọc kỵ Xung Sơn, Tuế Phá và Nguyệt Phá.",
    "related": [
      "tam-hop",
      "luc-xung",
      "trach-nhat"
    ]
  },
  "thien-duc-nguyet-duc": {
    "term": "Thiên Đức · Nguyệt Đức",
    "han": "天德 · 月德",
    "etymology": "Hai cát thần hàng đầu trong Hiệp Kỷ Biện Phương Thư có năng lực hóa giải nhiều hung sát nhỏ.",
    "category": "Dịch Lý & Tiết Khí",
    "short": "Ngày có Thiên Can/Địa Chi đắc Thiên Đức hoặc Nguyệt Đức theo từng tháng Tiết Khí, rất quý trong Trạch Nhật.",
    "detail": "Cổ thư coi Thiên–Nguyệt Nhị Đức là phúc thần bậc nhất; tuy nhiên vẫn không được dùng để liều lĩnh phạm vào ngày Tuế Phá hay Xung thẳng Tọa Sơn.",
    "citation": {
      "classic": "Hiệp Kỷ Biện Phương Thư.",
      "drive": "Tuyển tập số 19 · Bài 86 (tr. 470–475); Tuyển tập số 26 · Bài 32."
    },
    "example": "Tháng Dần có Thiên Đức ở Đinh, Nguyệt Đức ở Bính: là sao cát bổ trợ tốt, nhưng nếu ngày đó trùng Nguyệt Phá hoặc Xung Tọa Sơn thì vẫn phải loại bỏ trước.",
    "related": [
      "trach-nhat",
      "kien-tru-thap-nhi-truc",
      "tue-pha-nguyet-pha"
    ]
  },
  "nhat-pha": {
    "term": "Nhật Phá",
    "han": "日破",
    "etymology": "Nhật (ngày) · Phá (xung vỡ) — giờ có Địa Chi xung thẳng với Địa Chi của ngày.",
    "category": "Dịch Lý & Tiết Khí",
    "short": "Giờ xung với Chi của ngày. Dùng khi chọn giờ, không phải khi chọn ngày.",
    "detail": "Hiệp Kỷ xếp Nhật Phá vào nhóm thần sát của giờ, tính từ Chi ngày: ngày Thân thì giờ Dần (3–5h) là Nhật Phá, ngày Tý thì giờ Ngọ (11–13h). Đừng nhầm với Nguyệt Phá là ngày xung Chi tháng, hay Tuế Phá là ngày hoặc phương xung Chi năm. Công cụ Trạch Nhật mới chấm tới ngày, nên giờ Nhật Phá bạn tự tránh. [Xem mục chính: Giờ Nhật Phá].",
    "citation": {
      "classic": "Hiệp Kỷ Biện Phương Thư: quyển 7 và quyển 9 (thần sát của giờ khởi từ Chi ngày).",
      "drive": "Tuyển tập số 21 · Bài 15 (tr. 44–46); Tuyển tập số 26 · Bài 37."
    },
    "example": "Chọn ngày Đinh Hợi (09/03/2027) để nhập trạch thì phải tránh khung giờ Tỵ (09:00–11:00) vì Tỵ xung Hợi (giờ Nhật Phá), ưu tiên giờ Mão (05–07h) hoặc giờ Thìn (07–09h).",
    "related": [
      "gio-nhat-pha",
      "luc-xung",
      "tue-pha-nguyet-pha",
      "trach-nhat"
    ],
    "primaryKey": "gio-nhat-pha"
  },
  "hoang-dao-hac-dao": {
    "term": "Ngày Hoàng Đạo · Hắc Đạo",
    "han": "黃道 · 黑道",
    "etymology": "Hệ 12 thần sát dân gian (Thanh Long, Minh Đường, Thiên Hình...) xoay theo tháng.",
    "category": "Dịch Lý & Tiết Khí",
    "short": "Hệ phân loại ngày phổ biến trong lịch vạn niên, nhưng xếp sau Kiến Trừ 12 Trực và Xung Tọa Sơn.",
    "detail": "Hiệp Kỷ Biện Phương Thư lưu ý không nên mê tín chọn đại một ngày 'Hoàng Đạo' nếu ngày đó phạm Nguyệt Phá hay xung thẳng Tọa Sơn ngôi nhà.",
    "citation": {
      "classic": "Hiệp Kỷ Biện Phương Thư.",
      "drive": "Tuyển tập số 26 · Bài 32 (tr. 165–169) & Bài 44 (tr. 225–230)."
    },
    "example": "Một ngày ghi 'Hoàng Đạo' trên lịch vạn niên nhưng rơi vào ngày Ngọ vẫn bị loại đối với nhà Tọa Tý vì phạm Xung Tọa Sơn — luôn lọc theo hệ Trạch Nhật chính tông trước.",
    "related": [
      "kien-tru-thap-nhi-truc",
      "trach-nhat",
      "tue-pha-nguyet-pha"
    ]
  },
  "hai-muoi-bon-tiet-khi": {
    "term": "Nhị Thập Tứ Tiết Khí",
    "han": "二十四節氣",
    "etymology": "24 mốc chia quỹ đạo Mặt Trời (mỗi mốc cách 15° kinh độ hoàng đạo), gồm 12 Tiết và 12 Khí.",
    "category": "Dịch Lý & Tiết Khí",
    "short": "Cơ sở thiên văn chính xác để phân định 12 tháng Phong Thủy và thời điểm chuyển năm (Lập Xuân).",
    "detail": "Mọi phép tính Quái Mệnh, Lưu Niên, Lưu Nguyệt Phi Tinh và Trực Kiến Trừ đều căn cứ vào 12 Tiết (Lập Xuân, Kinh Trập, Thanh Minh...) chứ không theo mùng 1 âm lịch. [Xem mục chính: Tiết Lập Xuân & 24 Tiết Khí].",
    "citation": {
      "classic": "Hiệp Kỷ Biện Phương Thư.",
      "drive": "Tuyển tập số 19 · Bài 86; Tuyển tập số 26 · Bài 20; Tuyển tập số 36 · Bài 49."
    },
    "example": "Ngày 01/02/2027 dù đã qua Tết Dương lịch nhưng chưa tới Lập Xuân (04/02/2027 lúc 08:43) nên vẫn tính thuộc năm Bính Ngọ 2026 trong cả Quái Mệnh, Lưu Niên và Trạch Nhật.",
    "related": [
      "lap-xuan",
      "dong-chi-ha-chi",
      "xuan-phan-thu-phan"
    ],
    "primaryKey": "lap-xuan"
  },
  "dong-chi-ha-chi": {
    "term": "Đông Chí · Hạ Chí",
    "han": "冬至 · 夏至",
    "etymology": "Đông Chí (~21–22/12, Nhất Dương sinh) · Hạ Chí (~21/6, Nhất Âm sinh).",
    "category": "Dịch Lý & Tiết Khí",
    "short": "Hai điểm cực trị của chu kỳ Mặt Trời trong năm, đánh dấu sự chuyển đổi Dương sinh và Âm sinh.",
    "detail": "Là mốc quan trọng để quan sát góc chiếu nắng mùa đông – mùa hè khi thiết kế mái hiên, lam che nắng và thông gió cho ngôi nhà. Tại Việt Nam, mái hiên vươn ngang hiệu quả nhất cho mặt tiền hướng Nam (khi nắng trưa ở góc cao); riêng hướng Tây nắng xuống thấp dần về chiều nên mái ngang che kém, cần dùng lam đứng, cửa chớp hoặc cây/mành che di động.",
    "citation": {
      "classic": "Chu Dịch; Lịch Pháp Cổ Điển.",
      "drive": "Tuyển tập số 26 · Bài 20; Tuyển tập số 36 · Bài 49."
    },
    "example": "Khi thiết kế mặt tiền nhà phố hướng Nam tại Việt Nam, tính độ vươn mái hiên ngang theo góc nắng trưa Hạ Chí (~21/6) giúp che nắng hè mà vẫn đón nắng ấm mùa đông (Đông Chí ~21/12).",
    "related": [
      "hai-muoi-bon-tiet-khi",
      "xuan-phan-thu-phan",
      "vi-khi-hau-nha-o"
    ]
  },
  "xuan-phan-thu-phan": {
    "term": "Xuân Phân · Thu Phân",
    "han": "春分 · 秋分",
    "etymology": "Hai thời điểm ngày và đêm dài bằng nhau (~20/3 và ~23/9), Âm Dương quân bình.",
    "category": "Dịch Lý & Tiết Khí",
    "short": "Mốc cân bằng Âm Dương giữa mùa Xuân và mùa Thu (ngày và đêm dài xấp xỉ nhau); điều kiện thời tiết xây dựng khác nhau tùy vùng miền Việt Nam.",
    "detail": "Thường được ứng dụng để hiệu chỉnh độ chiếu sáng tự nhiên ở hướng Đông – Tây của công trình. Cần lưu ý đặc thù khí hậu từng vùng tại Việt Nam: cuối tháng 9 (quanh Thu Phân) là cao điểm mùa mưa bão ở miền Trung, còn tháng 3 (quanh Xuân Phân) miền Bắc hay có nồm ẩm, nên chọn thời điểm khởi công và kiểm tra thông gió theo thời tiết địa phương thay vì áp cứng một mốc chung.",
    "citation": {
      "classic": "Hiệp Kỷ Biện Phương Thư.",
      "drive": "Tuyển tập số 26 · Bài 20; Tuyển tập số 36 · Bài 49."
    },
    "example": "Quan sát hướng chiếu nắng lúc 8h sáng và 16h chiều quanh Xuân Phân (~20/3) để đánh giá mức độ nắng xiên Đông–Tây, đồng thời cân nhắc lịch mưa bão miền Trung nếu thi công quanh Thu Phân (~23/9).",
    "related": [
      "hai-muoi-bon-tiet-khi",
      "dong-chi-ha-chi",
      "vi-khi-hau-nha-o"
    ]
  },
  "noi-minh-duong": {
    "term": "Nội Minh Đường",
    "han": "內明堂",
    "etymology": "Khoảng không gian sáng thoáng ngay bên trong cửa chính (tiền sảnh / phòng khách).",
    "category": "Loan Đầu",
    "short": "Nơi tụ khí đầu tiên bên trong ngôi nhà; cần gọn gàng, sáng sủa và không chất đồ bừa bộn.",
    "detail": "Nội Minh Đường rộng thoáng giúp sinh khí vào nhà có chỗ dừng tụ trước khi tỏa đều sang các phòng ngủ và khu bếp. Mẹo 0 đồng hiệu quả nhất: cất gọn giày dép vào tủ kín, bỏ đồ cũ chắn lối và bật đèn ánh sáng ấm tại tiền sảnh để mở rộng Nội Minh Đường.",
    "citation": {
      "classic": "Táng Thư; Dương Trạch Tam Yếu.",
      "drive": "Tuyển tập số 1 · Bài 4 (tr. 20) & Bài 14; Tuyển tập số 9 · Bài 65."
    },
    "example": "Giữ tiền sảnh sau cửa chính căn hộ rộng tối thiểu 1,2–1,5 m, tủ giày đóng cánh kín và đèn ánh sáng ấm 3000K để luồng khí vào nhà lắng dịu trước khi tỏa sang phòng khách.",
    "related": [
      "minh-duong",
      "ngoai-minh-duong",
      "huyen-quan"
    ]
  },
  "ngoai-minh-duong": {
    "term": "Ngoại Minh Đường",
    "han": "外明堂",
    "etymology": "Khoảng sân, công viên, mặt hồ hoặc đường rộng thoáng ngay trước mặt tiền ngôi nhà.",
    "category": "Loan Đầu",
    "short": "Khoảng trống đón ánh sáng và gió trời bên ngoài mặt tiền hoặc trước ban công chung cư.",
    "detail": "Nhà có Ngoại Minh Đường rộng mở, không bị cao ốc áp sát che chắn tầm nhìn luôn có lợi thế lớn về vi khí hậu lẫn tài khí. Khi đi xem chung cư hoặc nhà phố lần đầu, hãy kiểm tra kỹ Ngoại Minh Đường xem có bị cao ốc bên cạnh che kín ánh sáng tự nhiên hay không.",
    "citation": {
      "classic": "Táng Thư; Hám Long Kinh.",
      "drive": "Tuyển tập số 1 · Bài 4 (tr. 20); Tuyển tập số 15 · Bài 24; Tuyển tập số 36 · Bài 42."
    },
    "example": "Nhà phố có khoảng lùi sân trước 2–3 m nhìn ra công viên nhỏ hoặc mặt đường thoáng êm (không bị cột điện hay tường cao áp sát ngay cửa) là có Ngoại Minh Đường tốt.",
    "related": [
      "minh-duong",
      "noi-minh-duong",
      "chu-tuoc"
    ]
  },
  "gieng-troi": {
    "term": "Giếng Trời (Thiên Tỉnh)",
    "han": "天井",
    "etymology": "Khoảng thông tầng mở lên mái giúp lấy sáng tự nhiên và hút gió đối lưu theo hiệu ứng ống khói.",
    "category": "Loan Đầu",
    "short": "Giải pháp 'lá phổi' sống còn cho nhà ống mặt tiền hẹp để đưa sinh khí và ánh sáng vào tận hậu trạch.",
    "detail": "Nên thiết kế mái kính có khe thoát khí hở (kèm lưới chắn côn trùng và chống hắt mưa) để khí nóng thoát lên trên, tránh biến giếng trời thành hộp kính giữ nhiệt. Cảnh báo an toàn cháy: khi có hỏa hoạn ở tầng 1, khói độc cũng bốc nhanh theo trục giếng trời–cầu thang; bắt buộc có cửa ngăn cháy/ngăn khói ngăn khu để xe với cầu thang, đầu báo khói mỗi tầng và lối thoát nạn thứ hai qua ban công hoặc mái.",
    "citation": {
      "classic": "Dương Trạch Tam Yếu; Kiến trúc nhiệt đới Việt Nam.",
      "drive": "Tuyển tập số 22 · Bài 25 (tr. 135–139)."
    },
    "example": "Nhà ống 4×16 m cắt 1,2 m cuối nhà làm giếng trời thông tầng có khe thoát gió trên mái kính: khí tươi tự hút sâu vào bếp, đồng thời lắp cửa ngăn khói khu để xe tầng 1 và đầu báo khói mỗi tầng.",
    "related": [
      "vi-khi-hau-nha-o",
      "trung-cung",
      "thop-hau-no-hau"
    ]
  },
  "ap-dinh-sat": {
    "term": "Áp Đỉnh Sát (Xà Ngang Đè)",
    "han": "橫樑壓頂",
    "etymology": "Hoành Lương (dầm ngang) · Áp Đỉnh (đè lên đỉnh đầu).",
    "category": "Sát Khí & Hóa Giải",
    "short": "Dầm bê tông lớn chạy ngang ngay trên giường ngủ, bàn làm việc, ghế sofa hoặc bàn thờ.",
    "detail": "Tạo cảm giác nặng nề thị giác và áp lực tâm lý khi nghỉ ngơi lâu dài. Hóa giải đơn giản bằng dịch giường/bàn ra khỏi trục dầm hoặc đóng trần thạch cao phẳng che dầm. [Xem mục chính: Xà Ngang Áp Đỉnh].",
    "citation": {
      "classic": "Dương Trạch Tam Yếu.",
      "drive": "Tuyển tập số 22 · Bài 1 (tr. 8–13); Tuyển tập số 19 · Bài 14 (tr. 75–79)."
    },
    "example": "Giường ngủ bị dầm bê tông chạy ngang đầu giường: nếu dầm sát tường và hẹp <40 cm có thể kê tủ đầu giường đẩy đầu ra khỏi mép dầm; nếu dầm giữa giường thì xoay giường hoặc đóng trần thạch cao phẳng.",
    "related": [
      "xa-ngang-ap-dinh",
      "chu-phong",
      "hoa-giai-khong-dung-vat-pham"
    ],
    "primaryKey": "xa-ngang-ap-dinh"
  },
  "thuong-sat-hanh-lang": {
    "term": "Thương Sát (Hành Lang Dài)",
    "han": "槍煞",
    "etymology": "Thương (ngọn giáo đâm thẳng) — hành lang thẳng dài đâm trực diện vào cửa căn hộ.",
    "category": "Sát Khí & Hóa Giải",
    "short": "Biến thể nội bộ của Lộ Xung trong chung cư/văn phòng khi cửa mở ngay cuối hành lang dài.",
    "detail": "Hóa giải bằng tạo Huyền Quan (vách lam/tủ đệm bên trong cửa), giữ ánh sáng tiền sảnh ấm áp và lắp gioăng cách âm cửa chính. Tuyệt đối không treo gương bát quái ngoài cửa hành lang chung cư; chỉ cần dựng tủ đệm Huyền Quan bên trong và giữ sảnh sáng là hóa giải êm đẹp.",
    "citation": {
      "classic": "Dương Trạch Thập Thư.",
      "drive": "Tổng hợp hiện đại (không có bài riêng trong 12 tập đã đối chiếu)."
    },
    "example": "Căn hộ nằm cuối hành lang dài thẳng tắp 25 m: lắp gioăng cao su giảm ồn khung cửa, dựng vách lam tạo Huyền Quan bên trong và giữ đèn sảnh sáng ấm thay vì treo gương chiếu ra hành lang.",
    "related": [
      "lo-xung-sat",
      "huyen-quan",
      "mon-doi-mon"
    ]
  },
  "phan-quang-sat": {
    "term": "Phản Quang Sát",
    "han": "反光煞",
    "etymology": "Ánh sáng chói phản xạ mạnh từ vách kính tòa nhà đối diện, mặt nước gắt hoặc bảng đèn LED.",
    "category": "Sát Khí & Hóa Giải",
    "short": "Nguồn sáng phản chiếu gây chói mắt, tăng nhiệt và làm thần kinh dễ căng thẳng, khó ngủ.",
    "detail": "Hóa giải vật lý bằng rèm hai lớp (voan tán sáng + vải cản quang), dán phim giảm chói cho cửa kính hoặc trồng cây lá xanh ở ban công. [Xem mục chính: Quang Sát & Thanh Sát].",
    "citation": {
      "classic": "Tổng hợp hiện đại.",
      "drive": "Tổng hợp hiện đại (không có bài riêng trong 12 tập đã đối chiếu)."
    },
    "example": "Phòng ngủ căn hộ bị ánh nắng hắt từ mặt kính tòa nhà đối diện vào buổi chiều: lắp rèm hai lớp (voan tán sáng + vải cản sáng) và dán phim cách nhiệt chống chói cho cửa kính.",
    "related": [
      "quang-sat-thanh-sat",
      "hoa-sat-hai-lop",
      "vi-khi-hau-nha-o"
    ],
    "primaryKey": "quang-sat-thanh-sat"
  },
  "co-doc-phong": {
    "term": "Cô Phong Sát (Nhà đứng trơ trọi)",
    "han": "孤峰煞",
    "etymology": "Cô Phong (đỉnh núi trơ trọi) — chỉ ngôi nhà đứng đơn độc cao vượt hẳn xung quanh, bốn bề không có che chắn gió mạnh (còn hay gọi nôm na là gió xốc).",
    "category": "Loan Đầu",
    "short": "Thế nhà hứng gió tạt mạnh bốn phía, khó 'Tàng Phong Tụ Khí' và dễ bị chênh lệch nhiệt độ lớn.",
    "detail": "Cần trồng hàng cây chắn gió quanh khuôn viên, thiết kế cửa kính chịu gió tốt và tạo hiên đệm để giữ khí êm bên trong. Với nhà phố xây cao vọt giữa khu đất trống hoặc căn hộ tầng quá cao hứng gió giật, cần cửa kính cách âm dày và rèm cản gió để giữ khí êm bên trong.",
    "citation": {
      "classic": "Táng Thư.",
      "drive": "Tuyển tập số 1 · Bài 22 (tr. 87–89); Tuyển tập số 19 · Bài 23 (tr. 125–130)."
    },
    "example": "Nhà xây cao 5 tầng đứng đơn độc giữa khu đất trống xung quanh chưa có công trình che chắn: dùng cửa kính hộp khung kín chịu áp lực gió, rèm dày và hàng cây chắn gió quanh sân.",
    "related": [
      "tang-phong-tu-khi",
      "loan-dau",
      "vi-khi-hau-nha-o"
    ]
  },
  "bach-ho-khai-khau": {
    "term": "Bạch Hổ Khai Khẩu",
    "han": "白虎開口",
    "etymology": "Phía bên phải (Bạch Hổ) có cổng lớn, hố sâu hoặc công trình ồn ào lấn át bên trái.",
    "category": "Sát Khí & Hóa Giải",
    "short": "Mất cân bằng Tứ Linh khi cánh phải quá động hoặc quá mạnh so với cánh trái Thanh Long.",
    "detail": "Cân bằng lại bằng tăng ánh sáng, cây xanh và lối đi ưu tiên phía bên trái (Thanh Long) đồng thời giữ kín đáo, yên tĩnh phía bên phải.",
    "citation": {
      "classic": "Hám Long Kinh; Dương Trạch Tam Yếu.",
      "drive": "Tuyển tập số 1 · Bài 18 (tr. 71–72); Tuyển tập số 5 · Bài 60."
    },
    "example": "Nhà phố có cửa gara ồn ào và dốc hầm nằm ngay sát bên phải (Bạch Hổ) trong khi bên trái tối hẹp: tăng đèn chiếu sáng ấm, đặt cây tán tròn và mở lối đi bộ chính ưu tiên phía bên trái (Thanh Long).",
    "related": [
      "bach-ho",
      "thanh-long-dac-thuy",
      "tu-linh"
    ]
  },
  "thanh-long-dac-thuy": {
    "term": "Thanh Long Đắc Thủy",
    "han": "青龍得水",
    "etymology": "Bên trái ngôi nhà (Thanh Long) có dòng nước êm, công viên hoặc lối đón khí sạch thoáng.",
    "category": "Loan Đầu",
    "short": "Thế Loan Đầu cát lợi giúp quý nhân phù trợ, giao tiếp và sự nghiệp hanh thông.",
    "detail": "Trong nhà ở hiện đại, có thể ứng dụng bằng giữ hành lang/cửa sổ bên trái sạch thoáng và đón ánh sáng tự nhiên tốt. Nếu bên trái nhà bị tối hoặc bí hơn bên phải, có thể bổ sung đèn chiếu sáng ấm và cây xanh tán mềm ở cánh trái phòng khách để cân bằng Tứ Linh.",
    "citation": {
      "classic": "Hám Long Kinh.",
      "drive": "Tuyển tập số 1 · Bài 18 & Bài 35; Tuyển tập số 5 · Bài 75."
    },
    "example": "Mặt tiền nhà có lối đi bộ êm, khoảng sân thoáng sạch và ánh sáng dẫn dòng người từ bên trái (Thanh Long) vào cửa chính thay vì dồn toàn bộ giao thông sang cánh phải Bạch Hổ.",
    "related": [
      "thanh-long",
      "bach-ho-khai-khau",
      "kim-thanh-hoan-bao"
    ]
  },
  "ngu-hanh-thong-quan": {
    "term": "Ngũ Hành Thông Quan",
    "han": "五行通關",
    "etymology": "Thông Quan (làm cầu nối hóa giải tương khắc giữa hai hành bằng hành trung gian tương sinh).",
    "category": "Sát Khí & Hóa Giải",
    "short": "Nguyên tắc hóa giải cốt lõi phi mê tín: Mộc–Thổ dùng Hỏa; Thổ–Thủy dùng Kim; Thủy–Hỏa dùng Mộc; Hỏa–Kim dùng Thổ; Kim–Mộc dùng Thủy.",
    "detail": "Thay vì dùng vật phẩm trấn áp cứng nhắc, Ngũ Hành Thông Quan chuyển hóa thế đối kháng thành chuỗi tương sinh mềm mại thông qua ánh sáng, màu sắc, chất liệu và thông gió. [Xem mục chính: Phép Thông Quan (Tham Sinh Vong Khắc)].",
    "citation": {
      "classic": "Thẩm Thị Huyền Không Học; Ngũ Hành Đại Nghĩa.",
      "drive": "Tuyển tập số 1 · Bài 43 (tr. 205–207); Tuyển tập số 9 · Bài 39."
    },
    "example": "Cung có cặp sao 3–7 (Kim khắc Mộc, Xuyên Tâm Sát): dùng gam màu xanh dương dịu hoặc kính trong (hành Thủy) làm cầu nối Kim sinh Thủy → Thủy sinh Mộc thay vì dùng Hỏa đánh trực diện vào Kim.",
    "related": [
      "hoa-giai-thong-quan",
      "ngu-hanh-tuong-sinh",
      "ngu-hanh-tuong-khac",
      "hoa-sat-hai-lop"
    ],
    "primaryKey": "hoa-giai-thong-quan"
  },
  "khi-khau": {
    "term": "Khí Khẩu",
    "han": "氣口",
    "etymology": "Cửa ngõ nạp và dẫn khí chính của ngôi nhà (cửa chính, cửa ban công lớn, cầu thang).",
    "category": "Loan Đầu",
    "short": "Cửa ngõ nạp khí chính quyết định chất lượng lưu thông không khí của Dương Trạch; luôn cần sáng, sạch và thông thoáng.",
    "detail": "Giữ Khí Khẩu không bị giày dép, thùng rác hay vật sắc nhọn chắn lối là bước ứng dụng phong thủy đơn giản mà hiệu quả nhất. Trong chung cư tầng cao, cần xét song song hai Khí Khẩu: cửa ra vào hành lang (Khí Khẩu nhân sự) và cửa ban công phòng khách (Khí Khẩu thiên khí).",
    "citation": {
      "classic": "Dương Trạch Tam Yếu.",
      "drive": "Tuyển tập số 9 · Bài 37 (tr. 176–180); Tuyển tập số 22 · Bài 29 (tr. 156–160)."
    },
    "example": "Cửa chính nhà phố hay cửa ban công phòng khách chung cư là Khí Khẩu chính: giữ lối mở thông thoáng không chất thùng hàng, giày dép và đủ ánh sáng để nạp sinh khí đều đặn.",
    "related": [
      "mon-vi",
      "noi-khau",
      "ngoai-khau"
    ]
  },
  "noi-khau": {
    "term": "Nội Khẩu",
    "han": "內口",
    "etymology": "Cửa dẫn khí giữa các tầng và các phòng bên trong nhà (cầu thang, cửa phòng ngủ, hành lang trong).",
    "category": "Loan Đầu",
    "short": "Hệ thống phân phối khí từ cửa chính đi khắp các không gian sống bên trong ngôi nhà.",
    "detail": "Cầu thang là Nội Khẩu quan trọng nhất của nhà nhiều tầng; cần rộng vừa đủ, bậc êm và tránh đổ thẳng ra cửa mặt tiền. Trong nhà ống nhiều tầng, cầu thang nên đặt sát một bên tường và tránh hướng bậc đổ thẳng ra cửa chính để dòng khí lên các tầng không bị tuột dốc.",
    "citation": {
      "classic": "Thẩm Thị Huyền Không Học.",
      "drive": "Tuyển tập số 19 · Bài 87 (tr. 476–480); Tuyển tập số 21 · Bài 81 (tr. 235–237)."
    },
    "example": "Cầu thang dẫn khí từ tầng 1 lên tầng 2–3 trong nhà ống (Án lệ nhà ông Hồ): tránh để chân cầu thang đâm thẳng ra cửa chính và giữ chiếu nghỉ gọn thoáng không chất đồ cản khí.",
    "related": [
      "khi-khau",
      "ngoai-khau",
      "trung-cung"
    ]
  },
  "ngoai-khau": {
    "term": "Ngoại Khẩu",
    "han": "外口",
    "etymology": "Điểm giao thoa giữa khuôn viên nhà với đường phố, cổng ngõ và dòng xe cộ bên ngoài.",
    "category": "Loan Đầu",
    "short": "Cổng chính và lối tiếp cận từ đường lớn vào nhà, quyết định dòng khí đến êm hay xung.",
    "detail": "Với biệt thự và nhà có sân, Ngoại Khẩu (cổng) nên lệch nhẹ với cửa nhà chính để tạo thế uốn lượn tụ khí. Khi xây cổng nhà đất, tránh đặt cổng thẳng tắp với ngã ba đường đâm hoặc cột điện lớn; nên chừa khoảng sân đệm để giảm tốc độ dòng khí vào nhà.",
    "citation": {
      "classic": "Dương Trạch Tam Yếu.",
      "drive": "Tuyển tập số 15 · Bài 49; Tuyển tập số 36 · Bài 46."
    },
    "example": "Đầu ngõ hoặc ngã ba nơi dòng giao thông dẫn vào khu nhà đóng vai trò Ngoại Khẩu (Thiên Môn): cần rộng mở, sạch sẽ, tầm nhìn an toàn và không bị bãi rác hay cống hở án ngữ.",
    "related": [
      "khi-khau",
      "thien-quan-dia-ho",
      "thuy-khau"
    ]
  },
  "thai-cuc-diem": {
    "term": "Thái Cực Điểm (Lập Cực)",
    "han": "太極點",
    "etymology": "Tâm hình học trung tâm của mặt bằng dùng làm gốc đặt La Kinh chia 8 phương / 9 cung.",
    "category": "Huyền Không",
    "short": "Điểm mốc trung tâm để áp Tinh Bàn và Bát Trạch lên bản vẽ mặt bằng ngôi nhà.",
    "detail": "Trong công cụ Áp Mặt Bằng của Kham Dư, bạn có thể kéo thả trực tiếp Thái Cực Điểm để căn khớp với hình dáng thực tế căn hộ. Với mặt bằng hình chữ L khuyết góc sâu, cần xác định đúng tâm hình học của phần diện tích sử dụng chính trước khi chia 8 cung trên bản vẽ. [Xem mục chính: Trung Cung (Thái Cực Điểm)].",
    "citation": {
      "classic": "Thẩm Thị Huyền Không Học.",
      "drive": "Tuyển tập số 24 · Bài 44 (tr. 235–237)."
    },
    "example": "Khi áp lưới Cửu Cung lên bản vẽ mặt bằng căn hộ hình chữ nhật 7×11 m, xác định giao điểm hai đường chéo làm Thái Cực Điểm để đặt tâm La Kinh và đọc đủ 8 phương vị.",
    "related": [
      "trung-cung",
      "dai-thai-cuc-tieu-thai-cuc",
      "la-kinh"
    ],
    "primaryKey": "trung-cung"
  },
  "dai-thai-cuc-tieu-thai-cuc": {
    "term": "Đại Thái Cực · Tiểu Thái Cực",
    "han": "大太極 · 小太極",
    "etymology": "Đại (toàn bộ tòa nhà/khuôn đất) · Tiểu (từng căn hộ hoặc từng phòng ngủ riêng lẻ).",
    "category": "Huyền Không",
    "short": "Nguyên lý phân cấp không gian: 'Nhất vật nhất Thái Cực' — xét tổng thể trước rồi xét chi tiết từng phòng.",
    "detail": "Giúp giải quyết bài toán chung cư cao tầng (tòa nhà là Đại Thái Cực, căn hộ là Tiểu Thái Cực) và bố trí bàn làm việc/giường trong từng phòng.",
    "citation": {
      "classic": "Thẩm Thị Huyền Không Học.",
      "drive": "Tuyển tập số 22 · Bài 1 (tr. 8–13); Tuyển tập số 24 · Bài 44."
    },
    "example": "Trong phòng trọ/studio 25 m², toàn bộ căn phòng được xem như một Tiểu Thái Cực hoàn chỉnh: chia riêng góc nghỉ yên tĩnh (Âm) tựa tường đặc và khu cửa–bếp mini (Dương).",
    "related": [
      "thai-cuc-diem",
      "trung-cung",
      "am-duong-can-bang"
    ]
  },
  "van-xuong-vi": {
    "term": "Văn Xương Vị",
    "han": "文昌位",
    "etymology": "Phương vị chủ về học tập, trí tuệ, nghiên cứu và thi cử (gắn với sao Tứ Lục 4 và cặp 1–4).",
    "category": "Huyền Không",
    "short": "Vị trí ưu tiên đặt bàn học, thư phòng hoặc góc làm việc sáng tạo.",
    "detail": "Có thể xác định theo vị trí sao Tứ Lục (4) hoặc tổ hợp 1–4 / 4–9 trên Tinh Bàn, kết hợp ánh sáng tự nhiên và không gian yên tĩnh. Bàn học đặt tại Văn Xương Vị cần lưng tựa tường đặc, ánh sáng tự nhiên chiếu từ bên trái và giữ mặt bàn gọn gàng thay vì bày quá nhiều vật phẩm. [Xem mục chính: Vị trí Văn Xương].",
    "citation": {
      "classic": "Thẩm Thị Huyền Không Học.",
      "drive": "Tuyển tập số 24 · Bài 51 (tr. 271–276); Tuyển tập số 26 · Bài 89."
    },
    "example": "Đặt bàn học của con tại cung có sao Tứ Lục (4) hoặc tổ hợp 1–4 trên Tinh Bàn, mặt bàn gọn gàng, có ánh sáng tự nhiên chiếu từ bên trái (với người thuận tay phải) để tăng tập trung.",
    "related": [
      "cung-van-xuong",
      "tam-bich-tu-luc",
      "tu-nhat-dong-cung",
      "moc-hoa-thong-minh"
    ],
    "primaryKey": "cung-van-xuong"
  },
  "dao-hoa-vi": {
    "term": "Đào Hoa Vị",
    "han": "桃花位",
    "etymology": "Phương vị chủ về nhân duyên, giao tiếp, thiện cảm xã hội và nghệ thuật.",
    "category": "Bát Trạch",
    "short": "Vị trí hỗ trợ quan hệ xã giao, bán hàng và tình cảm (gắn với Tý, Ngọ, Mão, Dậu hoặc sao Nhất Bạch).",
    "detail": "Giữ sạch đẹp, gọn gàng, ánh sáng dễ chịu giúp tăng duyên giao tiếp lành mạnh; tránh bày biện lộn xộn gây thị phi. Với người làm nghề tư vấn, kinh doanh, dịch vụ, giữ cung Đào Hoa sáng sạch và thoáng khí sẽ giúp cải thiện thiện cảm giao tiếp tự nhiên. [Xem mục chính: Vị trí Đào Hoa].",
    "citation": {
      "classic": "Bát Trạch Minh Cảnh.",
      "drive": "Tuyển tập số 21 · Bài 87 (tr. 253–255); Tuyển tập số 22 · Bài 1."
    },
    "example": "Người làm nghề dịch vụ, bán hàng hoặc muốn cải thiện giao tiếp giữ khu vực cung Đào Hoa (hoặc cung Nhất Bạch 1) sạch sáng, gọn gàng, có thể đặt bình hoa tươi thay nước thường xuyên.",
    "related": [
      "cung-dao-hoa",
      "nhat-bach",
      "van-xuong-vi",
      "dich-ma-vi"
    ],
    "primaryKey": "cung-dao-hoa"
  },
  "dich-ma-vi": {
    "term": "Dịch Mã Vị",
    "han": "驛馬位",
    "etymology": "Phương vị chủ về di chuyển, công tác xa, xuất ngoại và thay đổi công việc (Dần, Thân, Tỵ, Hợi).",
    "category": "Dịch Lý & Tiết Khí",
    "short": "Vị trí ứng với sự năng động, đi lại và mở rộng thị trường ngoài địa phương.",
    "detail": "Người làm logistics, kinh doanh thị trường xa hoặc du học có thể giữ phương này thông thoáng; người cần ổn định không nên kích động quá mạnh.",
    "citation": {
      "classic": "Hiệp Kỷ Biện Phương Thư.",
      "drive": "Tuyển tập số 21 · Bài 17 (tr. 50–52); Tuyển tập số 26 · Bài 44."
    },
    "example": "Người tuổi Thân–Tý–Thìn có Dịch Mã ở phương Dần (Đông Bắc): nếu làm nghề vận tải, xuất nhập khẩu hoặc công tác thường xuyên, giữ góc này thông thoáng sạch sẽ thay vì chất đồ cũ ứ đọng.",
    "related": [
      "tam-hop",
      "dia-chi",
      "dao-hoa-vi"
    ]
  },
  "ngu-quy-van-tai": {
    "term": "Ngũ Quỷ Vận Tài",
    "han": "五鬼運財",
    "etymology": "Khẩu quyết thủy pháp cổ điển phối Tọa Sơn – Hướng Thủy đặc thù (thường bị thương mại hóa sai lệch).",
    "category": "Huyền Không",
    "short": "Phép bố cục thủy pháp đòi hỏi điều kiện Loan Đầu và độ số cực kỳ khắt khe, không thể áp dụng tùy tiện.",
    "detail": "Cổ thư cảnh báo chỉ dùng khi có địa hình sông/đường thật đúng chuẩn; tuyệt đối không tin vào việc mua vật phẩm nhỏ đặt trong nhà gọi là 'Ngũ Quỷ Vận Tài'.",
    "citation": {
      "classic": "Dương Công Thủy Pháp; Lưu ý hiệu đính học thuật.",
      "drive": "Tuyển tập số 31 · Bài 80 (tr. 449–454)."
    },
    "example": "Nhiều lời quảng cáo 'bùa Ngũ Quỷ Vận Tài' là thương mại hóa mê tín; trong học thuật gốc đây là phép bố trí Sơn–Thủy rất khắt khe và rủi ro cao, người tự học nhà ở dân dụng không nên tự áp dụng.",
    "related": [
      "thanh-mon-quyet",
      "that-tinh-da-kiep",
      "hoa-giai-khong-dung-vat-pham"
    ]
  },
  "tam-mon-thong": {
    "term": "Tam Môn Thông",
    "han": "三門通",
    "etymology": "Ba cửa nối tiếp nhau nằm thẳng hàng trên một trục (ví dụ cổng – cửa chính – cửa hậu).",
    "category": "Sát Khí & Hóa Giải",
    "short": "Biến thể nặng của Xuyên Đường Sát làm dòng khí và tiếng ồn xuyên tuột qua cả ngôi nhà.",
    "detail": "Hóa giải bằng làm lệch một cửa (nếu đang cải tạo) hoặc dùng vách lam, tủ đệm, rèm che cắt trục nhìn thẳng. Một chiếc tủ đệm thấp hoặc vách lam gỗ thoáng đặt ngay sau cửa chính giúp bẻ gãy trục nhìn thẳng Tam Môn Thông mà vẫn giữ được ánh sáng phòng khách. [Xem mục chính: Xuyên Đường Sát].",
    "citation": {
      "classic": "Dương Trạch Thập Thư.",
      "drive": "Tuyển tập số 9 · Bài 37 (tr. 176–180); Tuyển tập số 22 · Bài 29 (tr. 156–160)."
    },
    "example": "Nhà ống có cửa chính, cửa thông phòng và cửa hậu nằm thẳng tắp trên một đường thẳng: dịch lệch cửa phòng ngủ sang một bên hoặc bố trí vách lam tạo đường đi chữ S để giữ khí.",
    "related": [
      "xuyen-duong-sat",
      "huyen-quan",
      "mon-vi"
    ],
    "primaryKey": "xuyen-duong-sat"
  },
  "mon-doi-mon": {
    "term": "Môn Đối Môn (Cửa Đối Cửa)",
    "han": "門對門",
    "etymology": "Hai cửa phòng mở đối diện trực tiếp nhau trên một trục hẹp.",
    "category": "Sát Khí & Hóa Giải",
    "short": "Gây mất riêng tư, ồn ào và bất tiện khi hai phòng cùng mở cửa (nhất là cửa WC đối cửa phòng ngủ/bếp).",
    "detail": "Luôn đóng cửa WC sau khi dùng, lắp tay co thủy lực tự đóng, hoặc đổi chiều bản lề / thêm rèm vải gọn gàng. Với căn hộ có cửa phòng ngủ đối diện cửa WC, chỉ cần lắp tay co tự đóng cho cửa WC và giữ sàn luôn khô thoáng là giải quyết phần lớn bất tiện.",
    "citation": {
      "classic": "Dương Trạch Tam Yếu.",
      "drive": "Tuyển tập số 22 · Bài 29 (tr. 156–160); Tuyển tập số 21 · Bài 4 (tr. 14–16)."
    },
    "example": "Cửa phòng ngủ mở đối diện trực tiếp cửa nhà vệ sinh: luôn đóng cửa WC kết hợp bật quạt hút 15–20 phút sau tắm, lắp tay co tự đóng và treo rèm vải thoáng nếu không sửa được vị trí cửa.",
    "related": [
      "thuong-sat-hanh-lang",
      "huyen-quan",
      "noi-luc-su"
    ]
  },
  "hoa-thieu-trung-cung": {
    "term": "Hỏa Thiêu Trung Cung",
    "han": "火燒中宮",
    "etymology": "Đặt bếp nấu lửa lớn ngay chính giữa tâm ngôi nhà (Trung Cung).",
    "category": "Sát Khí & Hóa Giải",
    "short": "Khói dầu, mùi nấu ăn và nhiệt nóng từ bếp ở giữa nhà lan tỏa khắp các phòng ngủ xung quanh.",
    "detail": "Nên đẩy bếp về một cạnh tường có cửa sổ hoặc ống hút mùi trực tiếp ra ngoài trời để bảo vệ chất lượng không khí toàn nhà. Nếu nhà cũ đã lỡ đặt bếp gần tâm nhà chưa cải tạo ngay được, bắt buộc lắp máy hút mùi công suất tốt dẫn ống thoát thẳng ra ngoài trời và tăng thông gió.",
    "citation": {
      "classic": "Dương Trạch Tam Yếu.",
      "drive": "Tuyển tập số 21 · Bài 74 (tr. 215–217); Tuyển tập số 22 · Bài 60 (tr. 330–334)."
    },
    "example": "Nhà phố cải tạo đặt bếp nấu ngay giữa nhà (Trung Cung) thiếu ống hút mùi: nhiệt nóng và mùi dầu mỡ lan ra cả nhà, cần dời bếp về biên tường có đường thoát mùi ra ngoài trời.",
    "related": [
      "trung-cung",
      "tao-vi",
      "hoa-thieu-thien-mon"
    ]
  },
  "thuy-tinh-son-tinh": {
    "term": "Thủy Tinh · Sơn Tinh",
    "han": "向星 (水神) · 山星",
    "etymology": "Sơn Tinh (sao Tọa, chủ nhân đinh & sức khỏe, thích tĩnh) · Thủy Tinh / Hướng Tinh (sao Hướng, chủ tài lộc, thích động).",
    "category": "Huyền Không",
    "short": "Hai hệ sao cốt lõi của mỗi cung trên Tinh Bàn: Sơn quản Nhân đinh, Thủy (Hướng) quản Tài lộc.",
    "detail": "Nguyên tắc vàng là 'Sơn Tinh đắc sơn (tĩnh, vững), Hướng Tinh đắc thủy (thoáng, mở)' để nhà vừa khỏe người vừa vượng tài. Bạn có thể chạm vào từng góc của ô mẫu trong 'Bản đồ Nhập môn → Đọc Tinh Bàn' để phân biệt tức thì vị trí Sơn Tinh (trái) và Hướng Tinh (phải). [Xem mục chính: Sơn Tinh & Hướng Tinh].",
    "citation": {
      "classic": "Thẩm Thị Huyền Không Học.",
      "drive": "Tuyển tập số 26 · Bài 67 & Bài 94; Tuyển tập số 31 · Bài 72."
    },
    "example": "Trên Tinh Bàn Vận 9 hướng Ngọ 180°, cung Bắc (Khảm) có Sơn Tinh 9 và Hướng Tinh 9 cùng hội tụ: phía sau nhà nên vừa có tường bao vững (ứng Sơn) vừa có sân sau thoáng sạch hoặc giếng trời (ứng Thủy).",
    "related": [
      "son-tinh-huong-tinh",
      "son-quan-dinh-thuy-quan-tai",
      "huyen-khong-phi-tinh",
      "van-9"
    ],
    "primaryKey": "son-tinh-huong-tinh"
  },
  "son-quan-dinh-thuy-quan-tai": {
    "term": "Sơn Quản Nhân Đinh, Thủy Quản Tài",
    "han": "山管人丁水管財",
    "etymology": "Câu khẩu quyết nền tảng nhất của toàn bộ phái Huyền Không và Loan Đầu.",
    "category": "Loan Đầu",
    "short": "Điểm tựa vững chãi phía sau (Sơn) nuôi dưỡng sức khỏe – gia đạo; khoảng thoáng và lưu thông phía trước (Thủy) tạo cơ hội tài lộc.",
    "detail": "Mọi thiết kế nhà ở đều cần cân bằng cả hai: có chỗ nghỉ ngơi yên tĩnh vững vàng và có mặt tiền/phòng khách sáng thoáng đón sinh khí.",
    "citation": {
      "classic": "Táng Thư; Thẩm Thị Huyền Không Học.",
      "drive": "Tuyển tập số 26 · Bài 67 & Bài 94; Tuyển tập số 31 · Bài 72."
    },
    "example": "Khi chọn căn hộ cho gia đình có người lớn tuổi, ưu tiên phòng ngủ nằm ở cung có Sơn Tinh 9 hoặc 1 yên tĩnh vững vàng (dưỡng Đinh), còn phòng khách/ban công mở về cung Hướng Tinh 9 hoặc 1 (vượng Tài).",
    "related": [
      "thuy-tinh-son-tinh",
      "vuong-son-vuong-huong",
      "loan-dau"
    ]
  },
  "tran-trach": {
    "term": "Trấn Trạch",
    "han": "鎮宅",
    "etymology": "Giữ ổn định khí trường ngôi nhà trước tác động xấu bên ngoài.",
    "category": "Sát Khí & Hóa Giải",
    "short": "Trong phong thủy chính tông, 'Trấn Trạch' hiệu quả nhất là kiến trúc vững chãi, sáng sạch và hóa giải đúng Ngũ Hành.",
    "detail": "Cần phân biệt với tập tục mua sắm vật phẩm trấn yểm tốn kém không rõ xuất xứ; nền móng vững, ánh sáng đủ và thông gió tốt mới là cách giữ nhà bền vững nhất.",
    "citation": {
      "classic": "Dương Trạch Tam Yếu; Hiệp Kỷ Biện Phương Thư.",
      "drive": "Tuyển tập số 12 · Bài 18 (tr. 86–89); Tuyển tập số 36 · Bài 63 (tr. 348–352)."
    },
    "example": "Thay vì mua bùa hay tượng đắt tiền 'trấn trạch', cách làm bền vững là khắc phục thấm dột, cải thiện ánh sáng – thông gió, bảo đảm an toàn điện/PCCC và sắp xếp lại công năng hợp lý.",
    "related": [
      "hoa-giai-khong-dung-vat-pham",
      "hoa-sat-hai-lop",
      "vi-khi-hau-nha-o"
    ]
  },
  "am-duong-can-bang": {
    "term": "Âm Dương Quân Bình",
    "han": "陰陽均平",
    "etymology": "Sự hài hòa giữa sáng–tối, động–tĩnh, nóng–mát, mở–kín trong ngôi nhà.",
    "category": "Loan Đầu",
    "short": "Tiêu chuẩn cao nhất của một ngôi nhà tốt: phòng khách sáng động (Dương), phòng ngủ êm tĩnh dịu nhẹ (Âm).",
    "detail": "Nhà quá Dương (nắng gắt, kính trống toàn bộ, ồn ào) gây căng thẳng; nhà quá Âm (ẩm thấp, thiếu nắng, kín gió) dễ sinh bệnh tật. Khi thiết kế ánh sáng: phòng khách dùng ánh sáng trung tính 4000K năng động, phòng ngủ chuyển sang ánh sáng vàng ấm 2700K–3000K giúp ngủ sâu. [Xem mục chính: Âm Dương].",
    "citation": {
      "classic": "Chu Dịch; Táng Thư.",
      "drive": "Tuyển tập số 9 · Bài 6 & Bài 17; Tuyển tập số 31 · Bài 19."
    },
    "example": "Phòng khách cần ánh sáng tự nhiên rộng mở và sinh động (Dương), còn phòng ngủ cần ánh sáng vàng dịu 2700K–3000K, yên tĩnh và che rèm cản sáng ban đêm (Âm) để giấc ngủ sâu.",
    "related": [
      "am-duong",
      "phong-thuy",
      "vi-khi-hau-nha-o",
      "chu-phong"
    ],
    "primaryKey": "am-duong"
  },
  "vi-khi-hau-nha-o": {
    "term": "Vi Khí Hậu Nhà Ở",
    "han": "微氣候",
    "etymology": "Nhiệt độ, độ ẩm, tốc độ gió và ánh sáng tự nhiên ngay bên trong ngôi nhà.",
    "category": "Loan Đầu",
    "short": "Góc nhìn khoa học hiện đại tương đồng trực tiếp với học thuyết Tàng Phong Tụ Khí cổ điển.",
    "detail": "Một ngôi nhà đạt chuẩn vi khí hậu (mát mùa hè, ấm mùa đông, khô ráo, đủ nắng sáng và đối lưu gió nhẹ) gần như luôn đạt điểm rất cao về Loan Đầu.",
    "citation": {
      "classic": "Tổng hợp hiện đại (Kiến trúc sinh khí hậu & nguyên lý Táng Thư).",
      "drive": "Tổng hợp hiện đại (không có bài riêng trong 12 tập đã đối chiếu)."
    },
    "example": "Bố trí cửa sổ đón gió chéo, dùng lam đứng chống nắng chiều hướng Tây và máy hút ẩm mùa nồm miền Bắc giúp ngôi nhà luôn khô ráo, thoáng mát — chính là nền tảng vật lý của Sinh Khí.",
    "related": [
      "tang-phong-tu-khi",
      "gieng-troi",
      "am-duong-can-bang"
    ]
  },
  "ngu-hanh-tuong-sinh": {
    "term": "Ngũ Hành Tương Sinh",
    "han": "五行相生",
    "etymology": "Mộc sinh Hỏa · Hỏa sinh Thổ · Thổ sinh Kim · Kim sinh Thủy · Thủy sinh Mộc.",
    "category": "Dịch Lý & Tiết Khí",
    "short": "Vòng tuần hoàn nuôi dưỡng và thúc đẩy lẫn nhau giữa 5 trạng thái vận động của khí.",
    "detail": "Ứng dụng trực tiếp trong phối màu sắc, chất liệu nội thất và làm cầu nối Thông Quan hóa giải các cặp sao hoặc khu vực xung khắc. Ví dụ phổ biến nhất trong nhà ở: bếp (Hỏa) gần chậu rửa (Thủy) thì trước hết chừa khoảng mặt đá hoặc inox khô từ 60 cm ở giữa. Muốn thêm hành Mộc để thành Thủy–Mộc–Hỏa tương sinh thì dùng tông xanh lá hoặc một chậu cây nhỏ, đặt cách mép bếp ít nhất 30–40 cm; không để đồ gỗ sát lửa.",
    "citation": {
      "classic": "Ngũ Hành Đại Nghĩa; Chu Dịch.",
      "drive": "Tuyển tập số 1 · Bài 43 (tr. 205–207); Tuyển tập số 5 · Bài 37."
    },
    "example": "Vòng Tương Sinh Mộc → Hỏa → Thổ → Kim → Thủy → Mộc giúp chọn hành trung gian hòa giải các cặp sao hoặc khu vực xung khắc (ví dụ dùng Kim tiết Thổ của Ngũ Hoàng và sinh cho Thủy).",
    "related": [
      "ngu-hanh",
      "ngu-hanh-tuong-khac",
      "ngu-hanh-thong-quan"
    ]
  },
  "ngu-hanh-tuong-khac": {
    "term": "Ngũ Hành Tương Khắc",
    "han": "五行相剋",
    "etymology": "Mộc khắc Thổ · Thổ khắc Thủy · Thủy khắc Hỏa · Hỏa khắc Kim · Kim khắc Mộc.",
    "category": "Dịch Lý & Tiết Khí",
    "short": "Cơ chế chế ước và giữ cân bằng tự nhiên giữa 5 hành, không để một hành quá vượng gây mất ổn định.",
    "detail": "Trong Dương Trạch, tương khắc quá mạnh (như Hỏa khắc Kim của cặp 7–9 hay Thủy Hỏa đối xung bếp–chậu) cần điều hòa bằng hành trung gian Thông Quan.",
    "citation": {
      "classic": "Ngũ Hành Đại Nghĩa; Thẩm Thị Huyền Không Học.",
      "drive": "Tuyển tập số 1 · Bài 43 (tr. 205–207); Tuyển tập số 26 · Bài 3."
    },
    "example": "Cặp sao 2–3 (Tam Bích Mộc khắc Nhị Hắc Thổ — Đấu Ngưu Sát) là dạng Tương Khắc gây tranh chấp; cách xử lý chuẩn là dùng Hỏa thông quan (Mộc sinh Hỏa → Hỏa sinh Thổ) thay vì dùng Kim chặt Mộc.",
    "related": [
      "ngu-hanh",
      "ngu-hanh-tuong-sinh",
      "ngu-hanh-thong-quan"
    ]
  },
  "tam-nguyen-cuu-van-chu-ky": {
    "term": "Chu Kỳ Tam Nguyên Cửu Vận",
    "han": "三元九運週期",
    "etymology": "Tam Nguyên (Thượng – Trung – Hạ Nguyên, mỗi Nguyên 60 năm) gồm 9 Vận (mỗi Vận 20 năm), tổng 180 năm.",
    "category": "Huyền Không",
    "short": "Hệ lịch thời vận 180 năm của phái Huyền Không Phi Tinh; hiện tại đang ở Hạ Nguyên Vận 9 (2024–2043).",
    "detail": "Mỗi 20 năm khi chuyển Vận, vị trí các sao Đương Vận, Sinh Khí và Thoái Khí sẽ dịch chuyển, làm thay đổi sự vượng suy của từng hướng nhà. [Xem mục chính: Tam Nguyên Cửu Vận].",
    "citation": {
      "classic": "Thẩm Thị Huyền Không Học.",
      "drive": "Tuyển tập số 5 · Bài 96; Tuyển tập số 15 · Bài 90; Tuyển tập số 24 · Bài 43."
    },
    "example": "Chu kỳ 180 năm chia 3 Nguyên (Thượng–Trung–Hạ), mỗi Nguyên 3 Vận (mỗi Vận 20 năm): hiện tại từ 04/02/2024 đến 2043 là Hạ Nguyên Vận 9, sau đó từ 2044 sẽ quay lại Thượng Nguyên Vận 1.",
    "related": [
      "tam-nguyen-cuu-van",
      "van-9",
      "lenh-tinh",
      "luc-thap-hoa-giap"
    ],
    "primaryKey": "tam-nguyen-cuu-van"
  },
  "tu-cat-tu-hung": {
    "term": "Tứ Cát · Tứ Hung (Bát Trạch)",
    "han": "四吉 · 四凶",
    "etymology": "Tứ Cát (Sinh Khí, Thiên Y, Diên Niên, Phục Vị) · Tứ Hung (Tuyệt Mệnh, Ngũ Quỷ, Lục Sát, Họa Hại).",
    "category": "Bát Trạch",
    "short": "Tám du niên phân bổ quanh 8 phương vị theo Quái Mệnh gia chủ trong phái Bát Trạch Minh Cảnh.",
    "detail": "Tứ Cát hợp đặt phòng ngủ, bàn làm việc, bàn thờ; Tứ Hung hợp đặt khu phụ (WC, kho, cầu thang) hoặc đặt bếp theo phép Tọa Hung Hướng Cát.",
    "citation": {
      "classic": "Bát Trạch Minh Cảnh.",
      "drive": "Tuyển tập số 5 · Bài 58 & Bài 93; Tuyển tập số 21 · Bài 37–39."
    },
    "example": "Gia chủ cung Khảm (Đông Tứ) có Tứ Cát ở Đông Nam (Sinh Khí), Đông (Thiên Y), Nam (Diên Niên), Bắc (Phục Vị) để đặt phòng ngủ/bàn làm việc, và Tứ Hung ở 4 phương Tây để đặt kho/WC.",
    "related": [
      "du-nien",
      "dong-tay-tu-trach",
      "toa-cat-huong-cat"
    ]
  },
  "la-kinh-tam-hop-tam-nguyen": {
    "term": "La Kinh Tam Hợp · Tam Nguyên",
    "han": "羅經三合 · 三元",
    "etymology": "Hai hệ tầng vòng chuẩn trên La Kinh: Tam Hợp (Thiên–Địa–Nhân bàn) và Tam Nguyên (64 Quẻ Dịch).",
    "category": "Huyền Không",
    "short": "Công cụ đo hướng cốt lõi của Phong Thủy cổ điển, chia 360° thành 24 Sơn (mỗi Sơn 15°).",
    "detail": "Khi đo bằng điện thoại hoặc La Kinh vật lý trong nhà đô thị, cần đứng cách khung sắt, thang máy và thiết bị điện tối thiểu 2 m, tốt nhất 3 m (lùi thêm 1 m mà số độ không đổi là đạt) để tránh nhiễu từ.",
    "citation": {
      "classic": "La Kinh Thấu Giải; Thẩm Thị Huyền Không Học.",
      "drive": "Tuyển tập số 24 · Bài 44 (tr. 235–237) & Bài 45 (tr. 240–245)."
    },
    "example": "Khi học Huyền Không Phi Tinh, chỉ cần tập trung vào vòng 24 Sơn Địa Bàn Chính Châm (Tiên–Hậu Thiên Bát Quái và độ số 0°–360°) của La Kinh Tam Nguyên, kết hợp đo cách vật kim loại 2–3 m.",
    "related": [
      "la-kinh",
      "hai-muoi-bon-son",
      "phan-kim"
    ]
  },
  "nguyen-dan-ban": {
    "term": "Nguyên Đán Bàn & Vận Bàn",
    "han": "元旦盤 / 運盤",
    "etymology": "Bàn gốc Lạc Thư (5 nhập Trung Cung) và Bàn Đương Vận (sao Vận nhập Trung Cung)",
    "category": "Huyền Không",
    "short": "Nguyên Đán Bàn là ma phương Lạc Thư gốc có sao 5 ở Trung Cung; Vận Bàn là bàn phi thuận từ sao Đương Vận (VD: Vận 9 lấy sao 9 nhập Trung Cung).",
    "detail": "Mọi phép lập Tinh Bàn Huyền Không đều bắt đầu từ hai lớp nền này: Nguyên Đán Bàn cố định 9 cung phương vị (1 Bắc, 9 Nam, 3 Đông, 7 Tây...), còn Vận Bàn thay đổi mỗi 20 năm để xác định Vận Tinh tại Tọa và Hướng làm cơ sở khởi Sơn Tinh và Hướng Tinh.",
    "example": "Trong Vận 9 (2024–2043), Vận Bàn có sao 9 ở Trung Cung, sao 1 ở Tây Bắc (Càn), sao 4 ở Nam (Ly) và sao 5 ở Bắc (Khảm).",
    "citation": {
      "classic": "Thẩm Thị Huyền Không Học (Quyển 1 — Lượng Thiên Xích & Khởi Lệ).",
      "drive": "Tuyển tập số 24 · Bài 38 & Bài 41; Tuyển tập số 26 · Bài 45."
    },
    "related": [
      "lac-thu",
      "tam-nguyen-cuu-van",
      "van-9"
    ]
  },
  "hoa-sat-hai-lop": {
    "term": "Hóa Sát Hai Lớp (Kiến Trúc → Ngũ Hành)",
    "han": "化煞二層",
    "etymology": "Xử lý hình sát theo trình tự vật lý/kiến trúc trước, điều hòa Ngũ Hành sau",
    "category": "Sát Khí & Hóa Giải",
    "short": "Quy chuẩn hóa giải thực chiến phi mê tín: Lớp 1 dùng kiến trúc – vật lý (cách âm, che nắng, uốn luồng gió), Lớp 2 mới bổ trợ màu sắc/vật liệu Ngũ Hành.",
    "detail": "Cổ thư Loan Đầu luôn nhấn mạnh Hình đi trước Khí. Một chiếc gương nhỏ hay vật phẩm phong thủy không thể triệt tiêu tiếng ồn đường lớn, bức xạ nắng chiều hay gió hút hành lang; chỉ khi xử lý triệt để bằng kính hộp, rèm 2 lớp, tủ đệm Huyền Quan và cây xanh (Lớp 1) rồi cân chỉnh màu sắc/ánh sáng (Lớp 2) thì khí trường mới thực sự ổn định.",
    "example": "Hóa giải căn hộ nắng gắt hướng Tây: Lớp 1 dán phim cách nhiệt + rèm 2 lớp; Lớp 2 chọn tông trắng ngà/ghi sáng hành Kim giúp tiết Thổ sát và dịu mắt.",
    "citation": {
      "classic": "Dương Trạch Tam Yếu; Táng Thư (Hình pháp vi thể).",
      "drive": "Tổng hợp hiện đại (kết hợp Tuyển tập số 12 · Bài 98 & Tuyển tập số 36 · Bài 63 tr. 348–352)."
    },
    "related": [
      "hoa-giai-khong-dung-vat-pham",
      "huyen-quan",
      "ngu-hanh-thong-quan"
    ]
  },
  "tham-dau-sat": {
    "term": "Thám Đầu Sát & Bức Áp Sát",
    "han": "探頭煞 / 逼壓煞",
    "etymology": "Thám Đầu = khối nhà nhỏ nhô đầu sau nhà lớn; Bức Áp = công trình cao lớn áp sát mặt tiền",
    "category": "Sát Khí & Hóa Giải",
    "short": "Hai hình sát phổ biến ở hẻm nhỏ đô thị: nhà đối diện quá cao áp sát che kín ánh sáng (Bức Áp) hoặc khối tum/mái nhô lấp ló phía sau (Thám Đầu).",
    "detail": "Trong các ngõ nhỏ tại Việt Nam, khi tòa nhà đối diện cao gấp nhiều lần và cách mặt tiền quá gần, khoảng Ngoại Minh Đường bị bóp nghẹt gây cảm giác đè nén, thiếu sáng tự nhiên và ẩm khí kéo dài.",
    "example": "Nhà phố hẻm 3m bị chung cư mini đối diện che sáng: mở rộng cửa kính lấy sáng tán xạ kết hợp giếng trời bên trong và tăng đèn ánh sáng trung tính ở tiền sảnh.",
    "citation": {
      "classic": "Dương Trạch Thập Thư (Ngoại Lục Sự).",
      "drive": "Tuyển tập số 19 · Bài 19; Tuyển tập số 22 · Bài 54; Tuyển tập số 36 · Bài 70."
    },
    "related": [
      "ngoai-minh-duong",
      "thien-tram-sat",
      "gieng-troi"
    ]
  },
  "nhap-tu": {
    "term": "Nhập Tù",
    "han": "入囚",
    "etymology": "Sao đương vận bay vào Trung Cung bị giam hãm giữa nhà, mất khả năng tỏa khí ra ngoài",
    "category": "Huyền Không",
    "short": "Hiện tượng Hướng Tinh (hoặc Sơn Tinh) đương vận rơi vào Trung Cung (ô giữa), làm tài khí hoặc nhân khí bị 'nhốt' khi bước sang Vận tương ứng.",
    "detail": "Ví dụ điển hình trong Vận 9 (2024–2043): nhà dựng Vận 8 hướng Càn (315°) hoặc Vận 7 hướng Dậu (270°) có Hướng Tinh 9 nằm ngay Trung Cung nên từ năm 2024 tài khí rơi vào thế Nhập Tù; công cụ Trợ lý 5 Bước tự động chuyển ưu tiên cung tài sang sao sinh khí 1. Cách giảm nhẹ thực tế là giữ Trung Cung sáng rộng, thông thoáng (không đặt vách kín, kho nặng hay WC giữa nhà).",
    "example": "Nhà Vận 8 hướng Càn (315°) sang năm 2024 có Hướng Tinh 9 bị Nhập Tù tại Trung Cung: ưu tiên mở thoáng sảnh giữa nhà và kích hoạt cung có sao Nhất Bạch (1) để đỡ tài khí.",
    "citation": {
      "classic": "Thẩm Thị Huyền Không Học (Nhập Tù luận).",
      "drive": "Tuyển tập số 19 (tr. 380); Tuyển tập số 22 (tr. 411, 415–416)."
    },
    "related": [
      "huyen-khong-phi-tinh",
      "trung-cung",
      "van-9"
    ]
  },
  "trach-quai": {
    "term": "Trạch Quái (Tính theo Tọa)",
    "han": "宅卦",
    "etymology": "Quẻ đại diện của ngôi nhà trong Bát Trạch, định theo phương Tọa (lưng nhà)",
    "category": "Bát Trạch",
    "short": "Quẻ Bát Trạch của ngôi nhà luôn tính theo phương TỌA (lưng nhà), không tính theo hướng cửa chính.",
    "detail": "Rất nhiều người mới nhầm lẫn lấy hướng mặt tiền để gọi tên Trạch Quái. Thực tế, nhà quay mặt về hướng Tây có lưng tựa hướng Đông (quẻ Chấn) nên thuộc Chấn Trạch (Đông Tứ Trạch), không phải Tây Tứ Trạch. Khi phân bổ công năng trong nhà, Trạch Quái phối với 8 phương vị tạo ra 8 cung Du Niên cố định của ngôi nhà.",
    "example": "Nhà phố mặt tiền quay hướng Tây (270°) → lưng nhà Tọa Đông (90°) → Chấn Trạch (Đông Tứ Trạch); còn nhà mặt tiền hướng Nam (180°) → Tọa Bắc (0°) → Khảm Trạch (Đông Tứ Trạch).",
    "citation": {
      "classic": "Bát Trạch Minh Cảnh (Nhược Quan Đạo Nhân, 1790).",
      "drive": "Tuyển tập số 21 · Bài 37–39 & tr. 147–148."
    },
    "related": [
      "dong-tay-tu-trach",
      "quai-menh",
      "huong-nha-toa-son"
    ]
  },
  "song-son": {
    "term": "Song Sơn (12 Cặp Nhị Thập Tứ Sơn)",
    "han": "雙山",
    "etymology": "Mỗi cặp gồm 2 sơn liền kề trên La Kinh gộp chung một Địa Chi đại diện",
    "category": "Huyền Không",
    "short": "Quy tắc ghép 24 Sơn thành 12 cặp Song Sơn (mỗi cặp mang 1 Địa Chi) để tra Xung Sơn, Tam Sát và Trạch Nhật cho các sơn thuộc Thiên Can và Tứ Duy.",
    "detail": "Trên vòng 24 Sơn chỉ có 12 sơn mang tên Địa Chi; 12 sơn còn lại là 8 Thiên Can (Giáp, Ất, Bính, Đinh, Canh, Tân, Nhâm, Quý) và 4 Tứ Duy (Càn, Khôn, Cấn, Tốn). Phép Song Sơn ghép mỗi sơn đó với Địa Chi đi kèm: Nhâm–Tý, Quý–Sửu, Cấn–Dần, Giáp–Mão, Ất–Thìn, Tốn–Tỵ, Bính–Ngọ, Đinh–Mùi, Khôn–Thân, Canh–Dậu, Tân–Tuất, Càn–Hợi.",
    "example": "Nhà Tọa Cấn (45°) quy theo cặp Song Sơn Cấn–Dần nên dùng Địa Chi Dần để kiểm tra Xung Sơn (kỵ ngày Thân) và Tam Sát trong công cụ Trạch Nhật.",
    "citation": {
      "classic": "Khâm Định Hiệp Kỷ Biện Phương Thư (Quyển 2 — Song Sơn Ngũ Hành).",
      "drive": "Tuyển tập số 19 · Bài 86; Tuyển tập số 24 · Bài 44–45."
    },
    "related": [
      "hai-muoi-bon-son",
      "dia-chi",
      "trach-nhat"
    ]
  },
  "do-tu-thien": {
    "term": "Độ Từ Thiên (Magnetic Declination)",
    "han": "磁偏角",
    "etymology": "Góc lệch giữa Bắc từ (kim nam châm) và Bắc thật (kinh tuyến địa lý / bản đồ vệ tinh)",
    "category": "Nền tảng",
    "short": "Góc chênh lệch giữa phương Bắc từ của La Kinh với phương Bắc thật trên bản đồ vệ tinh, thay đổi theo vị trí địa lý và thời gian.",
    "detail": "Theo mô hình từ trường thế giới WMM cuối năm 2026, Bắc từ tại Việt Nam lệch so với Bắc thật khoảng −1,7° ở Hà Nội, −1,4° ở Đà Nẵng và −0,6° ở TP.HCM. Kham Dư lập Tinh Bàn theo Bắc từ, tức dùng thẳng số đọc trên La Kinh. Chỉ khi so với bản đồ mới quy đổi: từ La Kinh sang bản đồ thì trừ 1,7° (Hà Nội), từ bản đồ sang La Kinh thì cộng 1,7°. Mức lệch này đủ làm đổi ngưỡng 3° giữa Hạ Quái và Thế Quái.",
    "example": "Trục nhà ở Hà Nội đo trên bản đồ vệ tinh (Bắc thật) được 180° thì kim La Kinh tại chỗ chỉ khoảng 181,7°. Nhập 181,7° vào Tinh Bàn, không nhập 180°.",
    "citation": {
      "classic": "Tổng hợp hiện đại (Địa vật lý — Mô hình từ trường thế giới WMM 2025–2030).",
      "drive": "Tuyển tập số 31 · Bài 61 (tr. 354: Bắc từ và Bắc thật lệch nhau); Tuyển tập số 12 · Bài 31 (tr. 150). Số độ lệch từng thành phố lấy theo mô hình WMM."
    },
    "related": [
      "la-kinh",
      "phan-kim",
      "ha-quai-the-quai"
    ]
  },
  "tho-on-tho-phu": {
    "term": "Thổ Ôn · Thổ Phủ",
    "han": "土瘟 · 土府",
    "etymology": "Các thần sát quản việc động đất, đào móng trong hệ thống Trạch Nhật",
    "category": "Dịch Lý & Tiết Khí",
    "short": "Nhóm ngày/tháng kỵ đào đất, động thổ, sửa móng theo Hiệp Kỷ Biện Phương Thư; ít ảnh hưởng đến các việc không động thổ như dọn vào ở.",
    "detail": "Khi lập kế hoạch khởi công xây mới hoặc đào móng lớn, ngoài 4 tầng lọc chính (Xung Tọa Sơn, Tuế Phá, Nguyệt Phá, Tam Sát), người thực hành cần rà thêm ngày phạm Thổ Ôn, Thổ Phủ để tránh đào xới vào ngày kỵ thổ. Với lễ nhập trạch hoặc sắp xếp nội thất không đục phá nền móng thì không cần kiêng quá mức.",
    "example": "Cùng một ngày trong tháng nhưng nếu rơi vào Thổ Ôn thì tránh dùng để đào móng động thổ, chỉ giữ lại cho các công việc nhẹ không động đất.",
    "citation": {
      "classic": "Khâm Định Hiệp Kỷ Biện Phương Thư (Quyển 10–11).",
      "drive": "Tuyển tập số 26 · Bài 32 (tr. 166) & Bài 62 (tr. 317)."
    },
    "related": [
      "trach-nhat",
      "dong-tho-nhap-trach",
      "kien-tru-thap-nhi-truc"
    ]
  },
  "gio-nhat-pha": {
    "term": "Giờ Nhật Phá (Lọc Giờ Trạch Nhật)",
    "han": "日破時",
    "etymology": "Khung giờ có Địa Chi đối xung (Lục Xung) với Địa Chi của ngày đang chọn",
    "category": "Dịch Lý & Tiết Khí",
    "short": "Khung giờ 2 tiếng bị xung trực diện với Địa Chi ngày — cần loại bỏ đầu tiên ở bước chọn giờ động thổ hoặc nhập trạch.",
    "detail": "Quy trình Trạch Nhật chuẩn lọc tuần tự 4 tầng: Năm → Tháng → Ngày → Giờ. Sau khi chọn được ngày sạch, phải tránh khung giờ có Địa Chi xung với ngày (giờ Nhật Phá), đồng thời tránh thêm giờ xung Tọa Sơn và giờ xung tuổi gia chủ. Ví dụ ngày Đinh Hợi thì giờ Tỵ (09:00–11:00) là giờ Nhật Phá.",
    "example": "Làm lễ nhập trạch ngày Đinh Hợi (09/03/2027) cho nhà Tọa Tý, gia chủ 1990 (Ngọ): tránh giờ Tỵ (Nhật Phá), giờ Ngọ (xung Tọa) và giờ Tý (xung tuổi) → chọn giờ Mão (05–07h) hoặc giờ Thìn (07–09h).",
    "citation": {
      "classic": "Hiệp Kỷ Biện Phương Thư: quyển 7 và quyển 9 (thần sát của giờ khởi từ Chi ngày).",
      "drive": "Tuyển tập số 21 · Bài 15 (tr. 44–46); Tuyển tập số 26 · Bài 37."
    },
    "related": [
      "nhat-pha",
      "luc-xung",
      "trach-nhat"
    ]
  },
  "kim-lau": {
    "term": "Kim Lâu",
    "han": "金樓",
    "etymology": "Tục tính tuổi làm nhà dân gian dựa trên số dư tuổi mụ chia cho 9 (dư 1, 3, 6, 8)",
    "category": "Đời sống",
    "short": "Quy tắc tính tuổi xây nhà phổ biến trong dân gian Việt Nam (tuổi mụ chia 9 dư 1, 3, 6, 8), không nằm trong hệ thống cổ thư Huyền Không hay Hiệp Kỷ chính tông.",
    "detail": "Hiệp Kỷ Biện Phương Thư không dùng phép Kim Lâu để cấm xây nhà; thay vào đó cổ thư đặt trọng tâm vào phương vị Tọa Sơn (tránh Tuế Phá, Tam Sát, Ngũ Hoàng) và điều kiện tài chính – thời tiết thực tế. Nếu gia đình vẫn muốn giữ tâm lý yên tâm theo tập tục địa phương, có thể tham khảo nhẹ nhàng nhưng không nên bỏ lỡ thời điểm thi công thuận lợi chỉ vì lệ tục dân gian.",
    "example": "Gia chủ sinh năm 1990 dự định sửa nhà năm 2027 (38 tuổi mụ, 38 chia 9 dư 2 — không phạm Kim Lâu); tuy nhiên vẫn cần kiểm tra tầng Năm đối với Tọa nhà trong công cụ Trạch Nhật trước khi động thổ.",
    "citation": {
      "classic": "Tập tục dân gian (Hiệp Kỷ Biện Phương Thư không dùng để cấm xây nhà).",
      "drive": "Tuyển tập số 36 · Bài 64 (tr. 353–358: Kim Lâu, Hoang Ốc, Tam Tai)."
    },
    "related": [
      "hoang-oc",
      "trach-nhat",
      "dong-tho-nhap-trach"
    ]
  },
  "hoang-oc": {
    "term": "Hoang Ốc",
    "han": "荒屋",
    "etymology": "Nghĩa đen 'nhà bỏ hoang' — phép bấm 6 cung tuổi dân gian khi làm nhà",
    "category": "Đời sống",
    "short": "Tập tục dân gian chia tuổi làm nhà thành 6 cung (Nhất Cát, Nhì Nghi, Tam Địa Sát, Tứ Tấn Tài, Ngũ Thọ Tử, Lục Hoang Ốc), không thuộc kinh điển Huyền Không hay Hiệp Kỷ.",
    "detail": "Tương tự Kim Lâu, Hoang Ốc là tập tục truyền miệng về sau và nhiều dị bản cách tính khác nhau giữa các vùng. Trong thực hành phong thủy chính tông phi mê tín, ưu tiên hàng đầu là Loan Đầu, kết cấu an toàn, tài chính vững và lọc ngày sạch theo Tọa Sơn; không nên vì kiêng Hoang Ốc mà làm thủ tục 'mượn tuổi' rườm rà thiếu căn cứ.",
    "example": "Khi mua căn hộ đã hoàn thiện để dọn vào ở, không cần kiêng Hoang Ốc hay làm lễ mượn tuổi — chỉ cần chọn ngày giờ nhập trạch sạch theo Tọa nhà và tổ chức dọn vào gọn gàng.",
    "citation": {
      "classic": "Tập tục dân gian (không có trong Hiệp Kỷ Biện Phương Thư).",
      "drive": "Tuyển tập số 36 · Bài 64 (tr. 353–358)."
    },
    "related": [
      "kim-lau",
      "trach-nhat",
      "tran-trach"
    ]
  },
  "khau-quyet-che-hoa": {
    "term": "Khẩu Quyết Chế Hóa Bát Trạch",
    "han": "制化口訣",
    "etymology": "Nguyên tắc dùng 3 sao Cát chế hóa 3 sao Hung tương ứng trong Bát Trạch",
    "category": "Bát Trạch",
    "short": "Ba cặp chế hóa kinh điển khi nhà phạm hướng xấu: Sinh Khí giáng Ngũ Quỷ, Thiên Y chế Tuyệt Mệnh, Diên Niên yểm Lục Sát.",
    "detail": "Khi Mệnh và Trạch khác nhóm khiến cửa chính rơi vào cung Hung, Bát Trạch Minh Cảnh dùng phương hướng bếp (Táo Vị) hoặc hướng giường/cửa phụ quay về đúng sao Cát chế hóa để giảm bất lợi. Trong đó, Thiên Y (Thổ) chế Tuyệt Mệnh (Kim/Âm Kim), Sinh Khí (Mộc) giáng Ngũ Quỷ (Hỏa), và Diên Niên (Kim) yểm Lục Sát (Thủy). Đây là chế hóa, không phải tương khắc: cả ba cặp đều tương sinh theo Ngũ Hành (Thổ sinh Kim, Mộc sinh Hỏa, Kim sinh Thủy).",
    "example": "Chồng cung Khảm (Đông Tứ) ở căn hộ cửa Tây Nam (phạm Tuyệt Mệnh): ưu tiên xoay hướng bếp về chính Đông (cung Thiên Y của Khảm) theo đúng câu 'Thiên Y chế Tuyệt Mệnh'.",
    "citation": {
      "classic": "Bát Trạch Minh Cảnh (Nhược Quan Đạo Nhân, 1790).",
      "drive": "Tuyển tập số 21 · Bài 33 & Bài 74."
    },
    "related": [
      "bat-trach",
      "tu-cat-tu-hung",
      "toa-hung-huong-cat"
    ]
  },
  "nom-am": {
    "term": "Nồm Ẩm (Vi Khí Hậu Miền Bắc)",
    "han": "Thuật ngữ khí hậu Việt Nam",
    "etymology": "Hiện tượng độ ẩm không khí >85–90% gây đọng nước trên sàn, tường vào cuối Đông – đầu Xuân miền Bắc",
    "category": "Loan Đầu",
    "short": "Hiện tượng thời tiết đặc trưng tháng 2–4 ở miền Bắc Việt Nam làm sàn đổ mồ hôi, nấm mốc đồ gỗ và giảm mạnh hiệu quả làm mát bay hơi.",
    "detail": "Vào ngày trời nồm, mở toang cửa sổ đón gió ẩm bên ngoài chỉ làm nhà càng ướt hơn — ngược hẳn với quy tắc thông gió ngày khô ráo. Cách xử lý đúng chuẩn vi khí hậu là đóng kín cửa sổ, bật máy hút ẩm hoặc điều hòa chế độ Dry (giữ ẩm phòng 50–60%), lát vật liệu ít ngưng tụ và bật quạt hút WC sau khi tắm.",
    "example": "Tháng 3 miền Bắc độ ẩm ngoài trời 92%: đóng kín cửa ban công hướng Đông Nam, chạy máy hút ẩm giữ phòng ở mức 55% để tránh ẩm mốc tủ gỗ, sàn trơn trượt và bệnh hô hấp.",
    "citation": {
      "classic": "Tổng hợp hiện đại (Kiến trúc nhiệt đới & Vi khí hậu Việt Nam).",
      "drive": "Tổng hợp hiện đại (không có bài riêng trong 12 tập đã đối chiếu)."
    },
    "related": [
      "vi-khi-hau-nha-o",
      "xuan-phan-thu-phan",
      "gieng-troi"
    ]
  },
  "loi-thoat-nan-thu-hai": {
    "term": "Lối Thoát Nạn Thứ Hai (PCCC Nhà Ống)",
    "han": "Thuật ngữ an toàn cháy PCCC",
    "etymology": "Lối thoát hiểm độc lập (ban công mở, cửa sổ thoát nạn, lối lên mái) ngoài cầu thang bộ chính",
    "category": "Loan Đầu",
    "short": "Yêu cầu an toàn cháy sống còn đối với nhà ống có giếng trời gộp cầu thang: luôn có lối thoát thứ hai không bị hàn kín 'chuồng cọp'.",
    "detail": "Khi nhà ống để xe máy/xe điện ở tầng 1 và dùng giếng trời kết hợp cầu thang tạo hiệu ứng ống khói, nếu xảy ra cháy thì khói độc sẽ bốc kín trục thang trong vài phút. Bắt buộc phải có cửa ngăn cháy/ngăn khói tách khu để xe với cầu thang, không sạc xe điện qua đêm ở lối thoát, lắp đầu báo khói mỗi tầng và mở sẵn lối thoát nạn thứ hai qua ban công (có cửa mở khẩn cấp) hoặc lên mái sang nhà kế bên.",
    "example": "Nhà ống 4 tầng mặt tiền 4 m: cải tạo khung sắt ban công tầng 2–4 có cánh cửa mở khóa bên trong kèm thang dây thoát hiểm, tách khu để xe tầng 1 bằng vách/cửa ngăn cháy có gioăng ngăn khói.",
    "citation": {
      "classic": "Tổng hợp hiện đại (Luật PCCC và CNCH 55/2024/QH15; QCVN 06:2022/BXD sửa đổi 1:2023).",
      "drive": "Tổng hợp hiện đại (không có bài riêng trong 12 tập đã đối chiếu)."
    },
    "related": [
      "gieng-troi",
      "noi-khau",
      "vi-khi-hau-nha-o"
    ]
  },
  "van-chung-cu": {
    "term": "Vận Của Chung Cư (Đại & Tiểu Thái Cực)",
    "han": "大廈元運",
    "etymology": "Cách xác định Vận lập Tinh Bàn cho căn hộ chung cư cao tầng dựa trên năm hoàn công tòa nhà và năm nhập trạch",
    "category": "Huyền Không",
    "short": "Vận gốc của tòa chung cư xác định theo thời điểm tòa nhà hoàn công và bắt đầu có cư dân nhập trạch (đổi mốc theo Lập Xuân); cải tạo nội thất đơn lẻ thường không tự đổi Vận gốc.",
    "detail": "Vì toàn bộ tòa chung cư dùng chung kết cấu móng, mái và trục kỹ thuật, Đại Thái Cực của tòa nhà bám theo Vận lúc hoàn công và đưa vào sử dụng (ví dụ bàn giao từ sau 04/02/2024 là Vận 9, bàn giao năm 2018 là Vận 8). Khi mua lại căn hộ cũ từ Vận 8 sang ở trong Vận 9, cần lập Tinh Bàn theo Vận gốc (Vận 8) trước để đọc vị trí sao 9 và sao 1, đồng thời kiểm tra nguy cơ Nhập Tù ở Trung Cung.",
    "example": "Căn hộ bàn giao và có cư dân ở từ năm 2019 (Vận 8), đến năm 2026 chủ mới mua lại chỉ sơn sửa nhẹ: vẫn lập Tinh Bàn gốc Vận 8 rồi ưu tiên kích hoạt cung có sao 9 và sao 1 đương vận.",
    "citation": {
      "classic": "Tổng hợp hiện đại (ứng dụng nguyên lý Đại–Tiểu Thái Cực của Thẩm Thị Huyền Không Học).",
      "drive": "Tổng hợp hiện đại, không có trong 12 tập đã đối chiếu."
    },
    "related": [
      "van-9",
      "dai-thai-cuc-tieu-thai-cuc",
      "nhap-tu"
    ]
  }
};

