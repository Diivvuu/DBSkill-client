export type AuthState = {
  token: string
  email: string
  firstName?: string
  lastName?: string
  issuedAt: number
  expiresAt: number
}

type AuthProfile = {
  email: string
  firstName?: string
  lastName?: string
}

const AUTH_KEY = "dbskill_auth"
const SESSION_TTL_MS = 1000 * 60 * 60 * 8

let authCache: AuthState | null = null
let hasHydrated = false

const listeners = new Set<() => void>()

function notify() {
  for (const listener of listeners) listener()
}

function isValidAuth(value: unknown): value is AuthState {
  if (!value || typeof value !== "object") return false
  const v = value as AuthState
  return (
    typeof v.token === "string" &&
    typeof v.email === "string" &&
    typeof v.issuedAt === "number" &&
    typeof v.expiresAt === "number"
  )
}

function isExpired(auth: AuthState) {
  return Date.now() >= auth.expiresAt
}

function readStoredAuth(): AuthState | null {
  const raw = localStorage.getItem(AUTH_KEY)
  if (!raw) return null
  try {
    const parsed = JSON.parse(raw) as unknown
    if (!isValidAuth(parsed)) return null
    if (isExpired(parsed)) return null
    return parsed
  } catch {
    return null
  }
}

function hydrateAuth() {
  if (hasHydrated) return
  hasHydrated = true
  authCache = readStoredAuth()
  if (!authCache) {
    localStorage.removeItem(AUTH_KEY)
  }
}

export function getAuth(): AuthState | null {
  hydrateAuth()
  return authCache
}

export function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export function setAuth(data: AuthState) {
  authCache = data
  hasHydrated = true
  localStorage.setItem(AUTH_KEY, JSON.stringify(data))
  notify()
}

export function createAuthSession(profile: AuthProfile): AuthState {
  const now = Date.now()
  const token =
    typeof crypto !== "undefined" && "randomUUID" in crypto
      ? crypto.randomUUID()
      : `mock-${Math.random().toString(36).slice(2)}`

  return {
    token,
    email: profile.email,
    firstName: profile.firstName,
    lastName: profile.lastName,
    issuedAt: now,
    expiresAt: now + SESSION_TTL_MS,
  }
}

export function setAuthSession(profile: AuthProfile) {
  setAuth(createAuthSession(profile))
}

export function clearAuth() {
  authCache = null
  hasHydrated = true
  localStorage.removeItem(AUTH_KEY)
  notify()
}

export function isAuthenticated() {
  return Boolean(getAuth()?.token)
}

if (typeof window !== "undefined") {
  window.addEventListener("storage", (event) => {
    if (event.key !== AUTH_KEY) return
    const next = readStoredAuth()
    authCache = next
    hasHydrated = true
    notify()
  })
}
