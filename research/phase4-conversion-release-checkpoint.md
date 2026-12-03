# Phase 4 conversion and build checkpoint

- Previous full-footprint CI job 144566958988: successful build and runtime smoke test for 523 market pages, alternate redirects and 556 sitemap URLs.
- Previous baseline CI job 144566959982: static regression passed; compile failed inside remote Google font loader. Pinned local Outfit and Manrope packages preserve the original font families and eliminate remote Google font requests during builds. Integrity values sourced from the existing CI package inspection.
- Added city/state direct order button opening the unchanged existing order modal; preserved existing CTAs.
- Added a client-side city finder to national and state directories; all original server-rendered links retained. No search query or address is transmitted by this feature.
- All research, canonical routes, commercial data, plan cards, order form, order context and submission endpoint retained unchanged.
- Release remains opt-in; no production deployment initiated.
