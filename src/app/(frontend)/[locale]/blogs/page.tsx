import type { Metadata } from "next";
import { PageHero } from "../_components/PageHero";
import { BlogArchive } from "./_components/BlogArchive";

export const metadata: Metadata = {
  title: "Blogs - Ahuja Residences",
  description:
    "Travel, accommodation, hospitality, and event insights from Ahuja Residences.",
};

export default function BlogsPage() {
  return (
    <main id="main-content">
      <PageHero title="Blogs" />
      <BlogArchive page={1} />
    </main>
  );
}
