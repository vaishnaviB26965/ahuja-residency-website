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
    for (const query of ["", "?design=new", "?design=current", "?design=unknown", "?design=new&design=current"]) {
      open(`${prefix}/long-stays/${query}`);
      assert.equal(evaluate("location.pathname"), `${prefix}/service-apartments/`);
      assert.equal(evaluate("location.search"), ["?design=new", "?design=current"].includes(query) ? query : "");
      assert.equal(evaluate("!!document.querySelector('.long-stays-new')"), false);
    }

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
    assert.equal(evaluate("!!document.querySelector('.home-new-long-stay-search')"), false);
    assert.equal(evaluate("Array.from(document.querySelectorAll('a')).some(a=>/^(?:\\/ja)?\\/long-stays\\//.test(new URL(a.href).pathname))"), false);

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
    console.log(`${locale}: retired Long Stays redirects and navigation; 12 new/19 current FAQs; Home CMS answers; 11 property overviews and cards; nine Blog excerpts and images pass.`);
  }
} finally { browser("close"); }
