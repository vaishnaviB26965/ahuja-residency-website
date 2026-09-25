import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";

// Local preview only. Does not submit bookings, enquiries, or contact actions.
const origin = process.argv[2] ?? "http://localhost:3000";
assert.ok(["localhost", "127.0.0.1"].includes(new URL(origin).hostname));
const session = `property-design-${process.pid}`;
function browser(...args) {
  const response = JSON.parse(execFileSync("agent-browser", ["--session", session, "--json", ...args], {
    encoding: "utf8", timeout: 60000, maxBuffer: 8 * 1024 * 1024,
  }));
  assert.equal(response.success, true, response.error ?? args.join(" "));
  return response.data;
}
const evaluate = (code) => browser("eval", code).result;
const settle = () => evaluate("document.fonts.ready.then(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))))");
function open(path) {
  browser("open", `${origin}${path}`);
  browser("wait", ".property-design-new");
  settle();
}
function click(scope, role, name) {
  evaluate(`document.querySelector(${JSON.stringify(scope)}).scrollIntoView({block:'center'})`);
  const { snapshot } = browser("snapshot", "-i", "-s", scope);
  const line = snapshot.split("\n").find(line => line.includes(`${role} "${name ?? ""}`));
  const ref = line?.match(/ref=(e\d+)/)?.[1];
  assert.ok(ref, `Missing ${role}: ${scope} ${name ?? ""}`);
  browser("click", `@${ref}`);
  settle();
}

const hotel = "/hotels/hays-air-by-ahuja-residences/";
const rooms = "/hotels/air-by-ahuja-residences/";
const apartment = "/service-apartments/dlf-crest-sector-54-gurgaon/";
try {
  for (const locale of ["", "/ja"]) {
    for (const width of [1440, 1000, 861, 860, 560, 390, 320]) {
      browser("set", "viewport", String(width), "1000");
      open(`${locale}${hotel}?design=new`);
      assert.equal(evaluate("document.documentElement.scrollWidth > innerWidth + 1"), false, `${locale} ${width}: overflow`);
      assert.equal(evaluate("getComputedStyle(document.querySelector('.property-gallery-new-grid')).gridTemplateColumns.split(' ').length"), width > 860 ? 2 : 1);
      assert.equal(evaluate("getComputedStyle(document.querySelector('.property-new-main')).gridTemplateColumns.split(' ').length"), width > 860 ? 2 : 1);
      assert.equal(evaluate("document.querySelector('.property-new-action').getBoundingClientRect().top >= document.querySelector('.property-new-gallery').getBoundingClientRect().bottom"), true);
      assert.equal(evaluate("[...document.querySelectorAll('.property-new-section-nav a')].every(a=>document.querySelector(a.getAttribute('href')))"), true);
      assert.equal(evaluate("document.querySelector('.property-new-heading-actions a[href^=\"tel:\"]').getAttribute('href')"), "tel:+918899770770");
    }

    // Real gallery buttons, arrow keys, Escape and native dialog focus restoration.
    click(".property-new-gallery", "button");
    browser("wait", "dialog[open]");
    const first = evaluate("document.querySelector('dialog[open] img').getAttribute('src')");
    browser("press", "ArrowRight");
    assert.notEqual(evaluate("document.querySelector('dialog[open] img').getAttribute('src')"), first);
    browser("press", "ArrowLeft");
    assert.equal(evaluate("document.querySelector('dialog[open] img').getAttribute('src')"), first);
    assert.equal(evaluate("getComputedStyle(document.querySelector('dialog[open] img')).objectFit"), "contain");
    browser("press", "Escape");
    assert.equal(evaluate("!!document.querySelector('dialog[open]')"), false);
    assert.equal(evaluate("document.activeElement.classList.contains('property-gallery-new-image')"), true);

    const count = evaluate("document.querySelectorAll('#property-amenities-list li').length");
    assert.equal(count, 8);
    click(".property-new-amenities", "button");
    const labels = evaluate("[...document.querySelectorAll('#property-amenities-list li')].map(n=>n.textContent)");
    assert.ok(labels.length > 8);
    assert.equal(new Set(labels).size, labels.length);
    click(".property-new-amenities", "button");
    assert.equal(evaluate("document.querySelectorAll('#property-amenities-list li').length"), 8);

    click(".property-new-closing", "link");
    assert.equal(evaluate("location.hash"), "#property-booking");
    assert.equal(evaluate("document.activeElement.id"), "property-booking");
    click(".property-new-action [role=group]", "button", locale ? "お問い合わせ" : "ENQUIRY");
    assert.equal(evaluate("document.querySelector('.property-new-action form.mt-6 fieldset').disabled"), true);

    for (const route of [hotel, rooms, apartment]) {
      open(`${locale}${route}?design=new`);
      if (route === rooms) {
        assert.ok(evaluate("document.querySelectorAll('#room-types article').length") > 0);
        for (const width of [1440, 861, 860, 320]) {
          browser("set", "viewport", String(width), "1000");
          settle();
          assert.equal(evaluate("document.documentElement.scrollWidth > innerWidth + 1"), false, `${locale} rooms ${width}: overflow`);
          assert.equal(evaluate("getComputedStyle(document.querySelector('#room-types article')).gridTemplateColumns.split(' ').length"), width === 1440 ? 2 : 1);
          assert.equal(evaluate("document.querySelector('#room-types article section').getBoundingClientRect().top <= document.querySelector('#room-types article h3').getBoundingClientRect().top"), true);
        }
        click("#room-types article section", "button");
        browser("wait", "dialog[open]");
        browser("press", "Escape");
        settle();
        const faqOpen = evaluate("document.querySelector('#property-faqs details').open");
        evaluate("document.querySelector('#property-faqs summary').focus()");
        browser("press", "Enter");
        settle();
        assert.equal(evaluate("document.querySelector('#property-faqs details').open"), !faqOpen);
      }
      if (route === apartment) {
        assert.equal(evaluate("!!document.querySelector('#property-booking-check-in')"), false);
        assert.equal(evaluate("document.querySelector('.property-new-action form fieldset').disabled"), true);
      }
      evaluate("document.documentElement.style.fontSize = '200%'");
      settle();
      assert.equal(evaluate("document.documentElement.scrollWidth > innerWidth + 1"), false, `${locale}${route}: 200% overflow`);
      assert.equal(evaluate("[...document.querySelectorAll('.property-new-heading-actions,.property-new-closing,.property-new-action form')].every(n=>n.scrollWidth<=n.clientWidth+1)"), true, `${locale}${route}: clipped content`);
    }
    console.log(`${locale || 'English'}: Property responsive layout, galleries, keyboard, amenities, booking anchors, enquiry state, rooms and enlarged text pass.`);
  }
  browser("open", `${origin}${rooms}`);
  assert.equal(evaluate("!!document.querySelector('.property-design-new')"), false);
  assert.equal(evaluate("!!document.querySelector('.property-new-closing')"), false);
  console.log("Current Property remains isolated. Provider submission and enquiry delivery were not attempted.");
} finally {
  browser("close");
}
