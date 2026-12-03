import type { MetadataRoute } from "next";

// Private staff application: ask every crawler to stay out and advertise no
// sitemap. The X-Robots-Tag header (next.config.ts) and the root metadata
// `robots` field add a noindex signal on every response as well.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", disallow: "/" },
  };
}
