// Kham Dư v29.0 — Tiện ích làm sạch DOM & kiểm định dữ liệu nhập (Chống XSS / Prototype Pollution)
(function (global) {
  "use strict";

  const DANGEROUS_KEYS = new Set(["__proto__", "constructor", "prototype"]);

  function escHtml(val) {
    return String(val == null ? "" : val)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function escAttr(val) {
    return escHtml(val).replace(/`/g, "&#96;");
  }

  function stripDangerousKeys(obj, depth) {
    const d = depth || 0;
    if (d > 12 || obj === null || typeof obj !== "object") return obj;
    if (Array.isArray(obj)) {
      return obj.map((item) => stripDangerousKeys(item, d + 1));
    }
    const clean = {};
    for (const key of Object.keys(obj)) {
      if (DANGEROUS_KEYS.has(key)) continue;
      clean[key] = stripDangerousKeys(obj[key], d + 1);
    }
    return clean;
  }

  function sanitizeImportedState(rawPayload, defaultState) {
    if (!rawPayload || typeof rawPayload !== "object" || Array.isArray(rawPayload)) {
      return {};
    }
    const stripped = stripDangerousKeys(rawPayload, 0);
    const allowedKeys = new Set(Object.keys(defaultState || {}));
    const safe = {};

    for (const key of Object.keys(stripped)) {
      if (allowedKeys.size > 0 && !allowedKeys.has(key)) continue;
      const val = stripped[key];
      const def = defaultState ? defaultState[key] : undefined;

      if (Array.isArray(def)) {
        if (Array.isArray(val)) safe[key] = val.slice(0, 500);
      } else if (def !== null && typeof def === "object") {
        if (val && typeof val === "object" && !Array.isArray(val)) safe[key] = val;
      } else if (typeof def === "number") {
        if (typeof val === "number" && Number.isFinite(val)) safe[key] = val;
      } else if (typeof def === "boolean") {
        if (typeof val === "boolean") safe[key] = val;
      } else if (typeof def === "string") {
        if (typeof val === "string") safe[key] = val.slice(0, 20000);
      } else {
        // Nullable default (e.g. articleId, editingHomeId, compareHomeA)
        if (val === null || typeof val === "string" || typeof val === "number" || typeof val === "boolean") {
          safe[key] = typeof val === "string" ? val.slice(0, 2000) : val;
        }
      }
    }
    return safe;
  }

  global.KhamDuSanitize = {
    escHtml,
    escAttr,
    stripDangerousKeys,
    sanitizeImportedState,
  };
})(typeof window !== "undefined" ? window : globalThis);
