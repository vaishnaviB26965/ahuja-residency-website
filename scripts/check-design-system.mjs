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
  // Inspect the actual response before browser hydration can hide a wrong shell.
  for (const locale of ["", "/ja"]) {
    for (const route of routes) {
      for (const query of ["", "?design=new"]) {
        const response = await fetch(`${origin}${locale}${route}${query}`);
        assert.equal(response.status, 200, `${locale}${route}${query}`);
        const html = await response.text();
        const headers = html.match(/<header class="site-header[^\"]*"/g) ?? [];
        const footers = html.match(/<footer class="site-footer[^\"]*"/g) ?? [];
        assert.equal(headers.length, 1, `${locale}${route}${query}: multiple initial headers`);
        assert.equal(footers.length, 1, `${locale}${route}${query}: multiple initial footers`);
        assert.equal(headers[0].includes("site-header-new"), !!query);
        assert.equal(footers[0].includes("site-footer-new"), !!query);
        if (query) assert.equal(response.headers.get("x-robots-tag"), "noindex, nofollow");
      }
    }
  }
  for (const query of ["?design=current", "?design=unknown", "?design=new&design=new"]) {
    const html = await (await fetch(`${origin}/about-us/${query}`)).text();
    assert.ok(html.includes('<header class="site-header '));
    assert.ok(!html.includes('<header class="site-header-new'));
  }
  console.log("Initial server shell: 12 pages, both locales, new/current and invalid flags pass");
  for (const locale of process.argv.includes("--interactions-only") ? [] : ["", "/ja"]) {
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

  for (const locale of ["", "/ja"]) {
    browser("set", "viewport", "1440", "1000");
    open(`${locale}/about-us/?design=new`);
    // Every supported shell destination, including links inside the hover panels.
    const links = evaluate(`(() => {
      const seen = new Set();
      return [...document.querySelectorAll('.site-header-new-desktop-nav a, .site-footer-new-links a')]
        .filter(a => !seen.has(a.pathname + a.hash) && seen.add(a.pathname + a.hash))
        .map(a => ({ href: a.getAttribute('href'), footer: !!a.closest('footer') }));
    })()`);
    for (const { href, footer } of links) {
      if (href.includes('/careers/')) {
        const response = await fetch(new URL(href, origin), { redirect: "manual" });
        assert.equal(response.status, 307);
        assert.equal(response.headers.get("location"), "https://ahujaresidences.zohorecruit.in/jobs/Careers");
        continue;
      }
      open(`${locale}/about-us/?design=new`);
      evaluate(`(() => {
        const a = [...document.querySelectorAll('${footer ? '.site-footer-new-links' : '.site-header-new-desktop-nav'} a')].find(a => a.getAttribute('href') === ${JSON.stringify(href)});
        const groupLink = a.closest('li')?.querySelector(':scope > a');
        if (groupLink) groupLink.focus();
        a.scrollIntoView({block: 'center'}); a.focus();
      })()`);
      browser("press", "Enter");
      browser("wait", "--url", new URL(href, origin).href);
      assert.equal(new URL(browser("get", "url").url).searchParams.get("design"), "new");
      assert.equal(evaluate("!!document.querySelector('.site-header-new')"), true);
      if (new URL(href, origin).hash) assert.equal(evaluate(`!!document.querySelector(${JSON.stringify(new URL(href, origin).hash)})`), true);
    }
    open(`${locale}/about-us/?design=new&check-in=2026-10-01&check-out=2026-10-03`);
    evaluate("document.querySelector('.site-header-new-utility summary').focus()");
    browser("press", "Enter");
    browser("press", "Tab");
    browser("press", "Enter");
    browser("wait", "--url", `${origin}${locale ? '/about-us/' : '/ja/about-us/'}?design=new&check-in=2026-10-01&check-out=2026-10-03`);
    assert.equal(evaluate("document.documentElement.lang"), locale ? "en" : "ja");

    browser("set", "viewport", "320", "844");
    open(`${locale}/about-us/?design=new`);
    evaluate("document.documentElement.style.fontSize='200%'");
    assert.equal(evaluate("[...document.querySelectorAll('.site-header-new, .site-footer-new, .site-footer-new *')].every(n => !n.getBoundingClientRect().width || n.scrollWidth <= n.clientWidth + 1)"), true, `${locale}: shell enlarged-text containment`);
    evaluate("document.querySelector('.site-header-new-mobile-actions button').focus()");
    browser("press", "Enter");
    assert.equal(evaluate("document.activeElement.matches('.site-header-new-close')"), true);
    const groups = evaluate("document.querySelectorAll('.site-header-new-mobile-group summary').length");
    for (let i = 0; i < groups; i++) {
      evaluate(`document.querySelectorAll('.site-header-new-mobile-group summary')[${i}].focus()`);
      browser("press", "Enter");
      assert.equal(evaluate(`document.querySelectorAll('.site-header-new-mobile-group summary')[${i}].parentElement.open`), true);
    }
    assert.equal(evaluate("document.querySelector('dialog[open]').scrollWidth <= document.querySelector('dialog[open]').clientWidth + 1"), true);
    browser("press", "Escape");
    assert.equal(evaluate("document.activeElement.matches('.site-header-new-mobile-actions button')"), true);
    evaluate("document.documentElement.style.fontSize=''; document.querySelector('.site-footer-new summary').scrollIntoView(); document.querySelector('.site-footer-new summary').focus()");
    browser("press", "Enter");
    browser("press", "Tab");
    browser("press", "Enter");
    browser("wait", "--url", `${origin}${locale ? '/about-us/' : '/ja/about-us/'}?design=new`);
    assert.equal(evaluate("document.documentElement.lang"), locale ? "en" : "ja");
    evaluate("document.querySelector('.site-footer-new summary').scrollIntoView({block: 'center'})");
    assert.equal(evaluate(`(() => {
      const control = document.querySelector('.site-footer-new summary');
      const box = control.getBoundingClientRect();
      return control.contains(document.elementFromPoint(box.x + box.width / 2, box.y + box.height / 2));
    })()`), true, "Comparison toolbar must not cover footer language control");
    assert.deepEqual(browser("errors").errors, []);
    console.log(`Shared shell destinations, language switching, keyboard and enlarged text: ${locale || 'English'} pass`);
  }

  // Footer controls must remain reachable above the review toolbar at 200% text.
for (const locale of ['', '/ja']) {
 for (const width of [1440, 1180, 860, 640, 390, 320]) {
  browser('set', 'viewport', String(width), '900');
  open(`${locale}/about-us/?design=new`);
  for (const font of ['', '200%']) {
   evaluate(`document.documentElement.style.fontSize=${JSON.stringify(font)}; document.querySelector('.site-footer-new summary').scrollIntoView({block:'center'})`);
   assert.equal(evaluate(`(() => {
     const n=document.querySelector('.site-footer-new summary'), b=n.getBoundingClientRect();
     return n.contains(document.elementFromPoint(b.x+b.width/2,b.y+b.height/2));
   })()`),true, `${locale}: footer language covered at ${width}/${font}`);
   assert.equal(evaluate('document.documentElement.scrollWidth <= innerWidth + 1'),true);
  }
 }
 console.log(`${locale || 'English'}: footer clearance at six widths, normal/200% pass`);
}

  // Home-specific composition and carousel behavior at the supplied breakpoints.
  for (const width of [1440, 1100, 1000, 861, 860, 560, 320]) {
    browser("set", "viewport", String(width), "1000");
    open("/?design=new");
    evaluate("document.querySelector('.home-property-carousel').scrollIntoView()");
    const cards = evaluate("[...document.querySelectorAll('.home-property-card a')].map(a => a.getAttribute('href'))");
    assert.equal(cards.length, width > 1100 ? 3 : width > 860 ? 2 : 1);
    assert.equal(evaluate("getComputedStyle(document.querySelector('.home-search-form')).gridTemplateColumns.split(' ').length"), width > 1100 ? 4 : width > 560 ? 2 : 1);
    const { refs } = browser("snapshot", "-i");
    const next = Object.entries(refs).find(([, value]) => value.name === "Show next properties")[0];
    browser("click", `@${next}`);
    assert.notDeepEqual(evaluate("[...document.querySelectorAll('.home-property-card a')].map(a => a.getAttribute('href'))"), cards);
  }
  for (const locale of ["", "/ja"]) {
    open(`${locale}/?design=new`);
    assert.equal(evaluate("document.querySelector('.home-new-journey-copy strong').textContent"), locale ? "レストランを見る" : "See the restaurants");
    assert.equal(evaluate("[...document.querySelectorAll('.home-new-text-link')].every(a => getComputedStyle(a).textTransform === 'none')"), true);
    evaluate("document.querySelector('.home-new-faq-grid summary').focus()");
    browser("press", "Enter");
    assert.equal(evaluate("document.querySelector('.home-new-faq-grid details').open"), true);
    browser("press", "Enter");
    assert.equal(evaluate("document.querySelector('.home-new-faq-grid details').open"), false);
    evaluate("document.documentElement.style.fontSize = '200%'");
    assert.equal(evaluate("[...document.querySelectorAll('.home-new-journey-copy')].every(n => n.scrollWidth <= n.clientWidth + 1 && n.getBoundingClientRect().top >= n.closest('a').getBoundingClientRect().top && n.getBoundingClientRect().bottom <= n.closest('a').getBoundingClientRect().bottom)"), true, `${locale}: enlarged tile text clips`);
    assert.equal(evaluate("document.documentElement.scrollWidth > innerWidth + 1"), false, `${locale}: enlarged Home overflows`);
  }
  console.log("Home carousel/search breakpoints, Dining copy, text links, FAQ keyboard and 200% tile containment pass.");

  for (const locale of ["", "/ja"]) {
    open(`${locale}/food-beverages/?design=new`);
    for (const width of [1600, 1440, 861, 860, 560, 320]) {
      browser("set", "viewport", String(width), "1000");
      assert.equal(evaluate("document.documentElement.scrollWidth > innerWidth + 1"), false);
      assert.equal(evaluate("getComputedStyle(document.querySelector('.restaurants-new-feature')).gridTemplateColumns.split(' ').length"), width > 860 ? 2 : 1);
      assert.equal(evaluate("getComputedStyle(document.querySelector('.restaurants-new-location-grid')).gridTemplateColumns.split(' ').length"), width > 860 ? 3 : 1);
    }
    assert.equal(evaluate("document.querySelectorAll('.restaurants-new-feature:not(.restaurants-new-feature-muted) .restaurants-new-details > div').length"), 3);
    assert.equal(evaluate("document.querySelectorAll('.restaurants-new-feature-muted .restaurants-new-details > div').length"), 2);
    assert.equal(evaluate("[...document.querySelectorAll('.restaurants-new-action-outline')].every(a=>a.getAttribute('href')==='tel:+919311751847')"), true);
    assert.equal(evaluate("document.querySelector('.restaurants-new-contact-actions > a[href^=tel]').getAttribute('href')"), "tel:+918899770770");
    assert.equal(evaluate("document.querySelector('.restaurants-new-contact-email').getAttribute('href')"), "mailto:reservations@ahujaresidency.com");
    assert.equal(evaluate("[...document.querySelectorAll('.restaurants-new-location-grid a')].every(a=>a.getBoundingClientRect().height>=44)"), true);
    for (const selector of [".restaurants-new-hero-image", ".restaurants-new-feature:not(.restaurants-new-feature-muted) img", ".restaurants-new-feature-muted img"]) {
      assert.equal(evaluate(`(async()=>{const img=document.querySelector(${JSON.stringify(selector)});img.scrollIntoView({block:'center'});return Promise.race([img.decode().then(()=>true).catch(()=>false),new Promise(r=>setTimeout(()=>r(false),5000))]);})()`), true, `${locale}: Dining photo failed to load`);
    }
    evaluate("document.documentElement.style.fontSize='200%'");
    assert.equal(evaluate("document.documentElement.scrollWidth > innerWidth + 1"), false);
    assert.equal(evaluate("[...document.querySelectorAll('.restaurants-new-hero-copy,.restaurants-new-feature-copy,main a')].every(n=>n.scrollWidth<=n.clientWidth+1 && n.getBoundingClientRect().right<=innerWidth+1)"), true, `${locale}: enlarged Dining content clips`);
    open(`${locale}/food-beverages/?design=new`);
    evaluate("document.querySelector('.restaurants-new-location-grid article:first-child a').scrollIntoView({block:'center'})");
    browser("click", ".restaurants-new-location-grid article:first-child a");
    browser("wait", "--url", `**${locale}/cafe-breeze/?design=new`);
    open(`${locale}/food-beverages/?design=new`);
    evaluate("document.querySelector('.restaurants-new-contact-actions > a:first-child').scrollIntoView({block:'center'})");
    browser("click", ".restaurants-new-contact-actions > a:first-child");
    browser("wait", "--url", `**${locale}/contact-us/?design=new`);
  }
  console.log("Dining layouts, detail rows, image loading, phone links, local navigation and enlarged text pass in both languages.");

  for (const locale of ["", "/ja"]) {
    open(`${locale}/restaurants-banquet/?design=new`);
    assert.equal(evaluate("document.querySelector('.events-new-contact a[href^=mailto]').getAttribute('href')"), "mailto:reservations@ahujaresidency.com");
    const capacityRows = evaluate("[...document.querySelectorAll('.events-new-capacity tbody')].map(n=>n.textContent)");
    for (const width of [1440, 1101, 1100, 861, 860, 560, 320]) {
      browser("set", "viewport", String(width), "1000");
      evaluate("new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))");
      assert.equal(evaluate("document.documentElement.scrollWidth > innerWidth + 1"), false);
      assert.equal(evaluate("getComputedStyle(document.querySelector('.events-new-gallery')).gridTemplateColumns.split(' ').length"), width > 1100 ? 3 : width > 860 ? 2 : 1);
      assert.equal(evaluate("getComputedStyle(document.querySelector('.events-new-type-grid')).gridTemplateColumns.split(' ').length"), width > 1100 ? 4 : width > 560 ? 2 : 1);
    }
    assert.equal(evaluate("document.querySelectorAll('.events-new-capacity th[scope=row]').length"), 10);
    assert.equal(evaluate("document.querySelector('#capacity-title').textContent"), locale ? "収容人数と会場寸法" : "Capacity and dimensions");
    assert.equal(evaluate("[...document.querySelectorAll('.events-new-text-action,.events-new-type-grid article > a')].every(a=>a.getBoundingClientRect().height>=44)"), true);
    assert.equal(evaluate("[...document.querySelectorAll('.events-new-action')].every(a=>a.getAttribute('href')==='tel:+918899770770')"), true);
    for (let index = 0; index < 3; index++) {
      assert.equal(evaluate(`(async()=>{const img=document.querySelectorAll('.events-new-gallery img')[${index}];img.scrollIntoView({block:'center'});return Promise.race([img.decode().then(()=>true).catch(()=>false),new Promise(r=>setTimeout(()=>r(false),5000))]);})()`), true, `${locale}: Events photo failed to load`);
    }
    evaluate("document.documentElement.style.fontSize='200%'; document.querySelector('.events-new-introduction a[href=\"#capacity\"]').scrollIntoView({block:'center'})");
    evaluate("new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))");
    assert.equal(evaluate("document.documentElement.scrollWidth > innerWidth + 1"), false);
    assert.equal(evaluate("[...document.querySelectorAll('main h1,main h2,main h3,main a')].every(n=>n.scrollWidth<=n.clientWidth+1 && n.getBoundingClientRect().right<=innerWidth+1)"), true, `${locale}: enlarged Events content clips`);
    browser("click", '.events-new-introduction a[href="#capacity"]');
    assert.equal(evaluate("location.hash"), "#capacity");
    evaluate("document.querySelector('.events-new-capacity [role=region]').focus()");
    browser("press", "ArrowRight");
    browser("wait", "--fn", "document.querySelector('.events-new-capacity [role=region]').scrollLeft>0");
    for (let index = 1; index <= 4; index++) {
      open(`${locale}/restaurants-banquet/?design=new`);
      const selector = `.events-new-type-grid article:nth-child(${index}) > a`;
      evaluate(`document.querySelector(${JSON.stringify(selector)}).scrollIntoView({block:'center'})`);
      browser("click", selector);
      browser("wait", "--url", `**${locale}/${index <= 2 ? "meetings" : "banquets"}/?design=new`);
      assert.ok(evaluate("document.querySelector('main h1')?.textContent"));
    }
    open(`${locale}/restaurants-banquet/?design=new`);
    evaluate("document.querySelector('.events-new-contact .events-new-text-action:not([href^=mailto])').scrollIntoView({block:'center'})");
    browser("click", ".events-new-contact .events-new-text-action:not([href^=mailto])");
    browser("wait", "--url", `**${locale}/contact-us/?design=new`);
    browser("open", `${origin}${locale}/restaurants-banquet/`);
    assert.equal(evaluate("!!document.querySelector('.events-design-new')"), false);
    browser("open", `${origin}${locale}/meetings/`);
    assert.equal(evaluate("document.querySelector('#capacity-title').textContent"), locale ? "収容人数と会場寸法" : "Capacity & Dimensions");
    assert.equal(evaluate("!!document.querySelector('table colgroup')"), true);
    assert.deepEqual(evaluate("[...document.querySelectorAll('table tbody')].map(n=>n.textContent)"), capacityRows);
  }
  console.log("Events layouts, capacity scroll, image loading, phone links, all category links, contact navigation and enlarged text pass in both languages.");

  for (const locale of ["", "/ja"]) {
    open(`${locale}/managed-housing/?design=new`);
    for (const width of [1440, 1180, 1024, 861, 860, 768, 561, 560, 390, 320]) {
      browser("set", "viewport", String(width), "1000");
      evaluate("new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))");
      assert.equal(evaluate("document.documentElement.scrollWidth > innerWidth + 1"), false, `${locale}: Managed Housing overflow at ${width}`);
      for (const selector of [".managed-housing-new-hero", ".managed-housing-new-details", ".managed-housing-new-services", ".managed-housing-new-contact"]) {
        assert.equal(evaluate(`getComputedStyle(document.querySelector(${JSON.stringify(selector)})).gridTemplateColumns.split(' ').length`), width > 860 ? 2 : 1, `${locale}: ${selector} columns at ${width}`);
      }
      assert.equal(evaluate("getComputedStyle(document.querySelector('.managed-housing-new-form-grid')).gridTemplateColumns.split(' ').length"), width > 560 ? 2 : 1, `${locale}: enquiry field columns at ${width}`);
      assert.equal(evaluate("getComputedStyle(document.querySelector('.managed-housing-mobile-actions')).display"), width > 860 ? "none" : "grid");
      if (width <= 860) {
        assert.equal(evaluate("Math.abs(document.querySelector('.managed-housing-mobile-actions').getBoundingClientRect().bottom-innerHeight)<1"), true, `${locale}: bar must sit at bottom at ${width}`);
        assert.equal(evaluate("document.querySelector('.whatsapp-contact').getBoundingClientRect().bottom < document.querySelector('.managed-housing-mobile-actions').getBoundingClientRect().top"), true, `${locale}: WhatsApp overlaps bar`);
        assert.equal(evaluate("document.querySelector('[data-site-design]').getBoundingClientRect().bottom < document.querySelector('.managed-housing-mobile-actions').getBoundingClientRect().top"), true, `${locale}: review toolbar overlaps bar`);
        assert.equal(evaluate("[...document.querySelectorAll('.managed-housing-mobile-actions a')].every(a=>{const r=a.getBoundingClientRect();return r.height>=44&&a.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))})"), true, `${locale}: mobile actions are covered`);
      }
    }
    assert.equal(evaluate("(async()=>{const img=document.querySelector('.managed-housing-new-hero-image img');return Promise.race([img.decode().then(()=>true).catch(()=>false),new Promise(r=>setTimeout(()=>r(false),5000))]);})()"), true, `${locale}: Managed Housing photo failed to load`);
    assert.equal(evaluate("document.querySelectorAll('.managed-housing-new-steps li').length"), 4);
    assert.equal(evaluate("[...document.querySelectorAll('main a[href^=tel]')].every(a=>a.getAttribute('href')==='tel:+918899770770')"), true);
    assert.equal(evaluate("document.querySelector('.managed-housing-new-contact a[href^=mailto]').getAttribute('href')"), "mailto:reservations@ahujaresidency.com");
    assert.equal(evaluate("document.querySelector('form').getAttribute('aria-describedby')"), "managed-housing-form-status");
    assert.equal(evaluate("!!document.querySelector('#managed-housing-form-status').textContent.trim()"), true);
    assert.equal(evaluate("document.querySelectorAll('form input,form select,form textarea').length"), 11);
    assert.equal(evaluate("[...document.querySelectorAll('form input,form select,form textarea,form button')].every(n=>n.matches(':disabled'))"), true);
    assert.equal(evaluate("document.querySelector('form button').type"), "button");
    assert.equal(evaluate("[...document.querySelectorAll('form input,form select,form textarea')].every(n=>n.value==='')"), true, `${locale}: prototype guest values must not be prefilled`);
    assert.equal(evaluate("document.querySelector('main').textContent.includes('TO VERIFY')"), false);
    assert.equal(evaluate("[...document.querySelectorAll('.managed-housing-new-actions a,.managed-housing-new-contact-actions a')].every(a=>a.getBoundingClientRect().height>=44)"), true);
    evaluate("document.documentElement.style.fontSize='200%'");
    evaluate("new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))");
    assert.equal(evaluate("document.documentElement.scrollWidth > innerWidth + 1"), false, `${locale}: enlarged Managed Housing overflow`);
    assert.equal(evaluate("[...document.querySelectorAll('main h1,main h2,main p,main a,main button,main fieldset,main label')].every(n=>n.scrollWidth<=n.clientWidth+1 && n.getBoundingClientRect().right<=innerWidth+1)"), true, `${locale}: enlarged Managed Housing content clips`);
    evaluate("document.documentElement.style.fontSize=''");
    for (const selector of [".managed-housing-new-action", ".managed-housing-mobile-actions a:first-child"]) {
      open(`${locale}/managed-housing/?design=new`);
      evaluate(`document.querySelector(${JSON.stringify(selector)}).scrollIntoView({block:'center'});document.querySelector(${JSON.stringify(selector)}).focus()`);
      browser("press", "Enter");
      assert.equal(evaluate("location.hash"), "#enquiry");
      assert.equal(evaluate("document.activeElement.id"), "enquiry", `${locale}: enquiry link must move keyboard focus`);
    }
    for (const linkIndex of [0, 1]) {
      open(`${locale}/managed-housing/?design=new`);
      evaluate(`const a=document.querySelectorAll('.managed-housing-new-note a')[${linkIndex}];a.scrollIntoView({block:'center'});a.focus()`);
      browser("press", "Enter");
      browser("wait", "--url", `**${locale}/our-team/?design=new#sister-companies`);
      assert.equal(evaluate("!!document.querySelector('#sister-companies')"), true);
    }
    for (const query of ["", "?design=current", "?design=unknown"]) {
      browser("open", `${origin}${locale}/managed-housing/${query}`);
      assert.equal(evaluate("!!document.querySelector('.managed-housing-design-new')"), false);
      assert.equal(evaluate("!!document.querySelector('.managed-housing-new-form')"), false);
      assert.equal(evaluate("!!document.querySelector('.managed-housing-mobile-actions')"), false);
      assert.equal(evaluate("getComputedStyle(document.documentElement).getPropertyValue('--design-primary').trim()"), "");
    }
  }
  console.log("Managed Housing desktop/mobile layouts, local image, disabled company form, contact links, keyboard anchors, sister-company links, enlarged text and current-design isolation pass in both languages.");

  for (const locale of ["", "/ja"]) {
    open(`${locale}/gurugram/?design=new`);
    browser("wait", ".site-header-new");
    assert.equal(evaluate("document.querySelectorAll('.gurugram-new-property-card').length"), 26);
    assert.equal(evaluate("document.querySelectorAll('.gurugram-new-event-group').length"), 5);
    assert.equal(evaluate("document.querySelector('#gurugram-properties-title').textContent"), locale ? "グルグラムの宿泊施設 26件" : "26 properties in Gurugram");
    assert.equal(evaluate("document.querySelector('.gurugram-new-hero img').src.includes('mayfield-atrium-view-from-top-floor-4')"), true);
    assert.equal(evaluate("document.querySelector('.gurugram-new-hero nav [aria-current=page]').textContent"), locale ? "グルグラム" : "Gurugram");
    const propertyLinks = evaluate("[...document.querySelectorAll('.gurugram-new-property-card > a')].map(a=>a.getAttribute('href'))");
    assert.equal(new Set(propertyLinks).size, 26);
    const eventLinks = evaluate("[...document.querySelectorAll('.gurugram-new-event-group a')].map(a=>a.getAttribute('href'))");
    for (const width of [1440, 1101, 1100, 861, 860, 560, 390, 320]) {
      browser("set", "viewport", String(width), "1000");
      evaluate("new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))");
      assert.equal(evaluate("document.documentElement.scrollWidth > innerWidth + 1"), false, `${locale}: Gurugram overflow at ${width}`);
      assert.equal(evaluate("getComputedStyle(document.querySelector('.gurugram-new-property-grid')).gridTemplateColumns.split(' ').length"), width > 1100 ? 3 : width > 860 ? 2 : 1);
      if (width <= 560) assert.equal(evaluate("Math.abs(document.querySelector('#gurugram-properties-title').getBoundingClientRect().left-document.querySelector('.gurugram-new-properties header').getBoundingClientRect().left)<1"), true, `${locale}: mobile properties heading is not left aligned`);
    }
    evaluate("document.documentElement.style.fontSize='200%'");
    // Scroll each deferred card into view before measuring its text containment.
    for (const selector of [".gurugram-new-hero", ...propertyLinks.map((_,i)=>`.gurugram-new-property-card:nth-child(${i+1})`), ".gurugram-new-events", ".gurugram-new-cta"]) {
      evaluate(`document.querySelector(${JSON.stringify(selector)}).scrollIntoView({block:'center'})`);
      evaluate("new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))");
      assert.equal(evaluate(`(()=>{const n=document.querySelector(${JSON.stringify(selector)});return n.scrollWidth<=n.clientWidth+1})()`), true, `${locale}: enlarged ${selector} clips`);
    }
    assert.equal(evaluate("document.documentElement.scrollWidth > innerWidth + 1"), false);
    open(`${locale}/gurugram/?design=new`);
    const media = evaluate(`(async()=>{const results=[];for(const img of document.querySelectorAll('main img')){img.scrollIntoView({block:'center'});const loaded=await Promise.race([img.decode().then(()=>true).catch(()=>false),new Promise(r=>setTimeout(()=>r(false),3000))]);results.push({loaded,source:img.currentSrc||img.src});}return results;})()`);
    assert.equal(media.every(image=>image.loaded), true, `${locale}: Gurugram image failed to load`);
    console.log(`${locale || "English"} Gurugram images: ${media.filter(i=>i.loaded).length}/${media.length} loaded`, media.filter(i=>!i.loaded));
    for (const [links,selector] of [[propertyLinks,".gurugram-new-property-card > a"],[eventLinks,".gurugram-new-event-group a"]]) {
      for (let index=0; index<links.length; index++) {
        open(`${locale}/gurugram/?design=new`);
        evaluate(`document.querySelectorAll(${JSON.stringify(selector)})[${index}].scrollIntoView({block:'center'});document.querySelectorAll(${JSON.stringify(selector)})[${index}].focus()`);
        browser("press", "Enter");
        browser("wait", "--url", `**${links[index]}`);
        assert.ok(evaluate("document.querySelector('main h1')?.textContent"), links[index]);
      }
    }
    for (const selector of [".gurugram-new-properties header a", ".gurugram-new-cta a:first-child"]) {
      open(`${locale}/gurugram/?design=new`);
      evaluate(`document.querySelector(${JSON.stringify(selector)}).scrollIntoView({block:'center'})`);
      browser("click", selector);
      browser("wait", ".all-stays-design-new");
      assert.equal(evaluate("new URLSearchParams(location.search).get('field[ap_locations]')"), "gurugram");
      assert.equal(evaluate("new URLSearchParams(location.search).get('design')"), "new");
    }
    for (const [selector,path] of [[".gurugram-new-cta a:last-child","/managed-housing/"],[".gurugram-new-event-contact a:first-child","/contact-us/"],[".gurugram-new-hero nav a","/"]]) {
      open(`${locale}/gurugram/?design=new`);
      evaluate(`document.querySelector(${JSON.stringify(selector)}).scrollIntoView({block:'center'})`);
      browser("click", selector);
      const expectedPath = locale && path === "/" ? locale : `${locale}${path}`;
      browser("wait", "--url", `**${expectedPath}?design=new`);
    }
    for (const query of ["", "?design=current", "?design=unknown"]) {
      browser("open", `${origin}${locale}/gurugram/${query}`);
      assert.equal(evaluate("!!document.querySelector('.gurugram-design-new')"), false);
      assert.equal(evaluate("getComputedStyle(document.documentElement).getPropertyValue('--design-primary').trim()"), "");
    }
  }
  console.log("Gurugram inventory, layouts, all property/event links, filtered searches, contact/Home/Managed Housing navigation, enlarged text and current/unknown isolation pass in both languages.");

  for (const locale of ["", "/ja"]) {
    open(`${locale}/about-us/?design=new`);
    for (const width of [1440, 1000, 861, 860, 672, 560, 390, 320]) {
      browser("set", "viewport", String(width), "1000");
      evaluate("new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))");
      assert.equal(evaluate("document.documentElement.scrollWidth > innerWidth + 1"), false);
      assert.equal(evaluate("getComputedStyle(document.querySelector('.about-new-story-section')).gridTemplateColumns.split(' ').length"), width > 860 ? 2 : 1);
      assert.equal(evaluate("getComputedStyle(document.querySelector('.about-new-history-image')).gridTemplateColumns.split(' ').length"), width > 860 ? 2 : 1);
      assert.equal(evaluate("Math.abs(document.querySelector('.about-new-title').getBoundingClientRect().left + parseFloat(getComputedStyle(document.querySelector('.about-new-title')).paddingLeft)-document.querySelector('.about-new-history-image').getBoundingClientRect().left)<1"), true, `${locale}: Story gutters differ at ${width}`);
    }
    assert.equal(evaluate("(async()=>{const img=document.querySelector('.about-new-history-image img');img.scrollIntoView({block:'center'});return Promise.race([img.decode().then(()=>true).catch(()=>false),new Promise(r=>setTimeout(()=>r(false),5000))]);})()"), true);
    assert.equal(evaluate("document.querySelector('.about-new-history-image img').alt"), evaluate("document.querySelector('.about-new-history-image figcaption').textContent"));
    assert.equal(evaluate("!!document.querySelector('#sister-companies')"), false);
    evaluate("document.documentElement.style.fontSize='200%'");
    evaluate("new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))");
    assert.equal(evaluate("document.documentElement.scrollWidth > innerWidth + 1"), false);
    assert.equal(evaluate("[...document.querySelectorAll('main h1,main p,main a,main figcaption')].every(n=>n.scrollWidth<=n.clientWidth+1 && n.getBoundingClientRect().right<=innerWidth+1)"), true, `${locale}: enlarged Story text clips`);
    evaluate("document.querySelector('.about-new-action').scrollIntoView({block:'center'});document.querySelector('.about-new-action').focus()");
    browser("press", "Enter");
    browser("wait", "--url", `**${locale}/blogs/search-listing/?design=new`);
    browser("open", `${origin}${locale}/about-us/?design=new#our_team`);
    browser("wait", "--url", `**${locale}/our-team/?design=new`);
    assert.equal(evaluate("!!document.querySelector('.about-new-team')"), true);
    assert.equal(evaluate("document.querySelectorAll('.about-new-services-grid article').length"), 3);
    browser("open", `${origin}${locale}/about-us/#our_team`);
    browser("wait", "#our_team");
    assert.equal(evaluate("location.pathname"), `${locale}/about-us/`);
    assert.equal(evaluate("!!document.querySelector('.about-new-story-section')"), false);
  }
  console.log("Story layout/gutters, photo, enlarged text, keyboard stay-search navigation, legacy Team anchors and current-design preservation pass in both languages.");

  // Team: all biographies, portraits, responsive cards and supported contact links.
  for (const locale of ["", "/ja"]) {
    open(`${locale}/our-team/?design=new`);
    assert.equal(evaluate("document.querySelectorAll('.about-new-board-grid article').length"), 6);
    assert.equal(evaluate("document.querySelectorAll('.about-new-leadership-grid article').length"), 16);
    for (const width of [1440, 1101, 1100, 781, 780, 672, 390, 320]) {
      browser("set", "viewport", String(width), "1000");
      evaluate("new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))");
      assert.equal(evaluate("document.documentElement.scrollWidth>innerWidth+1"), false);
      assert.equal(evaluate("getComputedStyle(document.querySelector('.about-new-board-grid')).gridTemplateColumns.split(' ').length"), width > 1100 ? 3 : width > 780 ? 2 : 1);
      assert.equal(evaluate("getComputedStyle(document.querySelector('.about-new-leadership-grid')).gridTemplateColumns.split(' ').length"), width > 1100 ? 4 : width > 780 ? 3 : 2);
    }
    for (let i = 0; i < 22; i++) {
      assert.equal(evaluate(`(async()=>{const n=document.querySelectorAll('main img')[${i}];n.scrollIntoView({block:'center'});return Promise.race([n.decode().then(()=>n.naturalWidth>0).catch(()=>false),new Promise(r=>setTimeout(()=>r(false),5000))]);})()`), true, `${locale}: Team portrait ${i} failed`);
    }
    for (let i = 0; i < 6; i++) {
      evaluate(`(()=>{const b=document.querySelectorAll('.about-new-board-actions button')[${i}];b.scrollIntoView({block:'center'});b.focus();})()`);
      browser("press", "Enter");
      assert.equal(evaluate(`(()=>{const b=document.querySelectorAll('.about-new-board-actions button')[${i}];const p=document.getElementById(b.getAttribute('aria-controls'));return b.getAttribute('aria-expanded')==='true'&&p.dataset.expanded==='true'&&p.scrollHeight<=p.clientHeight+1;})()`), true);
      assert.equal(evaluate("document.querySelectorAll('.about-new-board-biography[data-expanded=true]').length"), 1);
      assert.equal(evaluate("!!document.querySelector('dialog[open]')"), false);
      browser("press", "Space");
      assert.equal(evaluate(`document.querySelectorAll('.about-new-board-actions button')[${i}].getAttribute('aria-expanded')`), "false");
    }
    evaluate("document.documentElement.style.fontSize='200%'");
    evaluate("new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))");
    assert.equal(evaluate("getComputedStyle(document.querySelector('.about-new-leadership-grid')).gridTemplateColumns.split(' ').length"), 1);
    for (const selector of [".about-new-board-grid article", ".about-new-leadership-grid article", ".about-new-services", ".about-new-contact"]) {
      const count = evaluate(`document.querySelectorAll('${selector}').length`);
      for (let i = 0; i < count; i++) {
        assert.equal(evaluate(`(async()=>{const n=document.querySelectorAll('${selector}')[${i}];n.scrollIntoView({block:'center'});await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));return [n,...n.querySelectorAll('h2,h3,p,a,button')].every(e=>e.scrollWidth<=e.clientWidth+1&&e.getBoundingClientRect().right<=innerWidth+1);})()`), true, `${locale}: enlarged ${selector} ${i} clips`);
      }
    }
    assert.equal(evaluate("[...document.querySelectorAll('main a[target=_blank]')].every(a=>a.href.startsWith('https://www.linkedin.com/in/')&&a.rel.includes('noreferrer')&&a.getAttribute('aria-label'))"), true);
    assert.equal(evaluate("document.querySelectorAll('.about-new-services-grid article').length"), 3);
    assert.equal(evaluate("document.querySelectorAll('.about-new-services-grid a').length"), 2);
    assert.equal(evaluate("document.querySelector('.about-new-contact-actions a[href^=tel]').getAttribute('href').slice(4)"), evaluate("document.querySelector('.about-new-contact-actions strong').textContent.replace(/[^+0-9]/g,'')"));
    evaluate("document.querySelector('.about-new-contact-actions a').scrollIntoView({block:'center'});document.querySelector('.about-new-contact-actions a').focus()");
    browser("press", "Enter");
    browser("wait", "--url", `**${locale}/contact-us/?design=new`);
    browser("open", `${origin}${locale}/our-team/?design=current`);
    browser("wait", "#our_team");
    assert.equal(evaluate("location.pathname"), `${locale}/about-us/`);
    assert.equal(evaluate("!!document.querySelector('.about-new-team')"), false);
  }
  console.log("Team: 22 portraits, all six keyboard biography toggles, eight widths, 200% text, contact navigation and current-design isolation pass in both languages.");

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

  // Help uses its new CMS selection and preserves the separate current FAQ set.
  for (const locale of ["", "/ja"]) {
    browser("open", `${origin}${locale}/faqs/`);
    const currentFaqs = evaluate("[...document.querySelectorAll('main details')].map(n=>({question:n.querySelector('summary span:last-child').textContent,answer:n.querySelector('p').textContent}))");
    assert.equal(currentFaqs.length, 19);
    open(`${locale}/faqs/?design=new`);
    const faqs = evaluate("[...document.querySelectorAll('.help-new-faqs details')].map(n=>({question:n.querySelector('summary span').textContent,answer:n.querySelector('p').textContent}))");
    assert.equal(faqs.length, 12);
    const schema = evaluate("[...document.querySelectorAll('script[type=\"application/ld+json\"]')].map(n=>JSON.parse(n.textContent)).find(n=>n['@type']==='FAQPage').mainEntity.map(n=>({question:n.name,answer:n.acceptedAnswer.text}))");
    assert.deepEqual(schema, faqs);
    for (const width of [1440, 1101, 1100, 861, 860, 672, 390, 320]) {
      browser("set", "viewport", String(width), "1000");
      evaluate("new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))");
      assert.equal(evaluate("document.documentElement.scrollWidth>innerWidth+1"), false, `${locale}: Help overflow at ${width}`);
      assert.equal(evaluate("getComputedStyle(document.querySelector('.help-new-routes')).gridTemplateColumns.split(' ').length"), width > 1100 ? 3 : width > 860 ? 2 : 1);
      assert.equal(evaluate("getComputedStyle(document.querySelector('.help-new-faq-columns')).gridTemplateColumns.split(' ').length"), width > 860 ? 2 : 1);
    }
    for (let i = 0; i < faqs.length; i++) {
      evaluate(`(()=>{const n=document.querySelectorAll('.help-new-faqs summary')[${i}];n.scrollIntoView({block:'center'});n.focus();})()`);
      browser("press", "Enter");
      assert.equal(evaluate(`document.querySelectorAll('.help-new-faqs details')[${i}].open`), true);
    }
    assert.equal(evaluate("document.querySelectorAll('.help-new-faqs details[open]').length"), 12);
    evaluate("document.documentElement.style.fontSize='200%'");
    evaluate("new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))");
    assert.equal(evaluate("document.documentElement.scrollWidth>innerWidth+1"), false);
    assert.equal(evaluate("[...document.querySelectorAll('main h1,main h2,main h3,main h4,main p,main a,main summary')].every(n=>n.scrollWidth<=n.clientWidth+1&&n.getBoundingClientRect().right<=innerWidth+1)"), true, `${locale}: enlarged Help content clips`);
    for (let i = 0; i < faqs.length; i++) {
      evaluate(`document.querySelectorAll('.help-new-faqs summary')[${i}].focus()`);
      browser("press", "Space");
      assert.equal(evaluate(`document.querySelectorAll('.help-new-faqs details')[${i}].open`), false);
    }
    assert.equal(evaluate("document.querySelectorAll('.help-new-direct-grid article').length"), 7);
    assert.equal(evaluate("[...document.querySelectorAll('main a[href^=tel]')].every(n=>n.textContent.replace(/[^+0-9]/g,'')===n.getAttribute('href').slice(4))"), true);
    assert.equal(evaluate("[...document.querySelectorAll('main a[href^=mailto]')].every(n=>n.textContent===n.getAttribute('href').slice(7))"), true);
    const links = evaluate("[...document.querySelectorAll('.help-new-routes a, .help-new-contact a:not([href^=tel])')].map(n=>n.getAttribute('href'))");
    assert.equal(links.length, 7);
    for (let i = 0; i < links.length; i++) {
      open(`${locale}/faqs/?design=new`);
      evaluate(`(()=>{const n=document.querySelectorAll('.help-new-routes a, .help-new-contact a:not([href^=tel])')[${i}];n.scrollIntoView({block:'center'});n.focus();})()`);
      browser("press", "Enter");
      browser("wait", "--url", `**${links[i]}`);
      assert.equal(evaluate("new URL(location.href).searchParams.get('design')"), "new");
      if (links[i].includes('#')) assert.equal(evaluate("!!document.querySelector(location.hash)"), true);
    }
    for (const query of ["", "?design=current", "?design=unknown", "?design=new&design=current"]) {
      browser("open", `${origin}${locale}/faqs/${query}`);
      assert.equal(evaluate("!!document.querySelector('.help-design-new')"), false);
      assert.deepEqual(evaluate("[...document.querySelectorAll('main details')].map(n=>({question:n.querySelector('summary span:last-child').textContent,answer:n.querySelector('p').textContent}))"), currentFaqs);
    }
  }
  console.log("Help: all 12 keyboard disclosures/structured answers, eight widths, 200% text, directory values, seven local links and current/unknown fallback pass in both languages.");

  const blogImageFailures = [];
  // Blog archive: published records, complete artwork and local pagination.
  for (const locale of ["", "/ja"]) {
    open(`${locale}/blogs/?design=new`);
    for (const width of [1440, 1101, 1100, 701, 700, 390, 320]) {
      browser("set", "viewport", String(width), "1000");
      evaluate("new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))");
      assert.equal(evaluate("getComputedStyle(document.querySelector('.blog-archive-new article').parentElement).gridTemplateColumns.split(' ').length"), width > 1100 ? 3 : width > 700 ? 2 : 1);
      assert.equal(evaluate("document.documentElement.scrollWidth>innerWidth+1"), false);
    }
    const seen = new Set();
    for (let page = 1; page <= 6; page++) {
      const path = page === 1 ? `${locale}/blogs/?design=new` : `${locale}/blogs/page/${page}/?design=new`;
      open(path);
      const cards = evaluate("[...document.querySelectorAll('.blog-archive-new article')].map(n=>({title:n.querySelector('h2').textContent,links:[...n.querySelectorAll('a')].map(a=>a.getAttribute('href')),date:n.querySelector('time').dateTime,label:n.querySelector('time').textContent}))");
      assert.ok(cards.length > 0 && cards.length <= 9);
      if (page < 6) assert.equal(cards.length, 9);
      for (let i = 0; i < cards.length; i++) {
        const card = cards[i];
        assert.equal(new Set(card.links).size, 1);
        assert.equal(seen.has(card.links[0]), false, `duplicate post ${card.title}`);
        seen.add(card.links[0]);
        assert.equal(card.label, new Intl.DateTimeFormat(locale ? 'ja' : 'en', {day:'numeric',month:'long',year:'numeric',timeZone:'UTC'}).format(new Date(card.date)));
        if (!evaluate(`(async()=>{const n=document.querySelectorAll('.blog-archive-new article img')[${i}];n.scrollIntoView({block:'center'});return Promise.race([n.decode().then(()=>getComputedStyle(n).objectFit==='contain').catch(()=>false),new Promise(r=>setTimeout(()=>r(false),5000))]);})()`)) blogImageFailures.push(card.links[0]);
      }
      evaluate("document.documentElement.style.fontSize='200%'");
      evaluate("new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))");
      assert.equal(evaluate("[...document.querySelectorAll('main h1,main h2,main p,main nav a')].every(n=>n.scrollWidth<=n.clientWidth+1 && n.getBoundingClientRect().right<=n.parentElement.getBoundingClientRect().right+1 && n.getBoundingClientRect().left>=n.parentElement.getBoundingClientRect().left-1)"), true, `${locale}: Blog ${page} enlarged text clips`);
      const pagination = evaluate("[...document.querySelectorAll('main nav a')].map(n=>n.getAttribute('href'))");
      assert.equal(pagination.length, page===1||page===6 ? 1 : 2);
      for (const href of pagination) {
        evaluate(`(()=>{const n=[...document.querySelectorAll('main nav a')].find(a=>a.getAttribute('href')===${JSON.stringify(href)});n.scrollIntoView({block:'center'});n.focus();})()`);
        browser("press", "Enter");
        browser("wait", "--url", new URL(href, origin).href);
        assert.equal(evaluate("!!document.querySelector('.blog-archive-new')"), true);
        open(path);
      }
      evaluate(`(()=>{const n=document.querySelectorAll('.blog-archive-new article:first-child a')[${(page-1)%3}];n.scrollIntoView({block:'center'});n.focus();})()`);
      browser("press", "Enter");
      browser("wait", "--url", `**${cards[0].links[0]}`);
      assert.equal(evaluate("document.querySelector('main h1').textContent"), cards[0].title);
      assert.equal(evaluate("!!document.querySelector('.post-detail-design-new')"), true);
      assert.equal(evaluate("getComputedStyle(document.querySelector('.post-detail-new-hero img')).objectFit"), "contain");
    }
    open(`${locale}/blogs/?design=new`);
    const titles = evaluate("[...document.querySelectorAll('main article h2')].map(n=>n.textContent)");
    for (const query of ["", "?design=current", "?design=unknown", "?design=new&design=current"]) {
      browser("open", `${origin}${locale}/blogs/${query}`);
      assert.equal(evaluate("!!document.querySelector('.blog-archive-new')"), false);
      assert.deepEqual(evaluate("[...document.querySelectorAll('main article h2')].map(n=>n.textContent)"), titles);
    }
    console.log(`Blog ${locale || 'en'}: ${seen.size} distinct posts, full dates, six pages, forward/back pagination, article entry links and current isolation pass.`);
  }
  assert.deepEqual(blogImageFailures, [], "Blog artworks failed to decode");

  for (const locale of ["", "/ja"]) {
    open(`${locale}/thank-you/?design=new`);
    assert.equal(evaluate("document.querySelector('main h1').textContent"), locale ? "お問い合わせありがとうございます。" : "Thank you for getting in touch.");
    assert.equal(evaluate("document.querySelector('.thank-you-new-mark').textContent"), "✓");
    assert.equal(evaluate("document.querySelector('.thank-you-new-mark').getAttribute('aria-hidden')"), "true");
    const notice = evaluate("document.querySelector('main').textContent");
    for (const width of [1440, 1101, 1100, 861, 860, 390, 320]) {
      browser("set", "viewport", String(width), "1000");
      evaluate("new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))");
      assert.equal(evaluate("getComputedStyle(document.querySelector('.thank-you-new-steps')).gridTemplateColumns.split(' ').length"), width > 1100 ? 3 : width > 860 ? 2 : 1);
      assert.equal(evaluate("document.documentElement.scrollWidth>innerWidth+1"), false);
    }
    evaluate("document.documentElement.style.fontSize='200%'");
    evaluate("new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))");
    assert.equal(evaluate("[...document.querySelectorAll('main h1,main h2,main p,main a')].every(n=>n.scrollWidth<=n.clientWidth+1&&n.getBoundingClientRect().right<=innerWidth+1)"), true);
    assert.equal(evaluate("[...document.querySelectorAll('.thank-you-new-actions a')].every(n=>n.getBoundingClientRect().width<=n.parentElement.clientWidth-parseFloat(getComputedStyle(n.parentElement).paddingLeft)*2+1)"), true);
    assert.equal(evaluate("document.querySelector('main a[href^=tel]').getAttribute('href').slice(4)"), evaluate("document.querySelector('main a[href^=tel]').textContent.replace(/[^+0-9]/g,'')"));
    assert.equal(evaluate("document.querySelector('main a[href^=mailto]').getAttribute('href').slice(7)"), evaluate("document.querySelector('main a[href^=mailto]').textContent"));
    for (const topic of ["hotels", "apartments", "banquets", "meetings", "other", "unknown"]) {
      open(`${locale}/thank-you/?design=new&topic=${topic}&name=UntrustedPreviewName&ref=FAKE-RECEIPT&status=success`);
      assert.equal(evaluate("document.querySelector('main').textContent"), notice);
      assert.equal(evaluate("!!document.querySelector('main form')"), false);
    }
    const links = evaluate("[...document.querySelectorAll('main a[href^=\"/\"]')].map(n=>n.getAttribute('href'))");
    assert.equal(links.length, 3);
    for (const href of links) {
      evaluate(`(()=>{const n=[...document.querySelectorAll('main a')].find(a=>a.getAttribute('href')===${JSON.stringify(href)});n.scrollIntoView({block:'center'});n.focus();})()`);
      browser("press", "Enter");
      browser("wait", "--url", new URL(href, origin).href);
      assert.equal(evaluate("new URL(location.href).searchParams.get('design')"), "new");
      if (href.includes('#')) assert.equal(evaluate("!!document.querySelector(location.hash)"), true);
      open(`${locale}/thank-you/?design=new`);
    }
    for (const query of ["", "?design=current", "?design=unknown", "?design=new&design=current"]) {
      browser("open", `${origin}${locale}/thank-you/${query}`);
      assert.equal(evaluate("!!document.querySelector('.thank-you-design-new')"), false);
      assert.equal(evaluate("document.querySelectorAll('main img').length>0"), true);
      assert.equal(evaluate("document.querySelector('meta[name=robots]').content.includes('noindex')"), true);
    }
  }
  console.log("Thank-you: seven widths, 200% content/actions, three keyboard routes, contact targets, untrusted receipt/query isolation and current fallback pass in both languages.");

  browser("set", "viewport", "390", "844");
  for (const path of ["/", "/ja/"]) {
    open(`${path}?design=new`);
    evaluate("document.documentElement.style.fontSize = '200%'");
    assert.equal(evaluate("document.documentElement.scrollWidth > innerWidth + 1"), false, `${path}: 200% text overflow`);
  }
  browser("set", "media", "reduced-motion");
  open("/?design=new");
  assert.equal(evaluate("getComputedStyle(document.querySelector('h1')).animationName"), "none");
  assert.equal(evaluate("[...document.querySelectorAll('.home-new-press-logo img')].every(img => getComputedStyle(img).objectFit === 'contain')"), true);
  for (const path of ["/", "/about-us/", "/thank-you/", "/food-beverages/", "/restaurants-banquet/"]) {
    browser("open", `${origin}${path}`);
    assert.equal(evaluate("getComputedStyle(document.documentElement).getPropertyValue('--design-primary').trim()"), "", `${path}: tokens leaked into current design`);
    assert.equal(evaluate("!!document.querySelector('.site-header-new')"), false);
  }
  console.log("Navigation, biographies, amenities, direct contacts, confirmation safety, enlarged text, reduced motion and current-design isolation pass.");
} finally {
  browser("close");
}
