/**
 * One place for the site's name, contact details and outside links.
 * Links set to null are placeholders. Until they're added, the qualifier's
 * results screen says "we'll call you" instead of showing a booking button.
 */
export const SITE = {
  name: "MHE Gardens",
  tagline: "Land and homes in Upstate New York — the regular way or the auction way.",
  url: "https://mhegardens.xyz",
  email: "mhegardens518@gmail.com",
  region: "Upstate New York",

  /** Paid membership ($19.99/month) on Whop. */
  community: { name: "Elite Tax Deed & Land Society", url: "https://whop.com/mhegardens/" },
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
    /** The official free reports site (federal law), and the monitoring service we recommend (affiliate). */
    freeReportsUrl: "https://www.annualcreditreport.com",
    identityIqUrl: "https://www.identityiq.com/securepreferred.aspx?offercode=4312970R",
    /** Our own credit guides and letter templates on Buy Me a Coffee. */
    shopUrl: "https://buymeacoffee.com/streets2entrepreneurs/extras",
    /** Short list used in the qualifier, contact form and confirmation emails. */
    affiliateLinks: [
      { label: "Your free credit reports (AnnualCreditReport.com)", href: "https://www.annualcreditreport.com" },
      { label: "IdentityIQ: all 3 reports and scores ($1 trial)", href: "https://www.identityiq.com/securepreferred.aspx?offercode=4312970R" },
    ] as { label: string; href: string }[],
    freeGuides: [
      { label: "72 Hours to Take Control of Your Credit Dispute", href: "https://buymeacoffee.com/streets2entrepreneurs/e/600300" },
      { label: "How to Fix Your Credit Yourself (ebook)", href: "https://buymeacoffee.com/streets2entrepreneurs/e/376462" },
      { label: "Secondary credit bureaus directory", href: "https://buymeacoffee.com/streets2entrepreneurs/e/440819" },
    ],
    templates: [
      { label: "Ultimate Credit Repair Letter Templates Bundle", price: "$19.99", href: "https://buymeacoffee.com/streets2entrepreneurs/e/469948" },
      { label: "Debt Validation Letter Template", price: "$5", href: "https://buymeacoffee.com/streets2entrepreneurs/e/382307" },
      { label: "Don't Pay Debt Collectors: Legal Letters Packet", price: "$50", href: "https://buymeacoffee.com/streets2entrepreneurs/e/490021" },
    ],
  },

  /** Our courses and communities on Whop. */
  courses: [
    {
      id: "etds",
      name: "Elite Tax Deed & Land Society",
      topic: "Tax liens, tax deeds and land auctions",
      blurb: "How tax liens, tax deeds and county auctions work, where to find cheap land, and how to check a lot before you bid. Courses, auction site lists, chat and live calls.",
      href: "https://whop.com/mhegardens/",
    },
    {
      id: "money-lab",
      name: "AI Agents Money Lab",
      topic: "AI agent training",
      blurb: "Set up your first AI agent on your phone or computer, build an agent team, and put it to work on content, research and a real business.",
      href: "https://whop.com/aiagentmoneylab/",
    },
  ],

  /** The company that owns and runs the site. Used on the legal pages and in the footer. */
  legalEntity: "Mildhigh Gardens LLC",

  auctionsInternationalUrl: "https://www.auctionsinternational.com/liveauctions/",
} as const

/** Every "book a consultation" button links here; the qualifier popup intercepts it. */
export const CONSULT_HREF = "/#consult"

/** Where consult buttons point. Always the qualifier — booking links appear on its results screen. */
export function consultHref(): string {
  return CONSULT_HREF
}
