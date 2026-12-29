// Kham Dư v32.0 — Gói A: Công cụ Thực Địa Chuyên Sâu (100% Offline, Node-VM-safe)
// - Mặt Bằng Thông Minh: Đa giác tính tâm Thái Cực, Khuyết góc, Ghim 5 phòng & Xuất chú thích PNG
// - Trạch Nhật Pro: 12 Canh Giờ Hoàng Đạo, Tìm ngày Cát xuyên tháng & Xuất Lịch .ics
// - Huyền Không Vận 9 Pro: So sánh Đổi Vận (Vận cũ ↔ Vận 9) & Bản đồ nhiệt Lưu Nguyệt 12 tháng
// - Thước Lỗ Ban Pro: 2D/3D (Rộng × Sâu × Cao), Thước kéo ngang SVG & Danh sách đã lưu
(function (global) {
  "use strict";

  function esc(val) {
    if (global.KhamDuSanitize && typeof global.KhamDuSanitize.escHtml === "function") {
      return global.KhamDuSanitize.escHtml(val);
    }
    return String(val == null ? "" : val)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function normDeg(d) {
    return ((Number(d) % 360) + 360) % 360;
  }

  function clamp(v, lo, hi) {
    return Math.max(lo, Math.min(hi, v));
  }

  // =========================================================================
  // 1. FLOORPLAN PRO ENGINE (Polygon Centroid, Missing Corners & 5 Room Pins)
  // =========================================================================
  const FP_PIN_DEFS = {
    door:    { id: "door",    label: "Cửa chính",   short: "Cửa",    color: "#0F6A56" },
    kitchen: { id: "kitchen", label: "Bếp nấu",     short: "Bếp",    color: "#C2410C" },
    altar:   { id: "altar",   label: "Bàn thờ",     short: "Thờ",    color: "#9A6B1E" },
    bed:     { id: "bed",     label: "Giường ngủ",  short: "Giường", color: "#2563EB" },
    wc:      { id: "wc",      label: "Nhà vệ sinh", short: "WC",     color: "#7C3AED" }
  };
  const FP_PIN_ORDER = ["door", "kitchen", "altar", "bed", "wc"];

  const FP_SECTOR_META = [
    { gua: 1, dir: "Bắc",      short: "Khảm", deg: 0,   member: "Trung nam · Sự nghiệp",     remedy: "Tăng ánh sáng, giữ gọn thoáng, tránh kho tối ẩm ướt." },
    { gua: 8, dir: "Đông Bắc", short: "Cấn",  deg: 45,  member: "Thiếu nam · Tích lũy",      remedy: "Đặt tủ kệ vững chắc, đèn vàng ấm, đá/gốm màu đất." },
    { gua: 3, dir: "Đông",     short: "Chấn", deg: 90,  member: "Trưởng nam · Khởi nghiệp",  remedy: "Bổ sung cây xanh gọn gàng, đèn chiếu sáng dịu." },
    { gua: 4, dir: "Đông Nam", short: "Tốn",  deg: 135, member: "Trưởng nữ · Tài vận",       remedy: "Giữ thông gió sạch sẽ, treo tranh cây lá hoặc kệ sách." },
    { gua: 9, dir: "Nam",      short: "Ly",   deg: 180, member: "Trung nữ · Danh tiếng",     remedy: "Ưu tiên chiếu sáng ấm, giữ tường sáng sạch." },
    { gua: 2, dir: "Tây Nam",  short: "Khôn", deg: 225, member: "Mẹ · Hậu phương gia đạo",   remedy: "Bổ sung gốm sứ, ánh đèn vàng ấm, giữ ngăn nắp." },
    { gua: 7, dir: "Tây",      short: "Đoài", deg: 270, member: "Thiếu nữ · Giao tiếp",      remedy: "Điểm xuyết khung kim loại sáng màu, giữ khô ráo." },
    { gua: 6, dir: "Tây Bắc",  short: "Càn",  deg: 315, member: "Cha · Trụ cột gia đình",    remedy: "Đặt đồng hồ kim loại tròn, giữ trang nghiêm, sáng thoáng." }
  ];

  function computePolygonCentroid(pts) {
    if (!Array.isArray(pts) || pts.length < 3) return null;
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    for (let i = 0; i < pts.length; i++) {
      const p = pts[i];
      if (p.x < minX) minX = p.x;
      if (p.x > maxX) maxX = p.x;
      if (p.y < minY) minY = p.y;
      if (p.y > maxY) maxY = p.y;
    }
    let twiceArea = 0;
    let cxAcc = 0;
    let cyAcc = 0;
    for (let i = 0; i < pts.length; i++) {
      const p0 = pts[i];
      const p1 = pts[(i + 1) % pts.length];
      const cross = p0.x * p1.y - p1.x * p0.y;
      twiceArea += cross;
      cxAcc += (p0.x + p1.x) * cross;
      cyAcc += (p0.y + p1.y) * cross;
    }
    let cx, cy;
    const area = Math.abs(twiceArea) * 0.5;
    if (Math.abs(twiceArea) < 1e-6) {
      cx = pts.reduce((s, p) => s + p.x, 0) / pts.length;
      cy = pts.reduce((s, p) => s + p.y, 0) / pts.length;
    } else {
      cx = cxAcc / (3 * twiceArea);
      cy = cyAcc / (3 * twiceArea);
    }
    const bboxArea = Math.max(1e-6, (maxX - minX) * (maxY - minY));
    const fillRatio = Math.min(1, area / bboxArea);
    return {
      cx: clamp(cx, 0.08, 0.92),
      cy: clamp(cy, 0.08, 0.92),
      minX, maxX, minY, maxY,
      area,
      bboxArea,
      fillRatio
    };
  }

  function pointInPolygon(px, py, pts) {
    if (!Array.isArray(pts) || pts.length < 3) return false;
    let inside = false;
    for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
      const xi = pts[i].x, yi = pts[i].y;
      const xj = pts[j].x, yj = pts[j].y;
      const intersect = ((yi > py) !== (yj > py)) &&
        (px < ((xj - xi) * (py - yi)) / ((yj - yi) || 1e-12) + xi);
      if (intersect) inside = !inside;
    }
    return inside;
  }

  function sectorIndexFromDeg(deg) {
    const d = normDeg(deg);
    return Math.floor(((d + 22.5) % 360) / 45);
  }

  function analyzeMissingCorners(pts, center, northOff, aspectRatio) {
    const ar = Number(aspectRatio) > 0 ? Number(aspectRatio) : (4 / 3);
    const centroid = computePolygonCentroid(pts);
    if (!centroid) return null;
    const c = center && Number.isFinite(center.x) && Number.isFinite(center.y)
      ? center
      : { x: centroid.cx, y: centroid.cy };
    const nOff = Number(northOff) || 0;
    const N = 24;
    const bw = Math.max(1e-4, centroid.maxX - centroid.minX);
    const bh = Math.max(1e-4, centroid.maxY - centroid.minY);
    const maxHalfSpan = Math.max(bw * ar, bh) * 0.5;
    const skipR = maxHalfSpan * 0.18;

    const counts = FP_SECTOR_META.map(() => ({ total: 0, inside: 0 }));
    for (let iy = 0; iy < N; iy++) {
      const py = centroid.minY + ((iy + 0.5) / N) * bh;
      for (let ix = 0; ix < N; ix++) {
        const px = centroid.minX + ((ix + 0.5) / N) * bw;
        const dx = (px - c.x) * ar;
        const dy = py - c.y;
        const dist = Math.hypot(dx, dy);
        if (dist < skipR) continue;
        const compassDeg = normDeg((Math.atan2(dy, dx) * 180) / Math.PI + 90 - nOff);
        const sIdx = sectorIndexFromDeg(compassDeg);
        counts[sIdx].total++;
        if (pointInPolygon(px, py, pts)) counts[sIdx].inside++;
      }
    }

    const missing = [];
    for (let i = 0; i < FP_SECTOR_META.length; i++) {
      const cnt = counts[i];
      if (cnt.total < 4) continue;
      const missingPct = Math.round((1 - cnt.inside / cnt.total) * 100);
      if (missingPct >= 30) {
        const meta = FP_SECTOR_META[i];
        missing.push({
          gua: meta.gua,
          dir: meta.dir,
          short: meta.short,
          member: meta.member,
          remedy: meta.remedy,
          missingPct,
          severity: missingPct >= 45 ? "high" : "mid"
        });
      }
    }
    missing.sort((a, b) => b.missingPct - a.missingPct);

    return {
      centroid,
      fillPct: Math.round(centroid.fillRatio * 100),
      missing,
      isRegular: missing.length === 0
    };
  }

  function evaluateFloorPlanPin(pinKey, pinPos, center, northOff, fpScale, chart, qm, getMountainByDegFn, aspectRatio) {
    const def = FP_PIN_DEFS[pinKey];
    if (!def || !pinPos || !chart) return null;
    const ar = Number(aspectRatio) > 0 ? Number(aspectRatio) : (4 / 3);
    const nOff = Number(northOff) || 0;
    const sc = Number(fpScale) || 0.92;
    const maxRNorm = 0.46 * sc;
    const crNorm = maxRNorm * 0.25;

    const dx = (pinPos.x - center.x) * ar;
    const dy = pinPos.y - center.y;
    const dist = Math.hypot(dx, dy);

    let gua = 5, dir = "Trung Cung", short = "Trung", compassDeg = null, mtName = "Trung Cung";
    if (dist >= crNorm) {
      compassDeg = normDeg((Math.atan2(dy, dx) * 180) / Math.PI + 90 - nOff);
      const sec = FP_SECTOR_META[sectorIndexFromDeg(compassDeg)];
      gua = sec.gua;
      dir = sec.dir;
      short = sec.short;
      if (typeof getMountainByDegFn === "function") {
        const mInfo = getMountainByDegFn(compassDeg);
        mtName = mInfo && mInfo.facing ? mInfo.facing.name : "";
      }
    }

    const mStar = chart.mountainMap ? chart.mountainMap[gua] : null;
    const fStar = chart.facingMap ? chart.facingMap[gua] : null;
    const bStar = chart.baseMap ? chart.baseMap[gua] : null;
    const aStar = chart.annualMap ? chart.annualMap[gua] : null;
    const bt = (qm && qm.dirs && qm.dirs[dir]) ? qm.dirs[dir] : null;
    const btLabel = bt ? `${bt[0]} (${bt[1] ? "Cát" : "Hung"})` : null;

    let tone = "warn";
    let badge = "Cân nhắc";
    let summary = "";

    const isGoodF = fStar === 9 || fStar === 1;
    const isBadF = fStar === 5 || fStar === 2;
    const isGoodM = mStar === 9 || mStar === 1 || mStar === 8 || mStar === 6;
    const isBadM = mStar === 5 || mStar === 2;
    const annBad = aStar === 5 || aStar === 2;

    if (pinKey === "door") {
      if (gua === 5) {
        tone = "warn"; badge = "Trung Cung";
        summary = "Cửa nạp khí quá sát tâm nhà; kiểm tra lại tâm hình học hoặc độ hẹp mặt bằng.";
      } else if (isBadF) {
        tone = "bad"; badge = "Cửa gặp sao suy";
        summary = `Hướng Tinh ${fStar} dễ mang khí bất ổn vào cửa. Ưu tiên giữ sáng thoáng, sạch gọn, dùng vật liệu Kim trung hòa nếu là sao 5/2.${btLabel ? ` Bát Trạch: ${btLabel}.` : ""}`;
      } else if (isGoodF && !annBad) {
        tone = "good"; badge = "Nạp vượng khí";
        summary = `Hướng Tinh ${fStar} đang vượng/sinh khí Vận 9, rất thuận để mở cửa đón khí và giao lưu.${bt && bt[1] ? ` Hợp cả Bát Trạch (${bt[0]}).` : (bt ? ` Bát Trạch là ${bt[0]} — ưu tiên Huyền Không & Loan Đầu.` : "")}`;
      } else if (isGoodF && annBad) {
        tone = "warn"; badge = "Vượng gốc · Lưu Niên sát";
        summary = `Bàn gốc đẹp (Hướng ${fStar}) nhưng Lưu Niên ${aStar} đáo cung. Năm nay đóng mở êm tay, tránh sửa chữa ồn ào quanh cửa.`;
      } else {
        tone = "warn"; badge = "Bình hòa";
        summary = `Hướng Tinh ${fStar}, Sơn Tinh ${mStar}. Giữ cửa thoáng sáng, sạch sẽ để ưu tiên chất lượng khí Loan Đầu.${btLabel ? ` Bát Trạch: ${btLabel}.` : ""}`;
      }
    } else if (pinKey === "kitchen") {
      if (gua === 5) {
        tone = "bad"; badge = "Hỏa thiêu Trung Cung";
        summary = "Bếp đặt ngay tâm nhà gây nóng bức, ám mùi toàn bộ không gian sống (chí kỵ Loan Đầu & Lý Khí).";
      } else if (gua === 6) {
        tone = "bad"; badge = "Hỏa thiêu Thiên Môn";
        summary = "Bếp đặt cung Tây Bắc (Càn – Kim) dễ sinh xung khắc Hỏa–Kim; cần tăng hút mùi, giữ thông gió tốt và hạn chế dùng gam đỏ.";
      } else if (annBad || isBadF || isBadM) {
        tone = "warn"; badge = "Tránh kích Hỏa vào 2–5";
        summary = `Cung có sao Thổ/Hung (${[isBadM ? "Sơn " + mStar : "", isBadF ? "Hướng " + fStar : "", annBad ? "LN " + aStar : ""].filter(Boolean).join(", ")}). Hỏa sinh Thổ dễ kích bệnh/sát khí — nên giảm tông nóng, thêm Kim/gốm trung hòa.${bt && !bt[1] ? ` Điểm cộng: Bát Trạch tọa hung (${bt[0]}).` : ""}`;
      } else if (bt && !bt[1]) {
        tone = "good"; badge = "Tọa Hung hợp phép";
        summary = `Tọa tại cung hung Bát Trạch (${bt[0]}), không phạm Trung Cung hay Tây Bắc. Nhớ bố trí cửa bếp/hướng thao tác thuận tay và thông gió tốt.`;
      } else {
        tone = "warn"; badge = "Kiểm tra hướng miệng bếp";
        summary = `Cung tương đối ôn hòa${btLabel ? ` (${btLabel})` : ""}. Đảm bảo bếp không đối diện cửa WC/bồn rửa và đặt lưng bếp dựa tường kín.`;
      }
    } else if (pinKey === "altar") {
      if (gua === 5) {
        tone = "warn"; badge = "Trung Cung cần tĩnh";
        summary = "Đặt bàn thờ giữa nhà dễ bị đi lại cắt ngang dòng khí tĩnh. Ưu tiên tựa tường vững nơi ít người qua lại.";
      } else if (isBadM) {
        tone = "bad"; badge = "Sơn Tinh suy";
        summary = `Sơn Tinh ${mStar} không thuận cho nơi thờ tự trang nghiêm. Giữ tối giản, tĩnh lặng, không đặt gần đồ điện ồn ào hoặc WC.${btLabel ? ` Bát Trạch: ${btLabel}.` : ""}`;
      } else if (isGoodM && !annBad) {
        tone = "good"; badge = "Tọa cát trang nghiêm";
        summary = `Sơn Tinh ${mStar} vượng/cát hỗ trợ nhân đinh và sự bình an gia đạo.${bt && bt[1] ? ` Rất hợp cả Bát Trạch (${bt[0]}).` : ""}`;
      } else if (annBad) {
        tone = "warn"; badge = "Lưu Niên đáo sát";
        summary = `Năm nay có sao Lưu Niên ${aStar} tại cung bàn thờ; tránh khoan đục, di chuyển lớn và giữ không gian thanh tịnh.`;
      } else {
        tone = "warn"; badge = "Bình hòa";
        summary = `Sơn ${mStar} · Hướng ${fStar}. Ưu tiên nguyên tắc Loan Đầu: tựa tường kín, không áp lưng vách WC, tránh xà ngang đè.${btLabel ? ` Bát Trạch: ${btLabel}.` : ""}`;
      }
    } else if (pinKey === "bed") {
      if (isBadM) {
        tone = "bad"; badge = "Bệnh phù / Sát tọa";
        summary = `Sơn Tinh ${mStar} bất lợi cho nghỉ ngơi lâu dài (đặc biệt khi là sao 2 hoặc 5). Nếu không đổi phòng được, kê đầu giường vững, tránh đèn rọi/gương và giữ thông thoáng.${btLabel ? ` Bát Trạch: ${btLabel}.` : ""}`;
      } else if (annBad) {
        tone = "warn"; badge = "Lưu Niên 2–5 ghé";
        summary = `Bàn gốc tạm ổn (Sơn ${mStar}) nhưng năm nay Lưu Niên ${aStar} ghé cung ngủ. Giữ yên, vệ sinh thoáng khí và tránh sửa lớn.`;
      } else if (isGoodM || (bt && bt[1] && /Sinh Khí|Thiên Y|Diên Niên/.test(bt[0]))) {
        tone = "good"; badge = "Dưỡng khí tốt";
        summary = `Sơn Tinh ${mStar} thuận lợi cho sức khỏe và giấc ngủ.${bt && bt[1] ? ` Hợp cung Bát Trạch (${bt[0]}).` : ""} Nhớ kê đầu giường tựa tường kín, lệch cửa WC.`;
      } else {
        tone = "warn"; badge = "Bình hòa";
        summary = `Sơn ${mStar} · Hướng ${fStar}. Ưu tiên yên tĩnh, ánh sáng dịu và lưu thông khí nhẹ.${btLabel ? ` Bát Trạch: ${btLabel}.` : ""}`;
      }
    } else if (pinKey === "wc") {
      if (gua === 5) {
        tone = "bad"; badge = "Uế khí Trung Cung";
        summary = "Nhà vệ sinh chiếm tâm nhà là lỗi Loan Đầu lớn: cần quạt hút ẩm chạy liên tục, giữ khô sạch và đóng kín cửa WC.";
      } else if (gua === 6) {
        tone = "warn"; badge = "Ô uế Thiên Môn";
        summary = "WC ở cung Tây Bắc (Càn) dễ ảnh hưởng người trụ cột. Giữ luôn khô ráo, khử mùi tốt, thêm cây chịu ẩm/ánh sáng ấm.";
      } else if (isGoodF) {
        tone = "warn"; badge = "Phạm cung tài Vận 9";
        summary = `Hướng Tinh ${fStar} đang vượng khí nhưng bị WC chiếm chỗ dễ hao tổn tài khí. Luôn đóng nắp bồn cầu, đóng cửa và giữ khô sạch.`;
      } else if (bt && !bt[1] && !isGoodF) {
        tone = "good"; badge = "Trấn hung hợp phép";
        summary = `WC đặt cung hung Bát Trạch (${bt[0]}) và không phạm sao tài vượng Vận 9 — đúng nguyên tắc “Tọa hung áp sát”.`;
      } else {
        tone = "warn"; badge = "Cần kiểm soát ẩm mùi";
        summary = `Cung ${dir} (Sơn ${mStar} · Hướng ${fStar}). Giữ thông gió cưỡng bức, cửa WC không nhìn thẳng giường/bếp/bàn thờ.`;
      }
    }

    return {
      key: pinKey,
      label: def.label,
      short: def.short,
      color: def.color,
      gua,
      dir,
      palaceShort: short,
      mtName,
      compassDeg,
      mStar,
      fStar,
      bStar,
      aStar,
      btLabel,
      tone,
      badge,
      summary
    };
  }

  function drawFloorPlanPolygon(ctx, w, h, polyPts, isPolyMode) {
    if (!Array.isArray(polyPts) || polyPts.length === 0) return;
    ctx.save();
    if (polyPts.length >= 2) {
      ctx.beginPath();
      ctx.moveTo(polyPts[0].x * w, polyPts[0].y * h);
      for (let i = 1; i < polyPts.length; i++) {
        ctx.lineTo(polyPts[i].x * w, polyPts[i].y * h);
      }
      if (polyPts.length >= 3) {
        ctx.closePath();
        ctx.fillStyle = "rgba(15, 106, 86, 0.10)";
        ctx.fill();
      }
      ctx.strokeStyle = isPolyMode ? "#0F6A56" : "rgba(15, 106, 86, 0.65)";
      ctx.lineWidth = isPolyMode ? 2.4 : 1.8;
      ctx.setLineDash([6, 4]);
      ctx.stroke();
      ctx.setLineDash([]);
    }
    if (isPolyMode || polyPts.length < 3) {
      for (let i = 0; i < polyPts.length; i++) {
        const px = polyPts[i].x * w;
        const py = polyPts[i].y * h;
        ctx.beginPath();
        ctx.arc(px, py, 9, 0, Math.PI * 2);
        ctx.fillStyle = "#0F6A56";
        ctx.fill();
        ctx.strokeStyle = "#FFFFFF";
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.fillStyle = "#FFFFFF";
        ctx.font = "700 9.5px -apple-system, BlinkMacSystemFont, sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(String(i + 1), px, py + 0.5);
      }
    }
    ctx.restore();
  }

  function drawFloorPlanPins(ctx, w, h, pins, center) {
    if (!pins || typeof pins !== "object") return;
    const cx = center.x * w;
    const cy = center.y * h;
    ctx.save();
    for (const key of FP_PIN_ORDER) {
      const p = pins[key];
      const def = FP_PIN_DEFS[key];
      if (!p || !def || !Number.isFinite(p.x) || !Number.isFinite(p.y)) continue;
      const px = p.x * w;
      const py = p.y * h;

      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(px, py);
      ctx.strokeStyle = def.color;
      ctx.globalAlpha = 0.45;
      ctx.lineWidth = 1.6;
      ctx.setLineDash([4, 3]);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.globalAlpha = 1;

      ctx.font = "700 10.5px -apple-system, BlinkMacSystemFont, sans-serif";
      const tw = ctx.measureText(def.short).width;
      const pw = Math.max(36, tw + 14);
      const ph = 20;
      ctx.fillStyle = def.color;
      ctx.beginPath();
      if (ctx.roundRect) ctx.roundRect(px - pw / 2, py - ph / 2, pw, ph, 10);
      else ctx.rect(px - pw / 2, py - ph / 2, pw, ph);
      ctx.fill();
      ctx.strokeStyle = "#FFFFFF";
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.fillStyle = "#FFFFFF";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(def.short, px, py + 0.5);
    }
    ctx.restore();
  }

  function getFloorPlanExportLines(pinEvals, missingInfo) {
    const lines = [];
    if (missingInfo && !missingInfo.isRegular) {
      lines.push("Khuyết góc: " + missingInfo.missing.slice(0, 3).map(m => `${m.dir} (${m.missingPct}%)`).join(" · "));
    } else if (missingInfo && missingInfo.isRegular) {
      lines.push(`Khung nhà vuông vắn (độ đặc ${missingInfo.fillPct}%)`);
    }
    if (Array.isArray(pinEvals) && pinEvals.length) {
      for (const ev of pinEvals) {
        const starTxt = `Sơn ${ev.mStar} · Hướng ${ev.fStar}${ev.aStar ? ` · LN ${ev.aStar}` : ""}`;
        lines.push(`${ev.label}: ${ev.dir}${ev.mtName && ev.mtName !== "Trung Cung" ? ` (${ev.mtName})` : ""} · ${starTxt} — ${ev.badge}`);
      }
    }
    return lines;
  }

  function drawFloorPlanExportFooter(ctx, outW, yStart, pinEvals, missingInfo) {
    const lines = getFloorPlanExportLines(pinEvals, missingInfo);
    if (!lines.length) return 0;
    const pad = 28;
    const lineH = 22;
    ctx.save();
    ctx.fillStyle = "rgba(15, 106, 86, 0.06)";
    ctx.fillRect(pad, yStart, outW - pad * 2, lines.length * lineH + 18);
    ctx.fillStyle = "#0F6A56";
    ctx.font = "700 12.5px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.textAlign = "left";
    ctx.textBaseline = "top";
    lines.forEach((ln, idx) => {
      ctx.fillStyle = idx === 0 && missingInfo && !missingInfo.isRegular ? "#B45309" : "#2D2926";
      ctx.font = "600 12.5px -apple-system, BlinkMacSystemFont, sans-serif";
      ctx.fillText("• " + ln, pad + 12, yStart + 10 + idx * lineH);
    });
    ctx.restore();
    return lines.length * lineH + 26;
  }

  function renderFloorPlanProControlsHTML(st, activeHomeName) {
    const mode = st.fpToolMode || "center";
    const poly = Array.isArray(st.fpPoly) ? st.fpPoly : [];
    const pins = (st.fpPins && typeof st.fpPins === "object") ? st.fpPins : {};
    const activePin = st.fpActivePinType || "door";
    const pinCount = FP_PIN_ORDER.filter(k => pins[k]).length;

    let subBar = "";
    if (mode === "center") {
      subBar = `<div class="kd-tp-hint">Chạm &amp; kéo <strong>tâm tròn đỏ (Thái Cực)</strong> trên sơ đồ để đặt đúng tâm nhà.</div>`;
    } else if (mode === "poly") {
      subBar = `
        <div class="kd-tp-subbar">
          <div class="kd-tp-hint">Chạm lần lượt <strong>4–8 góc tường ngoài</strong> (${poly.length}/12 đỉnh)${poly.length < 3 ? " — cần ít nhất 3 đỉnh." : "."}</div>
          <div class="kd-tp-btn-row">
            <button type="button" id="fp-poly-calc-btn" class="kd-tp-btn kd-tp-btn-primary" ${poly.length < 3 ? "disabled" : ""}>Tính tâm &amp; Khuyết góc</button>
            <button type="button" id="fp-poly-undo-btn" class="kd-tp-btn" ${poly.length === 0 ? "disabled" : ""}>Hoàn tác</button>
            <button type="button" id="fp-poly-clear-btn" class="kd-tp-btn kd-tp-btn-danger" ${poly.length === 0 ? "disabled" : ""}>Xóa khung</button>
          </div>
        </div>
      `;
    } else {
      subBar = `
        <div class="kd-tp-subbar">
          <div class="kd-tp-pin-row">
            ${FP_PIN_ORDER.map(k => {
              const d = FP_PIN_DEFS[k];
              const isAct = activePin === k;
              const placed = !!pins[k];
              return `<button type="button" class="kd-tp-pin-pill fp-pin-type-btn ${isAct ? "active" : ""}" data-pin="${k}" style="--pin-col:${d.color};">
                <span class="kd-tp-pin-dot" style="background:${d.color};"></span>
                <span>${d.short}${placed ? " ✓" : ""}</span>
              </button>`;
            }).join("")}
          </div>
          <div class="kd-tp-btn-row">
            <span class="kd-tp-hint" style="flex:1;">Chạm/kéo trên bản vẽ để đặt <strong>${FP_PIN_DEFS[activePin].label}</strong>.</span>
            ${pins[activePin] ? `<button type="button" id="fp-pin-del-one-btn" class="kd-tp-btn">Gỡ ghim này</button>` : ""}
            ${pinCount > 0 ? `<button type="button" id="fp-pin-clear-all-btn" class="kd-tp-btn kd-tp-btn-danger">Xóa hết (${pinCount})</button>` : ""}
          </div>
        </div>
      `;
    }

    return `
      <div class="kd-tp-fp-controls">
        <div class="kd-tp-storage-row">
          <span class="kd-tp-storage-badge">
            <i data-lucide="home" class="w-3.5 h-3.5"></i>
            <span>${activeHomeName ? `Lưu theo hồ sơ: <strong>${esc(activeHomeName)}</strong>` : "Lưu offline: <strong>Mặt bằng chung</strong>"}</span>
          </span>
          <button type="button" id="fp-reset-center-btn" class="kd-tp-link-btn">Về giữa</button>
        </div>
        <div class="ios-segmented grid-cols-3" role="tablist" aria-label="Chế độ thao tác mặt bằng">
          <button type="button" class="ios-seg-btn fp-tool-mode-btn ${mode === "center" ? "active" : ""}" data-fmode="center">Tâm nhà</button>
          <button type="button" class="ios-seg-btn fp-tool-mode-btn ${mode === "poly" ? "active" : ""}" data-fmode="poly">Khung${poly.length ? ` (${poly.length})` : ""}</button>
          <button type="button" class="ios-seg-btn fp-tool-mode-btn ${mode === "pin" ? "active" : ""}" data-fmode="pin">Ghim${pinCount ? ` (${pinCount})` : ""}</button>
        </div>
        ${subBar}
      </div>
    `;
  }

  function renderFloorPlanProAnalysisHTML(st, chart, qm, getMountainByDegFn) {
    const poly = Array.isArray(st.fpPoly) ? st.fpPoly : [];
    const pins = (st.fpPins && typeof st.fpPins === "object") ? st.fpPins : {};
    const center = { x: st.fpCenterX ?? 0.5, y: st.fpCenterY ?? 0.5 };
    const missingInfo = poly.length >= 3 ? analyzeMissingCorners(poly, center, st.fpNorthOffset, 4 / 3) : null;
    const pinEvals = FP_PIN_ORDER
      .map(k => pins[k] ? evaluateFloorPlanPin(k, pins[k], center, st.fpNorthOffset, st.fpScale, chart, qm, getMountainByDegFn, 4 / 3) : null)
      .filter(Boolean);

    if (!missingInfo && !pinEvals.length) {
      return `
        <div id="fp-pro-analysis-card" class="ios-card p-3.5 kd-tp-analysis-empty">
          Chọn <strong>Khung nhà</strong> để tự tính Tâm Thái Cực / khuyết góc (nhà chữ L, thóp hậu), hoặc chọn <strong>Ghim phòng</strong> để chấm ngay Cửa, Bếp, Bàn thờ, Giường và WC theo Tinh Bàn.
        </div>
      `;
    }

    const polyBlock = missingInfo ? `
      <div class="kd-tp-block">
        <div class="kd-tp-block-head">
          <span class="kd-tp-block-title">Hình khối &amp; Khuyết góc (${poly.length} đỉnh · độ đặc ${missingInfo.fillPct}%)</span>
          <span class="kd-tp-badge ${missingInfo.isRegular ? "good" : "warn"}">${missingInfo.isRegular ? "Vuông vắn" : `${missingInfo.missing.length} cung khuyết`}</span>
        </div>
        ${missingInfo.isRegular
          ? `<div class="kd-tp-note">Khung nhà cân đối quanh tâm Thái Cực (${Math.round(center.x * 100)}%, ${Math.round(center.y * 100)}%), chưa phát hiện cung nào khuyết ≥ 30%.</div>`
          : `<div class="kd-tp-missing-list">
              ${missingInfo.missing.map(m => `
                <div class="kd-tp-missing-item">
                  <div class="kd-tp-missing-top">
                    <strong>Khuyết ${m.dir} (${m.short}) — ${m.missingPct}%</strong>
                    <span class="kd-tp-badge ${m.severity === "high" ? "bad" : "warn"}">${m.severity === "high" ? "Khuyết nặng" : "Khuyết vừa"}</span>
                  </div>
                  <div class="kd-tp-note">${m.member}. <em>Gợi ý:</em> ${m.remedy}</div>
                </div>
              `).join("")}
            </div>`
        }
      </div>
    ` : "";

    const pinBlock = pinEvals.length ? `
      <div class="kd-tp-block">
        <div class="kd-tp-block-head">
          <span class="kd-tp-block-title">Đánh giá ${pinEvals.length}/5 vị trí đã ghim</span>
          <span class="kd-tp-meta">Tọa ${chart.sitting.name} Hướng ${chart.facing.name} · Vận ${chart.period}</span>
        </div>
        <div class="kd-tp-pin-cards">
          ${pinEvals.map(ev => `
            <div class="kd-tp-pin-card" style="--pin-col:${ev.color};">
              <div class="kd-tp-pin-card-head">
                <span class="kd-tp-pin-title"><span class="kd-tp-pin-dot" style="background:${ev.color};"></span>${ev.label} · ${ev.dir}${ev.mtName && ev.mtName !== "Trung Cung" ? ` (${ev.mtName})` : ""}</span>
                <span class="kd-tp-badge ${ev.tone}">${ev.badge}</span>
              </div>
              <div class="kd-tp-pin-stars">Sơn <strong>${ev.mStar}</strong> · Hướng <strong>${ev.fStar}</strong> · Vận <strong>${ev.bStar}</strong>${ev.aStar ? ` · LN <strong>${ev.aStar}</strong>` : ""}${ev.btLabel ? ` · ${ev.btLabel}` : ""}</div>
              <div class="kd-tp-note">${ev.summary}</div>
            </div>
          `).join("")}
        </div>
      </div>
    ` : "";

    return `<div id="fp-pro-analysis-card" class="ios-card p-4 space-y-3">${polyBlock}${pinBlock}</div>`;
  }

  function bindFloorPlanProEvents(handlers) {
    if (typeof document === "undefined") return;
    document.querySelectorAll(".fp-tool-mode-btn").forEach(btn => {
      btn.addEventListener("click", () => handlers.onMode && handlers.onMode(btn.dataset.fmode));
    });
    document.querySelectorAll(".fp-pin-type-btn").forEach(btn => {
      btn.addEventListener("click", () => handlers.onPinType && handlers.onPinType(btn.dataset.pin));
    });
    const calcBtn = document.getElementById("fp-poly-calc-btn");
    if (calcBtn) calcBtn.addEventListener("click", () => handlers.onPolyCalc && handlers.onPolyCalc());
    const undoBtn = document.getElementById("fp-poly-undo-btn");
    if (undoBtn) undoBtn.addEventListener("click", () => handlers.onPolyUndo && handlers.onPolyUndo());
    const clearBtn = document.getElementById("fp-poly-clear-btn");
    if (clearBtn) clearBtn.addEventListener("click", () => handlers.onPolyClear && handlers.onPolyClear());
    const delOne = document.getElementById("fp-pin-del-one-btn");
    if (delOne) delOne.addEventListener("click", () => handlers.onPinDeleteOne && handlers.onPinDeleteOne());
    const clearAll = document.getElementById("fp-pin-clear-all-btn");
    if (clearAll) clearAll.addEventListener("click", () => handlers.onPinClearAll && handlers.onPinClearAll());
  }

  // =========================================================================
  // 2. TRẠCH NHẬT PRO ENGINE (12 Canh Giờ, Cross-Month Finder, .ics Export)
  // =========================================================================
  const TN_HOUR_RANGES = [
    "23:00–01:00", "01:00–03:00", "03:00–05:00", "05:00–07:00",
    "07:00–09:00", "09:00–11:00", "11:00–13:00", "13:00–15:00",
    "15:00–17:00", "17:00–19:00", "19:00–21:00", "21:00–23:00"
  ];
  const TN_12_STARS = [
    "Thanh Long", "Minh Đường", "Thiên Hình", "Chu Tước",
    "Kim Quỹ", "Bảo Quang", "Bạch Hổ", "Ngọc Đường",
    "Thiên Lao", "Huyền Vũ", "Tư Mệnh", "Câu Trần"
  ];
  const TN_HOANG_DAO_SET = new Set([0, 1, 4, 5, 7, 10]);

  function evalTrachNhatHours(dayInfo, sitMt, ownerYear, tnStems, tnBranches, mtToBranch) {
    if (!dayInfo || !Array.isArray(tnStems) || !Array.isArray(tnBranches)) return [];
    let dayStem = Number.isInteger(dayInfo.stemIdx) ? dayInfo.stemIdx : -1;
    let dayBranch = Number.isInteger(dayInfo.branchIdx) ? dayInfo.branchIdx : -1;
    if ((dayStem < 0 || dayBranch < 0) && dayInfo.canChi) {
      const parts = String(dayInfo.canChi).trim().split(/\s+/);
      dayStem = tnStems.indexOf(parts[0]);
      dayBranch = tnBranches.indexOf(parts[1]);
    }
    if (dayStem < 0) dayStem = 0;
    if (dayBranch < 0) dayBranch = 0;

    const startStem = (dayStem % 5) * 2; // Ngũ Thử Độn
    const tlStart = ((dayBranch % 6) * 2 + 8) % 12; // Thanh Long khởi cung
    const sitBranch = (mtToBranch && mtToBranch[sitMt] !== undefined) ? mtToBranch[sitMt] : 0;
    const ownerBranch = ((Number(ownerYear) - 4) % 12 + 12) % 12;

    const out = [];
    for (let idx = 0; idx < 12; idx++) {
      const stemIdx = (startStem + idx) % 10;
      const starIdx = (idx - tlStart + 12) % 12;
      const isHoangDao = TN_HOANG_DAO_SET.has(starIdx);
      const xungToa = ((idx + 6) % 12) === sitBranch;
      const xungDay = ((idx + 6) % 12) === dayBranch;
      const xungOwner = ((idx + 6) % 12) === ownerBranch;

      let status = "neutral";
      let reason = "Hắc Đạo";
      if (xungToa) { status = "bad"; reason = "Xung Tọa Sơn — Chí kỵ"; }
      else if (xungDay) { status = "bad"; reason = "Nhật Phá (xung ngày)"; }
      else if (isHoangDao && !xungOwner) { status = "best"; reason = "Hoàng Đạo · Sạch kỵ"; }
      else if (isHoangDao && xungOwner) { status = "warn"; reason = "Hoàng Đạo · Xung tuổi"; }
      else if (!isHoangDao && xungOwner) { status = "bad"; reason = "Hắc Đạo + xung tuổi"; }

      out.push({
        idx,
        branch: tnBranches[idx],
        stem: tnStems[stemIdx],
        canChi: `${tnStems[stemIdx]} ${tnBranches[idx]}`,
        range: TN_HOUR_RANGES[idx],
        startHour: idx === 0 ? 23 : idx * 2 - 1,
        starName: TN_12_STARS[starIdx],
        isHoangDao,
        xungToa,
        xungDay,
        xungOwner,
        isDaytime: idx >= 3 && idx <= 9,
        status,
        reason
      });
    }
    return out;
  }

  function findNextGoodDays(startY, startM, startD, sitMt, ownerYear, purpose, evalDayFn, limit) {
    const cap = Math.max(1, Number(limit) || 5);
    const good = [];
    const ok = [];
    if (typeof evalDayFn !== "function") return { good, ok, searchedDays: 0 };
    const dt = new Date(Date.UTC(startY, startM - 1, startD));
    let searchedDays = 0;
    for (let i = 0; i < 400; i++) {
      const y = dt.getUTCFullYear();
      const m = dt.getUTCMonth() + 1;
      const d = dt.getUTCDate();
      if (y > 2043) break;
      searchedDays++;
      const res = evalDayFn(y, m, d, sitMt, ownerYear, purpose);
      if (res && res.rating === "good" && good.length < cap) good.push(res);
      else if (res && res.rating === "ok" && ok.length < cap) ok.push(res);
      if (good.length >= cap) break;
      dt.setUTCDate(dt.getUTCDate() + 1);
    }
    return { good, ok, searchedDays };
  }

  function pad2(n) { return String(n).padStart(2, "0"); }

  function formatICSUTC(ms) {
    const d = new Date(ms);
    return `${d.getUTCFullYear()}${pad2(d.getUTCMonth() + 1)}${pad2(d.getUTCDate())}T${pad2(d.getUTCHours())}${pad2(d.getUTCMinutes())}${pad2(d.getUTCSeconds())}Z`;
  }

  function escICS(str) {
    return String(str == null ? "" : str)
      .replace(/\\/g, "\\\\")
      .replace(/;/g, "\\;")
      .replace(/,/g, "\\,")
      .replace(/\r?\n/g, "\\n");
  }

  function buildTrachNhatICS(dayInfo, hourObj, lunarTxt, purposeLabel, sitMt, ownerYear) {
    const hStart = hourObj ? hourObj.startHour : 9;
    const startMs = Date.UTC(dayInfo.y, dayInfo.m - 1, dayInfo.d, hStart - 7, 0, 0);
    const endMs = startMs + 2 * 3600 * 1000;
    const dtStamp = formatICSUTC(Date.now());
    const dateSlug = `${dayInfo.y}${pad2(dayInfo.m)}${pad2(dayInfo.d)}-${pad2(hStart)}`;
    const hourLine = hourObj
      ? `Giờ ${hourObj.canChi} (${hourObj.range} · ${hourObj.starName} · ${hourObj.reason})`
      : "Khung giờ đề xuất: 09:00–11:00 (cân nhắc chọn giờ Hoàng Đạo trong app)";
    const desc = [
      `Mục đích: ${purposeLabel}`,
      `Tọa Sơn: ${sitMt} · Gia chủ sinh năm ${ownerYear}`,
      `Ngày: ${dayInfo.canChi} · Trực ${dayInfo.truc ? dayInfo.truc.name : ""}`,
      lunarTxt ? `Âm lịch (UTC+7): ${lunarTxt}` : "",
      hourLine,
      "Nguồn tính: Kham Dư v32.0 (100% Offline, chuẩn Tiết Khí)"
    ].filter(Boolean).join("\n");

    return [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Kham Du//Trach Nhat Offline//VI",
      "CALSCALE:GREGORIAN",
      "METHOD:PUBLISH",
      "BEGIN:VEVENT",
      `UID:khamdu-tn-${dateSlug}@offline`,
      `DTSTAMP:${dtStamp}`,
      `DTSTART:${formatICSUTC(startMs)}`,
      `DTEND:${formatICSUTC(endMs)}`,
      `SUMMARY:${escICS(`${purposeLabel} — Ngày ${dayInfo.canChi}${hourObj ? ` (giờ ${hourObj.branch})` : ""}`)}`,
      `DESCRIPTION:${escICS(desc)}`,
      "BEGIN:VALARM",
      "TRIGGER:-P1D",
      "ACTION:DISPLAY",
      `DESCRIPTION:${escICS(`Nhắc trước 1 ngày: ${purposeLabel} (Tọa ${sitMt})`)}`,
      "END:VALARM",
      "END:VEVENT",
      "END:VCALENDAR",
      ""
    ].join("\r\n");
  }

  function downloadTrachNhatICS(dayInfo, hourObj, lunarTxt, purposeLabel, sitMt, ownerYear) {
    if (typeof document === "undefined" || typeof Blob === "undefined") return false;
    const ics = buildTrachNhatICS(dayInfo, hourObj, lunarTxt, purposeLabel, sitMt, ownerYear);
    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `kham-du-${dayInfo.y}-${pad2(dayInfo.m)}-${pad2(dayInfo.d)}.ics`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1200);
    return true;
  }

  function renderTrachNhatFinderHTML(nextDaysResult, purposeLabel, selInfo) {
    const hasResults = nextDaysResult && (nextDaysResult.good.length || nextDaysResult.ok.length);
    const list = nextDaysResult && nextDaysResult.good.length ? nextDaysResult.good : (nextDaysResult ? nextDaysResult.ok : []);
    const lbl = nextDaysResult && nextDaysResult.good.length
      ? `${nextDaysResult.good.length} ngày Cát gần nhất (trong ${nextDaysResult.searchedDays} ngày tới):`
      : (list.length ? `Chưa có ngày Cát trong ${nextDaysResult.searchedDays} ngày tới — ${list.length} ngày Dùng được:` : "");

    return `
      <div class="kd-tp-finder-wrap">
        <button type="button" id="tn-find-next-btn" class="kd-tp-btn kd-tp-btn-soft">
          <i data-lucide="calendar-clock" class="w-4 h-4"></i>
          <span>Tìm ngày Cát gần nhất xuyên tháng</span>
        </button>
        ${hasResults ? `
          <div class="kd-tp-finder-results">
            <div class="kd-tp-note" style="font-weight:600;">${lbl}</div>
            <div class="kd-tp-chip-wrap">
              ${list.map(g => {
                const isCur = selInfo && selInfo.y === g.y && selInfo.m === g.m && selInfo.d === g.d;
                return `<button type="button" class="tn-jump-date-btn kd-tp-date-chip ${isCur ? "active" : ""}" data-y="${g.y}" data-m="${g.m}" data-d="${g.d}">
                  ${pad2(g.d)}/${pad2(g.m)}/${g.y} · ${g.canChi} (${g.truc.name})
                </button>`;
              }).join("")}
            </div>
          </div>
        ` : (nextDaysResult ? `<div class="kd-tp-note">Không tìm thấy ngày Cát/Dùng được cho ${esc(purposeLabel)} trong ${nextDaysResult.searchedDays} ngày tiếp theo (kiểm tra năm phạm tọa).</div>` : "")}
      </div>
    `;
  }

  function renderTrachNhatHoursAndICSHTML(dayInfo, hours, selectedHourIdx) {
    if (!dayInfo || !Array.isArray(hours) || !hours.length) return "";
    let chosenIdx = Number(selectedHourIdx);
    if (!Number.isInteger(chosenIdx) || chosenIdx < 0 || chosenIdx > 11) {
      const bestDay = hours.find(h => h.status === "best" && h.isDaytime);
      const bestAny = hours.find(h => h.status === "best");
      chosenIdx = bestDay ? bestDay.idx : (bestAny ? bestAny.idx : 5);
    }
    const chosen = hours[chosenIdx];
    const bestCount = hours.filter(h => h.status === "best").length;

    return `
      <div class="ios-card p-4 space-y-3" id="tn-hours-card">
        <div class="flex items-start justify-between gap-2 flex-wrap">
          <div>
            <div class="text-[11.5px] font-bold uppercase tracking-wider" style="color: var(--accent);">12 Canh Giờ · Ngũ Thử Độn &amp; Hoàng Đạo</div>
            <h3 class="text-[16px] font-bold mt-0.5">Chọn giờ tốt ngày ${dayInfo.canChi}</h3>
          </div>
          <span class="kd-tp-badge good">${bestCount} giờ đẹp</span>
        </div>
        <div class="kd-tp-hour-grid">
          ${hours.map(h => {
            const isSel = h.idx === chosenIdx;
            return `
              <button type="button" class="tn-hour-pick kd-tp-hour-card st-${h.status} ${isSel ? "active" : ""}" data-hidx="${h.idx}">
                <div class="kd-tp-hour-top">
                  <strong>${h.branch}</strong>
                  <span>${h.isHoangDao ? "HĐ" : "Hắc"}</span>
                </div>
                <div class="kd-tp-hour-range">${h.range}</div>
                <div class="kd-tp-hour-star">${h.canChi} · ${h.starName}</div>
              </button>
            `;
          }).join("")}
        </div>
        <div class="kd-tp-hour-summary">
          <div>
            <strong>Giờ đang chọn: ${chosen.canChi} (${chosen.range})</strong> · ${chosen.starName}
            <div class="kd-tp-note">${chosen.reason}${chosen.isDaytime ? " · Thuận tiện ban ngày." : " · Khung giờ sáng sớm/đêm muộn."}</div>
          </div>
          <button type="button" id="tn-export-ics-btn" class="kd-tp-btn kd-tp-btn-primary">
            <i data-lucide="calendar-clock" class="w-4 h-4"></i>
            <span>Thêm vào Lịch (.ics)</span>
          </button>
        </div>
      </div>
    `;
  }

  // =========================================================================
  // 3. HUYỀN KHÔNG VẬN 9 PRO (Period Shift Compare & 12-Month Heatmap)
  // =========================================================================
  function comparePeriodShift(oldPeriod, deg, chartMode, calcChartFn, describeNowFn) {
    const oldP = (oldPeriod >= 1 && oldPeriod <= 8) ? Math.round(oldPeriod) : 8;
    const oldChart = calcChartFn(oldP, deg, 0, chartMode, 0);
    const newChart = calcChartFn(9, deg, 0, chartMode, 0);

    const scoreChart = (c) => {
      let s = 0;
      if (c.pattern === "Vượng Sơn Vượng Hướng") s += 3;
      else if (c.pattern === "Song Tinh Hội Hướng") s += 2;
      else if (c.pattern === "Song Tinh Hội Tọa") s += 1;
      else if (c.pattern === "Thượng Sơn Hạ Thủy") s -= 2;
      if (c.now && c.now.wealth && c.now.wealth.atFacing) s += 2;
      if (c.now && c.now.wealth && c.now.wealth.jailed) s -= 2;
      if (c.now && c.now.health && c.now.health.jailed) s -= 2;
      if (c.phucNgam && (c.phucNgam.sit || c.phucNgam.fac)) s -= 1;
      return s;
    };

    const sOld = scoreChart(oldChart);
    const sNew = scoreChart(newChart);
    let tone = "neutral";
    let headline = `Cân bằng giữa Vận ${oldP} và Vận 9`;
    let detail = `Hai tinh bàn có mức tương đương về cách cục. Giữ nguyên bàn Vận ${oldP} nếu nhà đang yên ổn và cửa chính đón được cung sao 9 hoặc 1; chỉ đổi vận khi có kế hoạch đại tu thực sự (thay mái/mở lại toàn bộ khí khẩu).`;

    if (sNew >= sOld + 2) {
      tone = "good";
      headline = `Vận 9 sáng hơn bàn Vận ${oldP}`;
      detail = `Đổi sang Vận 9 giúp cải thiện cách cục (${oldChart.pattern} → ${newChart.pattern}) và đưa sao vượng 9 về vị trí thuận lợi hơn. Nếu sắp đại tu lớn, có thể cân nhắc lập trình Hoán Thiên Tâm đúng kỹ thuật.`;
    } else if (sOld >= sNew + 2) {
      tone = "warn";
      headline = `Nên cân nhắc GIỮ nguyên bàn Vận ${oldP}`;
      detail = `Trên lý thuyết bàn Vận 9 (${newChart.pattern}) bất lợi hơn bàn Vận ${oldP} (${oldChart.pattern}) về cách cục hoặc Nhập Tù. Nên giữ nguyên kết cấu cũ, tận dụng cung sao 9/1 sẵn có trên bàn Vận ${oldP}.`;
    }

    const descFn = typeof describeNowFn === "function"
      ? describeNowFn
      : (w, lbl) => (w ? `${lbl} ${w.star} tại ${w.name}` : "—");

    return {
      oldP,
      oldChart,
      newChart,
      scoreOld: sOld,
      scoreNew: sNew,
      tone,
      headline,
      detail,
      oldWealth: descFn(oldChart.now && oldChart.now.wealth, "Hướng Tinh"),
      oldHealth: descFn(oldChart.now && oldChart.now.health, "Sơn Tinh"),
      newWealth: descFn(newChart.now && newChart.now.wealth, "Hướng Tinh"),
      newHealth: descFn(newChart.now && newChart.now.health, "Sơn Tinh")
    };
  }

  function renderMiniLoShuHTML(chart, title, loshuPalaces) {
    return `
      <div class="kd-tp-mini-wrap">
        <div class="kd-tp-mini-head">
          <strong>${title}</strong>
          <span class="kd-tp-meta">${chart.pattern}</span>
        </div>
        <div class="kd-tp-mini-grid">
          ${loshuPalaces.map(p => {
            const g = p.gua;
            const m = chart.mountainMap[g];
            const f = chart.facingMap[g];
            const b = chart.baseMap[g];
            const hot = f === 9 || f === 1;
            const bad = f === 5 || m === 5;
            return `<div class="kd-tp-mini-cell ${hot ? "is-hot" : (bad ? "is-bad" : "")}">
              <div class="kd-tp-mini-pair"><span>${m}</span><span>${f}</span></div>
              <div class="kd-tp-mini-base">${b}</div>
            </div>`;
          }).join("")}
        </div>
      </div>
    `;
  }

  function renderPeriodShiftCompareHTML(st, calcChartFn, loshuPalaces, describeNowFn) {
    if (!st.fsShowShiftCompare) return "";
    const oldP = st.fsPeriod < 9 ? st.fsPeriod : (st.fsCompareOldPeriod || 8);
    const cmp = comparePeriodShift(oldP, st.fsDeg, st.fsMode, calcChartFn, describeNowFn);

    return `
      <div class="ios-card p-4 space-y-3" id="van9-shift-panel">
        <div class="flex items-center justify-between gap-2 flex-wrap">
          <div>
            <div class="text-[11.5px] font-bold uppercase tracking-wider" style="color: var(--accent);">So sánh Đổi Vận (2024–2043)</div>
            <h3 class="text-[16px] font-bold">Vận ${cmp.oldP} gốc ↔ Vận 9 (nếu đại tu)</h3>
          </div>
          ${st.fsPeriod < 9
            ? `<span class="kd-tp-badge neutral">Bàn gốc Vận ${cmp.oldP} → Vận 9</span>`
            : `<select id="van9-old-period-select" class="kd-tp-select" aria-label="Chọn Vận cũ để so sánh">
                ${[8, 7, 6, 5, 4].map(p => `<option value="${p}" ${cmp.oldP === p ? "selected" : ""}>So với Vận ${p}</option>`).join("")}
              </select>`
          }
        </div>

        <div class="kd-tp-shift-grid">
          ${renderMiniLoShuHTML(cmp.oldChart, `Vận ${cmp.oldP}`, loshuPalaces)}
          ${renderMiniLoShuHTML(cmp.newChart, `Vận 9`, loshuPalaces)}
        </div>

        <div class="kd-tp-shift-summary">
          <div class="kd-tp-shift-row"><span><strong>Tài khí (V9):</strong></span><span>V${cmp.oldP}: ${cmp.oldWealth}</span><span>→ V9: ${cmp.newWealth}</span></div>
          <div class="kd-tp-shift-row"><span><strong>Đinh khí (V9):</strong></span><span>V${cmp.oldP}: ${cmp.oldHealth}</span><span>→ V9: ${cmp.newHealth}</span></div>
        </div>

        <div class="kd-tp-verdict tone-${cmp.tone}">
          <strong>${cmp.headline}</strong>
          <div class="kd-tp-note">${cmp.detail}</div>
        </div>
      </div>
    `;
  }

  function renderMonthlyHeatmapHTML(st, chart, selPalace, getMonthlyCenterStarFn, flyLoShuFn, starInfo, solarMonthLabels) {
    if (!selPalace) return "";
    const yr = Number(st.fsAnnualYear) || 0;
    if (!yr) {
      return `
        <div class="kd-tp-heat-empty">
          <span>Bật Lưu Niên để xem bản đồ nhiệt 12 tháng cho cung <strong>${selPalace.pos}</strong>.</span>
          <button type="button" id="van9-enable-annual-btn" class="kd-tp-btn kd-tp-btn-soft">Bật Lưu Niên 2026</button>
        </div>
      `;
    }
    const annStar = chart && chart.annualMap ? chart.annualMap[selPalace.gua] : null;
    const annBad = annStar === 5 || annStar === 2;
    const shortLabels = ["Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi", "Thân", "Dậu", "Tuất", "Hợi", "Tý", "Sửu"];

    return `
      <div class="kd-tp-heat-box">
        <div class="kd-tp-block-head">
          <span class="kd-tp-block-title">Bản đồ nhiệt 12 tháng · Cung ${selPalace.pos} (${yr})</span>
          <span class="kd-tp-badge ${annBad ? "bad" : "neutral"}">LN sao ${annStar || "—"}</span>
        </div>
        <div class="kd-tp-heatmap">
          ${Array.from({ length: 12 }, (_, idx) => {
            const m = idx + 1;
            const cStar = getMonthlyCenterStarFn(yr, m);
            const mMap = flyLoShuFn(cStar, true);
            const star = mMap[selPalace.gua];
            const info = starInfo && starInfo[star];
            let cls = "is-mid";
            if (star === 5 || star === 2) cls = "is-bad";
            else if (star === 9 || star === 1 || star === 4) cls = annBad ? "is-warn" : "is-good";
            else if (star === 3 || star === 7) cls = "is-warn";
            const isSel = Number(st.fsMonth) === m;
            return `<button type="button" class="van9-heat-month-btn kd-tp-heat-cell ${cls} ${isSel ? "active" : ""}" data-m="${m}" title="${solarMonthLabels ? solarMonthLabels[m] : `Tháng ${m}`} · Sao ${star}${info ? " " + info.name : ""}">
              <span class="kd-tp-hm-lbl">Th.${m} · ${shortLabels[idx]}</span>
              <strong class="kd-tp-hm-star">${star}</strong>
            </button>`;
          }).join("")}
        </div>
        <div class="kd-tp-note">${annBad ? `Lưu ý: năm ${yr} có sao Lưu Niên ${annStar} đóng tại cung này — giữ yên quanh năm dù gặp tháng sao tốt (tô vàng).` : `Chạm 1 tháng để phủ trực tiếp lên Tinh Bàn phía trên. Xanh = Cát (9, 1, 4) · Vàng = Lưu ý (3, 7) · Đỏ = Sát (2, 5).`}</div>
      </div>
    `;
  }

  // =========================================================================
  // 4. THƯỚC LỖ BAN PRO (2D/3D, Interactive Horizontal Tape & Saved List)
  // =========================================================================
  function findNearestGoodLoBan(mm, evalLoBanFn, rulers, primaryIdx) {
    const base = clamp(Math.round(Number(mm) || 810), 10, 5000);
    const pIdx = Number.isInteger(primaryIdx) && rulers[primaryIdx] ? primaryIdx : 0;
    const all3 = [];
    const dual = [];
    const pushIf = (cand) => {
      if (cand < 10 || cand > 5000 || cand === base) return;
      const g0 = evalLoBanFn(cand, rulers[0]).cung.good;
      const g1 = evalLoBanFn(cand, rulers[1]).cung.good;
      const g2 = evalLoBanFn(cand, rulers[2]).cung.good;
      if (g0 && g1 && g2 && all3.length < 3 && !all3.includes(cand)) all3.push(cand);
      else if (g0 && g1 && dual.length < 3 && !dual.includes(cand)) dual.push(cand);
      else if (pIdx === 2 && g2 && g1 && dual.length < 3 && !dual.includes(cand)) dual.push(cand);
    };
    for (let d = 5; d <= 80; d += 5) {
      pushIf(base - d);
      pushIf(base + d);
    }
    if (!all3.length && !dual.length) {
      for (let d = 1; d <= 60; d++) {
        pushIf(base - d);
        pushIf(base + d);
        if (all3.length >= 2 || dual.length >= 3) break;
      }
    }
    return { best: all3.length ? all3 : dual, isAll3: all3.length > 0 };
  }

  function renderLoBanTapeSVG(activeMm, rulers, evalLoBanFn) {
    const W = 560;
    const H = 104;
    const spanMm = 200; // ±100mm around activeMm
    const pxPerMm = W / spanMm;
    const centerMm = clamp(Math.round(Number(activeMm) || 810), 10, 5000);
    const startMm = Math.max(0, centerMm - spanMm / 2);
    const endMm = centerMm + spanMm / 2;
    const toX = (mm) => ((mm - (centerMm - spanMm / 2)) * pxPerMm).toFixed(1);

    const bands = [
      { ruler: rulers[0], y: 22, h: 22, tag: "52.2" },
      { ruler: rulers[1], y: 48, h: 22, tag: "42.9" },
      { ruler: rulers[2], y: 74, h: 22, tag: "38.8" }
    ];

    const bandSvg = bands.map(b => {
      const segSize = b.ruler.cycle / b.ruler.cungs.length;
      const rects = [];
      let cur = Math.max(1, Math.floor(startMm / segSize) * segSize);
      while (cur < endMm + segSize) {
        const next = cur + segSize;
        const vis0 = Math.max(cur, centerMm - spanMm / 2);
        const vis1 = Math.min(next, endMm);
        if (vis1 > vis0 && vis0 >= 0) {
          const ev = evalLoBanFn(Math.max(1, Math.round((cur + next) / 2)), b.ruler);
          const good = ev.cung.good;
          const x0 = Number(toX(vis0));
          const x1 = Number(toX(vis1));
          const rw = x1 - x0;
          rects.push(`<rect x="${x0.toFixed(1)}" y="${b.y}" width="${rw.toFixed(1)}" height="${b.h}" fill="${good ? "#C93B2B" : "#3A3A3C"}" stroke="#FFFFFF" stroke-width="0.7" />`);
          if (rw >= 44) {
            rects.push(`<text x="${(x0 + rw / 2).toFixed(1)}" y="${b.y + b.h / 2 + 3.5}" text-anchor="middle" font-size="9.5" font-weight="700" fill="#FFFFFF">${ev.cung.name}</text>`);
          }
        }
        cur = next;
      }
      return rects.join("") + `<rect x="0" y="${b.y}" width="34" height="${b.h}" fill="rgba(17,24,39,0.78)" /><text x="17" y="${b.y + b.h / 2 + 3.5}" text-anchor="middle" font-size="9" font-weight="700" fill="#FFFFFF">${b.tag}</text>`;
    }).join("");

    const ticks = [];
    const firstTick = Math.ceil(Math.max(0, centerMm - spanMm / 2) / 10) * 10;
    for (let m = firstTick; m <= endMm; m += 10) {
      const tx = toX(m);
      const major = m % 50 === 0;
      ticks.push(`<line x1="${tx}" y1="${major ? 12 : 16}" x2="${tx}" y2="22" stroke="currentColor" stroke-opacity="${major ? "0.8" : "0.35"}" stroke-width="${major ? "1.3" : "0.8"}" />`);
      if (major) {
        ticks.push(`<text x="${tx}" y="10" text-anchor="middle" font-size="9.5" font-weight="700" fill="currentColor">${(m / 10).toFixed(0)}cm</text>`);
      }
    }

    return `<svg viewBox="0 0 ${W} ${H}" class="kd-tp-tape-svg" role="img" aria-label="Thước kéo Lỗ Ban quanh mốc ${centerMm} mm">
      ${ticks.join("")}
      ${bandSvg}
      <line x1="${W / 2}" y1="0" x2="${W / 2}" y2="${H}" stroke="#111827" stroke-width="3.5" stroke-opacity="0.7" />
      <line x1="${W / 2}" y1="0" x2="${W / 2}" y2="${H}" stroke="#FACC15" stroke-width="1.6" />
    </svg>`;
  }

  function getActiveLoBanValue(st) {
    const dim = st.lobanActiveDim || "w";
    if (dim === "h") return Number(st.lobanHeightMm) || 2150;
    if (dim === "d") return Number(st.lobanDepthMm) || 610;
    return Number(st.lobanMm) || 810;
  }

  function renderLoBanProPanelHTML(st, rulers, evalLoBanFn) {
    const mode = st.lobanMode || "1d";
    const activeDim = mode === "1d" ? "w" : (mode === "2d" && st.lobanActiveDim === "d" ? "w" : (st.lobanActiveDim || "w"));
    const activeMm = activeDim === "h" ? (Number(st.lobanHeightMm) || 2150) : (activeDim === "d" ? (Number(st.lobanDepthMm) || 610) : (Number(st.lobanMm) || 810));
    const dims = mode === "1d" ? [] : (mode === "2d"
      ? [{ k: "w", lbl: "Rộng", mm: Number(st.lobanMm) || 810 }, { k: "h", lbl: "Cao", mm: Number(st.lobanHeightMm) || 2150 }]
      : [{ k: "w", lbl: "Rộng", mm: Number(st.lobanMm) || 810 }, { k: "d", lbl: "Sâu", mm: Number(st.lobanDepthMm) || 610 }, { k: "h", lbl: "Cao", mm: Number(st.lobanHeightMm) || 2150 }]);

    const saved = Array.isArray(st.lobanSavedList) ? st.lobanSavedList : [];
    const dimLabelMap = { w: "Rộng", h: "Cao", d: "Sâu" };
    const presets2D = [
      { l: "Cửa phòng 81×215", mode: "2d", w: 810, h: 2150, d: st.lobanDepthMm || 610 },
      { l: "Cửa chính 107×215", mode: "2d", w: 1070, h: 2150, d: st.lobanDepthMm || 610 },
      { l: "Cửa 2 cánh 153×235", mode: "2d", w: 1530, h: 2350, d: st.lobanDepthMm || 610 },
      { l: "Bàn thờ 127×61×127", mode: "3d", w: 1270, d: 610, h: 1270 },
      { l: "Bàn thờ 153×69×127", mode: "3d", w: 1530, d: 690, h: 1270 },
      { l: "Bếp 61×81", mode: "2d", w: 610, h: 810, d: st.lobanDepthMm || 610 }
    ];

    return `
      <div class="ios-card p-4 space-y-3" id="loban-pro-panel">
        <div class="ios-segmented grid-cols-3" role="tablist" aria-label="Chế độ đo Lỗ Ban">
          <button type="button" class="ios-seg-btn loban-mode-btn ${mode === "1d" ? "active" : ""}" data-lmode="1d">1 chiều</button>
          <button type="button" class="ios-seg-btn loban-mode-btn ${mode === "2d" ? "active" : ""}" data-lmode="2d">Rộng × Cao</button>
          <button type="button" class="ios-seg-btn loban-mode-btn ${mode === "3d" ? "active" : ""}" data-lmode="3d">R × S × C</button>
        </div>

        ${dims.length ? `
          <div class="kd-tp-dim-grid cols-${dims.length}">
            ${dims.map(dm => {
              const ev0 = evalLoBanFn(dm.mm, rulers[0]).cung.good;
              const ev1 = evalLoBanFn(dm.mm, rulers[1]).cung.good;
              const ev2 = evalLoBanFn(dm.mm, rulers[2]).cung.good;
              const goodCnt = (ev0 ? 1 : 0) + (ev1 ? 1 : 0) + (ev2 ? 1 : 0);
              const isAct = activeDim === dm.k;
              const near = goodCnt < 2 ? findNearestGoodLoBan(dm.mm, evalLoBanFn, rulers, 0) : null;
              return `<div class="kd-tp-dim-card ${isAct ? "active" : ""}">
                <button type="button" class="loban-dim-btn kd-tp-dim-pick" data-dim="${dm.k}">
                  <span class="kd-tp-dim-lbl">${dm.lbl}${isAct ? " •" : ""}</span>
                  <strong class="kd-tp-dim-val">${dm.mm} mm</strong>
                  <span class="kd-tp-badge ${goodCnt === 3 ? "good" : (goodCnt >= 2 ? "warn" : "bad")}">${goodCnt}/3 Cát</span>
                </button>
                ${near && near.best.length ? `<button type="button" class="loban-opt-btn kd-tp-opt-btn" data-dim="${dm.k}" data-mm="${near.best[0]}">Tối ưu → ${near.best[0]}</button>` : ""}
              </div>`;
            }).join("")}
          </div>
          <div class="kd-tp-chip-wrap">
            ${presets2D.map(p => `<button type="button" class="loban-combo-preset kd-tp-date-chip" data-mode="${p.mode}" data-w="${p.w}" data-d="${p.d}" data-h="${p.h}">${p.l}</button>`).join("")}
          </div>
        ` : ""}

        <div class="space-y-1.5">
          <div class="flex items-center justify-between gap-2 text-[12px]" style="color: var(--text-secondary);">
            <span>Thước cuộn 3 băng (${mode === "1d" ? "đang kéo" : `đang chỉnh chiều ${dimLabelMap[activeDim]}`}: <strong id="loban-tape-readout" style="color: var(--accent);">${activeMm} mm</strong>)</span>
            <span>Kéo ngang để dò ±</span>
          </div>
          <div id="loban-tape-wrap" class="kd-tp-tape-wrap" data-mm="${activeMm}">
            ${renderLoBanTapeSVG(activeMm, rulers, evalLoBanFn)}
          </div>
          <div class="flex items-center justify-center gap-1.5 flex-wrap">
            ${[-10, -1, 1, 10].map(dt => `<button type="button" class="loban-step kd-tp-mini-step" data-delta="${dt}">${dt > 0 ? `+${dt}` : dt} mm</button>`).join("")}
          </div>
        </div>

        <div class="kd-tp-save-box">
          <div class="flex gap-2">
            <input id="loban-save-label" type="text" maxlength="48" placeholder="Nhãn (vd: Cửa chính tầng 1)" class="kd-tp-input" />
            <button type="button" id="loban-save-btn" class="kd-tp-btn kd-tp-btn-primary shrink-0">Lưu mốc</button>
          </div>
          ${saved.length ? `
            <div class="space-y-1.5 pt-1">
              <div class="flex items-center justify-between gap-2">
                <span class="kd-tp-note" style="font-weight:600;">Kích thước đã lưu (${saved.length})</span>
                <button type="button" id="loban-copy-list-btn" class="kd-tp-link-btn">Sao chép gửi thợ</button>
              </div>
              ${saved.map(it => {
                const txt = it.mode === "3d" ? `${it.w}×${it.d}×${it.h} mm` : (it.mode === "2d" ? `${it.w}×${it.h} mm` : `${it.w} mm`);
                return `<div class="kd-tp-saved-row">
                  <button type="button" class="loban-load-saved-btn kd-tp-saved-load" data-sid="${esc(it.id)}">
                    <strong>${esc(it.label)}</strong>
                    <span>${txt}</span>
                  </button>
                  <button type="button" class="loban-del-saved-btn kd-tp-icon-del" data-sid="${esc(it.id)}" aria-label="Xóa ${esc(it.label)}">×</button>
                </div>`;
              }).join("")}
            </div>
          ` : ""}
        </div>
      </div>
    `;
  }

  function bindLoBanProEvents(handlers) {
    if (typeof document === "undefined") return;
    document.querySelectorAll(".loban-mode-btn").forEach(btn => {
      btn.addEventListener("click", () => handlers.onMode && handlers.onMode(btn.dataset.lmode));
    });
    document.querySelectorAll(".loban-dim-btn").forEach(btn => {
      btn.addEventListener("click", () => handlers.onActiveDim && handlers.onActiveDim(btn.dataset.dim));
    });
    document.querySelectorAll(".loban-opt-btn").forEach(btn => {
      btn.addEventListener("click", () => handlers.onOptimize && handlers.onOptimize(btn.dataset.dim, Number(btn.dataset.mm)));
    });
    document.querySelectorAll(".loban-combo-preset").forEach(btn => {
      btn.addEventListener("click", () => handlers.onComboPreset && handlers.onComboPreset({
        mode: btn.dataset.mode,
        w: Number(btn.dataset.w),
        d: Number(btn.dataset.d),
        h: Number(btn.dataset.h)
      }));
    });
    const saveBtn = document.getElementById("loban-save-btn");
    if (saveBtn) {
      saveBtn.addEventListener("click", () => {
        const inp = document.getElementById("loban-save-label");
        const label = inp ? inp.value.trim() : "";
        if (handlers.onSave) handlers.onSave(label);
      });
    }
    document.querySelectorAll(".loban-load-saved-btn").forEach(btn => {
      btn.addEventListener("click", () => handlers.onLoadSaved && handlers.onLoadSaved(btn.dataset.sid));
    });
    document.querySelectorAll(".loban-del-saved-btn").forEach(btn => {
      btn.addEventListener("click", () => handlers.onDeleteSaved && handlers.onDeleteSaved(btn.dataset.sid));
    });
    const copyBtn = document.getElementById("loban-copy-list-btn");
    if (copyBtn) copyBtn.addEventListener("click", () => handlers.onCopyList && handlers.onCopyList());

    const tape = document.getElementById("loban-tape-wrap");
    if (tape && typeof handlers.onTapeCommit === "function") {
      let dragging = false;
      let startX = 0;
      let startMm = Number(tape.dataset.mm) || 810;
      let curMm = startMm;
      const readout = document.getElementById("loban-tape-readout");
      tape.addEventListener("pointerdown", (e) => {
        dragging = true;
        startX = e.clientX;
        startMm = Number(tape.dataset.mm) || 810;
        curMm = startMm;
        if (tape.setPointerCapture) try { tape.setPointerCapture(e.pointerId); } catch (_) {}
      });
      tape.addEventListener("pointermove", (e) => {
        if (!dragging) return;
        const rect = tape.getBoundingClientRect();
        const pxPerMm = Math.max(1, rect.width) / 200;
        curMm = clamp(Math.round(startMm - (e.clientX - startX) / pxPerMm), 10, 5000);
        if (readout) readout.textContent = `${curMm} mm`;
        const svg = tape.querySelector("svg");
        if (svg) svg.style.transform = `translateX(${((startMm - curMm) * pxPerMm).toFixed(1)}px)`;
      });
      const finish = () => {
        if (!dragging) return;
        dragging = false;
        const svg = tape.querySelector("svg");
        if (svg) svg.style.transform = "";
        if (curMm !== startMm) handlers.onTapeCommit(curMm);
      };
      tape.addEventListener("pointerup", finish);
      tape.addEventListener("pointercancel", finish);
    }
  }

  global.KhamDuToolsPro = {
    FP_PIN_DEFS,
    FP_PIN_ORDER,
    FP_SECTOR_META,
    computePolygonCentroid,
    pointInPolygon,
    analyzeMissingCorners,
    evaluateFloorPlanPin,
    drawFloorPlanPolygon,
    drawFloorPlanPins,
    getFloorPlanExportLines,
    drawFloorPlanExportFooter,
    renderFloorPlanProControlsHTML,
    renderFloorPlanProAnalysisHTML,
    bindFloorPlanProEvents,

    TN_HOUR_RANGES,
    TN_12_STARS,
    TN_HOANG_DAO_SET,
    evalTrachNhatHours,
    findNextGoodDays,
    buildTrachNhatICS,
    downloadTrachNhatICS,
    renderTrachNhatFinderHTML,
    renderTrachNhatHoursAndICSHTML,

    comparePeriodShift,
    renderPeriodShiftCompareHTML,
    renderMonthlyHeatmapHTML,

    findNearestGoodLoBan,
    renderLoBanTapeSVG,
    getActiveLoBanValue,
    renderLoBanProPanelHTML,
    bindLoBanProEvents
  };
})(typeof window !== "undefined" ? window : globalThis);
