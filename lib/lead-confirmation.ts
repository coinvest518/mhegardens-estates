import type { Outcome } from "@/lib/qualifier"
import { SITE } from "@/lib/site"
import { bookingFor, bookingLabel, guideFor } from "@/lib/lead-links"

/**
 * The email someone gets right after finishing the qualifier.
 * Structured HTML plus a plain-text part. Reply-to stays SITE.email.
 */

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!)

const RESULT_TITLE: Record<Outcome, string> = {
  agent: "You look ready to work with an agent",
  "agent-fha": "FHA or a first-time buyer program is likely your way in",
  credit: "Let's get your credit ready first",
  "alt-path": "The auction and land bank way",
  seller: "Let's talk about your property",
  investor: "Let's find your next deal",
}

function nextStep(outcome: Outcome): string {
  const agentFirst = SITE.agent.name.split(" ")[0]
  const next: Record<Outcome, string> = {
    agent: `Our partner agent ${SITE.agent.name} (${SITE.agent.company}) will help you get pre-approved, find the right place and close.`,
    "agent-fha": `With a 580–679 score, FHA and first-time buyer programs are the usual way in. ${agentFirst} will go over the programs that fit you, including down payment matching.`,
    credit: `We'll go through your credit report with you and build a plan to raise your score. In the meantime, county tax auctions and land bank properties don't use a credit check.`,
    "alt-path": `We'll help you buy through county tax auctions or the land bank — no credit check needed.`,
    seller: `We'll talk through listing your property with ${SITE.agent.name} or a fast, as-is offer.`,
    investor: `We'll go over upcoming auctions, land bank listings and the numbers before you buy.`,
  }
  return next[outcome]
}

/** Set-password link for a site account we just created for them (optional). */
export type AccountInvite = { setPasswordLink: string } | null

export function confirmationEmail(name: string, outcome: Outcome, account: AccountInvite = null) {
  const first = name.trim().split(/\s+/)[0] || "there"
  const booking = bookingFor(outcome)
  const label = bookingLabel(outcome)
  const guide = guideFor(outcome)
  const showAuctions = outcome === "alt-path"
  const showCreditTools = outcome === "credit"
  const creditTools = showCreditTools ? SITE.creditHelp.affiliateLinks : []

  const btn = (href: string, text: string, color = "#edba2f", fg = "#17201d") =>
    `<table role="presentation" cellpadding="0" cellspacing="0" style="margin:8px 0 4px"><tr><td style="border-radius:10px;background:${color}"><a href="${href}" style="display:inline-block;padding:12px 22px;font-weight:bold;color:${fg};text-decoration:none;border-radius:10px">${esc(text)}</a></td></tr></table>`
  const section = (title: string, body: string) =>
    `<tr><td style="padding:18px 28px 0"><h3 style="margin:0 0 6px;font-size:16px;color:#1d4a3a">${esc(title)}</h3>${body}</td></tr>`
  const p = (s: string) => `<p style="margin:0 0 8px;line-height:1.5">${s}</p>`
  const link = (href: string, text: string) => `<a href="${href}" style="color:#2f7a4f;font-weight:bold">${esc(text)}</a>`

  const sections: string[] = []
  sections.push(
    section(
      "Your next step",
      booking
        ? p("Pick a time for your free call. It's the fastest way to a plan that fits you — no cost, no pressure.") + btn(booking, label)
        : p("We'll call or text you within one business day to set up your free 30-minute call."),
    ),
  )
  sections.push(section("A free guide for you", p(`<strong>${esc(guide.title)}</strong> — ${esc(guide.why)}`) + p(link(guide.href, "Get the free guide"))))
  if (showAuctions) {
    sections.push(
      section(
        "Browse live auctions",
        p("See county tax auctions that are open now. No credit check needed.") +
          p(`${link(SITE.auctionsInternationalUrl, "Auctions International — live auctions")} · ${link(`${SITE.url}/auctions`, "Our auction list")}`),
      ),
    )
  }
  if (creditTools.length > 0) {
    sections.push(section("Tools that help build credit", creditTools.map((t) => p(link(t.href, t.label))).join("")))
  }
  if (account) {
    sections.push(
      section(
        "Your MHE Gardens account",
        p("We made you a free account with this email so your answers and next steps are saved. Set a password to sign in:") +
          btn(account.setPasswordLink, "Set your password", "#1d4a3a", "#ffffff") +
          p(esc("Also yours with your account: Tax Liens & Tax Deeds beginner's field guide (free PDF)")) +
          p(link(`${SITE.url}/pdfs/tax-liens-tax-deeds.pdf`, "Get the free guide")),
      ),
    )
  }
  sections.push(
    section(
      "Join the community",
      p(`${link(SITE.community.url, SITE.community.name)} is our $19.99 a month group for tax deed deals, with a forum, chat, and monthly group calls.`),
    ),
  )

  const html = `<!doctype html>
<html><body style="margin:0;padding:0;background:#f4f1ea;font-family:Arial,Helvetica,sans-serif;color:#17201d">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f4f1ea;padding:24px 0"><tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border-radius:14px;overflow:hidden">
<tr><td style="background:#1d4a3a;padding:20px 28px"><a href="${SITE.url}" style="color:#ffffff;font-size:20px;font-weight:bold;text-decoration:none">${esc(SITE.name)}</a></td></tr>
<tr><td style="padding:24px 28px 0">
<p style="margin:0 0 10px;font-size:16px">Hi ${esc(first)},</p>
<p style="margin:0 0 12px;line-height:1.5">Thanks for answering our questions. Here's your result and what happens next.</p>
<div style="background:#eef6ee;border-radius:10px;padding:12px 16px"><p style="margin:0;font-weight:bold;color:#1d4a3a">${esc(RESULT_TITLE[outcome])}</p><p style="margin:6px 0 0;line-height:1.5">${esc(nextStep(outcome))}</p></div>
</td></tr>
${sections.join("\n")}
<tr><td style="padding:22px 28px 26px">
<p style="margin:0 0 4px;line-height:1.5">Questions? Just reply — it comes straight to us.</p>
<p style="margin:0;line-height:1.5">— The ${esc(SITE.name)} team<br/>${link(SITE.url, SITE.url.replace(/^https?:\/\//, ""))} · ${esc(SITE.email)}</p>
</td></tr>
</table></td></tr></table>
</body></html>`

  const lines: string[] = [
    `Hi ${first},`,
    "",
    "Thanks for answering our questions. Here's your result and what happens next.",
    "",
    `${RESULT_TITLE[outcome]}: ${nextStep(outcome)}`,
    "",
    "YOUR NEXT STEP",
    booking ? `${label}: ${booking}` : "We'll call or text you within one business day to set up your free 30-minute call.",
    "",
    "A FREE GUIDE FOR YOU",
    `${guide.title}: ${guide.href}`,
  ]
  if (showAuctions) lines.push("", "BROWSE LIVE AUCTIONS", `Auctions International: ${SITE.auctionsInternationalUrl}`, `Our auction list: ${SITE.url}/auctions`)
  if (creditTools.length > 0) lines.push("", "TOOLS THAT HELP BUILD CREDIT", ...creditTools.map((t) => `${t.label}: ${t.href}`))
  if (account) {
    lines.push(
      "",
      "YOUR MHE GARDENS ACCOUNT",
      "We made you a free account with this email. Set a password to sign in:",
      account.setPasswordLink,
      "Also yours with your account: Tax Liens & Tax Deeds beginner's field guide (free PDF)",
      `Get the free guide: ${SITE.url}/pdfs/tax-liens-tax-deeds.pdf`,
    )
  }
  lines.push(
    "",
    "JOIN THE COMMUNITY",
    `${SITE.community.name} is our $19.99 a month group for tax deed deals, with a forum, chat, and monthly group calls.`,
    SITE.community.url,
    "",
    "Questions? Just reply — it comes straight to us.",
    "",
    `— The ${SITE.name} team`,
    SITE.url,
    SITE.email,
  )

  return {
    subject: `Your next step — ${SITE.name}`,
    replyTo: SITE.email,
    html,
    text: lines.join("\n"),
  }
}
