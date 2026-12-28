// Kham Dư v29.5 — Động cơ Lặp lại ngắt quãng SM-2 cho 64 Quiz & 47 Flashcards
(function (global) {
  "use strict";

  const DAY_MS = 86400000;

  function reviewItem(prevCard, quality, nowMs) {
    const now = typeof nowMs === "number" ? nowMs : Date.now();
    const q = Math.max(0, Math.min(5, Number(quality) || 0));
    const prev = prevCard && typeof prevCard === "object" ? prevCard : {};
    let reps = Number.isFinite(prev.reps) ? prev.reps : 0;
    let interval = Number.isFinite(prev.interval) ? prev.interval : 0;
    let ef = Number.isFinite(prev.ef) ? prev.ef : 2.5;

    if (q < 3) {
      reps = 0;
      interval = 1;
    } else {
      if (reps === 0) interval = 1;
      else if (reps === 1) interval = 6;
      else interval = Math.max(1, Math.round(interval * ef));
      reps += 1;
    }

    ef = ef + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02));
    if (ef < 1.3) ef = 1.3;
    ef = Math.round(ef * 100) / 100;

    return {
      reps,
      interval,
      ef,
      lastQuality: q,
      nextDue: now + interval * DAY_MS,
      updatedAt: now,
    };
  }

  function isDue(card, nowMs) {
    if (!card || typeof card !== "object" || !Number.isFinite(card.nextDue)) return false;
    const now = typeof nowMs === "number" ? nowMs : Date.now();
    return card.nextDue <= now;
  }

  function countDue(srsMap, nowMs) {
    if (!srsMap || typeof srsMap !== "object") return 0;
    const now = typeof nowMs === "number" ? nowMs : Date.now();
    let n = 0;
    for (const k of Object.keys(srsMap)) {
      if (isDue(srsMap[k], now)) n++;
    }
    return n;
  }

  global.KhamDuSRS = {
    reviewItem,
    isDue,
    countDue,
  };
})(typeof window !== "undefined" ? window : globalThis);
