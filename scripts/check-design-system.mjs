import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";

// Built app and published disposable local fixtures. No enquiries or provider writes.
const origin = process.argv[2] ?? "http://localhost:3000";
assert.ok(["localhost", "127.0.0.1"].includes(new URL(origin).hostname));
const session = `public-design-${process.pid}`;
function browser(...args) {
  const response = JSON.parse(
    execFileSync("agent-browser", ["--session", session, "--json", ...args], {
      encoding: "utf8",
      timeout: 60000,
      maxBuffer: 8 * 1024 * 1024,
    }),
  );
  assert.equal(response.success, true, response.error ?? args.join(" "));
  return response.data;
}
const evaluate = (code) => browser("eval", code).result;
function open(path) {
  browser("open", `${origin}${path}`);
  browser("wait", "main");
  evaluate("document.fonts.ready");
}
const routes = [
  ["/", ".home-design-new"],
  ["/about-us/", ".about-new-title"],
  ["/our-team/", ".about-new-team"],
  ["/hotels/", ".property-listings-design-new"],
  ["/service-apartments/", ".property-listings-design-new"],
  ["/blogs/search-listing/", ".all-stays-design-new"],
  ["/blogs/", ".blog-archive-new"],
  ["/blogs/news/", ".blog-design-system"],
  ["/food-beverages/", ".restaurants-design-new"],
  ["/restaurants-banquet/", ".events-design-new"],
  ["/gurugram/", ".gurugram-design-new"],
  ["/managed-housing/", ".managed-housing-design-new"],
  ["/faqs/", ".help-design-new"],
  ["/our-gallery/", ".blog-design-system"],
  ["/contact-us/", ".contact-typography-new"],
  ["/thank-you/", ".thank-you-design-new"],
  ["/booking-confirmation/", ".status-typography-new"],
  ["/partner-with-us/", ".pattern-page-new"],
  ["/hospitality-services/", ".pattern-page-new"],
  ["/whistleblower-policy/", ".policy-design-new"],
  ["/asagao/", ".pattern-page-new"],
  ["/cafe-breeze/", ".pattern-page-new"],
  ["/meetings/", ".pattern-page-new"],
  ["/banquets/", ".pattern-page-new"],
  ["/new-delhi/", ".pattern-page-new"],
  ["/pune/", ".pattern-page-new"],
  ["/testimonials/", ".testimonials-typography-new"],
];
try {
  for (const locale of ["", "/ja"]) {
    for (const [route, selector] of routes) {
      for (const width of [375, 1440]) {
        browser("set", "viewport", String(width), "1000");
        open(`${locale}${route}`);
        assert.equal(
          evaluate(`!!document.querySelector(${JSON.stringify(selector)})`),
          true,
          `${locale}${route}: approved composition`,
        );
        assert.equal(
          evaluate("document.querySelectorAll('main h1').length"),
          1,
          `${locale}${route}: one page heading`,
        );
        assert.equal(
          evaluate(
            "!!document.querySelector('.site-header-new') && !!document.querySelector('.site-footer-new')",
          ),
          true,
        );
        assert.equal(
          evaluate(
            "!!document.querySelector('[data-site-design], .site-footer-current')",
          ),
          false,
        );
        assert.equal(
          evaluate(
            "[...document.querySelectorAll('a[href]')].some(a => new URL(a.href).searchParams.has('design'))",
          ),
          false,
        );
        assert.equal(
          evaluate("!!document.querySelector('input[name=design]')"),
          false,
        );
        assert.equal(
          evaluate("document.documentElement.scrollWidth > innerWidth + 1"),
          false,
          `${locale}${route}: overflow at ${width}`,
        );
        assert.equal(
          evaluate(
            "getComputedStyle(document.documentElement).getPropertyValue('--design-primary').trim()",
          ),
          "#063a72",
        );
        assert.deepEqual(browser("errors").errors, []);
      }
    }
    for (const width of [375, 900, 1440]) {
      browser("set", "viewport", "900", "1000");
      open(`${locale}/`);
      // SSR starts with one card; two cards prove the client has mounted.
      browser("wait", ".home-property-card:nth-child(2)");
      browser("set", "viewport", String(width), "1000");
      browser(
        "wait",
        "--fn",
        `document.querySelectorAll('.home-property-card').length === ${width < 861 ? 1 : width < 1101 ? 2 : 3}`,
      );
      const cards = () =>
        evaluate(
          "[...document.querySelectorAll('.home-property-card a')].map(a => a.getAttribute('href'))",
        );
      const original = cards();
      assert.equal(original.length, width < 861 ? 1 : width < 1101 ? 2 : 3);
      assert.equal(
        evaluate(
          "document.querySelectorAll('.home-carousel-controls button').length",
        ),
        2,
      );
      // Let the scroll-driven reveal settle before the browser sends coordinates.
      evaluate(`(async () => {
        document.querySelector('.home-carousel-controls').scrollIntoView({ block: 'center', behavior: 'instant' });
        await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      })()`);
      browser("click", ".home-carousel-controls button:last-child");
      browser(
        "wait",
        "--fn",
        `document.querySelector('.home-property-card a').getAttribute('href') !== ${JSON.stringify(original[0])}`,
      );
      assert.notDeepEqual(cards(), original);
      browser("click", ".home-carousel-controls button:first-child");
      browser(
        "wait",
        "--fn",
        `document.querySelector('.home-property-card a').getAttribute('href') === ${JSON.stringify(original[0])}`,
      );
      assert.deepEqual(cards(), original);

      browser("wait", ".site-footer-new summary");
      evaluate(
        "document.querySelector('.site-footer-new summary').scrollIntoView()",
      );
      assert.equal(
        evaluate(`(() => {
        const a = document.querySelector('.site-footer-new summary').getBoundingClientRect();
        const b = document.querySelector('.whatsapp-contact').getBoundingClientRect();
        return a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top;
      })()`),
        false,
        `${locale}: footer language control overlaps contact action at ${width}`,
      );
      evaluate("document.querySelector('.site-footer-new summary').focus()");
      browser("press", "Enter");
      assert.equal(
        evaluate("document.querySelector('.site-footer-new details').open"),
        true,
      );
      browser("press", "Tab");
      assert.equal(
        evaluate(
          "!!document.activeElement.closest('.site-footer-new .site-language-switcher')",
        ),
        true,
      );
      console.log(`${locale || "English"}: carousel and footer at ${width}px pass`);
    }
    open(`${locale}/gurugram/`);
    const destinationCards = evaluate(
      "[...document.querySelectorAll('.gurugram-new-property-card')].map(n => ({ href: n.querySelector('a').href, src: n.querySelector('img').src }))",
    );
    assert.ok(
      destinationCards.length,
      "Published Gurugram property fixtures are required.",
    );
    for (const card of destinationCards) {
      const slug = new URL(card.href).pathname
        .split("/")
        .filter(Boolean)
        .at(-1);
      const property = await fetch(
        `${origin}/api/properties/?locale=en&depth=1&where[slug][equals]=${encodeURIComponent(slug)}`,
      )
        .then((r) => r.json())
        .then((r) => r.docs[0]);
      const expected =
        property.redesignListingImage ??
        property.homepageImage ??
        property.listingImage;
      const source = new URL(card.src).searchParams.get("url") ?? card.src;
      assert.equal(
        new URL(source, origin).pathname,
        new URL(expected.url, origin).pathname,
        `${slug}: approved image selection must survive promotion`,
      );
    }
    open(`${locale}/?check-in=2026-12-01&check-out=2026-12-03`);
    browser("set", "viewport", "375", "844");
    evaluate(
      "document.querySelector('.site-header-new-mobile-actions button').focus()",
    );
    browser("press", "Enter");
    assert.equal(
      evaluate("document.querySelector('.site-header-new-dialog').open"),
      true,
    );
    browser("press", "Escape");
    assert.equal(
      evaluate("document.querySelector('.site-header-new-dialog').open"),
      false,
    );
    assert.equal(
      evaluate(
        "document.activeElement === document.querySelector('.site-header-new-mobile-actions button')",
      ),
      true,
    );
    open(`${locale}/faqs/`);
    evaluate("document.querySelector('.help-new-faqs summary').focus()");
    browser("press", "Enter");
    assert.equal(
      evaluate("document.querySelector('.help-new-faqs details').open"),
      true,
    );
    evaluate("document.documentElement.style.fontSize = '200%'");
    assert.equal(
      evaluate("document.documentElement.scrollWidth > innerWidth + 1"),
      false,
    );
    open(`${locale}/about-us/#our_team`);
    browser("wait", "--url", `**${locale}/our-team/`);
    for (const query of [
      "design=new",
      "design=current",
      "design=unknown",
      "design=new&design=current",
    ]) {
      const response = await fetch(
        `${origin}${locale}/?${query}&check-in=2026-12-01`,
        { redirect: "manual" },
      );
      assert.equal(response.status, 308);
      const destination = new URL(response.headers.get("location"), origin);
      assert.equal(destination.pathname, `${locale}/`);
      assert.equal(destination.search, "?check-in=2026-12-01");
    }
    const response = await fetch(`${origin}${locale}/`);
    assert.equal(response.status, 200);
    assert.equal(response.headers.get("x-robots-tag"), null);
    assert.doesNotMatch(
      await response.text(),
      /<meta name="robots" content="[^"]*noindex/,
    );
    console.log(
      `${locale || "English"}: approved routes, responsive shell, keyboard, typography, clean links and comparison redirects pass`,
    );
  }
  open("/web-stories/");
  assert.equal(
    evaluate("!!document.querySelector('.design-page-intro')"),
    true,
  );
} finally {
  browser("close");
}
