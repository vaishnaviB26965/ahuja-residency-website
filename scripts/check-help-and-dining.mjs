import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";

// Requires the built app, published local venue fixtures and agent-browser.
// Only navigates and opens disclosures; never submits guest forms.
const origin = process.argv[2] ?? "http://127.0.0.1:3000";
assert.ok(["localhost", "127.0.0.1"].includes(new URL(origin).hostname));
const session = `help-dining-${process.pid}`;
function browser(...args) {
  const response = JSON.parse(execFileSync("agent-browser", ["--session", session, "--json", ...args], {
    encoding: "utf8", timeout: 60000, maxBuffer: 8 * 1024 * 1024,
  }));
  assert.equal(response.success, true, response.error ?? args.join(" "));
  return response.data;
}
const evaluate = (code) => browser("eval", code).result;
function open(path) {
  browser("open", `${origin}${path}`);
  browser("wait", "main");
  evaluate("document.fonts.ready");
}

try {
  for (const locale of ["", "/ja"]) {
    open(`${locale}/food-beverages/?design=new`);
    const directory = evaluate(`({
      cities: [...document.querySelectorAll('.restaurants-new-directory h3')].map(n => n.textContent),
      counts: [...document.querySelectorAll('.restaurants-new-directory-cities section')].map(n => n.querySelectorAll('li').length),
      links: [...document.querySelectorAll('.restaurants-new-directory li a')].map(a => ({
        href: a.getAttribute('href'), text: a.textContent.trim(), label: a.getAttribute('aria-label'),
      })),
    })`);
    assert.deepEqual(directory.cities, locale ? ["グルグラム", "プネー"] : ["Gurugram", "Pune"]);
    assert.deepEqual(directory.counts, [5, 2]);
    const hotels = directory.links.filter(a => a.href.startsWith("/"));
    assert.equal(new Set(hotels.map(a => a.href)).size, 7);
    for (const link of hotels) {
      assert.ok(link.href.startsWith(`${locale}/hotels/`));
      assert.equal(new URL(link.href, origin).searchParams.get("design"), "new");
      assert.equal((await fetch(new URL(link.href, origin))).status, 200, link.href);
    }
    for (const link of directory.links.filter(a => !a.href.startsWith("/"))) {
      assert.equal(new URL(link.href).hostname, "www.google.com");
      assert.ok(link.label?.includes(link.text), `Accessible name must contain visible text: ${link.text}`);
      assert.ok(link.label?.includes("Google"));
    }
    for (const width of [320, 375, 861, 1440]) {
      browser("set", "viewport", String(width), "1000");
      assert.equal(evaluate("document.documentElement.scrollWidth > innerWidth + 1"), false, `${locale}: overflow at ${width}`);
      assert.equal(evaluate("getComputedStyle(document.querySelector('.restaurants-new-pair')).gridTemplateColumns.split(' ').length"), width > 860 ? 2 : 1);
      assert.equal(evaluate("[...document.querySelectorAll('.restaurants-new-directory li a')].every(a => a.getBoundingClientRect().height >= 24)"), true);
      assert.deepEqual(browser("errors").errors, []);
    }
    browser("set", "viewport", "1440", "1000");
    assert.equal(evaluate("(() => { const rows = [...document.querySelectorAll('.restaurants-new-pair-actions')]; return Math.abs(rows[0].getBoundingClientRect().bottom - rows[1].getBoundingClientRect().bottom) < 1; })()"), true);
    for (const selector of [".restaurants-new-hero-image", ".restaurants-new-pair > section:first-child img", ".restaurants-new-pair > section:last-child img"]) {
      assert.equal(evaluate(`(async () => { const img = document.querySelector(${JSON.stringify(selector)}); img.scrollIntoView(); return img.decode().then(() => true).catch(() => false); })()`), true, selector);
    }
    browser("set", "viewport", "320", "1000");
    evaluate("document.documentElement.style.fontSize = '200%'");
    assert.equal(evaluate("document.documentElement.scrollWidth > innerWidth + 1"), false, `${locale}: enlarged dining overflow`);

    open(`${locale}/faqs/?design=new`);
    assert.equal(evaluate("document.querySelector('main > section:nth-child(2)').classList.contains('help-new-faqs')"), true);
    evaluate("document.querySelector('.help-new-faqs summary').focus()");
    browser("press", "Enter");
    assert.equal(evaluate("document.querySelector('.help-new-faqs details').open"), true);
    assert.equal(evaluate("document.documentElement.scrollWidth > innerWidth + 1"), false);
    assert.deepEqual(browser("errors").errors, []);
    for (const route of ["food-beverages", "faqs"]) {
      open(`${locale}/${route}/`);
      assert.equal(evaluate("!!document.querySelector('.restaurants-new-pair, .help-new-faqs')"), false);
    }
    console.log(`${locale || "English"}: dining directory, links, responsive layout, images, enlarged text, FAQ order/keyboard and current-design isolation pass`);
  }
} finally {
  browser("close");
}
