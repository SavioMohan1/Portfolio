import { chromium } from "playwright";
import { preview } from "vite";
import assert from "node:assert/strict";
import { mkdirSync } from "node:fs";
mkdirSync("checks", { recursive: true });
const server = await preview({ preview: { port: 4187, strictPort: true } });
const b = await chromium.launch({
  channel: "chrome",
  args: ["--enable-unsafe-swiftshader"],
});
const errors = [];
try {
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  p.on("pageerror", (e) => errors.push(e.message));
  p.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  await p.addInitScript(() => {
    window.drawCount = 0;
    const draw = WebGL2RenderingContext.prototype.drawArrays;
    WebGL2RenderingContext.prototype.drawArrays = function (...args) {
      window.drawCount++;
      return draw.apply(this, args);
    };
  });
  await p.goto("http://localhost:4187/Portfolio/");
  await p
    .getByText("A Savio's Original", { exact: true })
    .waitFor({ timeout: 3500 });
  await p.waitForTimeout(560);
  const snap = async (name) =>
    p.screenshot({ path: "checks/" + name + ".png" });
  await snap("studio");
  await p.keyboard.press("Enter");
  await p.getByRole("button", { name: /Savio/ }).first().click();
  await p.waitForSelector(".universe canvas.ready", { timeout: 9000 });
  const draws = () => p.evaluate(() => window.drawCount);
  const first = await draws();
  await p.waitForTimeout(1700);
  assert.ok((await draws()) > first);
  await p.emulateMedia({ reducedMotion: "reduce" });
  await p.waitForTimeout(600);
  const stopped = await draws();
  await p.waitForTimeout(300);
  assert.equal(await draws(), stopped);
  await p.mouse.move(5, 5);
  for (const [name, selector] of Object.entries({
    cards: '[aria-label="Continue exploring"]',
    about: "#about",
    journey: "#journey",
    originals: "#originals",
    picks: "#picks",
  })) {
    await p
      .locator(selector)
      .evaluate((el) => el.scrollIntoView({ block: "center" }));
    await p.waitForTimeout(1600);
    const r = await p.locator(".universe").boundingBox();
    assert.deepEqual(r, { x: 0, y: 0, width: 1440, height: 900 });
    await snap(name);
  }
  console.log(
    "Draws",
    stopped,
    "illustrations",
    await p.locator("[data-art]").count(),
  );
  assert.equal(await p.locator('[data-art="undefined"]').count(), 0);
  assert.equal(await p.locator("#picks [data-art]").count(), 10);
  assert.equal(await p.locator("#originals [data-art]").count(), 7);
  assert.equal(await p.locator("#journey [data-art]").count(), 3);
} finally {
  await b.close();
  await server.close();
}
assert.deepEqual(errors, []);
