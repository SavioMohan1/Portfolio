import { chromium } from "playwright";
import { preview } from "vite";
import assert from "node:assert/strict";
const server = await preview({ preview: { port: 4189, strictPort: true } });
const browser = await chromium.launch({ channel: "chrome" });
try {
  for (const width of [1440, 390, 768]) {
    const p = await browser.newPage({
      viewport: { width, height: 900 },
      reducedMotion: width === 768 ? "reduce" : "no-preference",
    });
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    p.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text());
    });
    p.setDefaultTimeout(7500);
    await p.goto("http://localhost:4189/Portfolio/");
    const btn = (name) => p.getByRole("button", { name }).first();
    await btn(/Skip intro/i).click();
    await btn(/Recruiter/).click();
    await p.waitForSelector("#top");
    await p.waitForTimeout(2300);
    async function check(card, shot = false) {
      await card.scrollIntoViewIfNeeded();
      await card.click();
      const dialog = p.locator("dialog[open]");
      await dialog.waitFor();
      await p.waitForTimeout(500);
      assert.ok((await dialog.innerText()).length > 75);
      assert.ok(
        await dialog.evaluate((el) => el.scrollWidth <= el.clientWidth),
      );
      if (shot) await p.screenshot({ path: "checks/details" + width + ".png" });
      await p.keyboard.press("Escape");
      await dialog.waitFor({ state: "detached" });
      assert.ok(await card.evaluate((el) => document.activeElement === el));
    }
    for (const card of await p.locator("#top .expand-card:visible").all())
      await check(card);
    await check(p.locator("#about .expand-card").first());
    await p.getByRole("tab", { name: /Internships/ }).click();
    await p.waitForTimeout(1000);
    await check(p.locator("#journey .expand-card").first(), true);
    await check(p.locator("#picks .expand-card").first());
    await check(btn(/Details for PCAP/));
    for (const url of [
      "https://www.instagram.com/p/C1_oaisxe9W/?gwpx=MXJkZjA4eDgzYW95cA==",
      "https://www.instagram.com/csakeng?fqnt=Y3ppcHZ2d251YTdm",
    ])
      assert.ok(await p.locator('a[href="' + url + '"]').count());
    const skill = p.locator("#skills button[aria-expanded]").first();
    await skill.click();
    await p.mouse.move(0, 0);
    assert.equal(await skill.getAttribute("aria-expanded"), "true");
    await skill.click();
    assert.equal(await skill.getAttribute("aria-expanded"), "false");
    await p.locator("footer").evaluate((el) => el.scrollIntoView());
    await p.waitForTimeout(1200);
    assert.equal(
      (await p.locator("footer p").innerText()).trim(),
      "Savio Mohan - @Established 2025",
    );
    let r = await p.locator("#contact h2").boundingBox();
    assert.ok(
      r.x >= 0 && r.x + r.width <= width && r.height < width * 0.16,
      JSON.stringify(r),
    );
    await p.screenshot({ path: "checks/closing" + width + ".png" });
    assert.deepEqual(errors, []);
    console.log(width, "passed");
    await p.close();
  }
} finally {
  await browser.close();
  await server.close();
}
