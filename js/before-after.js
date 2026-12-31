// Kham Dư v33.0 — Thanh kéo so sánh Trước → Sau cho 16 Sơ đồ Án lệ & Lightbox Raster Split (100% Offline)
(function (global) {
  "use strict";

  function clampPct(val) {
    const n = Number(val);
    if (!Number.isFinite(n)) return 50;
    return Math.max(0, Math.min(100, n));
  }

  function setSliderPos(stageEl, val) {
    if (!stageEl) return 50;
    const pct = clampPct(val);
    stageEl.style.setProperty("--ba-pos", pct + "%");
    const range = stageEl.querySelector(".kd-ba-range");
    if (range) {
      if (Number(range.value) !== pct) range.value = String(pct);
      range.setAttribute("aria-valuenow", String(Math.round(pct)));
    }
    return pct;
  }

  function toggleMode(cardEl, forceMode) {
    if (!cardEl) return false;
    const toSlider = forceMode === "slider" ? true : (forceMode === "side" ? false : !cardEl.classList.contains("is-slider"));
    cardEl.classList.toggle("is-slider", toSlider);
    const btn = cardEl.querySelector(".kd-ba-mode-btn");
    if (btn) {
      btn.textContent = toSlider ? "Song song" : "Kéo so sánh";
      btn.setAttribute("aria-pressed", String(toSlider));
      btn.setAttribute("title", toSlider ? "Xem toàn khung Trước & Sau song song" : "Chuyển sang thanh kéo so sánh trực tiếp");
    }
    return toSlider;
  }

  function applyLightboxSplit(mode) {
    if (typeof document === "undefined") return;
    const stage = document.querySelector("#lb-canvas .lb-img-stage");
    if (!stage) return;
    stage.classList.remove("lb-split-before", "lb-split-after");
    if (mode === "before") stage.classList.add("lb-split-before");
    else if (mode === "after") stage.classList.add("lb-split-after");
    if (typeof global._resetLbTransform === "function") global._resetLbTransform();
  }

  function init() {
    if (typeof document === "undefined") return;

    const syncFromRange = (e) => {
      const range = e.target;
      if (!range || !range.classList || !range.classList.contains("kd-ba-range")) return;
      const stage = range.closest(".kd-ba-stage");
      setSliderPos(stage, range.value);
    };

    document.addEventListener("input", syncFromRange);
    document.addEventListener("change", syncFromRange);

    document.addEventListener("click", (e) => {
      const modeBtn = e.target.closest(".kd-ba-mode-btn");
      if (modeBtn) {
        e.preventDefault();
        e.stopPropagation();
        toggleMode(modeBtn.closest(".kd-ba-card"));
        return;
      }
      // Ngăn nhấn kéo trên thanh trượt mở nhầm Lightbox
      if (e.target.closest(".kd-ba-range") || e.target.closest(".kd-ba-stage")) {
        e.stopPropagation();
      }
    });
  }

  if (typeof document !== "undefined") {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
    else init();
  }

  global.KhamDuBA = {
    setSliderPos,
    toggleMode,
    applyLightboxSplit,
  };
})(typeof window !== "undefined" ? window : globalThis);
