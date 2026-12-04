import Link from "next/link"
import { ArrowUpRight, Bot, FileCheck2, ScanSearch } from "lucide-react"
import { SITE } from "@/lib/site"

const HOW = [
  { icon: ScanSearch, title: "Read all three reports", body: "Our AI agents help you go line by line and spot what looks wrong, late or not yours." },
  { icon: FileCheck2, title: "Send your letters, track the clock", body: "Draft a letter for each bureau from our templates, send it yourself, and track the 30-day answer window." },
  { icon: Bot, title: "Then build", body: "A simple plan to raise your score and save toward the number your loan or program needs." },
]

function Out({ href, children, className = "" }: { href: string; children: React.ReactNode; className?: string }) {
  return (
    <a href={href} target="_blank" rel="noreferrer noopener" className={className}>
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  )
}

export function CreditHelp() {
  const c = SITE.creditHelp
  const booking = c.bookingUrl ?? "/#contact-credit"
  return (
    <section id="credit" className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-pine text-[#eef4f0] scroll-mt-28">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-[1.05fr_1fr] gap-10 lg:gap-16">
          <div>
            <h2 className="text-3xl sm:text-[2.75rem] font-bold text-white text-balance">Credit not ready yet? Fix it now, buy later.</h2>
            <p className="mt-4 text-lg text-[#cfe0d7] text-pretty max-w-xl">
              Our free guides, letter templates and AI agents make fixing your own credit faster, and a free chat gets you a plan. And remember: county
              auctions and the land bank don&apos;t check credit at all.
            </p>
            <div className="mt-7 flex flex-col sm:flex-row gap-3">
              <Link
                href={booking}
                {...(c.bookingUrl ? { target: "_blank", rel: "noreferrer noopener" } : {})}
                className="inline-flex items-center justify-center rounded-xl bg-goldenrod px-6 py-3.5 font-semibold text-ink hover:bg-[#f4c94e]"
              >
                Book a free credit chat
              </Link>
              <Out
                href={c.freeReportsUrl}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/30 px-6 py-3.5 font-semibold text-white hover:bg-white/10"
              >
                Get your free reports
                <ArrowUpRight className="h-4 w-4" aria-hidden />
              </Out>
            </div>

            <ol className="mt-10 space-y-5">
              {HOW.map(({ icon: Icon, title, body }) => (
                <li key={title} className="flex gap-4">
                  <span className="mt-0.5 flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-white/[0.08] ring-1 ring-inset ring-white/15">
                    <Icon className="h-5 w-5 text-goldenrod" aria-hidden />
                  </span>
                  <span>
                    <span className="block font-display text-lg font-semibold text-white">{title}</span>
                    <span className="block text-[#cfe0d7]">{body}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>

          <div className="rounded-2xl bg-white text-ink p-6 sm:p-8 self-start">
            <h3 className="font-display text-xl font-bold text-pine">Start free</h3>
            <ul className="mt-3 space-y-2.5">
              <li>
                <Out href={c.freeReportsUrl} className="group flex items-start justify-between gap-3">
                  <span>
                    <span className="font-semibold text-leaf group-hover:underline underline-offset-4">AnnualCreditReport.com</span>
                    <span className="block text-sm text-slate">The official site for your free reports from Equifax, Experian and TransUnion.</span>
                  </span>
                  <ArrowUpRight className="mt-1 h-4 w-4 flex-shrink-0 text-leaf" aria-hidden />
                </Out>
              </li>
              {c.freeGuides.map((g) => (
                <li key={g.href}>
                  <Out href={g.href} className="group flex items-start justify-between gap-3">
                    <span className="font-semibold text-leaf group-hover:underline underline-offset-4">{g.label}</span>
                    <span className="text-sm font-semibold text-slate">Free</span>
                  </Out>
                </li>
              ))}
            </ul>

            <h3 className="mt-7 border-t border-border pt-6 font-display text-xl font-bold text-pine">Watch your score</h3>
            <Out href={c.identityIqUrl} className="group mt-3 flex items-start justify-between gap-3">
              <span>
                <span className="font-semibold text-leaf group-hover:underline underline-offset-4">IdentityIQ</span>
                <span className="block text-sm text-slate">All three reports and scores, updated, with a $1 trial. We earn a commission.</span>
              </span>
              <ArrowUpRight className="mt-1 h-4 w-4 flex-shrink-0 text-leaf" aria-hidden />
            </Out>

            <h3 className="mt-7 border-t border-border pt-6 font-display text-xl font-bold text-pine">Do it yourself</h3>
            <ul className="mt-3 space-y-2.5">
              {c.templates.map((t) => (
                <li key={t.href}>
                  <Out href={t.href} className="group flex items-start justify-between gap-3">
                    <span className="font-semibold text-leaf group-hover:underline underline-offset-4">{t.label}</span>
                    <span className="text-sm font-semibold text-ink">{t.price}</span>
                  </Out>
                </li>
              ))}
            </ul>
            <Out href={c.shopUrl} className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-pine underline decoration-goldenrod decoration-2 underline-offset-4">
              See every credit guide and letter
            </Out>
          </div>
        </div>

        <p className="mt-10 max-w-3xl text-sm text-[#9fb8ac] text-pretty">
          You can dispute errors on your credit reports yourself, for free, with each bureau. No one can legally remove
          accurate, up-to-date negative information. Results vary.{" "}
          <Link href="/legal/disclaimer" className="underline underline-offset-4 hover:text-white">
            Read our disclaimers
          </Link>
          .
        </p>
      </div>
    </section>
  )
}
