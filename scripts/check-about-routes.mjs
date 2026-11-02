import assert from "node:assert/strict";

// Run against a running build: node scripts/check-about-routes.mjs http://localhost:3000
const origin = process.argv[2] ?? "http://localhost:3000";
for (const locale of ["", "/ja"]) {
  const story = await fetch(`${origin}${locale}/about-us/?design=new`);
  assert.equal(story.status, 200);
  const storyHtml = await story.text();
  assert.match(storyHtml, /class="about-new-title"/);
  assert.doesNotMatch(storyHtml, /class="about-new-team"/);
  const team = await fetch(`${origin}${locale}/our-team/?design=new`);
  assert.equal(team.status, 200);
  assert.match(team.headers.get("x-robots-tag"), /noindex/);
  const teamHtml = await team.text();
  assert.match(teamHtml, /class="about-new-team"/);
  assert.match(teamHtml, /id="sister-companies"/);
  assert.doesNotMatch(teamHtml, /class="about-new-story-section"/);
  assert.match(teamHtml, /<h1>/);
  for (const query of ["?design=current"]) {
    const response = await fetch(`${origin}${locale}/our-team/${query}`, { redirect: "manual" });
    assert.equal(response.status, 307, `${locale}/our-team/${query}`);
    assert.equal(response.headers.get("location"), `${locale}/about-us/${query === "?design=current" ? "?design=current" : ""}#our_team`);
  }
  for (const query of ["", "?design=unknown", "?design=new&design=current"]) {
    const standalone = await fetch(`${origin}${locale}/our-team/${query}`, { redirect: "manual" });
    assert.equal(standalone.status, 200);
    const html = await standalone.text();
    assert.match(html, /class="about-new-team"/);
    assert.match(html, /<main\b[^>]*data-site-design="new"/);
    assert.match(html, /<meta name="robots" content="noindex, nofollow"/);
  }
  const current = await fetch(`${origin}${locale}/about-us/`);
  assert.equal(current.status, 200);
  assert.match(await current.text(), /id="our_team"/);
}
const sitemapResponse = await fetch(`${origin}/sitemap.xml`);
assert.equal(sitemapResponse.status, 200);
const sitemap = await sitemapResponse.text();
assert.match(sitemap, /<urlset\b/);
assert.doesNotMatch(sitemap, /\/our-team\//);
console.log("Story/Team separation, locales, review redirects, legacy current anchor and sitemap checks pass.");
