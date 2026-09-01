import {
  queryDraftWebStory,
  queryPublishedWebStory,
} from "@/cms/queries/web-stories";
import { renderWebStoryHtml } from "@/cms/web-story-html";
import { readPublicWebStorySlugs } from "@/i18n/public-web-story-routes";

type Context = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await readPublicWebStorySlugs()).map((slug) => ({ slug }));
}

export async function GET(_request: Request, { params }: Context) {
  const { slug } = await params;
  const preview = await queryDraftWebStory(slug);
  let story = preview.mode === "preview" ? preview.data : undefined;

  if (preview.mode === "inactive") {
    if (!(await readPublicWebStorySlugs()).includes(slug)) {
      return new Response("Not found", { status: 404 });
    }

    story = await queryPublishedWebStory(slug);
  }
  if (!story) return new Response("Not found", { status: 404 });

  return new Response(renderWebStoryHtml(story), {
    headers: {
      "content-type": "text/html; charset=utf-8",
      "x-content-type-options": "nosniff",
    },
  });
}
