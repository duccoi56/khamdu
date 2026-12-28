// Kham Dư v29.5 — Tìm kiếm tiếng Việt không dấu & chịu lỗi chính tả (100% Offline)
(function (global) {
  "use strict";

  function normalizeVN(str) {
    return String(str == null ? "" : str)
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d")
      .replace(/Đ/g, "D")
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function editDistanceMax1(a, b) {
    if (a === b) return true;
    const la = a.length, lb = b.length;
    if (Math.abs(la - lb) > 1) return false;
    let i = 0, j = 0, diffs = 0;
    while (i < la && j < lb) {
      if (a[i] === b[j]) {
        i++; j++;
      } else {
        diffs++;
        if (diffs > 1) return false;
        if (la > lb) i++;
        else if (lb > la) j++;
        else { i++; j++; }
      }
    }
    if (i < la || j < lb) diffs++;
    return diffs <= 1;
  }

  function matchVN(haystack, query) {
    const q = normalizeVN(query);
    if (!q) return true;
    const h = normalizeVN(haystack);
    if (!h) return false;
    if (h.includes(q)) return true;

    const qTokens = q.split(" ").filter(Boolean);
    const hTokens = h.split(" ").filter(Boolean);
    return qTokens.every((qt) => {
      if (h.includes(qt)) return true;
      if (qt.length < 4) return false;
      return hTokens.some((ht) => ht.startsWith(qt) || editDistanceMax1(qt, ht));
    });
  }

  global.KhamDuSearch = {
    normalizeVN,
    matchVN,
  };
})(typeof window !== "undefined" ? window : globalThis);
