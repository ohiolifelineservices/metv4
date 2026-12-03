// Historical FCC/ZCTA observations from the reconciled GoMetroFiber archive.
// 2025 reporting and Census geography; no current serviceability guarantee.
export type MarketResearch = { zipEvidence: { zip: string; coverage: number; locations: number; primaryAssociation: boolean }[]; landSquareMiles: number; nearbyPlaces: string[]; historicalCableProviders: string[] }
const entries: Record<string, MarketResearch> = {
  "palm-coast": {
    "zipEvidence": [
      {
        "zip": "32137",
        "coverage": 65.692,
        "locations": 15391,
        "primaryAssociation": true
      },
      {
        "zip": "32164",
        "coverage": 59.922,
        "locations": 13380,
        "primaryAssociation": true
      }
    ],
    "landSquareMiles": 96.34,
    "nearbyPlaces": [
      "Beverly Beach",
      "Espanola",
      "Bunnell"
    ],
    "historicalCableProviders": [
      "Spectrum"
    ]
  },
  "ames": {
    "zipEvidence": [
      {
        "zip": "50013",
        "coverage": 82.353,
        "locations": 70,
        "primaryAssociation": true
      },
      {
        "zip": "50010",
        "coverage": 77.275,
        "locations": 7981,
        "primaryAssociation": true
      },
      {
        "zip": "50014",
        "coverage": 73.759,
        "locations": 4666,
        "primaryAssociation": true
      },
      {
        "zip": "50012",
        "coverage": 62.791,
        "locations": 81,
        "primaryAssociation": true
      }
    ],
    "landSquareMiles": 28.2,
    "nearbyPlaces": [
      "Kelley",
      "Gilbert",
      "Nevada"
    ],
    "historicalCableProviders": [
      "Mediacom Xtream"
    ]
  },
  "davenport": {
    "zipEvidence": [
      {
        "zip": "52803",
        "coverage": 98.059,
        "locations": 7478,
        "primaryAssociation": true
      },
      {
        "zip": "52802",
        "coverage": 92.077,
        "locations": 3998,
        "primaryAssociation": true
      },
      {
        "zip": "52807",
        "coverage": 91.423,
        "locations": 4029,
        "primaryAssociation": true
      },
      {
        "zip": "52804",
        "coverage": 89.052,
        "locations": 8793,
        "primaryAssociation": true
      },
      {
        "zip": "52806",
        "coverage": 88.7,
        "locations": 9341,
        "primaryAssociation": true
      },
      {
        "zip": "52801",
        "coverage": 85.965,
        "locations": 392,
        "primaryAssociation": true
      }
    ],
    "landSquareMiles": 64.21,
    "nearbyPlaces": [
      "Buffalo",
      "Eldridge",
      "Bettendorf"
    ],
    "historicalCableProviders": [
      "Mediacom Xtream"
    ]
  },
  "sioux-city": {
    "zipEvidence": [
      {
        "zip": "51104",
        "coverage": 95.581,
        "locations": 6402,
        "primaryAssociation": true
      },
      {
        "zip": "51106",
        "coverage": 91.895,
        "locations": 9263,
        "primaryAssociation": true
      },
      {
        "zip": "51103",
        "coverage": 82.112,
        "locations": 4962,
        "primaryAssociation": true
      },
      {
        "zip": "51105",
        "coverage": 75.403,
        "locations": 2529,
        "primaryAssociation": true
      },
      {
        "zip": "51109",
        "coverage": 71.127,
        "locations": 776,
        "primaryAssociation": true
      },
      {
        "zip": "51108",
        "coverage": 53.183,
        "locations": 1320,
        "primaryAssociation": true
      },
      {
        "zip": "51101",
        "coverage": 32.258,
        "locations": 130,
        "primaryAssociation": true
      },
      {
        "zip": "51111",
        "coverage": 11.232,
        "locations": 31,
        "primaryAssociation": true
      }
    ],
    "landSquareMiles": 59.39,
    "nearbyPlaces": [
      "Sergeant Bluff",
      "Bronson",
      "Lawton"
    ],
    "historicalCableProviders": [
      "Sparklight"
    ]
  },
  "waterloo": {
    "zipEvidence": [
      {
        "zip": "50707",
        "coverage": 92.228,
        "locations": 3097,
        "primaryAssociation": false
      },
      {
        "zip": "50702",
        "coverage": 89.083,
        "locations": 6471,
        "primaryAssociation": true
      },
      {
        "zip": "50701",
        "coverage": 83.184,
        "locations": 9844,
        "primaryAssociation": true
      },
      {
        "zip": "50703",
        "coverage": 81.599,
        "locations": 6900,
        "primaryAssociation": true
      }
    ],
    "landSquareMiles": 61.6,
    "nearbyPlaces": [
      "Evansdale",
      "Elk Run Heights",
      "Raymond"
    ],
    "historicalCableProviders": [
      "Mediacom Xtream"
    ]
  },
  "bloomington": {
    "zipEvidence": [
      {
        "zip": "61701",
        "coverage": 88.138,
        "locations": 10744,
        "primaryAssociation": true
      },
      {
        "zip": "61704",
        "coverage": 84.935,
        "locations": 9861,
        "primaryAssociation": true
      },
      {
        "zip": "61705",
        "coverage": 50.662,
        "locations": 2717,
        "primaryAssociation": true
      }
    ],
    "landSquareMiles": 27.11,
    "nearbyPlaces": [
      "Normal",
      "Twin Grove",
      "Shirley"
    ],
    "historicalCableProviders": [
      "Xfinity"
    ]
  },
  "indianapolis": {
    "zipEvidence": [
      {
        "zip": "46268",
        "coverage": 74.689,
        "locations": 5465,
        "primaryAssociation": true
      },
      {
        "zip": "46235",
        "coverage": 62.207,
        "locations": 5445,
        "primaryAssociation": true
      },
      {
        "zip": "46260",
        "coverage": 59.348,
        "locations": 5660,
        "primaryAssociation": true
      },
      {
        "zip": "46250",
        "coverage": 59.255,
        "locations": 3166,
        "primaryAssociation": true
      },
      {
        "zip": "46240",
        "coverage": 57.422,
        "locations": 3551,
        "primaryAssociation": true
      },
      {
        "zip": "46217",
        "coverage": 48.258,
        "locations": 5692,
        "primaryAssociation": true
      },
      {
        "zip": "46256",
        "coverage": 47.787,
        "locations": 3757,
        "primaryAssociation": true
      },
      {
        "zip": "46226",
        "coverage": 25.866,
        "locations": 3885,
        "primaryAssociation": true
      },
      {
        "zip": "46259",
        "coverage": 22.412,
        "locations": 1247,
        "primaryAssociation": true
      },
      {
        "zip": "46220",
        "coverage": 18.927,
        "locations": 2650,
        "primaryAssociation": true
      },
      {
        "zip": "46228",
        "coverage": 17.383,
        "locations": 995,
        "primaryAssociation": true
      },
      {
        "zip": "46237",
        "coverage": 8.638,
        "locations": 1304,
        "primaryAssociation": true
      },
      {
        "zip": "46278",
        "coverage": 5.812,
        "locations": 199,
        "primaryAssociation": true
      },
      {
        "zip": "46239",
        "coverage": 4.893,
        "locations": 618,
        "primaryAssociation": true
      },
      {
        "zip": "46227",
        "coverage": 4.312,
        "locations": 649,
        "primaryAssociation": true
      },
      {
        "zip": "46254",
        "coverage": 0.188,
        "locations": 20,
        "primaryAssociation": true
      },
      {
        "zip": "46208",
        "coverage": 0.011,
        "locations": 1,
        "primaryAssociation": true
      }
    ],
    "landSquareMiles": 361.01,
    "nearbyPlaces": [
      "Spring Hill",
      "Wynnedale",
      "Rocky Ripple"
    ],
    "historicalCableProviders": [
      "Spectrum",
      "Xfinity"
    ]
  },
  "kokomo-in": {
    "zipEvidence": [
      {
        "zip": "46965",
        "coverage": 49.254,
        "locations": 33,
        "primaryAssociation": true
      },
      {
        "zip": "46901",
        "coverage": 45.751,
        "locations": 7942,
        "primaryAssociation": true
      },
      {
        "zip": "46902",
        "coverage": 34.548,
        "locations": 5165,
        "primaryAssociation": true
      }
    ],
    "landSquareMiles": 37.5,
    "nearbyPlaces": [
      "Center",
      "West Middleton",
      "Cassville"
    ],
    "historicalCableProviders": [
      "Xfinity"
    ]
  },
  "lafayette": {
    "zipEvidence": [
      {
        "zip": "47904",
        "coverage": 86.793,
        "locations": 5435,
        "primaryAssociation": true
      },
      {
        "zip": "47901",
        "coverage": 81.871,
        "locations": 569,
        "primaryAssociation": true
      },
      {
        "zip": "47905",
        "coverage": 56.671,
        "locations": 8776,
        "primaryAssociation": true
      }
    ],
    "landSquareMiles": 30.37,
    "nearbyPlaces": [
      "West Lafayette",
      "Dayton",
      "Shadeland"
    ],
    "historicalCableProviders": [
      "Xfinity"
    ]
  },
  "lexington": {
    "zipEvidence": [
      {
        "zip": "40514",
        "coverage": 99.123,
        "locations": 5202,
        "primaryAssociation": true
      },
      {
        "zip": "40503",
        "coverage": 98.159,
        "locations": 9809,
        "primaryAssociation": true
      },
      {
        "zip": "40505",
        "coverage": 97.41,
        "locations": 9666,
        "primaryAssociation": true
      },
      {
        "zip": "40513",
        "coverage": 94.235,
        "locations": 3743,
        "primaryAssociation": true
      },
      {
        "zip": "40504",
        "coverage": 91.949,
        "locations": 6624,
        "primaryAssociation": true
      },
      {
        "zip": "40502",
        "coverage": 91.527,
        "locations": 8328,
        "primaryAssociation": true
      },
      {
        "zip": "40507",
        "coverage": 90.226,
        "locations": 720,
        "primaryAssociation": true
      },
      {
        "zip": "40517",
        "coverage": 90.18,
        "locations": 8127,
        "primaryAssociation": true
      },
      {
        "zip": "40515",
        "coverage": 88.705,
        "locations": 11670,
        "primaryAssociation": true
      },
      {
        "zip": "40509",
        "coverage": 86.807,
        "locations": 13127,
        "primaryAssociation": true
      },
      {
        "zip": "40536",
        "coverage": 83.333,
        "locations": 5,
        "primaryAssociation": true
      },
      {
        "zip": "40511",
        "coverage": 79.798,
        "locations": 10519,
        "primaryAssociation": true
      },
      {
        "zip": "40508",
        "coverage": 76.678,
        "locations": 4468,
        "primaryAssociation": true
      },
      {
        "zip": "40510",
        "coverage": 70.995,
        "locations": 749,
        "primaryAssociation": true
      },
      {
        "zip": "40516",
        "coverage": 27.327,
        "locations": 273,
        "primaryAssociation": true
      }
    ],
    "landSquareMiles": 283.85,
    "nearbyPlaces": [
      "Nicholasville",
      "Keene",
      "Versailles"
    ],
    "historicalCableProviders": [
      "Spectrum"
    ]
  },
  "lake-charles-la": {
    "zipEvidence": [
      {
        "zip": "70605",
        "coverage": 56.198,
        "locations": 7426,
        "primaryAssociation": true
      },
      {
        "zip": "70601",
        "coverage": 23.633,
        "locations": 3431,
        "primaryAssociation": true
      },
      {
        "zip": "70607",
        "coverage": 6.893,
        "locations": 738,
        "primaryAssociation": true
      },
      {
        "zip": "70615",
        "coverage": 0.191,
        "locations": 11,
        "primaryAssociation": true
      }
    ],
    "landSquareMiles": 47.48,
    "nearbyPlaces": [
      "Prien",
      "Westlake",
      "Moss Bluff"
    ],
    "historicalCableProviders": [
      "Optimum"
    ]
  },
  "st-joseph-mo": {
    "zipEvidence": [
      {
        "zip": "64501",
        "coverage": 91.665,
        "locations": 3882,
        "primaryAssociation": true
      },
      {
        "zip": "64507",
        "coverage": 70.431,
        "locations": 4016,
        "primaryAssociation": true
      },
      {
        "zip": "64505",
        "coverage": 54.581,
        "locations": 3342,
        "primaryAssociation": true
      },
      {
        "zip": "64506",
        "coverage": 53.889,
        "locations": 3852,
        "primaryAssociation": true
      },
      {
        "zip": "64503",
        "coverage": 51.126,
        "locations": 2837,
        "primaryAssociation": true
      },
      {
        "zip": "64504",
        "coverage": 0.043,
        "locations": 2,
        "primaryAssociation": true
      }
    ],
    "landSquareMiles": 44.04,
    "nearbyPlaces": [
      "Country Club",
      "Agency",
      "Easton"
    ],
    "historicalCableProviders": [
      "Optimum"
    ]
  },
  "las-cruces-nm": {
    "zipEvidence": [
      {
        "zip": "88001",
        "coverage": 58.655,
        "locations": 5913,
        "primaryAssociation": true
      },
      {
        "zip": "88005",
        "coverage": 23.707,
        "locations": 2754,
        "primaryAssociation": true
      },
      {
        "zip": "88011",
        "coverage": 11.891,
        "locations": 1556,
        "primaryAssociation": true
      },
      {
        "zip": "88007",
        "coverage": 8.886,
        "locations": 898,
        "primaryAssociation": true
      }
    ],
    "landSquareMiles": 76.93,
    "nearbyPlaces": [
      "University Park",
      "Tortugas",
      "San Ysidro"
    ],
    "historicalCableProviders": [
      "Xfinity"
    ]
  },
  "huber-heights-oh": {
    "zipEvidence": [
      {
        "zip": "45424",
        "coverage": 85.017,
        "locations": 16154,
        "primaryAssociation": true
      }
    ],
    "landSquareMiles": 22.66,
    "nearbyPlaces": [
      "Brandt",
      "Riverside",
      "Wright-Patterson AFB"
    ],
    "historicalCableProviders": [
      "Spectrum"
    ]
  },
  "broken-arrow-ok": {
    "zipEvidence": [
      {
        "zip": "74011",
        "coverage": 42.842,
        "locations": 5506,
        "primaryAssociation": true
      },
      {
        "zip": "74014",
        "coverage": 24.55,
        "locations": 4325,
        "primaryAssociation": true
      },
      {
        "zip": "74012",
        "coverage": 20.269,
        "locations": 4668,
        "primaryAssociation": true
      }
    ],
    "landSquareMiles": 63.02,
    "nearbyPlaces": [
      "Leonard",
      "Coweta",
      "Bixby"
    ],
    "historicalCableProviders": [
      "Cox Communications"
    ]
  },
  "copperas-cove-tx": {
    "zipEvidence": [
      {
        "zip": "76522",
        "coverage": 72.63,
        "locations": 11050,
        "primaryAssociation": true
      }
    ],
    "landSquareMiles": 18.03,
    "nearbyPlaces": [
      "Kempner",
      "Fort Cavazos",
      "Killeen"
    ],
    "historicalCableProviders": [
      "Spectrum"
    ]
  },
  "laredo-tx": {
    "zipEvidence": [
      {
        "zip": "78040",
        "coverage": 39.913,
        "locations": 3838,
        "primaryAssociation": true
      },
      {
        "zip": "78043",
        "coverage": 39.356,
        "locations": 5084,
        "primaryAssociation": true
      },
      {
        "zip": "78041",
        "coverage": 37.027,
        "locations": 4414,
        "primaryAssociation": true
      },
      {
        "zip": "78045",
        "coverage": 9.873,
        "locations": 2068,
        "primaryAssociation": true
      },
      {
        "zip": "78046",
        "coverage": 2.637,
        "locations": 510,
        "primaryAssociation": true
      }
    ],
    "landSquareMiles": 109.09,
    "nearbyPlaces": [
      "Los Altos",
      "Tanquecitos South Acres II",
      "Tanquecitos South Acres"
    ],
    "historicalCableProviders": [
      "Spectrum"
    ]
  },
  "tyler-tx": {
    "zipEvidence": [
      {
        "zip": "75702",
        "coverage": 65.98,
        "locations": 5892,
        "primaryAssociation": true
      },
      {
        "zip": "75701",
        "coverage": 48.766,
        "locations": 6381,
        "primaryAssociation": true
      },
      {
        "zip": "75704",
        "coverage": 39.052,
        "locations": 1639,
        "primaryAssociation": true
      },
      {
        "zip": "75708",
        "coverage": 28.253,
        "locations": 1014,
        "primaryAssociation": true
      },
      {
        "zip": "75707",
        "coverage": 21.952,
        "locations": 1397,
        "primaryAssociation": true
      },
      {
        "zip": "75709",
        "coverage": 6.499,
        "locations": 155,
        "primaryAssociation": true
      },
      {
        "zip": "75703",
        "coverage": 5.345,
        "locations": 806,
        "primaryAssociation": true
      },
      {
        "zip": "75705",
        "coverage": 2.047,
        "locations": 20,
        "primaryAssociation": true
      }
    ],
    "landSquareMiles": 57.89,
    "nearbyPlaces": [
      "Noonday",
      "Whitehouse",
      "New Chapel Hill"
    ],
    "historicalCableProviders": [
      "Optimum"
    ]
  },
  "wichita-falls-tx": {
    "zipEvidence": [
      {
        "zip": "76306",
        "coverage": 54.914,
        "locations": 3369,
        "primaryAssociation": true
      },
      {
        "zip": "76310",
        "coverage": 47.475,
        "locations": 3949,
        "primaryAssociation": true
      },
      {
        "zip": "76311",
        "coverage": 40.969,
        "locations": 186,
        "primaryAssociation": true
      },
      {
        "zip": "76301",
        "coverage": 34.751,
        "locations": 2468,
        "primaryAssociation": true
      },
      {
        "zip": "76308",
        "coverage": 17.601,
        "locations": 1240,
        "primaryAssociation": true
      },
      {
        "zip": "76302",
        "coverage": 7.428,
        "locations": 363,
        "primaryAssociation": true
      },
      {
        "zip": "76309",
        "coverage": 2.77,
        "locations": 134,
        "primaryAssociation": true
      },
      {
        "zip": "76305",
        "coverage": 0.52,
        "locations": 14,
        "primaryAssociation": true
      }
    ],
    "landSquareMiles": 72.2,
    "nearbyPlaces": [
      "Pleasant Valley",
      "Lakeside City",
      "Dean"
    ],
    "historicalCableProviders": [
      "Spectrum"
    ]
  },
  "norfolk": {
    "zipEvidence": [
      {
        "zip": "23509",
        "coverage": 97.637,
        "locations": 4999,
        "primaryAssociation": true
      },
      {
        "zip": "23508",
        "coverage": 96.307,
        "locations": 4146,
        "primaryAssociation": true
      },
      {
        "zip": "23518",
        "coverage": 91.597,
        "locations": 9015,
        "primaryAssociation": true
      },
      {
        "zip": "23513",
        "coverage": 90.624,
        "locations": 7858,
        "primaryAssociation": true
      },
      {
        "zip": "23504",
        "coverage": 89.604,
        "locations": 4887,
        "primaryAssociation": true
      },
      {
        "zip": "23551",
        "coverage": 88.889,
        "locations": 120,
        "primaryAssociation": true
      },
      {
        "zip": "23503",
        "coverage": 87.825,
        "locations": 6730,
        "primaryAssociation": true
      },
      {
        "zip": "23517",
        "coverage": 87.435,
        "locations": 1503,
        "primaryAssociation": true
      },
      {
        "zip": "23505",
        "coverage": 83.985,
        "locations": 5113,
        "primaryAssociation": true
      },
      {
        "zip": "23502",
        "coverage": 81.924,
        "locations": 6073,
        "primaryAssociation": true
      },
      {
        "zip": "23523",
        "coverage": 72.929,
        "locations": 1646,
        "primaryAssociation": true
      },
      {
        "zip": "23507",
        "coverage": 62.252,
        "locations": 879,
        "primaryAssociation": true
      },
      {
        "zip": "23510",
        "coverage": 33.962,
        "locations": 270,
        "primaryAssociation": true
      },
      {
        "zip": "23511",
        "coverage": 13.761,
        "locations": 30,
        "primaryAssociation": true
      }
    ],
    "landSquareMiles": 53.27,
    "nearbyPlaces": [
      "Portsmouth",
      "Hampton",
      "Chesapeake"
    ],
    "historicalCableProviders": [
      "Cox Communications"
    ]
  }
}
export function getMarketResearch(slug: string): MarketResearch | undefined {
  return Object.prototype.hasOwnProperty.call(entries, slug) ? entries[slug] : undefined
}
