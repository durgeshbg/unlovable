import { useQuery } from "@tanstack/react-query"
import { Navigate } from "react-router-dom"

import { auth } from "@/lib/api/auth"
import { getAuthToken } from "@/lib/auth-storage"
import { LoadingPage } from "./loading"

export function HomePage() {
  const hasToken = !!getAuthToken()
  const { data: user, isLoading } = useQuery(auth.me())

  if (isLoading) {
    return <LoadingPage />
  }

  if (!hasToken || !user) {
    return <Navigate to="/login" />
  }

  return <div className="mx-auto flex w-full max-w-sm flex-col gap-4 p-4"></div>
}
