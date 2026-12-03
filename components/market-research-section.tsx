import Link from "next/link"
import archive from "@/data/market-research-preview.json"
import { EXPANSION_PREVIEW } from "@/lib/city-data"

// QA only. Never render unreviewed external articles or directory claims.
const bySlug = new Map(archive.records.map(record => [record.slug, record]))
const percent = (n: number) => n.toFixed(1) + "%"
const number = (n: number) => n.toLocaleString("en-US")

export function MarketResearchSection({ slug }: { slug: string }) {
  if (!EXPANSION_PREVIEW) return null
  const market = bySlug.get(slug)
  if (!market) return null
  const rows = [...market.zipEvidence].sort((a,b) => b.locations-a.locations)
  const primary = rows.filter(z => z.primaryAssociation)
  const high = [...rows].sort((a,b) => b.coveragePercent-a.coveragePercent)[0]
  const low = [...rows].sort((a,b) => a.coveragePercent-b.coveragePercent)[0]
  const rivals = [...new Set(rows.map(z=>z.cableProvider).filter(Boolean))]
  const nearby = market.nearbyCensusPlaces.filter(p=>p.name !== market.city)
  return (
    <section data-testid="city-research-section" className="py-14 border-t border-white/5">
      <div className="container space-y-8">
        <div className="max-w-3xl prose-mc">
          <p className="text-xs uppercase tracking-widest text-mc-green">Local network research · historical data</p>
          <h2>Fiber coverage and internet options in {market.city}, {market.state}</h2>
          {rows.length ? <>
            <p>The historical broadband archive contains {rows.length} associated ZIP {rows.length===1?"area":"areas"} for {market.city}. {primary.length ? `${primary.length} ${primary.length===1?"has":"have"} a primary postal association with this community.` : "All observations are shared postal areas, not direct evidence of service inside the community."} The figures below describe reported broadband-serviceable locations in entire ZIP areas, not current household availability inside city limits.</p>
            {high && low && <p>{high.zip} recorded {percent(high.coveragePercent)} Metronet-related coverage ({number(high.locations)} reported locations){high.zip!==low.zip ? `, compared with ${percent(low.coveragePercent)} in ${low.zip}` : ""}. {high.zip!==low.zip ? "That difference illustrates why a street address is more useful than a citywide coverage estimate." : "One ZIP-area observation is insufficient to establish coverage throughout the municipality."}</p>}
          </> : <p>No matching ZIP observation was recovered for this market. That is a gap in this historical archive, not proof that service is unavailable. Use an address-level check before making an installation decision.</p>}
          {market.census?.matched && <p>The archived 2025 Census place geography identifies {market.census.name}, with {number(market.census.landSquareMiles)} square miles of land. Postal and municipal boundaries differ, so ZIP totals should not be added together to estimate homes within the city.</p>}
        </div>
        {rows.length>0 && <div className="glass-card rounded-2xl p-4 sm:p-7">
          <h3 className="text-xl font-display font-bold text-white mb-4">Historical ZIP-area coverage comparison</h3>
          <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="Scrollable ZIP coverage comparison">
            <table className="w-full text-sm text-left text-white/80 min-w-[690px]">
              <caption className="text-left text-white/60 pb-3">Archived FCC-derived observations; not live address eligibility. Percentages use the reported ZIP location base.</caption>
              <thead className="text-white border-b border-white/10"><tr>{["ZIP area","Association","Metronet-related","Reported locations","Leading fiber reporter","Leading cable reporter"].map(x=><th scope="col" key={x} className="px-3 py-3">{x}</th>)}</tr></thead>
              <tbody>{rows.map(z=><tr key={z.zip} className="border-b border-white/5"><th scope="row" className="px-3 py-3 text-white font-semibold">{z.zip}</th><td className="px-3 py-3">{z.primaryAssociation?"Primary":"Shared"}</td><td className="px-3 py-3">{percent(z.coveragePercent)}</td><td className="px-3 py-3">{number(z.locations)}</td><td className="px-3 py-3">{z.fiberProvider || "Not recorded"}</td><td className="px-3 py-3">{z.cableProvider || "Not recorded"}</td></tr>)}</tbody>
            </table>
          </div>
          <p className="mt-4 text-sm text-white/60">Provider names reflect historical reporting entities and may differ from current retail brands. No provider or plan is guaranteed at an individual address.</p>
        </div>}
        <div className="max-w-3xl prose-mc">
          {rivals.length>0 && <><h3>Comparing fiber and cable options in {market.city}</h3><p>The archived ZIP comparisons identify {rivals.join(", ")} among the leading cable reporters in associated postal areas. For a fair comparison, check the actual download and upload speeds, equipment charges, promotional expiration, installation terms and regular monthly price at the same service address. Historical coverage rankings do not rank network quality.</p></>}
          {nearby.length>0 && <><h3>Nearby communities to check separately</h3><p>{nearby.map(p=>p.name).join(", ")} appear in the archived nearby Census-place list. Each community has its own address eligibility; a result in one location should not be transferred to another.</p></>}
          <p>To move from historical coverage research to an actual service decision, <Link href="/check-availability">check your installation address</Link>. For the current plan catalog, return to the plans above.</p>
          <p className="text-sm">Sources: recovered historical FCC-derived ZIP research and 2025 Census place geography. This internal preview has not passed editorial or current retail eligibility review.</p>
        </div>
      </div>
    </section>
  )
}
