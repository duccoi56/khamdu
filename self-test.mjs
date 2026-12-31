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
const MODULE_FILES = [
  "js/icons-offline.js",
  "js/sanitize.js",
  "js/storage-idb.js",
  "js/search-vn.js",
  "js/srs-sm2.js",
  "js/a11y-enhancer.js",
  "js/ui-v31.js",
  "data/glossary.js",
  "data/articles.js",
  "data/study-data.js",
  "data/cases-and-compare.js",
  "data/star-combos.js",
  "js/fengshui-engine.js",
  "data/plates-catalog.js",
  "data/gallery-catalog.js",
  "js/diagrams-svg.js",
  "js/before-after.js",
  "js/tools-pro.js",
  "js/qr-offline.js",
  "js/home-dossier.js",
];
const moduleContents = MODULE_FILES.map(f => fs.readFileSync(path.join(__dirname, f), "utf8"));
const fullText = html + "\n" + moduleContents.join("\n");

// Extract largest <script> block & prepend modular scripts for unified VM evaluation
const scriptMatches = [...html.matchAll(/<script(?:\s+[^>]*)?>([\s\S]*?)<\/script>/g)];
assert(scriptMatches.length > 0, "Không tìm thấy thẻ <script> trong index.html");
const inlineMainJs = scriptMatches.map(m => m[1]).sort((a, b) => b.length - a.length)[0];
const mainJs = moduleContents.join("\n") + "\n" + inlineMainJs;

// 1. Cú pháp JS & đồng bộ phiên bản
check("1. Cú pháp JS (index.html & sw.js) và đồng bộ phiên bản cache", () => {
  new vm.Script(inlineMainJs, { filename: "index.html" });
  MODULE_FILES.forEach((f, idx) => new vm.Script(moduleContents[idx], { filename: f }));
  new vm.Script(sw, { filename: "sw.js" });
  const verHtml = (html.match(/<!-- Kham Dư (v\d+\.\d+) -->/) || [])[1];
  const mSw = sw.match(/kham-du-v(\d+)-(\d+)-offline/);
  const verSw = mSw ? `v${mSw[1]}.${mSw[2]}` : null;
  assert(verHtml && verSw, "Không đọc được chuỗi phiên bản trong index.html hoặc sw.js");
  assert(verHtml === verSw, `Lệch phiên bản: index.html=${verHtml} vs sw.js=${verSw}`);
  return `${verHtml} · cache ${mSw[0]}`;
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
  for (const m of fullText.matchAll(/\{\{([a-z0-9\-]+)\}\}/g)) {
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
  const sb = {};
  vm.createContext(sb);
  vm.runInContext(
    mainJs.slice(engStart, engEnd) + "\n" +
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
  for (const g of gone) assert(!fullText.includes(g), `Lỗi cũ quay lại: ${g}`);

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
  vm.runInContext(mainJs.slice(a, b) + "\nthis.f = calcFlyingStarChart;", sbT);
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
  const vApp = (html.match(/Kham Dư v(\d+\.\d+) ·/) || [])[1], vBk = (mainJs.match(/version: "([\d.]+)",\s*exportedAt/) || [])[1];
  assert(vApp && vApp === vBk, `Tệp sao lưu ghi ${vBk}, ứng dụng là ${vApp}`);
  return `${gone.length} chuỗi lỗi cũ · La Kinh Bắc từ · Thành Môn 90°/180° · mũi tên Bắc · sao lưu v${vBk}`;
});


// 10. Giai đoạn 1 (v28.28): 2 tầng cache SW độc lập, đồng bộ phiên bản đa tệp & bảo mật
check("10. PWA 2 tầng cache (sw.js), đồng bộ phiên bản đa tệp & tiêu đề bảo mật", () => {
  // 10a. Service Worker 2 tầng cache độc lập + bỏ icon-1024 + không tự skipWaiting trong install
  assert(/const SHELL_CACHE\s*=\s*'kham-du-v\d+-\d+-offline'/.test(sw), "sw.js thiếu SHELL_CACHE");
  assert(/const MEDIA_CACHE\s*=\s*'kham-du-plates-v\d+'/.test(sw), "sw.js thiếu MEDIA_CACHE độc lập");
  const coreBlock = (sw.match(/const CORE_ASSETS = \[([\s\S]*?)\];/) || [])[1] || "";
  assert(!coreBlock.includes("icon-1024.png"), "CORE_ASSETS vẫn còn precache icon-1024.png (1.15 MB)");
  const installBlock = (sw.match(/addEventListener\('install',[\s\S]*?\n\}\);/) || [])[0] || "";
  assert(!installBlock.includes("skipWaiting"), "sw.js không nên gọi tự động skipWaiting() trong install");
  const activateBlock = (sw.match(/addEventListener\('activate',[\s\S]*?\n\}\);/) || [])[0] || "";
  assert(activateBlock.includes("SHELL_CACHE") && activateBlock.includes("MEDIA_CACHE"), "activate phải giữ lại cả SHELL_CACHE và MEDIA_CACHE");

  // 10b. Đồng bộ phiên bản giữa toàn bộ tệp phát hành
  const headersTxt = fs.readFileSync(path.join(__dirname, "_headers"), "utf8");
  const vercelTxt = fs.readFileSync(path.join(__dirname, "vercel.json"), "utf8");
  const deployTxt = fs.readFileSync(path.join(__dirname, "DEPLOY.md"), "utf8");
  const readmeTxt = fs.readFileSync(path.join(__dirname, "README.txt"), "utf8");
  const bumpTxt = fs.readFileSync(path.join(__dirname, "bump-version.mjs"), "utf8");
  new vm.Script(bumpTxt.replace(/^#!.*\n/, "").replace(/^import .*$/gm, "").replace(/import\.meta\.url/g, "\"file:///bump-version.mjs\""), { filename: "bump-version.mjs" });

  const vMain = (html.match(/<!-- Kham Dư v(\d+\.\d+) -->/) || [])[1];
  const targets = [
    ["footer", (html.match(/Kham Dư v(\d+\.\d+) · Kiểm định/) || [])[1]],
    ["backup", (html.match(/version: "(\d+\.\d+)",\s*exportedAt/) || [])[1]],
    ["report", (html.match(/Nguồn quy ước: Kham Dư v(\d+\.\d+)/) || [])[1]],
    ["summary", (html.match(/KHAM DƯ v(\d+\.\d+) · TÓM TẮT/) || [])[1]],
    ["canvas", (html.match(/KHAM DƯ v(\d+\.\d+) · Tọa/) || [])[1]],
    ["markdown", (html.match(/# Sổ tay Cá nhân · Kham Dư v(\d+\.\d+)/) || [])[1]],
    ["_headers", (headersTxt.match(/Kham Dư v(\d+\.\d+)/) || [])[1]],
    ["DEPLOY.md", (deployTxt.match(/Kham Dư v(\d+\.\d+)/) || [])[1]],
    ["README.txt", (readmeTxt.match(/CHÍNH TÔNG \(v(\d+\.\d+)/) || [])[1]],
  ];
  for (const [label, val] of targets) {
    assert(val === vMain, `Lệch phiên bản tại ${label}: ${val} != ${vMain}`);
  }

  // 10c. Bảo mật trong _headers & vercel.json
  const vercelObj = JSON.parse(vercelTxt);
  assert(Array.isArray(vercelObj.headers), "vercel.json thiếu mảng headers");
  const secKeys = ["Content-Security-Policy", "X-Frame-Options", "Permissions-Policy", "X-Content-Type-Options", "Referrer-Policy"];
  for (const k of secKeys) {
    assert(headersTxt.includes(k), `_headers thiếu tiêu đề bảo mật ${k}`);
    assert(vercelTxt.includes(k), `vercel.json thiếu tiêu đề bảo mật ${k}`);
  }
  return `v${vMain} đồng bộ 10/10 vị trí · 2 tầng cache SW · 5 tiêu đề bảo mật`;
});


// 11. Giai đoạn 2 (v29.0): Tách mô-đun, 145 Thumbnail WebP, IndexedDB & Bảo mật DOM
check("11. Kiến trúc mô-đun (v29.0), 145 thumbnail 480px, IndexedDB & KhamDuSanitize", () => {
  // 11a. Tệp mô-đun được nạp đầy đủ trong index.html và sw.js CORE_ASSETS
  const htmlSizeKb = Math.round(Buffer.byteLength(html, "utf8") / 1024);
  assert(htmlSizeKb < 950, `index.html vẫn quá lớn (${htmlSizeKb} KB, kỳ vọng < 950 KB)`);
  const coreBlock = (sw.match(/const CORE_ASSETS = \[([\s\S]*?)\];/) || [])[1] || "";
  for (const f of MODULE_FILES) {
    assert(html.includes(`./${f}`), `index.html thiếu thẻ nạp ./${f}`);
    assert(coreBlock.includes(`./${f}`), `sw.js CORE_ASSETS thiếu ./${f}`);
  }

  // 11b. 145/145 thumbnail WebP tồn tại & nhẹ hơn ảnh gốc
  const assetsDir = path.join(__dirname, "assets");
  const thumbsDir = path.join(__dirname, "assets", "thumbs");
  const plates = fs.readdirSync(assetsDir).filter(f => f.endsWith(".webp"));
  assert(plates.length === 145, `Số ảnh gốc = ${plates.length} (kỳ vọng 145)`);
  let thumbBytes = 0;
  for (const p of plates) {
    const tp = path.join(thumbsDir, p);
    assert(fs.existsSync(tp), `Thiếu thumbnail: assets/thumbs/${p}`);
    const tSize = fs.statSync(tp).size;
    const oSize = fs.statSync(path.join(assetsDir, p)).size;
    assert(tSize < oSize, `Thumbnail ${p} (${tSize}B) không nhỏ hơn ảnh gốc (${oSize}B)`);
    thumbBytes += tSize;
  }
  const thumbMb = (thumbBytes / 1024 / 1024).toFixed(2);
  assert(thumbBytes < 3.5 * 1024 * 1024, `Tổng dung lượng thumbnail quá lớn: ${thumbMb} MB`);
  assert(html.includes("./assets/thumbs/"), "Thư viện tranh chưa dùng ảnh thumbnail ./assets/thumbs/");

  // 11c. Kiểm thử live KhamDuSanitize chống prototype pollution & khóa lạ
  const sbS = {};
  vm.createContext(sbS);
  vm.runInContext(fs.readFileSync(path.join(__dirname, "js/sanitize.js"), "utf8"), sbS);
  const S = sbS.KhamDuSanitize;
  assert(S && typeof S.sanitizeImportedState === "function", "Thiếu KhamDuSanitize");
  const dirty = JSON.parse('{"__proto__":{"polluted":true},"evilKey":123,"theme":"dark","fsDeg":180,"homeProfiles":[{"name":"A"}]}');
  const clean = S.sanitizeImportedState(dirty, { theme: "light", fsDeg: 0, homeProfiles: [] });
  assert(!("evilKey" in clean) && !("polluted" in clean) && clean.theme === "dark" && clean.fsDeg === 180, "sanitizeImportedState lọc chưa đúng");
  assert(S.escHtml('<img onerror="x">') === "&lt;img onerror=&quot;x&quot;&gt;", "escHtml thoát ký tự chưa chuẩn");

  // 11d. KhamDuIDB được gắn vào luồng mặt bằng & khôi phục
  assert(html.includes("KhamDuIDB.saveFloorplan") && html.includes("KhamDuIDB.loadFloorplan"), "index.html chưa nối KhamDuIDB cho mặt bằng");
  return `index.html ${htmlSizeKb} KB · 6 mô-đun · 145/145 thumbs (${thumbMb} MB) · Sanitize & IDB OK`;
});


// 12. Giai đoạn 3 (v29.5): Tìm kiếm tiếng Việt chịu lỗi, SRS SM-2, Trọn 20 năm Vận 9 & A11y
check("12. Tìm kiếm VN không dấu/chịu lỗi, SRS SM-2, Trạch Nhật 2024–2043 & A11y", () => {
  const sbSearch = {};
  vm.createContext(sbSearch);
  vm.runInContext(fs.readFileSync(path.join(__dirname, "js/search-vn.js"), "utf8"), sbSearch);
  const KS = sbSearch.KhamDuSearch;
  assert(KS.matchVN("Huyền Không Phi Tinh Vận 9", "huyen khong"), "Tìm không dấu thất bại");
  assert(KS.matchVN("Huyền Không Phi Tinh", "huyen khog"), "Tìm chịu lỗi 1 ký tự thất bại");
  assert(!KS.matchVN("Huyền Không Phi Tinh", "lo ban"), "Khớp nhầm từ không liên quan");

  const sbSrs = {};
  vm.createContext(sbSrs);
  vm.runInContext(fs.readFileSync(path.join(__dirname, "js/srs-sm2.js"), "utf8"), sbSrs);
  const SRS = sbSrs.KhamDuSRS;
  const t0 = 1700000000000;
  const c1 = SRS.reviewItem(null, 4, t0);
  const c2 = SRS.reviewItem(c1, 4, t0 + 86400000);
  const c3 = SRS.reviewItem(c2, 4, t0 + 7 * 86400000);
  const cFail = SRS.reviewItem(c3, 1, t0 + 20 * 86400000);
  assert(c1.interval === 1 && c2.interval === 6 && c3.interval > 6 && cFail.interval === 1 && cFail.reps === 0, "Chu kỳ SM-2 sai");
  assert(SRS.isDue(c1, t0 + 2 * 86400000) && !SRS.isDue(c1, t0 + 1000), "isDue SM-2 sai");

  assert(html.includes("2024,2025") && html.includes("2042,2043"), "Chưa mở rộng đủ 2024–2043 cho Trạch Nhật / Lưu Niên");

  const a11ySrc = fs.readFileSync(path.join(__dirname, "js/a11y-enhancer.js"), "utf8");
  assert(a11ySrc.includes("prefers-color-scheme: dark") && a11ySrc.includes("Escape") && html.includes("KhamDuA11y.detectSystemTheme"), "Thiếu A11y / prefers-color-scheme");
  return "Search VN (không dấu + fuzzy) OK · SM-2 (1→6→15d) OK · Vận 9 (2024–2043) · A11y & Dark OS OK";
});


// 13. Giai đoạn 4 (v30.0): Sẵn sàng CI/CD, E2E Playwright, Lighthouse & Checklist Pháp lý 2027
check("13. Hạ tầng QA tự động (package.json, CI, E2E, LHCI) & Checklist 2027", () => {
  const pkg = JSON.parse(fs.readFileSync(path.join(__dirname, "package.json"), "utf8"));
  assert(pkg.scripts && pkg.scripts.test && pkg.scripts["test:e2e"] && pkg.scripts["version:check"], "package.json thiếu scripts chuẩn");

  const lhci = JSON.parse(fs.readFileSync(path.join(__dirname, "lighthouserc.json"), "utf8"));
  assert(lhci.ci && lhci.ci.assert && lhci.ci.assert.assertions["service-worker"] === "error", "lighthouserc.json thiếu assertion service-worker");

  const e2eSrc = fs.readFileSync(path.join(__dirname, "tests/e2e.spec.mjs"), "utf8");
  assert(e2eSrc.includes("?shortcut=") && e2eSrc.includes("./assets/thumbs/") && e2eSrc.includes("KhamDuSearch"), "tests/e2e.spec.mjs chưa đủ kịch bản kiểm thử cốt lõi");

  const ciSrc = fs.readFileSync(path.join(__dirname, ".github/workflows/ci.yml"), "utf8");
  assert(ciSrc.includes("node self-test.mjs") && ciSrc.includes("bump-version.mjs --check"), "ci.yml thiếu bước kiểm thử hoặc kiểm đồng bộ phiên bản");

  const legalSrc = fs.readFileSync(path.join(__dirname, "docs/LEGAL-WMM-2027-REVIEW.md"), "utf8");
  assert(legalSrc.includes("01/07/2027") && legalSrc.includes("WMM"), "docs/LEGAL-WMM-2027-REVIEW.md thiếu mốc pháp lý 2027 hoặc WMM");

  return "package.json · LHCI · Playwright E2E · GitHub CI · Legal/WMM 2027 OK";
});


// 14. Kiểm định vá 5 lỗi sâu ở v30.1 (SRS key, dedup, XSS escape, KD28 sanitize, sync version)
check("14. Chống hồi quy 5 lỗi kiểm toán sâu (v30.1)", () => {
  assert(!html.includes('it.qkey'), "Vẫn còn lỗi it.qkey (phải là it.key)");
  assert(html.includes('seenKeys.add(it.key)') && html.includes('state.srsCards["q:" + it.key]'), "Thiếu it.key hoặc chống trùng lặp trong buildSmartQuizQueue");
  assert(html.includes('value="${_esc(state.readSearch)}"') && html.includes('value="${_esc(state.glossarySearch)}"'), "Ô tìm kiếm chưa thoát ký tự HTML");
  assert(html.includes('>${_esc(hp.name)}</h3>') && html.includes('>${_esc(hp.note)}</p>'), "Hồ sơ nhà chưa thoát ký tự HTML");
  const decStart = html.indexOf("function decodeAndApplySyncCode");
  const decBlock = html.slice(decStart, html.indexOf('document.addEventListener("click"', decStart));
  assert(decBlock.includes("cleanSync.notes") && decBlock.includes("cleanSync.srsCards") && !decBlock.includes("state.notes = data.notes"), "decodeAndApplySyncCode chưa lọc toàn bộ trường qua cleanSync");
  const vHead = (html.match(/<!-- Kham Dư v(\d+\.\d+) -->/) || [])[1];
  const vSync = (html.match(/v: "(\d+\.\d+)",\s*\n\s*ts:/) || [])[1];
  assert(vHead && vSync && vHead === vSync, `Lệch phiên bản encodeSyncCode: ${vSync} != ${vHead}`);
  return `it.key + dedup · 9 điểm XSS escaped · KD28 sanitized · sync v${vSync}`;
});


// 15. Gói Nâng cấp Thị giác, Đọc & Sử dụng (v31.0 — Mực – Giấy – Ngọc)
check("15. Giao diện v31.0 (editorial-v31.css, ⌘K Global Search, Progress Bar & Quick Tools)", () => {
  const cssPath = path.join(__dirname, "css/editorial-v31.css");
  assert(fs.existsSync(cssPath), "Thiếu css/editorial-v31.css");
  const cssTxt = fs.readFileSync(cssPath, "utf8");
  assert(cssTxt.includes("--seal-red") && cssTxt.includes("--antique-gold"), "Thiếu bảng màu Son ấn triện / Vàng đồng");
  assert(cssTxt.includes("brightness(0.88)") && cssTxt.includes("first-letter") && cssTxt.includes("dotted var(--accent)"), "Thiếu giảm chói ảnh Dark / Drop Cap / gạch chấm thuật ngữ");
  assert(cssTxt.includes("prefers-reduced-motion"), "Thiếu hỗ trợ prefers-reduced-motion");
  assert(html.includes("./css/editorial-v31.css") && sw.includes("./css/editorial-v31.css"), "Chưa gắn css/editorial-v31.css vào index.html và sw.js");
  assert(html.includes("kd-quick-tools-bar"), "Thiếu dải công cụ thực địa nhanh 1 chạm");

  const sbUi = { ARTICLES, GLOSSARY, CASE_STUDIES };
  vm.createContext(sbUi);
  vm.runInContext(fs.readFileSync(path.join(__dirname, "js/sanitize.js"), "utf8"), sbUi);
  vm.runInContext(fs.readFileSync(path.join(__dirname, "js/search-vn.js"), "utf8"), sbUi);
  vm.runInContext(fs.readFileSync(path.join(__dirname, "js/ui-v31.js"), "utf8"), sbUi);
  const groups = sbUi.KhamDuUI31.buildGlobalSearchResults("huyen khong");
  assert(Array.isArray(groups) && groups.length >= 2, "Tìm kiếm toàn cục ⌘K không trả về đủ nhóm kết quả");
  return `editorial-v31.css · ⌘K Search (${groups.length} nhóm cho 'huyen khong') · Progress Bar · Quick Tools OK`;
});


// 16. Chống hồi quy 6 lỗi thực tế v31.1 (NaN%, thumb regex, ⌘K handlers, không trùng navbar/progress, CSS TTS, hp-note XSS)
check("16. Chống hồi quy 6 lỗi kiểm toán sâu (v31.1)", () => {
  // 16a. Đọc tiếp đọc đúng .pct (không NaN%)
  assert(!html.includes("Math.round(state.articleScroll[lastArt.id])"), "Vẫn còn lỗi NaN% trên thẻ Đọc tiếp");
  assert(html.includes("_r.pct"), "Thẻ Đọc tiếp chưa đọc _r.pct");

  // 16b. Thumbnail regex khớp cả 'assets/...' lẫn './assets/...'
  const sampleThumb = "assets/case-01.webp".replace(/^(?:\.\/)?assets\//, "./assets/thumbs/");
  assert(sampleThumb === "./assets/thumbs/case-01.webp", "Regex thumbnail sai");
  assert(html.includes("assets\\//, './assets/thumbs/'"), "renderArtGallery chưa dùng regex chuẩn cho assets/thumbs/");

  // 16c. ui-v31.js gọi đúng openTermSheet & openGalleryItemInLightbox và không tạo nút/thanh trùng
  const uiSrc = fs.readFileSync(path.join(__dirname, "js/ui-v31.js"), "utf8");
  assert(uiSrc.includes("openTermSheet(id)") && uiSrc.includes("openGalleryItemInLightbox(ART_GALLERY_CATALOG"), "ui-v31.js gọi sai tên hàm mở thuật ngữ/tranh");
  assert(!uiSrc.includes("openGlossarySheet") && !uiSrc.includes("openArtLightbox"), "ui-v31.js vẫn còn tên hàm không tồn tại");
  assert(!uiSrc.includes('bar.id = "kd-top-progress"') && !uiSrc.includes('btn.id = "kd-gsearch-trigger"'), "ui-v31.js vẫn chèn trùng nút/thanh trên navbar");

  // 16d. CSS không ghi đè #tts-player-card và không đặt z-index: 9998
  const cssTxt = fs.readFileSync(path.join(__dirname, "css/editorial-v31.css"), "utf8");
  assert(cssTxt.includes(".editorial-strip:not(#tts-player-card)") && !cssTxt.includes("z-index: 9998"), "editorial-v31.css vẫn còn lỗi TTS/z-index");

  // 16e. textarea #hp-note đã thoát ký tự HTML
  assert(html.includes('id="hp-note"') && html.includes("_esc(f.note"), "textarea #hp-note chưa thoát ký tự HTML");
  return "0 NaN% · 145 thumbs regex OK · ⌘K Term/Lightbox OK · 0 trùng navbar · TTS & hp-note OK";
});

// 17. Chống hồi quy toàn bộ lỗi Đợt 1 + Đợt 2 (v31.6)
check("17. Kiểm định Đợt 1 + Đợt 2 (v31.6): Lịch âm 2033, ⌘K hợp nhất, OLED, Zen, THUMB_ASSETS & WCAG", () => {
  // 17a. Lịch âm 2033 (tháng 11 nhuận) & biên tháng 12 nhuận
  const sbLun = { module: { exports: {} }, exports: {} };
  vm.createContext(sbLun);
  vm.runInContext(fs.readFileSync(path.join(__dirname, "js/lunar-vn.js"), "utf8"), sbLun);
  const L = sbLun.module.exports;
  assert(L.getLeapMonthOfYear(2033) === 11, `Năm 2033 phải nhuận tháng 11 (nhận ${L.getLeapMonthOfYear(2033)})`);
  assert(L.getLeapMonthOfYear(2034) === 0, `Năm 2034 không có tháng nhuận (nhận ${L.getLeapMonthOfYear(2034)})`);
  const s2034 = L.lunarToSolar(15, 11, 2033, 1);
  assert(s2034 && s2034.d === 5 && s2034.m === 1 && s2034.y === 2034, `15/11 nhuận 2033 lệch: ${JSON.stringify(s2034)}`);

  // 17b. Không còn xung đột Cmd/Ctrl+K trong index.html
  assert(html.includes("KhamDuUI31.openGlobalSearch()"), "openSpotlight chưa ủy quyền sang KhamDuUI31.openGlobalSearch");
  assert(!/e\.key\.toLowerCase\(\)\s*===\s*["']k["']/.test(html), "index.html vẫn còn listener Cmd/Ctrl+K trùng lặp");

  // 17c. OLED parity & Zen mode progress bar
  const oledIdx = html.indexOf('[data-theme="oled"] {');
  const rootIdx = html.indexOf(':root {');
  assert(oledIdx > rootIdx, '[data-theme="oled"] { phải đứng sau :root {');
  const oledBlock = html.slice(oledIdx, html.indexOf("}", oledIdx) + 1);
  assert(oledBlock.includes("--bad:") && oledBlock.includes("--ink-seal:") && oledBlock.includes("--shadow-sheet:"), '[data-theme="oled"] thiếu biến --bad / --ink-seal / --shadow-sheet');
  assert(html.includes('_curTh === "oled"'), "Lightbox chưa bật nút Giấy gốc cho OLED");
  assert(!html.includes('id="read-progress-wrap"') && !html.includes('id="kd-toast"'), "Vẫn còn #read-progress-wrap hoặc #kd-toast thừa");

  // 17d. Nhãn Đang đọc, thời lượng đọc, SW thumbnails
  assert(html.includes('card.querySelector("h3")'), "decorateLibraryResumeBadges chưa ưu tiên h3");
  assert(html.includes("art.readMinutes"), "getArticleEstimatedMins chưa ưu tiên art.readMinutes");
  assert(sw.includes("THUMB_ASSETS") && sw.includes("/assets/thumbs/"), "sw.js chưa cache 145 thumbnails trong MEDIA_CACHE");

  // 17e. CSS utilities, WCAG accent-solid, Zen bar, Popover & Tool Search
  const cssTxt = fs.readFileSync(path.join(__dirname, "css/editorial-v31.css"), "utf8");
  for (const tok of [".w-11", ".min-h-\\[210px\\]", ".bg-transparent", "--accent-solid", "#kd-term-popover", "body.zen-mode.in-article-view #read-progress-track"]) {
    assert(cssTxt.includes(tok), `editorial-v31.css thiếu ${tok}`);
  }
  const sbUi = { ARTICLES, GLOSSARY, CASE_STUDIES };
  vm.createContext(sbUi);
  vm.runInContext(fs.readFileSync(path.join(__dirname, "js/sanitize.js"), "utf8"), sbUi);
  vm.runInContext(fs.readFileSync(path.join(__dirname, "js/search-vn.js"), "utf8"), sbUi);
  vm.runInContext(fs.readFileSync(path.join(__dirname, "js/ui-v31.js"), "utf8"), sbUi);
  const toolGroups = sbUi.KhamDuUI31.buildGlobalSearchResults("la kinh", "tools");
  assert(toolGroups.length === 1 && toolGroups[0].items.some(it => it.type === "tool" && it.id === "compass"), "Tìm kiếm công cụ 'la kinh' thất bại");
  return "Lịch âm 2033 OK · ⌘K hợp nhất OK · OLED/Zen/Toast sạch · THUMB_ASSETS · WCAG & Hover Popover OK";
});

// 18. Kiểm định Đợt 3 (v31.6): Tách mô-đun ~126 KB, Slider Trước/Sau 16 Án lệ, Lối tắt trên đầu Thư viện & Bản in A4
check("18. Kiểm định Đợt 3 (v31.6): Tách mô-đun, Slider Trước/Sau, Lối tắt Thư viện & Bản in A4", () => {
  const newMods = ["data/star-combos.js", "data/plates-catalog.js", "data/gallery-catalog.js", "js/before-after.js"];
  for (const f of newMods) {
    assert(fs.existsSync(path.join(__dirname, f)), `Thiếu tệp mới ${f}`);
    assert(html.includes(`./${f}`), `index.html thiếu thẻ nạp ./${f}`);
    assert(sw.includes(`./${f}`), `sw.js CORE_ASSETS thiếu ./${f}`);
  }
  const htmlSizeKb = Math.round(Buffer.byteLength(html, "utf8") / 1024);
  assert(htmlSizeKb < 860, `index.html sau khi tách mô-đun vẫn lớn (${htmlSizeKb} KB >= 860 KB)`);

  // Slider Trước/Sau + mũi tên Bắc
  const r0 = mainJs.indexOf("function renderCaseDiagramSVG(type)");
  const r1 = mainJs.indexOf("\n    // ====", r0);
  const sbD = {};
  vm.createContext(sbD);
  vm.runInContext(mainJs.slice(r0, r1) + "\nthis.R = renderCaseDiagramSVG;", sbD);
  const baHtml = sbD.R("apt-xuyenduong");
  assert(baHtml.includes("kd-ba-stage") && baHtml.includes("kd-ba-range") && baHtml.includes("kd-ba-mode-btn"), "renderCaseDiagramSVG chưa xuất slider Trước/Sau");
  assert((baHtml.match(/class="north-arrow"/g) || []).length >= 2, "renderCaseDiagramSVG thiếu mũi tên Bắc");

  // Lối tắt thực địa nằm phía trên danh sách chương
  const libStart = html.indexOf("function renderReadLibrary()");
  const libEnd = html.indexOf("function renderArticleDetail()", libStart);
  const libFn = html.slice(libStart, libEnd);
  assert(libFn.indexOf("kd-quick-tools-bar") > 0 && libFn.indexOf("kd-quick-tools-bar") < libFn.indexOf("activeModules.map"), "kd-quick-tools-bar chưa đưa lên trên danh sách chương");

  // Lightbox raster split, badge guard, wealth/health describeNow & Bản in A4
  assert(html.includes("lbState.isRasterBA") && html.includes("KhamDuBA.applyLightboxSplit"), "Lightbox chưa kích hoạt cắt Trước/Sau cho ảnh raster");
  assert(html.includes(".lb-canvas > svg"), "CSS Lightbox phải dùng .lb-canvas > svg để không phóng to mũi tên Bắc");
  assert(!html.includes("sum.wealth.dir") && !html.includes("sum.health.dir"), "Vẫn còn lỗi sum.wealth.dir / sum.health.dir gây chữ undefined");
  const cssTxt = fs.readFileSync(path.join(__dirname, "css/editorial-v31.css"), "utf8");
  assert(cssTxt.includes("@page") && cssTxt.includes(".kd-a4-masthead") && cssTxt.includes(".kd-ba-stage"), "editorial-v31.css thiếu CSS Slider hoặc Bản in A4");
  assert(cssTxt.includes(".lb-canvas .case-north-badge") && cssTxt.includes("top: auto !important"), "editorial-v31.css thiếu bảo vệ .case-north-badge hoặc top: auto !important cho .kd-ba-north");
  return `index.html ${htmlSizeKb} KB · 4 mô-đun mới · Slider Trước/Sau · Lối tắt đầu Thư viện · A4 WYSIWYG OK`;
});

// 19. Kiểm định v31.7: Kiến trúc App-Shell cố định chống bung Navbar & mất Tabbar trên iOS PWA
check("19. Kiểm định v31.7: App-Shell (#app-shell / #app-scroll) chống bung Navbar & mất Tabbar iOS", () => {
  assert(html.includes('id="app-shell"') && html.includes('id="app-scroll"'), "index.html thiếu khung #app-shell hoặc #app-scroll");
  assert(html.includes("function getAppScrollTop()") && html.includes("function resetAppScroll()"), "Thiếu helper cuộn nội bộ getAppScrollTop / resetAppScroll");
  assert(!html.includes("nb.style.top = off"), "Vẫn còn mã lỗi nb.style.top = off trong initIOSFixedChromeGuard cũ");
  assert(!html.includes("#ios-navbar, #ios-tabbar {\n      -webkit-transform: translate3d(0, 0, 0);"), "Vẫn còn hack translate3d gây lệch backdrop-filter trên iOS");
  const backStart = html.indexOf('document.getElementById("nav-back-btn").addEventListener("click"');
  const backBlock = html.slice(backStart, backStart + 360);
  assert(backBlock.includes("resetAppScroll()") && backBlock.includes("saveState()"), "#nav-back-btn chưa gọi resetAppScroll() và saveState()");
  const cssTxt = fs.readFileSync(path.join(__dirname, "css/editorial-v31.css"), "utf8");
  assert(cssTxt.includes("#app-shell {") && cssTxt.includes("#app-scroll {") && cssTxt.includes("overflow: visible !important;"), "editorial-v31.css thiếu CSS App-Shell hoặc @media print override");
  return "App-Shell fixed · #app-scroll · gỡ syncVV/translate3d · resetAppScroll OK";
});

// 20. Kiểm định Gói A (v32.0): Mặt Bằng đa giác/ghim, Trạch Nhật 12 Giờ + .ics, Đổi Vận 8↔9 & Lỗ Ban 2D/3D
check("20. Kiểm định Gói A (v32.0): Mặt Bằng đa giác/ghim, Trạch Nhật 12 Giờ + .ics, Đổi Vận 8↔9 & Lỗ Ban 2D/3D", () => {
  const tpPath = path.join(__dirname, "js/tools-pro.js");
  assert(fs.existsSync(tpPath), "Thiếu tệp js/tools-pro.js");
  assert(html.includes("./js/tools-pro.js"), "index.html thiếu thẻ nạp ./js/tools-pro.js");
  assert(sw.includes("./js/tools-pro.js"), "sw.js CORE_ASSETS thiếu ./js/tools-pro.js");
  const htmlSizeKb = Math.round(Buffer.byteLength(html, "utf8") / 1024);
  assert(htmlSizeKb < 860, `index.html vượt ngưỡng 860 KB (${htmlSizeKb} KB)`);

  const engStart = mainJs.indexOf("const QUAI_INFO =");
  const engEnd = mainJs.indexOf("const NON_SUPERSTITION_MYTHS =", engStart);
  const sb = {};
  vm.createContext(sb);
  vm.runInContext(
    fs.readFileSync(path.join(__dirname, "js/sanitize.js"), "utf8") + "\n" +
    fs.readFileSync(tpPath, "utf8") + "\n" +
    mainJs.slice(engStart, engEnd) + "\n" +
    "this.TP = KhamDuToolsPro; this.calcFlyingStarChart = calcFlyingStarChart; this.calcQuaiMenh = calcQuaiMenh; this.evalTrachNhatDay = evalTrachNhatDay; this.evalLoBan = evalLoBan; this.LOBAN_RULERS = LOBAN_RULERS; this.TN_STEMS = TN_STEMS; this.TN_BRANCHES = TN_BRANCHES; this.MT_TO_BRANCH = MT_TO_BRANCH; this.getMountainByDeg = getMountainByDeg;",
    sb
  );
  const TP = sb.TP;
  assert(TP, "Không nạp được KhamDuToolsPro trong Node VM");

  // 20a. L-shape polygon centroid & missing corner detection
  const lPoly = [
    { x: 0.2, y: 0.2 }, { x: 0.8, y: 0.2 }, { x: 0.8, y: 0.5 },
    { x: 0.5, y: 0.5 }, { x: 0.5, y: 0.8 }, { x: 0.2, y: 0.8 }
  ];
  const cen = TP.computePolygonCentroid(lPoly);
  assert(cen && cen.cx < 0.48 && cen.cy < 0.48, `Tâm L-shape lệch: ${JSON.stringify(cen)}`);
  const miss = TP.analyzeMissingCorners(lPoly, { x: 0.5, y: 0.5 }, 0, 4 / 3);
  assert(miss && !miss.isRegular && miss.missing.length >= 1, "Không phát hiện cung khuyết cho nhà chữ L");

  // 20b. Evaluate all 5 pin types including Trung Cung (gua=5) & outer sector
  const chart = sb.calcFlyingStarChart(9, 180, 2026, "ha-quai", 0);
  const qm = sb.calcQuaiMenh(1993, "male", 6, 15);
  const center = { x: 0.5, y: 0.5 };
  for (const k of ["door", "kitchen", "altar", "bed", "wc"]) {
    const evC = TP.evaluateFloorPlanPin(k, { x: 0.5, y: 0.5 }, center, 0, 0.92, chart, qm, sb.getMountainByDeg, 4 / 3);
    assert(evC && evC.gua === 5 && evC.badge && evC.summary, `Ghim ${k} tại Trung Cung lỗi`);
    const evO = TP.evaluateFloorPlanPin(k, { x: 0.5, y: 0.8 }, center, 0, 0.92, chart, qm, sb.getMountainByDeg, 4 / 3);
    assert(evO && evO.gua !== 5 && evO.dir === "Nam", `Ghim ${k} phía Nam lỗi: ${evO && evO.dir}`);
  }

  // 20c. 12 Canh Giờ on Giáp Tý day (Tọa Tý, 1990)
  const hrs = TP.evalTrachNhatHours({ canChi: "Giáp Tý" }, "Tý", 1990, sb.TN_STEMS, sb.TN_BRANCHES, sb.MT_TO_BRANCH);
  assert(hrs.length === 12 && hrs[0].canChi === "Giáp Tý", "Giờ đầu ngày Giáp Tý phải là Giáp Tý");
  const hdIdx = hrs.filter(h => h.isHoangDao).map(h => h.idx).join(",");
  assert(hdIdx === "0,1,3,6,8,9", `6 giờ Hoàng Đạo ngày Tý sai: ${hdIdx}`);
  assert(hrs[6].xungToa === true && hrs[6].status === "bad", "Giờ Ngọ phải phạm Xung Tọa Tý");

  // 20d. Cross-month finder & RFC 5545 .ics
  const found = TP.findNextGoodDays(2026, 12, 1, "Tý", 1993, "nhap-trach", sb.evalTrachNhatDay, 3);
  assert(found && (found.good.length >= 1 || found.ok.length >= 1), "findNextGoodDays không tìm được ngày");
  const sampleDay = (found.good[0] || found.ok[0]);
  const ics = TP.buildTrachNhatICS(sampleDay, hrs[5], "Mùng 1 tháng 11", "Nhập trạch", "Tý", 1993);
  assert(ics.includes("BEGIN:VCALENDAR") && ics.includes("BEGIN:VEVENT") && ics.includes("VALARM") && ics.includes("END:VCALENDAR"), ".ics thiếu khối chuẩn RFC 5545");

  // 20e. Period Shift 8 <-> 9 & Lo Ban SVG tape
  const shift = TP.comparePeriodShift(8, 180, "ha-quai", sb.calcFlyingStarChart);
  assert(shift.oldChart.period === 8 && shift.newChart.period === 9 && shift.headline && shift.detail, "comparePeriodShift lỗi");
  const tape = TP.renderLoBanTapeSVG(810, sb.LOBAN_RULERS, sb.evalLoBan);
  assert(tape.startsWith("<svg"), "renderLoBanTapeSVG không trả về thẻ <svg");
  const opt = TP.findNearestGoodLoBan(830, sb.evalLoBan, sb.LOBAN_RULERS, 0);
  assert(opt && opt.best.length >= 1, "findNearestGoodLoBan không gợi ý được mốc");

  return `index.html ${htmlSizeKb} KiB · L-shape/5 ghim · 12 giờ Hoàng Đạo & .ics · Đổi Vận 8↔9 · Tape Lỗ Ban OK`;
});


// 21. Kiểm định Gói C (v33.0): Tách 3 mô-đun cốt lõi, QR ISO/IEC 18004 offline, Hồ sơ Hợp nhất + A4 & Scroll Memory
check("21. Kiểm định Gói C (v33.0): Modular extraction, QR ISO 18004 offline, Hồ sơ Hợp nhất & Scroll Memory", () => {
  const newMods = ["js/icons-offline.js", "js/fengshui-engine.js", "js/diagrams-svg.js", "js/qr-offline.js", "js/home-dossier.js"];
  for (const f of newMods) {
    assert(fs.existsSync(path.join(__dirname, f)), `Thiếu tệp Gói C: ${f}`);
    assert(html.includes(`./${f}`), `index.html thiếu thẻ nạp ./${f}`);
    assert(sw.includes(`./${f}`), `sw.js CORE_ASSETS thiếu ./${f}`);
  }
  const htmlSizeKb = Math.round(Buffer.byteLength(html, "utf8") / 1024);
  assert(htmlSizeKb < 780, `index.html sau Gói C vẫn lớn (${htmlSizeKb} KiB >= 780 KiB)`);

  // 21a. Kiểm tra 0 thiếu biểu tượng Lucide trong icons-offline.js
  const sbIc = {};
  vm.createContext(sbIc);
  vm.runInContext(fs.readFileSync(path.join(__dirname, "js/icons-offline.js"), "utf8"), sbIc);
  const iconKeys = new Set(Object.keys(sbIc.lucide.ICONS || {}));
  const usedIcons = new Set();
  for (const m of fullText.matchAll(/data-lucide="([a-z0-9-]+)"/g)) usedIcons.add(m[1]);
  const missingIcons = [...usedIcons].filter(k => !iconKeys.has(k));
  assert(missingIcons.length === 0, `Thiếu biểu tượng Lucide offline: ${missingIcons.join(", ")}`);

  // 21b. QR ISO/IEC 18004 (finder + timing + SVG + over-capacity guard)
  const sbQr = {};
  vm.createContext(sbQr);
  vm.runInContext(
    fs.readFileSync(path.join(__dirname, "js/sanitize.js"), "utf8") + "\n" +
    fs.readFileSync(path.join(__dirname, "js/qr-offline.js"), "utf8"),
    sbQr
  );
  const QR = sbQr.KhamDuQR;
  const checkFinder = (m, r0, c0) => {
    for (let r = 0; r < 7; r++) {
      for (let c = 0; c < 7; c++) {
        const exp = (r === 0 || r === 6 || c === 0 || c === 6 || (r >= 2 && r <= 4 && c >= 2 && c <= 4));
        if (Boolean(m[r0 + r][c0 + c]) !== exp) return false;
      }
    }
    return true;
  };
  const qUrl = QR.encode("https://khamdu.vn/?deg=180&p=9", "M");
  assert(qUrl && qUrl.version >= 1 && qUrl.ecc === "M", "QR URL ngắn lỗi");
  assert(checkFinder(qUrl.modules, 0, 0) && checkFinder(qUrl.modules, 0, qUrl.size - 7) && checkFinder(qUrl.modules, qUrl.size - 7, 0), "Finder pattern QR URL lỗi");
  assert(qUrl.modules[6][8] === true && qUrl.modules[6][9] === false && qUrl.modules[8][6] === true, "Timing pattern QR URL lỗi");
  const svgUrl = QR.toSVG(qUrl);
  assert(svgUrl.startsWith("<svg") && svgUrl.endsWith("</svg>"), "QR toSVG lỗi");

  // Verify ISO/IEC 18004 V1–V25 matrix codeword math for both L and M
  for (let v = 1; v <= 25; v++) {
    const mx = QR.makeEmptyMatrix(v);
    let unreserved = 0;
    for (let r = 0; r < mx.size; r++) {
      for (let c = 0; c < mx.size; c++) if (!mx.reserved[r][c]) unreserved++;
    }
    const totalCw = Math.floor(unreserved / 8);
    for (const ecc of ["L", "M"]) {
      const [tblTotal, ecPerBlk, g1B, g1D, g2B, g2D] = QR.EC_TABLE[ecc][v];
      assert(totalCw === tblTotal, `QR V${v}-${ecc} totalCw=${totalCw} != table=${tblTotal}`);
      const calcTotal = g1B * g1D + g2B * g2D + ecPerBlk * (g1B + g2B);
      assert(calcTotal === tblTotal, `QR V${v}-${ecc} block sum=${calcTotal} != table=${tblTotal}`);
    }
  }
  const kd28Payload = "KD28:" + "A".repeat(425);
  const qKd = QR.encode(kd28Payload, "L");
  assert(qKd && qKd.version <= 15 && qKd.ecc === "L", "QR KD28 ~430B lỗi");
  assert(checkFinder(qKd.modules, 0, 0) && checkFinder(qKd.modules, 0, qKd.size - 7) && checkFinder(qKd.modules, qKd.size - 7, 0), "Finder pattern QR KD28 lỗi");
  const qBig = QR.encode("B".repeat(1000), "L");
  assert(qBig && qBig.version === 22 && qBig.ecc === "L", `QR 1000B kỳ vọng V22-L, nhận V${qBig && qBig.version}-${qBig && qBig.ecc}`);
  assert(checkFinder(qBig.modules, 0, 0) && checkFinder(qBig.modules, 0, qBig.size - 7) && checkFinder(qBig.modules, qBig.size - 7, 0), "Finder pattern QR 1000B lỗi");
  assert(QR.encode("X".repeat(1274), "L") === null, "QR vượt 1273 byte phải trả về null");

  // 21c. KhamDuDossier (XSS escape, auto-suggest, strip & A4 HTML)
  const sbDos = {};
  vm.createContext(sbDos);
  vm.runInContext(
    fs.readFileSync(path.join(__dirname, "js/sanitize.js"), "utf8") + "\n" +
    fs.readFileSync(path.join(__dirname, "js/home-dossier.js"), "utf8"),
    sbDos
  );
  const DOS = sbDos.KhamDuDossier;
  const xssHome = DOS.normalizeDossierFields({
    id: "h1",
    name: "<script>alert(1)</script>",
    checklistDone: ["a1"],
    todos: [{ id: "t1", text: "<img src=x onerror=alert(1)>", priority: "high", done: false }]
  });
  const sug = DOS.suggestRemediationTodos(
    xssHome,
    { items: [{ id: "a1", weight: 10, fix: "X" }, { id: "a2", weight: 10, tiers: { free: "Mở thoáng cửa sổ" } }] },
    ["a1"],
    [{ label: "Bếp", dir: "Tây Bắc", tone: "bad", badge: "Kỵ", summary: "Hỏa khắc Kim. Cần xử lý." }],
    { isRegular: false, missing: [{ dir: "Đông Bắc", missingPct: 24, severity: "high", remedy: "Tăng sáng" }] }
  );
  assert(sug.length === 3, `suggestRemediationTodos lệch số lượng: ${sug.length}`);
  const strip = DOS.renderHomeDossierStripHTML(xssHome, { total: 80, loanScore: 55, hkScore: 17, btScore: 8 }, { items: [{ id: "a1" }] });
  assert(!strip.includes("<img src=x") && strip.includes("data-hp-fp-slot") && strip.includes("70 Loan Đầu"), "Strip Hồ sơ lỗi hoặc hổng XSS");
  const a4 = DOS.renderA4UnifiedDossierHTML({
    houseName: xssHome.name,
    todos: xssHome.todos,
    floorplanRec: { dataUrl: "data:image/png;base64,AA==" },
    pinEvals: [],
    missingInfo: null
  });
  assert(!a4.includes("<script>") && !a4.includes("<img src=x") && a4.includes("Kế Hoạch Hóa Giải"), "A4 Unified Dossier lỗi hoặc hổng XSS");

  // 21d. Scroll Memory, ?sync=, QR buttons & CSS fadeOnly
  for (const tok of ["_listScrollMem", 'qs.get("sync")', "qr-van9-btn", "qr-sync-code-btn", "encodeCompactSyncCodeForQR"]) {
    assert(html.includes(tok), `index.html thiếu Gói C hook: ${tok}`);
  }
  const cssTxt = fs.readFileSync(path.join(__dirname, "css/editorial-v31.css"), "utf8");
  assert(cssTxt.includes("@keyframes fadeOnly") && cssTxt.includes(".kd-gc-qr-frame"), "editorial-v31.css thiếu fadeOnly hoặc .kd-gc-qr-frame");

  return `index.html ${htmlSizeKb} KiB · 0 thiếu icon (${iconKeys.size}) · QR V${qUrl.version}-M / V${qKd.version}-L OK · Dossier/A4 XSS-safe · Scroll Mem & fadeOnly OK`;
});

console.log(`\n=== KẾT QUẢ: ${passed}/${passed + failed} ĐẠT${failed ? ` · ${failed} LỖI` : " · SẴN SÀNG PHÁT HÀNH"} ===`);
if (failed > 0) process.exit(1);
