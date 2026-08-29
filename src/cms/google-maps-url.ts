const googleMapsShortHostname = "maps.app.goo.gl";

export function validateGoogleMapsUrl(value: unknown) {
  if (value === undefined || value === null || value === "") {
    return true;
  }

  if (typeof value !== "string") {
    return "Enter a valid Google HTTPS URL.";
  }

  try {
    const url = new URL(value);
    return (
      (url.protocol === "https:" &&
        (url.hostname === "google.com" ||
          url.hostname.endsWith(".google.com") ||
          url.hostname === googleMapsShortHostname)) ||
      "Use an HTTPS Google Maps URL."
    );
  } catch {
    return "Enter a valid Google HTTPS URL.";
  }
}

export function isGoogleMapsEmbedUrl(value: string) {
  try {
    const url = new URL(value);
    return (
      url.pathname.startsWith("/maps/embed") ||
      url.searchParams.get("output") === "embed"
    );
  } catch {
    return false;
  }
}
