import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"
import {
  getCanonicalCityPath,
  resolveCollisionSlug,
} from "./lib/canonical-map"
import { getStateForSlug } from "./lib/city-data"

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  const match = pathname.match(/^\/(?:metronet|city)\/([^/]+)\/?$/)
  if (match) {
    const resolvedSlug = resolveCollisionSlug(match[1])
    if (!getStateForSlug(resolvedSlug)) return NextResponse.next()
    const canonicalPath = getCanonicalCityPath(resolvedSlug)
    if (canonicalPath !== pathname.replace(/\/$/, "")) {
      const url = request.nextUrl.clone()
      url.pathname = canonicalPath
      return NextResponse.redirect(url, 301)
    }
  }

  if (pathname === "/5-gig" || pathname === "/5gig" || pathname === "/home-phone") {
    const url = request.nextUrl.clone()
    url.pathname = "/plans-pricing"
    return NextResponse.redirect(url, 301)
  }

  return NextResponse.next()
}

export const config = {
  matcher: ["/metronet/:path*", "/city/:path*", "/5-gig", "/5gig", "/home-phone"],
}
