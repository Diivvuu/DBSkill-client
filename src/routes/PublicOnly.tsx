import { Navigate, Outlet } from "react-router-dom"
import { useAuth } from "@/hooks/use-auth"

export default function PublicOnly() {
  const auth = useAuth()
  if (auth?.token) {
    return <Navigate to="/enroll" replace />
  }
  return <Outlet />
}
