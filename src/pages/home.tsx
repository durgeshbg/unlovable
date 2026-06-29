import { useQuery } from "@tanstack/react-query"
import { Navigate } from "react-router-dom"

import { Button } from "@/components/ui/button"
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

  return (
    <div className="mx-auto flex w-full max-w-sm flex-col gap-4 p-4">
      <h1 className="text-sm font-medium">Account</h1>
      <dl className="flex flex-col gap-2 text-xs">
        <div>
          <dt className="text-muted-foreground">Email</dt>
          <dd>{user.email}</dd>
        </div>
        <div>
          <dt className="text-muted-foreground">Name</dt>
          <dd>{user.name ?? "—"}</dd>
        </div>
        <div>
          <dt className="text-muted-foreground">Member since</dt>
          <dd>{user.createdAt.toLocaleDateString()}</dd>
        </div>
      </dl>
      <Button variant="outline" onClick={auth.logout}>
        Logout
      </Button>
    </div>
  )
}
