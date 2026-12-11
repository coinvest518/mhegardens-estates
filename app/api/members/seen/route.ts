import { NextResponse } from "next/server"
import { verifyFirebaseToken } from "@/lib/verify-firebase-token"
import { recordMemberSeen } from "@/lib/members"

export const dynamic = "force-dynamic"

/** Called by the browser after sign-in (Bearer Firebase ID token). Saves the member in Supabase. */
export async function POST(req: Request) {
  const token = req.headers.get("authorization")?.replace(/^Bearer\s+/i, "")
  const user = await verifyFirebaseToken(token)
  if (!user) return NextResponse.json({ ok: false }, { status: 401 })
  const ok = await recordMemberSeen(user)
  return NextResponse.json({ ok })
}
