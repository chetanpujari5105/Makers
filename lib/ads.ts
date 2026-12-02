/*
 * Google AdSense switch. Everything is OFF unless NEXT_PUBLIC_ADS_ENABLED=true
 * AND a valid publisher ID is set. When off: no script, no cookies, no space.
 * Rule (docs/DECISIONS.md): never ask or reward anyone to view or click an ad;
 * free kits work with zero ads.
 */

/** "pub-" + digits, as AdSense shows it (never invented; owner sets it in Vercel). */
const publisherPattern = /^pub-\d{10,20}$/;

export function adPublisherId(value = process.env.NEXT_PUBLIC_ADSENSE_PUBLISHER_ID) {
  const id = value?.trim();
  return id && publisherPattern.test(id) ? id : null;
}

export function adsEnabled(
  flag = process.env.NEXT_PUBLIC_ADS_ENABLED,
  id = process.env.NEXT_PUBLIC_ADSENSE_PUBLISHER_ID,
) {
  return flag === "true" && adPublisherId(id) !== null;
}

/**
 * The only pages that may show an ad: individual guide pages. Checkout, success,
 * library, downloads, free-claim pages, login/magic-link, admin, legal, errors
 * and 404s are never listed here.
 */
export function isAdRoute(pathname: string) {
  return /^\/guides\/[a-z0-9-]+$/.test(pathname);
}

/** ads.txt line AdSense asks for; null (→ 404) until the owner sets a valid ID. */
export function adsTxt(id = adPublisherId()) {
  return id ? `google.com, ${id}, DIRECT, f08c47fec0942fa0\n` : null;
}
