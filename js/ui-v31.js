// Kham Dư v33.0 — Command Palette Hợp Nhất (⌘K / Ctrl+K / /), Hover Preview Thuật ngữ & Edge-Fade (100% Offline)
(function (global) {
  "use strict";

  const esc = (s) => (global.KhamDuSanitize ? global.KhamDuSanitize.escHtml(s) : String(s == null ? "" : s)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;"));
  const match = (text, q) => (global.KhamDuSearch ? global.KhamDuSearch.matchVN(text, q) : String(text || "").toLowerCase().includes(String(q || "").toLowerCase()));

  const TOOLS_CATALOG = [
    { id: "compass", title: "La Kinh Cảm biến", sub: "Đo độ số hướng nhà thực địa theo Bắc từ", tag: "Công cụ" },
    { id: "van9", title: "Tinh Bàn Huyền Không", sub: "Lập Tinh Bàn 24 Sơn Vận 9, Lưu Niên & Thành Môn", tag: "Công cụ" },
    { id: "quai", title: "Quái Mệnh & Bát Trạch", sub: "Tính cung mệnh theo Lập Xuân & so sánh gia đình", tag: "Công cụ" },
    { id: "loban", title: "Thước Lỗ Ban 3 Hệ", sub: "Tra cứu 52.2 cm, 42.9 cm & 38.8 cm (Thông thủy / Phủ bì)", tag: "Công cụ" },
    { id: "floorplan", title: "Mặt Bằng & Áp Lưới", sub: "Xoay/lật mặt bằng, đặt tâm Thái Cực & xuất PNG", tag: "Công cụ" },
    { id: "trachnhat", title: "Trạch Nhật & Lịch Âm", sub: "Chọn ngày cát 12 Trực & đổi Dương ↔ Âm offline", tag: "Công cụ" },
    { id: "audit", title: "Trợ lý Khám Nhà 5 Bước", sub: "Chấm điểm 70/20/10 & xuất báo cáo chuẩn in A4", tag: "Công cụ" },
    { id: "gallery", title: "Thư viện 145 Tranh", sub: "Duyệt trọn bộ 145 bản vẽ mực-nước kiến trúc", tag: "Công cụ" },
  ];

  const SCOPES = [
    ["all", "Tất cả"],
    ["tools", "Công cụ"],
    ["chapters", "Chương"],
    ["glossary", "Thuật ngữ"],
    ["cases", "Án lệ"],
    ["compare", "Đối chiếu"],
    ["plates", "145 Tranh"],
    ["notes", "Ghi chú & Nhà"],
  ];

  const SUGGEST_CHIPS = ["Vận 9", "Ngũ Hoàng", "Lập Xuân", "Lộ Xung", "Lỗ Ban", "Giếng trời", "Minh Tài Vị", "Trạch Nhật"];

  let currentScope = "all";
  let activeIdx = -1;
  let lastFocusedEl = null;

  function highlightMatch(text, rawQuery) {
    const safe = esc(text);
    const q = String(rawQuery || "").trim();
    if (!q) return safe;
    const escaped = q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    try {
      return safe.replace(new RegExp("(" + escaped + ")", "gi"), '<mark class="kd-gs-hl">$1</mark>');
    } catch (_) {
      return safe;
    }
  }

  function makeGroupTitle(label, shown, total) {
    return total > shown ? `${label} (${shown} / ${total})` : `${label} (${total})`;
  }

  function buildGlobalSearchResults(query, scope) {
    const q = String(query || "").trim();
    const sc = scope || "all";
    const allow = (name) => sc === "all" || sc === name;
    const groups = [];

    // 1. Công cụ thực địa (hiển thị khi có từ khóa khớp hoặc đang lọc tab Công cụ)
    if ((q && allow("tools")) || sc === "tools") {
      const allHits = TOOLS_CATALOG.filter((t) => !q || match(t.title + " " + t.sub + " " + t.id, q));
      if (allHits.length) {
        const cap = sc === "tools" ? 8 : 4;
        const shown = allHits.slice(0, cap);
        groups.push({
          title: makeGroupTitle("Công cụ thực địa", shown.length, allHits.length),
          items: shown.map((t) => ({ type: "tool", id: t.id, title: t.title, sub: t.sub, tag: t.tag })),
        });
      }
    }

    // 2. Chương học
    if (allow("chapters") && typeof ARTICLES !== "undefined" && Array.isArray(ARTICLES)) {
      const allHits = ARTICLES.filter((a) => {
        if (!q) return true;
        if (match((a.number || "") + " " + (a.title || "") + " " + (a.subtitle || "") + " " + (a.summary || ""), q)) return true;
        const secTxt = (a.sections || []).map((s) => (s.heading || "") + " " + (s.paragraphs || []).join(" ")).join(" ");
        return match(secTxt, q);
      });
      if (allHits.length) {
        const cap = sc === "chapters" ? 21 : (q ? 6 : 4);
        const shown = allHits.slice(0, cap);
        groups.push({
          title: makeGroupTitle("Chương học", shown.length, allHits.length),
          items: shown.map((a) => ({
            type: "article",
            id: a.id,
            title: `${a.number} · ${a.title}`,
            sub: a.subtitle || a.module || "",
            tag: `${a.readMinutes}p`,
          })),
        });
      }
    }

    // 3. Từ điển thuật ngữ
    if (allow("glossary") && typeof GLOSSARY !== "undefined" && GLOSSARY && typeof GLOSSARY === "object") {
      const allHits = Object.entries(GLOSSARY).filter(([_, v]) =>
        !q ||
        match((v.term || "") + " " + (v.short || "") + " " + (v.detail || "") + " " + (v.etymology || "") + " " + (v.example || ""), q) ||
        (v.han && v.han.includes(q))
      );
      if (allHits.length) {
        const cap = sc === "glossary" ? 20 : (q ? 6 : 4);
        const shown = allHits.slice(0, cap);
        groups.push({
          title: makeGroupTitle("Từ điển thuật ngữ", shown.length, allHits.length),
          items: shown.map(([k, v]) => ({
            type: "term",
            id: k,
            title: v.han ? `${v.term} (${v.han})` : v.term,
            sub: v.short || v.category || "",
            tag: v.category || "Thuật ngữ",
          })),
        });
      }
    }

    // 4. Án lệ thực chiến
    if (allow("cases") && typeof CASE_STUDIES !== "undefined" && Array.isArray(CASE_STUDIES)) {
      const allHits = CASE_STUDIES.filter((c) => {
        if (!q) return true;
        const stepsTxt = Array.isArray(c.steps) ? c.steps.map((s) => s.text || "").join(" ") : "";
        return match((c.code || "") + " " + (c.title || "") + " " + (c.summary || "") + " " + (c.era || "") + " " + stepsTxt, q);
      });
      if (allHits.length) {
        const cap = sc === "cases" ? 16 : (q ? 4 : 2);
        const shown = allHits.slice(0, cap);
        groups.push({
          title: makeGroupTitle("Án lệ thực chiến", shown.length, allHits.length),
          items: shown.map((c) => ({
            type: "case",
            id: c.id,
            title: c.code ? `${c.code} · ${c.title}` : c.title,
            sub: c.summary || c.era || "",
            tag: "Án lệ",
          })),
        });
      }
    }

    // 5. Đối chiếu đa phái
    if (allow("compare") && typeof SCHOOL_COMPARE !== "undefined" && Array.isArray(SCHOOL_COMPARE)) {
      const allHits = SCHOOL_COMPARE.filter((t) =>
        !q || match((t.title || "") + " " + (t.subtitle || "") + " " + (t.priority || "") + " " + ((t.loanDau && t.loanDau.core) || "") + " " + ((t.batTrach && t.batTrach.core) || "") + " " + ((t.huyenKhong && t.huyenKhong.core) || ""), q)
      );
      if (allHits.length) {
        const cap = sc === "compare" ? 12 : (q ? 4 : 2);
        const shown = allHits.slice(0, cap);
        groups.push({
          title: makeGroupTitle("Đối chiếu đa phái", shown.length, allHits.length),
          items: shown.map((t) => ({
            type: "compare",
            id: t.id,
            title: t.title,
            sub: t.subtitle || "",
            tag: "Đối chiếu",
          })),
        });
      }
    }

    // 6. Thư viện 145 Tranh
    if (allow("plates") && typeof ART_GALLERY_CATALOG !== "undefined" && Array.isArray(ART_GALLERY_CATALOG)) {
      const allHits = ART_GALLERY_CATALOG.filter((p) =>
        !q || match((p.title || "") + " " + (p.caption || "") + " " + (p.catLabel || ""), q)
      );
      if (allHits.length) {
        const cap = sc === "plates" ? 16 : (q ? 4 : 2);
        const shown = allHits.slice(0, cap);
        groups.push({
          title: makeGroupTitle("Thư viện 145 Tranh", shown.length, allHits.length),
          items: shown.map((p) => ({
            type: "plate",
            id: p.src,
            title: p.title,
            sub: p.caption || p.catLabel || "",
            tag: p.catLabel || "Tranh",
          })),
        });
      }
    }

    // 7. Ghi chú & Hồ sơ Nhà
    if (allow("notes") && typeof state !== "undefined" && state) {
      const noteHits = Object.entries(state.notes || {})
        .filter(([_, txt]) => txt && (!q || match(txt, q)))
        .map(([id, txt]) => {
          const art = (typeof ARTICLES !== "undefined" && Array.isArray(ARTICLES)) ? ARTICLES.find((a) => a.id === id) : null;
          return { type: "article", id, title: `Ghi chú · ${art ? art.number + " " + art.title : id}`, sub: String(txt), tag: "Ghi chú" };
        });
      const homeHits = (Array.isArray(state.homeProfiles) ? state.homeProfiles : [])
        .filter((hp) => !q || match((hp.name || "") + " " + (hp.ownerName || "") + " " + (hp.note || ""), q))
        .map((hp) => ({ type: "home", id: hp.id, title: `Hồ sơ Nhà · ${hp.name}`, sub: hp.note || `Vận ${hp.period} · ${hp.deg}°`, tag: "Hồ sơ" }));
      const combined = [...homeHits, ...noteHits];
      if (combined.length) {
        const cap = sc === "notes" ? 20 : 4;
        const shown = combined.slice(0, cap);
        groups.push({
          title: makeGroupTitle("Ghi chú & Hồ sơ Nhà", shown.length, combined.length),
          items: shown,
        });
      }
    }

    return groups;
  }

  function syncScopeButtons() {
    document.querySelectorAll(".kd-gs-scope-btn").forEach((b) => {
      const act = b.dataset.gsScope === currentScope;
      b.classList.toggle("active", act);
      b.setAttribute("aria-pressed", String(act));
    });
  }

  function setActiveItem(nextIdx) {
    const items = Array.from(document.querySelectorAll("#kd-gsearch-results .kd-gs-item"));
    if (!items.length) {
      activeIdx = -1;
      return;
    }
    if (nextIdx < 0) nextIdx = items.length - 1;
    if (nextIdx >= items.length) nextIdx = 0;
    activeIdx = nextIdx;
    items.forEach((el, i) => {
      const isAct = i === activeIdx;
      el.classList.toggle("is-active", isAct);
      el.setAttribute("aria-selected", String(isAct));
      if (isAct && typeof el.scrollIntoView === "function") {
        el.scrollIntoView({ block: "nearest" });
      }
    });
  }

  function renderGlobalSearch(query) {
    const box = document.getElementById("kd-gsearch-results");
    if (!box) return;
    const rawQ = String(query || "").trim();
    syncScopeButtons();
    activeIdx = -1;

    let suggestHtml = "";
    if (!rawQ && currentScope === "all") {
      suggestHtml = `
        <div class="pt-2 pb-1 px-1 space-y-2">
          <div class="kd-gs-group-title" style="padding: 4px 2px 0;">Gợi ý nhanh</div>
          <div class="flex flex-wrap gap-1.5">
            ${SUGGEST_CHIPS.map((c) => `<button type="button" class="kd-gs-chip" data-gs-chip="${esc(c)}">${esc(c)}</button>`).join("")}
          </div>
          <div class="kd-gs-group-title" style="padding: 8px 2px 0;">Lối tắt công cụ</div>
          <div class="kd-quick-tools-bar" style="padding-bottom: 4px;">
            ${TOOLS_CATALOG.slice(0, 4).map((t) => `<button type="button" class="kd-gs-item" data-gs-type="tool" data-gs-id="${esc(t.id)}" style="justify-content:center;padding:8px 6px;border-color:var(--border-hairline);background:var(--bg-subtle);"><span class="text-[11.5px] font-bold truncate" style="color:var(--text-primary);">${esc(t.title.replace(" Cảm biến", "").replace(" Huyền Không", "").replace(" & Bát Trạch", "").replace(" 3 Hệ", ""))}</span></button>`).join("")}
          </div>
        </div>
      `;
    }

    const groups = buildGlobalSearchResults(rawQ, currentScope);
    if (!groups.length) {
      box.innerHTML = suggestHtml + `<div class="py-10 text-center text-[13px]" style="color: var(--text-tertiary);">Không tìm thấy kết quả phù hợp với “${esc(rawQ)}”. Thử gõ không dấu (vd: <em>huyen khong</em>, <em>lo ban</em>, <em>gieng troi</em>).</div>`;
      return;
    }

    box.innerHTML = suggestHtml + groups.map((g) => `
      <div class="kd-gs-group-title">${esc(g.title)}</div>
      ${g.items.map((it) => `
        <button type="button" class="kd-gs-item" role="option" aria-selected="false" data-gs-type="${esc(it.type)}" data-gs-id="${esc(it.id)}" data-gs-title="${esc(it.title)}">
          <div class="min-w-0">
            <div class="text-[13.5px] font-bold truncate" style="color: var(--text-primary);">${highlightMatch(it.title, rawQ)}</div>
            <div class="text-[11.5px] truncate mt-0.5" style="color: var(--text-secondary);">${highlightMatch(it.sub, rawQ)}</div>
          </div>
          <span class="text-[10.5px] font-bold px-2 py-0.5 rounded-full shrink-0" style="background: var(--bg-muted); color: var(--text-secondary);">${esc(it.tag)}</span>
        </button>
      `).join("")}
    `).join("");

    if (rawQ) setActiveItem(0);
  }

  function openGlobalSearch(initialScope) {
    const ov = document.getElementById("kd-gsearch-overlay");
    if (!ov) return;
    if (document.querySelector(".ios-sheet.open") && typeof closeAllSheets === "function") {
      closeAllSheets(false);
    }
    hideTermPopover();
    lastFocusedEl = document.activeElement;
    if (initialScope) currentScope = initialScope;
    ov.classList.add("open");
    document.documentElement.classList.add("sheet-scroll-lock");
    document.body.classList.add("sheet-scroll-lock");
    const inp = document.getElementById("kd-gsearch-input");
    if (inp) {
      renderGlobalSearch(inp.value);
      setTimeout(() => {
        inp.focus();
        inp.select();
      }, 20);
    } else {
      renderGlobalSearch("");
    }
    refreshScrollFades();
  }

  function closeGlobalSearch(restoreFocus) {
    const ov = document.getElementById("kd-gsearch-overlay");
    if (!ov || !ov.classList.contains("open")) return;
    ov.classList.remove("open");
    if (!document.querySelector(".ios-sheet.open")) {
      document.documentElement.classList.remove("sheet-scroll-lock");
      document.body.classList.remove("sheet-scroll-lock");
    }
    if (restoreFocus !== false && lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      try { lastFocusedEl.focus(); } catch (_) {}
      lastFocusedEl = null;
    }
  }

  function runTool(t) {
    if (t === "audit" && typeof openAuditWizard === "function") {
      openAuditWizard();
    } else if (t === "gallery" && typeof openArtGallerySheet === "function") {
      openArtGallerySheet();
    } else if (t === "compass") {
      if (typeof openLiveCompassSheet === "function") openLiveCompassSheet();
      else if (typeof openSheet === "function") openSheet("compass-sheet");
    } else if (typeof state !== "undefined") {
      state.tab = "tools";
      state.articleId = null;
      state.toolSubTab = t === "fs" ? "van9" : t;
      if (typeof saveState === "function") saveState();
      if (typeof render === "function") render();
      if (typeof global.scrollAppTo === "function") global.scrollAppTo(0, false); else window.scrollTo(0, 0);
    }
  }

  function activateSearchItem(item) {
    if (!item) return;
    const type = item.dataset.gsType;
    const id = item.dataset.gsId;
    closeGlobalSearch(false);
    if (type === "article" && typeof state !== "undefined") {
      state.tab = "read";
      state.readSubTab = "chapters";
      state.articleId = id;
      state.lastArticleId = id;
      if (typeof saveState === "function") saveState();
      if (typeof render === "function") render();
      if (typeof global.scrollAppTo === "function") global.scrollAppTo(0, false); else window.scrollTo(0, 0);
    } else if (type === "term" && typeof openTermSheet === "function") {
      openTermSheet(id);
    } else if (type === "case" && typeof state !== "undefined") {
      state.tab = "read";
      state.articleId = null;
      state.readSubTab = "cases";
      state.caseFilter = "Tất cả";
      state.openCaseId = id;
      if (typeof saveState === "function") saveState();
      if (typeof render === "function") render();
      if (typeof global.scrollAppTo === "function") global.scrollAppTo(0, false); else window.scrollTo(0, 0);
    } else if (type === "compare" && typeof state !== "undefined") {
      state.tab = "read";
      state.articleId = null;
      state.readSubTab = "compare";
      state.compareTopicId = id;
      if (typeof saveState === "function") saveState();
      if (typeof render === "function") render();
      if (typeof global.scrollAppTo === "function") global.scrollAppTo(0, false); else window.scrollTo(0, 0);
    } else if (type === "home" && typeof state !== "undefined") {
      state.tab = "saved";
      state.articleId = null;
      state.savedSubTab = "homes";
      if (typeof saveState === "function") saveState();
      if (typeof render === "function") render();
      if (typeof global.scrollAppTo === "function") global.scrollAppTo(0, false); else window.scrollTo(0, 0);
    } else if (type === "plate" && typeof openGalleryItemInLightbox === "function" && typeof ART_GALLERY_CATALOG !== "undefined") {
      const idx = ART_GALLERY_CATALOG.findIndex((p) => p.src === id);
      if (idx >= 0) openGalleryItemInLightbox(ART_GALLERY_CATALOG, idx);
    } else if (type === "tool") {
      runTool(id);
    }
  }

  // Desktop Term Hover Preview Popover
  let popoverTimer = null;
  let activeTermEl = null;

  function ensureTermPopover() {
    let pop = document.getElementById("kd-term-popover");
    if (!pop) {
      pop = document.createElement("div");
      pop.id = "kd-term-popover";
      pop.setAttribute("role", "tooltip");
      document.body.appendChild(pop);
    }
    return pop;
  }

  function showTermPopover(el) {
    if (!el || typeof GLOSSARY === "undefined" || !GLOSSARY) return;
    const key = el.dataset.term;
    const g = key ? GLOSSARY[key] : null;
    if (!g) return;
    const pop = ensureTermPopover();
    pop.innerHTML = `
      <div class="kd-tp-head">
        <span class="kd-tp-term">${esc(g.term)}</span>
        ${g.han ? `<span class="kd-tp-han">${esc(g.han)}</span>` : ""}
      </div>
      <div class="kd-tp-body">${esc(g.short || g.detail || "")}</div>
      <div class="kd-tp-hint">Bấm để xem chi tiết &amp; trích dẫn →</div>
    `;
    pop.classList.add("open");
    const rect = el.getBoundingClientRect();
    const popRect = pop.getBoundingClientRect();
    const vw = window.innerWidth || 1280;
    let left = rect.left + rect.width / 2 - popRect.width / 2;
    left = Math.max(10, Math.min(vw - popRect.width - 10, left));
    let top = rect.top - popRect.height - 10;
    if (top < 64) top = rect.bottom + 8;
    pop.style.left = `${Math.round(left)}px`;
    pop.style.top = `${Math.round(top)}px`;
  }

  function hideTermPopover() {
    clearTimeout(popoverTimer);
    popoverTimer = null;
    if (activeTermEl && activeTermEl.dataset.kdTitleBackup) {
      activeTermEl.setAttribute("title", activeTermEl.dataset.kdTitleBackup);
      delete activeTermEl.dataset.kdTitleBackup;
    }
    activeTermEl = null;
    const pop = document.getElementById("kd-term-popover");
    if (pop) pop.classList.remove("open");
  }

  // Horizontal Scroll Edge-Fade Manager
  function updateFadeFor(el) {
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    el.classList.add("kd-scroll-fade");
    if (maxScroll <= 4) {
      el.classList.remove("fade-left", "fade-right", "fade-both");
      return;
    }
    const left = el.scrollLeft > 4;
    const right = el.scrollLeft < maxScroll - 4;
    el.classList.toggle("fade-both", left && right);
    el.classList.toggle("fade-left", left && !right);
    el.classList.toggle("fade-right", !left && right);
  }

  function refreshScrollFades() {
    if (typeof document === "undefined") return;
    const nodes = document.querySelectorAll(".kd-tool-rail, #ag-cat-pills, #kd-gsearch-scopes, .overflow-x-auto.no-scrollbar");
    nodes.forEach((el) => {
      if (!el.dataset.kdFadeBound) {
        el.dataset.kdFadeBound = "1";
        el.addEventListener("scroll", () => updateFadeFor(el), { passive: true });
      }
      updateFadeFor(el);
    });
  }

  function ensureUI() {
    const spotBtn = document.getElementById("nav-spotlight-btn");
    if (spotBtn) {
      spotBtn.setAttribute("title", "Tìm kiếm toàn cục (⌘K / Ctrl+K / /)");
    }

    if (!document.getElementById("kd-gsearch-overlay")) {
      const ov = document.createElement("div");
      ov.id = "kd-gsearch-overlay";
      ov.setAttribute("role", "dialog");
      ov.setAttribute("aria-modal", "true");
      ov.setAttribute("aria-label", "Tìm kiếm toàn cục Kham Dư");
      ov.innerHTML = `
        <div id="kd-gsearch-dialog">
          <div class="flex items-center gap-2 px-3.5 py-3 border-b" style="border-color: var(--border-hairline);">
            <input id="kd-gsearch-input" type="search" autocomplete="off" placeholder="Tìm chương, thuật ngữ, án lệ, công cụ, tranh…" class="w-full bg-transparent text-[14.5px] outline-none" style="color: var(--text-primary);" />
            <button type="button" id="kd-gsearch-close" class="px-2.5 py-1 rounded-lg text-[12px] font-bold shrink-0" style="background: var(--bg-muted); color: var(--text-secondary);">Đóng</button>
          </div>
          <div id="kd-gsearch-scopes" role="tablist" aria-label="Phạm vi tìm kiếm">
            ${SCOPES.map(([k, lbl]) => `<button type="button" class="kd-gs-scope-btn ${k === "all" ? "active" : ""}" data-gs-scope="${k}" aria-pressed="${k === "all"}">${lbl}</button>`).join("")}
          </div>
          <div id="kd-gsearch-results" role="listbox" aria-label="Kết quả tìm kiếm"></div>
          <div id="kd-gsearch-footer">
            <span><kbd>↑</kbd> <kbd>↓</kbd> chọn · <kbd>Enter</kbd> mở · <kbd>Esc</kbd> đóng</span>
            <span>Hỗ trợ gõ không dấu</span>
          </div>
        </div>
      `;
      document.body.appendChild(ov);
    }
  }

  function init() {
    if (typeof document === "undefined") return;
    ensureUI();
    refreshScrollFades();

    let resizeTimer = null;
    window.addEventListener("resize", () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(refreshScrollFades, 120);
    }, { passive: true });

    document.addEventListener("keydown", (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        openGlobalSearch();
        return;
      }
      const ov = document.getElementById("kd-gsearch-overlay");
      if (!ov || !ov.classList.contains("open")) return;

      if (e.key === "Escape") {
        e.preventDefault();
        if (typeof window !== "undefined") window._kdEscClosedSheetAt = Date.now();
        closeGlobalSearch(true);
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveItem(activeIdx + 1);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveItem(activeIdx - 1);
      } else if (e.key === "Enter") {
        const active = document.querySelector("#kd-gsearch-results .kd-gs-item.is-active") || document.querySelector("#kd-gsearch-results .kd-gs-item");
        if (active && (!e.target || e.target.id === "kd-gsearch-input" || e.target.closest("#kd-gsearch-results"))) {
          e.preventDefault();
          activateSearchItem(active);
        }
      } else if (e.key === "Tab") {
        const dlg = document.getElementById("kd-gsearch-dialog");
        if (!dlg) return;
        const focusables = Array.from(dlg.querySelectorAll('button:not([disabled]), input:not([disabled])')).filter((el) => el.offsetParent !== null);
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });

    document.addEventListener("input", (e) => {
      if (e.target && e.target.id === "kd-gsearch-input") {
        renderGlobalSearch(e.target.value);
      }
    });

    document.addEventListener("click", (e) => {
      hideTermPopover();
      if (e.target.closest("#kd-gsearch-close") || e.target.id === "kd-gsearch-overlay") {
        closeGlobalSearch(true);
        return;
      }
      const scopeBtn = e.target.closest(".kd-gs-scope-btn");
      if (scopeBtn && scopeBtn.dataset.gsScope) {
        currentScope = scopeBtn.dataset.gsScope;
        const inp = document.getElementById("kd-gsearch-input");
        renderGlobalSearch(inp ? inp.value : "");
        if (inp) inp.focus();
        return;
      }
      const chip = e.target.closest(".kd-gs-chip");
      if (chip && chip.dataset.gsChip) {
        const inp = document.getElementById("kd-gsearch-input");
        if (inp) {
          inp.value = chip.dataset.gsChip;
          inp.focus();
        }
        renderGlobalSearch(chip.dataset.gsChip);
        return;
      }
      const item = e.target.closest(".kd-gs-item");
      if (item) {
        activateSearchItem(item);
        return;
      }
      const qt = e.target.closest(".kd-quick-tool-pill");
      if (qt && qt.dataset.kdTool) {
        runTool(qt.dataset.kdTool);
      }
    });

    // Desktop Hover Popover for .term-tap
    const canHover = window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (canHover) {
      document.addEventListener("mouseover", (e) => {
        const t = e.target && e.target.closest ? e.target.closest(".term-tap[data-term]") : null;
        if (!t || t === activeTermEl) return;
        hideTermPopover();
        activeTermEl = t;
        const origTitle = t.getAttribute("title");
        if (origTitle) {
          t.dataset.kdTitleBackup = origTitle;
          t.removeAttribute("title");
        }
        popoverTimer = setTimeout(() => {
          if (activeTermEl === t) showTermPopover(t);
        }, 160);
      });
      document.addEventListener("mouseout", (e) => {
        const t = e.target && e.target.closest ? e.target.closest(".term-tap[data-term]") : null;
        if (t && t === activeTermEl && !t.contains(e.relatedTarget)) {
          hideTermPopover();
        }
      });
      const _scEl = document.getElementById("app-scroll");
      if (_scEl) _scEl.addEventListener("scroll", hideTermPopover, { passive: true });
      window.addEventListener("scroll", hideTermPopover, { passive: true });
    }
  }

  if (typeof document !== "undefined") {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
    else init();
  }

  global.KhamDuUI31 = {
    openGlobalSearch,
    closeGlobalSearch,
    buildGlobalSearchResults,
    refreshScrollFades,
  };
})(typeof window !== "undefined" ? window : globalThis);
