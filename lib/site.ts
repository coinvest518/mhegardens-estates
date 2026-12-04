/**
 * One place for the site's name, contact details and outside links.
 * Links set to null are placeholders. Until they're added, the qualifier's
 * results screen says "we'll call you" instead of showing a booking button.
 */
export const SITE = {
  name: "MHE Gardens",
  tagline: "Land and homes in Upstate New York — the regular way or the auction way.",
  url: "https://www.mhegardens.xyz",
  email: "mhegardens518@gmail.com",
  region: "Upstate New York",

  /** Our community and memberships live on Buy Me a Coffee for now (Whop later). */
  community: { name: "Streets 2 Entrepreneurs", url: "https://buymeacoffee.com/streets2entrepreneurs/membership" },
  /** "Book a 1 on 1" (cal.com). Every path except credit help books here, unless the agent has her own link. */
  consultBookingUrl: "https://cal.com/bookme-daniel/book-a-1-on-1" as string | null,

  agent: {
    name: "Ruth Dorval",
    company: "Open Doors LLC",
    languages: "English and Haitian Creole",
    email: "opendoorswithruth@gmail.com",
    /** TODO: Ruth's cal.com link for buyer/seller consults. */
    bookingUrl: null as string | null,
  },

  creditHelp: {
    /** Free credit repair chat (cal.com). */
    bookingUrl: "https://cal.com/bookme-daniel/credit-repair-chat" as string | null,
    /** For people fixing their own credit. */
    affiliateLinks: [
      { label: "IdentityIQ — check all 3 credit reports ($1 trial)", href: "https://www.identityiq.com/securepreferred.aspx?offercode=4312970R" },
    ] as { label: string; href: string }[],
    /** Only for people who want to start a credit repair business — not shown to buyers fixing their own credit. */
    businessLinks: [
      { label: "Credit Repair AI Agent — our done-for-you agent setup", href: "https://futuristicwealth.gumroad.com/l/credit-repair-ai-agent" },
      { label: "Credit Repair Cloud — software to run a credit repair business", href: "https://get.creditrepaircloud.com/naq3utx717o0" },
    ] as { label: string; href: string }[],
  },

  auctionsInternationalUrl: "https://www.auctionsinternational.com/liveauctions/",
} as const

/** Every "book a consultation" button links here; the qualifier popup intercepts it. */
export const CONSULT_HREF = "/#consult"

/** Where consult buttons point. Always the qualifier — booking links appear on its results screen. */
export function consultHref(): string {
  return CONSULT_HREF
}
