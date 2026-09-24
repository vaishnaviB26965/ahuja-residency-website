import type { AboutContent } from "@/content/about";
import { AboutStoryNew } from "./AboutStoryNew";
import { LegacyTeamLink } from "./LegacyTeamLink";
import "./about-new.css";

export function AboutPageNew({ content }: { content: AboutContent }) {
  return (
    <main className="about-design-new" id="main-content">
      <LegacyTeamLink />
      <AboutStoryNew content={content} />
    </main>
  );
}
