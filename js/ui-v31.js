// Kham Dư v31.1 — Hộp Tìm kiếm Toàn cục (⌘K) & Công cụ Thực địa 1 chạm (100% Offline)
(function (global) {
  "use strict";

  const esc = (s) => (global.KhamDuSanitize ? global.KhamDuSanitize.escHtml(s) : String(s == null ? "" : s));
  const match = (text, q) => (global.KhamDuSearch ? global.KhamDuSearch.matchVN(text, q) : String(text || "").toLowerCase().includes(String(q || "").toLowerCase()));

  function buildGlobalSearchResults(query) {
    const q = String(query || "").trim();
    const groups = [];

    if (typeof ARTICLES !== "undefined" && Array.isArray(ARTICLES)) {
      const hits = ARTICLES.filter((a) => !q || match(a.number + " " + a.title + " " + a.subtitle + " " + a.summary, q)).slice(0, q ? 6 : 4);
      if (hits.length) {
        groups.push({
          title: `Chương học (${hits.length})`,
          items: hits.map((a) => ({
            type: "article",
            id: a.id,
            title: `${a.number} · ${a.title}`,
            sub: a.subtitle || a.module,
            tag: `${a.readMinutes}p`,
          })),
        });
      }
    }

    if (typeof GLOSSARY !== "undefined" && GLOSSARY && typeof GLOSSARY === "object") {
      const entries = Object.entries(GLOSSARY)
        .filter(([_, v]) => !q || match((v.term || "") + " " + (v.short || "") + " " + (v.etymology || ""), q) || (v.han && v.han.includes(q)))
        .slice(0, q ? 6 : 4);
      if (entries.length) {
        groups.push({
          title: `Từ điển thuật ngữ (${entries.length})`,
          items: entries.map(([k, v]) => ({
            type: "term",
            id: k,
            title: v.han ? `${v.term} (${v.han})` : v.term,
            sub: v.short || v.category || "",
            tag: v.category || "Thuật ngữ",
          })),
        });
      }
    }

    if (typeof CASE_STUDIES !== "undefined" && Array.isArray(CASE_STUDIES)) {
      const hits = CASE_STUDIES.filter((c) => !q || match((c.title || "") + " " + (c.summary || "") + " " + (c.era || ""), q)).slice(0, q ? 4 : 2);
      if (hits.length) {
        groups.push({
          title: `Án lệ thực chiến (${hits.length})`,
          items: hits.map((c) => ({
            type: "case",
            id: c.id,
            title: c.title,
            sub: c.summary || c.era || "",
            tag: "Án lệ",
          })),
        });
      }
    }

    if (typeof ART_GALLERY_CATALOG !== "undefined" && Array.isArray(ART_GALLERY_CATALOG)) {
      const hits = ART_GALLERY_CATALOG.filter((p) => !q || match((p.title || "") + " " + (p.caption || "") + " " + (p.catLabel || ""), q)).slice(0, q ? 4 : 2);
      if (hits.length) {
        groups.push({
          title: `Thư viện 145 Tranh (${hits.length})`,
          items: hits.map((p) => ({
            type: "plate",
            id: p.src,
            title: p.title,
            sub: p.caption || p.catLabel || "",
            tag: p.catLabel || "Tranh",
          })),
        });
      }
    }

    return groups;
  }

  function renderGlobalSearch(query) {
    const box = document.getElementById("kd-gsearch-results");
    if (!box) return;
    const groups = buildGlobalSearchResults(query);
    if (!groups.length) {
      box.innerHTML = `<div class="py-10 text-center text-[13px]" style="color: var(--text-tertiary);">Không tìm thấy kết quả phù hợp với “${esc(query)}”. Thử gõ không dấu (vd: <em>huyen khong</em>, <em>lo ban</em>, <em>gieng troi</em>).</div>`;
      return;
    }
    box.innerHTML = groups.map((g) => `
      <div class="kd-gs-group-title">${esc(g.title)}</div>
      ${g.items.map((it) => `
        <button type="button" class="kd-gs-item" data-gs-type="${esc(it.type)}" data-gs-id="${esc(it.id)}" data-gs-title="${esc(it.title)}">
          <div class="min-w-0">
            <div class="text-[13.5px] font-bold truncate" style="color: var(--text-primary);">${esc(it.title)}</div>
            <div class="text-[11.5px] truncate mt-0.5" style="color: var(--text-secondary);">${esc(it.sub)}</div>
          </div>
          <span class="text-[10.5px] font-bold px-2 py-0.5 rounded-full shrink-0" style="background: var(--bg-muted); color: var(--text-secondary);">${esc(it.tag)}</span>
        </button>
      `).join("")}
    `).join("");
  }

  function openGlobalSearch() {
    const ov = document.getElementById("kd-gsearch-overlay");
    if (!ov) return;
    ov.classList.add("open");
    const inp = document.getElementById("kd-gsearch-input");
    if (inp) {
      inp.focus();
      inp.select();
      renderGlobalSearch(inp.value);
    } else {
      renderGlobalSearch("");
    }
  }

  function closeGlobalSearch() {
    const ov = document.getElementById("kd-gsearch-overlay");
    if (ov) ov.classList.remove("open");
  }

  function ensureUI() {
    // Gắn gợi ý phím tắt ⌘K lên nút kính lúp #nav-spotlight-btn có sẵn (không tạo nút trùng)
    const spotBtn = document.getElementById("nav-spotlight-btn");
    if (spotBtn && !spotBtn.getAttribute("title")) {
      spotBtn.setAttribute("title", "Tìm kiếm toàn cục (⌘K / Ctrl+K)");
    }

    // Chèn hộp thoại Tìm kiếm Toàn cục ⌘K
    if (!document.getElementById("kd-gsearch-overlay")) {
      const ov = document.createElement("div");
      ov.id = "kd-gsearch-overlay";
      ov.setAttribute("role", "dialog");
      ov.setAttribute("aria-modal", "true");
      ov.setAttribute("aria-label", "Tìm kiếm toàn cục Kham Dư");
      ov.innerHTML = `
        <div id="kd-gsearch-dialog">
          <div class="flex items-center gap-2 px-3.5 py-3 border-b" style="border-color: var(--border-hairline);">
            <input id="kd-gsearch-input" type="search" autocomplete="off" placeholder="Tìm 21 chương, 212 thuật ngữ, 16 án lệ, 145 tranh (hỗ trợ không dấu)…" class="w-full bg-transparent text-[14.5px] outline-none" style="color: var(--text-primary);" />
            <button type="button" id="kd-gsearch-close" class="px-2.5 py-1 rounded-lg text-[12px] font-bold shrink-0" style="background: var(--bg-muted); color: var(--text-secondary);">Đóng</button>
          </div>
          <div id="kd-gsearch-results"></div>
        </div>
      `;
      document.body.appendChild(ov);
    }
  }

  function init() {
    if (typeof document === "undefined") return;
    ensureUI();

    document.addEventListener("keydown", (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        openGlobalSearch();
      } else if (e.key === "Escape") {
        const ov = document.getElementById("kd-gsearch-overlay");
        if (ov && ov.classList.contains("open")) {
          e.preventDefault();
          closeGlobalSearch();
        }
      }
    });

    document.addEventListener("input", (e) => {
      if (e.target && e.target.id === "kd-gsearch-input") {
        renderGlobalSearch(e.target.value);
      }
    });

    document.addEventListener("click", (e) => {
      if (e.target.closest("#kd-gsearch-close") || e.target.id === "kd-gsearch-overlay") {
        closeGlobalSearch();
        return;
      }
      const item = e.target.closest(".kd-gs-item");
      if (item) {
        const type = item.dataset.gsType;
        const id = item.dataset.gsId;
        closeGlobalSearch();
        if (type === "article" && typeof state !== "undefined") {
          state.tab = "read";
          state.articleId = id;
          state.lastArticleId = id;
          if (typeof saveState === "function") saveState();
          if (typeof render === "function") render();
          window.scrollTo({ top: 0, behavior: "smooth" });
        } else if (type === "term" && typeof openTermSheet === "function") {
          openTermSheet(id);
        } else if (type === "case" && typeof state !== "undefined") {
          state.tab = "read";
          state.articleId = null;
          state.readSubTab = "cases";
          state.openCaseId = id;
          if (typeof saveState === "function") saveState();
          if (typeof render === "function") render();
        } else if (type === "plate" && typeof openGalleryItemInLightbox === "function" && typeof ART_GALLERY_CATALOG !== "undefined") {
          const idx = ART_GALLERY_CATALOG.findIndex((p) => p.src === id);
          if (idx >= 0) openGalleryItemInLightbox(ART_GALLERY_CATALOG, idx);
        }
        return;
      }

      const qt = e.target.closest(".kd-quick-tool-pill");
      if (qt && qt.dataset.kdTool) {
        const t = qt.dataset.kdTool;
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
          window.scrollTo(0, 0);
        }
      }
    });
  }

  if (typeof document !== "undefined") {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
    else init();
  }

  global.KhamDuUI31 = {
    openGlobalSearch,
    closeGlobalSearch,
    buildGlobalSearchResults,
  };
})(typeof window !== "undefined" ? window : globalThis);
