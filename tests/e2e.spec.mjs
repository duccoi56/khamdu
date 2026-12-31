// Kham Dư v33.0 — Bộ kiểm thử E2E tự động (Playwright)
// Chạy cục bộ: npm run test:e2e
import { test, expect } from "@playwright/test";

const BASE = process.env.KD_BASE_URL || "http://localhost:4173";

test.describe("Kham Dư v33.0 — Kiểm thử E2E đa thiết bị", () => {
  test("1. Mở trang chủ, nạp đủ mô-đun JS & không có lỗi console", async ({ page }) => {
    const errors = [];
    page.on("pageerror", (err) => errors.push(String(err)));
    await page.goto(`${BASE}/index.html`, { waitUntil: "networkidle" });
    await expect(page.locator("h1").first()).toBeVisible();
    expect(errors).toEqual([]);
  });

  test("2. Kiểm tra 4 PWA shortcuts (?shortcut=audit|fs|compass|gallery)", async ({ page }) => {
    for (const sc of ["audit", "fs", "compass", "gallery"]) {
      await page.goto(`${BASE}/index.html?shortcut=${sc}`, { waitUntil: "networkidle" });
      await page.waitForTimeout(250);
      await expect(page.locator("body")).toBeVisible();
    }
  });

  test("3. Kiểm tra góc biên 0° (chính Bắc) trên Tinh Bàn không bị đổi thành 180°", async ({ page }) => {
    await page.goto(`${BASE}/index.html?shortcut=fs`, { waitUntil: "networkidle" });
    const deg = await page.evaluate(() => {
      if (typeof calcFlyingStarChart !== "function") return null;
      return calcFlyingStarChart(9, 0, 0, "ha-quai", 0).deg;
    });
    expect(deg).toBe(0);
  });

  test("4. Tìm kiếm tiếng Việt không dấu & chịu lỗi chính tả (KhamDuSearch)", async ({ page }) => {
    await page.goto(`${BASE}/index.html`, { waitUntil: "networkidle" });
    const ok = await page.evaluate(() => {
      return window.KhamDuSearch
        && window.KhamDuSearch.matchVN("Huyền Không Phi Tinh Vận 9", "huyen khong")
        && window.KhamDuSearch.matchVN("Huyền Không Phi Tinh", "huyen khog");
    });
    expect(ok).toBe(true);
  });

  test("5. Phục vụ được ảnh thumbnail 480px trong Thư viện 145 Tranh", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 }); // iPhone 14 viewport
    await page.goto(`${BASE}/index.html?shortcut=gallery`, { waitUntil: "networkidle" });
    await page.waitForTimeout(300);
    const thumbCount = await page.locator('#ag-grid img[src^="./assets/thumbs/"]').count();
    expect(thumbCount).toBe(145);
  });

  test("6. Hồi quy App-Shell iOS & Công cụ Thực Địa Gói A (v32.0)", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(`${BASE}/index.html`, { waitUntil: "networkidle" });
    const ch18 = page.locator('.article-open-card[data-article-id="ch-18"]').first();
    await ch18.scrollIntoViewIfNeeded();
    const beforeClickTop = await page.evaluate(() => document.getElementById("app-scroll").scrollTop);
    await ch18.click();
    await page.waitForTimeout(300);
    await page.evaluate(() => {
      const sc = document.getElementById("app-scroll");
      sc.scrollTop = Math.round((sc.scrollHeight - sc.clientHeight) * 0.65);
    });
    await page.waitForTimeout(400);
    await page.locator("#nav-back-btn").click();
    await page.waitForTimeout(300);
    const shell = await page.evaluate(() => ({
      winY: window.scrollY,
      scTop: document.getElementById("app-scroll").scrollTop,
      nbTop: Math.round(document.getElementById("ios-navbar").getBoundingClientRect().top),
      tbBottom: Math.round(document.getElementById("ios-tabbar").getBoundingClientRect().bottom)
    }));
    expect({ winY: shell.winY, nbTop: shell.nbTop, tbBottom: shell.tbBottom }).toEqual({ winY: 0, nbTop: 0, tbBottom: 844 });
    expect(Math.abs(shell.scTop - beforeClickTop)).toBeLessThanOrEqual(40);

    await page.locator('.tab-btn[data-tab="tools"]').click();
    await page.locator('.tool-seg-btn[data-sub="van9"]').click();
    await page.locator("#van9-toggle-shift-btn").click();
    await expect(page.locator("#van9-shift-panel")).toBeVisible();
    await page.locator('.tool-seg-btn[data-sub="trachnhat"]').click();
    await expect(page.locator(".tn-hour-pick")).toHaveCount(12);
    await page.locator('.tool-seg-btn[data-sub="loban"]').click();
    await expect(page.locator(".kd-tp-tape-svg")).toBeVisible();
  });

  test("7. Gói C (v33.0): QR offline, Hồ sơ hợp nhất & List Scroll Memory", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(`${BASE}/index.html`, { waitUntil: "networkidle" });
    await page.evaluate(() => { document.getElementById("app-scroll").scrollTop = 520; });
    await page.locator('.article-open-card').first().click();
    await page.waitForTimeout(250);
    await page.locator("#nav-back-btn").click();
    await page.waitForTimeout(250);
    const restored = await page.evaluate(() => document.getElementById("app-scroll").scrollTop);
    expect(restored).toBeGreaterThanOrEqual(450);

    await page.locator('.tab-btn[data-tab="tools"]').click();
    await page.locator('.tool-seg-btn[data-sub="van9"]').click();
    await page.locator("#qr-van9-btn").click();
    await expect(page.locator("#kd-qr-overlay.open .kd-gc-qr-frame svg")).toBeVisible();
    await page.locator("#kd-qr-close-btn").click();

    await page.locator('.tab-btn[data-tab="saved"]').click();
    await page.locator("#snapshot-home-btn").click();
    await page.waitForTimeout(250);
    await expect(page.locator(".kd-gc-dossier").first()).toBeVisible();
    await page.locator(".kd-gc-todo-sum").first().click();
    await page.locator(".hp-auto-todo-btn").first().click();
    await page.waitForTimeout(200);
    await expect(page.locator(".kd-gc-todo-row").first()).toBeVisible();
  });
});
