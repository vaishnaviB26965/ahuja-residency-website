const propertyPreviewPath =
  /^\/(?:ja\/)?(?:hotels|service-apartments)\/[a-z0-9]+(?:-[a-z0-9]+)*\/$/;
const postPreviewPath =
  /^\/(?:ja\/)?blogs\/(?!news\/|page\/|search-listing\/)[a-z0-9]+(?:-[a-z0-9]+)*\/$/;
const resourceOrVenuePreviewPath =
  /^\/(?:ja\/)?(?:our-gallery|faqs|testimonials|food-beverages|meetings|banquets|our-team)\/$/;
const webStoryPreviewPath =
  /^\/web-stories\/[a-z0-9]+(?:-[a-z0-9]+)*\/$/;
const homepagePreviewPath = /^\/(?:ja\/)?\?design=new$/;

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

  return (
    propertyPreviewPath.test(path) ||
    postPreviewPath.test(path) ||
    resourceOrVenuePreviewPath.test(path) ||
    homepagePreviewPath.test(path) ||
    webStoryPreviewPath.test(path)
  );
}
