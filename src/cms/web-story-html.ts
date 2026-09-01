import type { PublicWebStory } from "./web-story-data.ts";
import { siteName, siteOrigin } from "../i18n/public-urls.mjs";

const ampBoilerplate =
  "body{-webkit-animation:-amp-start 8s steps(1,end) 0s 1 normal both;-moz-animation:-amp-start 8s steps(1,end) 0s 1 normal both;-ms-animation:-amp-start 8s steps(1,end) 0s 1 normal both;animation:-amp-start 8s steps(1,end) 0s 1 normal both}@-webkit-keyframes -amp-start{from{visibility:hidden}to{visibility:visible}}@-moz-keyframes -amp-start{from{visibility:hidden}to{visibility:visible}}@-ms-keyframes -amp-start{from{visibility:hidden}to{visibility:visible}}@-o-keyframes -amp-start{from{visibility:hidden}to{visibility:visible}}@keyframes -amp-start{from{visibility:hidden}to{visibility:visible}}";

const ampNoScriptBoilerplate =
  "body{-webkit-animation:none;-moz-animation:none;-ms-animation:none;animation:none}";

const storyCss = `
@font-face{font-family:"Glacial Indifference";src:url("/fonts/glacial-indifference/GlacialIndifference-Regular.woff2") format("woff2");font-weight:400;font-display:swap}
amp-story{font-family:Roboto,Arial,Helvetica,sans-serif;color:#fff}
.story-background img{object-fit:var(--story-bg-fit);object-position:var(--story-bg-position)}
.story-overlay{position:relative;width:100%;height:100%;overflow:hidden;container-type:inline-size}
.story-layer{position:absolute;box-sizing:border-box;margin:0}
.story-artwork img{object-fit:var(--story-fit)}
.story-text{white-space:pre-wrap;overflow:visible}
`;

const storyFontStylesheet =
  "https://fonts.googleapis.com/css?display=swap&family=ABeeZee:400,500,700|AR+One+Sans:500,600,700|Abril+Fatface:400|Aclonica:500,700|Acme:400,500|ADLaM+Display:400,500,700|Alata:400,500,700|Arbutus+Slab:400|Abyssinica+SIL:700|Abel:700|Fauna+One:400|Playfair+Display:700|Roboto:400,500,600,700,800,900";

export function renderWebStoryHtml(story: PublicWebStory) {
  const url = `${siteOrigin}/web-stories/${story.slug}/`;
  const descriptionMetadata = story.seoDescription
    ? `<meta name="description" content="${escapeAttribute(story.seoDescription)}">
<meta property="og:description" content="${escapeAttribute(story.seoDescription)}">
<meta name="twitter:description" content="${escapeAttribute(story.seoDescription)}">`
    : "";
  const graph = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    headline: story.title,
    image: [
      story.posterImage,
      ...(story.posterLandscape ? [story.posterLandscape] : []),
      ...(story.posterSquare ? [story.posterSquare] : []),
      ...story.slides.map(({ image }) => image),
    ],
    inLanguage: "en",
    publisher: { "@type": "Organization", name: siteName, url: siteOrigin },
    url,
  };

  return `<!doctype html>
<html amp lang="en">
<head>
<meta charset="utf-8">
<script async src="https://cdn.ampproject.org/v0.js"></script>
<script async custom-element="amp-story" src="https://cdn.ampproject.org/v0/amp-story-1.0.js"></script>
<meta name="viewport" content="width=device-width,minimum-scale=1,initial-scale=1">
<link rel="stylesheet" href="${escapeAttribute(storyFontStylesheet)}">
<title>${escapeHtml(story.seoTitle)}</title>
${descriptionMetadata}
<link rel="canonical" href="${escapeAttribute(url)}">
<meta property="og:type" content="article">
<meta property="og:title" content="${escapeAttribute(story.seoTitle)}">
<meta property="og:url" content="${escapeAttribute(url)}">
<meta property="og:image" content="${escapeAttribute(story.posterImage)}">
<meta property="og:site_name" content="${escapeAttribute(siteName)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${escapeAttribute(story.seoTitle)}">
<meta name="twitter:image" content="${escapeAttribute(story.posterImage)}">
<style amp-boilerplate>${ampBoilerplate}</style>
<noscript><style amp-boilerplate>${ampNoScriptBoilerplate}</style></noscript>
<style amp-custom>${storyCss}${renderLayoutCss(story)}</style>
<script type="application/ld+json">${JSON.stringify(graph).replace(/</g, "\\u003c")}</script>
</head>
<body>
<amp-story standalone
  title="${escapeAttribute(story.title)}"
  publisher="${escapeAttribute(siteName)}"
  publisher-logo-src="${escapeAttribute(story.publisherLogo)}"
  poster-portrait-src="${escapeAttribute(story.posterImage)}"${story.posterLandscape ? `
  poster-landscape-src="${escapeAttribute(story.posterLandscape)}"` : ""}${story.posterSquare ? `
  poster-square-src="${escapeAttribute(story.posterSquare)}"` : ""}>
${story.slides.map((slide, index) => renderSlide(story, slide, index)).join("\n")}
</amp-story>
</body>
</html>`;
}

function renderSlide(
  _story: PublicWebStory,
  slide: PublicWebStory["slides"][number],
  index: number,
) {
  const artworkLayers = slide.artworkLayers
    .map(
      (item, artworkIndex) =>
        `<div class="story-layer story-artwork slide-${index + 1}-art-${artworkIndex + 1}"><amp-img src="${escapeAttribute(item.url)}" layout="fill" alt=""></amp-img></div>`,
    )
    .join("\n");
  let usedSlideHeading = false;
  const textBlocks = slide.textBlocks
    .map((block, textIndex) => {
      const heading = block.kind === "heading";
      const tag = heading ? (!usedSlideHeading && index === 0 ? "h1" : "h2") : "p";
      if (heading) usedSlideHeading = true;
      return `<${tag} class="story-layer story-text slide-${index + 1}-text-${textIndex + 1}">${escapeHtml(block.text)}</${tag}>`;
    })
    .join("\n");
  const overlay = artworkLayers || textBlocks
    ? `<amp-story-grid-layer template="fill"><div class="story-overlay">${artworkLayers}${textBlocks}</div></amp-story-grid-layer>`
    : "";
  const cta = slide.cta
    ? `<amp-story-page-outlink layout="nodisplay"><a href="${escapeAttribute(slide.cta.url)}">${escapeHtml(slide.cta.label)}</a></amp-story-page-outlink>`
    : "";

  const autoAdvance = slide.durationSeconds
    ? ` auto-advance-after="${slide.durationSeconds}s"`
    : "";

  return `<amp-story-page id="slide-${index + 1}"${autoAdvance}>
    <amp-story-grid-layer template="fill"><amp-img class="story-background slide-${index + 1}-background" src="${escapeAttribute(slide.image)}" layout="fill" alt="${escapeAttribute(slide.imageAlt)}"></amp-img></amp-story-grid-layer>
    ${overlay}
    ${cta}
  </amp-story-page>`;
}

function renderLayoutCss(story: PublicWebStory) {
  return story.slides
    .flatMap((slide, slideIndex) => [
      `.slide-${slideIndex + 1}-background{--story-bg-fit:${slide.backgroundObjectFit};--story-bg-position:${safeObjectPosition(slide.backgroundObjectPosition)}}`,
      ...slide.artworkLayers.map(
        (layer, layerIndex) =>
          `.slide-${slideIndex + 1}-art-${layerIndex + 1}{${layoutCss(layer)}--story-fit:${layer.objectFit}}`,
      ),
      ...slide.textBlocks.map(
        (block, blockIndex) =>
          `.slide-${slideIndex + 1}-text-${blockIndex + 1}{${layoutCss(block)}color:${safeCssColor(block.color)};font-family:${safeFontFamily(block.fontFamily)};font-size:${canvasWidthUnit(block.fontSize, 1, 240)};line-height:${canvasWidthUnit(block.lineHeight, 1, 300)};letter-spacing:${canvasWidthUnit(block.letterSpacing, -20, 20)};font-weight:${block.fontWeight};text-align:${block.textAlign}}`,
      ),
    ])
    .join("");
}

function layoutCss(layer: {
  height: number;
  width: number;
  x: number;
  y: number;
  zIndex: number;
}) {
  return `left:${safeNumber(layer.x, -200, 200)}%;top:${safeNumber(layer.y, -200, 200)}%;width:${safeNumber(layer.width, 0, 300)}%;height:${safeNumber(layer.height, 0, 300)}%;z-index:${safeNumber(layer.zIndex, 0, 100)};`;
}

function safeNumber(value: number, minimum: number, maximum: number) {
  if (!Number.isFinite(value)) return minimum;
  return Math.min(maximum, Math.max(minimum, Math.round(value * 100) / 100));
}

// MakeStories stores typography in pixels on a 720px-wide design canvas. The
// other layer geometry is percentage-based, so keep type proportional to the
// rendered Story width instead of emitting those reference pixels verbatim.
function canvasWidthUnit(value: number, minimum: number, maximum: number) {
  return `${safeNumber((value / 720) * 100, minimum / 7.2, maximum / 7.2)}cqw`;
}

function safeCssColor(value: string) {
  return /^(?:#[\da-f]{3,8}|rgba?\([\d.,%\s]+\))$/i.test(value.trim())
    ? value.trim()
    : "rgb(255, 255, 255)";
}

function safeFontFamily(value: PublicWebStory["slides"][number]["textBlocks"][number]["fontFamily"]) {
  const families = {
    ABeeZee: "ABeeZee,Arial,sans-serif",
    "AR One Sans": '"AR One Sans",Arial,sans-serif',
    "Abril Fatface": '"Abril Fatface",Georgia,serif',
    Aclonica: "Aclonica,Arial,sans-serif",
    Acme: "Acme,Arial,sans-serif",
    "ADLaM Display": '"ADLaM Display",Arial,sans-serif',
    Alata: "Alata,Arial,sans-serif",
    "Arbutus Slab": '"Arbutus Slab",Georgia,serif',
    Arial: "Arial,Helvetica,sans-serif",
    "Abyssinica SIL": '"Abyssinica SIL",Georgia,serif',
    Abel: "Abel,Arial,sans-serif",
    "Fauna One": '"Fauna One",Georgia,serif',
    "Glacial Indifference": '"Glacial Indifference",Arial,sans-serif',
    "Playfair Display": '"Playfair Display",Georgia,serif',
    Roboto: "Roboto,Arial,sans-serif",
  } as const;
  return families[value] ?? families.Roboto;
}

function safeObjectPosition(value: string) {
  const normalized = value.trim();
  return /^(?:-?\d+(?:\.\d+)?(?:%|px))\s+(?:-?\d+(?:\.\d+)?(?:%|px))$/.test(normalized)
    ? normalized
    : "50% 50%";
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function escapeAttribute(value: string) {
  return escapeHtml(value);
}
