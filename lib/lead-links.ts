import type { Outcome } from "@/lib/qualifier"
import { SITE } from "@/lib/site"

/**
 * Booking link, button label and free guide for each qualifier outcome.
 * Shared by the results screen, the confirmation email and the day-2 / day-5 follow-ups
 * so they always agree.
 */

/** Credit help books a credit repair chat. Everyone else books a 1 on 1 (or the agent's own link, once she has one). */
export function bookingFor(outcome: Outcome): string | null {
  if (outcome === "credit") return SITE.creditHelp.bookingUrl
  if (outcome === "agent" || outcome === "agent-fha" || outcome === "seller") return SITE.agent.bookingUrl ?? SITE.consultBookingUrl
  return SITE.consultBookingUrl
}

export function bookingLabel(outcome: Outcome): string {
  if (outcome === "credit") return "Book a free credit repair chat"
  if ((outcome === "agent" || outcome === "agent-fha" || outcome === "seller") && SITE.agent.bookingUrl) {
    return `Book with ${SITE.agent.name.split(" ")[0]}`
  }
  return "Book a 1 on 1"
}

export const GUIDE_URLS = {
  landChecklist: "https://futuristicwealth.gumroad.com/l/land-checklist",
  wholesaling: "https://buymeacoffee.com/streets2entrepreneurs/e/508592",
  homePrograms: `${SITE.url}/pdfs/buy-a-home-programs.pdf`,
} as const

export type Guide = { title: string; href: string; why: string }

export function guideFor(outcome: Outcome): Guide {
  switch (outcome) {
    case "credit":
      return { title: "Unlocking Affordable Homeownership (free PDF)", href: GUIDE_URLS.homePrograms, why: "the programs that help first-time buyers in with very little down, so you know your target while your credit improves." }
    case "agent":
    case "agent-fha":
      return { title: "Unlocking Affordable Homeownership (free PDF)", href: GUIDE_URLS.homePrograms, why: "first-time buyer programs and low down payment options worth asking about." }
    case "seller":
      return { title: "Wholesaling Real Estate (free ebook)", href: GUIDE_URLS.wholesaling, why: "how investors look at a property, so you know what a fair as-is offer looks like." }
    case "investor":
      return { title: "Wholesaling Real Estate (free ebook)", href: GUIDE_URLS.wholesaling, why: "finding motivated sellers and assigning deals, with contract templates." }
    case "alt-path":
    default:
      return { title: "The Land Checklist 2.0 (free)", href: GUIDE_URLS.landChecklist, why: "what to check before you bid, after you own and before you build." }
  }
}
