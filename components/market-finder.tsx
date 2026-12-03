"use client"

import { useState } from "react"
import Link from "next/link"

type Market = { name: string; state: string; path: string }
const normalize = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g," ").trim()

export function MarketFinder({ markets }: { markets: Market[] }) {
  const [query,setQuery] = useState("")
  const value=normalize(query)
  const matches=value ? markets.filter(m=>normalize(m.name+" "+m.state).includes(value)).sort((a,b)=>a.name.localeCompare(b.name)||a.state.localeCompare(b.state)) : []
  return (
    <div className="glass-card rounded-2xl p-4 sm:p-6 mb-8" data-testid="market-finder">
      <label className="block text-white font-display font-semibold mb-2" htmlFor="market-finder-query">Find your city</label>
      <input id="market-finder-query" data-testid="market-finder-query" type="search" value={query} onChange={e=>setQuery(e.target.value)}
        placeholder="Search city or state abbreviation" autoComplete="off" className="w-full max-w-md rounded-full bg-white/[0.06] border border-white/15 text-white text-sm px-5 py-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-mc-purple" />
      {value && <div className="mt-3" aria-live="polite">
        <p className="text-sm text-white/65">{matches.length ? `${matches.length} matching market ${matches.length===1?"guide":"guides"}${matches.length>8?" — showing first 8":""}` : "No matching market guide. You can still review plans or start an address inquiry."}</p>
        <div className="flex flex-wrap gap-2 mt-3">{matches.slice(0,8).map(m=><Link key={m.path} data-testid="market-finder-result" href={m.path} className="px-4 py-2 rounded-full border border-white/15 text-sm text-white hover:border-mc-purple">{m.name}, {m.state}</Link>)}</div>
        {!matches.length && <Link href="/check-availability" className="inline-block text-mc-green underline text-sm">Start an availability inquiry</Link>}
      </div>}
    </div>
  )
}
