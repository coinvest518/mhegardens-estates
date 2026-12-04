import { NavigationBar, type TickerItem } from "@/components/navigation-bar"
import { closeTime, getUpcomingAuctions } from "@/lib/auctions"

const short = (d: string) => {
  const date = new Date(d)
  return Number.isNaN(date.getTime()) ? d : date.toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "America/New_York" })
}

/** Site header: tabs plus the auction ticker. Server side so the ticker gets this week's dates. */
export function Navigation() {
  const ticker: TickerItem[] = getUpcomingAuctions()
    .filter((e) => !Number.isNaN(closeTime(e)))
    .slice(0, 8)
    .map((e) => ({
      id: e.id,
      place: e.county,
      kind: e.eventType === "Online only" ? "Online auction" : e.eventType || "Auction",
      closes: short(e.closeDate),
    }))
  return <NavigationBar ticker={ticker} />
}
