import { NextResponse } from "next/server"
import {
  OUTCOME_LABEL,
  QUESTIONS,
  SubmissionSchema,
  getOutcome,
  labelFor,
  type Outcome,
  type Submission,
} from "@/lib/qualifier"
import { sendConfirmation, sendLeadEmail } from "@/lib/send-lead-email"
import { SITE } from "@/lib/site"
import { getSupabase } from "@/lib/supabase-server"
import { scheduleLeadFollowups } from "@/lib/lead-followups"
import { FALLBACK_FROM } from "@/lib/send-lead-email"
import { confirmationEmail } from "@/lib/lead-confirmation"
import { ensureLeadAccount, type LeadAccount } from "@/lib/firebase-admin"

/** Firebase must never hold up or break the lead: cap it and swallow errors. */
async function leadAccount(email: string, name: string): Promise<LeadAccount | null> {
  try {
    return await Promise.race([
      ensureLeadAccount(email, name),
      new Promise<null>((resolve) => setTimeout(() => resolve(null), 8000)),
    ])
  } catch (err) {
    console.warn("[lead] firebase account threw", err instanceof Error ? err.message : "unknown")
    return null
  }
}

const escape = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!)

const row = (label: string, value: string) => `<p style="margin:4px 0"><strong>${escape(label)}:</strong> ${escape(value)}</p>`

const ROLE_LABEL = { buyer: "Buyer", seller: "Seller", investor: "Investor" } as const

function leadEmail(d: Submission, outcome: Outcome) {
  const answers = QUESTIONS[d.role].map((q) => row(q.title, labelFor(q.id, d.answers[q.id], d.role))).join("")
  return {
    subject: `[${SITE.name}] ${ROLE_LABEL[d.role]} · ${OUTCOME_LABEL[outcome]} — ${d.name}`,
    html: `
      <h2 style="margin:0 0 8px">New ${ROLE_LABEL[d.role].toLowerCase()} lead</h2>
      <p style="margin:0 0 12px;padding:8px 12px;background:#eef6ee;border-radius:6px"><strong>Result:</strong> ${escape(OUTCOME_LABEL[outcome])}</p>
      ${row("Name", d.name)}
      ${row("Phone", d.phone)}
      ${row("Email", d.email)}
      <hr style="border:none;border-top:1px solid #ddd;margin:12px 0"/>
      ${answers}
      ${d.message ? `<p><strong>Message:</strong><br/>${escape(d.message).replace(/\n/g, "<br/>")}</p>` : ""}
      <p style="color:#666;font-size:12px;margin-top:12px">Agreed to be contacted by ${escape(SITE.name)} and its partner agent.</p>
    `,
  }
}

export async function POST(req: Request) {
  let body: unknown
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request" }, { status: 400 })
  }

  // Bots that fill the hidden field get a quiet "ok" and nothing is sent.
  const b = body as Record<string, unknown> | null
  if (b && typeof b.website === "string" && b.website.length > 0) return NextResponse.json({ ok: true })

  const parsed = SubmissionSchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: "Please check your answers and try again." }, { status: 400 })
  }
  const data = parsed.data
  const outcome = getOutcome(data.role, data.answers)

  // 1) Save the lead (when Supabase is set up). A saved lead counts as received even if email fails.
  let leadId: string | null = null
  const db = getSupabase()
  if (db) {
    const { data: rowData, error } = await db
      .from("leads")
      .insert({ role: data.role, outcome, name: data.name, phone: data.phone, email: data.email, answers: data.answers, message: data.message ?? null })
      .select("id")
      .single()
    if (error) console.error("[lead] supabase insert failed", error.message)
    else leadId = rowData?.id ?? null
  }

  // 2) Email the lead to the team
  const sentFrom = await sendLeadEmail({ ...leadEmail(data, outcome), replyTo: data.email })
  if (!sentFrom) {
    if (leadId) return NextResponse.json({ ok: true, outcome })
    console.error("[lead] UNSENT LEAD", JSON.stringify({ outcome, role: data.role, name: data.name, phone: data.phone, email: data.email, answers: data.answers }))
    return NextResponse.json(
      { ok: false, error: `We couldn't send your request right now. Please email us at ${SITE.email}.` },
      { status: 502 }
    )
  }
  if (db && leadId) {
    const { error } = await db.from("leads").update({ email_sent: true }).eq("id", leadId)
    if (error) console.warn("[lead] supabase update failed", error.message)
  }

  // 3) Site account (Firebase), best-effort. New users get a set-password link in the confirmation.
  const account = await leadAccount(data.email, data.name)
  if (account && db && leadId) {
    const { error } = await db.from("leads").update({ firebase_uid: account.uid }).eq("id", leadId)
    if (error) console.warn("[lead] saving firebase_uid failed", error.message)
  }

  // 4) Confirmation to the person (only works once a domain is verified in Resend)
  const invite = account?.created && account.setPasswordLink ? { setPasswordLink: account.setPasswordLink } : null
  await sendConfirmation(data.email, sentFrom, confirmationEmail(data.name, outcome, invite))

  // 5) Day-2 and day-5 follow-ups (skipped on Resend's test sender, which can't reach visitors)
  if (sentFrom !== FALLBACK_FROM) await scheduleLeadFollowups(data.email, data.name, outcome, sentFrom)
  else console.warn("[lead] visitor emails skipped: verify your domain in Resend and set LEAD_FROM_EMAIL")

  return NextResponse.json({ ok: true, outcome })
}
