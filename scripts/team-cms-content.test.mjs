import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { isTeamLinkedInUrl, mapCmsTeamMember } from "../src/cms/team-data.ts";
import { getAllTeamRevalidationPaths } from "../src/cms/team-revalidation.ts";

const member = (overrides = {}) => ({
  id: 1, name: "Sample Person", role: "Operations", section: "leadership", sortOrder: 1,
  portrait: { id: 2, url: "/api/media/file/portrait.jpg", alt: "Sample Person" },
  biography: "Public biography", fullBiography: [], showOnPartner: true,
  linkedin: "https://www.linkedin.com/in/sample-person/", ...overrides,
});

test("Team profiles map CMS media and preserve structured biographies without private fields", () => {
  const mapped = mapCmsTeamMember(member({ fullBiography: [
    { blockType: "paragraph", text: "First paragraph" },
    { blockType: "list", items: [{ text: "First item" }, { text: "" }] },
    { blockType: "paragraph", text: "" },
  ], importSource: { recordId: "private-source" } }));
  assert.equal(mapped.portrait.url, "/api/media/file/portrait.jpg");
  assert.equal(mapped.fullBiography.length, 2);
  assert.equal(mapped.fullBiography[1].items.length, 1);
  assert.equal("importSource" in mapped, false);
  assert.equal(mapped.showOnPartner, true);
  assert.throws(() => mapCmsTeamMember(member({ portrait: 2 })), /not populated/);
});

test("missing localized identity is omitted and optional biography/LinkedIn stay optional", () => {
  assert.equal(mapCmsTeamMember(member({ name: null })), undefined);
  assert.equal(mapCmsTeamMember(member({ role: " " })), undefined);
  const textOnly = mapCmsTeamMember(member({ portrait: null }));
  assert.equal(textOnly.name, "Sample Person");
  assert.equal(textOnly.portrait, undefined);
  const mapped = mapCmsTeamMember(member({ biography: null, fullBiography: null, linkedin: "javascript:alert(1)", showOnPartner: null }));
  assert.equal(mapped.biography, "");
  assert.deepEqual(mapped.fullBiography, []);
  assert.equal(mapped.linkedin, undefined);
  assert.equal(mapped.showOnPartner, false);
});

test("only real HTTPS LinkedIn profile destinations are accepted", () => {
  for (const url of ["https://www.linkedin.com/in/sample/", "https://linkedin.com/in/sample"]) assert.equal(isTeamLinkedInUrl(url), true);
  for (const url of ["javascript:alert(1)", "http://linkedin.com/in/sample/", "https://linkedin.com.evil.test/in/sample/", "https://linkedin.com@evil.test/in/sample/", "https://user@linkedin.com/in/sample/", "https://linkedin.com/feed/", "https://linkedin.com:444/in/sample/", ""]) assert.equal(isTeamLinkedInUrl(url), false, url);
});

test("publication, removal and portrait changes invalidate every localized Team consumer", () => {
  const paths = getAllTeamRevalidationPaths();
  assert.deepEqual(paths, ["/our-team/", "/about-us/", "/partner-with-us/", "/ja/our-team/", "/ja/about-us/", "/ja/partner-with-us/"]);
});

test("the bilingual migration retains all profiles and existing full biography/list structure", () => {
  const source = JSON.parse(readFileSync(new URL("./data/team-members.json", import.meta.url), "utf8"));
  assert.equal(source.length, 23);
  assert.equal(new Set(source.map((row) => row.key)).size, 23);
  assert.equal(source.filter((row) => row.section === "board").length, 6);
  assert.equal(source.filter((row) => row.showOnPartner).length, 3);
  const jaideep = source.find((row) => row.key === "jaideep-ahuja");
  for (const locale of ["en", "ja"]) {
    for (const person of source) assert.ok(person[locale].name && person[locale].role);
    assert.equal(jaideep[locale].fullBiography.find((block) => block.blockType === "list").items.length, 6);
    for (const family of ["about", "partner"]) {
      const content = JSON.parse(readFileSync(new URL(`../src/content/${family}/${locale}.json`, import.meta.url), "utf8"));
      assert.equal("items" in (family === "about" ? content.team : content.leadership), false);
      if (family === "about") {
        assert.equal("items" in content.directors, false);
        assert.equal("directorBiographies" in content.redesign, false);
      }
    }
  }
});

test("owner-supplied Medha and Namrata profiles retain their roles, links and approved Media references", () => {
  const source = JSON.parse(readFileSync(new URL("./data/team-members.json", import.meta.url), "utf8"));
  for (const [key, name, role, linkedin] of [
    ["medha-tiwari", "Medha Tiwari", "Chief Business Officer – Hotel Division", "https://www.linkedin.com/in/medha-tiwari-8064518/"],
    ["namrata-bhujel", "Namrata Bhujel", "Head – Marketing, Communication & PR", "https://www.linkedin.com/in/namrata-bhujel-0b937458/"],
  ]) {
    const person = source.find((row) => row.key === key);
    assert.equal(person.en.name, name);
    assert.equal(person.en.role, role);
    assert.equal(person.linkedin, linkedin);
    assert.equal(person.section, "leadership");
    assert.equal(person.showOnPartner, false);
    assert.equal(person.image, undefined);
    assert.equal(person.portraitKey, key);
    assert.ok(person.en.biography && person.ja.biography);
    assert.doesNotMatch(person.en.biography, /Read more|ITC Hotels,|…/);
  }
  const leadership = source.filter((row) => row.section === "leadership").sort((a, b) => a.sortOrder - b.sortOrder);
  const sidharthIndex = leadership.findIndex((row) => row.en.name.includes("Sidharth Talwar"));
  assert.ok(sidharthIndex >= 0);
  assert.equal(leadership[sidharthIndex + 1].key, "medha-tiwari");
});
