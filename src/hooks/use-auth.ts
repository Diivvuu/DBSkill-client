import { useSyncExternalStore } from "react"
import { getAuth, subscribe } from "@/lib/auth"

export function useAuth() {
  return useSyncExternalStore(subscribe, getAuth, getAuth)
}

export function useIsAuthenticated() {
  return Boolean(useAuth()?.token)
}
