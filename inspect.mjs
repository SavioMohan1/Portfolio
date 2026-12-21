import { chromium } from "playwright";
import { preview } from "vite";
import { mkdirSync } from "node:fs";
const server = await preview({ preview: { port: 4185, strictPort: true } });
const b = await chromium.launch({ channel: "chrome" });
mkdirSync("checks", { recursive: true });
try {
  await Promise.all(
    [
      [1440, 900],
      [390, 844],
      [768, 1024],
    ].map(async ([width, height]) => {
      const p = await b.newPage({ viewport: { width, height } });
      p.on("pageerror", (e) => console.log("ERROR", e.message));
      p.on("console", (m) => {
        if (m.type() === "error") console.log(m.text());
      });
      p.on("response", (r) => {
        if (!r.ok()) console.log(r.url(), r.status());
      });
      const snap = async (name, ms) => {
        await p.waitForTimeout(ms);
        await p.screenshot({ path: "checks/" + name + width + ".png" });
      };
      await p.goto("http://localhost:4185/Portfolio/");
      await snap("opening", 3350);
      await p.keyboard.press("Enter");
      await snap("profiles", 1200);
      const bounds = await p
        .locator('button img[src$="savio.webp"]')
        .first()
        .evaluate((img) => {
          const a = img.getBoundingClientRect(),
            b = img.parentElement.getBoundingClientRect();
          return (
            img.complete &&
            a.left >= b.left &&
            a.right <= b.right &&
            a.top >= b.top &&
            a.bottom <= b.bottom + 1 &&
            Math.abs(
              a.width / a.height - img.naturalWidth / img.naturalHeight,
            ) < 0.01
          );
        });
      if (!bounds) throw new Error("Avatar bounds at " + width);

      await p
        .getByRole("button", { name: /Savio/i })
        .first()
        .click({ timeout: 4000 });
      await snap("home", 2200);
      console.log(
        width,
        await p.evaluate(() => [
          document.documentElement.scrollWidth,
          document.querySelector(".universe canvas").className,
        ]),
      );
      await p.close();
    }),
  );
} finally {
  await b.close();
  await server.close();
}
