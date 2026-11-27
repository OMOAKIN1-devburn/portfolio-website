// Run with the dev server on:  npm run dev   (terminal 1)   then   npm run shots   (terminal 2)
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";

const URL = process.env.SITE_URL ?? "http://localhost:5173";
const sizes = {
  mobile: { width: 390, height: 844 },
  tablet: { width: 820, height: 1180 },
  desktop: { width: 1440, height: 900 },
};

mkdirSync("screenshots", { recursive: true });
const browser = await chromium.launch();

for (const [label, viewport] of Object.entries(sizes)) {
  for (const theme of ["light", "dark"]) {
    const context = await browser.newContext({ viewport, colorScheme: theme });
    const page = await context.newPage();
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => m.type() === "error" && errors.push(m.text()));

    await page.goto(URL, { waitUntil: "networkidle" });
    const sideways = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth,
    );
    await page.screenshot({
      path: `screenshots/${label}-${theme}.png`,
      fullPage: true,
    });

    console.log(
      `${label}-${theme}: ${sideways ? "SIDEWAYS SCROLL!" : "fits"}${errors.length ? " | errors: " + errors.join("; ") : ""}`,
    );
    await context.close();
  }
}
await browser.close();
