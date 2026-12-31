// Kham Dư v33.0 — Bộ kết xuất Bảng học thuật & Sơ đồ SVG kiến trúc Trước → Sau (100% Offline)
    function renderCaseDiagramSVG(type) {
      if (!type) return "";
      const CASE_DIAGRAM_PLATES = {
        "classic-thandai": {
          src: "assets/casediag-01-classic-thandai.webp",
          northDeg: 0,
          badge: "Án lệ 01 · Thần Đài — Đối chiếu Trước → Sau",
          caption: "Trước: Nhà cũ Cấn→Khôn mở khí khẩu Đoài bị gió lùa xung khắc · Sau: Dời sang nhà Canh→Giáp bố cục hình bình cổ gọn cổ, tụ khí êm bên trong."
        },
        "classic-loxung": {
          src: "assets/casediag-02-classic-loxung.webp",
          northDeg: 0,
          badge: "Án lệ 02 · Lộ Xung hông Nam — Đối chiếu Trước → Sau",
          caption: "Trước: Nhà Giáp→Canh mặt tiền hướng Tây bị đường thẳng đâm thẳng hông phương Ly (Nam) · Sau: Xây tường chắn kiên cố kết hợp hàng cây đệm hóa giải xung lực."
        },
        "classic-ongkhoi": {
          src: "assets/casediag-03-classic-ongkhoi.webp",
          northDeg: 0,
          badge: "Án lệ 03 · Ống khói Đông Nam — Đối chiếu Trước → Sau",
          caption: "Trước: Ống khói nhà sau áp sát góc Đông Nam (3–7, V5) gây bức xạ nhiệt và nguy cơ hỏa hoạn · Sau: Dựng vách cách nhiệt chống cháy, tạo khe thoáng và thỏa thuận dời ống xả."
        },
        "classic-cauthang-dan": {
          src: "assets/casediag-04-classic-cauthang-dan.webp",
          northDeg: 0,
          badge: "Án lệ 04 · Cầu thang phương Dần — Đối chiếu Trước → Sau",
          caption: "Trước: Đường đâm thẳng cửa Nam, cầu thang góc Dần đổ thẳng ra cửa chính · Sau: Đổi hướng 3 bậc cuối lệch 90°, thêm vách lam Huyền Quan và cặp chậu cây đệm trước cửa."
        },
        "apt-xuyenduong": {
          src: "assets/casediag-05-apt-xuyenduong.webp",
          northDeg: 0,
          badge: "Án lệ 05 · Căn hộ Xuyên Đường — Đối chiếu Trước → Sau",
          caption: "Trước: Cửa chính đối diện sảnh thang máy, gió thổi thẳng một mạch ra ban công gây Xuyên Đường · Sau: Đặt vách lam Huyền Quan đổi dòng khí uốn lượn êm ái quanh phòng khách."
        },
        "tube-stair": {
          src: "assets/casediag-06-tube-stair.webp",
          northDeg: 45,
          badge: "Án lệ 06 · Nhà ống cầu thang giữa — Đối chiếu Trước → Sau",
          caption: "Trước: Cầu thang đặt giữa nhà đối diện cửa chính, hậu trạch bí tối thiếu đối lưu · Sau: Ép thang sát tường bên, thêm vách đệm cửa và mở giếng trời cuối nhà hút gió tự nhiên."
        },
        "west-heat": {
          src: "assets/casediag-07-west-heat.webp",
          northDeg: 0,
          badge: "Án lệ 07 · Phòng ngủ nắng Tây — Đối chiếu Trước → Sau",
          caption: "Trước: Nắng Tây chiếu gắt trực tiếp vào tường và đầu giường gây tích nhiệt khó ngủ · Sau: Dán phim cách nhiệt kèm rèm dày chắn Tây, dời giường sang tường Đông mát tĩnh."
        },
        "phancung": {
          src: "assets/casediag-08-phancung.webp",
          northDeg: 90,
          badge: "Án lệ 08 · Đường Phản Cung — Đối chiếu Trước → Sau",
          caption: "Trước: Cửa chính đặt ngay đỉnh lồi đường cong Phản Cung hứng trọn xung lực xe cộ · Sau: Trồng hàng cây đệm kết hợp tường thấp bo cong đỉnh cung và dời cổng lệch sang góc kín gió."
        },
        "thophau": {
          src: "assets/casediag-09-thophau.webp",
          northDeg: 180,
          badge: "Án lệ 09 · Nhà đất thóp hậu — Đối chiếu Trước → Sau",
          caption: "Trước: Đất hình thang thóp hậu khiến phòng méo góc, kê đồ chật hẹp · Sau: Vuông hóa không gian sinh hoạt 90°, dùng tủ âm tường lấp góc vát và mở giếng trời cuối nhà."
        },
        "office-23": {
          src: "assets/casediag-10-office-23.webp",
          northDeg: 0,
          badge: "Án lệ 10 · Văn phòng Đấu Ngưu Sát — Đối chiếu Trước → Sau",
          caption: "Trước: Phòng họp đặt cung Tây (V2–LN3) dễ tranh cãi, còn cung Đông Bắc vượng khí (9–9) bị làm kho giấy · Sau: Chuyển khu Tây thành góc tĩnh đèn ấm, dời phòng họp chính sang Đông Bắc thoáng sáng."
        },
        "altar-wc": {
          src: "assets/casediag-11-altar-wc.webp",
          northDeg: 0,
          badge: "Án lệ 11 · Ban thờ áp tường WC — Đối chiếu Trước → Sau",
          caption: "Trước: Ban thờ tựa trực tiếp vách nhà vệ sinh ẩm thấp và nằm dưới dầm ngang · Sau: Dời ban thờ sang mảng tường sạch vững chắc góc trên phải, ngăn cách hoàn toàn với khu ướt và dầm."
        },
        "kitchen-wc": {
          src: "assets/casediag-12-kitchen-wc.webp",
          northDeg: 0,
          badge: "Án lệ 12 · Bếp xung cửa WC — Đối chiếu Trước → Sau",
          caption: "Trước: Cửa nhà vệ sinh mở thẳng vào bếp nấu và chậu rửa đặt quá sát bếp · Sau: Dời bếp sang nhánh tường phải lệch trục cửa WC, thêm tủ đệm chắn cửa và nới rộng khoảng sơ chế giữa bếp – chậu."
        },
        "classic-buucuc": {
          src: "assets/casediag-13-classic-buucuc.webp",
          northDeg: 0,
          badge: "Án lệ 13 · Bưu cục Đông Bắc (6–7) — Đối chiếu Trước → Sau",
          caption: "Trước: Quầy tiền đặt góc khuất Đông Bắc (6–7) nhiều điểm mù an ninh, dễ sơ hở thất thoát · Sau: Đóng khung quầy kính an toàn, mở thoáng tầm nhìn từ sảnh chính và phân luồng xếp hàng rõ ràng."
        },
        "classic-trinhtran": {
          src: "assets/casediag-14-classic-trinhtran.webp",
          northDeg: 0,
          badge: "Án lệ 14 · Nhà Trịnh Trấn đo độ chuẩn — Đối chiếu Trước → Sau",
          caption: "Trước: Tầng 2 Tây Bắc êm ấm nhưng góc Đông Nam tầng 1 bị ép sát ngõ hẹp, dễ đo lệch kiêm hướng · Sau: Chỉnh khoảng lùi sân thoáng ngoài trời để đo độ chuẩn xác và cân bằng sinh khí cả hai tầng."
        },
        "classic-duongson": {
          src: "assets/casediag-15-classic-duongson.webp",
          northDeg: 0,
          badge: "Án lệ 15 · Nhà Đường Sơn (WC Tây Bắc) — Đối chiếu Trước → Sau",
          caption: "Trước: WC đặt cung Tây Bắc (Nhị Hắc V7) ẩm bí, dễ gây hoang mang theo tin đồn máy móc · Sau: Giữ WC tọa hung nhưng lắp quạt hút, giữ khô sạch kín cửa và ưu tiên phòng khách – phòng học thoáng sáng."
        },
        "classic-mytran": {
          src: "assets/casediag-16-classic-mytran.webp",
          northDeg: 0,
          badge: "Án lệ 16 · Mỹ Trân & Mộ họ Tôn — Đối chiếu Trước → Sau",
          caption: "Trước: Thế núi sắc nhọn kèm sơn đầu lấp ló phía sau (Thám Đầu Sơn) khiến cát hung xen kẽ · Sau: Khảo sát đồng bộ Loan Đầu – Lý Khí: thế đồi tròn ôm bọc tả hữu, thủy uốn êm trước Minh Đường thoáng rộng."
        }
      };
      if (CASE_DIAGRAM_PLATES[type]) {
        const p = CASE_DIAGRAM_PLATES[type];
        const nDeg = p.northDeg || 0;
        const bx = (-5.2 * Math.sin(nDeg * Math.PI / 180)).toFixed(1);
        const by = (5.2 * Math.cos(nDeg * Math.PI / 180) + 2).toFixed(1);
        const northSvg = (cls, lbl) => `<svg viewBox="-12 -12 24 24" width="24" height="24" class="case-north-badge ${cls}" aria-label="${lbl}"><g class="north-arrow"><circle cx="0" cy="0" r="10.5" fill="rgba(246,243,236,0.92)" stroke="var(--accent)" stroke-width="1" /><g transform="rotate(${nDeg})"><path d="M0 -7.5 L-3.2 1.8 L0 -0.4 L3.2 1.8 Z" fill="var(--bad)" /></g><text x="${bx}" y="${by}" text-anchor="middle" font-size="6" font-weight="700" fill="var(--accent)">B</text></g></svg>`;
        const safeCap = p.caption.replace(/"/g, '&quot;');
        const safeBadge = p.badge.replace(/"/g, '&quot;');
        return `
          <figure class="chapter-hero-plate diag-zoomable kd-ba-card is-slider" data-case-diag-plate="${type}" data-diag-title="${safeBadge}" data-diag-badge="Bản vẽ Án lệ · Kim đỏ B = Bắc" data-diag-caption="${safeCap}" style="margin: 10px 0 8px;">
            <div class="kd-ba-stage" style="--ba-pos: 50%;">
              <img src="${p.src}" alt="" loading="lazy" decoding="async" class="kd-ba-img kd-ba-img-after" onerror="this.closest('figure').style.display='none'" />
              <span class="kd-ba-pill kd-ba-pill-after" aria-hidden="true">SAU · HÓA GIẢI</span>
              <div class="kd-ba-clip">
                <img src="${p.src}" alt="${safeCap}" loading="lazy" decoding="async" class="kd-ba-img kd-ba-img-before" />
                <span class="kd-ba-pill kd-ba-pill-before" aria-hidden="true">TRƯỚC · LỖI</span>
              </div>
              ${northSvg('kd-ba-north', 'Mũi tên hướng Bắc')}
              <input type="range" min="0" max="100" value="50" class="kd-ba-range" aria-label="Kéo so sánh sơ đồ Trước và Sau hóa giải" aria-valuemin="0" aria-valuemax="100" aria-valuenow="50" />
              <div class="kd-ba-divider" aria-hidden="true"><span class="kd-ba-handle">‹ ›</span></div>
            </div>
            <div class="chapter-hero-img-wrap">
              <img src="${p.src}" alt="${safeCap}" loading="lazy" decoding="async" class="chapter-hero-img" onerror="this.closest('figure').style.display='none'" />
              <span class="ba-tag ba-tag-before" aria-hidden="true">TRƯỚC</span>
              <span class="ba-tag ba-tag-after" aria-hidden="true">SAU</span>
              ${northSvg('case-north-left', 'Mũi tên hướng Bắc — Trước cải tạo')}
              ${northSvg('case-north-right', 'Mũi tên hướng Bắc — Sau cải tạo')}
            </div>
            <div class="chapter-hero-bar">
              <div class="chapter-hero-meta">
                <span class="chapter-hero-kicker">${p.badge} · Kim đỏ B = Bắc</span>
                <figcaption class="chapter-hero-caption">${p.caption}</figcaption>
              </div>
              <div class="kd-ba-actions">
                <button type="button" class="kd-ba-mode-btn" aria-pressed="true" title="Xem toàn khung Trước &amp; Sau song song">Song song</button>
                <button type="button" class="diag-zoom-btn shrink-0" aria-label="Phóng lớn sơ đồ án lệ">
                  <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.35-4.35M11 8v6M8 11h6"/></svg>
                  <span>Phóng lớn</span>
                </button>
              </div>
            </div>
          </figure>
        `;
      }
      return "";
    }
    // ====

    const LESSON_TABLES = {
      "v9-24-son": () => {
        const cell = (deg) => {
          const c = calcFlyingStarChart(9, deg, 0, "ha-quai", 0);
          const front = c.pattern === "Song Tinh Hội Hướng";
          const flags = [];
          if (c.specials.some(x => x.includes("Hợp Thập"))) flags.push("Hợp Thập");
          if (c.phanNgam.sit || c.phanNgam.fac) flags.push("Phản Ngâm");
          if (c.phucNgam.sit || c.phucNgam.fac) flags.push("Phục Ngâm");
          return `<div class="font-bold whitespace-nowrap">${c.facing.name} ${deg}°</div><div class="font-semibold whitespace-nowrap" style="color: ${front ? "var(--accent)" : "var(--gold)"};">${front ? "Hội Hướng" : "Hội Tọa"}</div>${flags.map(f => `<div class="text-[11px] whitespace-nowrap" style="color: var(--text-tertiary);">${f}</div>`).join("")}`;
        };
        const dirs = [["Bắc", 0], ["Đông Bắc", 45], ["Đông", 90], ["Đông Nam", 135], ["Nam", 180], ["Tây Nam", 225], ["Tây", 270], ["Tây Bắc", 315]];
        return {
          caption: "Nhà Vận 9 lập Hạ Quái: 24 sơn hướng",
          head: ["Hướng", "Địa Nguyên", "Thiên Nguyên", "Nhân Nguyên"],
          rows: dirs.map(([n, d]) => [`<strong>${n}</strong>`, cell((d + 345) % 360), cell(d), cell(d + 15)]),
          note: "Hội Hướng: hai sao 9 ở phía trước nhà. Hội Tọa: hai sao 9 ở phía sau. Số độ là tâm sơn, dùng được khi lệch không quá 3°."
        };
      },
      "12-truc": () => {
        const color = { nen: "var(--accent)", duoc: "var(--text-primary)", can: "var(--gold)", ky: "var(--danger)" };
        return {
          caption: "12 Trực theo từng việc",
          head: ["Trực", "Dọn về ở", "Động thổ", "Khai trương"],
          rows: TN_TRUC.map(t => [`<strong>${t.name}</strong>`, ...t.use.map(u => `<span class="font-semibold whitespace-nowrap" style="color: ${color[u]};">${TN_USE_LABELS[u]}</span>`)]),
          note: "Nên và Kỵ: sách ghi rõ cho việc đó. Được: sách không nêu, nhưng Trực thuộc nhóm tốt. Cân nhắc: sách không nêu, Trực thuộc nhóm nên tránh. Riêng Mãn với động thổ, quyển 4 kỵ (Thổ Ôn) còn quyển 10 cho sửa nhà; app theo bên thận trọng."
        };
      },
      "hinh-sat-do-thi": () => ({
        caption: "Bảng tra nhanh 7 Hình sát đô thị & cách hóa giải Lớp 1",
        head: ["Hình sát", "Tác động thực tế", "Giải pháp ưu tiên (Lớp 1)"],
        rows: [
          ["<strong>Lộ Xung Sát</strong>", "Đèn pha, bụi, ồn & cảm giác xe lao thẳng", "Lùi sảnh đệm, bồn cây dày, cổng lệch trục"],
          ["<strong>Phản Cung Sát</strong>", "Nằm lưng ngoài khúc cua, dễ va chạm/ồn", "Tường cong đệm, hàng tre xanh dày nhiều lớp"],
          ["<strong>Thiên Trảm Sát</strong>", "Khe hở giữa 2 cao ốc tạo gió rít mạnh", "Kính cách âm dày, lam chắn gió, cây ban công"],
          ["<strong>Cắt Cước Sát</strong>", "Xe lớn/nước xiết áp sát chân tường", "Nâng bậc thềm, rào cách ồn, lùi khoảng đệm"],
          ["<strong>Quang Sát</strong>", "Chói nắng phản xạ từ kính, LED nhấp nháy", "Rèm 2 lớp (voan tán sáng + vải cản quang)"],
          ["<strong>Thanh Sát</strong>", "Tiếng ồn giao thông/công trình kéo dài", "Gioăng cao su kín khít, cửa kính 2 lớp"],
          ["<strong>Thám Đầu Sát</strong>", "Mái/khối nhà đối diện chắn sáng & tầm nhìn", "Mở giếng trời, tăng sáng ấm nội thất"]
        ],
        note: "Lưu ý: Nắng chiều hướng Tây là bất lợi vi khí hậu (nhiệt), xử lý bằng lam gỗ, gạch bông gió và phim cách nhiệt — không xếp vào hình sát trấn yểm."
      }),
      "bat-trach-du-nien": () => ({
        caption: "Phân nhóm Đông / Tây Tứ Trạch & 8 sao Du Niên",
        head: ["Nhóm / Sao", "Ý nghĩa cốt lõi", "Gợi ý bố trí công năng"],
        rows: [
          ["<strong>Đông Tứ</strong>", "Khảm (1) · Ly (9) · Chấn (3) · Tốn (4)", "Phối hợp khi Quái Mệnh thuộc Đông Tứ"],
          ["<strong>Tây Tứ</strong>", "Càn (6) · Khôn (2) · Cấn (8) · Đoài (7)", "Phối hợp khi Quái Mệnh thuộc Tây Tứ"],
          ["<span style='color:var(--accent);font-weight:700;'>Sinh Khí (Cát)</span>", "Năng lượng sinh trưởng, thăng tiến", "Cửa chính, phòng khách, bàn làm việc"],
          ["<span style='color:var(--accent);font-weight:700;'>Thiên Y (Cát)</span>", "Sức khỏe, hồi phục, quý nhân", "Phòng ngủ chính, phòng người lớn tuổi"],
          ["<span style='color:var(--accent);font-weight:700;'>Diên Niên (Cát)</span>", "Ổn định, hòa khí gia đạo", "Phòng khách, phòng vợ chồng, phòng ăn"],
          ["<span style='color:var(--accent);font-weight:700;'>Phục Vị (Cát)</span>", "Bình an, tập trung, học tập", "Bàn học, phòng thiền/đọc sách, bàn thờ"],
          ["<span style='color:var(--danger);font-weight:700;'>4 Cung Hung</span>", "Tuyệt Mệnh · Ngũ Quỷ · Lục Sát · Họa Hại", "WC, kho chứa, cầu thang phụ, tọa bếp"]
        ],
        note: "Trạch quái của ngôi nhà tính theo TỌA (lưng nhà), không tính theo Hướng cửa. Bát Trạch chỉ là lớp tham khảo cá nhân (20%), luôn ưu tiên Loan Đầu (70%) trước."
      }),
      "tam-tang-tai-vi": () => ({
        caption: "Phân biệt nhanh Cửa chính · Phòng khách · Minh Tài Vị vs Ám Tài Vị",
        head: ["Vị trí", "Cách xác định", "Nguyên tắc giữ vượng"],
        rows: [
          ["<strong>Huyền Quan</strong>", "Sảnh đệm sau cửa chính vào nhà", "Đủ sáng, tủ giày gọn, chắn tầm nhìn thẳng"],
          ["<strong>Nội Minh Đường</strong>", "Khoảng thoáng giữa phòng khách", "Rộng sạch, không chắn luồng đi lại trung tâm"],
          ["<strong>Minh Tài Vị</strong>", "Góc chéo 45° từ cửa chính (Loan Đầu)", "Tựa tường đặc, đèn ấm, cây lá tròn xanh"],
          ["<strong>Ám Tài Vị</strong>", "Cung sao 9 hoặc 1 trên Tinh Bàn (Lý Khí)", "Giữ gọn sáng, kích hoạt động nhẹ nếu hợp cục"]
        ],
        note: "Với căn hộ open-plan không có tường ở góc 45°, hãy dùng tủ kệ thấp tạo điểm tựa giả và ưu tiên chăm sóc Ám Tài Vị theo Tinh Bàn."
      }),
      "noi-that-loi-sua": () => ({
        caption: "Bảng tra lỗi nội thất phổ biến & cách sửa chi phí thấp (0 đồng → nhẹ)",
        head: ["Hạng mục", "Lỗi thường gặp", "Cách sửa ưu tiên"],
        rows: [
          ["<strong>Bếp nấu</strong><div class='text-[10.5px] font-bold' style='color:var(--danger);'>Ưu tiên cao</div>", "Sát chậu rửa / đối diện cửa WC", "Chừa đệm ≥60cm; tay co đóng cửa WC"],
          ["<strong>Bếp nấu</strong><div class='text-[10.5px] font-bold' style='color:var(--gold);'>Trung bình</div>", "Gió lùa trực diện / thiếu hút mùi", "Vách kính lửng, hút mùi thoát ngoài"],
          ["<strong>Giường ngủ</strong><div class='text-[10.5px] font-bold' style='color:var(--danger);'>Ưu tiên cao</div>", "Dầm ngang đè trực tiếp trên giường", "Dịch né dầm hoặc đóng trần phẳng"],
          ["<strong>Giường ngủ</strong><div class='text-[10.5px] font-bold' style='color:var(--gold);'>Trung bình</div>", "Tựa cửa sổ hoặc vách hộp WC", "Dịch tựa tường đặc; bọc cách ẩm"],
          ["<strong>Gương soi</strong><div class='text-[10.5px] font-bold' style='color:var(--gold);'>Trung bình</div>", "Chiếu thẳng giường / đối cửa chính", "Xoay sang hông hoặc trong cánh tủ"],
          ["<strong>Bàn làm việc</strong><div class='text-[10.5px] font-bold' style='color:var(--accent);'>Nhẹ</div>", "Quay lưng ra cửa phòng / lối đi", "Xoay góc chéo thấy cửa, tựa tường"],
          ["<strong>Hồ cá</strong><div class='text-[10.5px] font-bold' style='color:var(--danger);'>Ưu tiên cao</div>", "Đặt trong phòng ngủ / cạnh bếp", "Dời ra phòng khách (cung Thủy Vận 9)"]
        ],
        note: "Ưu tiên giải pháp công năng, ánh sáng, thông gió và an toàn trước khi nghĩ tới vật phẩm trang trí."
      }),
      "lo-ban-kich-thuoc-vn": () => {
        const fmt = (mm, rIdx) => {
          const ev = evalLoBan(mm, LOBAN_RULERS[rIdx]);
          const col = ev.cung.good ? "var(--accent)" : "var(--danger)";
          return `<span class="font-bold whitespace-nowrap">${mm} mm</span> <span class="text-[11px] font-semibold" style="color:${col};">(${ev.cung.name})</span>`;
        };
        return {
          caption: "Kích thước phổ biến tại Việt Nam (đối chiếu trực tiếp công cụ Lỗ Ban)",
          head: ["Hạng mục", "Hệ thước", "Rộng chuẩn", "Cao / Sâu chuẩn"],
          rows: [
            ["<strong>Cửa phòng ngủ 1 cánh</strong>", "52.2 cm (Lọt lòng)", fmt(810, 0), fmt(2140, 0)],
            ["<strong>Cửa chính 2 cánh</strong>", "52.2 cm (Lọt lòng)", `${fmt(1260, 0)} / ${fmt(1530, 0)}`, fmt(2120, 0)],
            ["<strong>Cửa nhà vệ sinh</strong>", "52.2 cm (Lọt lòng)", fmt(720, 0), fmt(2080, 0)],
            ["<strong>Tủ bếp dưới</strong>", "42.9 cm (Phủ bì)", fmt(600, 1) + " sâu", fmt(860, 1)],
            ["<strong>Bàn thờ đứng</strong>", "38.8 cm (Phủ bì)", fmt(1270, 2), `${fmt(1270, 2)} cao · ${fmt(610, 2)} sâu`]
          ],
          note: "Mọi cung xanh/đỏ đều được tính tự động từ hàm evalLoBan() trong app. Lưu ý cửa WC không lấy lọt lòng 690 mm vì rơi vào cung xấu trên thước 52.2 cm."
        };
      },
      "xem-nha-15-phut-bang": () => ({
        caption: "Bảng sàng lọc 15 phút khi đi xem mua / thuê nhà",
        head: ["Nhóm", "Dấu hiệu kiểm tra", "Quyết định nhanh"],
        rows: [
          ["<span style='color:var(--danger);font-weight:700;'>Đèn Đỏ (1–3)</span>", "Ngoại sát nặng · tối bí kín · ngập/ồn gắt", "Bỏ qua ngay"],
          ["<span style='color:var(--danger);font-weight:700;'>Đèn Đỏ (4–5)</span>", "Thấm dột/nứt kết cấu · khuyết góc > 1/3", "Bỏ qua ngay"],
          ["<span style='color:var(--danger);font-weight:700;'>Đèn Đỏ (6)</span>", "1 thang thoát nạn, chuồng cọp bịt kín", "Loại vì an toàn tính mạng"],
          ["<span style='color:var(--danger);font-weight:700;'>Đèn Đỏ (7)</span>", "Chưa có sổ / tranh chấp / vướng quy hoạch", "Tuyệt đối không đặt cọc"],
          ["<span style='color:var(--gold);font-weight:700;'>Đèn Vàng</span>", "Không hợp tuổi, xuyên đường, nắng Tây nhẹ", "Thương lượng giá & sửa được"]
        ],
        note: "Dành 15 phút chấm điểm trong công cụ Khảo sát Loan Đầu trước khi xuống cọc — xem nhà ở 2 khung giờ (sáng và chiều muộn) nếu có thể."
      })
    };
    const MODULE_SEALS = {
      "Học phần I": "形",
      "Học phần II": "宅",
      "Học phần III": "氣",
      "Học phần IV": "尺",
      "Học phần V": "居"
    };



    function renderFeatureHeroPlate(key) {
      const p = FEATURE_HERO_PLATES[key];
      if (!p) return "";
      const safeCap = p.caption.replace(/"/g, '&quot;');
      const safeBadge = p.badge.replace(/"/g, '&quot;');
      return `
        <figure class="chapter-hero-plate diag-zoomable" data-feature-plate="${key}" data-diag-title="${safeBadge}" data-diag-badge="Tranh kiến trúc · High-Res" data-diag-caption="${safeCap}" style="margin: 2px 0 4px;">
          <div class="chapter-hero-img-wrap">
            <img src="${p.src}" alt="${safeCap}" loading="eager" decoding="async" class="chapter-hero-img" onerror="this.closest('figure').style.display='none'" />
          </div>
          <div class="chapter-hero-bar">
            <div class="chapter-hero-meta">
              <div class="chapter-hero-kicker">${p.badge}</div>
              <figcaption class="chapter-hero-caption">${p.caption}</figcaption>
            </div>
            <button type="button" class="diag-zoom-btn shrink-0" aria-label="Phóng lớn tranh minh họa">
              <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3M11 8v6M8 11h6"/></svg>
              <span>Phóng lớn</span>
            </button>
          </div>
        </figure>
      `;
    }

    function renderChapterHeroPlate(artId) {
      const p = CHAPTER_HERO_PLATES[artId];
      if (!p) return "";
      const safeCap = p.caption.replace(/"/g, '&quot;');
      return `
        <figure class="chapter-hero-plate diag-zoomable" data-chapter-plate="${artId}" data-diag-title="${p.badge}" data-diag-badge="Tranh kiến trúc · High-Res" data-diag-caption="${safeCap}">
          <div class="chapter-hero-img-wrap">
            <img src="${p.src}" alt="${safeCap}" loading="eager" decoding="async" class="chapter-hero-img" onerror="this.closest('figure').style.display='none'">
          </div>
          <div class="chapter-hero-bar">
            <figcaption class="text-[12px] leading-snug" style="color: var(--text-secondary);">${p.caption}</figcaption>
            <button type="button" class="diag-zoom-btn shrink-0" aria-label="Phóng to tranh minh họa">
              <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.35-4.35M11 8v6M8 11h6"/></svg>
              <span>Xem lớn</span>
            </button>
          </div>
        </figure>
      `;
    }


    function renderModulePlate(modId) {
      const p = MODULE_PLATES[modId];
      if (!p) return MODULE_VIGNETTES[modId] ? `<div class="px-1 -mb-1 opacity-90">${MODULE_VIGNETTES[modId]}</div>` : "";
      return `
        <figure class="module-plate-card" data-module-plate="${modId}">
          <img src="${p.src}" alt="${p.alt}" loading="lazy" decoding="async" class="module-plate-img" onerror="this.closest('figure').style.display='none'">
          <span class="module-plate-tag han-glyph">${p.han}</span>
        </figure>
      `;
    }

    const MODULE_VIGNETTES = {
      "Học phần I": `<svg viewBox="0 0 420 44" class="w-full h-11 block select-none" aria-hidden="true">
        <path d="M12 34 Q58 8 104 26 T196 18 T288 28 T382 14 L408 34" fill="none" stroke="var(--border)" stroke-width="1.2"/>
        <path d="M24 38 Q92 22 160 32 T296 28 T396 36" fill="none" stroke="var(--accent)" stroke-width="1.35" stroke-linecap="round"/>
        <circle cx="210" cy="24" r="3.5" fill="var(--ink-seal)"/>
        <circle cx="210" cy="24" r="8" fill="none" stroke="var(--ink-seal)" stroke-width="0.9" stroke-dasharray="2 2"/>
        <text x="404" y="13" text-anchor="end" class="han-glyph" font-size="11" fill="var(--text-tertiary)">龍脈 · 巒頭</text>
      </svg>`,
      "Học phần II": `<svg viewBox="0 0 420 44" class="w-full h-11 block select-none" aria-hidden="true">
        <rect x="20" y="10" width="96" height="26" fill="none" stroke="var(--border)" stroke-width="1.2"/>
        <path d="M46 36 L68 18 L96 24" fill="none" stroke="var(--accent)" stroke-width="1.3" stroke-dasharray="3 2"/>
        <circle cx="46" cy="36" r="2.8" fill="var(--accent)"/><circle cx="68" cy="18" r="2.8" fill="var(--gold)"/><circle cx="96" cy="24" r="2.8" fill="var(--ink-seal)"/>
        <polygon points="210,6 224,12 228,24 220,36 200,36 192,24 196,12" fill="none" stroke="var(--accent)" stroke-width="1.2"/>
        <circle cx="210" cy="22" r="4" fill="none" stroke="var(--gold)" stroke-width="1.1"/>
        <line x1="250" y1="22" x2="340" y2="22" stroke="var(--border)" stroke-width="1"/>
        <text x="404" y="26" text-anchor="end" class="han-glyph" font-size="11" fill="var(--text-tertiary)">三要 · 八宅</text>
      </svg>`,
      "Học phần III": `<svg viewBox="0 0 420 44" class="w-full h-11 block select-none" aria-hidden="true">
        <g transform="translate(24,6)" stroke="var(--border)" stroke-width="1.1" fill="none">
          <rect x="0" y="0" width="32" height="32"/>
          <line x1="10.7" y1="0" x2="10.7" y2="32"/><line x1="21.3" y1="0" x2="21.3" y2="32"/>
          <line x1="0" y1="10.7" x2="32" y2="10.7"/><line x1="0" y1="21.3" x2="32" y2="21.3"/>
          <circle cx="16" cy="16" r="2.2" fill="var(--ink-seal)" stroke="none"/>
        </g>
        <g transform="translate(210,22)">
          <circle r="16" fill="none" stroke="var(--accent)" stroke-width="1.2"/>
          <circle r="10" fill="none" stroke="var(--gold)" stroke-width="0.9" stroke-dasharray="2 2"/>
          <line x1="-22" y1="0" x2="22" y2="0" stroke="var(--border)" stroke-width="0.9"/>
          <line x1="0" y1="-20" x2="0" y2="20" stroke="var(--border)" stroke-width="0.9"/>
        </g>
        <text x="404" y="26" text-anchor="end" class="han-glyph" font-size="11" fill="var(--text-tertiary)">洛書 · 玄空</text>
      </svg>`,
      "Học phần IV": `<svg viewBox="0 0 420 44" class="w-full h-11 block select-none" aria-hidden="true">
        <line x1="20" y1="26" x2="280" y2="26" stroke="var(--accent)" stroke-width="1.3"/>
        <path d="M20 20v12 M46 22v8 M72 20v12 M98 22v8 M124 20v12 M150 22v8 M176 20v12 M202 22v8 M228 20v12 M254 22v8 M280 20v12" stroke="var(--border)" stroke-width="1.1"/>
        <rect x="72" y="12" width="52" height="6" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="0.9"/>
        <rect x="176" y="12" width="52" height="6" fill="var(--gold-soft)" stroke="var(--gold)" stroke-width="0.9"/>
        <text x="404" y="26" text-anchor="end" class="han-glyph" font-size="11" fill="var(--text-tertiary)">魯班 · 節氣</text>
      </svg>`,
      "Học phần V": `<svg viewBox="0 0 420 44" class="w-full h-11 block select-none" aria-hidden="true">
        <g stroke="var(--border)" stroke-width="1.2" fill="none">
          <rect x="20" y="12" width="64" height="26"/>
          <line x1="20" y1="25" x2="84" y2="25"/>
          <rect x="46" y="12" width="12" height="26" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1"/>
          <path d="M52 34 L52 6" stroke="var(--accent)" stroke-width="1.2" stroke-dasharray="2.5 2"/>
          <rect x="116" y="6" width="38" height="32"/>
          <line x1="116" y1="14" x2="154" y2="14"/><line x1="116" y1="22" x2="154" y2="22"/><line x1="116" y1="30" x2="154" y2="30"/>
        </g>
        <text x="404" y="26" text-anchor="end" class="han-glyph" font-size="11" fill="var(--text-tertiary)">都宅 · 實戰</text>
      </svg>`
    };

    function diagFrame(key, title, badge, viewBox, innerSvg, captionNote) {
      return `
        <figure class="ios-card p-4 diag-zoomable" style="margin: 20px 0;" data-lesson-diagram="${key}" data-diag-title="${title.replace(/"/g, '&quot;')}" data-diag-badge="${badge.replace(/"/g, '&quot;')}" data-diag-caption="${(captionNote || '').replace(/"/g, '&quot;')}">
          <div class="flex items-start justify-between gap-2 mb-2.5">
            <figcaption class="font-editorial text-[14.5px] font-bold leading-snug" style="color: var(--accent);">${title}</figcaption>
            <div class="flex items-center gap-1.5 shrink-0">
              <span class="text-[11px] font-semibold px-2 py-0.5 rounded-md" style="background: var(--bg-subtle); color: var(--text-secondary); border: 1px solid var(--border-hairline);">${badge}</span>
              <button type="button" class="diag-zoom-btn" aria-label="Phóng to sơ đồ ${title.replace(/"/g, '&quot;')}">
                <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.35-4.35M11 8v6M8 11h6"/></svg>
                <span>Soi to</span>
              </button>
            </div>
          </div>
          <svg viewBox="${viewBox}" class="w-full h-auto block rounded-xl select-none" style="background: var(--bg-subtle); border: 1px solid var(--border-hairline);" role="img" aria-label="${title}">
            ${innerSvg}
          </svg>
          ${captionNote ? `<div class="text-[12px] leading-relaxed mt-2.5 pt-2 border-t" style="border-color: var(--border-hairline); color: var(--text-tertiary);">${captionNote}</div>` : ""}
        </figure>
      `;
    }

    const LESSON_DIAGRAMS = {}; // Đã nâng cấp trọn bộ 21/21 sang LESSON_DIAGRAM_PLATES (High-Res WebP)


    function renderLessonDiagramPlate(key) {
      const p = LESSON_DIAGRAM_PLATES[key];
      if (!p) return "";
      const safeCap = p.caption.replace(/"/g, '&quot;');
      const safeBadge = p.badge.replace(/"/g, '&quot;');
      return `
        <figure class="chapter-hero-plate diag-zoomable" data-lesson-diag-plate="${key}" data-diag-title="${safeBadge}" data-diag-badge="Sơ đồ kiến trúc bài học · High-Res" data-diag-caption="${safeCap}" style="margin: 18px 0;">
          <div class="chapter-hero-img-wrap">
            <img src="${p.src}" alt="${safeCap}" loading="lazy" decoding="async" class="chapter-hero-img" onerror="this.closest('figure').style.display='none'" />
          </div>
          <div class="chapter-hero-bar">
            <div class="chapter-hero-meta">
              <div class="chapter-hero-kicker">${p.badge}</div>
              <figcaption class="chapter-hero-caption">${p.caption}</figcaption>
            </div>
            <button type="button" class="diag-zoom-btn shrink-0" aria-label="Phóng lớn sơ đồ bài học">
              <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/></svg>
              Phóng lớn
            </button>
          </div>
        </figure>
      `;
    }

    function renderLessonDiagram(key) {
      if (LESSON_DIAGRAM_PLATES[key]) return renderLessonDiagramPlate(key);
      const build = LESSON_DIAGRAMS[key];
      return build ? build() : "";
    }
    function renderLessonTable(key) {
      const build = LESSON_TABLES[key];
      if (!build) return "";
      const t = build();
      return `
        <figure class="ios-card p-4" style="margin: 20px 0;" data-lesson-table="${key}">
          <figcaption class="font-editorial text-[14.5px] font-bold mb-2.5" style="color: var(--accent);">${t.caption}</figcaption>
          <div class="editorial-table-wrap">
            <table class="editorial-table">
              <thead><tr>${t.head.map(h => `<th>${h}</th>`).join("")}</tr></thead>
              <tbody>${t.rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody>
            </table>
          </div>
          <div class="text-[12px] leading-relaxed mt-3 pt-2.5 border-t" style="border-color: var(--border-hairline); color: var(--text-tertiary);">${t.note}</div>
        </figure>`;
    }

    function renderVNScenarioPlate(id) {
      const p = VN_SCENARIO_PLATES[id];
      if (!p) return "";
      const safeCap = p.caption.replace(/"/g, '&quot;');
      const safeBadge = p.badge.replace(/"/g, '&quot;');
      return `
        <figure class="chapter-hero-plate diag-zoomable" data-vn-plate="${id}" data-diag-title="${safeBadge}" data-diag-badge="Phối cảnh hóa giải · High-Res" data-diag-caption="${safeCap}" style="margin: 8px 0 6px;">
          <div class="chapter-hero-img-wrap">
            <img src="${p.src}" alt="${safeCap}" loading="lazy" decoding="async" class="chapter-hero-img" onerror="this.closest('figure').style.display='none'" />
          </div>
          <div class="chapter-hero-bar">
            <div class="chapter-hero-meta">
              <div class="chapter-hero-kicker">${p.badge}</div>
              <figcaption class="chapter-hero-caption">${p.caption}</figcaption>
            </div>
            <button type="button" class="diag-zoom-btn shrink-0" aria-label="Phóng lớn tranh phối cảnh">
              <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3M11 8v6M8 11h6"/></svg>
              <span>Phóng lớn</span>
            </button>
          </div>
        </figure>
      `;
    }

    // 12 Sơ đồ Mặt bằng / Mặt cắt cho 12 Kịch bản nhà Việt Nam (Gói A)

    function renderVNScenarioDiagramPlate(id) {
      const p = VN_SCENARIO_DIAGRAM_PLATES[id];
      if (!p) return "";
      const safeCap = p.caption.replace(/"/g, '&quot;');
      const safeBadge = p.badge.replace(/"/g, '&quot;');
      return `
        <figure class="chapter-hero-plate diag-zoomable" data-vn-diag-plate="${id}" data-diag-title="${safeBadge}" data-diag-badge="Đối chiếu Trước → Sau · High-Res" data-diag-caption="${safeCap}" style="margin: 10px 0 8px;">
          <div class="chapter-hero-img-wrap">
            <img src="${p.src}" alt="${safeCap}" loading="lazy" decoding="async" class="chapter-hero-img" onerror="this.closest('figure').style.display='none'" />
            <span class="ba-tag ba-tag-before" aria-hidden="true">TRƯỚC</span>
            <span class="ba-tag ba-tag-after" aria-hidden="true">SAU</span>
          </div>
          <div class="chapter-hero-bar">
            <div class="chapter-hero-meta">
              <div class="chapter-hero-kicker">${p.badge}</div>
              <figcaption class="chapter-hero-caption">${p.caption}</figcaption>
            </div>
            <button type="button" class="diag-zoom-btn shrink-0" aria-label="Phóng lớn tranh đối chiếu Trước Sau">
              <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/></svg>
              Phóng lớn
            </button>
          </div>
        </figure>
      `;
    }

    function renderVNScenarioDiagram(id, title) {
      if (VN_SCENARIO_DIAGRAM_PLATES[id]) return renderVNScenarioDiagramPlate(id);
      const specs = {
        "vn-lo-xung": {
          badge: "Mặt bằng · Lộ Xung",
          before: `
            <rect x="26" y="34" width="136" height="58" rx="3" fill="var(--bg-subtle)" stroke="var(--text-primary)" stroke-width="1.6"/>
            <line x1="78" y1="92" x2="110" y2="92" stroke="var(--bad)" stroke-width="2.6"/>
            <rect x="81" y="96" width="26" height="44" fill="var(--bad-soft)"/>
            <line x1="94" y1="138" x2="94" y2="98" stroke="var(--bad)" stroke-width="1.8" stroke-dasharray="4 2"/>
            <polygon points="94,94 90,101 98,101" fill="var(--bad)"/>
            <text x="94" y="58" text-anchor="middle" font-size="9" font-weight="700" fill="var(--text-primary)">Phòng khách</text>
            <text x="94" y="72" text-anchor="middle" font-size="8.4" fill="var(--bad)">Đèn pha &amp; xung thẳng</text>
          `,
          after: `
            <rect x="26" y="34" width="136" height="54" rx="3" fill="var(--bg-subtle)" stroke="var(--text-primary)" stroke-width="1.6"/>
            <line x1="40" y1="88" x2="66" y2="88" stroke="var(--accent)" stroke-width="2.6"/>
            <rect x="78" y="92" width="32" height="10" rx="3" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.2"/>
            <circle cx="86" cy="97" r="3" fill="var(--accent)"/><circle cx="102" cy="97" r="3" fill="var(--accent)"/>
            <path d="M94 138 L94 110 Q94 103 53 103 L53 91" fill="none" stroke="var(--accent)" stroke-width="1.4" stroke-dasharray="3 2"/>
            <text x="94" y="56" text-anchor="middle" font-size="9" font-weight="700" fill="var(--accent)">Cửa dịch lệch trục</text>
            <text x="94" y="70" text-anchor="middle" font-size="8.4" fill="var(--text-secondary)">Bồn cây + gờ chắn đệm</text>
          `
        },
        "vn-nha-ong-bi": {
          badge: "Mặt cắt dọc · Nhà ống",
          before: `
            <rect x="16" y="42" width="156" height="84" fill="var(--bg-subtle)" stroke="var(--text-primary)" stroke-width="1.6"/>
            <line x1="16" y1="84" x2="172" y2="84" stroke="var(--text-secondary)" stroke-width="1.2"/>
            <line x1="16" y1="98" x2="16" y2="124" stroke="var(--accent)" stroke-width="2.4"/>
            <path d="M24 112 L56 112" stroke="var(--text-tertiary)" stroke-width="1.2"/>
            <circle cx="108" cy="105" r="15" fill="var(--bad-soft)" stroke="var(--bad)" stroke-width="1.1" stroke-dasharray="3 2"/>
            <text x="108" y="108" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--bad)">Khí tù</text>
            <text x="94" y="66" text-anchor="middle" font-size="8.6" fill="var(--text-secondary)">Mái kín · Bít hậu</text>
          `,
          after: `
            <rect x="16" y="42" width="156" height="84" fill="var(--bg-subtle)" stroke="var(--text-primary)" stroke-width="1.6"/>
            <line x1="16" y1="84" x2="80" y2="84" stroke="var(--text-secondary)" stroke-width="1.2"/>
            <line x1="110" y1="84" x2="172" y2="84" stroke="var(--text-secondary)" stroke-width="1.2"/>
            <rect x="80" y="34" width="30" height="92" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.1" stroke-dasharray="3 2"/>
            <path d="M74 34 L116 34" stroke="var(--text-primary)" stroke-width="1.8"/>
            <path d="M22 110 Q66 110 95 92 L95 44" fill="none" stroke="var(--accent)" stroke-width="1.6"/>
            <polygon points="95,40 91,47 99,47" fill="var(--accent)"/>
            <text x="95" y="114" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--accent)">Giếng trời</text>
            <text x="142" y="66" text-anchor="middle" font-size="8.2" fill="var(--text-secondary)">Quạt hút</text>
          `
        },
        "vn-huong-tay": {
          badge: "Mặt cắt đứng · Nắng Tây",
          before: `
            <circle cx="28" cy="48" r="10" fill="var(--bad-soft)" stroke="var(--bad)" stroke-width="1.4"/>
            <line x1="39" y1="54" x2="72" y2="74" stroke="var(--bad)" stroke-width="1.5"/>
            <line x1="37" y1="62" x2="72" y2="88" stroke="var(--bad)" stroke-width="1.5"/>
            <rect x="74" y="42" width="96" height="86" fill="var(--bg-subtle)" stroke="var(--text-primary)" stroke-width="1.6"/>
            <line x1="74" y1="42" x2="74" y2="128" stroke="var(--bad)" stroke-width="3"/>
            <rect x="82" y="96" width="46" height="22" rx="3" fill="var(--bad-soft)" stroke="var(--bad)" stroke-width="1.1"/>
            <text x="105" y="110" text-anchor="middle" font-size="8.4" font-weight="700" fill="var(--bad)">Giường sát Tây</text>
            <text x="122" y="66" text-anchor="middle" font-size="8.5" fill="var(--bad)">Tường bức xạ 40°C</text>
          `,
          after: `
            <circle cx="26" cy="48" r="9" fill="var(--gold-soft)" stroke="var(--gold)" stroke-width="1.3"/>
            <line x1="56" y1="42" x2="56" y2="126" stroke="var(--accent)" stroke-width="2" stroke-dasharray="5 3"/>
            <line x1="66" y1="42" x2="66" y2="126" stroke="var(--text-primary)" stroke-width="1.8"/>
            <rect x="66" y="42" width="104" height="86" fill="var(--bg-subtle)" stroke="var(--text-primary)" stroke-width="1.6"/>
            <rect x="116" y="96" width="46" height="22" rx="3" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.2"/>
            <text x="139" y="110" text-anchor="middle" font-size="8.4" font-weight="700" fill="var(--accent)">Dời giường</text>
            <text x="118" y="66" text-anchor="middle" font-size="8.4" fill="var(--accent)">Lam đứng + rèm 2 lớp</text>
            <text x="44" y="114" text-anchor="middle" font-size="8.2" fill="var(--accent)">Lam</text>
          `
        },
        "vn-huong-nam-v9": {
          badge: "Mặt bằng · ↑ Bắc Vận 9",
          before: `
            <rect x="34" y="42" width="120" height="72" rx="3" fill="var(--bg-subtle)" stroke="var(--text-primary)" stroke-width="1.6"/>
            <line x1="34" y1="42" x2="154" y2="42" stroke="var(--bad)" stroke-width="3"/>
            <text x="94" y="36" text-anchor="middle" font-size="8.4" font-weight="700" fill="var(--bad)">BẮC · Bít kín</text>
            <rect x="64" y="118" width="60" height="16" rx="3" fill="var(--bad-soft)" stroke="var(--bad)" stroke-width="1.1"/>
            <text x="94" y="129" text-anchor="middle" font-size="8.2" font-weight="700" fill="var(--bad)">Bể nước lớn Nam</text>
            <text x="94" y="82" text-anchor="middle" font-size="8.6" fill="var(--text-secondary)">Phạm Chính Thần</text>
          `,
          after: `
            <rect x="34" y="46" width="120" height="68" rx="3" fill="var(--bg-subtle)" stroke="var(--text-primary)" stroke-width="1.6"/>
            <line x1="68" y1="46" x2="120" y2="46" stroke="var(--accent)" stroke-width="3"/>
            <text x="94" y="38" text-anchor="middle" font-size="8.4" font-weight="700" fill="var(--accent)">BẮC · Mở thông (Linh Thần)</text>
            <path d="M94 52 L94 74" stroke="var(--accent)" stroke-width="1.4" stroke-dasharray="3 2"/>
            <text x="94" y="88" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--accent)">Đón khí hậu trạch</text>
            <text x="94" y="128" text-anchor="middle" font-size="8.4" fill="var(--text-secondary)">NAM · Sạch, khô, không bể lớn</text>
          `
        },
        "vn-thap-hon-duong": {
          badge: "Mặt cắt nền · Chống ngập",
          before: `
            <rect x="14" y="72" width="54" height="58" fill="var(--border)" opacity="0.45"/>
            <line x1="14" y1="72" x2="68" y2="72" stroke="var(--text-primary)" stroke-width="1.8"/>
            <text x="41" y="65" text-anchor="middle" font-size="8.4" font-weight="700" fill="var(--text-secondary)">Mặt đường</text>
            <rect x="68" y="44" width="104" height="86" fill="var(--bg-subtle)" stroke="var(--text-primary)" stroke-width="1.6"/>
            <rect x="70" y="96" width="100" height="32" fill="var(--bad-soft)"/>
            <path d="M52 72 Q68 72 78 104" fill="none" stroke="var(--bad)" stroke-width="1.8"/>
            <text x="120" y="114" text-anchor="middle" font-size="8.6" font-weight="700" fill="var(--bad)">Nước tràn nền thấp</text>
          `,
          after: `
            <rect x="14" y="84" width="50" height="46" fill="var(--border)" opacity="0.45"/>
            <line x1="14" y1="84" x2="64" y2="84" stroke="var(--text-primary)" stroke-width="1.8"/>
            <rect x="64" y="70" width="8" height="16" fill="var(--accent)"/>
            <rect x="72" y="44" width="100" height="86" fill="var(--bg-subtle)" stroke="var(--text-primary)" stroke-width="1.6"/>
            <line x1="72" y1="78" x2="172" y2="78" stroke="var(--accent)" stroke-width="2"/>
            <text x="122" y="66" text-anchor="middle" font-size="8.6" font-weight="700" fill="var(--accent)">Nâng cốt + Gờ chắn</text>
            <text x="122" y="106" text-anchor="middle" font-size="8.4" fill="var(--text-secondary)">Van 1 chiều chống trào</text>
          `
        },
        "vn-tang-1-xe-dien": {
          badge: "Mặt bằng · PCCC Tầng 1",
          before: `
            <rect x="20" y="34" width="148" height="96" rx="3" fill="var(--bg-subtle)" stroke="var(--text-primary)" stroke-width="1.6"/>
            <line x1="76" y1="130" x2="112" y2="130" stroke="var(--bad)" stroke-width="2.6"/>
            <rect x="44" y="84" width="100" height="38" rx="4" fill="var(--bad-soft)" stroke="var(--bad)" stroke-width="1.2"/>
            <text x="94" y="101" text-anchor="middle" font-size="8.6" font-weight="700" fill="var(--bad)">Xe chắn kín cửa ra</text>
            <text x="94" y="114" text-anchor="middle" font-size="8.2" fill="var(--bad)">Sạc qua đêm · Khói bốc thang</text>
            <rect x="126" y="42" width="34" height="30" fill="var(--bg-card)" stroke="var(--text-secondary)" stroke-width="1"/>
            <text x="143" y="60" text-anchor="middle" font-size="8.2" fill="var(--text-secondary)">Thang</text>
          `,
          after: `
            <rect x="20" y="34" width="148" height="96" rx="3" fill="var(--bg-subtle)" stroke="var(--text-primary)" stroke-width="1.6"/>
            <rect x="28" y="80" width="66" height="42" rx="3" fill="var(--gold-soft)" stroke="var(--gold)" stroke-width="1.1"/>
            <text x="61" y="104" text-anchor="middle" font-size="8.4" font-weight="700" fill="var(--gold)">Khu xe gọn</text>
            <line x1="100" y1="74" x2="168" y2="74" stroke="var(--accent)" stroke-width="2"/>
            <path d="M132 128 L132 82" stroke="var(--accent)" stroke-width="1.8" stroke-dasharray="3 2"/>
            <text x="134" y="112" text-anchor="middle" font-size="8.4" font-weight="700" fill="var(--accent)">Lối đi ≥1m</text>
            <text x="94" y="56" text-anchor="middle" font-size="8.4" font-weight="700" fill="var(--accent)">Vách ngăn khói + Báo cháy</text>
          `
        },
        "vn-mien-bac-nom": {
          badge: "Mặt cắt · Chống nồm ẩm",
          before: `
            <rect x="44" y="40" width="124" height="86" fill="var(--bg-subtle)" stroke="var(--text-primary)" stroke-width="1.6"/>
            <line x1="44" y1="68" x2="44" y2="108" stroke="var(--bad)" stroke-width="3" stroke-dasharray="3 2"/>
            <path d="M16 80 L64 80 M16 94 L64 94" stroke="var(--bad)" stroke-width="1.6"/>
            <text x="112" y="76" text-anchor="middle" font-size="8.8" font-weight="700" fill="var(--bad)">Mở toang cửa</text>
            <text x="112" y="92" text-anchor="middle" font-size="8.3" fill="var(--text-secondary)">Gió ẩm 95% đọng sàn</text>
            <line x1="52" y1="120" x2="160" y2="120" stroke="var(--bad)" stroke-width="2"/>
          `,
          after: `
            <rect x="44" y="40" width="124" height="86" fill="var(--bg-subtle)" stroke="var(--text-primary)" stroke-width="1.6"/>
            <line x1="44" y1="40" x2="44" y2="126" stroke="var(--accent)" stroke-width="2.6"/>
            <rect x="78" y="86" width="56" height="32" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.2"/>
            <text x="106" y="105" text-anchor="middle" font-size="8.4" font-weight="700" fill="var(--accent)">Hút ẩm</text>
            <text x="106" y="64" text-anchor="middle" font-size="8.6" font-weight="700" fill="var(--accent)">Đóng kín cửa</text>
            <text x="106" y="77" text-anchor="middle" font-size="8.2" fill="var(--text-secondary)">Sàn khô · Ẩm 55%</text>
          `
        },
        "vn-cua-thang-may": {
          badge: "Mặt bằng · Sảnh chung cư",
          before: `
            <rect x="16" y="46" width="38" height="62" rx="3" fill="var(--bad-soft)" stroke="var(--bad)" stroke-width="1.2"/>
            <text x="35" y="80" text-anchor="middle" font-size="8.2" font-weight="700" fill="var(--bad)">Thang</text>
            <rect x="78" y="36" width="96" height="84" rx="3" fill="var(--bg-subtle)" stroke="var(--text-primary)" stroke-width="1.6"/>
            <line x1="78" y1="64" x2="78" y2="90" stroke="var(--bad)" stroke-width="2.6"/>
            <line x1="54" y1="77" x2="148" y2="77" stroke="var(--bad)" stroke-width="1.6" stroke-dasharray="3 2"/>
            <text x="126" y="60" text-anchor="middle" font-size="8.4" fill="var(--bad)">Ồn &amp; nhìn thẳng</text>
            <text x="126" y="102" text-anchor="middle" font-size="8.4" fill="var(--text-secondary)">Phòng khách</text>
          `,
          after: `
            <rect x="16" y="46" width="38" height="62" rx="3" fill="var(--bg-card)" stroke="var(--border)" stroke-width="1.2"/>
            <text x="35" y="80" text-anchor="middle" font-size="8.2" fill="var(--text-secondary)">Thang</text>
            <rect x="78" y="36" width="96" height="84" rx="3" fill="var(--bg-subtle)" stroke="var(--text-primary)" stroke-width="1.6"/>
            <line x1="78" y1="64" x2="78" y2="90" stroke="var(--accent)" stroke-width="2.6"/>
            <rect x="96" y="56" width="12" height="42" rx="2" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.3"/>
            <path d="M80 77 L92 77 Q94 106 116 106" fill="none" stroke="var(--accent)" stroke-width="1.5"/>
            <text x="138" y="74" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--accent)">Vách lam</text>
            <text x="138" y="88" text-anchor="middle" font-size="8.2" fill="var(--text-secondary)">+ Gioăng cửa</text>
          `
        },
        "vn-cua-ban-cong": {
          badge: "Mặt bằng · Xuyên Đường",
          before: `
            <rect x="22" y="36" width="144" height="90" rx="3" fill="var(--bg-subtle)" stroke="var(--text-primary)" stroke-width="1.6"/>
            <line x1="22" y1="66" x2="22" y2="96" stroke="var(--bad)" stroke-width="2.8"/>
            <line x1="166" y1="66" x2="166" y2="96" stroke="var(--bad)" stroke-width="2.8"/>
            <line x1="24" y1="81" x2="164" y2="81" stroke="var(--bad)" stroke-width="1.8" stroke-dasharray="4 2"/>
            <polygon points="164,81 157,77 157,85" fill="var(--bad)"/>
            <text x="94" y="64" text-anchor="middle" font-size="8.6" font-weight="700" fill="var(--bad)">Gió lùa xuyên thẳng</text>
            <text x="94" y="106" text-anchor="middle" font-size="8.2" fill="var(--text-secondary)">Cửa chính → Ban công</text>
          `,
          after: `
            <rect x="22" y="36" width="144" height="90" rx="3" fill="var(--bg-subtle)" stroke="var(--text-primary)" stroke-width="1.6"/>
            <line x1="22" y1="66" x2="22" y2="96" stroke="var(--accent)" stroke-width="2.6"/>
            <line x1="166" y1="66" x2="166" y2="96" stroke="var(--accent)" stroke-width="2.6"/>
            <rect x="52" y="60" width="12" height="42" rx="2" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.3"/>
            <circle cx="134" cy="96" r="8" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.1"/>
            <path d="M24 81 L48 81 Q56 112 94 112 Q122 112 130 81 L162 81" fill="none" stroke="var(--accent)" stroke-width="1.5"/>
            <text x="108" y="56" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--accent)">Vách đệm + Rèm lệch</text>
          `
        },
        "vn-studio-nha-tro": {
          badge: "Mặt bằng · Studio 18–25 m²",
          before: `
            <rect x="20" y="36" width="148" height="90" rx="3" fill="var(--bg-subtle)" stroke="var(--text-primary)" stroke-width="1.6"/>
            <rect x="26" y="42" width="46" height="32" rx="3" fill="var(--bad-soft)" stroke="var(--bad)" stroke-width="1.1"/>
            <text x="49" y="61" text-anchor="middle" font-size="8.4" font-weight="700" fill="var(--bad)">Bếp mở</text>
            <rect x="82" y="46" width="52" height="36" rx="3" fill="var(--bg-card)" stroke="var(--bad)" stroke-width="1.2"/>
            <text x="108" y="67" text-anchor="middle" font-size="8.4" font-weight="700" fill="var(--bad)">Giường sát bếp</text>
            <line x1="162" y1="50" x2="162" y2="82" stroke="var(--bad)" stroke-width="2.4"/>
            <text x="116" y="108" text-anchor="middle" font-size="8.2" fill="var(--bad)">Gương chiếu giường</text>
          `,
          after: `
            <rect x="20" y="36" width="148" height="90" rx="3" fill="var(--bg-subtle)" stroke="var(--text-primary)" stroke-width="1.6"/>
            <rect x="26" y="42" width="44" height="30" rx="3" fill="var(--gold-soft)" stroke="var(--gold)" stroke-width="1.1"/>
            <text x="48" y="60" text-anchor="middle" font-size="8.3" font-weight="700" fill="var(--gold)">Bếp + Hút</text>
            <line x1="78" y1="40" x2="78" y2="108" stroke="var(--accent)" stroke-width="1.8" stroke-dasharray="4 2"/>
            <rect x="92" y="44" width="68" height="40" rx="3" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.3"/>
            <text x="126" y="63" text-anchor="middle" font-size="8.4" font-weight="700" fill="var(--accent)">Giường tựa tường</text>
            <text x="126" y="76" text-anchor="middle" font-size="8.1" fill="var(--text-secondary)">Rèm ngăn · Che gương</text>
          `
        },
        "vn-ccmn-mot-thang": {
          badge: "Mặt cắt · PCCC CCMN",
          before: `
            <rect x="26" y="36" width="114" height="92" fill="var(--bg-subtle)" stroke="var(--text-primary)" stroke-width="1.6"/>
            <line x1="26" y1="82" x2="140" y2="82" stroke="var(--text-secondary)" stroke-width="1.1"/>
            <rect x="140" y="44" width="26" height="34" fill="var(--bad-soft)" stroke="var(--bad)" stroke-width="1.6"/>
            <line x1="146" y1="44" x2="146" y2="78" stroke="var(--bad)" stroke-width="1.2"/>
            <line x1="154" y1="44" x2="154" y2="78" stroke="var(--bad)" stroke-width="1.2"/>
            <line x1="162" y1="44" x2="162" y2="78" stroke="var(--bad)" stroke-width="1.2"/>
            <text x="83" y="64" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--bad)">Chuồng cọp hàn kín</text>
            <text x="83" y="108" text-anchor="middle" font-size="8.3" fill="var(--bad)">1 thang bít lối thoát</text>
          `,
          after: `
            <rect x="26" y="36" width="114" height="92" fill="var(--bg-subtle)" stroke="var(--text-primary)" stroke-width="1.6"/>
            <line x1="26" y1="82" x2="140" y2="82" stroke="var(--text-secondary)" stroke-width="1.1"/>
            <rect x="140" y="44" width="26" height="34" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.4" stroke-dasharray="3 2"/>
            <path d="M153 78 L153 124" stroke="var(--accent)" stroke-width="1.8" stroke-dasharray="3 2"/>
            <text x="83" y="62" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--accent)">Cửa thoát khóa nhanh</text>
            <text x="83" y="104" text-anchor="middle" font-size="8.3" fill="var(--accent)">Thang dây + Mặt nạ</text>
            <text x="83" y="117" text-anchor="middle" font-size="8.1" fill="var(--text-secondary)">Hành lang thông thoáng</text>
          `
        },
        "vn-bep-wc-sat": {
          badge: "Mặt bằng · Bếp & WC",
          before: `
            <rect x="20" y="38" width="66" height="84" rx="3" fill="var(--bad-soft)" stroke="var(--bad)" stroke-width="1.3"/>
            <text x="53" y="82" text-anchor="middle" font-size="9" font-weight="700" fill="var(--bad)">WC</text>
            <line x1="86" y1="66" x2="86" y2="94" stroke="var(--bad)" stroke-width="2.8"/>
            <rect x="86" y="38" width="82" height="84" rx="3" fill="var(--bg-subtle)" stroke="var(--text-primary)" stroke-width="1.6"/>
            <rect x="116" y="66" width="42" height="28" rx="3" fill="var(--bg-card)" stroke="var(--bad)" stroke-width="1.2"/>
            <text x="137" y="83" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--bad)">Bếp nấu</text>
            <line x1="88" y1="80" x2="114" y2="80" stroke="var(--bad)" stroke-width="1.6" stroke-dasharray="3 2"/>
          `,
          after: `
            <rect x="20" y="38" width="66" height="84" rx="3" fill="var(--bg-card)" stroke="var(--text-secondary)" stroke-width="1.3"/>
            <text x="53" y="80" text-anchor="middle" font-size="9" font-weight="700" fill="var(--text-secondary)">WC</text>
            <line x1="36" y1="122" x2="66" y2="122" stroke="var(--accent)" stroke-width="2.6"/>
            <rect x="86" y="38" width="82" height="84" rx="3" fill="var(--bg-subtle)" stroke="var(--text-primary)" stroke-width="1.6"/>
            <line x1="86" y1="38" x2="86" y2="122" stroke="var(--text-primary)" stroke-width="2"/>
            <rect x="118" y="46" width="42" height="28" rx="3" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.2"/>
            <text x="139" y="63" text-anchor="middle" font-size="8.4" font-weight="700" fill="var(--accent)">Bếp chữ L</text>
            <text x="128" y="102" text-anchor="middle" font-size="8.2" fill="var(--accent)">Đổi cửa + Tay co</text>
          `
        }
      };
      const sp = specs[id];
      if (!sp) return "";
      const safeTitle = (title || id).replace(/"/g, '&quot;');
      return `
        <div class="mt-2 pt-2 border-t diag-zoomable" data-vn-diagram="${id}" data-diag-title="${safeTitle}" data-diag-badge="${sp.badge}" data-diag-caption="So sánh Trước (lỗi Loan Đầu/vi khí hậu) và Sau (giải pháp kiến trúc Lớp 1)." data-split-vb="0 0 206 150|214 0 206 150" style="border-color: var(--border-hairline);">
          <div class="flex items-center justify-between gap-2 mb-1.5">
            <span class="text-[11px] font-semibold" style="color: var(--text-tertiary);">${sp.badge}</span>
            <button type="button" class="diag-zoom-btn" aria-label="Phóng to sơ đồ ${safeTitle}">
              <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.35-4.35M11 8v6M8 11h6"/></svg>
              <span>Soi to</span>
            </button>
          </div>
          <svg viewBox="0 0 420 150" class="w-full h-auto block rounded-lg select-none" style="background: var(--bg-subtle); border: 1px solid var(--border-hairline);" role="img" aria-label="Sơ đồ Trước và Sau: ${safeTitle}">
            <g transform="translate(8, 5)">
              <rect x="0" y="0" width="190" height="140" rx="8" fill="var(--bg-card)" stroke="var(--bad)" stroke-width="1.15"/>
              <rect x="0" y="0" width="190" height="3" rx="1.5" fill="var(--bad)" opacity="0.85"/>
              <rect x="8" y="8" width="84" height="16" rx="4" fill="var(--bad-soft)"/>
              <text x="50" y="19" text-anchor="middle" font-size="8.4" font-weight="700" fill="var(--bad)">TRƯỚC · LỖI</text>
              ${sp.before}
            </g>
            <path d="M202 75 L214 75" stroke="var(--accent)" stroke-width="1.8"/>
            <polygon points="218,75 212,71 212,79" fill="var(--accent)"/>
            <g transform="translate(222, 5)">
              <rect x="0" y="0" width="190" height="140" rx="8" fill="var(--bg-card)" stroke="var(--accent)" stroke-width="1.15"/>
              <rect x="0" y="0" width="190" height="3" rx="1.5" fill="var(--accent)" opacity="0.85"/>
              <rect x="8" y="8" width="96" height="16" rx="4" fill="var(--accent-soft)"/>
              <text x="56" y="19" text-anchor="middle" font-size="8.4" font-weight="700" fill="var(--accent)">SAU · HÓA GIẢI</text>
              ${sp.after}
            </g>
          </svg>
        </div>
      `;
    }
