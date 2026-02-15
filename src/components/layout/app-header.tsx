import { useMemo } from "react"
import { useNavigate } from "react-router-dom"
import { ChevronDown } from "lucide-react"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useAuth } from "@/hooks/use-auth"
import { clearAuth } from "@/lib/auth"

export default function AppHeader() {
  const auth = useAuth()
  const navigate = useNavigate()

  const displayName = useMemo(() => {
    if (!auth) return "Account"
    const name = [auth.firstName, auth.lastName].filter(Boolean).join(" ")
    return name || auth.email
  }, [auth])

  const initials = useMemo(() => {
    if (!auth) return "AC"
    const source = auth.firstName || auth.lastName || auth.email
    if (!source) return "AC"
    return source
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase())
      .join("")
  }, [auth])

  const handleSignOut = () => {
    clearAuth()
    navigate("/auth", { replace: true })
  }

  return (
    <header className="border-b bg-white/80 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <div className="flex items-center gap-2 text-sm font-semibold tracking-tight text-slate-900">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-slate-900 text-xs font-semibold text-white">
            DB
          </span>
          DBSkill
        </div>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="flex items-center gap-3 rounded-2xl border border-transparent px-2 py-1 text-sm font-medium text-slate-700 transition hover:border-border hover:bg-slate-50">
              <Avatar className="h-9 w-9">
                <AvatarFallback>{initials}</AvatarFallback>
              </Avatar>
              <span className="hidden text-sm font-semibold text-slate-900 sm:block">
                {displayName}
              </span>
              <ChevronDown className="h-4 w-4 text-slate-500" />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel className="text-[11px] uppercase tracking-wide text-muted-foreground">
              Signed in
            </DropdownMenuLabel>
            <DropdownMenuItem disabled>{displayName}</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onSelect={handleSignOut}>Sign out</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  )
}
