"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { ChevronDown, ExternalLink, Gavel, Lock, Menu, X } from "lucide-react"
import { AccountButton } from "@/components/account-button"
import { NAV_TABS, type NavItem } from "@/lib/nav"
import { SITE } from "@/lib/site"

export type TickerItem = { id: string; place: string; closes: string; kind: string }

function ItemLink({ item, onPick, dark = false }: { item: NavItem; onPick: () => void; dark?: boolean }) {
  const inner = (
    <>
      <span className={`flex items-center gap-1.5 font-semibold ${dark ? "text-white" : "text-pine"}`}>
        {item.label}
        {item.external && <ExternalLink className="h-3.5 w-3.5 opacity-60" aria-hidden />}
        {item.members && <Lock className="h-3.5 w-3.5 text-goldenrod-deep" aria-label="Free account" />}
      </span>
      <span className={`mt-0.5 block text-sm leading-snug ${dark ? "text-[#b9cdc3]" : "text-slate"}`}>{item.hint}</span>
    </>
  )
  const cls = `block rounded-xl px-3.5 py-3 transition-colors ${dark ? "hover:bg-white/10" : "hover:bg-mist"}`
  return item.external ? (
    <a href={item.href} target="_blank" rel="noreferrer noopener" className={cls} onClick={onPick}>
      {inner}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  ) : (
    <Link href={item.href} className={cls} onClick={onPick}>
      {inner}
    </Link>
  )
}

/** The auction board under the header: next closing dates, scrolling. Pauses on hover; still with reduced motion. */
function AuctionTicker({ items }: { items: TickerItem[] }) {
  const entries = items.length
    ? items.map((i) => (
        <span key={i.id} className="inline-flex items-center gap-2 whitespace-nowrap">
          <span className="font-semibold text-white">{i.place}</span>
          <span className="text-[#b9cdc3]">{i.kind.toLowerCase()}, bidding closes</span>
          <span className="font-semibold text-goldenrod">{i.closes}</span>
        </span>
      ))
    : [
        <span key="none" className="whitespace-nowrap text-[#cfe0d7]">
          New county auction dates post here as soon as they&apos;re announced.
        </span>,
      ]
  const extra = (
    <span key="unlock" className="whitespace-nowrap text-[#cfe0d7]">
      Free account: packets, promo codes and every site we watch
    </span>
  )
  const row = [...entries, extra]
  return (
    <div className="relative flex h-9 items-stretch bg-pine-deep text-[13.5px] border-b border-white/10">
      <Link
        href="/auctions"
        className="relative z-10 flex flex-shrink-0 items-center gap-1.5 bg-goldenrod px-3 font-semibold text-ink hover:bg-[#f4c94e] sm:px-4"
      >
        <Gavel className="h-4 w-4" aria-hidden />
        <span className="hidden sm:inline">Next auctions</span>
        <span className="sm:hidden">Auctions</span>
      </Link>
      <Link href="/auctions" className="ticker group relative flex-1 overflow-hidden" aria-label="See the auction calendar">
        <span className="ticker-track flex h-full w-max items-center gap-12 pl-6">
          {row}
          <span aria-hidden className="ticker-dup flex items-center gap-12">
            {row.map((el, i) => (
              <span key={`dup-${i}`}>{el}</span>
            ))}
          </span>
        </span>
      </Link>
    </div>
  )
}

export function NavigationBar({ ticker }: { ticker: TickerItem[] }) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [mobileTab, setMobileTab] = useState<string | null>(null)
  const [openTab, setOpenTab] = useState<string | null>(null)
  const [isScrolled, setIsScrolled] = useState(false)
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const navRef = useRef<HTMLElement>(null)
  const pathname = usePathname()
  // The homepage hero is dark; everywhere else (and with a menu open) the bar is solid.
  const solid = isScrolled || mobileOpen || openTab !== null || pathname !== "/"

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    setOpenTab(null)
    setMobileOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!openTab) return
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpenTab(null)
    const onClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setOpenTab(null)
    }
    document.addEventListener("keydown", onKey)
    document.addEventListener("mousedown", onClick)
    return () => {
      document.removeEventListener("keydown", onKey)
      document.removeEventListener("mousedown", onClick)
    }
  }, [openTab])

  const hoverOpen = (id: string) => {
    if (closeTimer.current) clearTimeout(closeTimer.current)
    setOpenTab(id)
  }
  const hoverClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current)
    closeTimer.current = setTimeout(() => setOpenTab(null), 320)
  }

  const tone = solid ? "text-ink" : "text-[#eef4f0]"
  const current = NAV_TABS.find((t) => t.id === openTab)

  return (
    <>
      <header ref={navRef} className="fixed top-0 left-0 right-0 z-50">
        <nav
          aria-label="Main"
          className={`transition-colors duration-200 ${solid ? "bg-white/97 backdrop-blur border-b border-border" : "bg-pine"}`}
        >
          <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16 gap-6">
              <Link href="/" className="flex flex-shrink-0 items-center gap-2.5" aria-label={`${SITE.name} home`}>
                <img src="/brand/logo-96.png" alt="" width={36} height={36} className="h-9 w-9 rounded-lg" />
                <span className={`font-display text-xl font-bold ${solid ? "text-pine" : "text-white"}`}>{SITE.name}</span>
              </Link>

              <ul className="hidden lg:flex items-center gap-1" onMouseLeave={hoverClose}>
                {NAV_TABS.map((tab) => {
                  const open = openTab === tab.id
                  return (
                    <li key={tab.id} onMouseEnter={() => hoverOpen(tab.id)}>
                      <button
                        type="button"
                        aria-expanded={open}
                        aria-controls={`panel-${tab.id}`}
                        onClick={() => setOpenTab(open ? null : tab.id)}
                        className={`inline-flex items-center gap-1 rounded-lg px-3 py-2 text-[15px] font-medium transition-colors ${tone} ${
                          open ? (solid ? "bg-mist" : "bg-white/10") : solid ? "hover:bg-mist" : "hover:bg-white/10"
                        }`}
                      >
                        {tab.label}
                        <ChevronDown className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`} aria-hidden />
                      </button>
                    </li>
                  )
                })}
                <li onMouseEnter={hoverClose}>
                  <Link href="/#ask" className={`rounded-lg px-3 py-2 text-[15px] font-medium ${tone} ${solid ? "hover:bg-mist" : "hover:bg-white/10"}`}>
                    Ask AI
                  </Link>
                </li>
              </ul>

              <div className="hidden lg:flex items-center gap-2">
                <AccountButton className={`text-[15px] ${solid ? "text-ink hover:bg-mist" : "text-[#eef4f0] hover:bg-white/10 hover:text-white"}`} />
                <Link href="/#consult" className="inline-flex items-center whitespace-nowrap rounded-xl bg-goldenrod px-4 py-2.5 text-[15px] font-semibold text-ink hover:bg-[#f4c94e]">
                  See if you qualify
                </Link>
              </div>

              <button
                className={`lg:hidden -mr-2 p-2.5 rounded-lg ${solid ? "text-ink hover:bg-mist" : "text-white hover:bg-white/10"}`}
                onClick={() => setMobileOpen((v) => !v)}
                aria-label={mobileOpen ? "Close menu" : "Open menu"}
                aria-expanded={mobileOpen}
              >
                {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>

          {/* Desktop panel for the open tab. */}
          {current && (
            <div
              id={`panel-${current.id}`}
              className="hidden lg:block absolute inset-x-0 top-[6.25rem] z-10 border-t border-b border-border bg-white shadow-[0_24px_48px_-28px_rgba(16,48,42,0.55)]"
              onMouseEnter={() => hoverOpen(current.id)}
              onMouseLeave={hoverClose}
            >
              <div className="max-w-7xl mx-auto px-8 py-6 grid grid-cols-[14rem_1fr] gap-8">
                <div className="border-r border-border pr-8">
                  <p className="font-display text-2xl font-bold text-pine">{current.label}</p>
                  {current.id === "auctions" && (
                    <p className="mt-2 text-sm text-slate">
                      Dates are free to see. A free account unlocks packets, promo codes and our full site list.
                    </p>
                  )}
                  {current.id === "learn" && <p className="mt-2 text-sm text-slate">Free lessons here, full courses in our Whop communities.</p>}
                  {current.id === "credit" && <p className="mt-2 text-sm text-slate">Do it yourself with our letters, or let us work it with you.</p>}
                  {current.id === "buy" && <p className="mt-2 text-sm text-slate">Find the way to buy that fits your money and your credit.</p>}
                </div>
                <ul className="grid grid-cols-2 gap-1">
                  {current.items.map((item) => (
                    <li key={item.href}>
                      <ItemLink item={item} onPick={() => setOpenTab(null)} />
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {/* Phone menu. */}
          <div
            className={`lg:hidden overflow-y-auto transition-all duration-200 bg-white ${
              mobileOpen ? "max-h-[calc(100dvh-4rem)] opacity-100 visible border-t border-border" : "max-h-0 opacity-0 invisible"
            }`}
          >
            <div className="px-5 pb-6">
              {NAV_TABS.map((tab) => {
                const open = mobileTab === tab.id
                return (
                  <div key={tab.id} className="border-b border-border/70">
                    <button
                      type="button"
                      className="flex w-full items-center justify-between py-4 text-lg font-semibold text-ink"
                      aria-expanded={open}
                      onClick={() => setMobileTab(open ? null : tab.id)}
                    >
                      {tab.label}
                      <ChevronDown className={`h-5 w-5 text-slate transition-transform ${open ? "rotate-180" : ""}`} aria-hidden />
                    </button>
                    {open && (
                      <ul className="-mx-3.5 pb-3">
                        {tab.items.map((item) => (
                          <li key={item.href}>
                            <ItemLink item={item} onPick={() => setMobileOpen(false)} />
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                )
              })}
              <Link href="/#ask" onClick={() => setMobileOpen(false)} className="block border-b border-border/70 py-4 text-lg font-semibold text-ink">
                Ask AI
              </Link>
              <div className="pt-5 flex flex-col gap-2.5">
                <Link
                  href="/#consult"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center justify-center rounded-xl bg-goldenrod px-4 py-3.5 font-semibold text-ink"
                >
                  See if you qualify
                </Link>
                <AccountButton className="w-full justify-center border border-border text-ink h-12 text-base" />
              </div>
            </div>
          </div>
        </nav>
        <AuctionTicker items={ticker} />
      </header>
      {/* Pages pad for the 4rem bar already; this makes room for the ticker under it. */}
      <div aria-hidden className="h-9" />
    </>
  )
}
