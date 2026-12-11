"use client"

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react"
import {
  GoogleAuthProvider,
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut as fbSignOut,
  updateProfile,
  type User,
} from "firebase/auth"
import { getFirebaseAuth, isFirebaseConfigured } from "@/lib/firebase"

type AuthContextValue = {
  user: User | null
  loading: boolean
  configured: boolean
  signUp: (name: string, email: string, password: string) => Promise<void>
  signIn: (email: string, password: string) => Promise<void>
  signInWithGoogle: () => Promise<void>
  resetPassword: (email: string) => Promise<void>
  signOut: () => Promise<void>
}

const AuthContext = createContext<AuthContextValue | null>(null)

/** Tell the server this member is on the site (saved in Supabase). Once per browser session per account. */
function reportMemberSeen(u: User) {
  const key = `mhe-seen-${u.uid}`
  try {
    if (sessionStorage.getItem(key)) return
    sessionStorage.setItem(key, "1")
  } catch {
    // storage blocked: report anyway
  }
  u.getIdToken()
    .then((token) => fetch("/api/members/seen", { method: "POST", headers: { Authorization: `Bearer ${token}` } }))
    .catch(() => {})
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const [profileVersion, setProfileVersion] = useState(0)

  useEffect(() => {
    if (!isFirebaseConfigured) {
      setLoading(false)
      return
    }
    const unsub = onAuthStateChanged(getFirebaseAuth(), (u) => {
      setUser(u)
      setLoading(false)
      if (u) reportMemberSeen(u)
    })
    return unsub
  }, [])

  const signUp = useCallback(async (name: string, email: string, password: string) => {
    const cred = await createUserWithEmailAndPassword(getFirebaseAuth(), email, password)
    if (name.trim()) {
      // updateProfile sets displayName on this same user object. Keep the real User (a copy would lose
      // methods like getIdToken) and bump a counter so screens re-render with the new name.
      await updateProfile(cred.user, { displayName: name.trim() })
      setUser(cred.user)
      setProfileVersion((v) => v + 1)
    }
  }, [])

  const signIn = useCallback(async (email: string, password: string) => {
    await signInWithEmailAndPassword(getFirebaseAuth(), email, password)
  }, [])

  const signInWithGoogle = useCallback(async () => {
    await signInWithPopup(getFirebaseAuth(), new GoogleAuthProvider())
  }, [])

  const resetPassword = useCallback(async (email: string) => {
    await sendPasswordResetEmail(getFirebaseAuth(), email)
  }, [])

  const signOut = useCallback(async () => {
    await fbSignOut(getFirebaseAuth())
  }, [])

  const value = useMemo(
    () => ({
      user,
      loading,
      configured: isFirebaseConfigured,
      signUp,
      signIn,
      signInWithGoogle,
      resetPassword,
      signOut,
    }),
    // profileVersion: re-render consumers when the same user object's profile changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [user, loading, profileVersion, signUp, signIn, signInWithGoogle, resetPassword, signOut]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>")
  return ctx
}

/** Turn Firebase error codes into plain-language messages. */
export function authErrorMessage(err: unknown): string {
  const code = (err as { code?: string })?.code ?? ""
  switch (code) {
    case "auth/invalid-credential":
    case "auth/wrong-password":
    case "auth/user-not-found":
      return "That email and password don't match. Try again or reset your password."
    case "auth/email-already-in-use":
      return "There's already an account with that email. Sign in instead."
    case "auth/weak-password":
      return "Use a password with at least 6 characters."
    case "auth/invalid-email":
      return "That email address doesn't look right."
    case "auth/too-many-requests":
      return "Too many tries. Wait a minute and try again."
    case "auth/popup-closed-by-user":
      return "Google sign-in was closed before it finished."
    default:
      return "Something went wrong. Please try again."
  }
}
