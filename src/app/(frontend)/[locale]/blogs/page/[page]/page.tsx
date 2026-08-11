import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "../../../_components/PageHero";
import { BlogArchive } from "../../_components/BlogArchive";
import { BLOG_PAGE_COUNT } from "../../data";

type Props = { params: Promise<{ page: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return Array.from({ length: BLOG_PAGE_COUNT - 1 }, (_, index) => ({ page: String(index + 2) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = Number((await params).page);
  return {
    title: `Blogs - Page ${page} - Ahuja Residences`,
    description: `Travel, accommodation, hospitality, and event insights from Ahuja Residences, page ${page}.`,
  };
}

export default async function PaginatedBlogsPage({ params }: Props) {
  const page = Number((await params).page);
  if (!Number.isInteger(page) || page < 2 || page > BLOG_PAGE_COUNT) notFound();

  return (
    <main id="main-content">
      <PageHero title="Blogs" />
      <BlogArchive page={page} />
    </main>
  );
}
