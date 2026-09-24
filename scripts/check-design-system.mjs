import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";

// Requires a running local app and agent-browser. Never submits guest forms.
const origin = process.argv[2] ?? "http://localhost:3000";
assert.ok(["localhost", "127.0.0.1"].includes(new URL(origin).hostname));
const session = `ahuja-design-check-${process.pid}`;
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
  browser("wait", '[data-site-design="new"]');
  evaluate("document.fonts.ready.then(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))))");
}

const routes = [
  "/", "/blogs/search-listing/", "/hotels/hays-air-by-ahuja-residences/",
  "/food-beverages/", "/restaurants-banquet/", "/managed-housing/",
  "/gurugram/", "/about-us/", "/our-team/", "/faqs/", "/blogs/", "/thank-you/",
];
try {
  for (const locale of ["", "/ja"]) {
    for (const width of [390, 1440]) {
      browser("set", "viewport", String(width), "1000");
      for (const route of routes) {
        open(`${locale}${route}?design=new`);
        const state = evaluate(`(() => {
          const h1 = document.querySelector('main h1');
          return {
            title: h1?.textContent,
            weight: h1 ? getComputedStyle(h1).fontWeight : null,
            primary: getComputedStyle(document.documentElement).getPropertyValue('--design-primary').trim(),
            overflow: document.documentElement.scrollWidth > innerWidth + 1,
          };
        })()`);
        assert.ok(state.title, `${locale}${route}: missing title`);
        assert.equal(state.weight, "400", `${locale}${route}: heading weight`);
        assert.equal(state.primary, "#123a66");
        assert.equal(state.overflow, false, `${locale}${route}: overflow at ${width}`);
        assert.deepEqual(browser("errors").errors, [], `${locale}${route}: browser errors`);
      }
      console.log(`12 new-design pages: ${locale || "English"}, ${width}px pass`);
    }
  }

  for (const width of [1181, 1180, 861, 860, 560, 320]) {
    browser("set", "viewport", String(width), "900");
    open("/?design=new");
    const state = evaluate(`({
      desktop: getComputedStyle(document.querySelector('.site-header-new-desktop-nav')).display !== 'none',
      utility: getComputedStyle(document.querySelector('.site-header-new-utility')).display !== 'none',
      overflow: document.documentElement.scrollWidth > innerWidth + 1,
    })`);
    assert.equal(state.desktop, width > 1180, `navigation breakpoint at ${width}`);
    assert.equal(state.utility, width > 860, `utility breakpoint at ${width}`);
    assert.equal(state.overflow, false, `home overflow at ${width}`);
  }

  browser("set", "viewport", "390", "844");
  open("/?design=new");
  browser("click", ".site-header-new-mobile-actions button");
  browser("click", ".site-header-new-mobile-group summary");
  assert.equal(evaluate("document.querySelector('.site-header-new-mobile-group').open"), true);
  browser("press", "Escape");
  assert.equal(evaluate("!!document.querySelector('dialog[open]')"), false);
  assert.equal(evaluate("document.activeElement.matches('.site-header-new-mobile-actions button')"), true);
  browser("click", ".site-header-new-mobile-actions button");
  browser("set", "viewport", "1440", "1000");
  assert.equal(evaluate("!!document.querySelector('dialog[open]')"), false);

  open("/our-team/?design=new");
  const biography = ".about-new-board-actions button";
  browser("click", biography);
  assert.equal(evaluate("document.querySelector('.about-new-board-biography').dataset.expanded"), "true");
  assert.equal(evaluate("!!document.querySelector('dialog[open]')"), false);
  browser("click", biography);
  assert.equal(evaluate("document.querySelector('.about-new-board-biography').dataset.expanded"), "false");

  open("/hotels/hays-air-by-ahuja-residences/?design=new");
  assert.equal(evaluate("document.querySelectorAll('#property-amenities-list li').length"), 8);
  browser("click", ".property-new-amenities button");
  const amenities = evaluate("[...document.querySelectorAll('#property-amenities-list li')].map(item => item.textContent.trim().toLowerCase())");
  assert.ok(amenities.length > 8);
  assert.equal(new Set(amenities).size, amenities.length);
  browser("click", ".property-new-amenities button");
  assert.equal(evaluate("document.querySelectorAll('#property-amenities-list li').length"), 8);
  browser("click", ".property-new-heading-actions .design-button");
  assert.equal(evaluate("location.hash"), "#property-booking");

  open("/faqs/?design=new");
  assert.equal(evaluate("document.querySelectorAll('.help-new-direct-grid article').length"), 7);
  assert.equal(evaluate("[...document.querySelectorAll('.help-new-direct a')].every(a => a.textContent.replace(/[^+0-9]/g, '') === a.getAttribute('href').slice(4))"), true);
  open("/thank-you/?design=new&name=UntrustedPreviewName&ref=FAKE-RECEIPT");
  assert.equal(evaluate("/UntrustedPreviewName|FAKE-RECEIPT/.test(document.querySelector('main').textContent)"), false);

  browser("set", "viewport", "390", "844");
  for (const path of ["/", "/ja/", "/our-team/", "/ja/our-team/", "/faqs/", "/thank-you/"]) {
    open(`${path}?design=new`);
    evaluate("document.documentElement.style.fontSize = '200%'");
    assert.equal(evaluate("document.documentElement.scrollWidth > innerWidth + 1"), false, `${path}: 200% text overflow`);
  }
  browser("set", "media", "reduced-motion");
  open("/?design=new");
  assert.equal(evaluate("getComputedStyle(document.querySelector('h1')).animationName"), "none");
  assert.equal(evaluate("[...document.querySelectorAll('.home-new-press-logo img')].every(img => getComputedStyle(img).objectFit === 'contain')"), true);
  for (const path of ["/", "/about-us/", "/thank-you/"]) {
    browser("open", `${origin}${path}`);
    assert.equal(evaluate("getComputedStyle(document.documentElement).getPropertyValue('--design-primary').trim()"), "", `${path}: tokens leaked into current design`);
    assert.equal(evaluate("!!document.querySelector('.site-header-new')"), false);
  }
  console.log("Navigation, biographies, amenities, direct contacts, confirmation safety, enlarged text, reduced motion and current-design isolation pass.");
} finally {
  browser("close");
}
