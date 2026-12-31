// Kham Dư v33.0 — Bộ tạo Mã QR chuẩn ISO/IEC 18004 (100% Offline, Byte-mode V1–V25, ECC M/L, Node-VM-safe)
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

  // GF(256) log / exp tables with primitive polynomial 0x11D
  const GF_EXP = new Uint8Array(512);
  const GF_LOG = new Uint8Array(256);
  (() => {
    let x = 1;
    for (let i = 0; i < 255; i++) {
      GF_EXP[i] = x;
      GF_LOG[x] = i;
      x <<= 1;
      if (x & 0x100) x ^= 0x11d;
    }
    for (let i = 255; i < 512; i++) GF_EXP[i] = GF_EXP[i - 255];
  })();

  function gfMul(a, b) {
    if (a === 0 || b === 0) return 0;
    return GF_EXP[GF_LOG[a] + GF_LOG[b]];
  }

  function rsGeneratorPoly(degree) {
    let poly = [1];
    for (let i = 0; i < degree; i++) {
      const next = new Array(poly.length + 1).fill(0);
      const factor = GF_EXP[i];
      for (let j = 0; j < poly.length; j++) {
        next[j] ^= poly[j];
        next[j + 1] ^= gfMul(poly[j], factor);
      }
      poly = next;
    }
    return poly;
  }

  function rsRemainder(data, ecLen) {
    const gen = rsGeneratorPoly(ecLen);
    const rem = new Uint8Array(ecLen);
    for (let i = 0; i < data.length; i++) {
      const factor = data[i] ^ rem[0];
      for (let j = 0; j < ecLen - 1; j++) rem[j] = rem[j + 1];
      rem[ecLen - 1] = 0;
      for (let j = 0; j < ecLen; j++) {
        rem[j] ^= gfMul(gen[j + 1], factor);
      }
    }
    return Array.from(rem);
  }

  const MAX_VERSION = 25;
  const MAX_BYTES = 1273;

  // ISO/IEC 18004 Table 9: [totalCodewords, ecPerBlock, g1Blocks, g1Data, g2Blocks, g2Data]
  const EC_TABLE = {
    L: {
      1:  [26,  7, 1, 19, 0, 0],
      2:  [44, 10, 1, 34, 0, 0],
      3:  [70, 15, 1, 55, 0, 0],
      4:  [100, 20, 1, 80, 0, 0],
      5:  [134, 26, 1, 108, 0, 0],
      6:  [172, 18, 2, 68, 0, 0],
      7:  [196, 20, 2, 78, 0, 0],
      8:  [242, 24, 2, 97, 0, 0],
      9:  [292, 30, 2, 116, 0, 0],
      10: [346, 18, 2, 68, 2, 69],
      11: [404, 20, 4, 81, 0, 0],
      12: [466, 24, 2, 92, 2, 93],
      13: [532, 26, 4, 107, 0, 0],
      14: [581, 30, 3, 115, 1, 116],
      15: [655, 22, 5, 87, 1, 88],
      16: [733, 24, 5, 98, 1, 99],
      17: [815, 28, 1, 107, 5, 108],
      18: [901, 30, 5, 120, 1, 121],
      19: [991, 28, 3, 113, 4, 114],
      20: [1085, 28, 3, 107, 5, 108],
      21: [1156, 28, 4, 116, 4, 117],
      22: [1258, 28, 2, 111, 7, 112],
      23: [1364, 30, 4, 121, 5, 122],
      24: [1474, 30, 6, 117, 4, 118],
      25: [1588, 26, 8, 106, 4, 107]
    },
    M: {
      1:  [26, 10, 1, 16, 0, 0],
      2:  [44, 16, 1, 28, 0, 0],
      3:  [70, 26, 1, 44, 0, 0],
      4:  [100, 18, 2, 32, 0, 0],
      5:  [134, 24, 2, 43, 0, 0],
      6:  [172, 16, 4, 27, 0, 0],
      7:  [196, 18, 4, 31, 0, 0],
      8:  [242, 22, 2, 38, 2, 39],
      9:  [292, 22, 3, 36, 2, 37],
      10: [346, 26, 4, 43, 1, 44],
      11: [404, 30, 1, 50, 4, 51],
      12: [466, 22, 6, 36, 2, 37],
      13: [532, 22, 8, 37, 1, 38],
      14: [581, 24, 4, 40, 5, 41],
      15: [655, 24, 5, 41, 5, 42],
      16: [733, 28, 7, 45, 3, 46],
      17: [815, 28, 10, 46, 1, 47],
      18: [901, 26, 9, 43, 4, 44],
      19: [991, 26, 3, 44, 11, 45],
      20: [1085, 26, 3, 41, 13, 42],
      21: [1156, 26, 17, 42, 0, 0],
      22: [1258, 28, 17, 46, 0, 0],
      23: [1364, 28, 4, 47, 14, 48],
      24: [1474, 28, 6, 45, 14, 46],
      25: [1588, 28, 8, 47, 13, 48]
    }
  };

  const ALIGN_POS = {
    2: [6, 18], 3: [6, 22], 4: [6, 26], 5: [6, 30], 6: [6, 34],
    7: [6, 22, 38], 8: [6, 24, 42], 9: [6, 26, 46], 10: [6, 28, 50],
    11: [6, 30, 54], 12: [6, 32, 58], 13: [6, 34, 62], 14: [6, 26, 46, 66],
    15: [6, 26, 48, 70], 16: [6, 26, 50, 74], 17: [6, 30, 54, 78], 18: [6, 30, 56, 82],
    19: [6, 30, 58, 86], 20: [6, 34, 62, 90], 21: [6, 28, 50, 72, 94], 22: [6, 26, 50, 74, 98],
    23: [6, 30, 54, 78, 102], 24: [6, 28, 54, 80, 106], 25: [6, 32, 58, 84, 110]
  };

  function utf8Bytes(str) {
    const s = String(str == null ? "" : str);
    if (typeof TextEncoder !== "undefined") return Array.from(new TextEncoder().encode(s));
    const out = [];
    for (let i = 0; i < s.length; i++) {
      let c = s.charCodeAt(i);
      if (c < 0x80) out.push(c);
      else if (c < 0x800) out.push(0xc0 | (c >> 6), 0x80 | (c & 0x3f));
      else if (c < 0xd800 || c >= 0xe000) out.push(0xe0 | (c >> 12), 0x80 | ((c >> 6) & 0x3f), 0x80 | (c & 0x3f));
      else {
        i++;
        c = 0x10000 + (((c & 0x3ff) << 10) | (s.charCodeAt(i) & 0x3ff));
        out.push(0xf0 | (c >> 18), 0x80 | ((c >> 12) & 0x3f), 0x80 | ((c >> 6) & 0x3f), 0x80 | (c & 0x3f));
      }
    }
    return out;
  }

  function dataCapacity(ver, ecc) {
    const spec = EC_TABLE[ecc][ver];
    return spec[2] * spec[3] + spec[4] * spec[5];
  }

  function pickVersionAndEcc(byteLen, preferredEcc) {
    const order = preferredEcc === "L" ? ["L", "M"] : ["M", "L"];
    for (const ecc of order) {
      for (let v = 1; v <= MAX_VERSION; v++) {
        const countBits = v <= 9 ? 8 : 16;
        const capBytes = dataCapacity(v, ecc);
        const totalBitsNeeded = 4 + countBits + byteLen * 8;
        if (totalBitsNeeded <= capBytes * 8) return { version: v, ecc, capBytes, countBits };
      }
    }
    return null;
  }

  function buildCodewords(bytes, version, ecc, capBytes, countBits) {
    const bits = [];
    const pushBits = (val, len) => {
      for (let i = len - 1; i >= 0; i--) bits.push((val >>> i) & 1);
    };
    pushBits(0b0100, 4); // Byte mode
    pushBits(bytes.length, countBits);
    for (let i = 0; i < bytes.length; i++) pushBits(bytes[i], 8);
    const maxBits = capBytes * 8;
    const termLen = Math.min(4, maxBits - bits.length);
    for (let i = 0; i < termLen; i++) bits.push(0);
    while (bits.length % 8 !== 0) bits.push(0);

    const data = [];
    for (let i = 0; i < bits.length; i += 8) {
      let b = 0;
      for (let j = 0; j < 8; j++) b = (b << 1) | bits[i + j];
      data.push(b);
    }
    const pads = [0xec, 0x11];
    let pi = 0;
    while (data.length < capBytes) {
      data.push(pads[pi & 1]);
      pi++;
    }

    const spec = EC_TABLE[ecc][version];
    const ecPerBlock = spec[1];
    const g1Blocks = spec[2], g1Data = spec[3];
    const g2Blocks = spec[4], g2Data = spec[5];

    const dataBlocks = [];
    const ecBlocks = [];
    let offset = 0;
    for (let i = 0; i < g1Blocks; i++) {
      const blk = data.slice(offset, offset + g1Data);
      offset += g1Data;
      dataBlocks.push(blk);
      ecBlocks.push(rsRemainder(blk, ecPerBlock));
    }
    for (let i = 0; i < g2Blocks; i++) {
      const blk = data.slice(offset, offset + g2Data);
      offset += g2Data;
      dataBlocks.push(blk);
      ecBlocks.push(rsRemainder(blk, ecPerBlock));
    }

    const result = [];
    const maxDataLen = Math.max(g1Data, g2Data);
    for (let i = 0; i < maxDataLen; i++) {
      for (let b = 0; b < dataBlocks.length; b++) {
        if (i < dataBlocks[b].length) result.push(dataBlocks[b][i]);
      }
    }
    for (let i = 0; i < ecPerBlock; i++) {
      for (let b = 0; b < ecBlocks.length; b++) {
        result.push(ecBlocks[b][i]);
      }
    }
    return result;
  }

  function bchFormatInfo(ecc, mask) {
    const ecBits = ecc === "L" ? 1 : 0; // L=01, M=00
    const d = (ecBits << 3) | (mask & 7);
    let rem = d << 10;
    for (let i = 14; i >= 10; i--) {
      if ((rem >>> i) & 1) rem ^= 0x537 << (i - 10);
    }
    return ((d << 10) | rem) ^ 0x5412;
  }

  function bchVersionInfo(ver) {
    let rem = ver << 12;
    for (let i = 17; i >= 12; i--) {
      if ((rem >>> i) & 1) rem ^= 0x1f25 << (i - 12);
    }
    return (ver << 12) | rem;
  }

  function makeEmptyMatrix(version) {
    const size = 21 + 4 * (version - 1);
    const mods = Array.from({ length: size }, () => new Array(size).fill(false));
    const reserved = Array.from({ length: size }, () => new Array(size).fill(false));
    const setF = (r, c, v) => {
      if (r < 0 || c < 0 || r >= size || c >= size) return;
      mods[r][c] = !!v;
      reserved[r][c] = true;
    };

    const drawFinder = (tr, tc) => {
      for (let dr = -1; dr <= 7; dr++) {
        for (let dc = -1; dc <= 7; dc++) {
          const inBox = dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6;
          const dark = inBox && (
            dr === 0 || dr === 6 || dc === 0 || dc === 6 ||
            (dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4)
          );
          setF(tr + dr, tc + dc, dark);
        }
      }
    };
    drawFinder(0, 0);
    drawFinder(0, size - 7);
    drawFinder(size - 7, 0);

    // Alignment patterns (skip corners occupied by finders)
    const pos = ALIGN_POS[version] || [];
    for (let i = 0; i < pos.length; i++) {
      for (let j = 0; j < pos.length; j++) {
        const cr = pos[i], cc = pos[j];
        if ((i === 0 && j === 0) || (i === 0 && j === pos.length - 1) || (i === pos.length - 1 && j === 0)) continue;
        for (let dr = -2; dr <= 2; dr++) {
          for (let dc = -2; dc <= 2; dc++) {
            const dark = Math.max(Math.abs(dr), Math.abs(dc)) !== 1;
            setF(cr + dr, cc + dc, dark);
          }
        }
      }
    }

    // Timing patterns
    for (let i = 8; i < size - 8; i++) {
      setF(6, i, i % 2 === 0);
      setF(i, 6, i % 2 === 0);
    }

    // Reserve format info cells & dark module
    for (let i = 0; i <= 8; i++) {
      if (!reserved[8][i]) setF(8, i, false);
      if (!reserved[i][8]) setF(i, 8, false);
    }
    for (let i = 0; i < 8; i++) {
      if (!reserved[8][size - 1 - i]) setF(8, size - 1 - i, false);
      if (i < 7 && !reserved[size - 1 - i][8]) setF(size - 1 - i, 8, false);
    }
    setF(size - 8, 8, true); // Dark module

    // Version info (V >= 7)
    if (version >= 7) {
      const vBits = bchVersionInfo(version);
      for (let i = 0; i < 18; i++) {
        const bit = ((vBits >>> i) & 1) === 1;
        const r = Math.floor(i / 3);
        const c = size - 11 + (i % 3);
        setF(r, c, bit);
        setF(c, r, bit);
      }
    }

    return { size, mods, reserved };
  }

  function placeDataBits(mat, codewords) {
    const { size, mods, reserved } = mat;
    const totalBits = codewords.length * 8;
    let bitIdx = 0;
    let up = true;
    for (let col = size - 1; col >= 1; col -= 2) {
      if (col === 6) col--; // Skip vertical timing column
      for (let step = 0; step < size; step++) {
        const r = up ? (size - 1 - step) : step;
        for (let dc = 0; dc < 2; dc++) {
          const c = col - dc;
          if (reserved[r][c]) continue;
          let dark = false;
          if (bitIdx < totalBits) {
            dark = ((codewords[bitIdx >>> 3] >>> (7 - (bitIdx & 7))) & 1) === 1;
            bitIdx++;
          }
          mods[r][c] = dark;
        }
      }
      up = !up;
    }
  }

  function maskBit(mask, r, c) {
    switch (mask) {
      case 0: return ((r + c) & 1) === 0;
      case 1: return (r & 1) === 0;
      case 2: return (c % 3) === 0;
      case 3: return ((r + c) % 3) === 0;
      case 4: return ((Math.floor(r / 2) + Math.floor(c / 3)) & 1) === 0;
      case 5: return (((r * c) & 1) + ((r * c) % 3)) === 0;
      case 6: return ((((r * c) & 1) + ((r * c) % 3)) & 1) === 0;
      default: return ((((r + c) & 1) + ((r * c) % 3)) & 1) === 0;
    }
  }

  function applyFormatBits(mods, size, ecc, mask) {
    const fmt = bchFormatInfo(ecc, mask);
    const bitAt = (i) => ((fmt >>> i) & 1) === 1;
    // Top-left copy (bit 14..0)
    const c1 = [
      [8, 0], [8, 1], [8, 2], [8, 3], [8, 4], [8, 5], [8, 7], [8, 8],
      [7, 8], [5, 8], [4, 8], [3, 8], [2, 8], [1, 8], [0, 8]
    ];
    for (let i = 0; i < 15; i++) {
      mods[c1[i][0]][c1[i][1]] = bitAt(14 - i);
    }
    // Split copy (bit 14..8 bottom-left vertical, bit 7..0 top-right horizontal)
    for (let i = 0; i < 7; i++) mods[size - 1 - i][8] = bitAt(14 - i);
    for (let i = 0; i < 8; i++) mods[8][size - 8 + i] = bitAt(7 - i);
    mods[size - 8][8] = true;
  }

  function penaltyScore(mods, size) {
    let score = 0;
    const evalLine = (arr) => {
      let run = 1;
      for (let i = 1; i < size; i++) {
        if (arr[i] === arr[i - 1]) run++;
        else {
          if (run >= 5) score += 3 + (run - 5);
          run = 1;
        }
      }
      if (run >= 5) score += 3 + (run - 5);
      // Finder-like 1:1:3:1:1 with 4 light modules on either side
      for (let i = 0; i <= size - 11; i++) {
        const p1 = arr[i] && !arr[i+1] && arr[i+2] && arr[i+3] && arr[i+4] && !arr[i+5] && arr[i+6] && !arr[i+7] && !arr[i+8] && !arr[i+9] && !arr[i+10];
        const p2 = !arr[i] && !arr[i+1] && !arr[i+2] && !arr[i+3] && arr[i+4] && !arr[i+5] && arr[i+6] && arr[i+7] && arr[i+8] && !arr[i+9] && arr[i+10];
        if (p1 || p2) score += 40;
      }
    };
    const colBuf = new Array(size);
    for (let r = 0; r < size; r++) {
      evalLine(mods[r]);
      for (let c = 0; c < size; c++) colBuf[c] = mods[c][r];
      evalLine(colBuf);
    }
    let dark = 0;
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        if (mods[r][c]) dark++;
        if (r < size - 1 && c < size - 1) {
          const v = mods[r][c];
          if (mods[r][c + 1] === v && mods[r + 1][c] === v && mods[r + 1][c + 1] === v) score += 3;
        }
      }
    }
    const pct = (dark * 100) / (size * size);
    score += Math.floor(Math.abs(pct - 50) / 5) * 10;
    return score;
  }

  function encode(text, preferredEcc) {
    const bytes = utf8Bytes(text);
    const chosen = pickVersionAndEcc(bytes.length, preferredEcc || "M");
    if (!chosen) return null;
    const { version, ecc, capBytes, countBits } = chosen;
    const codewords = buildCodewords(bytes, version, ecc, capBytes, countBits);
    const base = makeEmptyMatrix(version);
    placeDataBits(base, codewords);

    let bestMods = null;
    let bestScore = Infinity;
    for (let mask = 0; mask < 8; mask++) {
      const m = base.mods.map(row => row.slice());
      for (let r = 0; r < base.size; r++) {
        for (let c = 0; c < base.size; c++) {
          if (!base.reserved[r][c] && maskBit(mask, r, c)) m[r][c] = !m[r][c];
        }
      }
      applyFormatBits(m, base.size, ecc, mask);
      const sc = penaltyScore(m, base.size);
      if (sc < bestScore) {
        bestScore = sc;
        bestMods = m;
      }
    }
    return { version, size: base.size, ecc, byteLen: bytes.length, modules: bestMods };
  }

  function toSVG(qr, opts) {
    if (!qr || !qr.modules) return "";
    const quiet = (opts && Number.isFinite(opts.quiet)) ? opts.quiet : 4;
    const fg = (opts && opts.fg) || "#111827";
    const bg = (opts && opts.bg) || "#FFFFFF";
    const dim = qr.size + quiet * 2;
    let d = "";
    for (let r = 0; r < qr.size; r++) {
      const row = qr.modules[r];
      for (let c = 0; c < qr.size; c++) {
        if (row[c]) d += `M${c + quiet},${r + quiet}h1v1h-1z`;
      }
    }
    const px = (opts && opts.size) ? ` width="${opts.size}" height="${opts.size}"` : "";
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${dim} ${dim}"${px} shape-rendering="crispEdges" role="img" aria-label="Mã QR offline (V${qr.version}-${qr.ecc})"><rect width="${dim}" height="${dim}" fill="${bg}"/><path d="${d}" fill="${fg}"/></svg>`;
  }

  function renderToPNGDataUrl(qr, pxSize) {
    if (!qr || typeof document === "undefined") return "";
    const quiet = 4;
    const dim = qr.size + quiet * 2;
    const target = Math.max(240, Number(pxSize) || 600);
    const scale = Math.max(4, Math.floor(target / dim));
    const canvas = document.createElement("canvas");
    canvas.width = dim * scale;
    canvas.height = dim * scale;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#111827";
    for (let r = 0; r < qr.size; r++) {
      for (let c = 0; c < qr.size; c++) {
        if (qr.modules[r][c]) ctx.fillRect((c + quiet) * scale, (r + quiet) * scale, scale, scale);
      }
    }
    return canvas.toDataURL("image/png");
  }

  function closeQRSheet() {
    if (typeof document === "undefined") return;
    const ov = document.getElementById("kd-qr-overlay");
    if (ov) ov.classList.remove("open");
  }

  function ensureModal() {
    let ov = document.getElementById("kd-qr-overlay");
    if (ov) return ov;
    ov = document.createElement("div");
    ov.id = "kd-qr-overlay";
    ov.setAttribute("role", "dialog");
    ov.setAttribute("aria-modal", "true");
    ov.setAttribute("aria-label", "Mã QR chia sẻ offline");
    ov.innerHTML = `<div class="kd-gc-qr-sheet" id="kd-qr-sheet-card"></div>`;
    ov.addEventListener("click", (e) => {
      if (e.target === ov) closeQRSheet();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && ov.classList.contains("open")) closeQRSheet();
    });
    document.body.appendChild(ov);
    return ov;
  }

  function openQRSheet(opts) {
    if (typeof document === "undefined" || !opts) return false;
    const ov = ensureModal();
    const card = document.getElementById("kd-qr-sheet-card");
    let useAlt = false;

    const renderBody = () => {
      const payload = (useAlt && opts.altPayload) ? String(opts.altPayload) : String(opts.payload || "");
      const qr = encode(payload, opts.ecc || "M");
      const hasAlt = !!opts.altPayload;
      const svg = qr ? toSVG(qr) : "";
      const fnBase = (opts.filename || "kham-du-qr").replace(/[^a-zA-Z0-9_-]/g, "-");

      card.innerHTML = `
        <div class="kd-gc-qr-head">
          <div style="min-width:0;">
            <div class="kd-gc-qr-title">${esc(opts.title || "Mã QR Offline")}</div>
            ${opts.subtitle ? `<div class="kd-gc-qr-sub">${esc(opts.subtitle)}</div>` : ""}
          </div>
          <button type="button" id="kd-qr-close-btn" class="kd-gc-qr-close" aria-label="Đóng">×</button>
        </div>
        ${hasAlt ? `
          <div class="ios-segmented grid-cols-2" style="margin-bottom:10px;">
            <button type="button" id="kd-qr-mode-primary" class="ios-seg-btn ${!useAlt ? "active" : ""}">${esc(opts.primaryLabel || "Liên kết QR")}</button>
            <button type="button" id="kd-qr-mode-alt" class="ios-seg-btn ${useAlt ? "active" : ""}">${esc(opts.altLabel || "Mã văn bản")}</button>
          </div>
        ` : ""}
        <div class="kd-gc-qr-frame">
          ${qr ? svg : `<div class="kd-gc-qr-err">Dữ liệu (${utf8Bytes(payload).length} byte) vượt dung lượng QR tối đa (${MAX_BYTES} byte). Hãy dùng nút Sao chép hoặc xuất tệp .JSON.</div>`}
        </div>
        <div class="kd-gc-qr-meta">
          ${qr ? `Chuẩn ISO/IEC 18004 · Phiên bản ${qr.version}-${qr.ecc} · ${qr.byteLen} byte · 100% Offline` : "Không thể nén thành mã QR"}
        </div>
        ${opts.caption ? `<div class="kd-gc-qr-cap">${esc(opts.caption)}</div>` : ""}
        <div class="kd-gc-qr-actions">
          <button type="button" id="kd-qr-copy-btn" class="kd-tp-btn kd-tp-btn-soft">Sao chép</button>
          <button type="button" id="kd-qr-dl-png-btn" class="kd-tp-btn kd-tp-btn-primary" ${qr ? "" : "disabled"}>Tải PNG</button>
          <button type="button" id="kd-qr-dl-svg-btn" class="kd-tp-btn" ${qr ? "" : "disabled"}>Tải SVG</button>
        </div>
      `;

      const cb = document.getElementById("kd-qr-close-btn");
      if (cb) cb.addEventListener("click", closeQRSheet);
      const mp = document.getElementById("kd-qr-mode-primary");
      if (mp) mp.addEventListener("click", () => { useAlt = false; renderBody(); });
      const ma = document.getElementById("kd-qr-mode-alt");
      if (ma) ma.addEventListener("click", () => { useAlt = true; renderBody(); });
      const cp = document.getElementById("kd-qr-copy-btn");
      if (cp) cp.addEventListener("click", () => {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(payload).then(() => {
            if (typeof global.showToast === "function") global.showToast("Đã sao chép nội dung mã QR", "copy");
          }).catch(() => {});
        }
      });
      const dlPng = document.getElementById("kd-qr-dl-png-btn");
      if (dlPng && qr) dlPng.addEventListener("click", () => {
        const a = document.createElement("a");
        a.href = renderToPNGDataUrl(qr, 600);
        a.download = `${fnBase}.png`;
        document.body.appendChild(a); a.click(); a.remove();
        if (typeof global.showToast === "function") global.showToast("Đã tải ảnh QR (.PNG)", "download");
      });
      const dlSvg = document.getElementById("kd-qr-dl-svg-btn");
      if (dlSvg && qr) dlSvg.addEventListener("click", () => {
        const blob = new Blob([svg], { type: "image/svg+xml;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url; a.download = `${fnBase}.svg`;
        document.body.appendChild(a); a.click(); a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
        if (typeof global.showToast === "function") global.showToast("Đã tải mã QR vector (.SVG)", "download");
      });
    };

    renderBody();
    ov.classList.add("open");
    return true;
  }

  global.KhamDuQR = {
    MAX_VERSION,
    MAX_BYTES,
    EC_TABLE,
    ALIGN_POS,
    makeEmptyMatrix,
    dataCapacity,
    utf8Bytes,
    encode,
    toSVG,
    renderToPNGDataUrl,
    openQRSheet,
    closeQRSheet
  };
})(typeof window !== "undefined" ? window : globalThis);
