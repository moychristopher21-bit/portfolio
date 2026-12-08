/** Path prefix for the site ("/portfolio" on GitHub Pages). */
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Public site URL, used for link previews and the sitemap. */
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? `https://moychristopher21-bit.github.io${basePath}`;
