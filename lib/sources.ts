import "server-only"

/** The sites we check for deals. Members only — it's part of what a free account unlocks. */
export type Source = { name: string; href: string; what: string; group: "Auctions" | "Land bank" | "Foreclosed homes" | "Nationwide" }

export const SOURCES: Source[] = [
  {
    name: "Auctions International — Real Estate",
    href: "https://www.auctionsinternational.com",
    what: "Where most Upstate county and city tax foreclosure auctions run. New events show up under Real Estate.",
    group: "Auctions",
  },
  {
    name: "Albany County's auction page",
    href: "https://www.AlbanyCoAuction.com",
    what: "Shortcut to Albany County's current tax foreclosure auction, property list and terms.",
    group: "Auctions",
  },
  {
    name: "AuctionZip",
    href: "https://www.auctionzip.com",
    what: "Search “tax foreclosed” near Albany to see county auctions coming up, with dates.",
    group: "Auctions",
  },
  {
    name: "Erie County tax foreclosure sales",
    href: "https://www3.erie.gov/ecrpts",
    what: "Erie County's in-person auction in Buffalo. Property lists post ahead of the sale.",
    group: "Auctions",
  },
  {
    name: "Albany County Land Bank — For Sale List",
    href: "https://www.albanycountylandbank.org/for-sale-list",
    what: "New list the first business day of every month. We read it for you on our Land Bank page.",
    group: "Land bank",
  },
  {
    name: "Albany County Land Bank — Lots for Less",
    href: "https://www.albanycountylandbank.org/lotsforless",
    what: "Vacant lots you can apply for any time, not just by the monthly deadline.",
    group: "Land bank",
  },
  {
    name: "HUD Homes",
    href: "https://www.hudhomestore.gov",
    what: "Homes from FHA foreclosures. People who'll live in the home get first chance to bid.",
    group: "Foreclosed homes",
  },
  {
    name: "Fannie Mae HomePath",
    href: "https://www.homepath.fanniemae.com",
    what: "Fannie Mae-owned homes, with a first look for buyers who'll live there.",
    group: "Foreclosed homes",
  },
  {
    "name": "Collar City Auctions",
    "href": "https://collarcityauctions.com/",
    "what": "Troy-area auctioneer that runs Capital Region county tax-foreclosure sales (Rensselaer, Schenectady and Fulton in 2026), sheriff sales and city surplus, all as timed online auctions. Free account needed to bid.",
    "group": "Auctions"
  },
  {
    "name": "Absolute Auctions & Realty (NYSAuctions.com)",
    "href": "https://aarauctions.com/auctions/tax-foreclosures/",
    "what": "Hudson Valley auctioneer that runs county tax-foreclosure auctions (Essex, Orleans, Ulster, Sullivan and others), usually live with online bidding. Free account needed to bid.",
    "group": "Auctions"
  },
  {
    "name": "Mel Manasse & Son Auctioneers",
    "href": "https://www.manasseauctions.com/schedule.shtml",
    "what": "Central and Southern Tier auctioneer whose schedule lists live county tax-foreclosure auctions (Tioga, Chenango, Broome) and other real estate sales.",
    "group": "Auctions"
  },
  {
    "name": "Brzostek's Auction Service",
    "href": "https://www.brzostek.com/UpcomingAuctions/Upcoming_Tax_Foreclosure_Auctions?page=1",
    "what": "Syracuse-area auctioneer that runs Jefferson County's yearly tax-foreclosure auction and other Central NY real estate auctions. Free account needed to bid.",
    "group": "Auctions"
  },
  {
    "name": "Reynolds Auction Co.",
    "href": "https://www.reynoldsauction.com/real-property-tax-foreclosure/",
    "what": "Finger Lakes auctioneer that runs tax-foreclosure auctions for places like Wayne County and the City of Ithaca. Online bidding is on HiBid. Free account needed to bid.",
    "group": "Auctions"
  },
  {
    "name": "Bid-N-Buy Realty & Auctions (HiBid)",
    "href": "https://bidnbuyny.hibid.com/",
    "what": "Western NY auctioneer that runs Wyoming County's tax-foreclosure auction, live with a HiBid webcast. Free account needed to bid.",
    "group": "Auctions"
  },
  {
    "name": "Albany County Real Property Tax Auction page",
    "href": "https://www.albanycountyny.gov/auction",
    "what": "Albany County's official page: auction rules, deposit (greater of $100 or 20%) and buyer's premium (8.77%, or 6% with cash or certified funds). The auctions themselves run on Auctions International.",
    "group": "Auctions"
  },
  {
    "name": "Schenectady County Real Property Tax Service",
    "href": "https://www.schenectadycountyny.gov/taxmaps",
    "what": "County page that links to Schenectady County's current tax-foreclosure auction on Collar City Auctions.",
    "group": "Auctions"
  },
  {
    "name": "Fulton County Tax Foreclosure Auctions",
    "href": "https://www.fultoncountyny.gov/real-property-tax-foreclosure-auctions",
    "what": "County page with the property list and a link to the auction (online only, usually in June).",
    "group": "Auctions"
  },
  {
    "name": "Columbia County Tax Foreclosures",
    "href": "https://taxforeclosures.columbiacountyny.com/",
    "what": "Columbia County's tax-foreclosure page and mailing list. Recent sales ran on Auctions International.",
    "group": "Auctions"
  },
  {
    "name": "Washington County Tax Property Auctions",
    "href": "https://www.washingtoncountyny.gov/1340/Tax-Property-Auctions",
    "what": "Washington County's page that links to its online tax property auctions on Auctions International.",
    "group": "Auctions"
  },
  {
    "name": "Troy Community Land Bank",
    "href": "https://troycommunitylandbank.org/current-properties/",
    "what": "Troy's land bank. It lists its current properties, and you buy through a purchase application.",
    "group": "Land bank"
  },
  {
    "name": "Capital Region Land Bank (Schenectady / Amsterdam)",
    "href": "https://www.schenectadymetroplex.com/capital-region-land-bank/",
    "what": "Land bank for Schenectady, Amsterdam and Schenectady County. It posts a yearly property list and links to City of Schenectady vacant properties for sale.",
    "group": "Land bank"
  },
  {
    "name": "NYS Office of General Services - Surplus Real Estate Auctions",
    "href": "https://ogs.ny.gov/real-estate/real-estate-auctions",
    "what": "New York State sells land and buildings it no longer needs, by public or sealed-bid auction. Bring a certified check for 10% of the minimum bid.",
    "group": "Auctions"
  },
  {
    "name": "Bid4Assets",
    "href": "https://www.bid4assets.com/",
    "what": "Online tax-defaulted land and tax deed sales for many counties (California, Pennsylvania and others). Most sales also need a deposit before you can bid. Free account needed to bid.",
    "group": "Nationwide"
  },
  {
    "name": "GovEase",
    "href": "https://www.govease.com/",
    "what": "Online tax lien and tax deed auctions for counties in several states (for example Alabama and Texas). Free account needed to bid.",
    "group": "Nationwide"
  },
  {
    "name": "RealAuction (RealForeclose / RealTaxDeed / RealTaxLien)",
    "href": "https://www.realauction.com/",
    "what": "Company behind many county-run online foreclosure, tax deed and tax lien sites (mostly Florida, plus states like Arizona, New Jersey and Ohio). You register on each county's site and usually pay a deposit. Free account needed to bid.",
    "group": "Nationwide"
  },
  {
    "name": "CivicSource",
    "href": "https://www.civicsource.com/",
    "what": "Online tax sales and adjudicated (government-held) property sales, mainly in Louisiana. Free account needed to bid.",
    "group": "Nationwide"
  },
  {
    "name": "Tax Sale Resources",
    "href": "https://www.taxsaleresources.com/",
    "what": "Research and data service with tax sale calendars, property lists and news. It's not an auction site, and most data is behind a paid subscription. Free account needed to bid.",
    "group": "Nationwide"
  },
  {
    "name": "Hubzu",
    "href": "https://www.hubzu.com/",
    "what": "Online auctions of bank-owned and other distressed homes. Free account needed to bid.",
    "group": "Foreclosed homes"
  },
  {
    "name": "GSA Auctions",
    "href": "https://www.gsaauctions.gov/",
    "what": "Federal government surplus auctions, mostly vehicles and equipment. Free account needed to bid.",
    "group": "Nationwide"
  },
  {
    "name": "GSA Real Estate Sales",
    "href": "https://realestatesales.gov/",
    "what": "Online auctions of federal land and buildings the government no longer needs. Free account needed to bid.",
    "group": "Nationwide"
  },
  {
    "name": "U.S. Treasury Seized Real Property Auctions",
    "href": "https://www.treasury.gov/auctions/treasury/rp/realprop.shtml",
    "what": "Online auctions of real estate seized by federal agencies (homes, land, commercial). Upcoming sales are listed by month, and there is a how-to guide for making an account. Free account needed to bid.",
    "group": "Nationwide"
  },
]
