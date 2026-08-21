const propertyPreviewPath =
  /^\/(?:ja\/)?(?:hotels|service-apartments)\/[a-z0-9]+(?:-[a-z0-9]+)*\/$/;

/**
 * Keep preview redirects on local, guest-facing routes. Expand this allowlist only
 * when a new CMS model owns a corresponding public route family.
 *
 * @param {string | null} path
 */
export function isAllowedPreviewPath(path) {
  if (!path || path.length > 256) {
    return false;
  }

  return path === "/" || path === "/ja/" || propertyPreviewPath.test(path);
}
