import type { TextFieldSingleValidation } from "payload";
import { siteOrigin } from "../i18n/public-urls.mjs";

export function normalizeStoryLink(value: string) {
  let url: URL;
  try {
    url = new URL(value, siteOrigin);
  } catch {
    return value;
  }

  if (url.origin !== siteOrigin) return value;

  const localPath = `/${url.pathname.replace(/^\/+/, "")}`;
  const pathname =
    localPath === "/" || localPath.endsWith("/")
      ? localPath
      : `${localPath}/`;

  return `${pathname}${url.search}${url.hash}`;
}

export const validateStoryLink: TextFieldSingleValidation = (value) => {
  if (!value) return true;
  if (typeof value !== "string") return "Use a local path or complete HTTPS URL.";
  if (/[\\\u0000-\u001f\u007f]/.test(value)) {
    return "Use a local path or complete HTTPS URL.";
  }
  if (value.startsWith("/") && !value.startsWith("//")) return true;

  try {
    return new URL(value).protocol === "https:"
      ? true
      : "Use a local path or complete HTTPS URL.";
  } catch {
    return "Use a local path or complete HTTPS URL.";
  }
};
