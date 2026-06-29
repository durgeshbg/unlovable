import { useQuery } from "@tanstack/react-query"
import { Link } from "react-router-dom"

import { Button } from "@/components/ui/button"
import { auth } from "@/lib/api/auth"
import { getAuthToken } from "@/lib/auth-storage"

export function HomePage() {
  const hasToken = !!getAuthToken()
  const { data: user, isLoading, isError, error } = useQuery(auth.me())

  if (!hasToken) {
    return (
      <div className="mx-auto flex w-full max-w-sm flex-col gap-4 p-4">
        <p className="text-sm text-muted-foreground">You are not signed in.</p>
        <div className="flex gap-2">
          <Button render={<Link to="/login" />} nativeButton={false}>
            Login
          </Button>
          <Button
            variant="outline"
            render={<Link to="/register" />}
            nativeButton={false}
          >
            Register
          </Button>
        </div>
      </div>
    )
  }

  if (isLoading) {
    return <p className="p-4 text-sm text-muted-foreground">Loading...</p>
  }

  if (isError || !user) {
    return (
      <div className="mx-auto flex w-full max-w-sm flex-col gap-4 p-4">
        <p className="text-xs text-destructive">
          {error?.message ?? "Could not load your account."}
        </p>
        <Button variant="outline" onClick={auth.logout}>
          Clear session
        </Button>
      </div>
    )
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
