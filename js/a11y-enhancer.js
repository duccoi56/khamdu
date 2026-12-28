// Kham Dư v29.5 — Hỗ trợ tiếp cận (Focus Trap, phím Escape & Đồng bộ Dark/Light hệ điều hành)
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

  function initFocusTrap() {
    if (typeof document === "undefined") return;
    document.addEventListener("keydown", (e) => {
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
  };
})(typeof window !== "undefined" ? window : globalThis);
