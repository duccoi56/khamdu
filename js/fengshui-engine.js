// Kham Dư v33.0 — Động cơ toán học Phong Thủy (Lập Xuân, Quái Mệnh, 81 Song Tinh, Trạch Nhật, Huyền Không 24 Sơn & Lỗ Ban)
    function getLapXuanVN(year) {
      function sunLon(jd) {
        const T = (jd - 2451545.0) / 36525.0;
        const L0 = (280.46646 + 36000.76983 * T + 0.0003032 * T * T) % 360;
        const M = (357.52911 + 35999.05029 * T - 0.0001537 * T * T) * Math.PI / 180;
        const C = (1.914602 - 0.004817 * T - 0.000014 * T * T) * Math.sin(M)
                + (0.019993 - 0.000101 * T) * Math.sin(2 * M)
                + 0.000289 * Math.sin(3 * M);
        const omega = (125.04 - 1934.136 * T) * Math.PI / 180;
        let lam = (L0 + C - 0.00569 - 0.00478 * Math.sin(omega)) % 360;
        if (lam < 0) lam += 360;
        return lam;
      }
      let jd = Date.UTC(year, 1, 4, 0, 0, 0) / 86400000 + 2440587.5;
      for (let i = 0; i < 6; i++) {
        let diff = 315.0 - sunLon(jd);
        if (diff > 180) diff -= 360;
        if (diff < -180) diff += 360;
        jd += diff / 1.014;
      }
      const msVN = (jd - 2440587.5) * 86400000 + 7 * 3600000;
      const dt = new Date(msVN);
      const day = dt.getUTCDate();
      const month = dt.getUTCMonth() + 1;
      const hour = dt.getUTCHours();
      const min = dt.getUTCMinutes();
      return {
        day, month, hour, min,
        shortDate: `${String(day).padStart(2, "0")}/${String(month).padStart(2, "0")}/${year}`,
        timeStr: `${String(hour).padStart(2, "0")}:${String(min).padStart(2, "0")}`,
        label: `${String(day).padStart(2, "0")}/${String(month).padStart(2, "0")}/${year} lúc ${String(hour).padStart(2, "0")}:${String(min).padStart(2, "0")} (UTC+7)`
      };
    }

    function calcQuaiMenh(year, gender, month = 6, day = 15) {
      let y = parseInt(year, 10);
      const m = parseInt(month, 10) || 6;
      const d = parseInt(day, 10) || 15;
      if (isNaN(y) || y < 1900 || y > 2099) return null;
      const lx = getLapXuanVN(y);
      const beforeLapXuan = (m < lx.month) || (m === lx.month && d < lx.day);
      const onLapXuanDay = (m === lx.month && d === lx.day);
      const effYear = beforeLapXuan ? y - 1 : y;
      const s = ((effYear - 1) % 9) + 1;
      let num = gender === "male" ? (((11 - s - 1) % 9) + 9) % 9 + 1 : (((s + 4 - 1) % 9) + 9) % 9 + 1;
      if (num === 5) num = gender === "male" ? 2 : 8;
      return { num, effYear, beforeLapXuan, onLapXuanDay, lapXuan: lx, ...QUAI_INFO[num] };
    }


    // =========================================================================
    // 6C. v11.0 BỘ 81 TỔ HỢP SONG TINH HUYỀN KHÔNG (1–1 ĐẾN 9–9)
    //     Chuẩn Huyền Không Bí Chỉ · Phi Tinh Phú · Thẩm Thị Huyền Không Học
    // =========================================================================

    function getStarCombo(m, f, period = CURRENT_PERIOD) {
      const a = Math.min(m, f);
      const b = Math.max(m, f);
      const base = STAR_COMBO_PAIRS[`${a}-${b}`] || {
        name: `Tổ hợp ${m}–${f}`,
        han: "",
        tone: "warn",
        elem: `${STAR_INFO[m].elem} – ${STAR_INFO[f].elem}`,
        meaning: "Đối chiếu đồng thời bản chất Sơn Tinh (Nhân đinh) và Hướng Tinh (Tài lộc) theo thực địa Loan Đầu.",
        remedy: "Giữ sạch thoáng, cân bằng ánh sáng và thông gió."
      };
      const nextP = (period % 9) + 1;
      const next2P = (nextP % 9) + 1;
      const prevP = ((period - 2 + 9) % 9) + 1;
      const statusOf = (s) => {
        if (s === period) return "Đương Vận";
        if (s === nextP) return "Sinh Khí";
        if (s === next2P) return "Tiến Khí";
        if (s === prevP) return "Thoái Khí";
        return "Thất Vận";
      };
      const mStatus = statusOf(m);
      const fStatus = statusOf(f);
      const mEl = STAR_INFO[m]?.elem || "";
      const fEl = STAR_INFO[f]?.elem || "";
      const GEN = { "Mộc": "Hỏa", "Hỏa": "Thổ", "Thổ": "Kim", "Kim": "Thủy", "Thủy": "Mộc" };
      const CTRL = { "Mộc": "Thổ", "Thổ": "Thủy", "Thủy": "Hỏa", "Hỏa": "Kim", "Kim": "Mộc" };
      const isMalefic = (s) => [2, 3, 5, 7].includes(s) && s !== period && s !== nextP;
      let dirRel = "Tỷ hòa đồng hành";
      if (mEl !== fEl) {
        if (GEN[mEl] === fEl) {
          dirRel = isMalefic(f)
            ? `Sơn (${mEl}) sinh Hướng (${fEl}) — sinh trợ hung tinh ở cột Hướng, làm tăng lực sát`
            : `Sơn (${mEl}) sinh Hướng (${fEl}) — lợi Tài lộc, cần bồi dưỡng thêm sức khỏe/nhân đinh`;
        } else if (GEN[fEl] === mEl) {
          dirRel = isMalefic(m)
            ? `Hướng (${fEl}) sinh Sơn (${mEl}) — sinh trợ hung tinh ở cột Sơn, làm tăng lực sát lên sức khỏe/nhân đinh`
            : `Hướng (${fEl}) sinh Sơn (${mEl}) — sinh nhập vượng Nhân đinh & sức khỏe`;
        } else if (CTRL[mEl] === fEl) dirRel = `Sơn (${mEl}) khắc Hướng (${fEl}) — khắc xuất, kìm lực Tài lộc nếu khí khẩu yếu`;
        else if (CTRL[fEl] === mEl) dirRel = `Hướng (${fEl}) khắc Sơn (${mEl}) — khắc nhập, cần lưu ý sức khỏe & hòa khí gia đạo`;
      }
      const roleNote = `Sơn Tinh ${m} (${mStatus}, chủ Nhân đinh/Sức khỏe) phối Hướng Tinh ${f} (${fStatus}, chủ Tài lộc/Khí khẩu) · Quan hệ chiều: ${dirRel}.`;
      return {
        key: `${m}-${f}`,
        m, f,
        ...base,
        mStatus, fStatus, roleNote,
        periodLabel: `Luận theo thời vận hiện hành (Vận ${period})`
      };
    }

    const TN_STEMS = ["Giáp","Ất","Bính","Đinh","Mậu","Kỷ","Canh","Tân","Nhâm","Quý"];
    const TN_BRANCHES = ["Tý","Sửu","Dần","Mão","Thìn","Tỵ","Ngọ","Mùi","Thân","Dậu","Tuất","Hợi"];
    // use: mức dùng của Trực cho [dọn về ở, động thổ, khai trương]
    //   nen  = Hiệp Kỷ quyển 11 ghi là nên cho việc đó
    //   duoc = quyển 11 không nêu, quyển 4 xếp vào nhóm tốt (Trừ, Nguy, Định, Chấp, Thành, Khai)
    //   can  = quyển 11 không nêu, quyển 4 xếp vào nhóm nên tránh (Kiến, Phá, Bình, Thu, Mãn, Bế)
    //   ky   = sách ghi là kỵ. Mãn với động thổ theo quyển 4 (Thổ Ôn); Chấp với khai trương là ngày Tiểu Hao.
    const TN_PURPOSES = ["nhap-trach", "dong-tho", "khai-truong"];
    const TN_PURPOSE_WORDS = { "nhap-trach": "dọn về ở", "dong-tho": "động thổ, sửa lớn", "khai-truong": "khai trương" };
    const TN_USE_LABELS = { nen: "Nên", duoc: "Được", can: "Cân nhắc", ky: "Kỵ" };
    const TN_TRUC = [
      { name: "Kiến",  use: ["can", "ky", "can"],    desc: "Khí tháng mới khởi: hợp nhận việc, đi xa. Kỵ động thổ (Thổ Phủ)." },
      { name: "Trừ",   use: ["duoc", "duoc", "duoc"], desc: "Bỏ cũ đón mới: hợp dọn dẹp, quét dọn, chữa bệnh." },
      { name: "Mãn",   use: ["can", "ky", "nen"],    desc: "Đầy đặn: hợp khai trương, giao dịch, nhập kho. Quyển 4 gọi là Thổ Ôn nên tránh động thổ." },
      { name: "Bình",  use: ["ky", "ky", "ky"],      desc: "San bằng: chỉ hợp sửa tường, san lối đi." },
      { name: "Định",  use: ["duoc", "nen", "duoc"], desc: "Ổn định: hợp động thổ, lập kế hoạch, ký giao kèo." },
      { name: "Chấp",  use: ["duoc", "duoc", "ky"],  desc: "Nắm giữ: việc nhà dùng được. Kỵ khai trương, xuất tiền (Tiểu Hao)." },
      { name: "Phá",   use: ["ky", "ky", "ky"],      desc: "Nguyệt Phá, ngày xung Chi tháng: chỉ hợp phá dỡ, chữa bệnh." },
      { name: "Nguy",  use: ["duoc", "duoc", "duoc"], desc: "Tên nghe xấu nhưng sách xếp vào nhóm dùng được, ghi rõ hợp kê giường." },
      { name: "Thành", use: ["nen", "nen", "nen"],   desc: "Việc dễ thành: hợp dọn về, động thổ, khai trương, nhập học." },
      { name: "Thu",   use: ["ky", "ky", "ky"],      desc: "Thu vào: hợp thu tiền, không hợp khởi việc mới." },
      { name: "Khai",  use: ["nen", "nen", "nen"],   desc: "Sách coi là ngày tốt nhất: hợp dọn về, động thổ, khai trương. Kỵ chôn cất." },
      { name: "Bế",    use: ["ky", "ky", "ky"],      desc: "Đóng kín: chỉ hợp đắp bờ, lấp hố, trám vách." }
    ];

    // Quy 24 Sơn về 12 Chi theo Song Sơn 雙山 (Hiệp Kỷ Biện Phương Thư, quyển 2):
    // mỗi Chi ghép với Can hoặc Quái đứng ngay trước nó.
    const MT_TO_BRANCH = {
      "Nhâm": 0, "Tý": 0,
      "Quý": 1, "Sửu": 1,
      "Cấn": 2, "Dần": 2,
      "Giáp": 3, "Mão": 3,
      "Ất": 4, "Thìn": 4,
      "Tốn": 5, "Tỵ": 5,
      "Bính": 6, "Ngọ": 6,
      "Đinh": 7, "Mùi": 7,
      "Khôn": 8, "Thân": 8,
      "Canh": 9, "Dậu": 9,
      "Tân": 10, "Tuất": 10,
      "Càn": 11, "Hợi": 11
    };

    // Tam Sát tính theo phương, không theo Song Sơn: mỗi phương gồm 3 Chi và 2 Can kẹp giữa
    // (Phục Binh, Đại Họa — Hiệp Kỷ quyển 3). Bốn sơn góc Càn, Cấn, Tốn, Khôn nằm ngoài.
    // branches = Chi của năm hoặc ngày khiến Tam Sát đóng ở phương đó.
    const TAM_SAT_SECTORS = [
      { name: "Bắc",  mts: ["Hợi", "Nhâm", "Tý", "Quý", "Sửu"],  branches: [2, 6, 10] },
      { name: "Đông", mts: ["Dần", "Giáp", "Mão", "Ất", "Thìn"], branches: [5, 9, 1] },
      { name: "Nam",  mts: ["Tỵ", "Bính", "Ngọ", "Đinh", "Mùi"], branches: [8, 0, 4] },
      { name: "Tây",  mts: ["Thân", "Canh", "Dậu", "Tân", "Tuất"], branches: [11, 3, 7] }
    ];

    function getTamSatBranches(sitMt) {
      const sector = TAM_SAT_SECTORS.find(x => x.mts.includes(sitMt));
      return sector ? sector.branches : [];
    }

    // Sao nhập Trung Cung của năm: 2024 là 3, mỗi năm lùi một số.
    function getAnnualCenterStar(solarYear) {
      return (((3 - (solarYear - 2024) - 1) % 9) + 9) % 9 + 1;
    }

    // Tầng năm: Tọa Sơn có phạm Tuế Phá, Thái Tuế, Tam Sát hay Ngũ Hoàng của năm (đổi năm tại Lập Xuân) không?
    function evalYearForSitting(solarYear, sitMt) {
      const yearBranch = ((solarYear - 4) % 12 + 12) % 12;
      const yearStem = ((solarYear - 4) % 10 + 10) % 10;
      const sitBranch = MT_TO_BRANCH[sitMt];
      const mt = MOUNTAINS_24.find(x => x.name === sitMt);
      const hits = [];
      if (sitBranch === (yearBranch + 6) % 12) hits.push({ key: "tue-pha", name: "Tuế Phá" });
      if (sitBranch === yearBranch) hits.push({ key: "thai-tue", name: "Thái Tuế" });
      if (getTamSatBranches(sitMt).includes(yearBranch)) hits.push({ key: "tam-sat", name: "Tam Sát" });
      if (mt && flyLoShu(getAnnualCenterStar(solarYear), true)[mt.gua] === 5) hits.push({ key: "ngu-hoang", name: "Ngũ Hoàng" });
      return {
        solarYear, hits,
        canChi: `${TN_STEMS[yearStem]} ${TN_BRANCHES[yearBranch]}`,
        names: hits.map(h => h.name).join(", "),
        startLabel: getLapXuanVN(solarYear)
      };
    }

    // Động thổ: phạm bất kỳ điều nào trong bốn điều trên đều không xếp ngày Cát.
    // Nhập trạch: chỉ Tuế Phá chặn, vì sách nói rõ nơi Tuế Phá không được hưng tạo và dời chỗ (quyển 3);
    // Tam Sát, Thái Tuế, Ngũ Hoàng thì cảnh báo. Khai trương: chỉ cảnh báo.
    function isYearBlocked(yearCheck, purpose) {
      if (purpose === "dong-tho") return yearCheck.hits.length > 0;
      if (purpose === "nhap-trach") return yearCheck.hits.some(h => h.key === "tue-pha");
      return false;
    }

    function findNextOpenYear(solarYear, sitMt, purpose) {
      for (let y = solarYear + 1; y <= solarYear + 12; y++) {
        const chk = evalYearForSitting(y, sitMt);
        if (!isYearBlocked(chk, purpose)) return chk;
      }
      return null;
    }

    function getSolarLonAtNoonVN(y, m, d) {
      // Noon UTC+7 = 05:00 UTC
      const jd = Date.UTC(y, m - 1, d, 5, 0, 0) / 86400000 + 2440587.5;
      const T = (jd - 2451545.0) / 36525.0;
      const L0 = (280.46646 + 36000.76983 * T + 0.0003032 * T * T) % 360;
      const M = (357.52911 + 35999.05029 * T - 0.0001537 * T * T) * Math.PI / 180;
      const C = (1.914602 - 0.004817 * T - 0.000014 * T * T) * Math.sin(M)
              + (0.019993 - 0.000101 * T) * Math.sin(2 * M)
              + 0.000289 * Math.sin(3 * M);
      const omega = (125.04 - 1934.136 * T) * Math.PI / 180;
      let lam = (L0 + C - 0.00569 - 0.00478 * Math.sin(omega)) % 360;
      if (lam < 0) lam += 360;
      return lam;
    }

    // sit: tên Tọa Sơn trong 24 Sơn (nên dùng), hoặc số thứ tự Chi 0..11
    function evalTrachNhatDay(y, m, d, sit, ownerYear, purpose) {
      const sitMt = MT_TO_BRANCH[sit] !== undefined ? sit : (TN_BRANCHES[sit] || "Tý");
      const sitBranch = MT_TO_BRANCH[sitMt];
      const rawY = parseInt(y, 10);
      const rawM = parseInt(m, 10);
      const rawD = parseInt(d, 10);
      y = Number.isFinite(rawY) ? Math.max(1900, Math.min(2099, rawY)) : 2026;
      m = Number.isFinite(rawM) ? Math.max(1, Math.min(12, rawM)) : 1;
      const maxDay = new Date(y, m, 0).getDate();
      d = Number.isFinite(rawD) ? Math.max(1, Math.min(maxDay, rawD)) : 1;
      const a = Math.floor((14 - m) / 12);
      const yy = y + 4800 - a;
      const mm = m + 12 * a - 3;
      const jdn = d + Math.floor((153 * mm + 2) / 5) + 365 * yy + Math.floor(yy / 4) - Math.floor(yy / 100) + Math.floor(yy / 400) - 32045;
      const stem = ((jdn + 9) % 10 + 10) % 10;
      const branch = ((jdn + 1) % 12 + 12) % 12;

      const lon = getSolarLonAtNoonVN(y, m, d);
      const solarMonthIdx = Math.floor(((lon - 315 + 360) % 360) / 30); // 0=Dần .. 11=Sửu
      const solarMonthBranch = (solarMonthIdx + 2) % 12;
      const trucIdx = (branch - solarMonthBranch + 12) % 12;
      const truc = TN_TRUC[trucIdx];

      // Effective solar year for Thái Tuế
      const lx = getLapXuanVN(y);
      const effSolarYear = (m < lx.month || (m === lx.month && d < lx.day)) ? y - 1 : y;
      const yearBranch = ((effSolarYear - 4) % 12 + 12) % 12;
      const ownerBranch = ((ownerYear - 4) % 12 + 12) % 12;

      const xungToa = ((branch + 6) % 12) === sitBranch;
      const tuePha = ((branch + 6) % 12) === yearBranch;
      const xungOwner = ((branch + 6) % 12) === ownerBranch;
      const tamSatToa = getTamSatBranches(sitMt).includes(branch);
      const nguyetPha = trucIdx === 6;
      const yearCheck = evalYearForSitting(effSolarYear, sitMt);
      const yearBlocked = isYearBlocked(yearCheck, purpose);

      const pKey = TN_PURPOSES.includes(purpose) ? purpose : "nhap-trach";
      const trucUse = truc.use[TN_PURPOSES.indexOf(pKey)];

      const warns = [];
      if (xungToa) warns.push(`Xung Tọa Sơn (ngày ${TN_BRANCHES[branch]} xung ${TN_BRANCHES[sitBranch]}) — Chí kỵ`);
      if (tuePha) warns.push(`Ngày Tuế Phá (xung năm ${TN_BRANCHES[yearBranch]})`);
      if (nguyetPha) warns.push("Ngày Nguyệt Phá (Trực Phá)");
      if (xungOwner) warns.push(`Xung tuổi gia chủ (${TN_BRANCHES[ownerBranch]})`);
      if (tamSatToa) warns.push(`Phạm Tam Sát Tọa Sơn (${sitMt})`);

      if (trucUse === "ky" && !nguyetPha) warns.push(`Trực ${truc.name} kỵ ${TN_PURPOSE_WORDS[pKey]}`);

      // good: Trực nên dùng cho việc này · ok: dùng được · warn: cân nhắc · bad: kỵ
      let rating = "warn";
      if (xungToa || tuePha || nguyetPha || trucUse === "ky") rating = "bad";
      else if (xungOwner || tamSatToa) rating = "warn";
      else if (trucUse === "nen") rating = "good";
      else if (trucUse === "duoc") rating = "ok";
      // Năm phạm tọa thì ngày sạch đến mấy cũng không xếp Cát.
      const dayRating = rating;
      if (yearBlocked && (rating === "good" || rating === "ok")) rating = "warn";

      return {
        y, m, d, sitMt, dayRating, yearCheck, yearBlocked,
        canChi: `${TN_STEMS[stem]} ${TN_BRANCHES[branch]}`,
        branchName: TN_BRANCHES[branch],
        solarMonthName: TN_BRANCHES[solarMonthBranch],
        truc, trucIdx, trucUse, rating, warns,
        xungToa, tuePha, xungOwner, tamSatToa, nguyetPha
      };
    }


    // Exact Thẩm Thị Huyền Không Học 24-Mountain Flying Star Engine (Hạ Quái)
    function flyLoShu(centerStar, forward) {
      // Order of Lo Shu palaces: 5 -> 6 -> 7 -> 8 -> 9 -> 1 -> 2 -> 3 -> 4
      const order = [5, 6, 7, 8, 9, 1, 2, 3, 4];
      const map = {};
      for (let i = 0; i < 9; i++) {
        const val = forward
          ? ((centerStar - 1 + i) % 9) + 1
          : (((centerStar - 1 - i) % 9) + 9) % 9 + 1;
        map[order[i]] = val;
      }
      return map;
    }

    // Ngưỡng Phân Kim dùng chung cho Tinh Bàn, La bàn, Trợ lý 5 Bước và bài học (Ch09):
    // ≤3° Hạ Quái · trên 3° đến dưới 6° Thế Quái · từ 6° Tiểu Không Vong · ±1,5° quanh ranh hai quẻ là Đại Không Vong.
    const KIEM_DEG = 3.0;
    const TIEU_KHONG_VONG_DEG = 6.0;
    const DAI_KHONG_VONG_DEG = 1.5;

    function getMountainByDeg(rawDeg) {
      const parsed = parseFloat(rawDeg);
      const safeDeg = Number.isFinite(parsed) ? parsed : 180;
      const deg = ((safeDeg % 360) + 360) % 360;
      const idx = Math.floor(((deg + 7.5) % 360) / 15);
      const mt = MOUNTAINS_24[idx];
      let delta = deg - mt.center;
      if (delta > 180) delta -= 360;
      if (delta < -180) delta += 360;
      const absDelta = Math.abs(delta);

      // Check Đại Không Vong (between two 45° Trigrams: 22.5, 67.5, 112.5, 157.5, 202.5, 247.5, 292.5, 337.5)
      const guaBoundaries = [22.5, 67.5, 112.5, 157.5, 202.5, 247.5, 292.5, 337.5];
      let minGuaDist = 999;
      for (const b of guaBoundaries) {
        let diff = Math.abs(deg - b);
        if (diff > 180) diff = 360 - diff;
        if (diff < minGuaDist) minGuaDist = diff;
      }

      let phanKimStatus = "Chính Hướng (Hạ Quái chuẩn)";
      let phanKimTone = "good";
      let phanKimAdvice = "Độ số nằm gọn trong biên độ ±3° quanh tâm sơn — khí trường thuần khiết, lập Tinh Bàn Hạ Quái chuẩn xác.";
      let khongVong = null;
      if (minGuaDist <= DAI_KHONG_VONG_DEG) {
        khongVong = "dai";
        phanKimStatus = "Cảnh báo ĐẠI KHÔNG VONG (Xuất Quái)";
        phanKimTone = "bad";
        phanKimAdvice = "Độ hướng rơi sát ranh giới giữa hai quẻ 45° (±1,5°), khí hai bên lẫn vào nhau. Đừng luận nhà theo bàn này: đo lại 3 lần, đứng xa kim loại. Nếu vẫn ra số cũ thì cân nhắc xoay nhẹ cửa.";
      } else if (absDelta >= TIEU_KHONG_VONG_DEG) {
        khongVong = "tieu";
        phanKimStatus = "Cảnh báo Tiểu Không Vong";
        phanKimTone = "bad";
        phanKimAdvice = "Độ hướng nằm sát vạch ranh giữa hai sơn trong cùng quẻ (lệch từ 6° trở lên). Bàn này chỉ để tham khảo: đo lại 3 lần, đứng xa kim loại, rồi mới luận.";
      } else if (absDelta > KIEM_DEG) {
        phanKimStatus = "Kiêm Hướng (Cần xét Thế Quái)";
        phanKimTone = "warn";
        phanKimAdvice = `Độ hướng lệch ${absDelta.toFixed(1)}° so với tâm sơn ${mt.name} (${mt.center}°). Ở chế độ Tự động, ứng dụng đã tự động lập Tinh Bàn theo phép Khởi Thế Quái (Thẩm Trúc Nhưng); bạn có thể bấm nút Hạ Quái / Thế Quái phía trên để so sánh. Ngưỡng 3° là cách phổ biến; có sách chỉ dùng Thế Quái khi lệch 4–6°.`;
      }

      const sittingIdx = (idx + 12) % 24;
      const sittingMt = MOUNTAINS_24[sittingIdx];
      return { deg, facing: mt, sitting: sittingMt, delta, khongVong, phanKimStatus, phanKimTone, phanKimAdvice };
    }

    // Exact Thẩm Thị Thế Quái Ca Quyết (all 24 mountains -> replacement star)
    const THE_QUAI_MAP = {
      "Tý": 1, "Quý": 1, "Giáp": 1, "Thân": 1,
      "Nhâm": 2, "Mão": 2, "Ất": 2, "Mùi": 2, "Khôn": 2,
      "Càn": 6, "Hợi": 6, "Thìn": 6, "Tốn": 6, "Tỵ": 6, "Tuất": 6,
      "Dậu": 7, "Tân": 7, "Sửu": 7, "Cấn": 7, "Bính": 7,
      "Dần": 9, "Ngọ": 9, "Canh": 9, "Đinh": 9
    };

    const SOLAR_MONTH_LABELS = [
      "Tắt",
      "Th.1 · Dần (Lập Xuân 3–5/2)",
      "Th.2 · Mão (Kinh Trập ~05/03)",
      "Th.3 · Thìn (Thanh Minh ~05/04)",
      "Th.4 · Tỵ (Lập Hạ ~05/05)",
      "Th.5 · Ngọ (Mang Chủng ~06/06)",
      "Th.6 · Mùi (Tiểu Thử ~07/07)",
      "Th.7 · Thân (Lập Thu ~07/08)",
      "Th.8 · Dậu (Bạch Lộ ~07/09)",
      "Th.9 · Tuất (Hàn Lộ ~08/10)",
      "Th.10 · Hợi (Lập Đông ~07/11)",
      "Th.11 · Tý (Đại Tuyết ~07/12)",
      "Th.12 · Sửu (Tiểu Hàn ~05/01)"
    ];

    function getMonthlyCenterStar(year, monthIdx) {
      if (!year || !monthIdx || monthIdx < 1 || monthIdx > 12) return null;
      // Branch index: (year - 4) % 12 -> 0:Tý, 1:Sửu, 2:Dần, 3:Mão, 4:Thìn, 5:Tỵ, 6:Ngọ, 7:Mùi, 8:Thân, 9:Dậu, 10:Tuất, 11:Hợi
      const b = ((year - 4) % 12 + 12) % 12;
      let startStar = 8; // Tý(0), Mão(3), Ngọ(6), Dậu(9) -> 8
      if (b === 1 || b === 4 || b === 7 || b === 10) startStar = 5; // Sửu, Thìn, Mùi, Tuất -> 5
      else if (b === 2 || b === 5 || b === 8 || b === 11) startStar = 2; // Dần, Tỵ, Thân, Hợi -> 2
      return ((startStar - (monthIdx - 1) - 1) % 9 + 9) % 9 + 1;
    }

    // Tìm cung tài khí và cung đinh khí theo Vận đang hành trong bàn gốc của ngôi nhà.
    // Sao đương vận (9) đứng trước, sinh khí (1) đứng sau. Sao 9 ở Trung Cung là "lệnh tinh nhập tù" thì mượn cung có sao 1.
    function readCurrentStars(mountainMap, facingMap, info) {
      const guaOf = (map, star) => [1, 2, 3, 4, 5, 6, 7, 8, 9].find(g => map[g] === star);
      const pick = (map) => {
        const gua9 = guaOf(map, CURRENT_PERIOD);
        const gua1 = guaOf(map, NEXT_PERIOD);
        const jailed = gua9 === 5;
        const gua = jailed ? gua1 : gua9;
        return {
          gua, star: jailed ? NEXT_PERIOD : CURRENT_PERIOD, name: GUA_SHORT[gua], jailed,
          gua9, gua1,
          atFacing: gua === info.facing.gua, atSitting: gua === info.sitting.gua
        };
      };
      return { wealth: pick(facingMap), health: pick(mountainMap) };
    }

    function calcFlyingStarChart(period, rawDeg, annualYear, chartMode = "auto", monthlyMonth = 0) {
      const p = Math.max(1, Math.min(9, parseInt(period, 10) || 9));
      const info = getMountainByDeg(rawDeg);
      const baseMap = flyLoShu(p, true);

      const sitBaseStar = baseMap[info.sitting.gua];
      const facBaseStar = baseMap[info.facing.gua];

      const isKiem = Math.abs(info.delta) > KIEM_DEG;
      const usedTheQuai = chartMode === "the-quai" || (chartMode === "auto" && isKiem);

      function resolveStarFlight(baseStar, originalMt, useReplacement) {
        if (baseStar === 5) {
          // Ngũ Hoàng không có bản cung nên không có sao thế: luôn giữ 5 nhập Trung Cung,
          // chỉ mượn Âm Dương của chính Tọa/Hướng Sơn để định bay thuận hay nghịch.
          return { startStar: 5, forward: originalMt.yang, matchedMt: originalMt.name, replaced: false };
        }
        const matched = MOUNTAINS_24.find(m => m.gua === baseStar && m.yuan === originalMt.yuan);
        const forward = matched ? matched.yang : originalMt.yang;
        if (useReplacement && matched && THE_QUAI_MAP[matched.name]) {
          const rep = THE_QUAI_MAP[matched.name];
          return { startStar: rep, forward, matchedMt: matched.name, replaced: rep !== baseStar };
        }
        return { startStar: baseStar, forward, matchedMt: matched ? matched.name : null, replaced: false };
      }

      const sitFlight = resolveStarFlight(sitBaseStar, info.sitting, usedTheQuai);
      const facFlight = resolveStarFlight(facBaseStar, info.facing, usedTheQuai);

      const sitForward = sitFlight.forward;
      const facForward = facFlight.forward;

      const mountainMap = flyLoShu(sitFlight.startStar, sitForward);
      const facingMap = flyLoShu(facFlight.startStar, facForward);
      const annualMeta = annualYear && ANNUAL_INFO[annualYear] ? ANNUAL_INFO[annualYear] : null;
      const annualMap = annualMeta ? flyLoShu(annualMeta.center, true) : null;

      const monthCenter = (annualYear && monthlyMonth >= 1 && monthlyMonth <= 12)
        ? getMonthlyCenterStar(annualYear, monthlyMonth)
        : null;
      const monthlyMap = monthCenter ? flyLoShu(monthCenter, true) : null;

      // Detect Cách Cục (Chart Pattern)
      const sAtSit = mountainMap[info.sitting.gua] === p;
      const sAtFac = mountainMap[info.facing.gua] === p;
      const fAtFac = facingMap[info.facing.gua] === p;
      const fAtSit = facingMap[info.sitting.gua] === p;

      let pattern = "Bình Hòa / Biến Cách";
      let patternTone = "warn";
      let patternNote = "Kiểm tra phân bố sao đương vận và Loan Đầu thực địa.";
      if (sAtSit && fAtFac) {
        pattern = "Vượng Sơn Vượng Hướng";
        patternTone = "good";
        patternNote = "Cách cục đẹp nhất: Sơn Tinh đương vận ở Tọa (vượng nhân đinh, sức khỏe), Hướng Tinh đương vận ở Hướng (vượng tài lộc).";
      } else if (fAtSit && sAtFac) {
        pattern = "Thượng Sơn Hạ Thủy";
        patternTone = "bad";
        patternNote = "Thế đảo nghịch: sao Tài lên núi (Tọa), sao Đinh xuống nước (Hướng). Cần tận dụng địa hình đặc thù hoặc mượn Thành Môn để hóa giải.";
      } else if (sAtFac && fAtFac) {
        pattern = "Song Tinh Hội Hướng";
        patternTone = "good";
        patternNote = "Cả Sơn Tinh và Hướng Tinh đương vận cùng tụ phía trước. Phía trước cần có Minh Đường/Thủy sạch rồi mới có Án Sơn vừa tầm thì Đinh Tài lưỡng vượng.";
      } else if (sAtSit && fAtSit) {
        pattern = "Song Tinh Hội Tọa";
        patternTone = "warn";
        patternNote = "Hai sao đương vận cùng tụ phía sau lưng: mạnh về sức khỏe, gia đạo; muốn phát tài mạnh cần có nước/khoảng thoáng hợp lý hoặc dùng Thành Môn.";
      }

      // Special patterns: Phục Ngâm, Phản Ngâm, Hợp Thập, Tam Ban Quái, Thất Tinh Đả Kiếp
      const specials = [];
      if (usedTheQuai) {
        specials.push(`Khởi Thế Quái (${sitFlight.replaced ? `Sơn ${sitBaseStar}→${sitFlight.startStar}` : `Sơn giữ ${sitFlight.startStar}`} · ${facFlight.replaced ? `Hướng ${facBaseStar}→${facFlight.startStar}` : `Hướng giữ ${facFlight.startStar}`})`);
      }
      if (mountainMap[5] === 5 && sitForward) specials.push("Sơn Tinh Phục Ngâm");
      if (facingMap[5] === 5 && facForward) specials.push("Hướng Tinh Phục Ngâm");
      if (mountainMap[5] === 5 && !sitForward) specials.push("Sơn Tinh Phản Ngâm");
      if (facingMap[5] === 5 && !facForward) specials.push("Hướng Tinh Phản Ngâm");

      const allGua = [1,2,3,4,5,6,7,8,9];
      if (allGua.every(g => mountainMap[g] + baseMap[g] === 10)) specials.push("Sơn – Vận Toàn Bàn Hợp Thập");
      if (allGua.every(g => facingMap[g] + baseMap[g] === 10)) specials.push("Hướng – Vận Toàn Bàn Hợp Thập");

      const triads = allGua.map(g => [mountainMap[g], facingMap[g], baseMap[g]].sort((a,b) => a - b));
      const isPhuMau = triads.every(t => (t[0] === 1 && t[1] === 4 && t[2] === 7) || (t[0] === 2 && t[1] === 5 && t[2] === 8) || (t[0] === 3 && t[1] === 6 && t[2] === 9));
      const isLienChau = triads.every(t => (t[1] - t[0] === 1 && t[2] - t[1] === 1) || (t[0] === 1 && t[1] === 2 && t[2] === 9) || (t[0] === 1 && t[1] === 8 && t[2] === 9));
      if (isPhuMau) specials.push("Phụ Mẫu Tam Ban Quái (1–4–7 / 2–5–8 / 3–6–9)");
      else if (isLienChau) specials.push("Liên Châu Tam Ban Quái");

      // Thất Tinh Đả Kiếp: Song Tinh Hội Hướng, và Hướng Tinh ở ba cung cùng nhóm hợp thành 1–4–7, 2–5–8 hoặc 3–6–9.
      // - Hướng nhà ở Ly, Chấn hoặc Càn (9–3–6): Ly Cung Đả Kiếp — chân.
      // - Hướng nhà ở Khảm, Tốn hoặc Đoài (1–4–7): Khảm Cung Đả Kiếp — giả.
      const isTriad = (arr) => {
        const s = [...arr].sort((a,b) => a - b);
        return (s[0]===1 && s[1]===4 && s[2]===7) || (s[0]===2 && s[1]===5 && s[2]===8) || (s[0]===3 && s[1]===6 && s[2]===9);
      };
      let thatTinh = { ok: false, type: null, label: "" };
      if (sAtFac && fAtFac) {
        const LY_GROUP = [9, 3, 6];
        const KHAM_GROUP = [1, 4, 7];
        const inTriad = (grp) => grp.includes(info.facing.gua) && isTriad(grp.map(g => facingMap[g]));
        if (inTriad(LY_GROUP)) {
          thatTinh = { ok: true, type: "ly-cung", label: "Ly Cung Đả Kiếp (chân · Ly–Chấn–Càn)" };
        } else if (inTriad(KHAM_GROUP)) {
          thatTinh = { ok: false, type: "kham-cung-gia", label: "Khảm Cung Đả Kiếp (giả · Khảm–Tốn–Đoài, chỉ tham khảo)" };
        }
        if (thatTinh.type) specials.push(thatTinh.label);
      }

      // Thành Môn Quyết chuẩn Thẩm Thị Huyền Không Học (2 cung kề trái/phải của cung Hướng):
      // - Chính hay Phụ là theo vị trí: cung kề hợp số Hà Đồ với cung Hướng (1–6, 2–7, 3–8, 4–9) là Chính, cung kề kia là Phụ.
      // - Dùng được hay không là theo phi tinh: Vận Tinh tại cung kề nhập Trung Cung, bay theo Âm Dương của sơn cùng Nguyên Long;
      //   chỉ khi bay nghịch thì sao đương vận (p) mới về đúng cung kề đó.
      const HA_DO_PAIR = { 1: 6, 6: 1, 2: 7, 7: 2, 3: 8, 8: 3, 4: 9, 9: 4 };
      const RING_8 = [1, 8, 3, 4, 9, 2, 7, 6];
      const fIdx = RING_8.indexOf(info.facing.gua);
      const gateLeft = RING_8[(fIdx + 7) % 8];
      const gateRight = RING_8[(fIdx + 1) % 8];
      const castleGates = [gateLeft, gateRight].map(g => {
        const gateBaseStar = baseMap[g];
        const gateSelfMt = MOUNTAINS_24.find(m => m.gua === g && m.yuan === info.facing.yuan);
        const gateRefMt = gateBaseStar === 5
          ? gateSelfMt
          : MOUNTAINS_24.find(m => m.gua === gateBaseStar && m.yuan === info.facing.yuan);
        const gateForward = gateRefMt ? gateRefMt.yang : info.facing.yang;
        const gateMap = flyLoShu(gateBaseStar, gateForward);
        return {
          gua: g,
          name: GUA_SHORT[g],
          facingStar: facingMap[g],
          isMain: HA_DO_PAIR[info.facing.gua] === g,
          usable: gateMap[g] === p
        };
      }).sort((a, b) => Number(b.isMain) - Number(a.isMain));
      const usableGates = castleGates.filter(g => g.usable);
      // Thành Môn chỉ đắc dụng trong Vận lập bàn; hết Vận đó thì ghi rõ là đã qua.
      const isCurrentPeriod = p === CURRENT_PERIOD;
      usableGates.forEach(g => {
        specials.push(`${g.isMain ? "Chính" : "Phụ"} Thành Môn dùng được: ${g.name}${isCurrentPeriod ? "" : ` (chỉ trong Vận ${p}, đã qua)`}`);
      });

      // Đọc bàn theo Vận đang hành: Hướng Tinh 9 và 1 quản tài khí, Sơn Tinh 9 và 1 quản đinh khí.
      const now = readCurrentStars(mountainMap, facingMap, info);
      if (now.wealth.jailed) specials.push(`Hướng Tinh ${CURRENT_PERIOD} Nhập Tù`);
      if (now.health.jailed) specials.push(`Sơn Tinh ${CURRENT_PERIOD} Nhập Tù`);

      const phucNgam = {
        sit: mountainMap[5] === 5 && sitForward,
        fac: facingMap[5] === 5 && facForward
      };
      const phanNgam = {
        sit: mountainMap[5] === 5 && !sitForward,
        fac: facingMap[5] === 5 && !facForward
      };
      const alerts = [];
      if (now.wealth.jailed) alerts.push(`<strong>Hướng Tinh ${CURRENT_PERIOD} Nhập Tù:</strong> sao tài của Vận ${CURRENT_PERIOD} nằm ở Trung Cung, giữa nhà, nên tài khí bí. Ngoại lệ: trước cửa có sông hồ lớn hoặc đường rộng uốn lượn êm thì sách coi là “nhập tù nhưng không bị giam hãm”.`);
      if (now.health.jailed) alerts.push(`<strong>Sơn Tinh ${CURRENT_PERIOD} Nhập Tù:</strong> sao quản sức khỏe của Vận ${CURRENT_PERIOD} nằm ở Trung Cung. Giữ giữa nhà sáng, thoáng, không đặt nhà vệ sinh hay kho chật ở đó.`);
      if (phucNgam.fac || phucNgam.sit) alerts.push(`<strong>${[phucNgam.sit ? "Sơn Tinh" : "", phucNgam.fac ? "Hướng Tinh" : ""].filter(Boolean).join(" và ")} Phục Ngâm:</strong> sao 5 vào Trung Cung bay thuận, các sao trùng số gốc của cung nên khí ì lại. Sách xếp vào cách xấu; cần Loan Đầu thật thoáng để bù.`);
      if (phanNgam.fac || phanNgam.sit) alerts.push(`<strong>${[phanNgam.sit ? "Sơn Tinh" : "", phanNgam.fac ? "Hướng Tinh" : ""].filter(Boolean).join(" và ")} Phản Ngâm:</strong> sao 5 vào Trung Cung bay nghịch, sao vượng của Vận ${p} vẫn về đúng chỗ nên tự nó không xấu. Tốt hay xấu đều đến nhanh, nên phải kiểm kỹ đường đâm và nước xấu ngoài nhà.`);

      return {
        period: p, ...info,
        baseMap, mountainMap, facingMap, annualMap, annualMeta,
        monthlyMap, monthCenter, monthlyMonth,
        sitForward, facForward, usedTheQuai, isKiem, sitFlight, facFlight, castleGates,
        thatTinh, thanhMon: usableGates,
        pattern, patternTone, patternNote, specials, alerts,
        now, phucNgam, phanNgam, isCurrentPeriod
      };
    }

    function evalLoBan(mm, ruler) {
      const num = Number(mm);
      const isValid = Number.isFinite(num) && num > 0;
      const val = isValid ? Math.max(1, Math.round(num)) : 1;
      const rem = ((val - 1) % ruler.cycle) + 1;
      const segSize = ruler.cycle / ruler.cungs.length;
      const idx = Math.min(ruler.cungs.length - 1, Math.floor((rem - 0.001) / segSize));
      return { cung: ruler.cungs[idx], idx, rem, pct: (rem / ruler.cycle) * 100, invalid: !isValid };
    }
