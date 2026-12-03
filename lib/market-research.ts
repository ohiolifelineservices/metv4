// Historical ZIP-area observations, not citywide coverage or current address eligibility.
// Source: GoMetroFiber archive / FCC ZIP research; comparison snapshot December 2025.
// Selected first editorial wave. Never represent these figures as present-day coverage.
export type MarketResearch = { zip: string; coverage: number; locations: number; fiber: string; cable: string }
const entries: Record<string, string> = {
  "lexington": "40514,99.123,5202,Metronet Holdings,Spectrum;40503,98.159,9809,Metronet Holdings,Spectrum;40505,97.410,9666,Metronet Holdings,Spectrum",
  "lafayette": "47904,86.793,5435,Metronet Holdings,Xfinity;47901,81.871,569,Metronet Holdings,Xfinity;47905,56.671,8776,Metronet Holdings,Xfinity",
  "ames": "50013,82.353,70,Metronet Holdings,Mediacom Xtream;50010,77.275,7981,Metronet Holdings,Mediacom Xtream;50014,73.759,4666,Metronet Holdings,Mediacom Xtream",
  "bloomington": "61701,88.138,10744,Metronet Holdings,Xfinity;61704,84.935,9861,Metronet Holdings,Xfinity;61705,50.662,2717,Metronet Holdings,Xfinity",
  "davenport": "52803,98.059,7478,Metronet Holdings,Mediacom Xtream;52802,92.077,3998,Metronet Holdings,Mediacom Xtream;52807,91.423,4029,Metronet Holdings,Mediacom Xtream",
  "norfolk": "23509,97.637,4999,Metronet Holdings,Cox Communications;23508,96.307,4146,Metronet Holdings,Cox Communications;23518,91.597,9015,Metronet Holdings,Cox Communications",
  "waterloo": "50707,92.228,3097,Metronet Holdings,Mediacom Xtream;50702,89.083,6471,Metronet Holdings,Mediacom Xtream;50701,83.184,9844,Metronet Holdings,Mediacom Xtream",
  "palm-coast": "32137,65.692,15391,Metronet Holdings,Spectrum;32164,59.922,13380,Metronet Holdings,Spectrum",
  "sioux-city": "51104,95.581,6402,Metronet Holdings,Sparklight;51106,91.895,9263,Metronet Holdings,Sparklight;51103,82.112,4962,Metronet Holdings,Sparklight",
  "indianapolis": "46268,74.689,5465,Metronet Holdings,Xfinity;46235,62.207,5445,Metronet Holdings,Xfinity;46260,59.348,5660,Metronet Holdings,Xfinity",
  "tyler-tx": "75702,65.980,5892,Metronet Holdings,Optimum;75701,48.766,6381,AT&T,Optimum;75704,39.052,1639,Metronet Holdings,Optimum",
  "laredo-tx": "78040,39.913,3838,Foremost Telecommunications,Spectrum;78043,39.356,5084,Foremost Telecommunications,Spectrum;78041,37.027,4414,Foremost Telecommunications,Spectrum",
  "huber-heights-oh": "45424,85.017,16154,Metronet Holdings,Spectrum",
  "kokomo-in": "46965,49.254,33,Metronet Holdings,Xfinity;46901,45.751,7942,Metronet Holdings,Xfinity;46902,34.548,5165,Metronet Holdings,Xfinity",
  "broken-arrow-ok": "74011,42.842,5506,Metronet Holdings,Cox Communications;74014,24.550,4325,Metronet Holdings,Cox Communications;74012,20.269,4668,Valor Telecommunications of Texas LP,Cox Communications",
  "lake-charles-la": "70605,56.198,7426,AT&T,Optimum;70601,23.633,3431,AT&T,Optimum;70607,6.893,738,AT&T,Optimum",
  "st-joseph-mo": "64501,91.665,3882,Metronet Holdings,Optimum;64507,70.431,4016,United Fiber,Optimum;64505,54.581,3342,United Fiber,Optimum",
  "wichita-falls-tx": "76306,54.914,3369,Metronet Holdings,Spectrum;76310,47.475,3949,Metronet Holdings,Spectrum;76311,40.969,186,Syntrio,Spectrum",
  "copperas-cove-tx": "76522,72.630,11050,Metronet Holdings,Spectrum",
  "las-cruces-nm": "88001,58.655,5913,Metronet Holdings,Xfinity;88005,23.707,2754,Metronet Holdings,Xfinity;88011,11.891,1556,Metronet Holdings,Xfinity",
}
export function getMarketResearch(slug: string): MarketResearch[] {
  if (!Object.prototype.hasOwnProperty.call(entries, slug)) return []
  return entries[slug].split(";").map(row => {
    const [zip, coverage, locations, fiber, cable] = row.split(",")
    return { zip, coverage: Number(coverage), locations: Number(locations), fiber, cable }
  })
}
