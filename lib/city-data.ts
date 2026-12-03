// Real Metronet service-area geographic inventory used throughout the site.
// This list drives /city/[slug] and /metronet/[slug] routes.

import * as expansionInventory from "../data/expansion-candidates.json"
import directoryRelease from "../data/directory-release.json"
import guideRelease from "../data/market-guide-release.json"

export const EXPANSION_PREVIEW = process.env.NEXT_PUBLIC_METROCONET_EXPANSION_PREVIEW === "1"
const LEGACY_STATES = {
  Colorado: ["Colorado Springs"],
  Florida: [
    "Altamonte Springs", "Apopka", "Daytona Beach", "Flagler Beach", "Longwood",
    "Maitland", "Orlando", "Ormond Beach", "Palm Coast", "Port Orange",
    "South Daytona", "Tallahassee",
  ],
  Iowa: [
    "Altoona", "Ames", "Ankeny", "Bettendorf", "Clive", "Coralville", "Davenport",
    "Des Moines", "Gilbert", "Grimes", "Hampton", "Iowa City", "Iowa Falls",
    "Jewell", "Johnston", "Le Claire", "Mason City", "Nevada", "Norwalk",
    "Pleasant Hill", "Polk City", "Sheffield", "Sioux City", "Urbandale",
    "Waterloo", "West Des Moines",
  ],
  Illinois: [
    "Batavia", "Bloomington", "Bristol", "Carbon Cliff", "Colona", "Cortland",
    "DeKalb", "East Moline", "Elburn", "Elgin", "Geneva", "Genoa", "Hampton",
    "Le Roy", "Milan", "Moline", "Montgomery", "Naperville", "Normal",
    "North Aurora", "Oswego", "Plainfield", "Plano", "Rock Island", "Romeoville",
    "Sandwich", "St Charles", "Sugar Grove", "Sycamore", "Yorkville",
  ],
  Indiana: [
    "Bargersville", "Carmel", "Connersville", "Crawfordsville", "Fishers",
    "Franklin", "Granger", "Greencastle", "Greenwood", "Hanover", "Huntington",
    "Indianapolis", "La Fontaine", "Lafayette", "Lebanon", "Madison", "Marion",
    "New Castle", "New Whiteland", "Noblesville", "North Manchester",
    "North Vernon", "Osceola", "Pendleton", "Roanoke", "Seymour", "South Bend",
    "Thorntown", "Vincennes", "Wabash", "Warsaw", "West Lafayette", "Westfield",
    "Zionsville",
  ],
  Kentucky: ["Berea", "Lexington", "Midway", "Nicholasville", "Paint Lick", "Richmond", "Versailles", "Wilmore"],
  Michigan: [
    "Ann Arbor", "Climax", "Detroit", "Dimondale", "East Lansing", "Galesburg",
    "Grand Ledge", "Grand Rapids", "Haslett", "Holt", "Hudsonville",
    "Huntington Woods", "Jenison", "Kalamazoo", "Lansing", "Mattawan", "Okemos",
    "Portage", "Scotts", "Wyoming", "Ypsilanti",
  ],
  Minnesota: [
    "Adams", "Albertville", "Austin", "Belle Plaine", "Blooming Prairie",
    "Brownsdale", "Byron", "Cannon Falls", "Carver", "Chanhassen",
    "Clarks Grove", "Cleveland", "Cologne", "Delano", "Dexter", "Dundas",
    "Eagle Lake", "Elko New Market", "Ellendale", "Elysian", "Excelsior",
    "Eyota", "Faribault", "Geneva", "Glenville", "Hamburg", "Hayfield",
    "Hayward", "Henderson", "Hollandale", "Jordan", "Kasota", "Kenyon",
    "Kilkenny", "Lakeville", "Le Center", "Le Roy", "Le Sueur", "Lyle",
    "Madison Lake", "Mankato", "Mayer", "Nerstrand", "New Germany",
    "New Richland", "Northfield", "Norwood Young America", "Oakland",
    "Owatonna", "Prior Lake", "Rochester", "Rosemount", "Saint Paul",
    "Saint Peter", "Shakopee", "Stewartville", "Victoria", "Waconia",
    "Waseca", "Watertown", "Waterville", "Winsted", "Zumbro Falls",
  ],
  "North Carolina": [
    "Ayden", "Fayetteville", "Greenville", "Grimesland", "Havelock", "Hickory",
    "Hope Mills", "Jacksonville", "Linden", "Midway Park", "New Bern",
    "Parkton", "Raeford", "Rocky Mount", "Winterville",
  ],
  Nebraska: ["Bennington", "Elkhorn", "Omaha"],
  Ohio: [
    "Beavercreek", "Beavercreek Township", "Bellbrook", "Brookville", "Clayton",
    "Dayton", "Englewood", "Fairborn", "Findlay", "Medway", "New Carlisle",
    "Piqua", "Tipp City", "Toledo", "Troy", "Vandalia", "West Milton",
  ],
  Texas: ["Bryan"],
  Virginia: ["Norfolk"],
  Wisconsin: ["La Crosse", "Onalaska"],
} as const

// Candidate markets are included only in the isolated QA build. The production
// default remains the existing service-area inventory until explicit approval.
export const DIRECTORY_RELEASE = process.env.NEXT_PUBLIC_METROCONET_DIRECTORY_RELEASE === "1"
export const GUIDE_RELEASE = process.env.NEXT_PUBLIC_METROCONET_GUIDE_RELEASE === "1"
const guideReleaseSlugs = new Set(guideRelease.slugs)
const directoryReleaseSlugs = new Set(directoryRelease.slugs)
export function isGuideReleaseMarket(slug: string) { return guideReleaseSlugs.has(slug) }
function enabledExpansion(slug: string) { return (DIRECTORY_RELEASE && directoryReleaseSlugs.has(slug)) || (GUIDE_RELEASE && guideReleaseSlugs.has(slug)) }
export function isDirectoryReleaseMarket(slug: string) { return DIRECTORY_RELEASE && directoryReleaseSlugs.has(slug) }
const previewRecords = new Map(expansionInventory.records.map(record => [record.slug, record]))
const candidateSlugByIdentity = new Map(expansionInventory.records.map(record => [`${record.city}:${record.stateName}`, record.slug]))
const combinedStates: Record<string, string[]> = Object.fromEntries(
  Object.entries(LEGACY_STATES).map(([state, list]) => [state, [...list]])
)
if (EXPANSION_PREVIEW || DIRECTORY_RELEASE || GUIDE_RELEASE) {
  for (const record of expansionInventory.records) {
    if (!EXPANSION_PREVIEW && !enabledExpansion(record.slug)) continue
    const list = combinedStates[record.stateName] ?? (combinedStates[record.stateName] = [])
    if (!list.includes(record.city)) list.push(record.city)
  }
}
export const states = combinedStates
export const cities = Object.values(states).flat()
export function getExpansionEvidence(slug: string) {
  return EXPANSION_PREVIEW || enabledExpansion(slug) ? previewRecords.get(slug) : undefined
}
export function getIndexableStateSlugs(): string[] {
  return [...new Set([...Object.keys(LEGACY_STATES), ...(!EXPANSION_PREVIEW ? expansionInventory.records.filter(record => enabledExpansion(record.slug)).map(record => record.stateName) : [])])].map(stateToSlug)
}
export function getIndexableCitySlugs(): string[] {
  return [...Object.values(LEGACY_CITY_SLUGS), ...(!EXPANSION_PREVIEW ? expansionInventory.records.filter(record => enabledExpansion(record.slug)).map(record => record.slug) : [])]
}

// Top-performing historical markets identified from Search Console evidence
export const PRIORITY_MARKET_SLUGS = [
  "bloomington", "lexington", "ames", "davenport", "fayetteville", "lafayette",
  "hickory", "bryan", "indianapolis", "waterloo", "tallahassee", "lansing",
  "norfolk", "carmel", "des-moines", "west-lafayette", "jacksonville",
  "palm-coast", "normal", "ankeny", "dayton", "nicholasville",
  "colorado-springs", "mason-city", "sioux-city", "richmond", "greenwood",
  "bettendorf", "lakeville", "omaha", "fishers", "owatonna", "austin",
  "new-bern", "westfield", "troy", "urbandale", "raeford", "rochester",
  "naperville", "iowa-city", "grand-rapids", "moline", "climax", "geneva-il",
  "sugar-grove", "altoona", "coralville", "batavia", "seymour", "huntington",
  "waconia", "noblesville", "franklin", "berea", "elgin", "st-charles",
  "findlay", "greenville", "lebanon", "versailles", "faribault", "vincennes",
  "east-lansing", "apopka", "west-des-moines", "hope-mills", "plainfield",
  "daytona-beach", "la-crosse", "norwalk", "piqua", "winterville",
  "port-orange", "ann-arbor", "johnston", "oswego", "new-castle", "vandalia",
  "mankato", "waseca", "linden", "flagler-beach", "colona", "south-daytona",
  "north-aurora", "granger", "fairborn", "pleasant-hill", "madison",
]

// --- State abbreviations (must be defined before slug maps) ---

const STATE_ABBREVIATIONS: Record<string, string> = {
  Alabama: "AL", Alaska: "AK", Arizona: "AZ", Arkansas: "AR", California: "CA",
  Colorado: "CO", Connecticut: "CT", Delaware: "DE", Florida: "FL", Georgia: "GA",
  Hawaii: "HI", Idaho: "ID", Illinois: "IL", Indiana: "IN", Iowa: "IA",
  Kansas: "KS", Kentucky: "KY", Louisiana: "LA", Maine: "ME", Maryland: "MD",
  Massachusetts: "MA", Michigan: "MI", Minnesota: "MN", Mississippi: "MS",
  Missouri: "MO", Montana: "MT", Nebraska: "NE", Nevada: "NV",
  "New Hampshire": "NH", "New Jersey": "NJ", "New Mexico": "NM", "New York": "NY",
  "North Carolina": "NC", "North Dakota": "ND", Ohio: "OH", Oklahoma: "OK",
  Oregon: "OR", Pennsylvania: "PA", "Rhode Island": "RI", "South Carolina": "SC",
  "South Dakota": "SD", Tennessee: "TN", Texas: "TX", Utah: "UT", Vermont: "VT",
  Virginia: "VA", Washington: "WA", "West Virginia": "WV", Wisconsin: "WI",
  Wyoming: "WY", "District of Columbia": "DC",
}

export function getStateAbbreviation(state: string): string {
  return STATE_ABBREVIATIONS[state] || state
}

// --- Slug resolution with collision handling ---

const _SLUG_MAP = new Map<string, string>()
const _REVERSE_SLUG_MAP = new Map<string, { city: string; state: string }>()

// Immutable Met V4 baseline: do not rename these slugs when adding markets.
const LEGACY_CITY_SLUGS: Readonly<Record<string, string>> = Object.freeze({
  "Colorado Springs:Colorado": "colorado-springs",
  "Altamonte Springs:Florida": "altamonte-springs",
  "Apopka:Florida": "apopka",
  "Daytona Beach:Florida": "daytona-beach",
  "Flagler Beach:Florida": "flagler-beach",
  "Longwood:Florida": "longwood",
  "Maitland:Florida": "maitland",
  "Orlando:Florida": "orlando",
  "Ormond Beach:Florida": "ormond-beach",
  "Palm Coast:Florida": "palm-coast",
  "Port Orange:Florida": "port-orange",
  "South Daytona:Florida": "south-daytona",
  "Tallahassee:Florida": "tallahassee",
  "Altoona:Iowa": "altoona",
  "Ames:Iowa": "ames",
  "Ankeny:Iowa": "ankeny",
  "Bettendorf:Iowa": "bettendorf",
  "Clive:Iowa": "clive",
  "Coralville:Iowa": "coralville",
  "Davenport:Iowa": "davenport",
  "Des Moines:Iowa": "des-moines",
  "Gilbert:Iowa": "gilbert",
  "Grimes:Iowa": "grimes",
  "Hampton:Iowa": "hampton-ia",
  "Hampton:Illinois": "hampton-il",
  "Iowa City:Iowa": "iowa-city",
  "Iowa Falls:Iowa": "iowa-falls",
  "Jewell:Iowa": "jewell",
  "Johnston:Iowa": "johnston",
  "Le Claire:Iowa": "le-claire",
  "Mason City:Iowa": "mason-city",
  "Nevada:Iowa": "nevada",
  "Norwalk:Iowa": "norwalk",
  "Pleasant Hill:Iowa": "pleasant-hill",
  "Polk City:Iowa": "polk-city",
  "Sheffield:Iowa": "sheffield",
  "Sioux City:Iowa": "sioux-city",
  "Urbandale:Iowa": "urbandale",
  "Waterloo:Iowa": "waterloo",
  "West Des Moines:Iowa": "west-des-moines",
  "Batavia:Illinois": "batavia",
  "Bloomington:Illinois": "bloomington",
  "Bristol:Illinois": "bristol",
  "Carbon Cliff:Illinois": "carbon-cliff",
  "Colona:Illinois": "colona",
  "Cortland:Illinois": "cortland",
  "DeKalb:Illinois": "dekalb",
  "East Moline:Illinois": "east-moline",
  "Elburn:Illinois": "elburn",
  "Elgin:Illinois": "elgin",
  "Geneva:Illinois": "geneva-il",
  "Geneva:Minnesota": "geneva-mn",
  "Genoa:Illinois": "genoa",
  "Le Roy:Illinois": "le-roy-il",
  "Le Roy:Minnesota": "le-roy-mn",
  "Milan:Illinois": "milan",
  "Moline:Illinois": "moline",
  "Montgomery:Illinois": "montgomery",
  "Naperville:Illinois": "naperville",
  "Normal:Illinois": "normal",
  "North Aurora:Illinois": "north-aurora",
  "Oswego:Illinois": "oswego",
  "Plainfield:Illinois": "plainfield",
  "Plano:Illinois": "plano",
  "Rock Island:Illinois": "rock-island",
  "Romeoville:Illinois": "romeoville",
  "Sandwich:Illinois": "sandwich",
  "St Charles:Illinois": "st-charles",
  "Sugar Grove:Illinois": "sugar-grove",
  "Sycamore:Illinois": "sycamore",
  "Yorkville:Illinois": "yorkville",
  "Bargersville:Indiana": "bargersville",
  "Carmel:Indiana": "carmel",
  "Connersville:Indiana": "connersville",
  "Crawfordsville:Indiana": "crawfordsville",
  "Fishers:Indiana": "fishers",
  "Franklin:Indiana": "franklin",
  "Granger:Indiana": "granger",
  "Greencastle:Indiana": "greencastle",
  "Greenwood:Indiana": "greenwood",
  "Hanover:Indiana": "hanover",
  "Huntington:Indiana": "huntington",
  "Indianapolis:Indiana": "indianapolis",
  "La Fontaine:Indiana": "la-fontaine",
  "Lafayette:Indiana": "lafayette",
  "Lebanon:Indiana": "lebanon",
  "Madison:Indiana": "madison",
  "Marion:Indiana": "marion",
  "New Castle:Indiana": "new-castle",
  "New Whiteland:Indiana": "new-whiteland",
  "Noblesville:Indiana": "noblesville",
  "North Manchester:Indiana": "north-manchester",
  "North Vernon:Indiana": "north-vernon",
  "Osceola:Indiana": "osceola",
  "Pendleton:Indiana": "pendleton",
  "Roanoke:Indiana": "roanoke",
  "Seymour:Indiana": "seymour",
  "South Bend:Indiana": "south-bend",
  "Thorntown:Indiana": "thorntown",
  "Vincennes:Indiana": "vincennes",
  "Wabash:Indiana": "wabash",
  "Warsaw:Indiana": "warsaw",
  "West Lafayette:Indiana": "west-lafayette",
  "Westfield:Indiana": "westfield",
  "Zionsville:Indiana": "zionsville",
  "Berea:Kentucky": "berea",
  "Lexington:Kentucky": "lexington",
  "Midway:Kentucky": "midway",
  "Nicholasville:Kentucky": "nicholasville",
  "Paint Lick:Kentucky": "paint-lick",
  "Richmond:Kentucky": "richmond",
  "Versailles:Kentucky": "versailles",
  "Wilmore:Kentucky": "wilmore",
  "Ann Arbor:Michigan": "ann-arbor",
  "Climax:Michigan": "climax",
  "Detroit:Michigan": "detroit",
  "Dimondale:Michigan": "dimondale",
  "East Lansing:Michigan": "east-lansing",
  "Galesburg:Michigan": "galesburg",
  "Grand Ledge:Michigan": "grand-ledge",
  "Grand Rapids:Michigan": "grand-rapids",
  "Haslett:Michigan": "haslett",
  "Holt:Michigan": "holt",
  "Hudsonville:Michigan": "hudsonville",
  "Huntington Woods:Michigan": "huntington-woods",
  "Jenison:Michigan": "jenison",
  "Kalamazoo:Michigan": "kalamazoo",
  "Lansing:Michigan": "lansing",
  "Mattawan:Michigan": "mattawan",
  "Okemos:Michigan": "okemos",
  "Portage:Michigan": "portage",
  "Scotts:Michigan": "scotts",
  "Wyoming:Michigan": "wyoming",
  "Ypsilanti:Michigan": "ypsilanti",
  "Adams:Minnesota": "adams",
  "Albertville:Minnesota": "albertville",
  "Austin:Minnesota": "austin",
  "Belle Plaine:Minnesota": "belle-plaine",
  "Blooming Prairie:Minnesota": "blooming-prairie",
  "Brownsdale:Minnesota": "brownsdale",
  "Byron:Minnesota": "byron",
  "Cannon Falls:Minnesota": "cannon-falls",
  "Carver:Minnesota": "carver",
  "Chanhassen:Minnesota": "chanhassen",
  "Clarks Grove:Minnesota": "clarks-grove",
  "Cleveland:Minnesota": "cleveland",
  "Cologne:Minnesota": "cologne",
  "Delano:Minnesota": "delano",
  "Dexter:Minnesota": "dexter",
  "Dundas:Minnesota": "dundas",
  "Eagle Lake:Minnesota": "eagle-lake",
  "Elko New Market:Minnesota": "elko-new-market",
  "Ellendale:Minnesota": "ellendale",
  "Elysian:Minnesota": "elysian",
  "Excelsior:Minnesota": "excelsior",
  "Eyota:Minnesota": "eyota",
  "Faribault:Minnesota": "faribault",
  "Glenville:Minnesota": "glenville",
  "Hamburg:Minnesota": "hamburg",
  "Hayfield:Minnesota": "hayfield",
  "Hayward:Minnesota": "hayward",
  "Henderson:Minnesota": "henderson",
  "Hollandale:Minnesota": "hollandale",
  "Jordan:Minnesota": "jordan",
  "Kasota:Minnesota": "kasota",
  "Kenyon:Minnesota": "kenyon",
  "Kilkenny:Minnesota": "kilkenny",
  "Lakeville:Minnesota": "lakeville",
  "Le Center:Minnesota": "le-center",
  "Le Sueur:Minnesota": "le-sueur",
  "Lyle:Minnesota": "lyle",
  "Madison Lake:Minnesota": "madison-lake",
  "Mankato:Minnesota": "mankato",
  "Mayer:Minnesota": "mayer",
  "Nerstrand:Minnesota": "nerstrand",
  "New Germany:Minnesota": "new-germany",
  "New Richland:Minnesota": "new-richland",
  "Northfield:Minnesota": "northfield",
  "Norwood Young America:Minnesota": "norwood-young-america",
  "Oakland:Minnesota": "oakland",
  "Owatonna:Minnesota": "owatonna",
  "Prior Lake:Minnesota": "prior-lake",
  "Rochester:Minnesota": "rochester",
  "Rosemount:Minnesota": "rosemount",
  "Saint Paul:Minnesota": "saint-paul",
  "Saint Peter:Minnesota": "saint-peter",
  "Shakopee:Minnesota": "shakopee",
  "Stewartville:Minnesota": "stewartville",
  "Victoria:Minnesota": "victoria",
  "Waconia:Minnesota": "waconia",
  "Waseca:Minnesota": "waseca",
  "Watertown:Minnesota": "watertown",
  "Waterville:Minnesota": "waterville",
  "Winsted:Minnesota": "winsted",
  "Zumbro Falls:Minnesota": "zumbro-falls",
  "Ayden:North Carolina": "ayden",
  "Fayetteville:North Carolina": "fayetteville",
  "Greenville:North Carolina": "greenville",
  "Grimesland:North Carolina": "grimesland",
  "Havelock:North Carolina": "havelock",
  "Hickory:North Carolina": "hickory",
  "Hope Mills:North Carolina": "hope-mills",
  "Jacksonville:North Carolina": "jacksonville",
  "Linden:North Carolina": "linden",
  "Midway Park:North Carolina": "midway-park",
  "New Bern:North Carolina": "new-bern",
  "Parkton:North Carolina": "parkton",
  "Raeford:North Carolina": "raeford",
  "Rocky Mount:North Carolina": "rocky-mount",
  "Winterville:North Carolina": "winterville",
  "Bennington:Nebraska": "bennington",
  "Elkhorn:Nebraska": "elkhorn",
  "Omaha:Nebraska": "omaha",
  "Beavercreek:Ohio": "beavercreek",
  "Beavercreek Township:Ohio": "beavercreek-township",
  "Bellbrook:Ohio": "bellbrook",
  "Brookville:Ohio": "brookville",
  "Clayton:Ohio": "clayton",
  "Dayton:Ohio": "dayton",
  "Englewood:Ohio": "englewood",
  "Fairborn:Ohio": "fairborn",
  "Findlay:Ohio": "findlay",
  "Medway:Ohio": "medway",
  "New Carlisle:Ohio": "new-carlisle",
  "Piqua:Ohio": "piqua",
  "Tipp City:Ohio": "tipp-city",
  "Toledo:Ohio": "toledo",
  "Troy:Ohio": "troy",
  "Vandalia:Ohio": "vandalia",
  "West Milton:Ohio": "west-milton",
  "Bryan:Texas": "bryan",
  "Norfolk:Virginia": "norfolk",
  "La Crosse:Wisconsin": "la-crosse",
  "Onalaska:Wisconsin": "onalaska"
})

;(function buildSlugMaps() {
  for (const [state, cs] of Object.entries(states)) {
    for (const city of cs as readonly string[]) {
      const key = `${city}:${state}`
      const base = city.toLowerCase().replace(/\s+/g, "-")
      const slug = LEGACY_CITY_SLUGS[key] ?? candidateSlugByIdentity.get(key) ?? `${base}-${getStateAbbreviation(state).toLowerCase()}`
      if (_REVERSE_SLUG_MAP.has(slug)) throw new Error(`Duplicate market slug: ${slug}`)
      _SLUG_MAP.set(key, slug)
      _REVERSE_SLUG_MAP.set(slug, { city, state })
    }
  }
})()

/** Base slugs that map to multiple cities (for redirect handling) */
export const COLLISION_BASE_SLUGS = ["hampton", "geneva", "le-roy"]

export function cityToSlug(city: string, state?: string): string {
  if (state) {
    const key = `${city}:${state}`
    if (_SLUG_MAP.has(key)) return _SLUG_MAP.get(key)!
    return `${city.toLowerCase().replace(/\s+/g, "-")}-${getStateAbbreviation(state).toLowerCase()}`
  }
  for (const [key, slug] of _SLUG_MAP) {
    if (key.startsWith(`${city}:`)) return slug
  }
  return city.toLowerCase().replace(/\s+/g, "-")
}

export function slugToCity(slug: string): string {
  const entry = _REVERSE_SLUG_MAP.get(slug)
  if (entry) return entry.city
  return slug.split("-").map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(" ")
}

export function getAllCitySlugs(): string[] {
  return Array.from(_REVERSE_SLUG_MAP.keys())
}

export function getAllCitiesWithStates(): Array<{ city: string; state: string }> {
  return Array.from(_REVERSE_SLUG_MAP.values())
}

export function getStateForCity(cityName: string): string | undefined {
  for (const [state, stateCities] of Object.entries(states)) {
    if ((stateCities as readonly string[]).includes(cityName)) return state
  }
  return undefined
}

/** Get state for a specific slug (handles collision-disambiguated slugs) */
export function getStateForSlug(slug: string): string | undefined {
  const entry = _REVERSE_SLUG_MAP.get(slug)
  return entry?.state
}

export function getCitiesForState(state: string): string[] {
  return (states as Record<string, readonly string[]>)[state]?.slice() || []
}

export function stateToSlug(state: string): string {
  return state.toLowerCase().replace(/\s+/g, "-")
}

export function slugToState(slug: string): string {
  for (const state of Object.keys(states)) {
    if (stateToSlug(state) === slug) return state
  }
  return slug.split("-").map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(" ")
}

export function getAllStateSlugs(): string[] {
  return Object.keys(states).map(stateToSlug)
}

export function getStateContent(stateName: string) {
  const cityList = getCitiesForState(stateName)
  return {
    description: `Metronet offers 100% fiber internet service in ${cityList.length} ${
      cityList.length === 1 ? "market" : "markets"
    } across ${stateName}. Every plan runs on the same fiber-optic network with symmetrical upload and download speeds, no data caps, and no long-term contracts.`,
    majorMarkets: cityList
      .filter((c) => PRIORITY_MARKET_SLUGS.includes(cityToSlug(c, stateName)))
      .slice(0, 6)
      .concat(cityList.slice(0, 6))
      .filter((v, i, a) => a.indexOf(v) === i)
      .slice(0, 6),
    totalMarkets: cityList.length,
  }
}
