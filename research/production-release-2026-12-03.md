# Production release

All 523 market pages and 22 state pages are enabled in every build, with 556 canonical sitemap URLs. No expansion environment variables are required; stale values no longer affect the released inventory. Public content and original order components are preserved. The canonical production domain remains https://metroconet.com.

Deploy the current branch to the existing Vercel metv4 project; do not create a replacement project or change domain DNS. Promote the reviewed deployment or fast-forward the configured production branch after verifying it has no divergent changes. The existing Vercel project environment for the order service must be preserved. No real customer order was submitted in regression testing.
