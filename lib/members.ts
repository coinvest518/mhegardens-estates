import "server-only"
import { getSupabase } from "@/lib/supabase-server"
import { getFirebaseAccount, listAllFirebaseAccounts } from "@/lib/firebase-admin"
import type { FirebaseUser } from "@/lib/verify-firebase-token"

/**
 * Keeps public.members (Supabase) in step with the Firebase accounts, so signups can be counted there.
 * Everything here is best-effort: failures are logged, never thrown to the visitor.
 */

/** Someone signed in on the site: save their account and stamp the visit. */
export async function recordMemberSeen(user: FirebaseUser): Promise<boolean> {
  const db = getSupabase()
  if (!db) return false
  const acct = await getFirebaseAccount(user.uid)
  const { error } = await db.rpc("member_seen", {
    p_uid: user.uid,
    p_email: acct?.email ?? user.email ?? null,
    p_name: acct?.name ?? null,
    p_provider: acct?.provider ?? null,
    p_created_at: acct?.createdAt ?? null,
    p_last_sign_in_at: acct?.lastSignInAt ?? null,
  })
  if (error) console.warn("[members] member_seen failed", error.message)
  return !error
}

/** Copy every Firebase account into members. Leaves the *_seen_on_site stamps alone. */
export async function syncAllMembers(): Promise<{ ok: true; count: number } | { ok: false; reason: string }> {
  const db = getSupabase()
  if (!db) return { ok: false, reason: "supabase not configured" }
  const accounts = await listAllFirebaseAccounts()
  if (!accounts) return { ok: false, reason: "firebase admin not configured" }
  const now = new Date().toISOString()
  const rows = accounts.map((a) => ({
    firebase_uid: a.uid,
    email: a.email,
    name: a.name,
    provider: a.provider,
    firebase_created_at: a.createdAt,
    last_sign_in_at: a.lastSignInAt,
    synced_at: now,
  }))
  for (let i = 0; i < rows.length; i += 500) {
    const { error } = await db.from("members").upsert(rows.slice(i, i + 500), { onConflict: "firebase_uid" })
    if (error) return { ok: false, reason: error.message }
  }
  return { ok: true, count: rows.length }
}
