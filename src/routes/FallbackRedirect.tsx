import { Navigate } from "react-router-dom"
import { useAuth } from "@/hooks/use-auth"

export default function FallbackRedirect() {
  const auth = useAuth()
  return <Navigate to={auth?.token ? "/" : "/auth"} replace />
}
