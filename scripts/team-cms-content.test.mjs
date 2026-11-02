import assert from "node:assert/strict";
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
