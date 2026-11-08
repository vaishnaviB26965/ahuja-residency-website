import assert from "node:assert/strict";

const origin = process.argv[2] ?? "http://localhost:3000";
for (const locale of ["", "/ja"]) {
  const story = await fetch(`${origin}${locale}/about-us/`);
  assert.equal(story.status, 200);
  const storyHtml = await story.text();
  assert.match(storyHtml, /class="about-new-title"/);
  assert.doesNotMatch(storyHtml, /class="about-new-team"/);
  const team = await fetch(`${origin}${locale}/our-team/`);
  assert.equal(team.status, 200);
  const teamHtml = await team.text();
  assert.match(teamHtml, /class="about-new-team"/);
  assert.match(teamHtml, /id="sister-companies"/);
  assert.match(teamHtml, /<meta name="robots" content="noindex, nofollow"/);
  for (const query of [
    "design=new",
    "design=current",
    "design=unknown",
    "design=new&design=current",
  ]) {
    const response = await fetch(`${origin}${locale}/our-team/?${query}`, {
      redirect: "manual",
    });
    assert.equal(response.status, 308);
    assert.equal(
      new URL(response.headers.get("location"), origin).pathname,
      `${locale}/our-team/`,
    );
  }
}
const sitemap = await fetch(`${origin}/sitemap.xml`).then((r) => r.text());
assert.match(sitemap, /<urlset\b/);
assert.doesNotMatch(sitemap, /\/our-team\//);
console.log(
  "Story/Team separation, locales, clean redirects and independent Team indexing policy pass.",
);
