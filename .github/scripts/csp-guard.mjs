// Fails if an HTML page has inline JavaScript the production CSP would block:
// <script> blocks without src whose sha256 is not in .github/csp-inline-hashes.txt,
// or inline event handlers (onclick=…), which a hash-based CSP never allows.
import { readFileSync, readdirSync, statSync } from "node:fs";
import { createHash } from "node:crypto";
import { join } from "node:path";

const allowed = new Set(
  readFileSync(".github/csp-inline-hashes.txt", "utf8").split("\n").map((l) => l.trim()).filter((l) => l && !l.startsWith("#")),
);
const pages = [];
const walk = (dir) => {
  for (const f of readdirSync(dir)) {
    if (f.startsWith(".") || f === "node_modules") continue;
    const p = join(dir, f);
    if (statSync(p).isDirectory()) walk(p);
    else if (p.endsWith(".html")) pages.push(p);
  }
};
walk(".");

let bad = 0;
for (const page of pages) {
  const html = readFileSync(page, "utf8");
  for (const m of html.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/gi)) {
    const hash = "sha256-" + createHash("sha256").update(m[1]).digest("base64");
    if (!allowed.has(hash)) { bad++; console.log(`✗ ${page}: inline <script> not allowed by the CSP (${hash})`); }
  }
  for (const m of html.matchAll(/<[^>]+\s(on[a-z]+)\s*=/gi)) { bad++; console.log(`✗ ${page}: inline event handler ${m[1]}=`); }
}
console.log(bad ? `\n${bad} problem(s). Move the code to a .js file, or add its hash here AND to the CSP in /opt/caddy/sites/juanrome.caddy.` : `✓ ${pages.length} pages, no inline JavaScript outside the CSP`);
process.exit(bad ? 1 : 0);
