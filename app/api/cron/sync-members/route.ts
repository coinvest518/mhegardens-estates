import { NextResponse } from "next/server"
import { syncAllMembers } from "@/lib/members"

export const dynamic = "force-dynamic"
export const maxDuration = 60

/**
 * Daily Vercel cron (vercel.json): copies every Firebase account into Supabase members.
 * Vercel sends "Authorization: Bearer $CRON_SECRET"; anything else is refused.
 */
export async function GET(req: Request) {
  const secret = process.env.CRON_SECRET
  if (!secret || req.headers.get("authorization") !== `Bearer ${secret}`) {
    return NextResponse.json({ ok: false }, { status: 401 })
  }
  try {
    const result = await syncAllMembers()
    if (!result.ok) console.error("[cron/sync-members]", result.reason)
    return NextResponse.json(result, { status: result.ok ? 200 : 500 })
  } catch (err) {
    console.error("[cron/sync-members] failed", err instanceof Error ? err.message : "unknown")
    return NextResponse.json({ ok: false, reason: "sync failed" }, { status: 500 })
  }
}
