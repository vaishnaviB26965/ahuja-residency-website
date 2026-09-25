import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFile } from "node:fs/promises";

// Run after the local editorial import. Read-only: no email, call or enquiry is sent.
const content = JSON.parse(await readFile(new URL("./data/design-editorial.json", import.meta.url), "utf8"));
const origin = process.argv[2] ?? "http://localhost:3000";
assert.ok(["localhost", "127.0.0.1"].includes(new URL(origin).hostname));
const session = `editorial-${process.pid}`;
function browser(...args) {
  const response = JSON.parse(execFileSync("agent-browser", ["--session", session, "--json", ...args], { encoding: "utf8", timeout: 60000, maxBuffer: 8 * 1024 * 1024 }));
  assert.equal(response.success, true, JSON.stringify(response.error));
  return response.data;
}
const evaluate = code => browser("eval", code).result;
function open(path) { browser("open", `${origin}${path}`); browser("wait", "main"); }
function mainText() { return evaluate("document.querySelector('main').textContent"); }
function overflow() { assert.equal(evaluate("document.documentElement.scrollWidth > innerWidth + 1"), false, JSON.stringify(evaluate("({width:innerWidth,scroll:document.documentElement.scrollWidth})"))); }
function images() {
  const count = evaluate("document.querySelectorAll('main img').length");
  for (let i = 0; i < count; i++) {
    const state = evaluate(`(async()=>{const i=document.querySelectorAll('main img')[${i}];if(!i.getClientRects().length)return true;i.scrollIntoView({block:'center'});return Promise.race([i.decode().then(()=>true).catch(()=>false),new Promise(r=>setTimeout(()=>r(false),15000))]);})()`);
    assert.equal(state, true, `Image ${i} failed to decode`);
  }
}
try {
  for (const locale of ["en", "ja"]) {
    const prefix = locale === "en" ? "" : "/ja";
    open(`${prefix}/long-stays/?design=new`);
    assert.equal(evaluate("document.querySelector('h1').textContent"), content.longStay[locale].title);
    assert.equal(evaluate("document.querySelectorAll('.long-stays-audience-grid article').length"), 6);
    assert.equal(evaluate("document.querySelectorAll('.long-stays-steps li').length"), 3);
    assert.equal(evaluate("document.querySelectorAll('.long-stays-property-grid article').length"), 3);
    for (const value of [content.longStay[locale].longStay.introduction, ...content.longStay[locale].longStay.audiences.flatMap(item => [item.title, item.description])]) assert.ok(mainText().includes(value));
    assert.equal(evaluate("!!document.querySelector('main form')"), false);
    assert.equal(evaluate("document.querySelector('meta[name=robots]').content.includes('noindex')"), true);
    assert.equal(evaluate("document.querySelector('.long-stays-contact a[href^=mailto]').getAttribute('href')"), "mailto:info@ahujaresidency.com");
    for (const width of [1440, 1100, 861, 860, 560, 390, 320]) { browser("set", "viewport", String(width), "1000"); overflow(); }
    images();
    browser("set", "viewport", "390", "844");
    evaluate("document.documentElement.style.fontSize='200%'"); overflow();
    evaluate("document.documentElement.style.fontSize=''");
    browser("click", ".long-stays-hero a[href='#quote']");
    assert.equal(evaluate("location.hash"), "#quote");
    const links = evaluate("Array.from(document.querySelectorAll('main a')).map(a=>a.getAttribute('href')).filter(h=>h.startsWith('/'))");
    for (const href of new Set(links)) {
      const response = await fetch(new URL(href, origin));
      assert.equal(response.status, 200, href);
      assert.ok(href.includes("design=new"), href);
    }
    // Bring the full card into view before pointer input; its center can be below the viewport.
    evaluate("document.querySelector('.long-stays-property-grid article:first-child a').scrollIntoView({block:'center',behavior:'instant'})");
    browser("click", ".long-stays-property-grid article:first-child a");
    browser("wait", ".property-design-new");
    assert.ok(evaluate("location.pathname.includes('ahuja-residency-sage')"));
    open(`${prefix}/long-stays/`);
    assert.equal(evaluate("location.pathname"), `${prefix}/managed-housing/`);
    assert.equal(evaluate("!!document.querySelector('.long-stays-new')"), false);

    open(`${prefix}/faqs/?design=new`);
    assert.equal(evaluate("document.querySelectorAll('main details').length"), 12);
    for (const faq of content.faqs) { assert.ok(mainText().includes(faq[locale].question)); assert.ok(mainText().includes(faq[locale].answer)); }
    evaluate("document.querySelector('main details summary').focus()"); browser("press", "Enter");
    assert.equal(evaluate("document.querySelector('main details').open"), true);
    overflow();
    open(`${prefix}/faqs/`);
    assert.equal(evaluate("document.querySelectorAll('main details').length"), 19);
    open(`${prefix}/?design=new`);
    assert.equal(evaluate("document.querySelectorAll('.home-new-faqs details').length"), 6);
    assert.ok(evaluate("document.querySelector('.home-new-long-stay-search a').getAttribute('href').includes('/long-stays/')"));
    browser("click", ".home-new-long-stay-search a"); browser("wait", ".long-stays-new");

    open(`${prefix}/blogs/search-listing/?design=new`);
    for (const property of content.properties) assert.ok(mainText().includes(property[locale].redesignSummary), property.slug);
    images();
    for (const property of content.properties) {
      const category = ["dlf-crest-sector-54-gurgaon", "mahindra-luminare"].includes(property.slug) ? "service-apartments" : "hotels";
      open(`${prefix}/${category}/${property.slug}/?design=new`);
      assert.equal(evaluate("document.querySelector('#overview > p').textContent"), property[locale].redesignOverview);
    }
    open(`${prefix}/blogs/?design=new`);
    for (const post of content.posts) assert.ok(mainText().includes(post[locale]), post.slug);
    images();
    console.log(`${locale}: Long Stays copy, seven widths, enlarged text, local links and fallback; 12 new/19 current FAQs; Home CMS answers; 11 property overviews and cards; nine Blog excerpts and images pass.`);
  }
} finally { browser("close"); }
