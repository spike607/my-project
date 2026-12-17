import test from "node:test";
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { chromium } from "playwright";

test("browser flow: camp → hunting setup → battle rounds → return, desktop and mobile", async () => {
  const baseUrl = process.env.BASE_URL || "http://127.0.0.1:4173/";
  const server = process.env.BASE_URL ? null : spawn("python3", ["-m", "http.server", "4173", "--bind", "127.0.0.1"], { stdio: "ignore" });
  let browser;
  try {
    let ready = false;
    for (let i = 0; i < 40; i++) {
      try { const response = await fetch(baseUrl); if (response.ok) { ready = true; break; } } catch {}
      await new Promise(resolve => setTimeout(resolve, 250));
    }
    assert.equal(ready, true, "static test server should start");
    browser = await chromium.launch({ headless: true });
    const page = await browser.newPage({ viewport: { width: 1365, height: 900 } });
    const pageErrors = [];
    page.on("pageerror", error => pageErrors.push(error.message));
    await page.goto(baseUrl, { waitUntil: "domcontentloaded" });
    await page.locator(".camp-map").waitFor();
    assert.equal(await page.locator(".camp-building").count(), 11);

    await page.locator('.camp-building[data-screen="hunt"]').click();
    await page.locator(".hunt-command").waitFor();
    assert.equal(await page.locator(".hunt-team-slot.occupied").count(), 3);
    await page.locator('[data-action="begin-hunt"]').click();
    await page.locator(".battle-screen-card").waitFor();
    await page.locator("#phaser-battle canvas").waitFor({ timeout: 30000 });
    await page.waitForTimeout(5000);
    await page.locator('[data-action="round"]').click();
    await page.locator("#phaser-battle canvas").waitFor({ timeout: 30000 });
    await page.locator('[data-action="round"]').click();
    await page.locator('.primary[data-action="leave"]').waitFor({ timeout: 10000 });
    assert.match(await page.locator(".battle-log").innerText(), /造成/);
    await page.locator('.primary[data-action="leave"]').click();
    await page.locator(".hunt-command").waitFor();
    await page.locator('[data-action="home"]').click();
    await page.locator(".camp-map").waitFor();

    await page.setViewportSize({ width: 390, height: 844 });
    await page.locator(".camp-map").waitFor();
    const layout = await page.locator(".camp-map").evaluate(map => {
      const bounds = map.getBoundingClientRect();
      const items = [...map.querySelectorAll(".camp-building")].map(node => node.getBoundingClientRect());
      return { width: bounds.width, itemsInside: items.every(item => item.width > 0 && item.left >= bounds.left - 1 && item.right <= bounds.right + 1) };
    });
    assert.ok(layout.width <= 390 && layout.width > 300);
    assert.equal(layout.itemsInside, true, "mobile facility buildings should remain inside the camp map");
    assert.deepEqual(pageErrors, [], "page should not emit uncaught JavaScript errors");
  } finally {
    if (browser) await browser.close();
    if (server) server.kill();
  }
});
