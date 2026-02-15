import { Navigate, Outlet, useLocation } from "react-router-dom"
import { useAuth } from "@/hooks/use-auth"

export default function RouteGuard() {
  const location = useLocation()
  const auth = useAuth()

  if (!auth?.token) {
    return <Navigate to="/auth" replace state={{ from: location }} />
  }

  return <Outlet />
}
