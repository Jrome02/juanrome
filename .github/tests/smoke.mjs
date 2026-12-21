// Smoke tests in a real browser. Usage: node smoke.mjs http://localhost:8000
import puppeteer from "puppeteer";

const base = (process.argv[2] || "http://localhost:8000").replace(/\/$/, "");
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const browser = await puppeteer.launch({ args: ["--no-sandbox"] });
let failed = 0;

async function check(name, url, viewport, body) {
  const page = await browser.newPage();
  await page.setCacheEnabled(false); // every check starts like a first visit
  await page.setViewport(viewport);
  const errors = [];
  page.on("pageerror", (e) => errors.push(`JS: ${e.message}`));
  page.on("console", (m) => m.type() === "error" && errors.push(`console: ${m.text()}`));
  page.on("requestfailed", (r) => errors.push(`failed: ${r.url()}`));
  try {
    const res = await page.goto(base + url, { waitUntil: "networkidle0" });
    if (!res.ok()) throw new Error(`HTTP ${res.status()}`);
    await body(page);
    if (errors.length) throw new Error(errors.join("; "));
    console.log(`✓ ${name}`);
  } catch (e) {
    failed++;
    console.log(`✗ ${name}: ${e.message}`);
  }
  await page.close();
}

const desktop = { width: 1440, height: 900 };
const phone = { width: 390, height: 844, isMobile: true, hasTouch: true };

await check("home, desktop: the run finishes and prints every line", "/", desktop, async (p) => {
  await p.waitForFunction(() => document.querySelector(".exit.shown"), { timeout: 10000 });
  const shown = await p.$$eval(".out li.shown", (l) => l.length);
  const total = await p.$$eval(".out li", (l) => l.length);
  if (shown !== total) throw new Error(`${shown}/${total} output lines`);
  if (!(await p.$eval(".top .btn", (e) => e.offsetParent !== null))) throw new Error("header CTA hidden");
});

await check("home, phone: the code window follows the run and expands", "/", phone, async (p) => {
  if (await p.$eval(".top .btn", (e) => e.offsetParent !== null)) throw new Error("header CTA should be hidden");
  await p.evaluate(() => document.querySelector(".editor").scrollIntoView({ block: "center" }));
  await p.waitForFunction(() => document.querySelector(".exit.shown"), { timeout: 12000 });
  await wait(400);
  if (!(await p.$eval(".code", (c) => c.scrollTop > 100))) throw new Error("code window did not follow the running line");
  await p.click(".expand");
  if (await p.$eval(".code", (c) => c.scrollHeight > c.clientHeight + 2)) throw new Error("'Show all' did not expand the code");
});

for (const [label, vp, h] of [["desktop", desktop, 484], ["phone", phone, 1214]]) {
  await check(`experience, ${label}: the map draws and a station opens its card`, "/experience/", vp, async (p) => {
    const stations = await p.$$eval(".st", (s) => s.length);
    if (stations < 16) throw new Error(`${stations} stations`);
    const svgH = await p.$eval(".map svg", (s) => Math.round(s.getBoundingClientRect().height));
    if (svgH !== h) throw new Error(`map is ${svgH}px tall, expected ${h} (reserved height out of sync)`);
    await p.click('.st[data-id="minipc"]');
    const title = await p.$eval(".card h2", (e) => e.textContent);
    if (title !== "The mini PC") throw new Error(`card shows "${title}"`);
  });
}

await browser.close();
process.exit(failed ? 1 : 0);
