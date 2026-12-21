import { chromium } from "playwright";
import assert from "node:assert/strict";
import { preview } from "vite";
import { mkdirSync } from "node:fs";
mkdirSync("checks", { recursive: true });
const server = await preview({ preview: { port: 4186, strictPort: true } });
const b = await chromium.launch({ channel: "chrome" });
const errors = [];
const url = "http://localhost:4186/Portfolio/";
try {
  for (const [width, height, profile] of [
    [390, 844, "Developer"],
    [1440, 900, "Recruiter"],
    [768, 1024, "Creative"],
  ]) {
    const p = await b.newPage({
      viewport: { width, height },
      reducedMotion: "reduce",
    });
    p.on("pageerror", (e) => errors.push(e.message));
    p.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text());
    });
    p.on("response", (r) => {
      if (!r.ok() && r.status() !== 304)
        errors.push(r.status() + " " + r.url());
    });
    p.setDefaultTimeout(5000);
    await p.goto(url);
    const button = (name) => p.getByRole("button", { name }).first();
    await button(/SKIP INTRO/i).click();
    await button(new RegExp(profile)).click();
    await p.waitForSelector("#top");
    await p.waitForTimeout(1600);
    console.log(
      width,
      profile,
      await p.evaluate(() => document.documentElement.scrollWidth),
    );
    assert.equal(
      await p.evaluate(() => document.documentElement.scrollWidth),
      width,
    );
    await button(/Play Intro/).click();
    await p.waitForSelector('[aria-label="Intro highlight reel"]');
    await p.keyboard.press("ArrowRight");
    await p.keyboard.press("Escape");
    await p.waitForSelector('[role="dialog"]', { state: "detached" });
    if (profile === "Recruiter") {
      await button(/View Resume/).click();
      await p.waitForSelector("iframe");
      await p.keyboard.press("Escape");
      await p.waitForSelector('[role="dialog"]', { state: "detached" });
    } else {
      await button(/My Work/).click();
      await p.waitForTimeout(900);
    }
    for (const project of [
      "Epsilon India",
      "ReferKaro",
      "OutbidIndie",
      "Christ Incubation Wing",
      "Accessible translator",
      "Redrob",
      "Invoice automation",
    ]) {
      const card = p.getByRole("button", {
        name: "Open " + project,
        exact: true,
      });
      await card.scrollIntoViewIfNeeded();
      await card.click();
      await p.waitForSelector('[aria-label="Close project"]');
      await p.waitForTimeout(800);
      const modal = p.locator('[role="dialog"]');
      assert.ok(
        (await modal.innerText()).toLowerCase().includes(project.toLowerCase()),
      );
      if (project === "ReferKaro")
        await p.screenshot({ path: "checks/project" + width + ".png" });
      await p.keyboard.press("Escape");
      await p.waitForSelector('[role="dialog"]', { state: "detached" });
    }
    assert.ok((await p.locator("body").innerText()).includes("Epsilon India"));
    assert.ok(
      await p
        .locator(
          'a[href="https://drive.google.com/file/d/1je8nkGsRXz3m37mqVf2AXAjmOAC2-G-2/view?usp=drivesdk"]',
        )
        .count(),
    );
    await p.close();
  }
} finally {
  console.log(errors);
  await b.close();
  await server.close();
}
assert.deepEqual(errors, []);
