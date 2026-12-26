#!/usr/bin/env node
/**
 * Kham Dư — Bộ tự kiểm tra tự động trước phát hành (Gói 3E · v28.20)
 * Cách chạy: node self-test.mjs
 * Tự động kiểm tra:
 *  1. Cú pháp JS (index.html & sw.js) và đồng bộ mã phiên bản / cache offline
 *  2. Thẻ {{key}} hỏng, thuật ngữ mồ côi và tính đầy đủ trường của GLOSSARY
 *  3. Số đếm lệch giữa các màn hình (21 chương, 16 án lệ, 12 kịch bản VN, 39 mục Loan Đầu = 100đ/loại, 10 lỗi Trợ lý, 30 ngày / 4 ngày ôn / 20 câu thi)
 *  4. Chất lượng Quiz (đảo phương án, đáp án đúng dài nhất ≤ 24, tỷ lệ < 1.6×) & 47/47 Flashcards (0 cắt, ≤ 160 ký tự)
 *  5. 16/16 sơ đồ án lệ có mũi tên Bắc
 *  6. Trích dẫn thiếu trang & chuỗi lỗi hồi quy (3–4/2, Nhược Quán, 覆皮, 孤獨風, 天關地戶...)
 *  7. Đối chiếu trực tiếp ví dụ tính tay với công cụ live (Quái Mệnh, Tinh Bàn 24 Sơn, Trạch Nhật)
 *  8. Chống tái diễn các lỗi đã sửa ở v28.20 (góc 0°, La Kinh theo Bắc từ, Thành Môn, Điều 57, lối đi 1 m, mũi tên Bắc)
 */
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const htmlPath = path.join(__dirname, "index.html");
const swPath = path.join(__dirname, "sw.js");

let passed = 0;
let failed = 0;

function check(name, fn) {
  try {
    const info = fn();
    passed++;
    console.log(`  [PASS] ${name}${info ? " — " + info : ""}`);
  } catch (err) {
    failed++;
    console.error(`  [FAIL] ${name} — ${err.message}`);
  }
}

function assert(cond, msg) {
  if (!cond) throw new Error(msg);
}

console.log("=== KHAM DƯ · BỘ TỰ KIỂM TRA TRƯỚC PHÁT HÀNH ===\n");

const html = fs.readFileSync(htmlPath, "utf8");
const sw = fs.readFileSync(swPath, "utf8");

// Extract largest <script> block
const scriptMatches = [...html.matchAll(/<script(?:\s+[^>]*)?>([\s\S]*?)<\/script>/g)];
assert(scriptMatches.length > 0, "Không tìm thấy thẻ <script> trong index.html");
const mainJs = scriptMatches.map(m => m[1]).sort((a, b) => b.length - a.length)[0];

// 1. Cú pháp JS & đồng bộ phiên bản
check("1. Cú pháp JS (index.html & sw.js) và đồng bộ phiên bản cache", () => {
  new vm.Script(mainJs, { filename: "index.html" });
  new vm.Script(sw, { filename: "sw.js" });
  const verHtml = (html.match(/v28\.\d+/) || [])[0];
  const verSw = (sw.match(/kham-du-v28-(\d+)-offline/) || [])[1];
  assert(verHtml && verSw, "Không đọc được chuỗi phiên bản trong index.html hoặc sw.js");
  assert(verHtml === `v28.${verSw}`, `Lệch phiên bản: index.html=${verHtml} vs sw.js=v28.${verSw}`);
  return `${verHtml} · cache kham-du-v28-${verSw}-offline`;
});

// Helper to evaluate specific JS slices in isolated VM
function evalSlice(startMarker, endMarker, exportNames) {
  const s = mainJs.indexOf(startMarker);
  assert(s >= 0, `Không tìm thấy mốc bắt đầu: ${startMarker}`);
  const e = mainJs.indexOf(endMarker, s);
  assert(e >= 0, `Không tìm thấy mốc kết thúc: ${endMarker}`);
  const sb = {};
  vm.createContext(sb);
  const exportsCode = exportNames.map(n => `this.${n} = ${n};`).join("\n");
  vm.runInContext(mainJs.slice(s, e) + "\n" + exportsCode, sb);
  return sb;
}

// Load core data blocks
const { GLOSSARY } = evalSlice("const GLOSSARY = {", "const ARTICLES =", ["GLOSSARY"]);
const { ARTICLES } = evalSlice("const ARTICLES = [", "const CHAPTER_QUIZZES =", ["ARTICLES"]);
const { CHAPTER_QUIZZES } = evalSlice("const CHAPTER_QUIZZES =", "const STUDY_PLAN_30D =", ["CHAPTER_QUIZZES"]);
const { STUDY_PLAN_30D, STUDY_PLAN_DAILY, FINAL_EXAM_20_SPEC } = evalSlice(
  "const STUDY_PLAN_30D =",
  "const ROADMAP =",
  ["STUDY_PLAN_30D", "STUDY_PLAN_DAILY", "FINAL_EXAM_20_SPEC"]
);
const { CHECKLIST_BY_TYPE } = evalSlice("const CHECKLIST_BY_TYPE =", "const CHECKLIST_ITEMS =", ["CHECKLIST_BY_TYPE"]);
const { CASE_STUDIES } = evalSlice("const CASE_STUDIES = [", "\n    const ", ["CASE_STUDIES"]);
const { VN_SCENARIOS_3TIER } = evalSlice("const VN_SCENARIOS_3TIER =", "    // 6B. TRẠCH NHẬT", ["VN_SCENARIOS_3TIER"]);
const { AUDIT_LOAN_DAU_CHECKS } = evalSlice("const AUDIT_LOAN_DAU_CHECKS =", "let auditWiz =", ["AUDIT_LOAN_DAU_CHECKS"]);

// 2. Thẻ {{key}} hỏng & Thuật ngữ mồ côi
check("2. Thẻ {{key}} hỏng, thuật ngữ mồ côi & đủ trường GLOSSARY", () => {
  const keys = new Set(Object.keys(GLOSSARY));
  const used = new Set();
  for (const m of html.matchAll(/\{\{([a-z0-9\-]+)\}\}/g)) {
    if (m[1] !== "term-id") used.add(m[1]);
  }
  const broken = [...used].filter(k => !keys.has(k));
  const orphans = [...keys].filter(k => !used.has(k));
  assert(broken.length === 0, `Có ${broken.length} thẻ {{key}} hỏng: ${broken.slice(0, 5).join(", ")}`);
  assert(orphans.length === 0, `Có ${orphans.length} thuật ngữ mồ côi: ${orphans.slice(0, 5).join(", ")}`);

  const incomplete = [];
  for (const [k, v] of Object.entries(GLOSSARY)) {
    if (!v.example || !v.citation || !v.citation.classic || !v.citation.drive || !Array.isArray(v.related) || v.related.length < 2) {
      incomplete.push(k);
    }
  }
  assert(incomplete.length === 0, `Có ${incomplete.length} thuật ngữ thiếu trường: ${incomplete.slice(0, 5).join(", ")}`);
  return `${keys.size} thuật ngữ · 0 thẻ hỏng · 0 mồ côi · 100% đủ trường`;
});

// 3. Số đếm lệch giữa các màn hình
check("3. Số đếm chuẩn: 21 chương, 16 án lệ, 12 kịch bản VN, 39 mục Loan Đầu, 10 lỗi Trợ lý", () => {
  assert(ARTICLES.length === 21, `ARTICLES=${ARTICLES.length} (kỳ vọng 21)`);
  assert(CASE_STUDIES.length === 16, `CASE_STUDIES=${CASE_STUDIES.length} (kỳ vọng 16)`);
  assert(VN_SCENARIOS_3TIER.length === 12, `VN_SCENARIOS_3TIER=${VN_SCENARIOS_3TIER.length} (kỳ vọng 12)`);
  for (const s of VN_SCENARIOS_3TIER) {
    assert(s.free && s.low && s.reno && s.layer2, `Kịch bản ${s.id} thiếu mức chi phí hoặc Lớp 2`);
  }
  let totalCk = 0;
  for (const [typeKey, grp] of Object.entries(CHECKLIST_BY_TYPE)) {
    assert(grp.items.length >= 13, `${typeKey} chỉ có ${grp.items.length} mục (< 13)`);
    const sumW = grp.items.reduce((acc, x) => acc + x.weight, 0);
    assert(sumW === 100, `${typeKey} tổng điểm=${sumW} (phải đúng 100)`);
    assert(grp.subtitle.includes(String(grp.items.length)), `${typeKey} subtitle lệch số đếm ${grp.items.length}`);
    for (const it of grp.items) {
      assert(it.tiers && it.tiers.free && it.tiers.low && it.tiers.reno, `Mục ${it.id} thiếu 3 mức chi phí`);
    }
    totalCk += grp.items.length;
  }
  assert(AUDIT_LOAN_DAU_CHECKS.length === 10, `AUDIT_LOAN_DAU_CHECKS=${AUDIT_LOAN_DAU_CHECKS.length} (kỳ vọng 10)`);
  for (const a of AUDIT_LOAN_DAU_CHECKS) {
    assert(a.tiers && a.tiers.free && a.tiers.low && a.tiers.reno, `Lỗi Trợ lý ${a.id} thiếu 3 mức chi phí`);
  }
  return `21 chương · 16 án lệ · 12 kịch bản · ${totalCk} mục Loan Đầu (100đ/loại) · 10 lỗi Trợ lý`;
});

// 4. Lộ trình 30 ngày & Bài kiểm tra 20 câu
check("4. Lộ trình 30 ngày (30/30 ngày, 4 ngày ôn, Ch12-13 sau Ch10, 20 câu thi)", () => {
  assert(STUDY_PLAN_DAILY.length === 30, `STUDY_PLAN_DAILY=${STUDY_PLAN_DAILY.length} (kỳ vọng 30)`);
  const reviews = STUDY_PLAN_DAILY.filter(d => d.isReview);
  assert(reviews.length === 4, `Số ngày ôn=${reviews.length} (kỳ vọng 4)`);
  const order = STUDY_PLAN_30D.flatMap(w => w.chapters);
  assert(order.length === 21 && new Set(order).size === 21, "Lộ trình chưa phủ đủ 21 chương");
  assert(order.indexOf("ch-12") > order.indexOf("ch-10") && order.indexOf("ch-13") > order.indexOf("ch-10"), "Ch12/Ch13 đứng trước Ch10");
  assert(FINAL_EXAM_20_SPEC.length === 20, `Bài thi cuối khóa=${FINAL_EXAM_20_SPEC.length} câu (kỳ vọng 20)`);
  FINAL_EXAM_20_SPEC.forEach(([ch, qi], idx) => {
    const q = (CHAPTER_QUIZZES[ch] || [])[qi];
    assert(q && q.q && q.opts && q.opts.length >= 3, `Câu thi #${idx + 1} (${ch}[${qi}]) không hợp lệ`);
  });
  return `30/30 ngày · 4 ngày ôn · 20/20 câu thi hợp lệ`;
});

// 5. Quiz F-01..F-06 & 47/47 Flashcards F-07
check("5. Quiz (đảo phương án, cân bằng độ dài) & 47/47 Flashcards (≤ 160 ký tự, 0 cắt)", () => {
  assert(html.includes("window._quizOrders"), "Thiếu cơ chế đảo phương án Quiz (F-01)");
  let totalQ = 0, longest = 0, maxRatio = 0;
  for (const [ch, qs] of Object.entries(CHAPTER_QUIZZES)) {
    for (const q of qs) {
      totalQ++;
      assert(q.ans >= 0 && q.ans < q.opts.length, `Đáp án ans ngoài phạm vi tại ${ch}`);
      const lens = q.opts.map(o => o.length);
      const ansLen = lens[q.ans];
      const maxOther = Math.max(...lens.filter((_, i) => i !== q.ans));
      const r = ansLen / maxOther;
      if (r > maxRatio) maxRatio = r;
      if (ansLen >= maxOther) longest++;
    }
  }
  assert(longest <= 24, `Số câu đáp án đúng dài nhất=${longest} (> 24)`);
  assert(maxRatio < 1.6, `Tỷ lệ độ dài đáp án đúng tối đa=${maxRatio.toFixed(2)} (>= 1.6)`);

  // Flashcards check
  const csStart = mainJs.indexOf("const CS_STARS_VAN9 =");
  const csEnd = mainJs.indexOf("];", csStart) + 2;
  const vbStart = mainJs.indexOf("const VB_BAGUA =");
  const vbEnd = mainJs.indexOf("];", vbStart) + 2;
  const fcStart = mainJs.indexOf("const FC_BEGINNER_TERM_KEYS =");
  const fcEnd = mainJs.indexOf("function getFinalExam20Questions", fcStart);
  const sbFc = { GLOSSARY };
  vm.createContext(sbFc);
  vm.runInContext(
    mainJs.slice(csStart, csEnd) + "\n" +
    mainJs.slice(vbStart, vbEnd) + "\n" +
    "const van9StarAt = n => ((n + 4 - 1) % 9) + 1;\n" +
    mainJs.slice(fcStart, fcEnd) + "\n" +
    "this.get = getFlashcardsForDeck;",
    sbFc
  );
  let fcTotal = 0, fcMax = 0;
  for (const deck of ["terms", "stars", "bagua"]) {
    for (const c of sbFc.get(deck)) {
      fcTotal++;
      assert(!c.backBody.includes("…") && !c.backBody.includes("..."), `Flashcard bị cắt: ${c.id}`);
      assert(c.backBody.length <= 160, `Flashcard > 160 ký tự (${c.backBody.length}): ${c.id}`);
      if (c.backBody.length > fcMax) fcMax = c.backBody.length;
    }
  }
  assert(fcTotal === 47, `Tổng Flashcards=${fcTotal} (kỳ vọng 47)`);
  return `Quiz ${totalQ} câu (dài nhất ${longest}/${totalQ}, max ${maxRatio.toFixed(2)}×) · Flashcards 47/47 (max ${fcMax}/160 ký tự)`;
});

// 6. 16/16 sơ đồ án lệ có mũi tên Bắc
check("6. 16/16 sơ đồ án lệ SVG hợp lệ và đều có mũi tên Bắc", () => {
  const rdStart = mainJs.indexOf("function renderCaseDiagramSVG(type)");
  const rdEnd = mainJs.indexOf("\n    // ====", rdStart);
  const sbRd = {};
  vm.createContext(sbRd);
  vm.runInContext(mainJs.slice(rdStart, rdEnd) + "\nthis.R = renderCaseDiagramSVG;", sbRd);
  for (const cs of CASE_STUDIES) {
    assert(cs.diagramType, `Án lệ ${cs.id} thiếu diagramType`);
    const svg = sbRd.R(cs.diagramType);
    assert(svg && svg.includes("<svg"), `Án lệ ${cs.id} không vẽ được SVG`);
    const northCount = (svg.match(/class="north-arrow"/g) || []).length;
    assert(northCount >= 2, `Án lệ ${cs.id} thiếu mũi tên Bắc trên sơ đồ Trước/Sau`);
  }
  return "16/16 án lệ có sơ đồ Trước→Sau + mũi tên Bắc";
});

// 7. Trích dẫn thiếu trang & chống hồi quy lỗi chữ Hán / kiến thức cũ
check("7. Trích dẫn Drive (không còn 'Chuyên đề:' thiếu trang) & 0 lỗi hồi quy", () => {
  const forbidden = ["3–4/2", "Nhược Quán", "覆皮", "孤獨風", "天關地戶", "Vận 9 sao 1 vượng", "chỉ là tập quán, không bắt buộc) chỉ là tập quán", "63 Quiz · 200 Thuật ngữ"];
  for (const bad of forbidden) {
    assert(!html.includes(bad), `Phát hiện chuỗi lỗi cũ hồi quy: ${bad}`);
  }
  const missingPage = [];
  const checkCite = (label, cite) => {
    if (!cite || !cite.drive) return;
    if (cite.drive.includes("Chuyên đề:") && !cite.drive.includes("tr.")) {
      missingPage.push(label);
    }
  };
  ARTICLES.forEach(a => a.sections.forEach((s, i) => checkCite(`${a.id}.s${i + 1}`, s.citation)));
  CASE_STUDIES.forEach(c => checkCite(c.id, c.citation));
  Object.entries(GLOSSARY).forEach(([k, v]) => checkCite(`glossary.${k}`, v.citation));
  assert(missingPage.length === 0, `Trích dẫn 'Chuyên đề:' thiếu số trang: ${missingPage.join(", ")}`);
  assert(/"8-8":[\s\S]{0,120}tone:\s*"warn"/.test(mainJs), 'Tổ hợp 8–8 phải có tone: "warn" (thoái khí)');
  return "0 trích dẫn 'Chuyên đề:' thiếu trang · 0 chuỗi lỗi hồi quy · 8–8 tone=warn";
});

// 8. Đối chiếu ví dụ tính tay với các công cụ JS thực tế (Quái Mệnh, Tinh Bàn, Trạch Nhật)
check("8. Ví dụ tính tay khớp 100% công cụ thực tế (Quái Mệnh · Tinh Bàn · Trạch Nhật)", () => {
  const engStart = mainJs.indexOf("const QUAI_INFO =");
  const engEnd = mainJs.indexOf("const NON_SUPERSTITION_MYTHS =", engStart);
  const tnStart = mainJs.indexOf("const TN_STEMS =");
  const tnEnd = mainJs.indexOf("function renderCasesView()", tnStart);
  const sb = {};
  vm.createContext(sb);
  vm.runInContext(
    mainJs.slice(engStart, engEnd) + "\n" +
    mainJs.slice(tnStart, tnEnd) + "\n" +
    "this.calcQuaiMenh = calcQuaiMenh; this.calcFlyingStarChart = calcFlyingStarChart; this.evalTrachNhatDay = evalTrachNhatDay;",
    sb
  );

  // Quái Mệnh: Nam 1990 = Khảm, Nữ 1990 = Cấn, Nam 25/1/1995 (trước Lập Xuân -> 1994) = Càn
  const q1 = sb.calcQuaiMenh(1990, "male", 6, 15);
  assert(q1.name === "Khảm" && q1.group === "Đông Tứ Mệnh", `Nam 1990 sai: ${q1.name}`);
  const q2 = sb.calcQuaiMenh(1990, "female", 6, 15);
  assert(q2.name === "Cấn" && q2.group === "Tây Tứ Mệnh", `Nữ 1990 sai: ${q2.name}`);
  const q3 = sb.calcQuaiMenh(1995, "male", 1, 25);
  assert(q3.name === "Càn", `Nam 25/1/1995 (trước Lập Xuân) sai: ${q3.name}`);

  // Tinh Bàn Vận 9: Ngọ 180° = Song Tinh Hội Tọa + Phản Ngâm; Bính 165° = Song Tinh Hội Hướng + Phục Ngâm; Càn 315° = Hội Hướng + Hợp Thập
  const fs180 = sb.calcFlyingStarChart(9, 180, 0, "ha-quai", 0);
  assert(fs180.pattern === "Song Tinh Hội Tọa" && (fs180.phanNgam.sit || fs180.phanNgam.fac), "V9 Ngọ 180° lệch cách cục");
  const fs165 = sb.calcFlyingStarChart(9, 165, 0, "ha-quai", 0);
  assert(fs165.pattern === "Song Tinh Hội Hướng" && (fs165.phucNgam.sit || fs165.phucNgam.fac), "V9 Bính 165° lệch cách cục");
  const fs315 = sb.calcFlyingStarChart(9, 315, 0, "ha-quai", 0);
  assert(fs315.pattern === "Song Tinh Hội Hướng" && fs315.specials.some(x => x.includes("Hợp Thập")), "V9 Càn 315° lệch cách cục");

  // Trạch Nhật: ngày 2027-03-10 tọa Tý (động thổ) chạy hợp lệ không lỗi
  const tn = sb.evalTrachNhatDay(2027, 3, 10, "Tý", 1990, "dong-tho");
  assert(tn && tn.canChi === "Mậu Tý" && tn.truc && tn.truc.name === "Thu" && tn.yearBlocked === true && tn.xungOwner === true, "evalTrachNhatDay sai kết quả kiểm chứng");
  return `Quái Mệnh OK · Tinh Bàn V9 (180°/165°/315°) OK · Trạch Nhật 2027 (${tn.canChi}, Trực ${tn.truc.name}, Ngũ Hoàng chặn năm + Xung tuổi Ngọ) OK`;
});

// 9. Chống tái diễn các lỗi đã sửa ở v28.20
check("9. Các lỗi đã sửa ở v28.20 không tái diễn", () => {
  const gone = [
    "|| 180;\n        state.fsPeriod", "state.fsDeg || 180", "getAdjustedCompassDeg", "(Tỵ–Ngọ–Mùi)", "<strong>Thìn (Dương)</strong>",
    "usable: true</code>", "quy mô từ 20 căn hộ trở lên để bán", "lối đi 90 cm", "≥ 90 cm, có báo khói", "tối thiểu 90 cm",
    "~04/02", "~4/2", "chuẩn cổ thư", "tr. 455–520", "Bài 84 (tr. 462–466", "đồng tiền cổ, gam", "bàn sơ chế bằng gỗ"
  ];
  for (const g of gone) assert(!html.includes(g), `Lỗi cũ quay lại: ${g}`);

  // Số chốt = số đọc La Kinh (Bắc từ); góc bản đồ = La Kinh + độ từ thiên
  const cs = mainJs.indexOf("function getCompassDeg()");
  const ce = mainJs.indexOf("function updateCompassUI()", cs);
  assert(cs > 0 && ce > cs, "Không tìm thấy getCompassDeg()");
  const sbC = { compassRuntime: { rawHeading: 180 }, state: { compassDeclination: -1.7 } };
  vm.createContext(sbC);
  vm.runInContext(mainJs.slice(cs, ce) + "\nthis.raw = getCompassDeg(); this.map = getMapDegFromCompass(this.raw);", sbC);
  assert(sbC.raw === 180 && Math.abs(sbC.map - 178.3) < 1e-9, `La Kinh sai: ${sbC.raw} / ${sbC.map}`);

  // Thành Môn Vận 9: hướng 90° chỉ Đông Bắc dùng được, hướng 180° không cung nào
  const a = mainJs.indexOf("const QUAI_INFO ="), b = mainJs.indexOf("const NON_SUPERSTITION_MYTHS =", a);
  const sbT = {};
  vm.createContext(sbT);
  const c = mainJs.indexOf("const TN_STEMS ="), d2 = mainJs.indexOf("function renderCasesView()", c);
  vm.runInContext(mainJs.slice(a, b) + "\n" + mainJs.slice(c, d2) + "\nthis.f = calcFlyingStarChart;", sbT);
  const tm = d => sbT.f(9, d, 0, "ha-quai", 0).thanhMon.map(x => x.name).join();
  assert(tm(90) === "Đông Bắc" && tm(180) === "", `Thành Môn lệch: 90°=${tm(90)} · 180°=${tm(180)}`);

  // Nhà vẽ mặt tiền ở cạnh dưới: góc mũi tên Bắc = 180 − hướng nhà
  const r0 = mainJs.indexOf("function renderCaseDiagramSVG(type)"), r1 = mainJs.indexOf("\n    // ====", r0);
  const sbD = {};
  vm.createContext(sbD);
  vm.runInContext(mainJs.slice(r0, r1) + "\nthis.R = renderCaseDiagramSVG;", sbD);
  for (const [t, deg] of [["tube-stair", 45], ["phancung", 90], ["thophau", 180], ["office-23", 0], ["classic-loxung", 0]]) {
    assert(sbD.R(t).includes(`rotate(${deg})">`), `Mũi tên Bắc của ${t} phải xoay ${deg}°`);
  }

  // Phiên bản tệp sao lưu khớp phiên bản ứng dụng
  const vApp = (html.match(/Kham Dư v(28\.\d+) ·/) || [])[1], vBk = (mainJs.match(/version: "([\d.]+)",\s*exportedAt/) || [])[1];
  assert(vApp && vApp === vBk, `Tệp sao lưu ghi ${vBk}, ứng dụng là ${vApp}`);
  return `${gone.length} chuỗi lỗi cũ · La Kinh Bắc từ · Thành Môn 90°/180° · mũi tên Bắc · sao lưu v${vBk}`;
});

console.log(`\n=== KẾT QUẢ: ${passed}/${passed + failed} ĐẠT${failed ? ` · ${failed} LỖI` : " · SẴN SÀNG PHÁT HÀNH"} ===`);
if (failed > 0) process.exit(1);
