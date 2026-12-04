import { ArrowUpRight } from "lucide-react"
import { SITE } from "@/lib/site"

/** Our two Whop communities, side by side. */
export function CourseCards() {
  return (
    <div className="grid gap-5 md:grid-cols-2">
      {SITE.courses.map((c) => (
        <a
          key={c.id}
          href={c.href}
          target="_blank"
          rel="noreferrer noopener"
          className="group relative flex flex-col overflow-hidden rounded-2xl bg-pine p-7 text-[#eef4f0] ring-1 ring-inset ring-white/10 transition-colors hover:bg-pine-deep md:p-8"
        >
          <span className="text-sm font-semibold text-goldenrod">{c.topic}</span>
          <span className="mt-2 font-display text-2xl font-bold text-white md:text-3xl">{c.name}</span>
          <span className="mt-3 flex-1 text-[#cfe0d7] text-pretty">{c.blurb}</span>
          <span className="mt-6 inline-flex items-center gap-1.5 font-semibold text-white">
            Join on Whop
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
          </span>
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      ))}
    </div>
  )
}
