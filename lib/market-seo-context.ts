import context from "@/data/market-seo-context.json"
import { getStateForSlug } from "@/lib/city-data"
import { resolveCollisionSlug } from "@/lib/canonical-map"

const bySlug = new Map(context.records.map(m => [m.slug, m]))
export function getMarketSeoContext(slug: string) { return bySlug.get(slug) }

export function getGeographicMarketLinks(slug: string) {
  const market = bySlug.get(slug)
  return (market?.nearby ?? []).filter(n => n.path && getStateForSlug(resolveCollisionSlug(n.path.split("/").pop() || "")))
}

export function localMarketFaqs(slug: string) {
  const m = bySlug.get(slug)
  if (!m) return []
  const zips = m.primaryZips
  const shared = m.sharedZips
  const zipAnswer = zips.length
    ? `Historical broadband records include ZIP ${zips.join(", ")} as ${zips.length===1?"a postal area":"postal areas"} primarily associated with ${m.city}. ZIP areas can extend beyond municipal boundaries and do not establish current service at your address.`
    : shared.length
    ? `The historical observations for this guide are shared postal areas (${shared.join(", ")}), not direct evidence of coverage inside ${m.city}. Check the full installation address before choosing a plan.`
    : `The historical archive does not contain a matched ZIP observation for ${m.city}. That is not proof of service or lack of service; use the exact installation address to establish current options.`
  const result = [{question:`What does the historical fiber coverage data show for ${m.city}, ${m.state}?`,answer:zipAnswer}]
  if (m.otherReportedNetworks.length) result.push({question:`What other internet networks can I compare around ${m.city}?`,answer:`Historical postal-area reports name ${m.otherReportedNetworks.join(", ")} among other reporting entities. Compare the actual connection technology, upload speeds and regular monthly charges offered at your property. These names are historical reports, not a current availability result or ranking.`})
  return result
}
