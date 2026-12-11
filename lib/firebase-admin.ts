import "server-only"
import { cert, getApp, getApps, initializeApp, type App } from "firebase-admin/app"
import { getAuth } from "firebase-admin/auth"
import { SITE } from "@/lib/site"

/**
 * Server-side Firebase (Admin SDK), used to give each new lead a site account.
 *
 * Needs one env var: FIREBASE_SERVICE_ACCOUNT_JSON — the whole service account key JSON
 * (Firebase console → Project settings → Service accounts → Generate new private key).
 * Without it, account creation is skipped and logged; nothing else is affected.
 */

const APP_NAME = "mhe-admin"

let cached: App | null | undefined

function adminApp(): App | null {
  if (cached !== undefined) return cached
  const raw = process.env.FIREBASE_SERVICE_ACCOUNT_JSON
  if (!raw) {
    cached = null
    return cached
  }
  try {
    const sa = JSON.parse(raw) as { project_id?: string; client_email?: string; private_key?: string }
    if (!sa.project_id || !sa.client_email || !sa.private_key) throw new Error("service account JSON is missing fields")
    const expected = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID
    if (expected && sa.project_id !== expected) throw new Error("service account is for a different Firebase project")
    cached = getApps().some((a) => a.name === APP_NAME)
      ? getApp(APP_NAME)
      : initializeApp(
          {
            credential: cert({ projectId: sa.project_id, clientEmail: sa.client_email, privateKey: sa.private_key.replace(/\\n/g, "\n") }),
            projectId: sa.project_id,
          },
          APP_NAME,
        )
  } catch (err) {
    console.error("[firebase-admin] bad FIREBASE_SERVICE_ACCOUNT_JSON", err instanceof Error ? err.message : "unknown")
    cached = null
  }
  return cached
}

export const isFirebaseAdminConfigured = () => Boolean(process.env.FIREBASE_SERVICE_ACCOUNT_JSON)

export type LeadAccount = {
  uid: string
  created: boolean
  /** Only for accounts created just now: a Firebase link to set their first password. */
  setPasswordLink: string | null
}

/**
 * Make sure this email has a Firebase user. New users get displayName from the form and
 * no password; we return a Firebase set-password link to put in the confirmation email.
 * Never throws: returns null if Firebase isn't set up or anything fails.
 */
export async function ensureLeadAccount(email: string, name: string): Promise<LeadAccount | null> {
  const app = adminApp()
  if (!app) {
    console.warn("[firebase-admin] skipped: FIREBASE_SERVICE_ACCOUNT_JSON missing or invalid")
    return null
  }
  const auth = getAuth(app)
  try {
    try {
      const existing = await auth.getUserByEmail(email)
      return { uid: existing.uid, created: false, setPasswordLink: null }
    } catch (err) {
      if ((err as { code?: string }).code !== "auth/user-not-found") throw err
    }
    const user = await auth.createUser({ email, displayName: name.trim().slice(0, 120) || undefined, emailVerified: false, disabled: false })
    let link: string | null = null
    try {
      link = await auth.generatePasswordResetLink(email, { url: `${SITE.url}/account` })
    } catch (err) {
      // Usually the continue URL's domain isn't on Firebase's authorized list; fall back to a plain link.
      console.warn("[firebase-admin] reset link with continue URL failed", (err as { code?: string }).code ?? "unknown")
      try {
        link = await auth.generatePasswordResetLink(email)
      } catch (err2) {
        console.warn("[firebase-admin] reset link failed", (err2 as { code?: string }).code ?? "unknown")
      }
    }
    return { uid: user.uid, created: true, setPasswordLink: link }
  } catch (err) {
    console.error("[firebase-admin] account step failed", (err as { code?: string }).code ?? (err instanceof Error ? err.message : "unknown"))
    return null
  }
}

export type FirebaseAccount = {
  uid: string
  email: string | null
  name: string | null
  provider: string | null
  createdAt: string | null
  lastSignInAt: string | null
}

function toAccount(u: import("firebase-admin/auth").UserRecord): FirebaseAccount {
  const iso = (s: string | undefined) => (s ? new Date(s).toISOString() : null)
  return {
    uid: u.uid,
    email: u.email ?? null,
    name: u.displayName ?? null,
    provider: u.providerData[0]?.providerId ?? (u.passwordHash ? "password" : null),
    createdAt: iso(u.metadata.creationTime),
    lastSignInAt: iso(u.metadata.lastSignInTime),
  }
}

/** One Firebase account by uid, or null if Firebase isn't set up or the lookup fails. */
export async function getFirebaseAccount(uid: string): Promise<FirebaseAccount | null> {
  const app = adminApp()
  if (!app) return null
  try {
    return toAccount(await getAuth(app).getUser(uid))
  } catch (err) {
    console.warn("[firebase-admin] getUser failed", (err as { code?: string }).code ?? "unknown")
    return null
  }
}

/** Every Firebase account in the project, 1000 per page. Null if Firebase isn't set up. Throws on API errors. */
export async function listAllFirebaseAccounts(): Promise<FirebaseAccount[] | null> {
  const app = adminApp()
  if (!app) return null
  const auth = getAuth(app)
  const out: FirebaseAccount[] = []
  let pageToken: string | undefined
  do {
    const page = await auth.listUsers(1000, pageToken)
    for (const u of page.users) out.push(toAccount(u))
    pageToken = page.pageToken
  } while (pageToken)
  return out
}
