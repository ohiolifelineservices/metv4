"use client"

import { useOrderForm } from "@/components/order-form-context"
import { trackEvent } from "@/components/google-analytics"

export function DirectOrderButton({ market, placement }: { market: string; placement: "city" | "state" }) {
  const { openOrderForm } = useOrderForm()
  return (
    <button type="button"
      data-testid={placement + "-direct-order-button"}
      className="inline-flex items-center justify-center border border-white/25 text-white font-display font-semibold px-8 py-4 rounded-full hover:bg-white/10 transition-colors mt-3 sm:ml-3"
      onClick={() => {
        trackEvent("market_order_start", { market_slug: market, placement })
        openOrderForm()
      }}>
      Start Order
    </button>
  )
}
