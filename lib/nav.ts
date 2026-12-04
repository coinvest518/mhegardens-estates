import { SITE } from "@/lib/site"

export type NavItem = { href: string; label: string; hint: string; external?: boolean; members?: boolean }
export type NavTab = { id: string; label: string; items: NavItem[] }

/** The header tabs. Each opens a panel of links; on phones they become an accordion. */
export const NAV_TABS: NavTab[] = [
  {
    id: "buy",
    label: "Buy a home",
    items: [
      { href: "/#ways", label: "Ways to buy", hint: "Mortgage, programs, auctions, land bank, fix and flip" },
      { href: "/programs", label: "Down payment help", hint: "First-time buyer and matching savings programs" },
      { href: "/#consult", label: "See if you qualify", hint: "A one-minute check, then a free 1 on 1" },
      { href: "/#agent", label: "Work with our agent", hint: `${SITE.agent.name}, ${SITE.agent.company}` },
    ],
  },
  {
    id: "auctions",
    label: "Land & auctions",
    items: [
      { href: "/auctions", label: "Auction calendar", hint: "Upcoming county tax-foreclosure auctions" },
      { href: "/land-bank", label: "Land bank list", hint: "This month's Albany County lots and houses" },
      { href: "/auctions#members", label: "Auction sites we use", hint: "Collar City, Auctions International and more", members: true },
      { href: "/learn/auction-vs-land-bank-vs-listing", label: "Which way fits you?", hint: "Auctions vs. the land bank vs. a regular sale" },
    ],
  },
  {
    id: "credit",
    label: "Credit",
    items: [
      { href: "/#credit", label: "Credit help", hint: "Free chat, then we work your report with AI agents" },
      { href: SITE.creditHelp.freeReportsUrl, label: "Free credit reports", hint: "AnnualCreditReport.com, the official free site", external: true },
      { href: SITE.creditHelp.identityIqUrl, label: "IdentityIQ", hint: "All 3 reports and scores, $1 trial", external: true },
      { href: SITE.creditHelp.shopUrl, label: "Letters and guides", hint: "Our dispute templates and free credit guides", external: true },
    ],
  },
  {
    id: "learn",
    label: "Learn",
    items: [
      { href: "/education", label: "Free lessons", hint: "Tax deeds, auctions and land banks in New York" },
      { href: "/education#store", label: "Guides and ebooks", hint: "Land, real estate and wholesaling" },
      ...SITE.courses.map((c) => ({ href: c.href, label: c.name, hint: `On Whop. ${c.topic}`, external: true })),
    ],
  },
]
