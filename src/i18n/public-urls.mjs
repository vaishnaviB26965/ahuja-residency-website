export const siteOrigin = "https://ahujaresidences.com";
export const siteName = "Ahuja Residences";

/**
 * @param {string} pathname
 * @param {string} [search]
 * @returns {string | null}
 */
export function unprefixedEnglishLocation(pathname, search = "") {
  if (pathname === "/en" || pathname === "/en/") {
    return `/${search}`;
  }

  if (pathname.startsWith("/en/")) {
    return `${pathname.slice(3)}${search}`;
  }

  return null;
}

/**
 * @param {string} pathname
 * @param {string} [search]
 * @returns {string | null}
 */
export function canonicalEnglishWebStoryLocation(pathname, search = "") {
  if (pathname === "/web-stories") {
    return `/web-stories/${search}`;
  }

  if (/^\/web-stories\/[a-z0-9]+(?:-[a-z0-9]+)*$/.test(pathname)) {
    return `${pathname}/${search}`;
  }

  return null;
}

/**
 * @param {string} path
 * @returns {string}
 */
export function canonicalPublicPath(path) {
  if (
    typeof path !== "string" ||
    !path.startsWith("/") ||
    path.startsWith("//") ||
    path.includes("//") ||
    path.includes("?") ||
    path.includes("#") ||
    path === "/en" ||
    path.startsWith("/en/") ||
    path === "/ja" ||
    path.startsWith("/ja/")
  ) {
    throw new Error(`Expected an unprefixed public path, received: ${path}`);
  }

  if (path === "/") {
    return path;
  }

  return `${path.replace(/\/+$/, "")}/`;
}

/**
 * @param {string} path
 * @param {"en" | "ja"} locale
 * @returns {string}
 */
export function localizedPath(path, locale) {
  const canonicalPath = canonicalPublicPath(path);

  if (locale === "en") {
    return canonicalPath;
  }

  if (locale === "ja") {
    return canonicalPath === "/" ? "/ja/" : `/ja${canonicalPath}`;
  }

  throw new Error(`Unsupported public locale: ${locale}`);
}

/**
 * @param {string} path
 * @param {"en" | "ja"} locale
 * @returns {string}
 */
export function localizedAbsoluteUrl(path, locale) {
  return new URL(localizedPath(path, locale), siteOrigin).href;
}

/**
 * @param {string} path
 * @param {readonly ("en" | "ja")[]} locales
 * @returns {Record<string, string>}
 */
export function localizedAlternates(path, locales) {
  if (!locales.includes("en")) {
    throw new Error("English must remain the x-default public locale");
  }

  return Object.fromEntries([
    ...locales.map((locale) => [
      locale,
      localizedAbsoluteUrl(path, locale),
    ]),
    ["x-default", localizedAbsoluteUrl(path, "en")],
  ]);
}
