import Link from "next/link"
import { Mail } from "lucide-react"
import { SITE } from "@/lib/site"
import { NAV_TABS } from "@/lib/nav"
import { FOOTER_DISCLAIMER, LEGAL_PAGES } from "@/lib/legal"

const SOCIAL = [
  { label: "TikTok", href: "https://www.tiktok.com/@thelandplug518" },
  { label: "YouTube", href: "https://www.youtube.com/@thestreetstoentrepreneurs" },
  { label: "Instagram", href: "https://www.instagram.com/streets2entrepreneurs" },
]

const linkCls = "text-[#cfe0d7] hover:text-white underline-offset-4 decoration-goldenrod hover:underline"

export function SiteFooter() {
  const columns = NAV_TABS.map((t) => ({ title: t.label, items: t.items }))
  return (
    <footer className="bg-pine-deep text-[#cfe0d7]">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_2.8fr]">
          <div>
            <Link href="/" className="flex items-center gap-2.5" aria-label={`${SITE.name} home`}>
              <img src="/brand/logo-96.png" alt="" width={36} height={36} className="h-9 w-9 rounded-lg" />
              <span className="font-display text-2xl font-bold text-white">{SITE.name}</span>
            </Link>
            <p className="mt-4 max-w-xs text-pretty">Land and homes in Upstate New York, the regular way or the auction way.</p>
            <a href={`mailto:${SITE.email}`} className="mt-6 inline-flex items-center gap-2 break-all font-semibold text-white hover:underline underline-offset-4 decoration-goldenrod">
              <Mail className="h-4 w-4 text-goldenrod" aria-hidden />
              {SITE.email}
            </a>
            <p className="mt-2 text-sm">Albany and the Capital Region, New York</p>
            <ul className="mt-6 flex gap-5 text-sm">
              {SOCIAL.map((s) => (
                <li key={s.href}>
                  <a href={s.href} target="_blank" rel="noreferrer noopener" className={linkCls}>
                    {s.label}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="Footer" className="grid gap-10 grid-cols-2 md:grid-cols-4">
            {columns.map((col) => (
              <div key={col.title}>
                <p className="font-display text-base font-semibold text-white">{col.title}</p>
                <ul className="mt-4 space-y-2.5 text-[15px]">
                  {col.items.map((i) => (
                    <li key={i.href}>
                      {i.external ? (
                        <a href={i.href} target="_blank" rel="noreferrer noopener" className={linkCls}>
                          {i.label}
                          <span className="sr-only"> (opens in a new tab)</span>
                        </a>
                      ) : (
                        <Link href={i.href} className={linkCls}>
                          {i.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-14 grid gap-6 border-t border-white/12 pt-8 md:grid-cols-[1fr_auto] md:items-start">
          <div className="space-y-3 text-sm text-[#9fb8ac]">
            <p className="max-w-3xl text-pretty">{FOOTER_DISCLAIMER}</p>
            <p>
              Partner agent: {SITE.agent.name}, {SITE.agent.company} (
              <a href={`mailto:${SITE.agent.email}`} className="underline underline-offset-4 hover:text-white">
                {SITE.agent.email}
              </a>
              ). Equal Housing Opportunity.
            </p>
          </div>
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm md:justify-end">
            {LEGAL_PAGES.map((p) => (
              <li key={p.slug}>
                <Link href={`/legal/${p.slug}`} className={linkCls}>
                  {p.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <p className="mt-8 text-sm text-[#9fb8ac]">
          &copy; {new Date().getFullYear()} {SITE.legalEntity}. {SITE.name} is a name used by {SITE.legalEntity}, a New York
          limited liability company.
        </p>
      </div>
    </footer>
  )
}
