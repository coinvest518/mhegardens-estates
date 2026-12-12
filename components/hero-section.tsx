import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight, Check, Home, MapPin, MessageCircle, Tag, TrendingUp } from "lucide-react"
import { formatDeadline, landBankDeadline } from "@/lib/land-bank"
import { getLandBankList, summarize } from "@/lib/land-bank-listings"
import { SITE } from "@/lib/site"
import { PHOTOS as STOCK, img } from "@/lib/photos"

// "I want to buy" is the main path, so it is styled as the default pick (default effect, Von Restorff).
const ROLES = [
  { href: "/#consult-buyer", icon: Home, label: "I want to buy", hint: "A home or land", primary: true },
  { href: "/#consult-seller", icon: Tag, label: "I want to sell", hint: "A house or a lot", primary: false },
  { href: "/#consult-investor", icon: TrendingUp, label: "I want to invest", hint: "Auctions, flips, rentals", primary: false },
]

// Photos of the goal: land, a vacant lot, and a small home on it. The vacant lot photo is from Unsplash (lib/photos.ts).
const PHOTOS = [
  { src: "/images/hero-home-on-land.webp", alt: "A small cabin on a wooded lot", label: "Land in the trees" },
  { src: "/images/home-with-a-view.webp", alt: "A tiny home on a grassy hillside lot with a mountain view", label: "Tiny home on acreage" },
  { src: img(STOCK.openLand, 900, 900), alt: STOCK.openLand.alt, label: "Open land, ready to build" },
]

const TRUST = ["Free 30-minute call", "No credit check to start", "English and Kreyòl"]

function PhotoLabel({ children }: { children: React.ReactNode }) {
  return (
    <span className="absolute left-2.5 top-2.5 rounded-full bg-pine-deep/80 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur-sm">
      {children}
    </span>
  )
}

export async function HeroSection() {
  const list = await getLandBankList()
  const stats = summarize(list)
  const deadline = landBankDeadline(list.cycle)
  const open = new Date() <= deadline

  const landBankCard = (
    <Link
      href="/land-bank"
      className="group block rounded-xl bg-white/95 p-4 text-ink shadow-lg backdrop-blur transition-colors hover:bg-white sm:p-5"
      data-testid="hero-land-bank"
    >
      <span className="block text-sm font-semibold text-leaf">This month at the Albany County Land Bank</span>
      {stats.total > 0 ? (
        <>
          <span className="mt-1 block font-display text-xl font-bold text-pine sm:text-2xl">
            {stats.total} properties{stats.minPrice !== null ? `, lots from $${stats.minPrice.toLocaleString("en-US")}` : ""}
          </span>
          <span className="mt-1 flex items-center justify-between gap-3 text-[15px] text-slate">
            {open ? `Apply by ${formatDeadline(deadline)}` : "A new list posts the first business day of the month"}
            <ArrowUpRight className="h-5 w-5 flex-shrink-0 text-leaf transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
          </span>
        </>
      ) : (
        <span className="mt-1 flex items-center justify-between gap-3 font-display text-xl font-bold text-pine">
          Vacant lots and houses by application
          <ArrowUpRight className="h-5 w-5 flex-shrink-0 text-leaf" aria-hidden />
        </span>
      )}
    </Link>
  )

  return (
    <section className="relative overflow-hidden bg-pine text-[#eef4f0]">
      <div className="relative max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 pt-20 sm:pt-24 pb-14 lg:pb-20">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-14 items-center">
          <div className="lg:col-span-6">
            <p className="flex items-center gap-2 text-sm text-[#cfe0d7] mb-4 sm:mb-5">
              <MapPin className="h-4 w-4 text-goldenrod" aria-hidden />
              Albany and the Capital Region, {SITE.region}
            </p>

            <h1 className="text-[2.5rem] leading-[1.02] sm:text-6xl lg:text-[4.1rem] font-bold text-white text-balance">
              Own land or a home in Upstate New York.
            </h1>

            <p className="mt-4 sm:mt-5 text-lg text-[#cfe0d7] max-w-xl text-pretty">
              Mortgage, first-time buyer program, tax auction or land bank: we find the way that fits your money and
              your credit.
            </p>

            {/* Mobile: show the photos before the choices, so an image is on the first screen. */}
            <div className="mt-6 -mx-5 flex snap-x snap-mandatory gap-2.5 overflow-x-auto scroll-pl-5 px-5 pb-1 sm:-mx-6 sm:scroll-pl-6 sm:px-6 lg:hidden" aria-label="Photos">
              {PHOTOS.map((p, i) => (
                <div
                  key={p.src}
                  className="relative aspect-[4/3] w-[72%] flex-shrink-0 snap-start overflow-hidden rounded-xl border border-white/12 sm:w-[46%]"
                >
                  <Image src={p.src} alt={p.alt} fill sizes="72vw" priority={i === 0} className="object-cover" />
                  <PhotoLabel>{p.label}</PhotoLabel>
                </div>
              ))}
            </div>

            <div className="mt-7 sm:mt-8">
              <p className="font-display text-xl font-semibold text-white mb-3">What brings you here?</p>
              <div className="grid gap-2.5 sm:grid-cols-3">
                {ROLES.map(({ href, icon: Icon, label, hint, primary }) => (
                  <Link
                    key={href}
                    href={href}
                    className={
                      primary
                        ? "group flex sm:flex-col items-center sm:items-start gap-3 sm:gap-2 rounded-xl bg-goldenrod border border-goldenrod px-4 py-3.5 sm:py-4 text-ink shadow-lg shadow-black/20 transition-colors hover:bg-[#f3c84e]"
                        : "group flex sm:flex-col items-center sm:items-start gap-3 sm:gap-2 rounded-xl bg-white/[0.07] border border-white/15 px-4 py-3.5 sm:py-4 transition-colors hover:bg-goldenrod hover:border-goldenrod hover:text-ink"
                    }
                  >
                    <Icon className={`h-5 w-5 flex-shrink-0 ${primary ? "text-ink" : "text-goldenrod group-hover:text-ink"}`} aria-hidden />
                    <span>
                      <span className={`block font-semibold ${primary ? "text-ink" : "text-white group-hover:text-ink"}`}>{label}</span>
                      <span className={`block text-sm ${primary ? "text-ink/75" : "text-[#b9cdc3] group-hover:text-ink/80"}`}>{hint}</span>
                    </span>
                  </Link>
                ))}
              </div>

              <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5 text-sm text-[#cfe0d7]">
                {TRUST.map((t) => (
                  <li key={t} className="flex items-center gap-1.5">
                    <Check className="h-4 w-4 text-goldenrod" aria-hidden />
                    {t}
                  </li>
                ))}
              </ul>

              <Link
                href="/#ask"
                className="mt-4 inline-flex items-center gap-2 text-[#cfe0d7] underline decoration-goldenrod/60 underline-offset-4 hover:text-white"
              >
                <MessageCircle className="h-4 w-4 text-goldenrod" aria-hidden />
                Not sure yet? Ask a question first
              </Link>
            </div>

            <div className="mt-7 lg:hidden">{landBankCard}</div>
          </div>

          {/* Desktop: one large photo and two smaller ones, with this month's land bank list on top. */}
          <div className="hidden lg:block lg:col-span-6">
            <div className="relative grid aspect-[5/6] grid-cols-5 grid-rows-2 gap-3">
              <div className="relative col-span-3 row-span-2 overflow-hidden rounded-2xl border border-white/12">
                <Image src={PHOTOS[0].src} alt={PHOTOS[0].alt} fill sizes="(min-width: 1024px) 30vw, 0px" priority className="object-cover" />
                <PhotoLabel>{PHOTOS[0].label}</PhotoLabel>
              </div>
              {PHOTOS.slice(1).map((p) => (
                <div key={p.src} className="relative col-span-2 overflow-hidden rounded-2xl border border-white/12">
                  <Image src={p.src} alt={p.alt} fill sizes="(min-width: 1024px) 20vw, 0px" className="object-cover" />
                  <PhotoLabel>{p.label}</PhotoLabel>
                </div>
              ))}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 rounded-b-2xl bg-gradient-to-t from-pine-deep/70 to-transparent" aria-hidden />
              <div className="absolute inset-x-5 bottom-5">{landBankCard}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
