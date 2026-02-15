import { Outlet } from "react-router-dom"
import AppHeader from "@/components/layout/app-header"

export default function AppShell() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <AppHeader />
      <main className="mx-auto max-w-6xl px-6 py-10">
        <Outlet />
      </main>
    </div>
  )
}
