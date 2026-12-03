import Link from "next/link"
import archive from "@/data/market-research-preview.json"
import editorial from "@/data/market-editorial-content.json"
import highlights from "@/data/local-market-highlights.json"
import { EXPANSION_PREVIEW, getStateForSlug } from "@/lib/city-data"
import { resolveCollisionSlug } from "@/lib/canonical-map"

const bySlug = new Map(archive.records.map(record => [record.slug, record]))
const editorialBySlug = new Map(editorial.records.map(record => [record.slug, record]))
const notesBySlug = new Map(highlights.records.map(record => [record.slug, record]))
const percent = (n: number) => n.toFixed(1) + "%"
const number = (n: number) => n.toLocaleString("en-US")

export function MarketResearchSection({ slug }: { slug: string }) {
  const market = bySlug.get(slug)
  const profile = editorialBySlug.get(slug)
  if (!market || !profile || !getStateForSlug(slug)) return null
  const localNote = notesBySlug.get(slug)
  const rows = [...market.zipEvidence].sort((a,b) => b.locations-a.locations)
  const primary = rows.filter(z => z.primaryAssociation)
  const ranked = [...(primary.length ? primary : rows)].sort((a,b) => b.coveragePercent-a.coveragePercent)
  const high = ranked[0]
  const low = ranked[ranked.length-1]
  const cable = [...new Set(rows.map(z=>z.cableProvider).filter(Boolean))]
  const fiber = [...new Set(rows.map(z=>z.fiberProvider).filter(p=>p && !/metronet/i.test(p)))]
  const nearby = profile.nearby.filter(p=>p.name!==market.city)
  const linkedNearby = nearby.filter(p=>p.path && getStateForSlug(resolveCollisionSlug(p.path.split("/").pop() || "")))
  // Keep the existing pages useful even where the archive has no ZIP observation.
  // External research notes are intentionally only visible in the noindex preview.
  return (
    <section data-testid="city-research-section" className="py-14 border-t border-white/5">
      <div className="container space-y-8">
        <div className="max-w-3xl prose-mc">
          <p className="text-xs uppercase tracking-widest text-mc-green">Local internet guide</p>
          <h2>Fiber coverage and internet options in {market.city}, {market.state}</h2>
          {high && low ? <>
            <p>Shopping for internet in {market.city}? Start with the service address rather than a citywide estimate. Historical FCC-derived data identifies {rows.length} associated ZIP {rows.length===1?"area":"areas"}{primary.length ? `, including ${primary.length} primarily associated with this community` : ", all shared with other communities"}. In ZIP {high.zip}, Metronet-related coverage was reported at {percent(high.coveragePercent)} across the ZIP-area location base ({number(high.locations)} reported serviceable locations){high.zip!==low.zip ? `, versus ${percent(low.coveragePercent)} in ${low.zip}` : ""}. These are historical postal-area observations, not current residential availability.</p>
            {high.zip!==low.zip && <p>The difference between {high.zip} and {low.zip} is a useful reminder that availability can change between neighborhoods. Compare the plans actually offered at your property before canceling existing service.</p>}
          </> : <p>If you are moving to {market.city} or switching providers, check your exact service address first. We do not have a matching historical ZIP coverage observation for this community, so a nearby city's network listing is not enough to establish availability here.</p>}
        </div>
        {(localNote || profile.directoryURL) && <div className="max-w-3xl prose-mc" data-testid="local-network-highlights"><h3>Local network information for {market.city}</h3>{localNote && <p>{localNote.text} <a href={localNote.url} target="_blank" rel="noopener noreferrer">Source</a>.</p>}{profile.directoryURL && <p>T-Mobile Fiber includes this market in its <a href={profile.directoryURL} target="_blank" rel="noopener noreferrer">provider directory</a>. Individual address availability and plan eligibility still need confirmation.</p>}</div>}
        {(cable.length>0 || fiber.length>0) && <div className="glass-card rounded-2xl p-6 sm:p-8 max-w-4xl">
          <h3 className="text-xl font-display font-bold text-white mb-4">Compare internet providers around {market.city}</h3>
          <div className="grid sm:grid-cols-2 gap-5 text-sm text-white/70 leading-relaxed">
            {fiber.length>0 && <div><p className="text-white font-semibold mb-2">Other reported fiber networks</p><p>{fiber.join(", ")} appeared as leading fiber reporting entities in the associated ZIP areas. Compare the actual fiber plan offered at your address, including upload speed and regular monthly price.</p></div>}
            {cable.length>0 && <div><p className="text-white font-semibold mb-2">Reported cable networks</p><p>{cable.join(", ")} appeared among leading cable reporters. When comparing cable and fiber, look beyond advertised download speeds to upload capacity, data allowances, equipment and installation costs.</p></div>}
          </div>
          <p className="mt-5 text-xs text-white/50">Historical network reports are not live offers or rankings of service quality. Reporting names may differ from retail brands.</p>
        </div>}
        {rows.length>0 && <div className="glass-card rounded-2xl p-4 sm:p-7">
          <h3 className="text-xl font-display font-bold text-white mb-4">Historical ZIP-area coverage comparison</h3>
          <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="Scrollable ZIP coverage comparison">
            <table className="w-full text-sm text-left text-white/80 min-w-[690px]">
              <caption className="text-left text-white/60 pb-3">Historical FCC-derived observations, not a live availability result. ZIP boundaries may extend beyond the city.</caption>
              <thead className="text-white border-b border-white/10"><tr>{["ZIP area","Association","Metronet-related","Reported locations","Leading fiber reporter","Leading cable reporter"].map(x=><th scope="col" key={x} className="px-3 py-3">{x}</th>)}</tr></thead>
              <tbody>{rows.map(z=><tr key={z.zip} className="border-b border-white/5"><th scope="row" className="px-3 py-3 text-white font-semibold">{z.zip}</th><td className="px-3 py-3">{z.primaryAssociation?"Primary":"Shared"}</td><td className="px-3 py-3">{percent(z.coveragePercent)}</td><td className="px-3 py-3">{number(z.locations)}</td><td className="px-3 py-3">{z.fiberProvider || "Not recorded"}</td><td className="px-3 py-3">{z.cableProvider || "Not recorded"}</td></tr>)}</tbody>
            </table>
          </div>
          <p className="mt-4 text-sm text-white/60">These figures describe entire postal areas, not city limits, and should not be added to estimate households in a municipality.</p>
        </div>}
        <div className="max-w-3xl prose-mc">
          {nearby.length>0 && <><h3>Moving near {market.city}?</h3><p>{nearby.map(p=>p.name).join(", ")} are nearby communities in the archived Census-place geography. Check the new address separately if you are relocating between them; an existing internet subscription does not establish serviceability at the new property.</p>{linkedNearby.length>0 && <div className="flex flex-wrap gap-3">{linkedNearby.map(p=><Link key={p.path} href={p.path!} className="rounded-full border border-white/15 px-4 py-2 text-sm hover:border-mc-green">{p.name} internet plans</Link>)}</div>}</>}
          <h3>Check your address before you switch</h3>
          <p>Compare the plan catalog above, then <Link href="/check-availability">check availability</Link> for your installation address. Review the regular monthly price and installation details before replacing your existing connection.</p>
          <div className="not-prose flex flex-wrap gap-3 mt-5" data-testid="local-research-commercial-links"><a href="#plans" className="btn-shine inline-flex items-center justify-center rounded-full bg-mc-purple text-white font-display font-bold px-6 py-3 hover:bg-mc-green hover:text-black">Compare Metronet Plans</a><Link href="/promotions" className="inline-flex items-center justify-center rounded-full border border-white/20 text-white font-display font-semibold px-6 py-3 hover:bg-white/10">View Current Offer</Link></div>
          <p className="text-sm">Historical coverage source: recovered FCC-derived ZIP research and Census place geography. See the <a href="https://broadbandmap.fcc.gov/home" target="_blank" rel="noopener noreferrer">FCC National Broadband Map</a> for address-level reported networks.</p>
        </div>
        {EXPANSION_PREVIEW && <div className="glass-card rounded-2xl p-6 sm:p-8" data-testid="market-editorial-draft">
          <h3 className="text-xl font-display font-bold text-white mb-3">Local research &amp; expansion notes</h3>
          <p className="text-white/60 text-sm mb-4">Editorial preview — these saved research claims have not been independently reverified or approved for publication. The notes preserve source attribution and limits; they are not retail eligibility confirmations.</p>
          {profile.directoryURL && <p className="text-sm mb-4"><a className="underline text-mc-green" href={profile.directoryURL} target="_blank" rel="noopener noreferrer">Official provider market listing</a> (address qualification required).</p>}
          {profile.localNotes.length>0 ? <div className="space-y-4">{profile.localNotes.map((note,i)=><article key={i} className="border-t border-white/10 pt-4 text-sm"><p className="text-white/85">{note.text}</p><p className="text-white/60 mt-2">{note.limitation}</p><a className="text-mc-green underline mt-2 inline-block" href={note.url} target="_blank" rel="noopener noreferrer">Research source</a><span className="ml-3 text-white/40">{note.retrieval}</span></article>)}</div> : <p className="text-white/60 text-sm">No additional local source note in the saved ledger; use the directory and historical coverage context above.</p>}
        </div>}
      </div>
    </section>
  )
}
