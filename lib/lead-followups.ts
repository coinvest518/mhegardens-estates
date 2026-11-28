import { Resend } from "resend"
import type { Outcome } from "@/lib/qualifier"
import { SITE } from "@/lib/site"
import { BUNDLE } from "@/lib/education"

/**
 * Follow-up emails scheduled in Resend right after someone finishes the qualifier.
 * Day 2: a nudge to book the free call. Day 5: a free guide and the community.
 * Needs a verified sender domain in Resend; with the test sender they won't reach visitors.
 */

const DAY = 24 * 60 * 60 * 1000

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!)

const button = (href: string, label: string) =>
  `<p><a href="${href}" style="display:inline-block;background:#edba2f;color:#17201d;padding:10px 18px;border-radius:8px;text-decoration:none;font-weight:bold">${esc(label)}</a></p>`

function bookingFor(outcome: Outcome): string | null {
  if (outcome === "credit") return SITE.creditHelp.bookingUrl
  if (outcome === "agent" || outcome === "agent-fha" || outcome === "seller") return SITE.agent.bookingUrl ?? SITE.consultBookingUrl
  return SITE.consultBookingUrl
}

const LAND_CHECKLIST = "https://futuristicwealth.gumroad.com/l/land-checklist"
const WHOLESALING = "https://buymeacoffee.com/streets2entrepreneurs/e/508592"
const HOME_PROGRAMS = `${SITE.url}/pdfs/buy-a-home-programs.pdf`

function guideFor(outcome: Outcome): { title: string; href: string; why: string } {
  switch (outcome) {
    case "credit":
      return { title: "Unlocking Affordable Homeownership (free PDF)", href: HOME_PROGRAMS, why: "the programs that help first-time buyers in with very little down, so you know your target while your credit improves." }
    case "agent":
    case "agent-fha":
      return { title: "Unlocking Affordable Homeownership (free PDF)", href: HOME_PROGRAMS, why: "first-time buyer programs and low down payment options worth asking about." }
    case "seller":
      return { title: "Wholesaling Real Estate (free ebook)", href: WHOLESALING, why: "how investors look at a property, so you know what a fair as-is offer looks like." }
    case "investor":
      return { title: "Wholesaling Real Estate (free ebook)", href: WHOLESALING, why: "finding motivated sellers and assigning deals, with contract templates." }
    case "alt-path":
    default:
      return { title: "The Land Checklist 2.0 (free)", href: LAND_CHECKLIST, why: "what to check before you bid, after you own and before you build." }
  }
}

function day2(first: string, outcome: Outcome) {
  const booking = bookingFor(outcome)
  const topic = outcome === "credit" ? "a free credit repair chat" : "your free 30-minute call"
  return {
    subject: `${first}, did you get a time for ${outcome === "credit" ? "your credit chat" : "your call"}?`,
    html: `
      <p>Hi ${esc(first)},</p>
      <p>Just checking in. If you haven't picked a time yet, ${topic} is the fastest way to get a plan that fits you — no cost, no pressure.</p>
      ${booking ? button(booking, "Pick a time") : `<p>Reply to this email with a good time and we'll call you.</p>`}
      <p>Questions first? Just reply — it comes straight to us.</p>
      <p>— The ${esc(SITE.name)} team</p>
    `,
  }
}

function day5(first: string, outcome: Outcome) {
  const g = guideFor(outcome)
  return {
    subject: `A free guide for your next step, ${first}`,
    html: `
      <p>Hi ${esc(first)},</p>
      <p>Here's a free guide that fits where you are: <strong>${esc(g.title)}</strong> — ${esc(g.why)}</p>
      ${button(g.href, "Get the free guide")}
      <p>Want the full playbook? The <a href="${BUNDLE.buyLink}">${esc(BUNDLE.title)}</a> is $${BUNDLE.priceUSD} for three ebooks on buying land and building wealth without banks.</p>
      <p>You can also join our free community, <a href="${SITE.community.url}">${esc(SITE.community.name)}</a>, for land, auction and money tips.</p>
      <p>— The ${esc(SITE.name)} team</p>
    `,
  }
}

/** Schedule the day-2 and day-5 emails. Best-effort: failures are logged, never thrown. */
export async function scheduleLeadFollowups(to: string, name: string, outcome: Outcome, sender: string) {
  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) return
  const resend = new Resend(apiKey)
  const first = name.trim().split(/\s+/)[0] || "there"
  const now = Date.now()
  const emails = [
    { at: new Date(now + 2 * DAY).toISOString(), ...day2(first, outcome) },
    { at: new Date(now + 5 * DAY).toISOString(), ...day5(first, outcome) },
  ]
  for (const e of emails) {
    try {
      const { error } = await resend.emails.send({
        from: sender,
        to: [to],
        replyTo: SITE.email,
        subject: e.subject,
        html: e.html,
        scheduledAt: e.at,
      })
      if (error) console.warn("[followup] not scheduled", { message: error.message })
    } catch (err) {
      console.warn("[followup] threw", err)
    }
  }
}
