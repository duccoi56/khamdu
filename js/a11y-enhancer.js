// Kham Dư v31.6 — Hỗ trợ tiếp cận (Focus Trap, aria-hidden cho sheet, phím Escape & Đồng bộ Dark/Light hệ điều hành)
(function (global) {
  "use strict";

  const FOCUSABLE = 'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

  function detectSystemTheme() {
    try {
      if (global.matchMedia && global.matchMedia("(prefers-color-scheme: dark)").matches) {
        return "dark";
      }
    } catch (_) {}
    return "light";
  }

  function syncSheetAriaHidden() {
    if (typeof document === "undefined") return;
    document.querySelectorAll(".ios-sheet").forEach((s) => {
      const isOpen = s.classList.contains("open");
      s.setAttribute("aria-hidden", isOpen ? "false" : "true");
    });
  }

  function initFocusTrap() {
    if (typeof document === "undefined") return;
    syncSheetAriaHidden();

    if (typeof MutationObserver !== "undefined" && document.body) {
      const obs = new MutationObserver((mutations) => {
        for (const m of mutations) {
          if (m.type === "attributes" && m.target && m.target.classList && m.target.classList.contains("ios-sheet")) {
            m.target.setAttribute("aria-hidden", m.target.classList.contains("open") ? "false" : "true");
          }
        }
      });
      document.querySelectorAll(".ios-sheet").forEach((s) => {
        obs.observe(s, { attributes: true, attributeFilter: ["class"] });
      });
    }

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        const gsearch = document.getElementById("kd-gsearch-overlay");
        if (gsearch && gsearch.classList.contains("open")) {
          if (global.KhamDuUI31 && typeof global.KhamDuUI31.closeGlobalSearch === "function") {
            global.KhamDuUI31.closeGlobalSearch(true);
          }
          return;
        }
        const lb = document.getElementById("diagram-lightbox");
        if (lb && lb.classList.contains("open")) {
          const lbClose = document.getElementById("lb-close-btn");
          if (lbClose) lbClose.click();
          return;
        }
      }

      const openSheets = Array.from(document.querySelectorAll(".ios-sheet.open"));
      if (!openSheets.length) return;
      const topSheet = openSheets[openSheets.length - 1];

      if (e.key === "Escape") {
        const closeBtn = topSheet.querySelector("[id$='-close-btn'], .sheet-close-btn, button[aria-label*='Đóng']");
        if (closeBtn) closeBtn.click();
        return;
      }

      if (e.key === "Tab") {
        const nodes = Array.from(topSheet.querySelectorAll(FOCUSABLE)).filter((el) => el.offsetParent !== null);
        if (!nodes.length) return;
        const first = nodes[0];
        const last = nodes[nodes.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });
  }

  if (typeof document !== "undefined") {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", initFocusTrap);
    else initFocusTrap();
  }

  global.KhamDuA11y = {
    detectSystemTheme,
    initFocusTrap,
    syncSheetAriaHidden,
  };
})(typeof window !== "undefined" ? window : globalThis);
