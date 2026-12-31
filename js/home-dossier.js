// Kham Dư v33.0 — Gói C: Hồ sơ Ngôi nhà Hợp nhất (70/20/10, Mặt Bằng IDB, To-do Hóa giải & Báo cáo A4)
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

  function sanitizeTodo(item, idx) {
    if (!item || typeof item !== "object") return null;
    const text = String(item.text || "").trim().slice(0, 180);
    if (!text) return null;
    const pr = (item.priority === "high" || item.priority === "mid" || item.priority === "low") ? item.priority : "mid";
    return {
      id: String(item.id || ("td-" + (idx || 0) + "-" + Date.now())).slice(0, 48),
      text,
      priority: pr,
      done: !!item.done,
      createdAt: String(item.createdAt || new Date().toISOString().slice(0, 10)).slice(0, 16)
    };
  }

  function normalizeDossierFields(hp) {
    if (!hp || typeof hp !== "object") return hp;
    const rawTodos = Array.isArray(hp.todos) ? hp.todos : [];
    const todos = [];
    for (let i = 0; i < rawTodos.length && todos.length < 30; i++) {
      const clean = sanitizeTodo(rawTodos[i], i);
      if (clean) todos.push(clean);
    }
    const rawCk = Array.isArray(hp.checklistDone) ? hp.checklistDone : null;
    const out = { ...hp, todos };
    if (rawCk) {
      out.checklistDone = rawCk.filter(x => typeof x === "string").slice(0, 80);
    }
    return out;
  }

  function suggestRemediationTodos(hp, ckSet, checkedIds, pinEvals, missingInfo) {
    const existing = Array.isArray(hp && hp.todos) ? hp.todos : [];
    const seen = new Set(existing.map(t => String(t.text || "").toLowerCase().trim()));
    const suggestions = [];
    const push = (text, priority) => {
      const t = String(text || "").trim().slice(0, 180);
      const k = t.toLowerCase();
      if (!t || seen.has(k) || existing.length + suggestions.length >= 30) return;
      seen.add(k);
      suggestions.push({
        id: "td-auto-" + suggestions.length + "-" + Math.random().toString(36).slice(2, 7),
        text: t,
        priority: priority || "mid",
        done: false,
        createdAt: new Date().toISOString().slice(0, 10)
      });
    };

    // 1. Unchecked Loan Đầu items (top 4 highest-weight)
    if (ckSet && Array.isArray(ckSet.items)) {
      const doneSet = new Set(Array.isArray(checkedIds) ? checkedIds : []);
      const missing = ckSet.items
        .filter(x => !doneSet.has(x.id))
        .sort((a, b) => (b.weight || 0) - (a.weight || 0))
        .slice(0, 4);
      for (const it of missing) {
        const shortFix = (it.tiers && it.tiers.free) ? it.tiers.free : (it.fix || it.text);
        push(`Loan Đầu: ${shortFix}`, (it.weight || 0) >= 8 ? "high" : "mid");
      }
    }

    // 2. Missing corners from floorplan polygon
    if (missingInfo && Array.isArray(missingInfo.missing)) {
      for (const m of missingInfo.missing.slice(0, 3)) {
        push(`Khuyết ${m.dir} (${m.missingPct}%): ${m.remedy}`, m.severity === "high" ? "high" : "mid");
      }
    }

    // 3. Pinned rooms flagged bad/warn
    if (Array.isArray(pinEvals)) {
      for (const ev of pinEvals) {
        if (ev && (ev.tone === "bad" || ev.tone === "warn")) {
          push(`${ev.label} (${ev.dir}): ${ev.badge} — ${ev.summary.split(".")[0]}`, ev.tone === "bad" ? "high" : "mid");
        }
      }
    }

    return suggestions;
  }

  function priorityLabel(p) {
    if (p === "high") return "Ưu tiên cao";
    if (p === "low") return "Nhẹ";
    return "Cần làm";
  }

  function renderHomeDossierStripHTML(hp, scoreRes, ckSet) {
    const todos = Array.isArray(hp.todos) ? hp.todos : [];
    const doneCnt = todos.filter(t => t.done).length;
    const totalScore = scoreRes ? scoreRes.total : 0;
    const loanScore = scoreRes ? scoreRes.loanScore : 0;
    const hkScore = scoreRes ? scoreRes.hkScore : 0;
    const btScore = scoreRes ? scoreRes.btScore : 0;
    const loanPct = Math.round((loanScore / 70) * 100);
    const hkPct = Math.round((hkScore / 20) * 100);
    const btPct = Math.round((btScore / 10) * 100);
    const hasHomeCk = Array.isArray(hp.checklistDone);
    const ckDoneCnt = hasHomeCk && ckSet && Array.isArray(ckSet.items)
      ? ckSet.items.filter(x => hp.checklistDone.includes(x.id)).length
      : 0;
    const ckTotal = ckSet && Array.isArray(ckSet.items) ? ckSet.items.length : 0;
    const hpIdEsc = esc(hp.id);

    return `
      <div class="kd-gc-dossier">
        <!-- 70 / 20 / 10 Unified Score Strip -->
        <div class="kd-gc-score-row">
          <div class="kd-gc-score-head">
            <span class="kd-gc-score-title">Điểm tổng hợp: <strong class="tnum">${totalScore}/100</strong></span>
            <button type="button" class="hp-sync-ck-btn kd-tp-link-btn" data-hp-id="${hpIdEsc}" title="Chụp lại điểm Khảo sát Loan Đầu hiện tại vào hồ sơ này">
              ${hasHomeCk ? `Đồng bộ (${ckDoneCnt}/${ckTotal})` : "Gắn Khảo sát"}
            </button>
          </div>
          <div class="kd-gc-bar-track" aria-label="Phân bổ điểm 70 Loan Đầu, 20 Huyền Không, 10 Bát Trạch">
            <div class="kd-gc-bar-loan" style="width:${Math.max(4, Math.round(loanPct * 0.7))}%"></div>
            <div class="kd-gc-bar-hk" style="width:${Math.max(2, Math.round(hkPct * 0.2))}%"></div>
            <div class="kd-gc-bar-bt" style="width:${Math.max(1, Math.round(btPct * 0.1))}%"></div>
          </div>
          <div class="kd-gc-score-legend">
            <span>Loan Đầu <strong>${loanScore}/70</strong></span>
            <span>HK <strong>${hkScore}/20</strong></span>
            <span>BT <strong>${btScore}/10</strong></span>
          </div>
        </div>

        <!-- Floorplan IDB Slot (populated asynchronously) -->
        <div class="kd-gc-fp-strip" data-hp-fp-slot="${hpIdEsc}">
          <span class="kd-tp-note">Mặt bằng riêng: chưa có ảnh tải lên.</span>
          <button type="button" class="hp-open-fp-btn kd-tp-link-btn" data-hp-id="${hpIdEsc}">Mở Mặt Bằng →</button>
        </div>

        <!-- Remediation To-do Checklist -->
        <details class="kd-gc-todo-box" ${hp._openTodos ? "open" : ""}>
          <summary class="kd-gc-todo-sum">
            <span>Việc cần sửa (To-do hóa giải)</span>
            <span class="kd-tp-badge ${todos.length && doneCnt === todos.length ? "good" : (todos.length ? "warn" : "neutral")}">${doneCnt}/${todos.length}</span>
          </summary>
          <div class="kd-gc-todo-body">
            <div class="flex items-center justify-between gap-2 flex-wrap">
              <span class="kd-tp-note">Ưu tiên ánh sáng, thông gió &amp; kiến trúc trước vật phẩm.</span>
              <button type="button" class="hp-auto-todo-btn kd-tp-btn kd-tp-btn-soft" style="width:auto;" data-hp-id="${hpIdEsc}">
                <i data-lucide="sparkles" class="w-3.5 h-3.5"></i>
                <span>Gợi ý tự động</span>
              </button>
            </div>
            ${todos.length ? `
              <div class="kd-gc-todo-list">
                ${todos.map(t => `
                  <div class="kd-gc-todo-row ${t.done ? "is-done" : ""}">
                    <button type="button" class="hp-todo-toggle kd-gc-todo-check" data-hp-id="${hpIdEsc}" data-todo-id="${esc(t.id)}" aria-label="${t.done ? "Bỏ đánh dấu" : "Đánh dấu hoàn thành"}">
                      ${t.done ? "✓" : ""}
                    </button>
                    <div class="kd-gc-todo-text">
                      <span>${esc(t.text)}</span>
                      <span class="kd-gc-prio prio-${t.priority}">${priorityLabel(t.priority)}</span>
                    </div>
                    <button type="button" class="hp-todo-del kd-tp-icon-del" data-hp-id="${hpIdEsc}" data-todo-id="${esc(t.id)}" aria-label="Xóa việc">×</button>
                  </div>
                `).join("")}
              </div>
            ` : `<div class="kd-tp-note">Chưa có đầu việc nào. Bấm <strong>Gợi ý tự động</strong> hoặc thêm thủ công bên dưới.</div>`}
            <div class="flex gap-1.5">
              <input type="text" maxlength="160" class="hp-todo-input kd-tp-input" data-hp-id="${hpIdEsc}" placeholder="Thêm việc cần sửa (vd: Lắp quạt hút mùi WC)..." />
              <button type="button" class="hp-todo-add-btn kd-tp-btn kd-tp-btn-primary shrink-0" data-hp-id="${hpIdEsc}">+ Thêm</button>
            </div>
          </div>
        </details>
      </div>
    `;
  }

  function hydrateHomeFloorplanSlots(profiles, idb, toolsPro, calcChart, calcQuai, getMountainByDeg) {
    if (typeof document === "undefined" || !idb || !idb.isAvailable() || !Array.isArray(profiles)) return;
    profiles.forEach(hp => {
      const slot = Array.from(document.querySelectorAll("[data-hp-fp-slot]")).find(el => el.dataset.hpFpSlot === String(hp.id));
      if (!slot) return;
      idb.loadFloorplan("home:" + hp.id).then((rec) => {
        if (!slot.isConnected) return;
        if (!rec || !rec.dataUrl) return;
        const m = rec.meta || {};
        const poly = Array.isArray(m.poly) ? m.poly : [];
        const pins = (m.pins && typeof m.pins === "object") ? m.pins : {};
        const pinCnt = Object.keys(pins).filter(k => pins[k]).length;
        let missTxt = "";
        if (toolsPro && poly.length >= 3) {
          const cen = { x: m.centerX ?? 0.5, y: m.centerY ?? 0.5 };
          const miss = toolsPro.analyzeMissingCorners(poly, cen, m.northOffset || 0, 4 / 3);
          if (miss && !miss.isRegular) missTxt = ` · ${miss.missing.length} góc khuyết`;
        }
        slot.innerHTML = `
          <div class="kd-gc-fp-preview">
            <img src="${esc(rec.dataUrl)}" alt="Mặt bằng ${esc(hp.name)}" class="kd-gc-fp-thumb" />
            <div style="min-width:0;">
              <div class="kd-gc-fp-name">Mặt bằng đã lưu offline</div>
              <div class="kd-tp-note">${pinCnt}/5 ghim phòng${poly.length >= 3 ? ` · khung ${poly.length} đỉnh` : ""}${missTxt}</div>
            </div>
          </div>
          <button type="button" class="hp-open-fp-btn kd-tp-link-btn" data-hp-id="${esc(hp.id)}">Mở →</button>
        `;
      }).catch(() => {});
    });
  }

  function renderA4UnifiedDossierHTML(d) {
    if (!d) return "";
    const todos = Array.isArray(d.todos) ? d.todos : [];
    const fpRec = d.floorplanRec || null;
    const pinEvals = Array.isArray(d.pinEvals) ? d.pinEvals : [];
    const missingInfo = d.missingInfo || null;
    if (!todos.length && !fpRec && !pinEvals.length && !missingInfo) return "";

    const fpSection = (fpRec || pinEvals.length || missingInfo) ? `
      <div class="report-section p-4 rounded-2xl space-y-2.5" style="background: #FFFFFF; border: 1px solid #E2E8F0;">
        <h3 class="text-[15.5px] font-bold" style="color: #0F172A;">Mặt Bằng Thực Địa &amp; Ghim Phòng</h3>
        ${fpRec && fpRec.dataUrl ? `
          <div style="text-align:center; background:#FCFBF7; border:1px solid #DDD6C7; border-radius:10px; padding:8px;">
            <img src="${esc(fpRec.dataUrl)}" alt="Mặt bằng ${esc(d.houseName || "")}" style="max-height:220px; width:auto; margin:0 auto; border-radius:6px;" />
          </div>
        ` : ""}
        ${missingInfo && !missingInfo.isRegular ? `
          <div class="p-2.5 rounded-xl text-[12.5px]" style="background:#FFFBEB; border:0.5px solid #FCD34D; color:#92400E;">
            <strong>Cung khuyết phát hiện từ đa giác:</strong> ${missingInfo.missing.map(m => `${esc(m.dir)} (${m.missingPct}%)`).join(" · ")}.
          </div>
        ` : ""}
        ${pinEvals.length ? `
          <div class="space-y-1.5 text-[12.5px]" style="color:#334155;">
            ${pinEvals.map(ev => `
              <div class="p-2 rounded-lg" style="background:#F8FAFC; border-left:3px solid ${esc(ev.color || "#0F6A56")};">
                <strong>${esc(ev.label)} · ${esc(ev.dir)}</strong> (Sơn ${ev.mStar} · Hướng ${ev.fStar}${ev.aStar ? ` · LN ${ev.aStar}` : ""}) — <strong>${esc(ev.badge)}</strong>: ${esc(ev.summary)}
              </div>
            `).join("")}
          </div>
        ` : ""}
      </div>
    ` : "";

    const todoSection = todos.length ? `
      <div class="report-section p-4 rounded-2xl space-y-2.5" style="background: #FFFFFF; border: 1px solid #E2E8F0;">
        <div class="flex items-center justify-between gap-2 flex-wrap">
          <h3 class="text-[15.5px] font-bold" style="color: #0F172A;">Kế Hoạch Hóa Giải (To-do)</h3>
          <span class="text-[12px] font-bold" style="color:#0F6A56;">Đã xong ${todos.filter(t => t.done).length}/${todos.length} việc</span>
        </div>
        <div class="space-y-1.5 text-[12.5px]" style="color:#1E293B;">
          ${todos.map(t => `
            <div style="display:flex; gap:8px; align-items:flex-start; opacity:${t.done ? "0.65" : "1"};">
              <span style="font-weight:700; color:${t.done ? "#059669" : "#64748B"}; flex-shrink:0;">${t.done ? "[✓]" : "[ ]"}</span>
              <span style="${t.done ? "text-decoration:line-through;" : ""}"><strong>(${priorityLabel(t.priority)})</strong> ${esc(t.text)}</span>
            </div>
          `).join("")}
        </div>
      </div>
    ` : "";

    return fpSection + todoSection;
  }

  global.KhamDuDossier = {
    sanitizeTodo,
    normalizeDossierFields,
    suggestRemediationTodos,
    renderHomeDossierStripHTML,
    hydrateHomeFloorplanSlots,
    renderA4UnifiedDossierHTML
  };
})(typeof window !== "undefined" ? window : globalThis);
