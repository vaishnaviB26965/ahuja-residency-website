import { readFile, readdir, stat } from "node:fs/promises";
import { relative, resolve } from "node:path";

import ts from "typescript";

const localizedSourceRoots = [
  "src/app/(frontend)/[locale]/page.tsx",
  "src/app/(frontend)/[locale]/_components/PropertyCityFilter.tsx",
  "src/app/(frontend)/[locale]/_components/PropertyListingCard.tsx",
  "src/app/(frontend)/[locale]/_components/home",
  "src/app/(frontend)/[locale]/about-us",
  "src/app/(frontend)/[locale]/(other-services)",
  "src/app/(frontend)/[locale]/(restaurants-and-banquets)",
  "src/app/(frontend)/[locale]/booking-confirmation",
  "src/app/(frontend)/[locale]/blogs/search-listing",
  "src/app/(frontend)/[locale]/blogs/news",
  "src/app/(frontend)/[locale]/blogs/_components/ArticleSections.tsx",
  "src/app/(frontend)/[locale]/blogs/_components/BlogListings.tsx",
  "src/app/(frontend)/[locale]/blogs/_components/PostContent.tsx",
  "src/app/(frontend)/[locale]/blogs/[slug]/page.tsx",
  "src/app/(frontend)/[locale]/blogs/page.tsx",
  "src/app/(frontend)/[locale]/blogs/page/[page]/page.tsx",
  "src/app/(frontend)/[locale]/careers",
  "src/app/(frontend)/[locale]/contact-us",
  "src/app/(frontend)/[locale]/faqs",
  "src/app/(frontend)/[locale]/hotels/HotelListings.tsx",
  "src/app/(frontend)/[locale]/hotels/page.tsx",
  "src/app/(frontend)/[locale]/hotels/[slug]/page.tsx",
  "src/app/(frontend)/[locale]/our-gallery",
  "src/app/(frontend)/[locale]/service-apartments/ServiceApartmentListings.tsx",
  "src/app/(frontend)/[locale]/service-apartments/page.tsx",
  "src/app/(frontend)/[locale]/service-apartments/[slug]/page.tsx",
  "src/app/(frontend)/[locale]/testimonials",
  "src/app/(frontend)/[locale]/thank-you",
  "src/app/(frontend)/[locale]/whistleblower-policy",
];

const technicalAttributes = new Set([
  "activeSection",
  "align",
  "aria-atomic",
  "aria-controls",
  "aria-current",
  "aria-describedby",
  "aria-hidden",
  "aria-labelledby",
  "aria-live",
  "autoComplete",
  "background",
  "className",
  "d",
  "data-site-design",
  "direction",
  "design",
  "fill",
  "heightClassName",
  "href",
  "hrefBase",
  "htmlFor",
  "id",
  "idPrefix",
  "image",
  "imageSizes",
  "inputMode",
  "key",
  "loading",
  "method",
  "overlayClassName",
  "preload",
  "propertyType",
  "enquiryHref",
  "referrerPolicy",
  "rel",
  "role",
  "scope",
  "size",
  "sizes",
  "spacing",
  "src",
  "stroke",
  "strokeLinecap",
  "strokeLinejoin",
  "style",
  "target",
  "titleClassName",
  "type",
  "value",
  "variant",
]);

const letterPattern = /\p{L}/u;

function literalText(node) {
  if (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) {
    return node.text;
  }

  if (ts.isTemplateExpression(node)) {
    return [
      node.head.text,
      ...node.templateSpans.map((span) => span.literal.text),
    ].join("");
  }
}

function sourceLocation(sourceFile, node) {
  const { line, character } = sourceFile.getLineAndCharacterOfPosition(
    node.getStart(sourceFile),
  );
  return `${sourceFile.fileName}:${line + 1}:${character + 1}`;
}

function normalizedPreview(value) {
  const compact = value.replace(/\s+/g, " ").trim();
  return compact.length > 80 ? `${compact.slice(0, 77)}...` : compact;
}

function isIntrinsicNameAttribute(node, sourceFile) {
  if (node.name.getText(sourceFile) !== "name") {
    return false;
  }

  const openingElement = node.parent.parent;
  if (
    !ts.isJsxOpeningElement(openingElement) &&
    !ts.isJsxSelfClosingElement(openingElement)
  ) {
    return false;
  }

  const tagName = openingElement.tagName.getText(sourceFile);
  return /^[a-z]/.test(tagName);
}

export function auditLocalizedSource(source, fileName = "<source>.tsx") {
  const sourceFile = ts.createSourceFile(
    fileName,
    source,
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TSX,
  );
  const errors = [];

  function report(node, value) {
    if (!letterPattern.test(value)) {
      return;
    }

    errors.push(
      `${sourceLocation(sourceFile, node)} contains guest-facing literal ${JSON.stringify(normalizedPreview(value))}`,
    );
  }

  function visit(node) {
    if (ts.isJsxText(node)) {
      report(node, node.text);
    }

    if (
      ts.isJsxExpression(node) &&
      (ts.isJsxElement(node.parent) || ts.isJsxFragment(node.parent)) &&
      node.expression
    ) {
      const value = literalText(node.expression);
      if (value !== undefined) {
        report(node.expression, value);
      }
    }

    if (ts.isJsxAttribute(node)) {
      const name = node.name.getText(sourceFile);
      if (
        !technicalAttributes.has(name) &&
        !name.endsWith("Id") &&
        !isIntrinsicNameAttribute(node, sourceFile) &&
        node.initializer
      ) {
        const expression = ts.isJsxExpression(node.initializer)
          ? node.initializer.expression
          : node.initializer;
        if (expression) {
          const value = literalText(expression);
          if (value !== undefined) {
            report(expression, value);
          }
        }
      }
    }

    ts.forEachChild(node, visit);
  }

  visit(sourceFile);
  return errors;
}

async function listTsxFiles(path) {
  const details = await stat(path);
  if (details.isFile()) {
    return path.endsWith(".tsx") ? [path] : [];
  }

  const files = [];
  for (const entry of await readdir(path, { withFileTypes: true })) {
    const child = resolve(path, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await listTsxFiles(child)));
    } else if (entry.isFile() && entry.name.endsWith(".tsx")) {
      files.push(child);
    }
  }
  return files;
}

export async function auditLocalizedSourceFiles(projectRoot = resolve(".")) {
  const files = (
    await Promise.all(
      localizedSourceRoots.map((path) =>
        listTsxFiles(resolve(projectRoot, path)),
      ),
    )
  )
    .flat()
    .toSorted();
  const errors = [];

  for (const file of files) {
    const label = relative(projectRoot, file);
    errors.push(...auditLocalizedSource(await readFile(file, "utf8"), label));
  }

  return { errors, fileCount: files.length };
}
