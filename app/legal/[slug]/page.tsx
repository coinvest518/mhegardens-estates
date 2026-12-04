import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Navigation } from "@/components/navigation"
import { SiteFooter } from "@/components/site-footer"
import { LEGAL_PAGES, getLegalPage } from "@/lib/legal"
import { SITE } from "@/lib/site"

export function generateStaticParams() {
  return LEGAL_PAGES.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const page = getLegalPage((await params).slug)
  return page ? { title: `${page.title} — ${SITE.name}`, description: page.summary } : {}
}

export default async function LegalPage({ params }: { params: Promise<{ slug: string }> }) {
  const page = getLegalPage((await params).slug)
  if (!page) notFound()
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="px-5 pb-24 pt-28 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[14rem_1fr]">
          <nav aria-label="Legal pages" className="lg:sticky lg:top-32 lg:self-start">
            <ul className="flex flex-wrap gap-2 lg:flex-col lg:gap-1">
              {LEGAL_PAGES.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={`/legal/${p.slug}`}
                    aria-current={p.slug === page.slug ? "page" : undefined}
                    className={`block rounded-lg px-3 py-2 text-[15px] ${
                      p.slug === page.slug ? "bg-pine font-semibold text-white" : "text-ink hover:bg-mist"
                    }`}
                  >
                    {p.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <article className="max-w-[68ch]">
            <h1 className="text-4xl font-bold text-pine md:text-5xl">{page.title}</h1>
            <p className="mt-3 text-slate">
              {page.effective}. {SITE.legalEntity}
            </p>
            <p className="mt-6 text-lg text-ink text-pretty">{page.summary}</p>
            {page.sections.map((s) => (
              <section key={s.heading} className="mt-10">
                <h2 className="text-2xl font-bold text-pine">{s.heading}</h2>
                {s.blocks.map((b, i) =>
                  "p" in b ? (
                    <p key={i} className="mt-3 text-ink text-pretty">
                      {b.p}
                    </p>
                  ) : (
                    <ul key={i} className="mt-3 list-disc space-y-1.5 pl-5 text-ink marker:text-goldenrod-deep">
                      {b.list.map((li) => (
                        <li key={li} className="text-pretty">
                          {li}
                        </li>
                      ))}
                    </ul>
                  ),
                )}
              </section>
            ))}
            <p className="mt-12 border-t border-border pt-6 text-slate">
              Questions about this page? Email{" "}
              <a href={`mailto:${SITE.email}`} className="font-semibold text-leaf underline underline-offset-4">
                {SITE.email}
              </a>
              .
            </p>
          </article>
        </div>
      </main>
      <SiteFooter />
    </div>
  )
}

// Rebuild every 6 hours so the header ticker drops closed auctions.
export const revalidate = 21600
