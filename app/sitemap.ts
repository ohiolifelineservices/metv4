import type { MetadataRoute } from "next"
import { getIndexableCitySlugs, getIndexableStateSlugs, PRIORITY_MARKET_SLUGS } from "@/lib/city-data"
import { getCanonicalCityPath } from "@/lib/canonical-map"

const BASE = "https://metroconet.com"
// Actual substantial content and metadata release, not a rolling build timestamp.
const RELEASE_LAST_MODIFIED = "2026-12-03"
const priorityMarkets = new Set(PRIORITY_MARKET_SLUGS)

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: MetadataRoute.Sitemap = [
    { url: BASE, lastModified: RELEASE_LAST_MODIFIED, changeFrequency: "weekly", priority: 1.0 },
    { url: `${BASE}/plans-pricing`, lastModified: RELEASE_LAST_MODIFIED, changeFrequency: "weekly", priority: 0.95 },
    { url: `${BASE}/promotions`, lastModified: RELEASE_LAST_MODIFIED, changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE}/check-availability`, lastModified: RELEASE_LAST_MODIFIED, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE}/why-metronet`, lastModified: RELEASE_LAST_MODIFIED, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/metronet-state`, lastModified: RELEASE_LAST_MODIFIED, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/support`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${BASE}/contact-us`, changeFrequency: "monthly", priority: 0.4 },
    { url: `${BASE}/careers`, changeFrequency: "monthly", priority: 0.3 },
    { url: `${BASE}/privacy-policy`, changeFrequency: "yearly", priority: 0.2 },
    { url: `${BASE}/terms-and-conditions`, changeFrequency: "yearly", priority: 0.2 },
  ]

  const statePages: MetadataRoute.Sitemap = getIndexableStateSlugs().map((slug) => ({
    url: `${BASE}/metronet-state/${slug}`,
    lastModified: RELEASE_LAST_MODIFIED,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }))

  // Use the canonical URL family for each city (some are /metronet/, most are /city/)
  const slugsSeen = new Set<string>()
  const cityPages: MetadataRoute.Sitemap = getIndexableCitySlugs()
    .filter((slug) => {
      if (slugsSeen.has(slug)) return false
      slugsSeen.add(slug)
      return true
    })
    .map((slug) => ({
      url: `${BASE}${getCanonicalCityPath(slug)}`,
      lastModified: RELEASE_LAST_MODIFIED,
      changeFrequency: "monthly" as const,
      priority: priorityMarkets.has(slug) ? 0.9 : 0.8,
    }))

  return [...staticPages, ...statePages, ...cityPages]
}
