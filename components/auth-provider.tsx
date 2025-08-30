"use client"
import type React from "react"
import { createContext, useContext, useEffect, useMemo, useState } from "react"
import { useRouter } from "next/navigation"

export type User = {
  id: string
  name: string
  email: string
  title?: string
  avatarUrl?: string
}

type AuthContextType = {
  user: User | null
  loading: boolean
  signIn: (email: string, password: string) => Promise<void>
  signUp: (name: string, email: string, password: string) => Promise<void>
  signOut: () => Promise<void>
  updateProfile: (updates: Partial<User>) => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    const raw = localStorage.getItem("learnpro:user")
    setUser(raw ? (JSON.parse(raw) as User) : null)
    setLoading(false)
  }, [])

  const persist = (u: User | null) => {
    if (u) localStorage.setItem("learnpro:user", JSON.stringify(u))
    else localStorage.removeItem("learnpro:user")
  }

  const signIn = async (email: string, password: string) => {
    setLoading(true)
    await new Promise((r) => setTimeout(r, 600))
    // naive demo: if an account exists, load it; else create a temp user
    const existingRaw = localStorage.getItem("learnpro:user")
    let u: User | null = existingRaw ? (JSON.parse(existingRaw) as User) : null
    if (!u) {
      u = { id: crypto.randomUUID(), name: email.split("@")[0], email }
    }
    setUser(u)
    persist(u)
    setLoading(false)
    router.replace("/dashboard")
  }

  const signUp = async (name: string, email: string, password: string) => {
    setLoading(true)
    await new Promise((r) => setTimeout(r, 800))
    const u: User = { id: crypto.randomUUID(), name, email }
    setUser(u)
    persist(u)
    setLoading(false)
    router.replace("/dashboard")
  }

  const signOut = async () => {
    setLoading(true)
    await new Promise((r) => setTimeout(r, 400))
    setUser(null)
    persist(null)
    setLoading(false)
    router.replace("/")
  }

  const updateProfile = async (updates: Partial<User>) => {
    if (!user) return
    const newUser = { ...user, ...updates }
    setUser(newUser)
    persist(newUser)
  }

  const value = useMemo(() => ({ user, loading, signIn, signUp, signOut, updateProfile }), [user, loading])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export const useAuth = () => {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error("useAuth must be used within AuthProvider")
  return ctx
}
