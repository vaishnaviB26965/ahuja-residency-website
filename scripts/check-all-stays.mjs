import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";

// Requires a local preview and agent-browser. Submits browse searches only.
const origin = process.argv[2] ?? "http://localhost:3000";
assert.ok(["localhost", "127.0.0.1"].includes(new URL(origin).hostname));
const session = `all-stays-check-${process.pid}`;
function browser(...args) {
  const response = JSON.parse(execFileSync("agent-browser", ["--session", session, "--json", ...args], {
    encoding: "utf8", timeout: 60000, maxBuffer: 8 * 1024 * 1024,
  }));
  assert.equal(response.success, true, response.error ?? args.join(" "));
  return response.data;
}
const evaluate = (code) => browser("eval", code).result;
function clickLink(scope, name) {
  const { snapshot } = browser("snapshot", "-i", "-s", scope);
  const line = snapshot.split("\n").find((line) => line.includes(`link "${name}"`));
  const ref = line?.match(/ref=(e\d+)/)?.[1];
  assert.ok(ref, `Missing link: ${name}`);
  browser("click", `@${ref}`);
}
function open(path) {
  browser("open", `${origin}${path}`);
  browser("wait", ".site-header-new");
  evaluate("document.fonts.ready");
}
function checkCount(locale) {
  const result = evaluate(`({
    heading: document.querySelector('main h1').textContent,
    count: document.querySelectorAll('.all-stays-list article').length,
  })`);
  const count = new Intl.NumberFormat(locale).format(result.count);
  assert.ok(result.heading.includes(locale === "en" ? `${count} ${result.count === 1 ? "stay" : "stays"}` : `${count}件`));
  return result.count;
}

try {
  for (const locale of ["en", "ja"]) {
    const path = `${locale === "en" ? "" : "/ja"}/blogs/search-listing/`;
    for (const width of [320, 800, 1440]) {
      browser("set", "viewport", String(width), "1000");
      open(`${path}`);
      assert.ok(checkCount(locale) > 0);
      assert.equal(evaluate("document.documentElement.scrollWidth > innerWidth + 1"), false);
      assert.equal(evaluate("[...document.querySelectorAll('.all-stays-type-link')].every(a => a.getBoundingClientRect().height >= 44)"), true);
      if (width === 800) {
        assert.equal(evaluate("document.querySelector('.property-listing-card-new-image img').sizes.includes('(max-width: 53.75rem) 92vw')"), true);
      }
    }

    browser("set", "viewport", "390", "844");
    // Seed native date controls from the route; browser automation cannot reliably
    // fill their platform-specific segmented editors. Submit the actual search form.
    open(`${path}?check-in=2026-10-01&check-out=2026-10-03`);
    browser("select", '.all-stays-search select', "gurugram");
    browser("click", ".all-stays-search button[type=submit]");
    // Wait for the submitted location, not dates already present on the seed URL.
    browser("wait", "--url", "**field*gurugram*");
    browser("wait", ".site-header-new");
    assert.ok(checkCount(locale) > 0);
    assert.ok(evaluate("document.querySelector('.all-stays-results-heading p').textContent").includes("2026"));
    assert.equal(evaluate("[...document.querySelectorAll('.property-listing-card-new-link')].every(a => a.pathname.includes('/hotels/') && !new URL(a.href).searchParams.has('design'))"), true);

    clickLink(".all-stays-type-nav", locale === "en" ? "Serviced apartments" : "サービスアパートメント");
    browser("wait", ".all-stays-empty");
    assert.equal(checkCount(locale), 0);
    const query = new URL(browser("get", "url").url).searchParams;
    assert.equal(query.get("check-in"), "2026-10-01");
    assert.equal(query.get("check-out"), "2026-10-03");
    assert.equal(query.get("field[ap_locations]"), "gurugram");
    clickLink(".all-stays-empty", evaluate("document.querySelector('.all-stays-empty a').textContent"));
    browser("wait", ".all-stays-list");
    assert.ok(checkCount(locale) > 0);
    assert.equal(evaluate("!!document.querySelector('.all-stays-results-heading p')"), false);

    clickLink(".all-stays-list", evaluate("document.querySelector('.property-listing-card-new-link').getAttribute('aria-label')"));
    browser("wait", ".property-new-heading");
    assert.equal(evaluate("new URL(location.href).searchParams.has('design')"), false);
    open(`${path}?check-in=2026-10-03&check-out=2026-10-01`);
    assert.equal(evaluate("!!document.querySelector('main [role=alert]')"), false);
    assert.ok(checkCount(locale) > 0, "Invalid dates leave browsing unrestricted.");
    assert.equal(evaluate("!!document.querySelector('.all-stays-results-heading p')"), false);
    assert.deepEqual(browser("errors").errors, []);

    browser("open", `${origin}${path}`);
    assert.equal(evaluate("!!document.querySelector('.all-stays-design-new')"), true);
    assert.equal(evaluate("getComputedStyle(document.documentElement).getPropertyValue('--design-primary').trim()"), "#063a72");
    console.log(`${locale}: responsive results, search, date/filter retention, empty/reset, detail link, invalid dates and clean public URLs pass.`);
  }
} finally {
  browser("close");
}
